// מחשבון תקרת שכר טרחה בתביעות ביטוח לאומי - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// נתונים מ-1.1.2026 (ביטוח לאומי וכל זכות, נבדק 15.12.2026). ראו ni-lawyer-fee-cap.json.

export const CONFIG = {
  year: 2026,
  openingFee: 961, // דמי פתיחת תיק
  basicSum: 961, // תוספת (סכום יסודי) בגמלה נמוכה
  lowBenefit: 1440, // גמלה ממוצעת עד הסכום הזה נחשבת נמוכה
  maxMonths: 60,
  retroShare: 60, // עד 60% מהתשלום הרטרואקטיבי
  monthlyShare: 25, // עד 25% מהקצבה החודשית
  vatRate: 18, // מ-1.1.2025
};

// low: אחוז בגמלה נמוכה (עם פתיחת תיק ותוספת), open: עם דמי פתיחת תיק, flat: בלי דמי פתיחת תיק
export const RATES = {
  pension: {
    assist: { low: 10.25, open: 11.25, flat: 12.25 },
    committee: { low: 12.75, open: 13.75, flat: 15 },
    court_full: { low: 23, open: 24, flat: 25.5 },
    court_only: { low: 11, open: 12, flat: 13.5 },
  },
  work_pension: {
    assist: { low: 10.25, open: 11.25, flat: 12.25 },
    committee: { low: 14.75, open: 15.75, flat: 17 },
    court_full: { low: 23, open: 24, flat: 25.5 },
    court_only: { low: 11, open: 12, flat: 13.5 },
  },
  work_grant: {
    assist: { open: 13, flat: 14 },
    committee: { open: 16, flat: 17 },
    court_full: { open: 24, flat: 25.5 },
    court_only: { open: 12, flat: 13.5 },
  },
};

const FIXED = {
  fixed_double: "הכרה בפגיעה בעבודה ודמי פגיעה, או שיקום מקצועי",
  fixed_single: "הלוואה או החזר הוצאות בניידות",
};
const STAGES = {
  assist: "עזרה בהגשת התביעה, בלי ייצוג של עורך דין בוועדה או בבית הדין",
  committee: "ייצוג של עורך דין בוועדה רפואית או בוועדת ערר",
  court_full: "טיפול של עורך דין בתביעה וגם ייצוג בבית הדין לעבודה",
  court_only: "ייצוג של עורך דין בבית הדין לעבודה בלבד",
};

const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const num = (v) => (v === undefined || v === null || v === "" ? null : Number(v));
const bad = (v) => v !== null && (!Number.isFinite(v) || v < 0);

export function compute(inputs = {}) {
  const C = CONFIG;
  const errors = [];
  const claim = inputs.claim_type;
  const fixed = Object.hasOwn(FIXED, claim || "");
  const grant = claim === "work_grant";
  const stage = inputs.stage;
  const monthly = num(inputs.monthly_benefit);
  const months = num(inputs.months) ?? C.maxMonths;
  const grantSum = num(inputs.grant_amount);
  const retro = num(inputs.retro_amount);
  const asked = num(inputs.asked_fee);

  if (!fixed && !Object.hasOwn(RATES, claim || "")) errors.push("יש לבחור את סוג התביעה.");
  else if (!fixed) {
    if (!Object.hasOwn(STAGES, stage || "")) errors.push("יש לבחור מה המייצג עושה.");
    if (grant) {
      if (!(grantSum > 0) || bad(grantSum)) errors.push("יש להזין את סכום המענק.");
    } else {
      if (!(monthly > 0) || bad(monthly)) errors.push("יש להזין את הקצבה החודשית.");
      if (!Number.isInteger(months) || months < 1) errors.push("מספר החודשים צריך להיות מספר שלם, 1 ומעלה.");
      if (bad(retro)) errors.push("התשלום הרטרואקטיבי צריך להיות מספר חיובי.");
    }
  }
  if (bad(asked)) errors.push("הסכום שביקשו מכם צריך להיות מספר חיובי.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];
  const outputs = {};
  let withOpen;
  let flat = null;

  if (fixed) {
    const dbl = claim === "fixed_double";
    withOpen = C.openingFee + (dbl ? C.basicSum : 0);
    outputs.fixed_cap = withOpen;
    outputs.fixed_cap_vat = r2(withOpen * (1 + C.vatRate / 100));
    steps.push(`סוג התביעה: ${FIXED[claim]}. כאן התקרה היא סכום קבוע ולא אחוז.`);
    steps.push(dbl
      ? `דמי פתיחת תיק ${money(C.openingFee)} ועוד תוספת של ${money(C.basicSum)} = ${money(withOpen)}.`
      : `דמי פתיחת תיק בלבד: ${money(C.openingFee)}.`);
    if (dbl) notes.push("אם אותו מייצג מטפל גם בתביעה לקצבה או למענק על אותו אירוע, לא גובים דמי פתיחת תיק נוספים.");
  } else {
    const rate = RATES[claim][stage];
    steps.push(`מה המייצג עושה: ${STAGES[stage]}.`);
    let base;
    let low = false;
    if (grant) {
      base = grantSum;
      steps.push(`האחוז מחושב מסכום המענק: ${money(base)}.`);
    } else {
      const counted = Math.min(months, C.maxMonths);
      base = monthly * counted;
      const avg = base / C.maxMonths;
      low = avg <= C.lowBenefit;
      steps.push(`האחוז מחושב מהקצבה של ${counted} חודשים${months > C.maxMonths ? ` (לכל היותר ${C.maxMonths})` : ""}: ${money(monthly)} כפול ${counted} = ${money(base)}.`);
      if (counted < C.maxMonths) steps.push(`קצבה ממוצעת: ${money(base)} חלקי ${C.maxMonths} = ${money(avg)}.`);
      steps.push(low
        ? `הקצבה הממוצעת לא עולה על ${money(C.lowBenefit)}, ולכן זו גמלה נמוכה: האחוז קטן יותר, ומותרת תוספת של ${money(C.basicSum)}.`
        : `הקצבה הממוצעת גבוהה מ-${money(C.lowBenefit)}, ולכן אין תוספת מעבר לדמי פתיחת התיק.`);
    }
    const p1 = low ? rate.low : rate.open;
    const add = C.openingFee + (low ? C.basicSum : 0);
    withOpen = r2((base * p1) / 100 + add);
    flat = r2((base * rate.flat) / 100);
    steps.push(`מסלול עם דמי פתיחת תיק: ${p1}% מתוך ${money(base)}, ועוד ${money(add)} = ${money(withOpen)}.`);
    steps.push(`מסלול בלי דמי פתיחת תיק: ${rate.flat}% מתוך ${money(base)} = ${money(flat)}.`);
    outputs.with_opening = withOpen;
    outputs.no_opening = flat;
    outputs.with_opening_vat = r2(withOpen * (1 + C.vatRate / 100));
    outputs.no_opening_vat = r2(flat * (1 + C.vatRate / 100));
    if (!grant) {
      outputs.monthly_limit = r2((monthly * C.monthlyShare) / 100);
      if (retro > 0) outputs.retro_limit = r2((retro * C.retroShare) / 100);
    }
    if (stage !== "assist") notes.push("האחוזים האלה מותרים רק לעורך דין. מי שאינו עורך דין, למשל חברה למימוש זכויות, מוגבל לאחוזים של עזרה בהגשת התביעה.");
    if (stage.startsWith("court")) notes.push("התקרה לא חלה על הליך בבית הדין שנועד לקבל קצבה לתקופה של יותר מ-12 חודשים לאחור.");
    if (grant) notes.push("אם לפני המענק שולמה קצבה לפי נכות זמנית, החישוב שונה: לוקחים בחשבון גם את חודשי הקצבה וגם חלק מהמענק.");
    else {
      notes.push(`תשלום מואץ מותר רק אם הסכמתם לו בכתב: עד ${C.retroShare}% מהתשלום הרטרואקטיבי, והיתרה בתשלומים של עד ${C.monthlyShare}% מהקצבה החודשית.`);
      notes.push("אם כבר קיבלתם קצבה לפני התביעה, כמו הבטחת הכנסה, התקרה מחושבת לפי כללים מיוחדים. לפעמים האחוז הוא רק מההפרש בין הקצבאות, ולפעמים מתווסף סכום קבוע.");
      if (claim === "pension") notes.push("אם הקצבה אושרה בלי שהוזמנתם לוועדה רפואית, התקרה יכולה להיות סכום קבוע ולא אחוז.");
    }
  }

  if (asked > 0) {
    const caps = flat === null ? [withOpen] : [withOpen, flat];
    const hi = Math.max(...caps);
    const lo = Math.min(...caps);
    if (asked > hi + 0.5) {
      outputs.check = "הסכום שביקשו גבוה מהתקרה שחושבה";
      steps.push(`ביקשו מכם ${money(asked)}. זה ${money(asked - hi)} יותר מהתקרה${caps.length > 1 ? " הגבוהה מבין שני המסלולים" : ""}.`);
      notes.push("אסור לגבות מעל התקרה, גם אם הסכמתם לכך. לפני שמשלמים, כדאי לבקש מהמייצג פירוט בכתב ולפנות לסיוע המשפטי במשרד המשפטים.");
    } else if (asked > lo + 0.5) {
      outputs.check = "תלוי במסלול שנבחר בהסכם";
      steps.push(`ביקשו מכם ${money(asked)}. הסכום עובר את התקרה במסלול אחד ולא עובר אותה במסלול השני. בדקו בהסכם אם נקבעו דמי פתיחת תיק.`);
    } else {
      outputs.check = "הסכום שביקשו לא עובר את התקרה שחושבה";
      steps.push(`ביקשו מכם ${money(asked)}. הסכום לא עובר את התקרה שחושבה.`);
    }
  }

  notes.push(
    "אלה סכומים מרביים ולא מחיר קבוע. אפשר להסכים על פחות.",
    "הסכומים לא כוללים הוצאות כמו אגרות וחוות דעת רפואית.",
    "החישוב כללי ואינו ייעוץ משפטי. הנוסח הקובע הוא חוק הביטוח הלאומי וההסכם שחתמתם עליו.",
  );
  return { outputs, steps, notes };
}
