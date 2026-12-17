// מחשבון מס הכנסה ונקודות זיכוי 2026 - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות: לוח העזר של רשות המסים ל-2026, "דע זכויותיך" של רשות המסים, הוראת ביצוע 7/2025 וכל זכות (נבדק 17.12.2026).
// ראו income-tax-credit-points.json.

export const CONFIG = {
  year: 2026,
  pointYear: 2904, // 242 ₪ לחודש
  // מדרגות שנתיות על הכנסה מיגיעה אישית. המדרגה האחרונה: 47% ועוד מס נוסף של 3%
  brackets: [
    { upTo: 84120, rate: 0.1 },
    { upTo: 120720, rate: 0.14 },
    { upTo: 228000, rate: 0.2 },
    { upTo: 301200, rate: 0.31 },
    { upTo: 560280, rate: 0.35 },
    { upTo: 721560, rate: 0.47 },
    { upTo: Infinity, rate: 0.5 },
  ],
  resident: 2.25,
  woman: 0.5,
  teen: 1,
  disabledChild: 2,
  maxAge: 18,
};

const FAMILY = ["together", "custody", "shares", "no_custody", "single"];
const money = (x) => (Math.round(x * 100) / 100).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const r2 = (x) => Math.round(x * 100) / 100;
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const num = (v, d) => (has(v) ? Number(v) : d);
const pts = (x) => x.toLocaleString("en-US", { maximumFractionDigits: 2 });

// נקודות לילד אחד לפי הגיל שמלא לו בשנת המס. first: הורה שהילד בחזקתו, או האם. second: ההורה השני.
export function childPoints(age) {
  if (age < 0 || age > CONFIG.maxAge) return { first: 0, second: 0 };
  if (age === 0) return { first: 2.5, second: 2.5 };
  if (age <= 2) return { first: 4.5, second: 4.5 };
  if (age === 3) return { first: 3.5, second: 3.5 };
  if (age <= 5) return { first: 2.5, second: 2.5 };
  if (age <= 17) return { first: 2, second: 1 };
  return { first: 0.5, second: 0 };
}

// לוחם מילואים: ימי 2025 מזכים בשנת 2026
export function reservePoints(days) {
  if (days < 30) return 0;
  if (days < 40) return 0.5;
  if (days < 50) return 0.75;
  return Math.min(4, 1 + Math.floor((days - 50) / 5) * 0.25);
}

// מספר חודש רץ מתוך תאריך yyyy-mm-dd, או null
function monthIndex(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v ?? "").trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return +m[1] * 12 + (+m[2] - 1);
}
const JAN = CONFIG.year * 12;

// שחרור: 36 חודשים מהחודש שאחרי סיום השירות
export function serviceMonths(endIdx) {
  let n = 0;
  for (let i = JAN; i < JAN + 12; i++) if (i - endIdx >= 1 && i - endIdx <= 36) n++;
  return n;
}

// עולה מ-1.1.2022: חודשים 1-12 חלק 12 של נקודה, 13-30 רבע, 31-42 שישית, 43-54 חלק 12
export function olehPoints(startIdx) {
  let twelfths = 0;
  for (let i = JAN; i < JAN + 12; i++) {
    const n = i - startIdx + 1;
    if (n < 1 || n > 54) continue;
    twelfths += n <= 12 ? 1 : n <= 30 ? 3 : n <= 42 ? 2 : 1;
  }
  return twelfths / 12;
}

export function grossTax(income) {
  let tax = 0, lower = 0, rate = CONFIG.brackets[0].rate;
  const parts = [];
  for (const b of CONFIG.brackets) {
    if (income <= lower) break;
    const part = Math.min(income, b.upTo) - lower;
    rate = b.rate;
    tax += part * b.rate;
    parts.push({ from: lower, to: Math.min(income, b.upTo), part, rate: b.rate, tax: part * b.rate });
    lower = b.upTo;
  }
  return { tax, parts, rate };
}

// ההכנסה השנתית הגבוהה שבה הזיכוי מכסה את כל המס
export function taxFreeIncome(credit) {
  let left = credit, lower = 0;
  for (const b of CONFIG.brackets) {
    const full = (b.upTo - lower) * b.rate;
    if (left <= full) return lower + left / b.rate;
    left -= full;
    lower = b.upTo;
  }
  return lower;
}

export function compute(inputs = {}) {
  const errors = [];
  const notes = [];
  const steps = [];
  const Y = CONFIG.year;

  const monthly = Number(has(inputs.gross_monthly) ? inputs.gross_monthly : NaN);
  const months = num(inputs.months, 12);
  const bonus = num(inputs.bonus, 0);
  if (!Number.isFinite(monthly) || monthly <= 0) errors.push("יש להזין שכר ברוטו חודשי גדול מאפס.");
  if (!Number.isFinite(months) || months <= 0 || months > 12) errors.push("מספר חודשי העבודה צריך להיות גדול מ-0 ועד 12.");
  if (!Number.isFinite(bonus) || bonus < 0) errors.push("סכום הבונוסים צריך להיות 0 או יותר.");
  const gender = inputs.gender;
  if (!["male", "female"].includes(gender)) errors.push("יש לבחור גבר או אישה.");
  const family = has(inputs.family) ? inputs.family : "together";
  if (!FAMILY.includes(family)) errors.push("יש לבחור מצב משפחתי מהרשימה.");

  // שנות לידה של הילדים
  const ages = [];
  let grown = 0;
  for (const s of String(inputs.birth_years ?? "").split(/[^\d]+/).filter(Boolean)) {
    const y = Number(s);
    if (s.length !== 4 || y < 1940) errors.push(`"${s}" אינה שנת לידה. כתבו ארבע ספרות לכל ילד, למשל 2019.`);
    else if (y > Y) errors.push(`שנת הלידה ${s} מאוחרת משנת המס ${Y}.`);
    else if (Y - y > CONFIG.maxAge) grown++;
    else ages.push(Y - y);
  }
  if (ages.length > 20) errors.push("אפשר להזין עד 20 ילדים.");

  const disabled = num(inputs.disabled_children, 0);
  if (!Number.isInteger(disabled) || disabled < 0 || disabled > 20) errors.push("מספר הילדים עם מוגבלות צריך להיות מספר שלם, 0 או יותר.");

  const service = ["full", "partial"].includes(inputs.service) ? inputs.service : "none";
  const serviceEnd = monthIndex(inputs.service_end);
  if (service !== "none" && serviceEnd === null) errors.push("בחרתם שירות, ולכן יש להזין את תאריך סיום השירות.");

  const oleh = has(inputs.aliyah_date) ? monthIndex(inputs.aliyah_date) : undefined;
  if (oleh === null) errors.push("תאריך העלייה אינו תקין.");
  else if (oleh !== undefined && oleh >= JAN + 12) errors.push(`תאריך העלייה מאוחר משנת המס ${Y}.`);

  const reserve = num(inputs.reserve_days, 0);
  if (!Number.isInteger(reserve) || reserve < 0 || reserve > 365) errors.push("מספר ימי המילואים צריך להיות מספר שלם בין 0 ל-365.");
  const other = num(inputs.other_points, 0);
  if (!Number.isFinite(other) || other < 0 || other > 20) errors.push("נקודות זיכוי אחרות צריכות להיות בין 0 ל-20.");
  const paid = has(inputs.tax_paid) ? Number(inputs.tax_paid) : null;
  if (paid !== null && (!Number.isFinite(paid) || paid < 0)) errors.push("המס שנוכה צריך להיות 0 או יותר.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  // ---- נקודות הזיכוי ----
  const list = [["תושב ישראל", CONFIG.resident]];
  if (gender === "female") list.push(["אישה", CONFIG.woman]);
  if (inputs.teen === true || inputs.teen === "true") list.push(["גיל 16 או 17", CONFIG.teen]);

  const isFirst = family === "custody" || (family === "together" && gender === "female");
  for (const age of [...ages].sort((a, b) => a - b)) {
    const c = childPoints(age);
    const p = family === "single" ? c.first + c.second : isFirst ? c.first : c.second;
    const label = age === 0 ? `ילד שנולד ב-${Y}` : `ילד שנולד ב-${Y - age} (גיל ${age})`;
    list.push([label, p]);
  }
  if (ages.length) {
    if (family === "custody") list.push(["הורה שחי בנפרד והילדים בחזקתו", 1]);
    if (family === "shares") list.push(["הורה שחי בנפרד ומשתתף בכלכלת הילדים", 1]);
    if (family === "single") list.push(["הורה אחד", 1]);
  }
  if (disabled) list.push([disabled === 1 ? "ילד עם מוגבלות" : `${disabled} ילדים עם מוגבלות`, disabled * CONFIG.disabledChild]);
  if (service !== "none") {
    const n = serviceMonths(serviceEnd);
    list.push([`סיום שירות (${n} חודשים ב-${Y})`, (n * (service === "full" ? 2 : 1)) / 12]);
    if (!n) notes.push(`לפי תאריך סיום השירות, אין בשנת ${Y} חודשים מזכים. הזכאות היא ל-36 חודשים, מהחודש שאחרי סיום השירות.`);
  }
  if (oleh !== undefined) {
    if (oleh < 2022 * 12) {
      list.push(["עולה חדש", 0]);
      notes.push(`מי שעלה לפני 2022 מקבל נקודות במשך 42 חודשים, והם הסתיימו לפני ${Y}. אם הייתה הפסקה בספירה, למשל בגלל שירות חובה או לימודים, בדקו מול רשות המסים.`);
    } else {
      list.push(["עולה חדש", olehPoints(oleh)]);
      notes.push("נקודות העולה נספרו מחודש העלייה. תקופות של שירות חובה, לימודים או היעדרות ארוכה מישראל יכולות לשנות את הספירה.");
    }
    if (oleh >= JAN) notes.push(`בשנת העלייה עצמה ייתכן שלא מקבלים את כל הנקודות של תושב ישראל. הכלי חישב אותן לשנה מלאה.`);
    if (oleh >= 2025 * 12 + 10) notes.push("מי שעלה בין 5.11.2025 ל-31.12.2026 יכול להיות זכאי לפטור ממס על הכנסה מעבודה בישראל, עד 600,000 ₪ בשנת 2026. הכלי לא מחשב את הפטור הזה, ולכן המס בפועל יכול להיות נמוך בהרבה.");
  }
  if (inputs.ba === "yes") list.push(["תואר ראשון", 1]);
  if (inputs.ma === "yes") list.push(["תואר שני", 0.5]);
  if (reserve) {
    list.push([`לוחם מילואים (${reserve} ימים ב-${Y - 1})`, reservePoints(reserve)]);
    if (reserve < 30) notes.push(`פחות מ-30 ימי מילואים כלוחם בשנת ${Y - 1} לא מזכים בנקודות בשנת ${Y}.`);
  }
  if (other) list.push(["נקודות אחרות שהזנתם", other]);

  const points = list.reduce((s, x) => s + x[1], 0);
  const credit = points * CONFIG.pointYear;

  // ---- המס ----
  const income = monthly * months + bonus;
  const { tax: gross, parts, rate } = grossTax(income);
  const tax = Math.max(0, gross - credit);
  const unused = Math.max(0, credit - gross);

  steps.push(`הכנסה שנתית: ${money(monthly)} × ${pts(months)} חודשים${bonus ? ` ועוד ${money(bonus)}` : ""} = ${money(income)}.`);
  for (const p of parts) steps.push(`מדרגת ${Math.round(p.rate * 100)}%: ${money(p.part)} (מ-${money(p.from)} עד ${money(p.to)}) = ${money(p.tax)}.`);
  steps.push(
    `מס לפני זיכוי: ${money(gross)}.`,
    `זיכוי: ${pts(points)} נקודות × ${money(CONFIG.pointYear)} לשנה = ${money(credit)}.`,
    `מס אחרי הזיכוי: ${money(tax)}.`,
  );

  const outputs = {
    tax_year: r2(tax),
    points: r2(points),
    credit_year: r2(credit),
    tax_month: r2(tax / months),
    gross_tax: r2(gross),
    marginal: Math.round(rate * 100),
    free_income: r2(Math.floor(taxFreeIncome(credit))),
    points_table: { head: ["על מה", "נקודות", "שווי בשנה"], rows: list.map(([l, p]) => [l, pts(p), money(p * CONFIG.pointYear)]) },
    tax_table: { head: ["מדרגה", "הכנסה במדרגה", "מס"], rows: parts.map((p) => [`${Math.round(p.rate * 100)}%`, money(p.part), money(p.tax)]) },
  };
  if (paid !== null) {
    const diff = r2(paid - tax);
    outputs.compare = Math.abs(diff) < 1 ? "המס שנוכה תואם לחישוב" : diff > 0 ? `נוכו ${money(diff)} יותר מהחישוב` : `נוכו ${money(-diff)} פחות מהחישוב`;
    if (diff >= 1) notes.push("אם נוכה יותר מס ממה שמגיע, אפשר לבדוק בקשה להחזר מס מול רשות המסים, עד 6 שנים אחורה. ההפרש כאן הוא הערכה ולא סכום החזר.");
    if (diff <= -1) notes.push("הפרש כזה נובע לעיתים מזיכויים שהכלי לא מחשב, למשל על הפקדה לפנסיה או הטבה לפי יישוב. אם עבדתם בכמה מקומות, כדאי לבדוק אם נעשה תיאום מס.");
  }

  // ---- הערות ----
  if (unused > 0) notes.push("הזיכוי גבוה מהמס, ולכן לא נשאר מס לתשלום. את ההפרש לא מקבלים ככסף.");
  if (grown) notes.push(`ילדים שמלאו להם 19 או יותר בשנת ${Y} לא נספרו.`);
  if (ages.includes(0) || ages.includes(1)) notes.push("האישה שילדה יכולה לבקש להעביר נקודה אחת משנת הלידה לשנה שאחריה. הכלי לא מחשב את ההעברה.");
  if (family === "shares" && ages.length) notes.push("אם ההוצאות על הילדים מתחלקות בין ההורים, ייתכן שמגיע רק חלק מהנקודה על השתתפות בכלכלה.");
  if (family === "single") notes.push("מי שהפך להורה אחד או נישא במהלך השנה זכאי לחלק יחסי מהנקודה הנוספת.");
  if (family === "together" && ages.length) notes.push("בזוג מאותו מין, הנקודות לפי הטבלה של האם ניתנות להורה שמקבל את קצבת הילדים. במקרה כזה הסכום יכול להיות שונה.");
  if (disabled) notes.push("2 הנקודות על ילד עם מוגבלות ניתנות, ככלל, לאחד ההורים בלבד ולפי תנאי הזכאות של רשות המסים.");
  if (income > 721560) notes.push("על הכנסה מעל 721,560 ₪ בשנה חל גם מס נוסף של 3%. הוא כלול במדרגת 50%.");
  notes.push(
    "לא חושבו: זיכוי על הפקדה לפנסיה ולביטוח חיים, קרן השתלמות, תרומות, הטבה לפי יישוב, פטורים מיוחדים והכנסות שאינן מעבודה. לכן המס בפועל יכול להיות שונה.",
    "החישוב כללי ואינו ייעוץ משפטי או ייעוץ מס.",
  );
  return { outputs, steps, notes };
}
