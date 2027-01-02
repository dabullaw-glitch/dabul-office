// מחשבון גובה בטוחה מרבי בשכירות דירה - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות: חוק השכירות והשאילה, סעיף 25י (תיקון 2017, "שכירות הוגנת"),
// כל זכות: הגבלת סכום הערובה שמותר לדרוש משוכר דירה (עודכן 24.11.2026),
// כל זכות: מימוש ערובה על-ידי משכיר דירה (עודכן 24.11.2026).
// נבדק 19.12.2026. ראו rent-security-cap.json.

export const CONFIG = {
  maxMonths: 3, // דמי שכירות של 3 חודשים
  periodShare: 1 / 3, // או שליש מתקופת השכירות, הנמוך מביניהם
  rentCeiling: 20000, // החוק חל כששכר הדירה אינו עולה על 20,000 ₪ לחודש
  minPeriodMonths: 3, // שכירות של יותר מ-3 חודשים (או עם אופציה להארכה)
  maxPeriodMonths: 120, // עד 10 שנים
  returnDays: 60,
};

const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " ₪";
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const num = (v) => (has(v) ? Number(v) : 0);
const yes = (v) => v === true || v === "true" || v === "on" || v === 1 || v === "1";

export function compute(inputs = {}) {
  const errors = [];
  const rent = Number(inputs.monthly_rent);
  const months = Number(inputs.lease_months);
  const deposit = num(inputs.cash_deposit);
  const bank = num(inputs.bank_guarantee);
  const other = num(inputs.other_paid_security);
  const option = yes(inputs.has_option);
  const relatives = yes(inputs.relatives);
  const aptType = has(inputs.apartment_type) ? String(inputs.apartment_type) : "regular";

  if (!has(inputs.monthly_rent) || !Number.isFinite(rent) || rent <= 0) errors.push("יש להזין שכר דירה חודשי גדול מאפס.");
  if (!has(inputs.lease_months) || !Number.isFinite(months) || months <= 0) errors.push("יש להזין את תקופת השכירות בחודשים (מספר גדול מאפס).");
  for (const [v, name] of [[deposit, "הפיקדון במזומן"], [bank, "הערבות הבנקאית"], [other, "הבטוחה האחרת"]]) {
    if (!Number.isFinite(v) || v < 0) errors.push(`הסכום של ${name} צריך להיות מספר חיובי, או ריק.`);
  }
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];

  // תחולת ההגבלה
  const reasons = [];
  if (rent > CONFIG.rentCeiling) reasons.push(`שכר הדירה גבוה מ-${money(CONFIG.rentCeiling)} לחודש`);
  if (months <= CONFIG.minPeriodMonths && !option) reasons.push("השכירות היא ל-3 חודשים או פחות, בלי אופציה להארכה");
  if (months > CONFIG.maxPeriodMonths) reasons.push("השכירות היא ליותר מ-10 שנים (אלא אם למשכיר יש זכות לבטל לפני 10 שנים)");
  if (relatives) reasons.push("המשכיר והשוכר קרובי משפחה");
  if (aptType !== "regular") reasons.push("סוג הדירה מוחרג מהחוק (מלון או נופש, מעונות, דיור מוגן או דירה שחל עליה חוק הגנת הדייר)");
  const applies = reasons.length === 0;

  const capThree = rent * CONFIG.maxMonths;
  const capThird = rent * months * CONFIG.periodShare;
  const cap = Math.min(capThree, capThird);
  const requested = deposit + bank + other;
  const excess = Math.max(0, requested - cap);

  steps.push(`דמי שכירות של 3 חודשים: ${money(rent)} × 3 = ${money(capThree)}.`);
  steps.push(`שליש מדמי השכירות לכל התקופה: ${money(rent)} × ${months} חודשים ÷ 3 = ${money(capThird)}.`);
  steps.push(`הבטוחה המרבית היא הנמוך מבין השניים: ${money(cap)}.`);
  steps.push(`סכום הבטוחות שעולות לשוכר כסף (פיקדון, ערבות בנקאית ובטוחה אחרת בתשלום): ${money(requested)}.`);

  let status;
  if (!applies) {
    status = "לפי הנתונים, ייתכן שההגבלה בחוק לא חלה על השכירות הזו: " + reasons.join("; ") + ".";
    steps.push("ההגבלה בחוק חלה רק כשכל התנאים מתקיימים, ולכן החישוב מוצג להשוואה בלבד.");
  } else if (requested === 0) {
    status = `הסכום המרבי שמותר לדרוש בבטוחות שעולות לשוכר כסף הוא ${money(cap)}. לא הוזנו בטוחות לבדיקה.`;
  } else if (excess > 0) {
    status = `הבטוחות שהוזנו (${money(requested)}) גבוהות מהמותר ב-${money(excess)}. לפי החוק אי אפשר להסכים בחוזה על סכום גבוה יותר.`;
  } else if (requested === cap) {
    status = `הבטוחות שהוזנו (${money(requested)}) בדיוק בגובה המותר.`;
  } else {
    status = `הבטוחות שהוזנו (${money(requested)}) בתוך המותר. נשאר מרווח של ${money(cap - requested)}.`;
  }

  if (yes(inputs.has_check_or_note)) {
    notes.push("צ'ק ביטחון, שטר חוב וכתב ערבות של ערבים לא עולים לשוכר כסף, ולכן לפי כל זכות הם לא נספרים בתקרה. גם עליהם חלים כללי המימוש וההחזרה שבחוק.");
  }
  if (bank > 0) notes.push("בערבות בנקאית: הבנק עשוי לכבד את הערבות במלואה בלי לבדוק אם המשכיר עמד בכללי המימוש. כדאי לוודא שהסכום והתנאים בכתב הערבות תואמים את החוזה.");
  notes.push(
    "המשכיר רשאי לממש את הבטוחה רק אם השוכר לא שילם שכר דירה, לא תיקן ליקוי שבאחריותו או לא פינה את הדירה בסוף התקופה, ורק עד הסכום הנדרש לכך. לפני המימוש יש להודיע לשוכר זמן סביר מראש ולתת לו הזדמנות לתקן.",
    `בסוף השכירות יש להחזיר את הבטוחה (או את מה שנשאר ממנה, עם הפירות) תוך ${CONFIG.returnDays} ימים מהמאוחר מבין: יום החזרת הדירה או יום תשלום החובות של השוכר.`,
    "החישוב כללי ואינו ייעוץ משפטי. בחוזה מסוים ייתכנו נסיבות שמשנות את התוצאה.",
  );

  const outputs = {
    max_security: r2(cap),
    cap_three_months: r2(capThree),
    cap_third_period: r2(capThird),
    requested_total: r2(requested),
    excess: r2(excess),
    law_applies: applies,
    status,
    compare_table: {
      head: ["בטוחה", "סכום", "נספרת בתקרה?"],
      rows: [
        ["פיקדון במזומן", money(deposit), "כן"],
        ["ערבות בנקאית", money(bank), "כן"],
        ["ערבות של חברת ביטוח, חברת אשראי או בטוחה אחרת בתשלום", money(other), "כן"],
        ["צ'ק ביטחון, שטר חוב, ערבים", "-", "לא"],
        ["סה\"כ נספר מול התקרה", money(requested), money(cap)],
      ],
    },
  };
  return { outputs, steps, notes };
}

export default compute;
