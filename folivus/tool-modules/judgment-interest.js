// מחשבון ריבית על פסק דין ועל חוב - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// כללים: חוק פסיקת ריבית והצמדה, תשכ"א-1961, סעיפים 1, 2, 4א, 5, 5א, 5ג, וסעיף 117 לחוק המתקן (ספר החוקים 3117, נבדק 2.1.2027).
// שיעור הריבית מתעדכן בכל רבעון ולכן המשתמש מזין אותו. ראו judgment-interest.json.

export const CONFIG = {
  reform: Date.UTC(2025, 0, 1),
  payDays: 30, // מועד הפירעון כשלא נקבע מועד אחר
  lateMonths: 3,
  lateBase: 2, // דמי פיגורים שנתיים: 2 נקודות האחוז ועוד מחצית הריבית השקלית
  lateShare: 0.5,
  lateCap: 6,
  maxRate: 30,
  maxYears: 30,
  maxLines: 60,
};

const DAY = 86400000;
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const r3 = (x) => Math.round(x * 1000) / 1000;
const money = (x) => r2(x).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const he = (t) => { const d = new Date(t); return `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`; };
const addMonths = (t, n) => {
  const d = new Date(t);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0)).getUTCDate();
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, Math.min(d.getUTCDate(), last));
};

function make(y, m, d) {
  const t = Date.UTC(+y, +m - 1, +d);
  const x = new Date(t);
  return +y >= 1990 && +y <= 2100 && x.getUTCMonth() === +m - 1 && x.getUTCDate() === +d ? t : null;
}

export function parseDate(s) {
  const v = String(s ?? "").trim();
  let m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return make(m[1], m[2], m[3]);
  m = v.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  return m ? make(m[3], m[2], m[1]) : null;
}

// כל שורה: תאריך תחילה ושיעור שנתי. למשל: 1.10.2026 4.5
export function parseRates(text) {
  const list = [];
  const errors = [];
  const lines = String(text ?? "").split(/[\r\n;]+/).map((s) => s.trim()).filter(Boolean);
  if (lines.length > CONFIG.maxLines) return { list, errors: [`אפשר להזין עד ${CONFIG.maxLines} שורות של שיעורי ריבית.`] };
  lines.forEach((line, i) => {
    const m = line.match(/^(\S+)\s+(\d+(?:\.\d+)?)\s*%?$/);
    const from = m ? parseDate(m[1]) : null;
    const rate = m ? Number(m[2]) : NaN;
    if (from === null || !(rate >= 0 && rate <= CONFIG.maxRate)) errors.push(`שיעורי ריבית, שורה ${i + 1}: צריך תאריך ואחריו שיעור שנתי עד ${CONFIG.maxRate}, למשל 1.1.2026 4.5`);
    else if (list.some((x) => x.from === from)) errors.push(`שיעורי ריבית, שורה ${i + 1}: התאריך ${he(from)} הוזן פעמיים.`);
    else list.push({ from, rate });
  });
  list.sort((a, b) => a.from - b.from);
  return { list, errors: errors.slice(0, 3) };
}

export const lateRateOf = (shekel) => Math.min(CONFIG.lateCap, CONFIG.lateBase + shekel * CONFIG.lateShare);

// סכום אחד: ריבית יומית, צירוף לקרן כל 12 חודשים ובמועד הפירעון, ודמי פיגורים כל 3 חודשים
export function accrue({ amount, start, due, end, rateAt, lateAt }) {
  const caps = new Set([due]);
  for (let k = 12; addMonths(start, k) <= end; k += 12) caps.add(addMonths(start, k));
  const lateFrom = Math.max(due, CONFIG.reform);
  const fees = new Set();
  if (lateAt) for (let k = CONFIG.lateMonths; addMonths(lateFrom, k) <= end; k += CONFIG.lateMonths) fees.add(addMonths(lateFrom, k));
  let principal = amount;
  let accrued = 0;
  let late = 0;
  for (let t = start; t <= end; t += DAY) {
    if (caps.has(t)) { principal += accrued; accrued = 0; }
    if (fees.has(t)) late += (principal * lateAt(t)) / 400;
    if (t < end) accrued += (principal * rateAt(t)) / 36500;
  }
  return { interest: principal + accrued - amount, late, fees: fees.size, next: lateAt ? addMonths(lateFrom, (fees.size + 1) * CONFIG.lateMonths) : null };
}

export function compute(inputs = {}) {
  const C = CONFIG;
  const errors = [];
  const now = new Date();
  const today = parseDate(inputs.today) ?? Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const number = (id, label, max) => {
    if (!has(inputs[id])) return null;
    const n = Number(String(inputs[id]).replace(/,/g, ""));
    if (!Number.isFinite(n) || n < 0 || n > max) { errors.push(`${label}: צריך מספר בין 0 ל-${max.toLocaleString("en-US")}.`); return null; }
    return n;
  };
  const date = (id, label) => {
    if (!has(inputs[id])) return null;
    const t = parseDate(inputs[id]);
    if (t === null) errors.push(`${label}: התאריך לא תקין.`);
    return t;
  };

  const amount = number("amount", "סכום החוב", 1e10);
  const costs = number("costs", "הוצאות ושכר טרחה", 1e10) ?? 0;
  const rate = number("rate", "הריבית השקלית", C.maxRate);
  const lateOwn = number("late_rate", "דמי הפיגורים", C.maxRate);
  const start = date("start_date", "התאריך שממנו מחושבת הריבית");
  const decision = date("decision_date", "תאריך פסק הדין");
  const dueIn = date("due_date", "המועד האחרון לתשלום");
  const end = date("calc_date", "תאריך החישוב") ?? today;
  const rates = parseRates(inputs.rate_changes);
  errors.push(...rates.errors);

  if (!has(inputs.amount) || amount === 0) errors.push("יש להזין את סכום החוב.");
  if (!has(inputs.start_date)) errors.push("יש להזין את התאריך שממנו מחושבת הריבית.");
  if (!has(inputs.rate)) errors.push("יש להזין את שיעור הריבית השקלית השנתי. הוא מתפרסם בכל רבעון באתר החשב הכללי.");
  if (!has(inputs.due_date) && !has(inputs.decision_date)) errors.push("יש להזין את המועד האחרון לתשלום, או את תאריך פסק הדין.");
  if (costs > 0 && !has(inputs.decision_date)) errors.push("כדי לחשב ריבית על הוצאות ושכר טרחה צריך את תאריך פסק הדין.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const due = dueIn ?? decision + C.payDays * DAY;
  if (start < C.reform) errors.push("הכלי מחשב מ-1.1.2025, היום שבו השתנה החוק. לחוב ישן יותר: הזינו כסכום את היתרה המעודכנת ל-31.12.2024 לפי הכללים הקודמים, ואת 1.1.2025 כתאריך תחילת הריבית.");
  else if (due < start && start !== C.reform) errors.push("המועד האחרון לתשלום מוקדם מתאריך תחילת הריבית. אם אין תקופה שלפני מועד התשלום, הזינו את אותו תאריך בשני השדות.");
  if (decision !== null && dueIn !== null && dueIn < decision) errors.push("המועד האחרון לתשלום מוקדם מתאריך פסק הדין. בדקו את התאריכים.");
  if (end < start) errors.push("תאריך החישוב מוקדם מהתאריך שממנו מחושבת הריבית.");
  if (end > addMonths(start, 12 * C.maxYears)) errors.push(`אפשר לחשב תקופה של עד ${C.maxYears} שנים.`);
  if (errors.length) return { outputs: {}, steps: [], errors };

  const mode = inputs.late_mode === "none" ? "none" : "full";
  const rateAt = (t) => { let r = rate; for (const x of rates.list) if (x.from <= t) r = x.rate; else break; return r; };
  const lateAt = mode === "none" ? null : (t) => lateOwn ?? lateRateOf(rateAt(t));
  const main = accrue({ amount, start, due, end, rateAt, lateAt });
  const costStart = costs > 0 ? Math.max(decision, C.reform) : null;
  const side = costs > 0 && costStart <= end ? accrue({ amount: costs, start: costStart, due, end, rateAt, lateAt }) : { interest: 0, late: 0 };

  const interest = r2(main.interest + side.interest);
  const late = r2(main.late + side.late);
  const total = r2(amount + costs + interest + late);
  const days = Math.round((end - start) / DAY);
  const outputs = {
    total,
    base: r2(amount + costs),
    interest,
    late,
    late_count: main.fees,
    due: iso(due),
  };
  if (main.next !== null) outputs.next_late = iso(main.next);
  outputs.table = {
    head: ["רכיב", "סכום", "ריבית שקלית", "דמי פיגורים"],
    rows: [["החוב", money(amount), money(main.interest), money(main.late)], ...(costs > 0 ? [["הוצאות ושכר טרחה", money(costs), money(side.interest), money(side.late)]] : [])],
  };

  const used = rates.list.filter((x) => x.from > start && x.from < end);
  const steps = [
    `התקופה: ${days.toLocaleString("en-US")} ימים, מ-${he(start)} עד ${he(end)}.`,
    `שיעור הריבית השקלית ביום הראשון: ${r3(rateAt(start))}% לשנה${used.length ? `. השיעור השתנה ${used.length === 1 ? "פעם אחת" : `${used.length} פעמים`} בתקופה, לפי מה שהזנתם` : ""}.`,
    "בכל יום נוספת ריבית: הקרן המעודכנת כפול השיעור השנתי חלקי 365.",
    "הריבית שהצטברה מצורפת לקרן פעם ב-12 חודשים, וגם במועד האחרון לתשלום.",
    `המועד האחרון לתשלום: ${he(due)}${dueIn === null ? ` (${C.payDays} ימים מיום פסק הדין, כי לא הוזן מועד אחר)` : ""}.`,
  ];
  if (mode === "none") steps.push("לא חושבו דמי פיגורים, לפי הבחירה שלכם.");
  else if (!main.fees) steps.push(end < due ? "המועד לתשלום עוד לא עבר, ולכן אין דמי פיגורים." : `עוד לא עברו ${C.lateMonths} חודשים מלאים של פיגור, ולכן אין דמי פיגורים.`);
  else steps.push(`דמי פיגורים נוספו ${main.fees === 1 ? "פעם אחת" : `${main.fees} פעמים`}, בסוף כל ${C.lateMonths} חודשים של פיגור. בכל פעם: רבע מהשיעור השנתי כפול הקרן המעודכנת. השיעור השנתי בתאריך האחרון: ${r3(lateAt(addMonths(Math.max(due, C.reform), main.fees * C.lateMonths)))}%${lateOwn === null ? " (2% ועוד מחצית הריבית השקלית, ועד 6%)" : " (כפי שהזנתם)"}.`);
  steps.push(`סך הכול: ${money(amount + costs)} + ${money(interest)} ריבית + ${money(late)} דמי פיגורים = ${money(total)}.`);

  const notes = [];
  if (!used.length && days > 92) notes.push("השתמשנו בשיעור ריבית אחד לכל התקופה. השיעור מתעדכן בכל רבעון, ולכן לתוצאה מדויקת יותר הזינו את השינויים בשדה \"שינויים בשיעור הריבית\".");
  if (rates.list.some((x) => x.from <= start)) notes.push("הזנתם שיעור שחל כבר ביום הראשון. הוא מחליף את השיעור שבשדה הראשי.");
  if (end > today) notes.push("תאריך החישוב עתידי. השיעורים לרבעונים הבאים עוד לא ידועים, ולכן זו הערכה.");
  if (due < C.reform && mode !== "none") notes.push("מועד התשלום היה לפני 1.1.2025, ולכן ספירת שלושת החודשים של דמי הפיגורים מתחילה ב-1.1.2025.");
  if (costs > 0 && costStart > end) notes.push("תאריך פסק הדין מאוחר מתאריך החישוב, ולכן לא נוספה ריבית על ההוצאות ושכר הטרחה.");
  if (mode !== "none" && lateOwn === null) notes.push("דמי הפיגורים חושבו לפי הנוסחה שבמדריך הרפורמה. התקנות קובעות גם רצפה ותקרה, ולכן כדאי להשוות לשיעור שפרסם החשב הכללי ולהזין אותו אם הוא שונה.");
  notes.push(
    "תשלומים חלקיים לא נכללים. אם שולם חלק מהחוב, חשבו עד יום התשלום, הפחיתו את התשלום וחשבו את היתרה מחדש. התוצאה תהיה מקורבת, כי בהוצאה לפועל יש סדר קבוע לזקיפת תשלומים.",
    "אם פסק הדין, הסכם או חוק אחר קובעים ריבית אחרת, הם קודמים לחישוב הזה.",
    "החישוב כללי ואינו ייעוץ משפטי.",
  );
  return { outputs, steps, notes };
}
