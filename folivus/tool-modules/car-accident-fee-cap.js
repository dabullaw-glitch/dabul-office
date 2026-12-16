// מחשבון תקרת שכר טרחה בתביעת תאונת דרכים - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// נתונים: סעיף 16 לחוק הפיצויים לנפגעי תאונות דרכים וכללי הלשכה (כל זכות, נבדק 16.12.2026). ראו car-accident-fee-cap.json.

export const CONFIG = { vatRate: 18 }; // מע"מ מ-1.1.2025

export const STAGES = {
  before: { rate: 8, label: "פשרה לפני שהוגשה תביעה לבית המשפט" },
  settled: { rate: 11, label: "פשרה אחרי שהוגשה תביעה ולפני פסק דין" },
  judgment: { rate: 13, label: "בית המשפט קבע את סכום הפיצוי בפסק דין" },
};

const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const num = (v) => (v === undefined || v === null || v === "" ? null : Number(v));
const bad = (v) => v !== null && (!Number.isFinite(v) || v < 0);

export function compute(inputs = {}) {
  const vat = 1 + CONFIG.vatRate / 100;
  const errors = [];
  const stage = Object.hasOwn(STAGES, inputs.stage || "") ? STAGES[inputs.stage] : null;
  const amount = num(inputs.amount);
  const prior = num(inputs.prior_fee);
  const askedRaw = num(inputs.asked_fee);

  if (!stage) errors.push("יש לבחור איך הסתיים התיק.");
  if (!(amount > 0) || bad(amount)) errors.push("יש להזין את סכום הפיצוי ששולם לכם, מספר גדול מאפס.");
  if (bad(prior)) errors.push("הסכום ששולם לעורך דין קודם צריך להיות מספר חיובי.");
  if (bad(askedRaw)) errors.push("הסכום שביקשו או גבו מכם צריך להיות מספר חיובי.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const withVat = inputs.asked_vat !== "without";
  const cap = r2((amount * stage.rate) / 100);
  const outputs = { cap, cap_vat: r2(cap * vat) };
  const steps = [
    `איך הסתיים התיק: ${stage.label}. האחוז המרבי הוא ${stage.rate}%.`,
    `${stage.rate}% מתוך ${money(amount)} = ${money(cap)} לפני מע"מ.`,
    `בתוספת מע"מ של ${CONFIG.vatRate}%: ${money(cap * vat)}.`,
  ];
  const notes = [];

  let left = cap;
  if (prior > 0) {
    left = r2(Math.max(0, cap - prior));
    outputs.remaining = left;
    steps.push(`עורך דין קודם קיבל ${money(prior)} לפני מע"מ. מתוך התקרה נשאר ${money(left)} לפני מע"מ לעורך הדין הנוכחי.`);
    notes.push("התקרה היא לכל עורכי הדין ביחד. החלפת עורך דין לא מגדילה את הסכום שמותר לגבות מהנפגע.");
    if (prior > cap + 0.5) notes.push("הסכום ששולם לעורך הדין הקודם כבר עובר לבדו את התקרה שחושבה.");
  }

  if (askedRaw > 0) {
    const asked = withVat ? askedRaw / vat : askedRaw;
    if (withVat) steps.push(`הסכום שביקשו או גבו, ${money(askedRaw)} כולל מע"מ, הוא ${money(asked)} לפני מע"מ.`);
    steps.push(`הסכום הזה הוא ${r2((asked / amount) * 100)}% מהפיצוי, לפני מע"מ.`);
    if (withVat) notes.push(`החישוב מניח מע"מ של ${CONFIG.vatRate}%, השיעור מ-1.1.2025. אם שילמתם לפני כן, השיעור היה נמוך יותר. במקרה כזה הזינו את הסכום לפני מע"מ, כפי שהוא מופיע בחשבונית.`);
    const over = asked - left;
    if (over > 0.5) {
      outputs.check = "הסכום גבוה מהתקרה שחושבה";
      outputs.excess = r2(over);
      outputs.excess_vat = r2(over * vat);
      steps.push(`ההפרש מעל התקרה: ${money(over)} לפני מע"מ, ${money(over * vat)} כולל מע"מ.`);
      notes.push("מי ששילם יותר מהתקרה זכאי להחזר של ההפרש, גם אם חתם על הסכם עם אחוז גבוה יותר. כדאי לבקש מעורך הדין פירוט בכתב של כל הניכויים.");
    } else outputs.check = "הסכום לא עובר את התקרה שחושבה";
  }

  if (inputs.stage === "settled") notes.push("13% מותרים רק כשבית המשפט קבע את הפיצוי. כשהתיק הסתיים בפשרה אחרי הגשת תביעה, התקרה היא 11%.");
  if (inputs.stage === "before") notes.push("אם תוגש תביעה והיא תסתיים בפשרה, התקרה תהיה 11%. אם בית המשפט יקבע את הפיצוי, היא תהיה 13%.");
  notes.push(
    "אלה סכומים מרביים ולא מחיר קבוע. אפשר להסכים על פחות.",
    "התקרה חלה על תביעה לפיצוי על נזק גוף לפי חוק הפיצויים לנפגעי תאונות דרכים. היא לא חלה על תביעה על נזק לרכב.",
    "החישוב כללי ואינו ייעוץ משפטי. הנוסח הקובע הוא סעיף 16 לחוק וכללי לשכת עורכי הדין.",
  );
  return { outputs, steps, notes };
}
