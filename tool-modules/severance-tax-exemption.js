// מחשבון פטור ממס על פיצויי פיטורים 2026 - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות: לוח העזר של רשות המסים ל-2026 (תקרת הפטור 13,750 ₪ לשנת עבודה, סעיף 9(7א)),
// דף השירות של רשות המסים לפריסה (טופס 116ג, סעיף 8(ג)) וכל זכות (נבדק 18.12.2026).
// ראו severance-tax-exemption.json.

export const CONFIG = {
  year: 2026,
  ceilingPerYear: 13750, // סעיף 9(7א)(א), לכל שנת עבודה
  salaryFactor: 1.5, // הפטור לשנה לא עולה על 150% מהשכר החודשי האחרון
  maxSpreadYears: 6,
  minYearsForward: 6, // פריסה קדימה: לפחות 6 שנות ותק אצל אותו מעסיק
  yearsPerForwardYear: 4, // שנת פריסה קדימה לכל 4 שנות עבודה
  // מדרגות שנתיות 2026 על הכנסה מיגיעה אישית (המדרגה האחרונה כוללת מס נוסף של 3%)
  brackets: [
    { upTo: 84120, rate: 0.1 },
    { upTo: 120720, rate: 0.14 },
    { upTo: 228000, rate: 0.2 },
    { upTo: 301200, rate: 0.31 },
    { upTo: 560280, rate: 0.35 },
    { upTo: 721560, rate: 0.47 },
    { upTo: Infinity, rate: 0.5 },
  ],
};

const r2 = (x) => Math.round(x * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";

function parseDate(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s ?? "").trim());
  if (!m) return null;
  const dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (dt.getUTCFullYear() !== +m[1] || dt.getUTCMonth() !== +m[2] - 1 || dt.getUTCDate() !== +m[3]) return null;
  return dt;
}

// ותק בשנים: חודשים מלאים חלקי 12, ועוד ימים שנותרו חלקי 365 (יום הסיום נספר כיום עבודה)
export function seniorityYears(start, end) {
  const after = new Date(end.getTime() + 86400000);
  let months = (after.getUTCFullYear() - start.getUTCFullYear()) * 12 + (after.getUTCMonth() - start.getUTCMonth());
  if (after.getUTCDate() < start.getUTCDate()) months -= 1;
  months = Math.max(0, months);
  const base = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + months, 1));
  const lastDay = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + 1, 0)).getUTCDate();
  base.setUTCDate(Math.min(start.getUTCDate(), lastDay));
  const days = Math.max(0, Math.round((after.getTime() - base.getTime()) / 86400000));
  return { years: months / 12 + days / 365, months, days };
}

export function taxOn(income) {
  let tax = 0, lower = 0;
  for (const b of CONFIG.brackets) {
    if (income <= lower) break;
    tax += (Math.min(income, b.upTo) - lower) * b.rate;
    lower = b.upTo;
  }
  return tax;
}

// המס הנוסף שנוצר מהוספת סכום להכנסה השנתית (בלי נקודות זיכוי, שלא משתנות)
const extraTax = (base, add) => taxOn(base + add) - taxOn(base);

export function forwardYears(years) {
  if (years < CONFIG.minYearsForward) return 0;
  return Math.min(CONFIG.maxSpreadYears, Math.round(years / CONFIG.yearsPerForwardYear));
}

export function backwardYears(years) {
  return Math.max(1, Math.min(CONFIG.maxSpreadYears, Math.floor(years)));
}

export function compute(inputs = {}) {
  const errors = [];
  const start = parseDate(inputs.start_date);
  const end = parseDate(inputs.end_date);
  const salary = Number(inputs.last_monthly_salary);
  const grant = Number(inputs.grant_amount);
  const income = has(inputs.annual_income) ? Number(inputs.annual_income) : null;

  if (!start) errors.push("יש להזין תאריך תחילת עבודה תקין.");
  if (!end) errors.push("יש להזין את יום העבודה האחרון בתאריך תקין.");
  if (start && end && end < start) errors.push("יום העבודה האחרון מוקדם מתאריך התחילה.");
  if (!has(inputs.last_monthly_salary) || !Number.isFinite(salary) || salary <= 0) errors.push("יש להזין שכר חודשי אחרון גדול מאפס.");
  if (!has(inputs.grant_amount) || !Number.isFinite(grant) || grant < 0) errors.push("יש להזין את סכום הפיצויים (0 או יותר).");
  if (income !== null && (!Number.isFinite(income) || income < 0)) errors.push("ההכנסה השנתית צריכה להיות מספר חיובי או ריק.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];
  const { years, months, days } = seniorityYears(start, end);
  steps.push(`ותק: ${Math.floor(months / 12)} שנים, ${months % 12} חודשים ו-${days} ימים, כלומר כ-${years.toFixed(3)} שנים.`);

  const bySalary = salary * CONFIG.salaryFactor;
  const perYear = Math.min(CONFIG.ceilingPerYear, bySalary);
  const maxExempt = perYear * years;
  steps.push(`פטור לכל שנת עבודה: הנמוך מבין 150% מהשכר האחרון (${money(bySalary)}) ובין התקרה ל-${CONFIG.year} (${money(CONFIG.ceilingPerYear)}), כלומר ${money(perYear)}.`);
  steps.push(`תקרת הפטור הכוללת: ${money(perYear)} × ${years.toFixed(3)} שנים = ${money(maxExempt)}.`);

  const exempt = Math.min(grant, maxExempt);
  const taxable = Math.max(0, grant - maxExempt);
  steps.push(`מתוך ${money(grant)}: פטור ${money(exempt)}, חייב במס ${money(taxable)}.`);

  const fwd = forwardYears(years);
  const back = backwardYears(years);
  steps.push(
    fwd
      ? `פריסה קדימה: שנה אחת לכל 4 שנות עבודה, עד 6 שנים. אצלכם עד ${fwd} שנים.`
      : "פריסה קדימה: נדרשים לפחות 6 שנות ותק אצל אותו מעסיק, ולכן לפי הנתונים אין פריסה קדימה.",
    `פריסה אחורה: שנה אחת לכל שנת ותק, עד 6 שנים כולל שנת התשלום. אצלכם עד ${back} שנים.`,
  );

  const outputs = {
    exempt_amount: r2(exempt),
    taxable_amount: r2(taxable),
    max_exempt: r2(maxExempt),
    per_year: r2(perYear),
    seniority_years: r2(years),
    spread_forward: fwd,
    spread_backward: back,
  };

  if (taxable > 0 && income !== null) {
    const lump = extraTax(income, taxable);
    outputs.tax_lump = r2(lump);
    steps.push(`מס משוער על החלק החייב בשנה אחת: המס על ${money(income + taxable)} פחות המס על ${money(income)} = ${money(lump)}.`);
    const rows = [["בשנה אחת", money(taxable), money(lump)]];
    for (const [label, n] of [["פריסה קדימה", fwd], ["פריסה אחורה", back]]) {
      if (n > 1) {
        const t = n * extraTax(income, taxable / n);
        rows.push([`${label} על ${n} שנים`, `${money(taxable / n)} בכל שנה`, money(t)]);
      }
    }
    outputs.spread_table = { head: ["אפשרות", "הכנסה חייבת", "מס משוער"], rows };
    if (rows.length > 1) notes.push("ההשוואה בין האפשרויות מניחה שההכנסה האחרת שלכם זהה בכל שנה. בפועל המס בכל שנה תלוי בהכנסה של אותה שנה, ובפריסה אחורה גם במס ששולם אז.");
    else if (taxable > 0) notes.push("לפי הנתונים אין אפשרות לפרוס על יותר משנה אחת.");
  } else if (taxable > 0) {
    notes.push("כדי לקבל הערכה של המס על החלק החייב ולהשוות בין אפשרויות הפריסה, הזינו את ההכנסה החייבת השנתית שלכם בלי הפיצויים.");
  } else {
    notes.push("כל הסכום שהזנתם נמצא בתוך תקרת הפטור, ולכן לפי החישוב לא אמור להיות עליו מס הכנסה.");
  }

  notes.push(
    "פטור שקיבלתם על מענקי פרישה קודמים, ובחירה ברצף פיצויים או ברצף קצבה, יכולים לשנות את הפטור. הפטור בפועל נקבע מול פקיד השומה לפי טופס 161.",
    "פדיון ימי חופשה ודמי הבראה אינם פיצויים, וחייבים במס בכל מקרה. אל תכללו אותם בסכום.",
    "החישוב כללי ואינו ייעוץ משפטי או ייעוץ מס.",
  );
  return { outputs, steps, notes };
}
