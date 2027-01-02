// מחשבון מס על הכנסה משכר דירה למגורים 2026 - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות: כל זכות (תקרת הפטור 5,654 ₪ לחודש ל-2026, פטור חלקי עד 11,308 ₪, החישוב חודשי),
// רשות המסים: מדריך "דע זכויותיך וחובותיך" (מסלול 10%: תשלום תוך 30 יום מתום שנת המס, בלי ניכויים,
// פטורים או זיכויים; מס של 31% לפחות על הכנסה שאינה מיגיעה אישית), ולוח העזר של רשות המסים ל-2026
// (מדרגות המס). נבדק 18.12.2026. ראו rental-income-tax.json.

export const CONFIG = {
  year: 2026,
  exemptCeiling: 5654, // לחודש, סך כל שכר הדירה למגורים
  reducedRate: 0.1, // מסלול 10%, סעיף 122 לפקודה
  passiveMinRate: 0.31, // שיעור מזערי על הכנסה שאינה מיגיעה אישית, למי שלא מלאו לו 60
  // מדרגות שנתיות 2026 (המדרגה האחרונה כוללת מס נוסף של 3%)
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
const yes = (v) => v === true || v === "true" || v === "on" || v === "yes" || v === 1 || v === "1";

// המס על הכנסה נוספת R מעל הכנסה אחרת O. מי שלא מלאו לו 60: כל שקל לפחות 31%.
export function regularTax(other, add, age60) {
  let tax = 0, lower = 0;
  const from = other, to = other + add;
  for (const b of CONFIG.brackets) {
    const lo = Math.max(lower, from), hi = Math.min(b.upTo, to);
    if (hi > lo) tax += (hi - lo) * (age60 ? b.rate : Math.max(b.rate, CONFIG.passiveMinRate));
    lower = b.upTo;
    if (lower >= to) break;
  }
  return tax;
}

// פטור חודשי לפי חוק הפטור: עד התקרה הכול פטור; בין התקרה לכפל התקרה הפטור קטן שקל מול שקל.
export function monthlyExempt(rent) {
  const c = CONFIG.exemptCeiling;
  if (rent <= c) return rent;
  return Math.max(0, 2 * c - rent);
}

export function compute(inputs = {}) {
  const errors = [];
  const rent = Number(inputs.monthly_rent);
  const months = has(inputs.months) ? Number(inputs.months) : 12;
  const other = has(inputs.other_income) ? Number(inputs.other_income) : 0;
  const expenses = has(inputs.annual_expenses) ? Number(inputs.annual_expenses) : 0;
  const age60 = yes(inputs.age_60);

  if (!has(inputs.monthly_rent) || !Number.isFinite(rent) || rent <= 0) errors.push("יש להזין את שכר הדירה החודשי, סכום גדול מאפס.");
  if (!Number.isInteger(months) || months < 1 || months > 12) errors.push("מספר החודשים שבהם הדירה הושכרה צריך להיות מספר שלם בין 1 ל-12.");
  if (!Number.isFinite(other) || other < 0) errors.push("ההכנסה האחרת צריכה להיות מספר חיובי או ריק.");
  if (!Number.isFinite(expenses) || expenses < 0) errors.push("ההוצאות צריכות להיות מספר חיובי או ריק.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];
  const c = CONFIG.exemptCeiling;
  const annualRent = rent * months;
  steps.push(`שכר דירה שנתי: ${money(rent)} × ${months} חודשים = ${money(annualRent)}.`);

  // מסלול פטור
  const exM = monthlyExempt(rent);
  const taxableM = rent - exM;
  let exemptStatus;
  if (rent <= c) exemptStatus = "פטור מלא";
  else if (rent < 2 * c) exemptStatus = "פטור חלקי";
  else exemptStatus = "אין פטור";
  if (rent <= c) steps.push(`מסלול פטור: ${money(rent)} לחודש לא עולה על התקרה (${money(c)}), ולכן כל שכר הדירה פטור.`);
  else if (rent < 2 * c) steps.push(`מסלול פטור: שכר הדירה עולה על התקרה ב-${money(rent - c)}. הפטור קטן באותו סכום: ${money(c)} פחות ${money(rent - c)} = ${money(exM)} פטור לחודש. החלק החייב: ${money(taxableM)} לחודש.`);
  else steps.push(`מסלול פטור: שכר הדירה הוא ${money(2 * c)} לחודש או יותר, ולכן אין פטור בכלל.`);
  const taxableExemptTrack = taxableM * months;
  const taxExemptTrack = taxableExemptTrack > 0 ? regularTax(other, taxableExemptTrack, age60) : 0;
  if (taxableExemptTrack > 0) steps.push(`מס משוער על החלק החייב במסלול הפטור (${money(taxableExemptTrack)} בשנה), לפי מדרגות המס ${age60 ? "" : "ובשיעור של 31% לפחות "}מעל ההכנסה האחרת: ${money(taxExemptTrack)}.`);

  // מסלול 10%
  const tax10 = annualRent * CONFIG.reducedRate;
  steps.push(`מסלול 10%: ${money(annualRent)} × 10% = ${money(tax10)}, בלי ניכוי הוצאות. משלמים עד 30 יום מתום שנת המס.`);

  // מסלול רגיל
  const regBase = Math.max(0, annualRent - expenses);
  const taxReg = regularTax(other, regBase, age60);
  steps.push(`מסלול רגיל: ${money(annualRent)} פחות הוצאות מוכרות ${money(expenses)} = ${money(regBase)} הכנסה חייבת. מס משוער ${age60 ? "לפי מדרגות המס" : "לפי מדרגות המס ובשיעור של 31% לפחות (לא מלאו 60)"}, מעל הכנסה אחרת של ${money(other)}: ${money(taxReg)}.`);

  const options = [
    { name: "מסלול פטור", tax: taxExemptTrack },
    { name: "מסלול 10%", tax: tax10 },
    { name: "מסלול רגיל", tax: taxReg },
  ];
  const minTax = Math.min(...options.map((o) => o.tax));
  const lowest = options.filter((o) => Math.abs(o.tax - minTax) < 0.5).map((o) => o.name).join(" או ");

  const pct = (t) => (annualRent > 0 ? ((t / annualRent) * 100).toFixed(1) + "%" : "0%");
  const outputs = {
    lowest_track: lowest,
    exempt_status: exemptStatus,
    exempt_monthly: r2(exM),
    tax_exempt_track: r2(taxExemptTrack),
    tax_10: r2(tax10),
    tax_regular: r2(taxReg),
    annual_rent: r2(annualRent),
    compare_table: {
      head: ["מסלול", "מס שנתי משוער", "מתוך שכר הדירה"],
      rows: options.map((o) => [o.name, money(o.tax), pct(o.tax)]),
    },
  };

  if (!has(inputs.other_income)) notes.push("לא הזנתם הכנסה אחרת, ולכן החישוב במסלול הפטור ובמסלול הרגיל מניח שאין לכם הכנסות נוספות בשנה. עם שכר או פנסיה המס בשני המסלולים האלה עשוי להיות גבוה יותר.");
  if (!age60) notes.push("מי שלא מלאו לו 60 בשנת המס משלם על שכר דירה במסלול הרגיל מס של 31% לפחות, כי זו הכנסה שאינה מיגיעה אישית. מגיל 60 חלות מדרגות המס הרגילות.");
  if (other + regBase > CONFIG.brackets[5].upTo) notes.push("בהכנסה שנתית גבוהה חל מס יסף, ועל הכנסה שאינה מיגיעה אישית השיעור עשוי להיות גבוה מזה שבחישוב. בדקו עם רואה חשבון.");
  notes.push(
    `תקרת הפטור (${money(c)} לחודש ב-${CONFIG.year}) נבדקת כל חודש בנפרד, על סך שכר הדירה מכל הדירות למגורים. הכלי מניח שכר דירה זהה בכל חודש.`,
    "החישוב לא כולל נקודות זיכוי, קיזוז הפסדים ופחת. במסלול הרגיל ההוצאות המוכרות בפועל נקבעות לפי הכללים של רשות המסים.",
    "מסלול 10% מחייב תשלום עד 30 יום מתום שנת המס (בדרך כלל עד 30 בינואר). תשלום באיחור מוסיף הפרשי הצמדה וריבית.",
    "החישוב כללי ואינו ייעוץ משפטי או ייעוץ מס.",
  );
  return { outputs, steps, notes };
}

export default compute;
