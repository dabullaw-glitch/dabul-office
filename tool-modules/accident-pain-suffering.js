// מחשבון כאב וסבל (נזק שאינו נזק ממון) בתאונת דרכים - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// נתונים: סעיף 4(א)(3) ו-4(ב) לחוק הפיצויים ותקנות 2 עד 4 לתקנות מ-1976 (ביטוח לאומי, נבדק 2.1.2027). ראו accident-pain-suffering.json.

export const CONFIG = {
  perHospitalDay: 0.2, // שני פרומיל מהסכום המרבי לכל יום אשפוז
  perDisabilityPoint: 1, // אחוז אחד מהסכום המרבי לכל אחוז נכות צמיתה
  ageFrom: 30,
  ageCutPerYear: 1, // אחוז הפחתה מרכיב הנכות לכל שנה מעל גיל 30
  fallbackMax: 10, // תקנה 2(ב)
  deathPercent: 25, // תקנה 4
};

const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const money = (x) => Math.round(x).toLocaleString("en-US") + " ₪";
const num = (v) => (v === undefined || v === null || v === "" ? null : Number(v));
const bad = (v) => v !== null && (!Number.isFinite(v) || v < 0);

export function compute(inputs = {}) {
  const errors = [];
  const death = inputs.outcome === "death";
  const age = num(inputs.age);
  const disability = num(inputs.disability) ?? 0;
  const days = num(inputs.hospital_days) ?? 0;
  const max = num(inputs.max_amount);

  if (!death) {
    if (age === null || bad(age) || age > 120) errors.push("יש להזין את גיל הנפגע ביום התאונה, מספר בין 0 ל-120.");
    if (bad(disability) || disability > 100) errors.push("אחוזי הנכות צריכים להיות מספר בין 0 ל-100.");
    if (bad(days) || days > 20000) errors.push("מספר ימי האשפוז צריך להיות מספר חיובי.");
  }
  if (bad(max)) errors.push("הסכום המרבי צריך להיות מספר חיובי.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const hasMax = max > 0;
  const of = (p) => r2((max * p) / 100);
  const outputs = {};
  const steps = [];
  const notes = [];

  if (death) {
    outputs.percent = CONFIG.deathPercent;
    outputs.basis = "פיצוי לעיזבון";
    steps.push(`כשהתאונה גרמה למוות, העיזבון מקבל על נזק לא ממוני ${CONFIG.deathPercent}% מהסכום המרבי (תקנה 4).`);
    if (hasMax) {
      outputs.amount = of(CONFIG.deathPercent);
      steps.push(`${CONFIG.deathPercent}% מתוך ${money(max)} = ${money(outputs.amount)}.`);
    }
    notes.push("זה רכיב אחד בלבד. לתלויים ולעיזבון יכולים להיות רכיבי פיצוי נוספים, כמו אובדן תמיכה או הוצאות קבורה.");
  } else {
    const years = Math.max(0, Math.floor(age) - CONFIG.ageFrom);
    const cut = Math.min(100, years * CONFIG.ageCutPerYear);
    const base = disability * CONFIG.perDisabilityPoint;
    const disPart = r2(base * (1 - cut / 100));
    const dayPart = r2(days * CONFIG.perHospitalDay);
    const raw = r2(disPart + dayPart);

    if (raw === 0) {
      outputs.percent = CONFIG.fallbackMax;
      outputs.basis = "עד 10% מהסכום המרבי, לפי הסכמה או החלטת בית המשפט";
      steps.push(
        "לא הוזנו אחוזי נכות צמיתה או ימי אשפוז, ולכן אין סכום שנקבע לפי הנוסחה.",
        `במקרה כזה הפיצוי הוא הסכום שיוסכם או שייפסק, ולא יותר מ-${CONFIG.fallbackMax}% מהסכום המרבי (תקנה 2(ב)).`,
      );
      if (hasMax) {
        outputs.amount = of(CONFIG.fallbackMax);
        steps.push(`${CONFIG.fallbackMax}% מתוך ${money(max)} = ${money(outputs.amount)}. זו תקרה ולא הסכום הצפוי.`);
      }
      notes.push("התוצאה היא גבול עליון. בפגיעה קלה הסכום בפועל יכול להיות נמוך ממנו בהרבה.");
    } else {
      const total = Math.min(100, raw);
      outputs.percent = total;
      outputs.basis = "לפי הנוסחה שבתקנות";
      outputs.disability_percent = disPart;
      outputs.hospital_percent = dayPart;
      steps.push(`רכיב הנכות: ${r2(disability)}% נכות צמיתה = ${r2(base)}% מהסכום המרבי.`);
      if (disability > 0 && cut > 0) steps.push(`הפחתת גיל: ${years} שנים מעל גיל ${CONFIG.ageFrom}, ולכן רכיב הנכות קטן ב-${cut}% ממנו ועומד על ${disPart}%.`);
      if (disability > 0 && cut === 0) steps.push(`אין הפחתת גיל, כי הנפגע לא עבר את גיל ${CONFIG.ageFrom} ביום התאונה.`);
      steps.push(`רכיב האשפוז: ${days} ימים כפול ${CONFIG.perHospitalDay}% = ${dayPart}% מהסכום המרבי. ברכיב הזה אין הפחתת גיל.`);
      steps.push(`ביחד: ${raw}% מהסכום המרבי.`);
      if (raw > 100) steps.push("הפיצוי על נזק לא ממוני לא עובר את הסכום המרבי, ולכן החישוב נעצר ב-100%.");
      if (hasMax) {
        outputs.amount = of(total);
        steps.push(`${total}% מתוך ${money(max)} = ${money(outputs.amount)}.`);
      }
      if (raw < CONFIG.fallbackMax) notes.push(`התקנות מאפשרות פיצוי של עד ${CONFIG.fallbackMax}% מהסכום המרבי גם על נזק לא ממוני שהנוסחה לא כוללת. אם התוצאה נמוכה, כדאי לשאול עורך דין אם זה מתאים למקרה.`);
      if (disability > 0) notes.push("הנכות שנכנסת לחישוב היא נכות רפואית צמיתה שנגרמה מהתאונה. נכות זמנית או נכות שהייתה לפני התאונה לא נספרות.");
    }
  }

  if (!hasMax) notes.push("כדי לקבל סכום בשקלים, הזינו את הסכום המרבי המעודכן. ההסבר איך למצוא אותו מופיע ליד השדה ובהמשך העמוד.");
  else if (max < 1000) notes.push("הסכום המרבי שהזנתם נמוך מאוד. בדקו שהזנתם את הסכום אחרי ההצמדה למדד, ולא את הסכום המקורי.");
  notes.push(
    "החישוב הוא רק של כאב וסבל. הפסדי שכר, עזרה, הוצאות רפואיות ורכיבים אחרים מחושבים בנפרד.",
    "הסכום הוא לפני ריבית, ניכויים ושכר טרחה.",
    "החישוב כללי ואינו ייעוץ משפטי.",
  );
  return { outputs, steps, notes };
}
