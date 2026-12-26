// סיכום זכויות עובד זר בסיעוד - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// נתונים לפי חוברת הזכויות של רשות האוכלוסין וההגירה לשנת 2026, והסכומים המרביים לניכוי לפי הזנת המשתמש (עודכנו 7.12.2026). ראו foreign-caregiver-rights.json.

export const CONFIG = {
  year: 2026,
  minimumMonthlyWage: 6443.85, // מ-1.4.2026
  // הסכומים המרביים לניכוי (מגורים, ביטוח רפואי, הוצאות נלוות) מוזנים בידי המשתמש: הם עודכנו ב-1.9.2026
  // (משרד העבודה) ומתעדכנים ב-1 בינואר בכל שנה. ביטוח רפואי: מחצית מעלות הביטוח למעסיק, עד התקרה שהוזנה.
  medicalShareOfCost: 0.5,
  totalDeductionCapRate: 0.25,
  weeklyRestHours: 25,
  holidaysPerYear: 9,
  sickDaysPerMonth: 1.5,
  sickDaysMax: 90,
  vacationDays(year) {
    if (year <= 5) return 16;
    if (year === 6) return 18;
    if (year === 7) return 21;
    return Math.min(28, 21 + (year - 7));
  },
  recuperationDays(year) {
    if (year <= 1) return 5;
    if (year <= 3) return 6;
    if (year <= 10) return 7;
    return null; // מעבר ל-10 שנים: לא אומת בחוברת
  },
};

const r2 = (x) => Math.round(x * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const opt = (v) => (v === undefined || v === null || v === "" ? null : Number(v));

export function compute(inputs = {}) {
  const errors = [];
  const gross = Number(inputs.gross_monthly);
  const housingMax = opt(inputs.housing_max);
  const medicalMax = opt(inputs.medical_max);
  const utilitiesMax = opt(inputs.utilities_max);
  const insCost = opt(inputs.employer_insurance_cost);
  const year = inputs.seniority_year === undefined || inputs.seniority_year === "" || inputs.seniority_year === null ? 1 : Number(inputs.seniority_year);
  const claimed = opt(inputs.total_deductions_claimed);

  if (!Number.isFinite(gross) || gross <= 0) errors.push("יש להזין שכר חודשי ברוטו גדול מאפס.");
  for (const [v, label] of [[housingMax, "הסכום המרבי למגורים"], [medicalMax, "הסכום המרבי לביטוח רפואי"], [utilitiesMax, "הסכום המרבי להוצאות נלוות"]]) {
    if (v !== null && (!Number.isFinite(v) || v < 0)) errors.push(`השדה "${label}" צריך להיות מספר חיובי או ריק.`);
  }
  if (insCost !== null && (!Number.isFinite(insCost) || insCost < 0)) errors.push("עלות הביטוח הרפואי צריכה להיות מספר חיובי.");
  if (!Number.isInteger(year) || year < 1 || year > 60) errors.push("שנת העבודה צריכה להיות מספר שלם מ-1 ומעלה.");
  if (claimed !== null && (!Number.isFinite(claimed) || claimed < 0)) errors.push("סך הניכויים צריך להיות מספר חיובי.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const warnings = [];
  const minOk = gross + 0.5 >= CONFIG.minimumMonthlyWage;
  steps.push(`שכר מינימום חודשי ל-${CONFIG.year} (מ-1.4.2026): ${money(CONFIG.minimumMonthlyWage)}. השכר שהוזן ${minOk ? "אינו נמוך ממנו" : "נמוך ממנו"}.`);
  if (!minOk) warnings.push("השכר נמוך משכר המינימום למשרה מלאה.");

  const housing = housingMax;
  if (housing !== null) steps.push(`ניכוי מרבי למגורים לפי הסכום שהזנתם: ${money(housing)}.`);
  else steps.push("לא הוזן הסכום המרבי לניכוי בעד מגורים. מ-1.9.2026, במבנה קבע: ירושלים 1,095 ₪, תל אביב 1,257 ₪, מרכז 1,030 ₪, חיפה, דרום וצפון 999 ₪ (משרד העבודה). הסכומים מתעדכנים ב-1 בינואר בכל שנה.");
  let medical = null;
  if (insCost !== null && medicalMax !== null) medical = Math.min(medicalMax, insCost * CONFIG.medicalShareOfCost);
  else if (insCost !== null) medical = insCost * CONFIG.medicalShareOfCost;
  else if (medicalMax !== null) medical = medicalMax;
  if (medical !== null) steps.push(`ניכוי מרבי לביטוח רפואי: ${money(medical)} (מחצית מעלות הביטוח למעסיק${medicalMax !== null ? `, ולא יותר מ-${money(medicalMax)} שהזנתם` : ", ולא יותר מהסכום המרבי שמפרסמת רשות האוכלוסין וההגירה"}).`);
  else steps.push("לא הוזנו עלות הביטוח הרפואי או הסכום המרבי לניכוי בעדו, ולכן הניכוי לביטוח רפואי לא חושב.");
  const utilities = utilitiesMax;
  if (utilities !== null) steps.push(`ניכוי מרבי להוצאות נלוות לפי הסכום שהזנתם: ${money(utilities)}.`);
  const itemsTotal = (housing || 0) + (medical || 0) + (utilities || 0);
  const cap = gross * CONFIG.totalDeductionCapRate;
  const permitted = itemsTotal > 0 ? Math.min(itemsTotal, cap) : null;
  steps.push(`סך הניכויים בעד מגורים ובעד ביטוח רפואי לא יעלה על 25% מהשכר החודשי (${money(cap)}), לפי משרד העבודה.${permitted !== null ? ` סך הניכויים המרבי לפי הסכומים שהוזנו: ${money(permitted)}.` : ""}`);
  if (housing === null || medical === null) warnings.push("חלק מהסכומים המרביים לא הוזנו, ולכן סך הניכויים המרבי חלקי.");
  if (claimed !== null && permitted !== null && claimed > permitted + 0.5) warnings.push(`הניכויים בתלוש (${money(claimed)}) גבוהים מהמרבי המותר לפי הנתונים (${money(permitted)}).`);

  const vac = CONFIG.vacationDays(year);
  const rec = CONFIG.recuperationDays(year);
  steps.push(`חופשה שנתית בשנת העבודה ה-${year}: ${vac} ימים קלנדריים בתשלום.`);
  steps.push(rec === null ? "ימי הבראה אחרי השנה העשירית: יש לבדוק מול צו ההרחבה." : `ימי הבראה בשנת העבודה ה-${year}: ${rec}.`);
  steps.push(`מנוחה שבועית: לפחות ${CONFIG.weeklyRestHours} שעות רצופות למטפל שגר אצל המטופל. ימי חג: עד ${CONFIG.holidaysPerYear} בשנה. ימי מחלה: ${CONFIG.sickDaysPerMonth} לכל חודש, עד ${CONFIG.sickDaysMax}.`);

  return {
    outputs: {
      minimum_wage_ok: minOk,
      max_housing_deduction: housing === null ? null : r2(housing),
      max_medical_deduction: medical === null ? null : r2(medical),
      max_utilities_deduction: utilities === null ? null : r2(utilities),
      max_total_deductions: permitted === null ? null : r2(permitted),
      vacation_days: vac,
      recuperation_days: rec,
      warnings,
    },
    steps,
  };
}
