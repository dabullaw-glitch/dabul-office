// מחשבון קצבת נכות מעבודה או מענק - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// נתונים מ-1.1.2026 (ביטוח לאומי). ראו work-disability-pension.json.

export const CONFIG = {
  year: 2026,
  wageShare: 0.75, // דמי פגיעה: 75% מהשכר
  quarterDays: 90, // שכר 3 חודשים חלקי 90
  daysInMonth: 30, // קצבה מלאה = דמי פגיעה ליום כפול 30
  maxFullPension: 39428, // קצבה חודשית מרבית ב-100% נכות
  minDegree: 9,
  pensionDegree: 20, // מנכות יציבה של 20%: קצבה חודשית
  grantMonths: 43,
  averageWage: 13769, // לנפגע לפני גיל 21: חישוב כאילו ההכנסה היא השכר הממוצע
};

const r2 = (x) => Math.round(x * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const num = (v) => (v === undefined || v === null || v === "" ? null : Number(v));
const yes = (v) => v === true || v === "true";

export function compute(inputs = {}) {
  const errors = [];
  const degree = num(inputs.degree);
  const daily0 = num(inputs.daily_allowance);
  const income = num(inputs.income_3_months);
  const temporary = inputs.status === "temporary";
  const under21 = yes(inputs.under_21);

  if (degree === null || !Number.isFinite(degree) || degree < 0 || degree > 100) errors.push("יש להזין אחוז נכות בין 0 ל-100, כפי שקבעה הוועדה הרפואית.");
  if (daily0 !== null && (!Number.isFinite(daily0) || daily0 < 0)) errors.push("דמי הפגיעה ליום צריכים להיות מספר חיובי.");
  if (income !== null && (!Number.isFinite(income) || income < 0)) errors.push("השכר ב-3 החודשים צריך להיות מספר חיובי.");
  if (!errors.length && !(daily0 > 0) && !(income > 0)) errors.push("יש להזין את דמי הפגיעה ליום, או את סך השכר ב-3 החודשים שלפני הפגיעה.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];
  const general = "החישוב כללי ואינו ייעוץ משפטי. הסכום הקובע הוא זה שביטוח לאומי קובע.";

  if (degree < CONFIG.minDegree) {
    steps.push(`אחוז הנכות (${degree}%) נמוך מ-${CONFIG.minDegree}%. מתחת לרף הזה אין קצבה ואין מענק.`);
    notes.push("אם לא מסכימים עם האחוז שנקבע, אפשר להגיש ערר לוועדה הרפואית לעררים בתוך 30 ימים.", general);
    return { outputs: { result: `אין זכאות מתחת ל-${CONFIG.minDegree}% נכות` }, steps, notes };
  }

  let daily;
  if (daily0 > 0) {
    daily = daily0;
    steps.push(`דמי הפגיעה ליום לפי מה שהזנתם: ${money(daily)}.`);
  } else {
    daily = (income / CONFIG.quarterDays) * CONFIG.wageShare;
    steps.push(`דמי פגיעה ליום: שכר של ${money(income)} ב-3 חודשים, חלקי ${CONFIG.quarterDays}, כפול 75% = ${money(daily)}.`);
  }
  const floor = (CONFIG.averageWage * CONFIG.wageShare) / CONFIG.daysInMonth;
  if (under21 && daily < floor) {
    daily = floor;
    steps.push(`הפגיעה הייתה לפני גיל 21, ודמי הפגיעה נמוכים. לכן מחשבים כאילו השכר הוא השכר הממוצע (${money(CONFIG.averageWage)}), כלומר ${money(floor)} ליום.`);
    notes.push("החישוב המוגדל לנפגע לפני גיל 21 לא חל על חבר קיבוץ. לנפגע לפני גיל 18 ייתכנו כללים אחרים. כדאי לבדוק מול ביטוח לאומי.");
  }

  let full = daily * CONFIG.daysInMonth;
  steps.push(`קצבה חודשית ב-100% נכות: ${money(daily)} כפול ${CONFIG.daysInMonth} = ${money(full)}.`);
  if (full > CONFIG.maxFullPension) {
    full = CONFIG.maxFullPension;
    steps.push(`הסכום גבוה מהמרבי (${money(CONFIG.maxFullPension)} לחודש, מ-1.1.2026), ולכן הוגבל.`);
  }
  const monthly = (full * degree) / 100;
  steps.push(`לפי ${degree}% נכות: ${money(full)} כפול ${degree}% = ${money(monthly)} לחודש.`);

  const outputs = {};
  if (!temporary && degree < CONFIG.pensionDegree) {
    const grant = monthly * CONFIG.grantMonths;
    outputs.result = "מענק חד פעמי";
    outputs.grant = r2(grant);
    outputs.monthly_base = r2(monthly);
    steps.push(`נכות יציבה של ${CONFIG.minDegree}% עד פחות מ-${CONFIG.pensionDegree}% מזכה במענק חד פעמי: ${money(monthly)} כפול ${CONFIG.grantMonths} = ${money(grant)}.`);
    notes.push("אם המצב יחמיר והנכות תגיע ל-20% או יותר, תשולם קצבה חודשית, וחלק מהמענק עשוי להתקזז ממנה.");
  } else {
    outputs.result = temporary ? "קצבה חודשית לתקופת הנכות הזמנית" : "קצבה חודשית";
    outputs.monthly_pension = r2(monthly);
    if (!temporary) outputs.yearly_pension = r2(monthly * 12);
    steps.push(temporary
      ? `נכות זמנית של ${CONFIG.minDegree}% ומעלה מזכה בקצבה חודשית, כל עוד הקביעה הזמנית בתוקף.`
      : `נכות יציבה של ${CONFIG.pensionDegree}% ומעלה מזכה בקצבה חודשית.`);
    if (temporary) notes.push("בסוף תקופת הנכות הזמנית נקבעת דרגת נכות חדשה. אם הנכות היציבה תהיה 9% עד פחות מ-20%, ישולם מענק חד פעמי במקום קצבה.");
    else notes.push("בנכות יציבה של 20% ומעלה אפשר, בתנאים מסוימים, לבקש להמיר את הקצבה לתשלום חד פעמי (היוון). כדאי להתייעץ לפני שמבקשים, כי ההחלטה משפיעה על שנים קדימה.");
  }
  notes.push(
    "הכלי מחשב לפי הכללים של היום. בפגיעות ישנות, ובמיוחד מלפני יולי 2003, המענק והזכאות יכולים להיות שונים.",
    "בפגיעה משנים קודמות, דמי הפגיעה ליום מתעדכנים עם השנים. אם הזנתם סכום ישן, הקצבה של היום יכולה להיות גבוהה יותר.",
    general,
  );
  return { outputs, steps, notes };
}
