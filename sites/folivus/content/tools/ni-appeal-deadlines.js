// מחשבון מועד לערר ולערעור על החלטת ביטוח לאומי - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 30.12.2026, ראו ni-appeal-deadlines.json):
// החלטת פקיד תביעות: 12 חודשים לבית הדין האזורי (תקנות מועדים להגשת תובענות, תקנה 1(ב)). ועדת תביעות: 6 חודשים, לא עוצרת את הספירה.
// ועדה רפואית: נכות כללית 60 ימים, נכות מעבודה 30 (נימוקים עד 60), נפגעי איבה 60, סיעוד 60 (ועדה מייעצת).
// שירותים מיוחדים וילד נכה: 90 ימים בתקנה 7(א), אבל בכל זכות (ובעמוד הוועדות של המוסד לילד נכה) כתוב 60. מציגים את שניהם.
// ועדה לעררים: 60 ימים לבית הדין האזורי, בשאלה משפטית. פסק דין אזורי: 30 ימים לבית הדין הארצי.

const COMMITTEE_DOCS = [
  "מכתב ההחלטה, והוכחה ליום שבו קיבלתם אותו",
  "פרוטוקול הוועדה הרפואית",
  "מסמכים רפואיים עדכניים שתומכים בטענות",
  "נימוקים בכתב: עם מה אתם לא מסכימים, ולמה",
  "אישור על הגשת הערר ועל היום שבו הוגש",
];
const COURT_DOCS = [
  "מכתב ההחלטה, והוכחה ליום שבו קיבלתם אותו",
  "טופס התביעה והמסמכים שהגשתם לביטוח הלאומי",
  "ההתכתבות עם פקיד התביעות",
  "רשימה קצרה של העובדות שהמוסד לא קיבל, וההוכחה לכל אחת",
];
const LEGAL_DOCS = [
  "ההחלטה, והוכחה ליום שבו קיבלתם אותה",
  "ההחלטה הקודמת והערר שהגשתם",
  "הפרוטוקול המלא של הדיון",
  "רשימת הטעויות המשפטיות, למשל: אין נימוק, הוועדה לא התייחסה לטענה או למסמך",
];
const REDUCE = "הוועדה לעררים יכולה גם להוריד את מה שנקבע. לפי אתר המוסד, אם היא שוקלת זאת היא מודיעה מראש, ולפעמים אפשר לבטל את הערר.";

export const TRACKS = {
  officer: {
    months: 12, where: "תביעה לבית הדין האזורי לעבודה", docs: COURT_DOCS,
    rule: "12 חודשים מהיום שבו נמסרה לכם ההודעה על ההחלטה",
    extra: { months: 6, label: "בקשה לוועדת התביעות של ביטוח לאומי (לא חובה, ורק בחלק מהגמלאות), 6 חודשים" },
    notes: ["פנייה לוועדת התביעות לא עוצרת את 12 החודשים. אל תחכו לתשובה שלה אם המועד לבית הדין מתקרב.", "המסלול הזה לא מתאים להחלטות על דמי מזונות. שם המועד אחר, ויש לבדוק אותו במכתב."],
  },
  disability: {
    days: 60, where: "ערר לוועדה רפואית לעררים, דרך הסניף", docs: COMMITTEE_DOCS,
    rule: "60 ימים מקבלת ההודעה הכתובה, גם על אחוזי נכות וגם על דרגת אי כושר",
    notes: ["לפי אתר המוסד, המסלול פתוח למי שנקבעו לו פחות מ-80% נכות רפואית או דרגת אי כושר שאינה עולה על 74%.", REDUCE],
  },
  work: {
    days: 30, where: "ערר לוועדה רפואית לעררים, דרך הסניף", docs: COMMITTEE_DOCS,
    rule: "30 ימים מקבלת ההודעה הכתובה על החלטת הוועדה הרפואית",
    extra: { days: 60, label: "השלמת נימוקים לערר שהוגש בזמן, 60 ימים מקבלת ההודעה" },
    grace: "לפי כל זכות, בנסיבות מוצדקות ביטוח לאומי לא דוחה ערר על נכות מעבודה שהוגש בתוך 90 ימים. זה נוהג ולא המועד הרשמי, ולכן אל תסמכו עליו מראש.",
    notes: ["גם ביטוח לאומי יכול לערער על החלטת הוועדה בתוך 30 ימים.", REDUCE],
  },
  special: {
    days: 60, where: "ערר לוועדת עררים לשירותים מיוחדים, דרך הסניף", docs: COMMITTEE_DOCS,
    rule: "לפי התקנות ואתר המוסד 90 ימים. בכל זכות כתוב 60 ימים, ולכן התאריך הזהיר הוא לפי 60",
    extra: { days: 90, label: "המועד לפי התקנות, 90 ימים" },
    notes: ["אם המחלוקת היא על אחוזי הנכות הרפואית עצמם, זה מסלול אחר והמועד בו קצר יותר. בדקו מה כתוב במכתב.", "אם התביעה נדחתה בגלל כלל בחוק, למשל הכנסה או מגורים בחו\"ל, בחרו במסלול של פקיד התביעות."],
  },
  child: {
    days: 60, where: "ערר לוועדה לעררים לילד נכה, דרך הסניף", docs: COMMITTEE_DOCS,
    rule: "לפי התקנות 90 ימים. באתר המוסד מופיע פעם 60 ופעם 90, ולכן התאריך הזהיר הוא לפי 60",
    extra: { days: 90, label: "המועד לפי התקנות, 90 ימים" },
    notes: ["אם התביעה נדחתה מסיבה לא רפואית, למשל ההורה לא מבוטח או הילד לא בישראל, בחרו במסלול של פקיד התביעות."],
  },
  hostile: {
    days: 60, where: "ערר לוועדה רפואית לעררים, דרך הסניף", docs: COMMITTEE_DOCS,
    rule: "60 ימים מקבלת ההודעה הכתובה על החלטת הוועדה הרפואית",
    grace: "לפי כל זכות, ביטוח לאומי לא דוחה ערר כזה שהוגש בתוך 90 ימים, ובמצבים מיוחדים אפשר לבקש הארכה. זה נוהג ולא המועד הרשמי.",
    notes: [REDUCE],
  },
  care: {
    days: 60, where: "בקשה לוועדה המייעצת לענייני סיעוד, דרך הסניף שטיפל בתביעה", docs: COMMITTEE_DOCS.map((x) => (x.startsWith("פרוטוקול") ? "סיכום הערכת התלות" : x)),
    rule: "60 ימים מקבלת ההודעה על ההחלטה בעניין מידת התלות",
    notes: ["הוועדה המייעצת מתאימה למחלוקת על מצב התפקוד. בעניינים אחרים, כמו הכנסות, פונים לבית הדין לעבודה, ואז המועד אחר."],
  },
  appeals: {
    days: 60, where: "ערעור לבית הדין האזורי לעבודה, בשאלה משפטית בלבד", docs: LEGAL_DOCS,
    rule: "60 ימים מהיום שבו נמסרה לכם החלטת הוועדה לעררים",
    notes: ["בית הדין לא קובע אחוזי נכות במקום הוועדה. הוא בודק אם נפלה טעות משפטית, למשל החלטה בלי נימוק.", "המסלול לא מתאים להחלטות בעניין גמלת ניידות. שם הכללים אחרים."],
  },
  regional: {
    days: 30, where: "ערעור לבית הדין הארצי לעבודה", docs: ["פסק הדין, והוכחה ליום שבו קיבלתם אותו", ...LEGAL_DOCS.slice(1)],
    rule: "30 ימים מקבלת פסק הדין של בית הדין האזורי",
    notes: ["יש החלטות שאפשר לערער עליהן רק אחרי קבלת רשות, והמועד בהן יכול להיות אחר. בדקו מיד מה חל על ההחלטה שלכם."],
  },
};

const DAY = 86400000;
const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const iso = (d) => d.toISOString().slice(0, 10);
const he = (d) => `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`;
const full = (d) => (d.getUTCDay() === 6 ? `שבת, ${he(d)}` : `יום ${DAYS[d.getUTCDay()]}, ${he(d)}`);
const daysText = (n) => (n === 1 ? "יום אחד" : n === 2 ? "יומיים" : `${n} ימים`);

function parse(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s))) return null;
  const [y, m, d] = String(s).split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return y >= 2010 && y <= 2100 && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null;
}
function today() {
  const n = new Date();
  return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
}
// חודשים: אותו יום בחודש היעד, ואם אין יום כזה, היום האחרון של החודש
function addMonths(d, n) {
  const first = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  return new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), Math.min(d.getUTCDate(), last)));
}
const shift = (d, t) => (t.months ? addMonths(d, t.months) : new Date(d.getTime() + t.days * DAY));

export function compute(inputs = {}) {
  const t = Object.hasOwn(TRACKS, String(inputs.track)) ? TRACKS[inputs.track] : null;
  if (!t) return { outputs: {}, steps: [], errors: ["יש לבחור איזו החלטה קיבלתם."] };

  const errors = [];
  let now = today();
  if (has(inputs.check_date)) {
    now = parse(inputs.check_date);
    if (!now) errors.push("תאריך הבדיקה לא תקין.");
  }
  const start = has(inputs.received_date) ? parse(inputs.received_date) : null;
  if (!has(inputs.received_date)) errors.push("יש להזין את היום שבו קיבלתם את ההחלטה בכתב.");
  else if (!start) errors.push("היום שבו קיבלתם את ההחלטה: התאריך לא תקין.");
  if (start && now && start > now) errors.push("היום שבו קיבלתם את ההחלטה מאוחר מתאריך הבדיקה.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const due = shift(start, t);
  const left = Math.round((due - now) / DAY);
  const period = t.months ? `${t.months} חודשים` : `${t.days} ימים`;
  const steps = [`ההחלטה התקבלה ב-${he(start)}. ${period} אחר כך: ${he(due)}.`];
  const notes = [];
  const outputs = { deadline_date: iso(due), deadline_display: full(due), where: t.where, rule: t.rule, prepare: t.docs };

  const extra = t.extra ? shift(start, t.extra) : null;
  if (extra) {
    outputs.extra = `${t.extra.label}: ${full(extra)}${extra < now ? " (עבר)" : ""}`;
    steps.push(`${t.extra.label}: ${he(extra)}.`);
  }

  // בשירותים מיוחדים ובילד נכה המועד שבתקנות מאוחר מהתאריך הזהיר
  const legalLater = extra && t.extra.days === 90;
  if (left > 0) outputs.status = left === 1 ? "נשאר יום אחד" : `נשארו ${daysText(left)}`;
  else if (left === 0) outputs.status = "היום הוא היום האחרון";
  else if (legalLater && extra >= now) outputs.status = "התאריך הזהיר עבר, אבל 90 הימים שבתקנות עוד לא עברו. הגישו מיד";
  else outputs.status = `המועד עבר לפני ${daysText(Math.round((now - (legalLater ? extra : due)) / DAY))}`;

  if (left < 0) {
    if (t.grace) notes.push(t.grace);
    if (!(legalLater && extra >= now)) notes.push("עבר המועד? אל תחכו עוד. בדקו מיד אם אפשר לבקש הארכה, ורשמו למה לא הגשתם בזמן ובאיזה יום באמת קיבלתם את ההחלטה. הארכה לא ניתנת מעצמה.");
  }
  if (due.getUTCDay() >= 5) notes.push("המועד נופל בסוף שבוע. המחשבון לא דוחה אותו, ולכן הגישו לפני כן. המחשבון גם לא בודק חגים ופגרות.");
  else notes.push("המחשבון לא בודק חגים ופגרות, ולא מאריך בגללם את המועד. עדיף לא לחכות ליום האחרון.");
  notes.push(...t.notes);
  notes.push("אם במכתב ההחלטה כתוב מועד אחר, בדקו אותו מיד ופעלו לפי המוקדם מבין השניים.");
  notes.push("הבדיקה כללית ואינה ייעוץ משפטי.");
  return { outputs, steps, notes };
}

export default compute;
