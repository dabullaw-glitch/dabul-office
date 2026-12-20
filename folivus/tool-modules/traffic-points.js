// מחשבון ניקוד בעבירות תעבורה (שיטת הניקוד) - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 20.12.2026, ראו traffic-points.json):
// משרד התחבורה, תקנות התעבורה - שיטת הניקוד (תקנות 544 עד 551, נוסח מ-1.9.2011): נקודות תקפות שנתיים מיום העבירה,
//   ו-4 שנים אם נצברו 22 נקודות ומעלה בתוך פחות משנתיים; 12 עד 22 קורס ומבחן; 24 עד 34 קורס נוסף;
//   36 ומעלה פסילה ל-3 חודשים ומבחן עיוני; 72 ומעלה פסילה ל-9 חודשים, בדיקות רפואיות ומבחנים.
//   בכמה עבירות בכתב אישום אחד נרשם רק הניקוד הגבוה. שימוע תוך 30 ימים מההודעה. אי ביצוע תוך 6 חודשים - אפשר לפסול.
// מרכז המחקר והמידע של הכנסת, קורסי נהיגה נכונה ושיטת הניקוד (14.6.2022): הקורס הבסיסי רק למי שביצע לפחות שתי עבירות;
//   ניקוד לעבירה הוא מספר זוגי בין 2 ל-10; בהליך תלוי הנקודות נספרות רק אחרי פסק דין סופי; דוח שלא שולם ולא הוגשה
//   בקשה להישפט נספר אחרי 90 ימים; פסילה של 3 חודשים גם כשנצברו 36 עד 70 נקודות בפעם השנייה תוך 6 שנים.
// שינויים מ-2026 (ניקוד חדש לחלק מהעבירות, תוקף קצר יותר לעבירות קלות בעתיד) מוסברים בהערות ולא מחושבים.

export const CONFIG = {
  validYears: 2,
  longValidYears: 4,
  longThreshold: 22, // 22 נקודות ומעלה בתוך פחות משנתיים
  levels: [
    { min: 72, key: "susp9", label: "פסילת רישיון ל-9 חודשים", detail: "פסילת רישיון ל-9 חודשים. חידוש הרישיון מותנה בבדיקות רפואיות במכון הרפואי לבטיחות בדרכים ובמבחנים הנדרשים." },
    { min: 36, key: "susp3", label: "פסילת רישיון ל-3 חודשים", detail: "פסילת רישיון ל-3 חודשים. כדי לקבל את הרישיון בחזרה צריך לעבור מבחן עיוני (אפשר לגשת אליו בזמן הפסילה)." },
    { min: 24, key: "course2", label: "קורס נהיגה נכונה נוסף", detail: "חובה לעבור קורס נהיגה נכונה נוסף (מתקדם) ומבחן בסופו, לפחות שנה אחרי הקורס הקודם." },
    { min: 12, key: "course1", label: "קורס נהיגה נכונה", detail: "חובה לעבור קורס נהיגה נכונה ומבחן בסופו." },
  ],
  maxLines: 40,
};

const DAY = 86400000;
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const DATE = /(\d{4})-(\d{1,2})-(\d{1,2})(?!\d)|(\d{1,2})[./](\d{1,2})[./](\d{4})(?!\d)/;

function toUTC(y, m, d) {
  const t = Date.UTC(y, m - 1, d);
  const x = new Date(t);
  return x.getUTCFullYear() === y && x.getUTCMonth() === m - 1 && x.getUTCDate() === d ? t : null;
}
function parseDateStr(s) {
  const m = String(s ?? "").match(DATE);
  if (!m) return null;
  return m[1] ? toUTC(+m[1], +m[2], +m[3]) : toUTC(+m[6], +m[5], +m[4]);
}
function addYears(t, n) {
  const d = new Date(t);
  const y = d.getUTCFullYear() + n;
  const m = d.getUTCMonth();
  let day = d.getUTCDate();
  // 29 בפברואר בשנה שאינה מעוברת: 28 בפברואר
  while (day > 28 && new Date(Date.UTC(y, m, day)).getUTCMonth() !== m) day--;
  return Date.UTC(y, m, day);
}
const heDate = (t) => { const d = new Date(t); return `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`; };
const iso = (t) => new Date(t).toISOString().slice(0, 10);

// כל שורה: תאריך העבירה ומספר הנקודות, למשל "12.3.2025 8".
export function parseOffenses(text) {
  const items = [];
  const errors = [];
  const lines = String(text ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (lines.length > CONFIG.maxLines) return { items, errors: [`אפשר להזין עד ${CONFIG.maxLines} שורות.`] };
  lines.forEach((line, i) => {
    const m = line.match(DATE);
    const t = m ? parseDateStr(m[0]) : null;
    const rest = m ? line.replace(m[0], " ") : line;
    const nums = rest.match(/\d+/g) || [];
    const pts = nums.length ? Number(nums[0]) : NaN;
    if (t === null) errors.push(`שורה ${i + 1}: צריך תאריך עבירה תקין, למשל 12.3.2025.`);
    else if (!Number.isInteger(pts) || pts < 0 || pts > 50) errors.push(`שורה ${i + 1}: צריך מספר נקודות אחרי התאריך, למשל 12.3.2025 8.`);
    else items.push({ t, pts, line: i + 1 });
  });
  return { items, errors: errors.slice(0, 3) };
}

export function compute(inputs = {}) {
  const errors = [];
  const notes = [];
  const steps = [];

  let check;
  if (has(inputs.check_date)) {
    check = parseDateStr(inputs.check_date);
    if (check === null) errors.push("תאריך הבדיקה אינו תקין.");
  } else {
    const n = new Date();
    check = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
  }
  if (!has(inputs.offenses)) errors.push("יש להזין את העבירות: שורה לכל עבירה, עם תאריך העבירה ומספר הנקודות.");
  const p = parseOffenses(inputs.offenses);
  if (has(inputs.offenses)) errors.push(...p.errors);
  if (has(inputs.offenses) && !p.items.length && !p.errors.length) errors.push("לא נמצאו עבירות ברשימה.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const all = [...p.items].sort((a, b) => a.t - b.t);
  const future = all.filter((o) => o.t > check);
  const list = all.filter((o) => o.t <= check);
  if (future.length) notes.push(future.length === 1 ? "עבירה אחת מאוחרת מתאריך הבדיקה, ולכן לא נספרה." : `${future.length} עבירות מאוחרות מתאריך הבדיקה, ולכן לא נספרו.`);
  if (all.some((o) => o.pts % 2 === 1)) notes.push("בשיטת הניקוד הנקודות לעבירה הן מספר זוגי. בדקו את המספר שהזנתם מול ההודעה או המרשם התעבורתי.");

  // תוקף 4 שנים: עבירות שבתוך תקופה של פחות משנתיים שבה נצברו 22 נקודות ומעלה
  const long = new Set();
  for (let i = 0; i < list.length; i++) {
    const end = addYears(list[i].t, CONFIG.validYears);
    const win = list.filter((o) => o.t >= list[i].t && o.t < end);
    const sum = win.reduce((s, o) => s + o.pts, 0);
    if (sum >= CONFIG.longThreshold) win.forEach((o) => long.add(o));
  }
  for (const o of list) {
    o.long = long.has(o);
    o.until = addYears(o.t, o.long ? CONFIG.longValidYears : CONFIG.validYears);
    o.valid = check < o.until;
  }

  const valid = list.filter((o) => o.valid);
  const total = valid.reduce((s, o) => s + o.pts, 0);
  steps.push(list.length === 1 ? `נבדקה עבירה אחת עד ${heDate(check)}.` : `נבדקו ${list.length} עבירות עד ${heDate(check)}.`);
  steps.push(`נקודות תקפות ${CONFIG.validYears} שנים מיום העבירה. אם נצברו ${CONFIG.longThreshold} נקודות ומעלה בתוך פחות משנתיים, הנקודות האלה תקפות ${CONFIG.longValidYears} שנים.`);
  if (long.size) steps.push(`${long.size} עבירות נכנסו לתקופה שבה נצברו ${CONFIG.longThreshold} נקודות ומעלה, ולכן התוקף שלהן ${CONFIG.longValidYears} שנים.`);
  steps.push(`סך הנקודות התקפות: ${total}.`);

  const level = CONFIG.levels.find((l) => total >= l.min) || null;
  let measure;
  if (!level) measure = "לפי הנתונים, אין עדיין אמצעי תיקון לפי שיטת הניקוד.";
  else if (level.key === "course1" && valid.length < 2) measure = "הגעתם ל-12 נקודות ומעלה מעבירה אחת. לפי מרכז המחקר של הכנסת, הקורס הבסיסי מוטל רק על מי שביצע לפחות שתי עבירות.";
  else measure = level.detail;

  const next = [...CONFIG.levels].reverse().find((l) => l.min > total) || null;
  const toNext = next ? next.min - total : null;
  const nextLabel = next ? `${next.label}, מ-${next.min} נקודות (עוד ${toNext} נקודות)` : "הגעתם לרף העליון בשיטת הניקוד";

  const expiries = valid.map((o) => o.until).sort((a, b) => a - b);
  const nextExpiry = expiries.length ? expiries[0] : null;
  const drop = nextExpiry ? valid.filter((o) => o.until === nextExpiry).reduce((s, o) => s + o.pts, 0) : 0;
  if (nextExpiry) steps.push(`הנקודות הבאות שיפוגו: ${drop} נקודות, ב-${heDate(nextExpiry)} (אם לא יתווספו עבירות שמאריכות את התוקף).`);

  const status = level
    ? `${total} נקודות תקפות. לפי התקנות: ${level.label}.`
    : `${total} נקודות תקפות. עוד לא הגעתם לרף של 12 נקודות.`;

  notes.push(
    "הנקודות נספרות רק לעבירות שהסתיימו: אם ביקשתם להישפט, הנקודות נרשמות אחרי פסק דין סופי. דוח שלא שולם ולא הוגשה עליו בקשה להישפט נספר בדרך כלל אחרי 90 ימים.",
    "כמה עבירות באותו כתב אישום: נרשם רק הניקוד של העבירה עם הניקוד הגבוה. אם הזנתם כמה עבירות מאותו אירוע, הזינו רק את הגבוהה.",
    "אמצעי שכבר הוטל על נקודות מסוימות לא מוטל שוב על אותן נקודות (חוץ ממבחן עיוני). לכן הודעה בפועל תלויה גם בקורסים שכבר עשיתם.",
    "אחרי הודעה על אמצעי תיקון אפשר לבקש שימוע תוך 30 ימים. מי שלא מבצע את האמצעי תוך 6 חודשים עלול לקבל פסילת רישיון.",
    "בשנת 2026 תוקנו התקנות: הניקוד של חלק מהעבירות השתנה, ונקבע שבעתיד נקודות על עבירות קלות יפוגו מוקדם יותר. הזינו את הניקוד שמופיע בהודעה או במרשם התעבורתי שלכם. החישוב לא כולל את השינוי בתוקף הנקודות שעוד לא נכנס לתוקף.",
    "יש כללים נוספים לנהג חדש ולמי שנפסל בעבר, ובית המשפט יכול לפסול רישיון בלי קשר לשיטת הניקוד. הכלי לא מחשב אותם.",
    "החישוב כללי ואינו ייעוץ משפטי. את הנקודות הרשומות לכם אפשר לבדוק במרשם התעבורתי של משרד התחבורה.",
  );

  const rows = list.map((o) => [heDate(o.t), String(o.pts), heDate(o.until), o.long ? "4 שנים" : "2 שנים", o.valid ? "תקפה" : "פגה"]);
  for (const o of future) rows.push([heDate(o.t), String(o.pts), "-", "-", "לא נספרה (אחרי תאריך הבדיקה)"]);

  const outputs = {
    valid_points: total,
    status,
    measure,
    next_level: nextLabel,
    next_expiry: nextExpiry ? iso(nextExpiry) : null,
    next_expiry_points: nextExpiry ? drop : null,
    offenses_table: { head: ["תאריך העבירה", "נקודות", "תקפה עד", "תוקף", "מצב"], rows },
  };
  return { outputs, steps, notes };
}

export default compute;
