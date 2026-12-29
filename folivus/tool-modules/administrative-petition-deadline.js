// מחשבון מועד להגשת עתירה מנהלית וערעור מנהלי - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 29.12.2026, ראו administrative-petition-deadline.json):
// עתירה: בלי שיהוי, ולא יאוחר מ-45 ימים מהמוקדם מבין פרסום כדין, קבלת הודעה או ידיעה (תקנה 3(ב)), אם לא נקבע מועד אחר בדין.
// אפשר לדחות בשל שיהוי גם עתירה שהוגשה בתוך 45 הימים (תקנה 4). הארכה: תקנה 3(ג).
// ערעור מנהלי: המועד שנקבע בדין, ואם לא נקבע 45 ימים (תקנה 23). ימי פגרה אינם נספרים במועדים שבתקנות (תקנה 44).
// תשובה של רשות ציבורית לבקשה בכתב: 45 ימים, עם חריגים (כל זכות).
// תאריכי הפגרות זהים למחשבון court-deadlines (נבדקו 7.12.2026).

export const CONFIG = {
  petitionDays: 45,
  appealDays: 45,
  answerDays: 45,
  recess: [
    ["2025-04-12", "2025-04-19", "פסח"], ["2025-07-21", "2025-09-05", "קיץ"], ["2025-10-06", "2025-10-14", "סוכות"],
    ["2026-04-01", "2026-04-08", "פסח"], ["2026-07-21", "2026-09-05", "קיץ"], ["2026-09-25", "2026-10-03", "סוכות"],
    ["2027-04-21", "2027-04-28", "פסח"], ["2027-07-21", "2027-09-05", "קיץ"], ["2027-10-15", "2027-10-23", "סוכות"],
    ["2028-04-10", "2028-04-17", "פסח"], ["2028-07-21", "2028-09-05", "קיץ"], ["2028-10-04", "2028-10-12", "סוכות"],
  ],
  recessYears: [2025, 2028],
};

const DAY = 86400000;
const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const iso = (d) => d.toISOString().slice(0, 10);
const he = (d) => `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`;
const full = (d) => (d.getUTCDay() === 6 ? `שבת, ${he(d)}` : `יום ${DAYS[d.getUTCDay()]}, ${he(d)}`);
const add = (d, n) => new Date(d.getTime() + n * DAY);
const inRecess = (d) => CONFIG.recess.find(([a, b]) => iso(d) >= a && iso(d) <= b) || null;
const daysText = (n) => (n === 1 ? "יום אחד" : n === 2 ? "יומיים" : `${n} ימים`);

function parse(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s))) return null;
  const [y, m, d] = String(s).split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return y >= 1990 && y <= 2100 && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null;
}
function today() {
  const n = new Date();
  return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
}
// ספירה שמדלגת על ימי פגרה. אם היום האחרון נופל בפגרה, הלולאה ממילא ממשיכה ליום הראשון שאחריה.
function withoutRecess(start, days) {
  let d = start, counted = 0, skipped = 0;
  const names = new Set();
  while (counted < days) {
    d = add(d, 1);
    const r = inRecess(d);
    if (r) { skipped++; names.add(r[2]); } else counted++;
  }
  return { date: d, skipped, names: [...names] };
}

export function compute(inputs = {}) {
  const errors = [];
  const track = inputs.track;
  if (!["petition", "appeal", "answer"].includes(track)) return { outputs: {}, steps: [], errors: ["יש לבחור מה רוצים לבדוק."] };

  const date = (id, label) => {
    if (!has(inputs[id])) return null;
    const d = parse(inputs[id]);
    if (!d) errors.push(`${label}: התאריך לא תקין.`);
    return d;
  };
  const now = date("check_date", "תאריך הבדיקה") || today();
  const steps = [];
  const notes = [];

  if (track === "answer") {
    const req = date("request_date", "היום שבו הרשות קיבלה את הבקשה");
    if (!req && !errors.length) errors.push("יש להזין את היום שבו הרשות קיבלה את הבקשה בכתב.");
    if (req && req > now) errors.push("היום שבו הרשות קיבלה את הבקשה מאוחר מתאריך הבדיקה.");
    if (errors.length) return { outputs: {}, steps: [], errors };
    const due = add(req, CONFIG.answerDays);
    const left = Math.round((due - now) / DAY);
    steps.push(`הבקשה התקבלה ב-${he(req)}. ${CONFIG.answerDays} ימים אחר כך: ${he(due)}.`);
    notes.push("יש חריגים: דין אחר יכול לקבוע מועד קצר או ארוך יותר, ולפעמים נדרשים בירור נוסף או דיון. בבקשה לפי חוק חופש המידע המועדים אחרים.");
    notes.push("לפי כל זכות, כשאין תשובה במועד רואים בכך סירוב בלי נימוקים. שמרו הוכחה למשלוח הבקשה ולקבלתה.");
    notes.push("מאיזה יום סופרים את המועד לעתירה כשהרשות שותקת תלוי בנסיבות, ולכן המחשבון לא קובע זאת. אל תחכו זמן רב.");
    notes.push("הבדיקה כללית ואינה ייעוץ משפטי.");
    return {
      outputs: {
        deadline_date: iso(due),
        deadline_display: full(due),
        status: left < 0 ? `המועד הכללי לתשובה עבר לפני ${daysText(-left)}` : left === 0 ? "היום הוא היום האחרון לתשובה לפי הכלל הכללי" : `לרשות נשארו ${daysText(left)} לענות לפי הכלל הכללי`,
        rule: "רשות ציבורית צריכה לענות לבקשה בכתב, ולנמק סירוב, בתוך 45 ימים מקבלת הבקשה",
      },
      steps, notes,
    };
  }

  const petition = track === "petition";
  let start = null;
  let why = "";
  if (petition) {
    const list = [
      ["pub_date", "פרסום ההחלטה כדין"],
      ["notice_date", "קבלת הודעה על ההחלטה"],
      ["known_date", "היום שבו נודע על ההחלטה"],
    ].map(([id, label]) => ({ label, d: date(id, label) })).filter((x) => x.d);
    if (!list.length && !errors.length) errors.push("יש להזין לפחות תאריך אחד: פרסום ההחלטה, קבלת הודעה או היום שבו נודע לכם עליה.");
    if (list.length) {
      list.sort((a, b) => a.d - b.d);
      start = list[0].d;
      why = list[0].label;
      if (list.length > 1) steps.push(`הוזנו ${list.length === 2 ? "שני" : "שלושה"} תאריכים. סופרים מהמוקדם: ${why}, ${he(start)}.`);
      else steps.push(`הספירה מתחילה ביום שאחרי ${he(start)} (${why}).`);
    }
  } else {
    start = date("served_date", "היום שבו קיבלתם את ההחלטה");
    if (!start && !errors.length) errors.push("יש להזין את היום שבו קיבלתם את ההחלטה.");
    if (start) steps.push(`הספירה מתחילה ביום שאחרי מסירת ההחלטה, ${he(start)}.`);
  }
  if (start && start > now) errors.push("התאריך שממנו סופרים מאוחר מתאריך הבדיקה.");

  let special = null;
  if (has(inputs.special_days)) {
    special = Number(inputs.special_days);
    if (!Number.isInteger(special) || special < 1 || special > 365) errors.push("מספר הימים שנקבע בחוק מיוחד: יש להזין מספר שלם בין 1 ל-365.");
  }
  if (errors.length) return { outputs: {}, steps: [], errors };

  const days = special ?? (petition ? CONFIG.petitionDays : CONFIG.appealDays);
  const safe = add(start, days);
  const left = Math.round((safe - now) / DAY);
  steps.push(`${daysText(days)}, כולל ימי פגרה: ${he(safe)}. זה התאריך הזהיר.`);

  const outputs = {
    deadline_date: iso(safe),
    deadline_display: full(safe),
    rule: special
      ? `לפי המועד שהזנתם: ${daysText(days)}. מועד שנקבע בדין המיוחד גובר על המועד הכללי`
      : petition
        ? "תקנה 3(ב): בלי שיהוי, ולא יאוחר מ-45 ימים מהמוקדם מבין פרסום ההחלטה, קבלת הודעה או ידיעה עליה"
        : "תקנה 23: המועד שנקבע בדין, ואם לא נקבע מועד, 45 ימים",
  };

  let late = null;
  const known = start.getUTCFullYear() >= CONFIG.recessYears[0] && add(start, days + 80).getUTCFullYear() <= CONFIG.recessYears[1];
  if (special) notes.push("הזנתם מועד מיוחד, ולכן המחשבון לא ניכה ימי פגרה. אם המועד קבוע בחוק עצמו, ייתכן שהפגרה כן נספרת. בדקו את הנוסח.");
  else if (!known) notes.push(`המחשבון מכיר את תאריכי הפגרות רק בשנים ${CONFIG.recessYears[0]} עד ${CONFIG.recessYears[1]}, ולכן לא חישב תאריך בלי פגרה.`);
  else {
    const w = withoutRecess(start, days);
    if (w.skipped) {
      late = w.date;
      outputs.no_recess = full(late);
      steps.push(`בתקופה יש ${daysText(w.skipped)} של פגרה (${w.names.join(", ")}). לפי תקנה 44 ימי פגרה לא נספרים במועדים שבתקנות, ואז התאריך הוא ${he(late)}.`);
      notes.push(`אל תסמכו על ימי הפגרה בלי בדיקה. ${petition ? "גם בתוך המועד בית המשפט יכול לדחות עתירה בשל שיהוי, ו" : ""}התאריך הבטוח יותר הוא המוקדם.`);
    } else steps.push("אין ימי פגרה בתוך התקופה.");
  }

  if (left > 0) outputs.status = `נשארו ${daysText(left)} עד התאריך הזהיר`;
  else if (left === 0) outputs.status = "התאריך הזהיר הוא היום";
  else if (late && late >= now) outputs.status = "התאריך הזהיר עבר. בלי ימי הפגרה המועד עוד לא עבר, וצריך לפעול מיד";
  else outputs.status = `המועד עבר לפני ${daysText(Math.round((now - (late || safe)) / DAY))}. אפשר לבדוק בקשה להארכת מועד`;

  const wd = [safe, late].filter(Boolean).filter((d) => d.getUTCDay() >= 5);
  if (wd.length) notes.push(`${wd.map((d) => full(d)).join(" וגם ")}: סוף שבוע. המחשבון לא דוחה את המועד. הגישו לפני כן.`);

  if (petition) {
    notes.push("45 הימים הם הגבול האחרון ולא זמן מובטח. לפי תקנה 4 אפשר לדחות גם עתירה שהוגשה בתוכם, אם בנסיבות העניין חיכו יותר מדי. במכרזים ובתוכניות בנייה חשוב במיוחד לפעול מהר.");
    notes.push("לפני עתירה פונים בדרך כלל לרשות בכתב ומצרפים את ההתכתבות. אל תניחו שהפנייה עוצרת את הספירה.");
    outputs.prepare = [
      "ההחלטה, והמסמך שמראה מתי פורסמה או מתי קיבלתם אותה",
      "הפנייה המוקדמת לרשות והתשובה, או הסבר למה לא הייתה פנייה",
      "המסמכים שהוגשו לרשות לפני ההחלטה",
      "רשימה של מי שעלול להיפגע מקבלת העתירה, למשל הזוכה במכרז",
      "הנזק שייגרם אם ההחלטה תבוצע מיד, לצורך בקשה לצו ביניים",
    ];
  } else {
    notes.push("המועד שכתוב בהחלטה עצמה או בחוק שלפיו ניתנה גובר על המועד הכללי. מצאנו גם מקור לא רשמי שכותב 60 ימים, אבל פרסומים רשמיים כותבים 45, ולכן המחשבון לפי 45.");
    outputs.prepare = [
      "ההחלטה, והוכחה ליום שבו נמסרה לכם",
      "כתב הערר או ההשגה והמסמכים שהוגשו לוועדה או לבית הדין",
      "פרוטוקול הדיון, אם היה",
      "רשימת הטעויות שלטענתכם נפלו בהחלטה",
    ];
  }
  if (left < 0) notes.push(petition
    ? "לפי תקנה 3(ג) בית המשפט יכול להאריך את המועד אם ראה הצדקה לכך, אחרי שנתן למשיב להגיב. ההארכה לא ניתנת מעצמה."
    : "הארכת מועד לערעור תלויה בהחלטה של בית המשפט, ולא ניתנת מעצמה.");
  notes.push("לא כל החלטה של רשות מגיעה לבית המשפט לעניינים מנהליים. יש החלטות שתוקפים בבג\"ץ או בערכאה אחרת, ושם המועדים שונים.");
  notes.push("הבדיקה כללית ואינה ייעוץ משפטי.");
  return { outputs, steps, notes };
}

export default compute;
