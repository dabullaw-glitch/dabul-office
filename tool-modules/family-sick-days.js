// מחשבון ימי מחלה בשל מחלת ילד, הורה או בן זוג - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 22.12.2026, ראו family-sick-days.json): דפי כל זכות, דף מידע של משרד העבודה, ונוסח החוקים באתר חילן.
// ילד עד גיל 16: 8 ימים בשנה כשההורה השני עובד ולא נעדר, 16 להורה עצמאי או בהחזקה בלעדית.
// ילד עד גיל 18 עם מחלה ממארת או דיאליזה, ותק של שנה: 90 ימים, 110 כשההורה השני עובד ולא נעדר או להורה עצמאי.
// אדם עם מוגבלות (ילד של העובד, בכל גיל), ותק של שנה: 18 ימים, 36 באותם תנאים. שכר מלא מהיום הראשון. גם 52 או 104 שעות.
// בן זוג: 6 ימים אם הוא תלוי לחלוטין בעזרת הזולת. מחלה ממארת וותק של שנה: 60, בלי תנאי התלות.
// הורה (גם של בן הזוג): 6 ימים אם הוא תלוי לחלוטין בעזרת הזולת ואינו במוסד סיעודי.
// הריון או לידה של בת הזוג: 7. פג או תינוק שאושפז יותר משבועיים, ותק של שנה: 20. תרומת איבר של בן זוג או הורה: 7.
// תשלום: יום ראשון 0, ימים שני ושלישי 50%, מהרביעי 100%.

export const CONFIG = {
  child: { base: 8, single: 16, maxAge: 16 },
  childSevere: { base: 90, extra: 110, maxAge: 18 },
  disability: { base: 18, extra: 36, hours: 52, hoursExtra: 104 },
  spouse: 6,
  spouseCancer: 60,
  parent: 6,
  pregnancy: 7,
  newborn: 20,
  donor: 7,
  rateForDay: (n) => (n === 1 ? 0 : n <= 3 ? 0.5 : 1),
};

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const r2 = (x) => Math.round(x * 100) / 100;
const ils = (x) => r2(x).toLocaleString("he-IL", { maximumFractionDigits: 2 }) + " ₪";
const daysText = (n) => (n === 1 ? "יום אחד" : n === 2 ? "יומיים" : `${n} ימים`);
const GENERAL = "הבדיקה כללית ואינה ייעוץ משפטי. הסכם קיבוצי, חוזה או נוהג במקום העבודה יכולים לתת יותר.";

const REASONS = ["child", "child_severe", "disability", "spouse", "spouse_cancer", "parent", "pregnancy", "birth", "newborn", "donor_spouse", "donor_parent"];
const NEED_YEAR = ["child_severe", "disability", "spouse_cancer", "newborn"];
const VACATION = ["child_severe", "disability", "spouse_cancer", "newborn", "donor_spouse", "donor_parent"];

const TABLE = {
  head: ["סיבת ההיעדרות", "עד כמה ימים בשנה", "תנאים עיקריים"],
  rows: [
    ["מחלת ילד עד גיל 16", "8, או 16 להורה עצמאי", "ההורה השני עובד ולא נעדר באותם ימים"],
    ["ילד עד גיל 18 עם סרטן או בטיפולי דיאליזה", "90, או 110", "ותק של שנה. 110 כשההורה השני עובד ולא נעדר, או להורה עצמאי"],
    ["ילד עם מוגבלות, בכל גיל", "18, או 36", "ותק של שנה. 36 כשההורה השני עובד ולא נעדר, או להורה עצמאי"],
    ["מחלת בן או בת זוג", "6", "תלות מלאה בעזרת הזולת"],
    ["סרטן של בן או בת זוג", "60", "ותק של שנה"],
    ["מחלת הורה, גם של בן או בת הזוג", "6", "תלות מלאה בעזרת הזולת, לא במוסד סיעודי"],
    ["הריון או לידה של בת הזוג", "7", "לפי סוג הבדיקה, הטיפול או הלידה"],
    ["תינוק שאושפז אחרי הלידה", "20", "אשפוז של יותר משבועיים וותק של שנה"],
    ["תרומת איבר של בן זוג או של הורה", "7", "אישור רופא על התרומה"],
  ],
};

export function compute(inputs = {}) {
  const C = CONFIG;
  const errors = [];
  const reason = inputs.reason;
  if (!REASONS.includes(reason)) return { outputs: {}, steps: [], errors: ["יש לבחור את סיבת ההיעדרות."] };

  const num = (id, label, max, whole) => {
    if (!has(inputs[id])) return null;
    const v = Number(inputs[id]);
    if (!Number.isFinite(v) || v < 0 || v > max || (whole && !Number.isInteger(v))) { errors.push(`${label}: יש להזין מספר${whole ? " שלם" : ""} בין 0 ל-${max}.`); return null; }
    return v;
  };
  const age = num("child_age", "גיל הילד", 120);
  const used = num("used_days", "ימים שכבר נוצלו השנה", 366) ?? 0;
  const absence = num("absence_days", "ימי ההיעדרות הפעם", 366, true);
  const balance = num("balance", "יתרת ימי המחלה", 1000);
  const wage = num("daily_wage", "השכר היומי", 1000000);

  const isChild = ["child", "child_severe", "disability"].includes(reason);
  const other = inputs.other_parent;
  const okOther = ["works", "absent", "not_working", "single"].includes(other);
  if (isChild && !okOther) errors.push("יש לבחור מה מצב ההורה השני.");
  if ((reason === "child" || reason === "child_severe" || (reason === "disability" && inputs.seniority === "no")) && age === null && !errors.length) errors.push("יש להזין את גיל הילד.");
  if (NEED_YEAR.includes(reason) && !["yes", "no"].includes(inputs.seniority)) errors.push("יש לבחור אם עבדת לפחות שנה אצל אותו מעסיק או באותו מקום עבודה.");
  const needDependent = reason === "spouse" || reason === "parent" || (reason === "spouse_cancer" && inputs.seniority === "no");
  if (needDependent && !["yes", "no"].includes(inputs.dependent)) errors.push("יש לבחור אם החולה תלוי לחלוטין בעזרת אדם אחר.");
  if (reason === "parent" && !["no", "institution", "family"].includes(inputs.parent_case)) errors.push("יש לבחור מה מצב הטיפול בהורה.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];
  const year = inputs.seniority === "yes";
  const boosted = other === "works" || other === "single";
  const whyBoost = other === "single" ? "הורה עצמאי או ילד בהחזקה בלעדית" : "ההורה השני עובד ולא נעדר באותם ימים";
  let quota = 0;
  let why = "";
  let fullPay = false;

  // מכסה רגילה של מחלת ילד
  const ordinaryChild = () => {
    if (age >= C.child.maxAge) { why = "המכסה הרגילה של מחלת ילד היא לילד שטרם מלאו לו 16"; return 0; }
    if (other === "single") { why = whyBoost; return C.child.single; }
    if (other === "works") { why = whyBoost; return C.child.base; }
    why = other === "absent" ? "ההורה השני נעדר באותם ימים מאותה סיבה" : "המכסה הרגילה מותנית בכך שההורה השני עובד";
    return 0;
  };

  if (reason === "child") quota = ordinaryChild();
  else if (reason === "child_severe") {
    if (age < C.childSevere.maxAge && year) {
      quota = boosted ? C.childSevere.extra : C.childSevere.base;
      why = boosted ? whyBoost : "זו המכסה הבסיסית. 20 הימים הנוספים ניתנים כשההורה השני עובד ולא נעדר, או להורה עצמאי";
    } else {
      quota = ordinaryChild();
      notes.push(year ? "המכסה המוגדלת למחלה ממארת או לדיאליזה היא לילד שטרם מלאו לו 18. לילד בוגר עם מוגבלות יש מסלול נפרד." : "המכסה המוגדלת דורשת ותק של שנה לפחות. עד אז נבדקת המכסה הרגילה של מחלת ילד.");
    }
  } else if (reason === "disability") {
    if (year) {
      quota = boosted ? C.disability.extra : C.disability.base;
      why = boosted ? whyBoost : "זו המכסה הבסיסית. 18 הימים הנוספים ניתנים כשההורה השני עובד ולא נעדר, או להורה עצמאי";
      fullPay = true;
      notes.push("ימי מחלת ילד רגילים שנוצלו נספרים בתוך אותה מכסה. לא מקבלים מכסה כפולה.");
    } else {
      quota = ordinaryChild();
      notes.push("המכסה להורה לאדם עם מוגבלות דורשת ותק של שנה לפחות. עד אז נבדקת המכסה הרגילה של מחלת ילד עד גיל 16. לילד עם לקות קבועה התשלום יכול להיות מלא כבר מהיום הראשון, וכדאי לבדוק זאת מול המעסיק.");
    }
  } else if (reason === "spouse" || reason === "spouse_cancer") {
    if (reason === "spouse_cancer" && year) { quota = C.spouseCancer; why = "מחלה ממארת של בן או בת זוג וותק של שנה. אין צורך בתלות בעזרת הזולת"; }
    else {
      quota = inputs.dependent === "yes" ? C.spouse : 0;
      why = quota ? "בן או בת הזוג תלויים לחלוטין בעזרת אדם אחר בפעולות היום יום" : "החוק דורש שהחולה יהיה תלוי לחלוטין בעזרת אדם אחר בפעולות היום יום";
      if (reason === "spouse_cancer") notes.push("המכסה של 60 ימים דורשת ותק של שנה לפחות. עד אז נבדקת המכסה הרגילה של 6 ימים.");
    }
  } else if (reason === "parent") {
    if (inputs.parent_case === "institution") why = "ההורה נמצא במוסד סיעודי או במחלקה סיעודית";
    else if (inputs.parent_case === "family") why = "אח, אחות או בן זוג כבר נעדרו באותם ימים לטיפול באותו הורה וקיבלו הכרה בכך";
    else if (inputs.dependent !== "yes") why = "החוק דורש שההורה יהיה תלוי לחלוטין בעזרת אדם אחר בפעולות היום יום";
    else { quota = C.parent; why = "ההורה תלוי לחלוטין בעזרת אדם אחר ואינו במוסד סיעודי"; }
    notes.push("המכסה היא 6 ימים בשנה גם אם שני ההורים חולים. אם בן או בת הזוג שלך לא עובדים, כדאי לבדוק את הזכאות מראש, כי נוסח החוק מתייחס לבן זוג עובד.");
  } else if (reason === "pregnancy") {
    quota = C.pregnancy;
    why = "ליווי לבדיקה או לטיפול כשיש סכנה לחיי האישה או העובר, או כשהיא תלויה בעזרת אחרים כדי להגיע, וגם ליווי בהפסקת הריון עד 24 שעות אחריה";
    notes.push("ליווי לבדיקת הריון רגילה, בלי סכנה ובלי תלות בעזרת אחרים, לא נכלל במכסה הזו. ימי הלידה נספרים באותה מכסה של 7 ימים.");
  } else if (reason === "birth") {
    quota = C.pregnancy;
    why = "נוכחות בלידה, מתחילת הצירים ועד 24 שעות אחריה, וגם היום הרביעי והחמישי אחרי הלידה";
    notes.push("יום הלידה נחשב יום מחלה ראשון, בלי תשלום. 3 הימים שאחריו הם על חשבון חופשה שנתית או בלי תשלום. הימים הרביעי והחמישי הם ימי מחלה בתשלום של 50%, אלא אם במקום העבודה משלמים יותר.");
  } else if (reason === "newborn") {
    quota = year ? C.newborn : 0;
    why = year ? "אשפוז התינוק נמשך יותר משבועיים אחרי הלידה, ויש ותק של שנה" : "נדרש ותק של שנה לפחות באותו מקום עבודה";
    notes.push("המכסה היא לעובד שבת זוגו ילדה, על ימים שבהם התינוק מאושפז ובתוך חופשת הלידה שלה. הימים לא חייבים להיות רצופים.");
  } else {
    quota = C.donor;
    why = reason === "donor_spouse" ? "בן או בת הזוג תרמו איבר להשתלה" : "ההורה תרם איבר להשתלה. המכסה הזו נוספת על 6 הימים של מחלת הורה";
  }

  const outputs = {};
  if (!quota) {
    outputs.status = "לפי הנתונים לא נמצאה זכאות לימי מחלה מהסוג הזה";
    outputs.reason_text = `${why}.`;
    outputs.quota_table = TABLE;
    steps.push(`הבדיקה: ${why}.`);
    notes.push("אפשר לבדוק עם המעסיק ניצול של ימי חופשה, או תנאים טובים יותר בהסכם קיבוצי או בחוזה.");
    notes.push(GENERAL);
    return { outputs, steps, notes };
  }

  const left = Math.max(0, r2(quota - used));
  outputs.status = `אפשר להיעדר עד ${quota} ימים בשנה על חשבון ימי מחלה`;
  outputs.reason_text = `${why}.`;
  outputs.left = left;
  steps.push(`המכסה השנתית: ${quota} ימים. ${why}.`);
  steps.push(`נוצלו השנה: ${used}. נשארו ${left} מתוך המכסה.`);
  if (used > quota) notes.push("הזנתם יותר ימים מהמכסה השנתית. בדקו את המספר בתלוש או מול המעסיק.");

  if (reason === "disability" && fullPay) {
    const h = boosted ? C.disability.hoursExtra : C.disability.hours;
    outputs.hours = `עד ${h} שעות בשנה במשרה מלאה, על חשבון המעסיק ובלי לנכות מימי המחלה. במשרה חלקית המספר יחסי.`;
  }

  // תשלום על ההיעדרות הנוכחית
  const payable = reason !== "birth" && reason !== "newborn";
  if (absence && payable) {
    const recognized = Math.min(absence, Math.floor(left));
    outputs.recognized = recognized;
    if (recognized < absence) notes.push(`${daysText(absence - recognized)} מתוך ההיעדרות מעבר למכסה שנשארה. אפשר לבקש לנצל ימי חופשה.`);
    let units = 0, none = 0, half = 0, full = 0, noBal = 0;
    let bal = balance === null ? Infinity : balance;
    for (let n = 1; n <= recognized; n++) {
      const rate = fullPay ? 1 : C.rateForDay(n);
      if (!rate) { none++; continue; }
      if (bal < 1) { noBal++; continue; }
      bal -= 1;
      units += rate;
      if (rate === 1) full++; else half++;
    }
    steps.push(`תשלום על ${daysText(recognized)} רצופים: ללא תשלום ${none}, בתשלום של 50% ${half}, בתשלום מלא ${full}.`);
    if (noBal) {
      steps.push(`${daysText(noBal)} בלי תשלום כי יתרת ימי המחלה נגמרה.`);
      notes.push("יתרת ימי המחלה לא מספיקה לכל ההיעדרות.");
    }
    if (balance === null) notes.push("לא הזנתם את יתרת ימי המחלה, ולכן החישוב מניח שהיא מספיקה.");
    else if (none) notes.push("החישוב לא מנכה מהיתרה את היום הראשון, שאינו משולם. בדקו בתלוש איך המעסיק סופר.");
    if (wage) {
      outputs.pay = r2(units * wage);
      steps.push(`השכר היומי ${ils(wage)} כפול ${units} = ${ils(units * wage)} ברוטו.`);
    } else outputs.pay_text = units ? `שווה ערך ל-${units} ימי שכר מלאים` : "אין תשלום על ההיעדרות הזו";
    if (absence > 1 && !fullPay) notes.push("החישוב הוא לימים רצופים. בכל היעדרות נפרדת הספירה מתחילה שוב מהיום הראשון.");
  } else if (absence && reason === "newborn") {
    outputs.recognized = Math.min(absence, Math.floor(left));
    notes.push("התשלום תלוי בבחירה שלך: על חשבון ימי מחלה או על חשבון ימי חופשה. המחשבון לא מחשב כאן סכום.");
  }

  // מסמכים
  const docs = [];
  if (reason === "child") docs.push("תעודת מחלה מרופא על מחלת הילד");
  else if (reason === "child_severe") docs.push("אישור רופא על מחלת הילד ועל הטיפול");
  else if (reason === "disability") docs.push("אישור רופא על המוגבלות. אם היא לא קבועה, מחדשים אותו כל 12 חודשים");
  else if (reason === "pregnancy" || reason === "birth") docs.push("אישור מהרופא של בת הזוג על מועד הבדיקה, הטיפול או הלידה");
  else if (reason === "newborn") docs.push("אישור רפואי על אשפוז התינוק");
  else if (reason.startsWith("donor")) docs.push("אישור רופא על תרומת האיבר");
  else if (reason === "spouse_cancer" && year) docs.push("אישור מהרופא המטפל על המחלה");
  else docs.push("אישור מהרופא המטפל שהחולה תלוי לחלוטין בעזרת אדם אחר");
  docs.push("הצהרה חתומה שלך למעסיק על ימי ההיעדרות");
  if (isChild) docs.push(other === "single" ? "הצהרה שהילד בהחזקתך הבלעדית או שמדובר בהורה עצמאי" : "הצהרה על ימי ההיעדרות של ההורה השני, או שלא נעדר באותם ימים");
  outputs.docs = docs;
  outputs.quota_table = TABLE;

  if (VACATION.includes(reason) && (year || reason.startsWith("donor"))) notes.push("בסיבה הזו אפשר לבחור לנצל ימי חופשה צבורים במקום ימי מחלה. על ימי חופשה משולם שכר רגיל.");
  if (isChild) notes.push("המכסה היא לכל הילדים יחד, ולא לכל ילד בנפרד.");
  notes.push("הימים יורדים מיתרת ימי המחלה שלך. אין כאן תוספת של ימים מעבר ליתרה.");
  notes.push("נהוג לספור לפי שנה קלנדרית, אבל החוק לא קובע זאת במפורש.");
  notes.push(GENERAL);
  return { outputs, steps, notes };
}

export default compute;
