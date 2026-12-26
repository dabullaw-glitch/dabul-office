// מחשבון מועדים משפטיים בהליך אזרחי - מודול טהור.
// מבוסס על תקנות סדר הדין האזרחי, התשע"ט-2018. מספרי הימים אומתו ב-25.11.2026 (ראו sources ב-JSON):
// מועד שחל בשבת עובר ליום שאחריו לפי סעיף 10(ג) לחוק הפרשנות, התשמ"א-1981; יום שישי שהוא היום האחרון נחשב יום פגרה
// לפי תקנה 4 לתקנות בתי המשפט (פגרות), התשמ"ג-1983, ולכן גם הוא עובר ליום ראשון (נבדק 7.12.2026).
// כתב הגנה 60 ימים (תקנה 9(ב)); ערעור ובקשת רשות ערעור 60 ימים מהמצאת ההחלטה (תקנה 137(א), שאלות ותשובות של הנהלת בתי המשפט);
// ביטול החלטה שניתנה במעמד צד אחד 30 ימים מההמצאה (תקנה 131).
// תקופות הפגרה (תקנה 1 לתקנות הפגרות), כפי שהן מפורטות בחוזר הנהלת בתי המשפט באתר gov.il (נבדק 7.12.2026):
// קיץ מ-21 ביולי עד 5 בספטמבר, פסח מי"ד עד כ"א בניסן, סוכות מי"ד עד כ"ב בתשרי (כולל). התאריכים הלועזיים של פסח וסוכות
// חושבו מהלוח העברי לשנים 2025 עד 2028. ימי פגרה לא נספרים (תקנה 179(ב)), ומועד שהיום האחרון שלו חל בפגרה עובר
// ליום הראשון שאחריה. מחוץ לשנים האלה המחשבון לא מכיר את הפגרה, ואומר זאת בתוצאה.

export const CONFIG = {
  verified: true,
  verifiedOn: "2026-11-25",
  events: {
    defense: { days: 60, label: "הגשת כתב הגנה בתביעה רגילה (מיום המצאת כתב התביעה)" },
    appeal_judgment: { days: 60, label: "ערעור על פסק דין (מיום המצאת פסק הדין)" },
    leave_to_appeal: { days: 60, label: "בקשת רשות ערעור על החלטה אחרת (מיום המצאת ההחלטה)" },
    set_aside_default: { days: 30, label: "בקשה לביטול פסק דין שניתן במעמד צד אחד (מיום המצאתו)" },
    custom: { days: null, label: "מועד אחר בימים (לפי מה שנקבע בהחלטה או בדין)" },
  },
  // חוק הפרשנות, סעיף 10(ג): ימי מנוחה נספרים, אלא אם הם הימים האחרונים בתקופה. יום שישי אינו יום מנוחה לפי חיקוק.
  closedWeekdays: [5, 6], // שישי (תקנה 4 לתקנות הפגרות) ושבת (סעיף 10(ג) לחוק הפרשנות)
  // [מ, עד] כולל, לפי תקנה 1 לתקנות בתי המשפט (פגרות)
  recess: [
    ["2025-04-12", "2025-04-19", "פסח"], ["2025-07-21", "2025-09-05", "קיץ"], ["2025-10-06", "2025-10-14", "סוכות"],
    ["2026-04-01", "2026-04-08", "פסח"], ["2026-07-21", "2026-09-05", "קיץ"], ["2026-09-25", "2026-10-03", "סוכות"],
    ["2027-04-21", "2027-04-28", "פסח"], ["2027-07-21", "2027-09-05", "קיץ"], ["2027-10-15", "2027-10-23", "סוכות"],
    ["2028-04-10", "2028-04-17", "פסח"], ["2028-07-21", "2028-09-05", "קיץ"], ["2028-10-04", "2028-10-12", "סוכות"],
  ],
  recessYears: [2025, 2028],
};
const inRecess = (d) => { const s = d.toISOString().slice(0, 10); return CONFIG.recess.find(([a, b]) => s >= a && s <= b) || null; };

function parseDate(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return dt;
}
const iso = (d) => d.toISOString().slice(0, 10);
const heDate = (d) => `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`;
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);
const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

export function compute(inputs = {}) {
  const errors = [];
  const type = inputs.event_type || "defense";
  const start = parseDate(inputs.start_date);
  const excludeRecess = inputs.exclude_recess === undefined ? true : inputs.exclude_recess === true || inputs.exclude_recess === "true";
  const extraRecess = inputs.extra_recess_days === undefined || inputs.extra_recess_days === "" ? 0 : Number(inputs.extra_recess_days);
  const ev = CONFIG.events[type];
  if (!ev) errors.push("סוג מועד לא מוכר.");
  if (!start) errors.push("יש להזין תאריך התחלה תקין (המצאה או מתן ההחלטה).");
  let days = ev ? ev.days : null;
  if (type === "custom") {
    days = Number(inputs.custom_days);
    if (!Number.isInteger(days) || days < 1 || days > 365) errors.push("יש להזין מספר ימים שלם בין 1 ל-365.");
  }
  if (!Number.isInteger(extraRecess) || extraRecess < 0 || extraRecess > 90) errors.push("ימי פגרה צריכים להיות מספר שלם בין 0 ל-90.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  steps.push(`${ev.label}: ${days} ימים. הספירה מתחילה ביום שאחרי ${heDate(start)}.`);
  if (type === "defense") steps.push("במסלולים מיוחדים המועד שונה: בדיון מהיר 45 ימים, בתביעה לפינוי מושכר 30 ימים ובתביעת רשלנות רפואית 120 ימים. במקרים אלה בחרו \"מספר ימים אחר\".");
  if (type === "appeal_judgment" || type === "leave_to_appeal") steps.push("בבית משפט לענייני משפחה, בבית הדין לעבודה, בעניינים מינהליים ובתביעות קטנות נקבעו מועדי ערעור אחרים. בדקו את הכללים של אותה ערכאה.");

  // count day by day from the day after the start; recess days are skipped when chosen
  let d = start, counted = 0, recess = 0;
  const hit = new Set();
  while (counted < days) {
    d = addDays(d, 1);
    const r = excludeRecess ? inRecess(d) : null;
    if (r) { recess++; hit.add(r[2]); } else counted++;
  }
  if (excludeRecess && extraRecess > 0) { d = addDays(d, extraRecess); recess += extraRecess; }
  const lastYear = d.getUTCFullYear(), firstYear = addDays(start, 1).getUTCFullYear();
  const known = firstYear >= CONFIG.recessYears[0] && lastYear <= CONFIG.recessYears[1];
  if (excludeRecess) {
    if (hit.size) steps.push(`בתקופה יש ${recess - (extraRecess || 0)} ימי פגרה (${[...hit].join(", ")}), והם לא נספרו, כי ימי פגרה אינם באים במניין מועד שנקבע בתקנות או בהחלטת בית משפט (תקנה 179(ב)).`);
    else steps.push("אין ימי פגרה בתוך התקופה.");
    if (extraRecess > 0) steps.push(`נוספו עוד ${extraRecess} ימי פגרה שהזנתם בעצמכם.`);
    if (!known) steps.push(`המחשבון מכיר את תאריכי הפגרות רק בשנים ${CONFIG.recessYears[0]} עד ${CONFIG.recessYears[1]}. מחוץ לשנים האלה הזינו את ימי הפגרה בעצמכם.`);
  } else {
    steps.push("בחרתם לספור גם ימי פגרה (למשל במועד שנקבע בחוק, בהליך דחוף או כשבית המשפט הורה אחרת).");
  }

  const raw = d;
  let moved = 0;
  while (CONFIG.closedWeekdays.includes(d.getUTCDay()) || (excludeRecess && inRecess(d))) { d = addDays(d, 1); moved++; }
  if (moved && excludeRecess && inRecess(raw)) steps.push(`היום האחרון (${heDate(raw)}) חל בפגרה, ולכן המועד עובר ליום הראשון שאחרי הפגרה.`);
  else if (moved) steps.push(`המועד נפל ביום ${DAYS[raw.getUTCDay()]} (${heDate(raw)}). לפי סעיף 10(ג) לחוק הפרשנות, יום מנוחה או פגרה שהוא היום האחרון בתקופה אינו נמנה, ולפי תקנה 4 לתקנות בתי המשפט (פגרות) יום שישי שהוא היום האחרון נחשב יום פגרה. לכן המועד עובר ל-${heDate(d)}. בבית הדין לעבודה ובערכאות אחרות בדקו את הכללים של אותה ערכאה.`);
  steps.push(`המועד האחרון המשוער: יום ${DAYS[d.getUTCDay()]}, ${heDate(d)}. חגים ומועדי ישראל לא נבדקים אוטומטית. אם המועד חל בחג, בדקו את הדחייה.`);
  steps.push("בית המשפט רשאי להאריך או לקצר מועדים, ומועד שנקבע בהחלטה גובר על החישוב הכללי.");

  return {
    outputs: {
      deadline_date: iso(d),
      deadline_display: `${DAYS[d.getUTCDay()]}, ${heDate(d)}`,
      days_counted: days,
      recess_days_skipped: recess,
    },
    steps,
  };
}
