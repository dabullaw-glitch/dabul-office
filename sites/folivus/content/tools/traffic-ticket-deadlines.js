// מחשבון מועדים בדוח תנועה (תשלום, ביטול, בקשה להישפט, השגה וערר) - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 21.12.2026, ראו traffic-ticket-deadlines.json):
// משטרת ישראל, נוהל מרכז פניות נהגים (הודעת תשלום קנס): תשלום 90 ימים, בקשת ביטול 30 ימים, הסבה 90 ימים, בקשה להישפט 90 ימים,
//   בקשה להישפט אחרי דחיית בקשת ביטול 30 ימים מקבלת הספח; הודעה על עבירת מצלמה עד 4 חודשים, אחרת עד שנה.
// חוק הפרות תעבורה מינהליות, התשפ"ד-2024 (ס"ח 3278): השגה 30 ימים (90 אם לא בעל הרכב עבר את ההפרה) - ס' 8(א);
//   החלטה בהשגה 45 ימים - ס' 8(ג); תשלום 90 ימים - ס' 9(א); תשלום 30 ימים אחרי דחיית השגה - ס' 8(ג);
//   ערר 90 ימים מההמצאה או 30 ימים מההחלטה בהשגה - ס' 19(א)-(ב); תוספת פיגור 30% - ס' 10(ב)(1);
//   הודעה עד שנה מההפרה, 4 חודשים בהפרת מצלמה - ס' 6; דואר רשום נחשב כהומצא 15 ימים אחרי המשלוח - ס' 5(א)(3).
// כל זכות: ערעור על דוח תנועה לתשלום קנס (עודכן 10.8.2026) - אותם מועדים, תחילה 8.2.2026, הרחבה 8.8.2026.

export const CONFIG = {
  criminal: { cancel: 30, trial: 90, pay: 90, transfer: 90, trialAfterReject: 30 },
  admin: { objection: 30, objectionNotOwner: 90, decision: 45, appeal: 90, appealAfterObjection: 30, pay: 90, payAfterReject: 30, payAfterTribunal: 30, arrearsPct: 30, mailDays: 15 },
  noticeLimitMonths: { camera: 4, other: 12 },
};

const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const yes = (v) => v === true || v === "true" || v === "on" || v === 1 || v === "1";
function parseDate(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return dt;
}
const iso = (d) => d.toISOString().slice(0, 10);
const heDate = (d) => `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`;
const show = (d) => `יום ${DAYS[d.getUTCDay()]}, ${heDate(d)}`;
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);
const diffDays = (a, b) => Math.round((b.getTime() - a.getTime()) / 86400000);
function addMonths(d, n) {
  const y = d.getUTCFullYear(), m = d.getUTCMonth() + n, day = d.getUTCDate();
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(day, last)));
}

export function compute(inputs = {}) {
  const errors = [];
  const track = inputs.track === "admin" ? "admin" : "criminal";
  const served = parseDate(inputs.served_date);
  const offense = has(inputs.offense_date) ? parseDate(inputs.offense_date) : null;
  const decision = has(inputs.decision_date) ? parseDate(inputs.decision_date) : null;
  let check;
  if (has(inputs.check_date)) {
    check = parseDate(inputs.check_date);
    if (!check) errors.push("תאריך הבדיקה אינו תקין.");
  } else {
    const n = new Date();
    check = new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
  }
  if (!served) errors.push("יש להזין את היום שבו קיבלתם את הדוח (יום ההמצאה). ממנו נספרים רוב המועדים.");
  if (has(inputs.offense_date) && !offense) errors.push("תאריך העבירה אינו תקין.");
  if (has(inputs.decision_date) && !decision) errors.push("תאריך קבלת ההחלטה אינו תקין.");
  if (served && offense && offense > served) errors.push("תאריך העבירה מאוחר מיום קבלת הדוח. בדקו את התאריכים.");
  if (served && decision && decision < served) errors.push("תאריך ההחלטה מוקדם מיום קבלת הדוח. בדקו את התאריכים.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const notOwner = yes(inputs.not_owner_driver);
  const camera = yes(inputs.camera);
  const steps = [];
  const notes = [];
  const items = []; // [label, rule, date|null, text]
  const add = (label, rule, date) => items.push({ label, rule, date });

  steps.push(`יום קבלת הדוח: ${show(served)}. המועדים נספרים בימים קלנדריים מהיום הזה.`);

  if (track === "criminal") {
    const c = CONFIG.criminal;
    add("בקשה לביטול הדוח (לתובע המשטרתי)", `${c.cancel} ימים מקבלת הדוח`, addDays(served, c.cancel));
    if (notOwner) add("בקשת הסבה של הדוח לנהג שנהג בפועל", `${c.transfer} ימים מקבלת הדוח`, addDays(served, c.transfer));
    add("בקשה להישפט (בבית המשפט לתעבורה)", `${c.trial} ימים מקבלת הדוח`, addDays(served, c.trial));
    add("תשלום הקנס בלי תוספת פיגור", `${c.pay} ימים מקבלת הדוח`, addDays(served, c.pay));
    if (decision) {
      add("בקשה להישפט אחרי שבקשת הביטול נדחתה", `${c.trialAfterReject} ימים מקבלת התשובה והספח`, addDays(decision, c.trialAfterReject));
      steps.push(`התשובה על בקשת הביטול התקבלה ב${show(decision)}. מכאן ${c.trialAfterReject} ימים לבקשה להישפט.`);
    }
    notes.push("הודעת תשלום קנס של המשטרה: אפשר לשלם, לבקש מהתובע לבטל את הדוח, או לבקש להישפט. מי שלא שילם ולא ביקש להישפט במועד נחשב בדרך כלל כמי שהורשע, והקנס ממשיך לצבור תוספת פיגור.");
    notes.push("אם בקשת הביטול נדחתה, הקנס ממשיך לצבור תוספת פיגור כאילו לא הוגשה בקשה. סכום התוספת ומועדיה מופיעים בהודעות ובאתר רשות האכיפה והגבייה.");
    notes.push("עברו המועדים? אפשר לבקש הארכת מועד להישפט, עם נימוק ותצהיר. אחרי 90 ימים מגישים את הבקשה לבית המשפט לתעבורה.");
  } else {
    const a = CONFIG.admin;
    const objDays = notOwner ? a.objectionNotOwner : a.objection;
    add("השגה לגוף שהטיל את הקנס", `${objDays} ימים מקבלת ההודעה${notOwner ? " (מי שאינו בעל הרכב)" : ""}`, addDays(served, objDays));
    add("ערר לבית הדין לתעבורה (בלי השגה)", `${a.appeal} ימים מקבלת ההודעה`, addDays(served, a.appeal));
    add("תשלום הקנס בלי תוספת פיגור", `${a.pay} ימים מקבלת ההודעה`, addDays(served, a.pay));
    if (decision) {
      add("ערר לבית הדין לתעבורה אחרי שההשגה נדחתה", `${a.appealAfterObjection} ימים מקבלת ההחלטה בהשגה`, addDays(decision, a.appealAfterObjection));
      add("תשלום אחרי שההשגה נדחתה", `${a.payAfterReject} ימים אחרי ההחלטה`, addDays(decision, a.payAfterReject));
      steps.push(`ההחלטה בהשגה התקבלה ב${show(decision)}. מכאן ${a.appealAfterObjection} ימים לערר ו-${a.payAfterReject} ימים לתשלום אם לא מגישים ערר.`);
    }
    if (served < new Date(Date.UTC(2026, 1, 8))) notes.push("הדרך של השגה וערר התחילה ב-8.2.2026. הדוח שהזנתם התקבל לפני כן, ולכן כנראה מדובר בהודעת תשלום קנס מהסוג הישן. בדקו את הכותרת של הדוח.");
    notes.push(`הודעה על החלטה להטיל קנס (חוק הפרות תעבורה מינהליות): אפשר לשלם, להגיש השגה לגוף שהטיל את הקנס, או להגיש ערר מקוון לבית הדין לתעבורה. הגוף צריך להחליט בהשגה בתוך ${a.decision} ימים מיום שקיבל אותה.`);
    notes.push(`קנס שלא שולם במועד: לפי החוק מתווספת תוספת פיגור של ${a.arrearsPct}% וגם ריבית והוצאות. אם לא שילמתם ולא הגשתם השגה או ערר עד תום המועדים, ההחלטה נעשית סופית.`);
    notes.push(`אם בית הדין דחה את הערר, משלמים בתוך ${a.payAfterTribunal} ימים מההחלטה הסופית. על החלטת בית הדין אפשר לערער לבית משפט השלום לתעבורה (בקנס של רשות מקומית: לבית המשפט לעניינים מקומיים). הגשת ערעור לא עוצרת את חובת התשלום, אלא אם בית המשפט הורה כך.`);
    notes.push("בית הדין יכול להאריך את המועד לערר מטעמים מיוחדים, ותקלה במערכת המקוונת נחשבת טעם כזה. השגה באיחור נבחנת רק אם האיחור נגרם מסיבה שלא הייתה בשליטתכם.");
    notes.push(`הודעה שנשלחה בדואר רשום נחשבת כאילו הומצאה ${a.mailDays} ימים אחרי המשלוח, אלא אם תוכיחו שלא קיבלתם אותה מסיבה שלא הייתה בשליטתכם.`);
  }

  // מועד משלוח ההודעה
  let noticeStatus = "לא הוזן תאריך עבירה, ולכן לא נבדק.";
  if (offense) {
    const months = camera ? CONFIG.noticeLimitMonths.camera : CONFIG.noticeLimitMonths.other;
    const limit = addMonths(offense, months);
    const what = camera ? "4 חודשים" : "שנה";
    const whatLong = camera ? "4 חודשים, כי העבירה צולמה במצלמה" : "שנה";
    if (served > limit) {
      noticeStatus = `הדוח התקבל ב-${heDate(served)}, יותר מ-${what} אחרי העבירה (${heDate(offense)}). ייתכן שההודעה נשלחה אחרי המועד שבחוק. הקובע הוא יום המשלוח, לא יום הקבלה, ולכן כדאי לבדוק את תאריך ההפקה בדוח ולהתייעץ.`;
    } else {
      noticeStatus = `הדוח התקבל בתוך ${what} מיום העבירה (המועד: ${heDate(limit)}).`;
    }
    steps.push(`בדיקת מועד ההודעה: עבירה ב-${heDate(offense)}, אפשר לשלוח הודעה עד ${heDate(limit)} (${whatLong}).`);
    if (notOwner) notes.push("כשבעל הרכב מוכיח שאדם אחר נהג, אפשר לשלוח הודעה לנהג גם מאוחר יותר, ולכל היותר עד שנתיים מיום העבירה.");
  }

  // סטטוס לכל מועד ומועד קרוב
  const rows = items.map((it) => {
    const left = diffDays(check, it.date);
    const status = left < 0 ? `עבר לפני ${-left} ימים` : left === 0 ? "היום הוא היום האחרון" : `נשארו ${left} ימים`;
    return [it.label, it.rule, show(it.date), status];
  });
  const upcoming = items.filter((it) => diffDays(check, it.date) >= 0).sort((x, y) => x.date - y.date);
  const next = upcoming[0] || null;
  steps.push(`תאריך הבדיקה: ${show(check)}.`);
  if (next) steps.push(`המועד הקרוב: ${next.label}, ${show(next.date)}.`);
  else steps.push("כל המועדים שחושבו כבר עברו.");
  if (!next) notes.unshift("כל המועדים שחושבו עברו. אפשר לבקש הארכת מועד עם נימוק, וכדאי לפנות מהר לעורך דין לתעבורה.");
  if (upcoming.some((it) => it.date.getUTCDay() === 6 || it.date.getUTCDay() === 5)) notes.push("אחד המועדים חל בסוף שבוע. אל תסמכו על דחייה ליום שאחריו, והגישו מוקדם.");
  notes.push("המועדים נספרים מהיום שבו קיבלתם את הדוח. אם אינכם יודעים מתי בדיוק, הניחו את התאריך המוקדם והגישו מוקדם. בכל אי התאמה, הרישום של הגוף שהטיל את הקנס הוא שקובע.");
  notes.push("החישוב כללי ואינו ייעוץ משפטי. ודאו את המועדים לפי מה שכתוב בדוח עצמו.");

  return {
    outputs: {
      next_deadline: next ? iso(next.date) : null,
      next_label: next ? `${next.label}: ${show(next.date)}` : "כל המועדים שחושבו כבר עברו",
      days_left: next ? diffDays(check, next.date) : null,
      track_label: track === "admin" ? "הודעה על החלטה להטיל קנס (השגה וערר)" : "הודעת תשלום קנס של המשטרה (ביטול או בקשה להישפט)",
      notice_status: noticeStatus,
      deadlines_table: { head: ["מה", "כלל", "המועד האחרון", "מצב"], rows },
    },
    steps,
    notes,
  };
}

export default compute;
