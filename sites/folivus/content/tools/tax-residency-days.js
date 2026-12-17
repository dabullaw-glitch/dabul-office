// מחשבון ספירת ימים לתושבות מס - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// נתונים: סעיף 1 לפקודת מס הכנסה, הגדרת "תושב ישראל" ו"תושב חוץ" (נבדק 17.12.2026). ראו tax-residency-days.json.

export const CONFIG = { most: 183, min: 30, three: 425 };

const DAY = 86400000;
const MAX_LINES = 400;
const yearDays = (y) => (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1)) / DAY;
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const DATE = /(\d{4})-(\d{1,2})-(\d{1,2})(?!\d)|(\d{1,2})[./](\d{1,2})[./](\d{4})(?!\d)/g;

function parseDate(m) {
  const [y, mo, d] = m[1] ? [m[1], m[2], m[3]] : [m[6], m[5], m[4]];
  const t = Date.UTC(+y, +mo - 1, +d);
  const x = new Date(t);
  return x.getUTCFullYear() === +y && x.getUTCMonth() === +mo - 1 && x.getUTCDate() === +d ? t : null;
}

// כל שורה: תאריך ראשון ותאריך שני. מחזיר טווחים או שגיאות.
export function parseLines(text) {
  const ranges = [];
  const errors = [];
  const lines = String(text ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (lines.length > MAX_LINES) return { ranges, errors: [`אפשר להזין עד ${MAX_LINES} שורות.`] };
  lines.forEach((line, i) => {
    const found = [...line.matchAll(DATE)];
    const ds = found.map(parseDate);
    if (ds.length !== 2 || ds.includes(null)) errors.push(`שורה ${i + 1}: צריך שני תאריכים תקינים, למשל 5.3.2026 - 12.3.2026.`);
    else if (ds[1] < ds[0]) errors.push(`שורה ${i + 1}: התאריך השני מוקדם מהראשון.`);
    else ranges.push(ds);
  });
  return { ranges, errors: errors.slice(0, 3) };
}

// איחוד ימים מתוך הטווחים, בתוך שנה אחת. יום שמופיע בשני טווחים נספר פעם אחת.
function unionDays(ranges, year) {
  const a = Date.UTC(year, 0, 1);
  const b = Date.UTC(year, 11, 31);
  const set = new Set();
  for (const [s, e] of ranges) for (let t = Math.max(s, a); t <= Math.min(e, b); t += DAY) set.add(t);
  return set.size;
}

const overlaps = (ranges) => {
  const r = [...ranges].sort((x, y) => x[0] - y[0]);
  let end = -Infinity;
  for (const [s, e] of r) { if (s < end) return true; end = Math.max(end, e); }
  return false;
};

export function compute(inputs = {}) {
  const { most, min, three } = CONFIG;
  const errors = [];
  const notes = [];
  const year = Number(inputs.year);
  const okYear = Number.isInteger(year) && year >= 2010 && year <= 2100;
  if (!okYear) errors.push("יש לבחור שנת מס.");
  const method = ["numbers", "stays", "trips"].includes(inputs.method) ? inputs.method : "";
  if (!method) errors.push("יש לבחור איך להזין את הימים.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const years = [year, year - 1, year - 2];
  let days;
  const steps = [];

  if (method === "numbers") {
    days = [inputs.days0, inputs.days1, inputs.days2].map((v, i) => {
      if (!has(v)) { errors.push(`יש להזין כמה ימים הייתם בישראל בשנת ${years[i]}. אם לא הייתם כלל, הזינו 0.`); return 0; }
      const n = Number(v);
      if (!Number.isInteger(n) || n < 0 || n > yearDays(years[i])) errors.push(`מספר הימים בשנת ${years[i]} צריך להיות מספר שלם בין 0 ל-${yearDays(years[i])}.`);
      return n;
    });
  } else {
    const p = parseLines(inputs.dates);
    errors.push(...p.errors);
    if (!p.ranges.length && !p.errors.length) errors.push("יש להזין את התאריכים, שורה לכל תקופה.");
    if (!errors.length) {
      if (method === "stays") {
        days = years.map((y) => unionDays(p.ranges, y));
        steps.push("נספרו כל הימים מיום הכניסה ועד יום היציאה, כולל שניהם. יום שמופיע פעמיים נספר פעם אחת.");
        notes.push("שנה שלא הזנתם בה תאריכים נספרה כ-0 ימים בישראל. ודאו שהרשימה מכסה את כל שלוש השנים.");
      } else {
        const inner = p.ranges.map(([s, e]) => [s + DAY, e - DAY]);
        days = years.map((y) => yearDays(y) - unionDays(inner, y));
        steps.push("יום היציאה ויום החזרה נספרו כימים בישראל. רק הימים שביניהם נספרו כימים בחו\"ל.");
        notes.push("כל יום שלא הופיע ברשימת הנסיעות נספר כיום בישראל. ודאו שהרשימה מכסה את כל שלוש השנים.");
      }
      if (overlaps(p.ranges)) notes.push("יש ברשימה תקופות חופפות. בדקו שהתאריכים נכונים.");
    }
  }
  if (errors.length) return { outputs: {}, steps: [], errors };

  const [d0, d1, d2] = days;
  const total = d0 + d1 + d2;
  const test1 = d0 >= most;
  const test2 = d0 >= min && total >= three;
  const met = test1 || test2;
  const threshold = Math.min(most, Math.max(min, three - d1 - d2));
  const abroad = yearDays(year) - d0;

  const outputs = {
    result: met ? "מתקיימת חזקה שמרכז החיים בישראל" : "לא מתקיימת חזקה לפי מספר הימים",
    d0, total,
    by_year: { head: ["שנה", "ימים בישראל"], rows: years.map((y, i) => [String(y), days[i]]) },
    test1: test1 ? "מתקיים" : "לא מתקיים",
    test2: test2 ? "מתקיים" : "לא מתקיים",
    threshold,
    abroad,
  };
  steps.push(
    `מבחן ראשון: ${d0} ימים בישראל בשנת ${year}. נדרשים ${most} ימים או יותר. ${test1 ? "המבחן מתקיים" : "המבחן לא מתקיים"}.`,
    `מבחן שני: ${d0} ימים בשנת ${year} (נדרשים ${min} או יותר), ובסך הכול ${d0} + ${d1} + ${d2} = ${total} ימים בשלוש השנים (נדרשים ${three} או יותר). ${test2 ? "המבחן מתקיים" : "המבחן לא מתקיים"}.`,
    `לפי הימים בשנתיים הקודמות, החזקה מתקיימת בשנת ${year} החל מ-${threshold} ימים בישראל.`,
    `ימים מלאים מחוץ לישראל בשנת ${year}: ${yearDays(year)} פחות ${d0} = ${abroad}.`,
  );

  if (met) notes.push(
    "החזקה ניתנת לסתירה. אפשר להראות שמרכז החיים לא היה בישראל, לפי קשרים משפחתיים, כלכליים וחברתיים.",
    "מי שהחזקה מתקיימת בו וטוען שאינו תושב ישראל צריך, ככלל, להגיש על כך דוח עם מסמכים (טופס 1348). יש חריגים.",
  );
  else notes.push("גם בלי החזקה אפשר להיחשב תושב ישראל, אם מרכז החיים בישראל: בית קבוע, משפחה, עבודה, עסקים ופעילות חברתית. מספר הימים לבדו לא מכריע.");
  if (abroad >= most) notes.push(`הייתם ${most} ימים או יותר מחוץ לישראל בשנת ${year}. זה רק חלק אחד מהמסלול הנוסף להגדרת תושב חוץ: צריך ${most} ימים לפחות בחו"ל גם בשנה שאחריה, ומרכז חיים מחוץ לישראל בשנתיים שלאחר מכן.`);
  notes.push(
    "אם השנה עוד לא הסתיימה, הוסיפו את הימים שאתם מתכננים להיות בהם בישראל.",
    "ביולי 2025 פורסם תזכיר חוק שמציע לשנות את ספירת הימים. לפי פרסום מנובמבר 2026 השינוי עוד לא עבר בכנסת. לפני החלטה בדקו אם החוק השתנה.",
    "החישוב כללי ואינו ייעוץ משפטי או ייעוץ מס. אמנת מס עם מדינה אחרת יכולה לשנות את התוצאה.",
  );
  return { outputs, steps, notes };
}
