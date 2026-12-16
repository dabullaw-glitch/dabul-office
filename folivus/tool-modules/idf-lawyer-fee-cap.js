// מחשבון תקרת שכר טרחה לנכי צה"ל ונפגעי פעולות איבה - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// נתונים: חוק הגבלת שכר טרחה, הסכמים מ-15.6.2026 (כל זכות וביטוח לאומי, נבדק 16.12.2026). ראו idf-lawyer-fee-cap.json.

export const CONFIG = { vatRate: 18, months: 60, complexity: 8000, upfrontShare: 60, monthlyShare: 25 };

// [עורך דין, גורם אחר]
export const CAPS = {
  opening: {
    full: { idf: [4000, 2667], terror: [2000, 1333] },
    committee: { idf: [2000, 1333], terror: [2000, 1333] },
    worse: { idf: [1000, 500], terror: [1000, 500] },
  },
  recognition: { idf: { opening: 2000, success: 7000 }, terror: { opening: 1000, success: 5000 } }, // עורך דין בלבד
  terrorLeaflet: 9000, // דף ההסבר של ביטוח לאומי: 2,000 ועוד 7,000
  full: { base10: [7360, 4907], add10: [600, 400], base20: [16000, 10660], add20: [800, 533] },
  committee: { to19: [450, 300], from20: [600, 400] },
  worse: { perPoint: [800, 400], min: [3000, 1500] },
  temp: { first: [3000, 1500], extended: [1000, 500] },
};

const LAWS = {
  idf: "נכי צה\"ל וכוחות הביטחון, תביעה מול משרד הביטחון",
  terror: "נפגעי פעולות איבה, תביעה מול ביטוח לאומי",
};
const TRACKS = {
  full: "בקשת הכרה וגם ועדות רפואיות",
  committee: "ועדות רפואיות בלבד, אחרי שכבר יש הכרה",
  recognition: "בקשת הכרה בלבד, בלי ועדות רפואיות",
  worse: "החמרה או פגיעה נוספת, להגדלת אחוזי הנכות",
};
const RESULTS = ["perm", "temp_first", "temp_extended"];

const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const num = (v) => (v === undefined || v === null || v === "" ? null : Number(v));
const bad = (v) => v !== null && (!Number.isFinite(v) || v < 0);
const yes = (v) => v === true || v === "true" || v === "yes" || v === "on";

export function compute(inputs = {}) {
  const errors = [];
  const { law, track } = inputs;
  const rep = inputs.rep || "lawyer";
  const result = inputs.result || "perm";
  const degree = num(inputs.degree);
  const asked = num(inputs.asked_fee);
  const complex = yes(inputs.complex);
  const tempBefore = yes(inputs.temp_before);
  const vat = 1 + CONFIG.vatRate / 100;

  if (!Object.hasOwn(LAWS, law || "")) errors.push("יש לבחור לאיזה גוף מוגשת התביעה.");
  if (!Object.hasOwn(TRACKS, track || "")) errors.push("יש לבחור במה המייצג מטפל.");
  if (rep !== "lawyer" && rep !== "other") errors.push("יש לבחור מי מטפל בתביעה.");
  if (bad(asked)) errors.push("הסכום שביקשו מכם צריך להיות מספר חיובי.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const medical = track === "full" || track === "committee";
  if (medical && !RESULTS.includes(result)) errors.push("יש לבחור מה נקבע בוועדה.");
  const needDegree = track === "worse" || (medical && result === "perm");
  if (needDegree) {
    if (degree === null || !Number.isInteger(degree) || degree < 1 || degree > 100) {
      errors.push(track === "worse" ? "יש להזין כמה אחוזי נכות נוספו, מספר שלם מ-1 עד 100." : "יש להזין את אחוזי הנכות, מספר שלם מ-10 עד 100.");
    } else if (medical && degree < 10) {
      errors.push("הכלי מחשב מ-10% נכות ומעלה. בטבלאות של ביטוח לאומי לא מופיע שכר טרחה על נכות נמוכה מ-10%. מעבר לדמי פתיחת תיק, כדאי לבדוק את הסכום לפני שמשלמים.");
    }
  }
  if (track === "recognition" && rep === "other") errors.push("לטיפול בבקשת הכרה בלבד נקבעה תקרה רק לעורך דין. לפי ביטוח לאומי, גורם אחר לא רשאי לטפל בבקשה כזו לבדה.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const i = rep === "lawyer" ? 0 : 1;
  const steps = [`סוג התביעה: ${LAWS[law]}.`, `הטיפול: ${TRACKS[track]}. מי מטפל: ${i === 0 ? "עורך דין" : "גורם אחר, כמו חברה למימוש זכויות"}.`];
  const notes = [];
  let opening;
  let success = 0;
  let maybe = 0; // תוספת שהמקורות לא אחידים לגביה

  if (track === "recognition") {
    const c = CAPS.recognition[law];
    opening = c.opening;
    success = c.success;
    steps.push(`דמי פתיחת תיק: עד ${money(opening)}. שכר טרחה אחרי שההכרה אושרה: עד ${money(success)}, בלי קשר לאחוזי הנכות.`);
    if (law === "terror") {
      maybe += CAPS.terrorLeaflet - (opening + success);
      notes.push("בשורה הזו המקורות לא אחידים. הסכומים כאן (1,000 ₪ ועוד 5,000 ₪) הם מאתר כל זכות. בדף ההסבר של ביטוח לאומי כתוב 2,000 ₪ ועוד 7,000 ₪. בדקו את נוסח החוק לפני שמסתמכים על אחד מהם.");
    }
    if (complex) {
      maybe += CONFIG.complexity;
      notes.push(`במקרה של מורכבות מיוחדת התקרה גבוהה יותר. מוזכר סכום של עד ${money(CONFIG.complexity)}, אבל המקורות לא אחידים בשאלה אם הוא בא בנוסף לשכר הרגיל או במקומו. לכן הוא לא נכלל בחישוב.`);
    }
    notes.push("אם אותו עורך דין ימשיך לטפל גם בוועדות הרפואיות, יחולו התקרות של הכרה עם ועדות, ולא שתי התקרות יחד.");
  } else {
    opening = CAPS.opening[track][law][i];
    steps.push(`דמי פתיחת תיק: עד ${money(opening)}.`);
    if (track === "worse") {
      const per = CAPS.worse.perPoint[i];
      const min = CAPS.worse.min[i];
      success = Math.max(min, per * degree);
      steps.push(`שכר טרחה: הגבוה מבין ${money(min)} לבין ${money(per)} כפול ${degree} אחוזים שנוספו (${money(per * degree)}). התוצאה: ${money(success)}.`);
      notes.push("מזינים רק את האחוזים שנוספו לנכות המשוקללת, ולא את כל אחוזי הנכות.");
    } else if (result !== "perm") {
      const first = CAPS.temp.first[i];
      success = first;
      steps.push(`קביעת נכות זמנית של 10% או יותר בפעם הראשונה: עד ${money(first)}.`);
      if (result === "temp_extended") {
        const ext = CAPS.temp.extended[i];
        success += ext;
        steps.push(`הארכה של הנכות הזמנית: עד ${money(ext)} נוספים.`);
        notes.push(`אם תיקבע אחר כך נכות קבועה, הסכום ששולם על ההארכה (עד ${money(ext)}) יורד משכר הטרחה על הנכות הקבועה.`);
      }
      notes.push("על נכות זמנית נמוכה מ-10% לא מופיע בטבלאות שכר טרחה, מעבר לדמי פתיחת תיק.");
    } else if (track === "full") {
      const c = CAPS.full;
      const high = degree >= 20;
      const from = high ? 20 : 10;
      const base = (high ? c.base20 : c.base10)[i];
      const add = (high ? c.add20 : c.add10)[i];
      success = base + add * (degree - from);
      steps.push(degree === from
        ? `נכות קבועה של ${degree}%: עד ${money(base)}.`
        : `נכות קבועה של ${degree}%: ${money(base)} על ${from}%, ועוד ${money(add)} כפול ${degree - from} אחוזים נוספים = ${money(success)}.`);
      if (complex && i === 0) {
        success += CONFIG.complexity;
        steps.push(`תוספת על מורכבות מיוחדת, לעורך דין בלבד: עד ${money(CONFIG.complexity)}.`);
        notes.push("מורכבות מיוחדת היא רק מקרה שהחוק מגדיר כך. בקשו מעורך הדין להסביר בכתב על איזה מקרה הוא מסתמך.");
      } else if (complex) notes.push("התוספת על מורכבות מיוחדת מותרת רק לעורך דין, ולכן היא לא נכללה.");
    } else {
      const per = (degree >= 20 ? CAPS.committee.from20 : CAPS.committee.to19)[i];
      success = per * degree;
      steps.push(`נכות קבועה של ${degree}%: ${money(per)} כפול ${degree} אחוזים = ${money(success)}.`);
      notes.push("אם כבר נקבעה לכם בעבר דרגת נכות, מותר לגבות רק על ההפרש ולא על כל האחוזים.", "אם אותו מייצג טיפל גם בבקשת ההכרה, הוא מוגבל להפרש עד לתקרה של הכרה עם ועדות, כולל דמי פתיחת התיק.");
      if (complex) notes.push("התוספת על מורכבות מיוחדת לא מופיעה במסלול של ועדות בלבד, ולכן היא לא נכללה.");
    }
    if (medical && result === "perm" && tempBefore) {
      const first = CAPS.temp.first[i];
      success += first;
      steps.push(`נכות זמנית שנקבעה לפני הנכות הקבועה, באותו טיפול: עד ${money(first)} נוספים.`);
      notes.push(`סכום ששולם על הארכה של הנכות הזמנית (עד ${money(CAPS.temp.extended[i])}) יורד משכר הטרחה על הנכות הקבועה, ולכן הוא לא מגדיל את הסך הכול.`);
    }
  }

  const cap = r2(opening + success);
  const outputs = { cap_vat: r2(cap * vat), cap, opening, success };
  steps.push(`סך הכול: ${money(opening)} ועוד ${money(success)} = ${money(cap)} לפני מע"מ. בתוספת מע"מ של ${CONFIG.vatRate}%: ${money(cap * vat)}.`);

  if (medical && result === "perm" && degree >= 20) {
    outputs.monthly = r2((success * vat) / CONFIG.months);
    steps.push(`פריסה ל-${CONFIG.months} תשלומים שווים: ${money(success * vat)} חלקי ${CONFIG.months} = ${money((success * vat) / CONFIG.months)} בחודש, כולל מע"מ.`);
    notes.push(`בנכות קבועה של 20% ומעלה שכר הטרחה נפרס ל-${CONFIG.months} תשלומים חודשיים שווים לפחות, בלי ריבית ובלי הצמדה. אם קיבלתם תשלום רטרואקטיבי, אפשר להסכים בכתב על גבייה של עד ${CONFIG.upfrontShare}% ממנו, והיתרה בתשלומים של עד ${CONFIG.monthlyShare}% מהתגמול החודשי.`);
  }

  if (asked > 0) {
    const before = inputs.asked_vat === "without" ? asked : asked / vat;
    if (inputs.asked_vat !== "without") steps.push(`הסכום שביקשו, ${money(asked)} כולל מע"מ, הוא ${money(before)} לפני מע"מ.`);
    const over = before - cap;
    if (over <= 0.5) outputs.check = "הסכום לא עובר את התקרה שחושבה";
    else if (over <= maybe + 0.5) {
      outputs.check = "הסכום גבוה מהתקרה שחושבה, אבל המקורות לא אחידים. ראו את ההערות";
    } else {
      outputs.check = "הסכום גבוה מהתקרה שחושבה";
      outputs.excess = r2(over);
      steps.push(`ההפרש מעל התקרה: ${money(over)} לפני מע"מ, ${money(over * vat)} כולל מע"מ.`);
      notes.push("לפני שמשלמים, בקשו פירוט בכתב. הסיוע המשפטי במשרד המשפטים נותן סיוע ללא תשלום בעניין הסכמי שכר טרחה כאלה, בלי מבחן הכנסה.");
    }
  }

  notes.push(
    "חוץ מדמי פתיחת התיק, אסור לגבות שכר טרחה לפני שהתחלתם לקבל את הכסף.",
    "התקרות חלות על הסכם שנחתם מ-15.6.2026. על הסכם שנחתם בין 7.10.2023 ל-14.6.2026 חלים כללי החזר נפרדים.",
    "החישוב לא כולל ערר, ערעור, בדיקה מחדש או החלטה חדשה. להליכים האלה יש תקרות אחרות.",
    "אלה סכומים מרביים ולא מחיר קבוע. אפשר להסכים על פחות.",
    "החישוב כללי ואינו ייעוץ משפטי. הנוסח הקובע הוא החוק וההסכם שחתמתם עליו.",
  );
  return { outputs, steps, notes };
}
