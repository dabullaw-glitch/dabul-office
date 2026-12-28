// מחשבון חשבון מוגבל - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// נתונים: חוק שיקים ללא כיסוי, תשמ"א-1981, סעיפים 2, 3, 3ב ו-10, ומדריך בנק ישראל (נבדק 28.12.2026). ראו restricted-bank-account.json.

export const CONFIG = {
  limit: 10, warn: 5, gap: 15, startAfter: 15, appeal: 20, appealSup: 10, years: 1, severeYears: 2, lookback: 3,
  // תקופות שבהן כל השיקים שסורבו נגרעים מהספירה לפי תקנות
  excluded: [
    { from: Date.UTC(2023, 9, 7), to: Date.UTC(2023, 9, 31), label: "7.10.2023 עד 31.10.2023" },
    { from: Date.UTC(2025, 5, 13), to: Date.UTC(2025, 5, 30), label: "13.6.2025 עד 30.6.2025" },
  ],
  partial: { from: Date.UTC(2023, 10, 1), to: Date.UTC(2024, 0, 21) },
};

const DAY = 86400000;
const MAX_LINES = 300;
const MAX_PER_LINE = 100;
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const he = (t) => { const d = new Date(t); return `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`; };
const addYears = (t, n) => { const d = new Date(t); return Date.UTC(d.getUTCFullYear() + n, d.getUTCMonth(), d.getUTCDate()); };

function make(y, m, d) {
  const t = Date.UTC(+y, +m - 1, +d);
  const x = new Date(t);
  return +y >= 1990 && +y <= 2100 && x.getUTCMonth() === +m - 1 && x.getUTCDate() === +d ? t : null;
}

export function parseDate(s) {
  const v = String(s ?? "").trim();
  let m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return make(m[1], m[2], m[3]);
  m = v.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  return m ? make(m[3], m[2], m[1]) : null;
}

// כל שורה: תאריך, ואם סורבו כמה שיקים באותו יום גם מספר. למשל: 5.3.2026 x 2
export function parseChecks(text, today) {
  const checks = [];
  const errors = [];
  const lines = String(text ?? "").split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean);
  if (lines.length > MAX_LINES) return { checks, errors: [`אפשר להזין עד ${MAX_LINES} שורות.`] };
  lines.forEach((line, i) => {
    const m = line.match(/^(\S+?)(?:\s*[xX*×]\s*|\s+)?(\d+)?(?:\s*שיקים)?$/);
    const whole = parseDate(line);
    const t = whole ?? (m ? parseDate(m[1]) : null);
    const n = whole !== null || !m || !m[2] ? 1 : Number(m[2]);
    if (t === null) errors.push(`שורה ${i + 1}: צריך תאריך תקין, למשל 5.3.2026, או 5.3.2026 x 2 אם סורבו שני שיקים באותו יום.`);
    else if (n < 1 || n > MAX_PER_LINE) errors.push(`שורה ${i + 1}: מספר השיקים צריך להיות בין 1 ל-${MAX_PER_LINE}.`);
    else if (t > today) errors.push(`שורה ${i + 1}: התאריך עוד לא הגיע.`);
    else for (let k = 0; k < n; k++) checks.push(t);
  });
  checks.sort((a, b) => a - b);
  return { checks, errors: errors.slice(0, 3) };
}

// השיקים שסורבו ב-12 החודשים שמסתיימים ביום end (כולל)
const windowOf = (checks, end) => checks.filter((c) => c <= end && addYears(c, 1) > end);

export function compute(inputs = {}) {
  const C = CONFIG;
  const errors = [];
  const now = new Date();
  const today = parseDate(inputs.today) ?? Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

  const p = parseChecks(inputs.dates, today);
  errors.push(...p.errors);
  if (!p.checks.length && !p.errors.length) errors.push("יש להזין את התאריכים שבהם סורבו השיקים, שורה לכל תאריך.");
  const readDate = (id, label, allowFuture) => {
    if (!has(inputs[id])) return null;
    const t = parseDate(inputs[id]);
    if (t === null) errors.push(`${label}: התאריך לא תקין.`);
    else if (!allowFuture && t > today) errors.push(`${label}: התאריך עוד לא הגיע.`);
    return t;
  };
  const notice = readDate("notice_date", "תאריך משלוח הודעת ההגבלה מהבנק");
  const sup = readDate("sup_date", "תאריך ההודעה מהמפקח על הבנקים");
  const priorEnd = readDate("prior_end", "תאריך הסיום של ההגבלה הקודמת", true);
  if (errors.length) return { outputs: {}, steps: [], errors };
  const other = inputs.other_restricted === true || inputs.other_restricted === "true";

  const notes = [];
  const steps = [];
  const out = {};
  const inEx = (t) => C.excluded.find((e) => t >= e.from && t <= e.to);
  const removed = p.checks.filter(inEx);
  const checks = p.checks.filter((t) => !inEx(t));

  steps.push(`הוזנו ${p.checks.length} שיקים שסורבו.`);
  if (removed.length) {
    out.excluded = removed.length;
    const labels = C.excluded.filter((e) => removed.some((t) => t >= e.from && t <= e.to)).map((e) => e.label).join(", ");
    steps.push(`${removed.length} שיקים לא נספרו, כי סורבו בתקופה שנקבעה בתקנות מיוחדות (${labels}). נשארו ${checks.length}.`);
  }

  // המועד הראשון שבו מתקיימים שני התנאים
  let hit = null;
  let short = null;
  for (const end of new Set(checks)) {
    const w = windowOf(checks, end);
    if (w.length < C.limit) continue;
    const gap = Math.round((end - w[0]) / DAY);
    if (gap >= C.gap) { hit = { end, first: w[0], n: w.length, gap }; break; }
    short = { end, first: w[0], n: w.length, gap };
  }

  const current = windowOf(checks, today);
  out.current = current.length;
  const from = addYears(today, -1) + DAY;
  steps.push(`ב-12 החודשים האחרונים, מ-${he(from)} עד ${he(today)}, נספרו ${current.length} שיקים.`);

  let severe = false;
  if (hit) {
    // כמה שיקים לגרוע כדי שלא יהיו 10 שיקים באף תקופה של 12 חודשים
    const kept = [];
    let drop = 0;
    for (const c of checks) { if (windowOf(kept, c).length < C.limit - 1) kept.push(c); else drop++; }
    out.result = "לפי התאריכים, התנאים להגבלת החשבון התקיימו";
    out.hit_date = iso(hit.end);
    out.window = hit.n;
    out.gap = hit.gap;
    out.drop = drop;
    steps.push(
      `ב-${he(hit.end)} היו ${hit.n} שיקים שסורבו בתוך 12 חודשים. הסף הוא ${C.limit}.`,
      `בין הסירוב הראשון בתקופה (${he(hit.first)}) לבין הסירוב ב-${he(hit.end)} עברו ${hit.gap} ימים. נדרשים לפחות ${C.gap}.`,
      `כדי לרדת מתחת ל-${C.limit} בכל תקופה של 12 חודשים צריך לגרוע ${drop} מהשיקים שברשימה.`,
    );
    const ref = notice !== null ? notice + C.startAfter * DAY : hit.end;
    if (other) severe = true;
    if (priorEnd !== null && ref <= addYears(priorEnd, C.lookback)) severe = true;
    if (priorEnd !== null) steps.push(`ההגבלה הקודמת הסתיימה או תסתיים ב-${he(priorEnd)}. הגבלה חוזרת עד ${he(addYears(priorEnd, C.lookback))} יכולה להיחשב הגבלה חמורה.`);
    if (severe) {
      out.level = "ייתכן שמדובר בלקוח מוגבל חמור: שנתיים, בכל חשבונות השיקים";
      notes.push("בהגבלה חמורה אסור למשוך שיקים מכל חשבון. ההגבלה הזאת מגיעה בהודעה של המפקח על הבנקים, והתאריכים שלה כתובים בהודעה שלו.");
    } else out.level = "הגבלה רגילה: שנה אחת, בחשבון הזה";
    if (notice === null) notes.push("אם קיבלתם הודעת הגבלה מהבנק, הוסיפו את תאריך המשלוח שלה. הכלי יחשב את המועד לערעור.");
    else if (notice < hit.end) notes.push("תאריך ההודעה מוקדם מהיום שבו, לפי הרשימה, התקיימו התנאים. בדקו שהרשימה מלאה ושהתאריכים נכונים. אם הם נכונים, זו שאלה לבדוק מול הבנק ועם עורך דין.");
    if (addYears(hit.end, 1) + C.startAfter * DAY < today && notice === null) notes.push("התנאים התקיימו לפני יותר משנה. אם הוטלה הגבלה רגילה, ייתכן שהיא כבר הסתיימה.");
    if (hit.gap === C.gap) notes.push("מספר הימים בין הסירוב הראשון לאחרון הוא בדיוק על הסף. ספרנו את ההפרש בין שני התאריכים. בדקו את התאריכים המדויקים מול הבנק.");
  } else {
    if (current.length >= C.limit) {
      out.result = "יש 10 שיקים או יותר, אבל עוד לא עברו 15 ימים בין הסירוב הראשון לאחרון";
      const risk = Math.max(short.first + C.gap * DAY, today);
      out.risk_date = iso(risk);
      steps.push(`בין הסירוב הראשון (${he(short.first)}) לאחרון (${he(short.end)}) עברו ${short.gap} ימים בלבד. נדרשים לפחות ${C.gap}.`);
      notes.push(`אם יסורב שיק נוסף מ-${he(risk)} ואילך, בזמן שיש עדיין 10 שיקים או יותר ב-12 חודשים, התנאים להגבלה יתקיימו.`);
      if (short.gap === C.gap - 1) notes.push("ההפרש קרוב מאוד לסף. בדקו את התאריכים המדויקים מול הבנק.");
    } else {
      out.result = "לפי התאריכים, התנאים להגבלת החשבון לא התקיימו";
      out.left = C.limit - current.length;
      steps.push(`נשארו ${out.left} שיקים עד הסף של ${C.limit}.`);
    }
    if (current.length) {
      out.next_out = iso(addYears(current[0], 1));
      steps.push(`השיק הישן בספירה הנוכחית סורב ב-${he(current[0])}, ולכן הוא יוצא מהספירה ב-${he(addYears(current[0], 1))}.`);
    }
    if (checks.some((e) => checks.filter((c) => c <= e && addYears(c, 1) >= e).length >= C.limit && windowOf(checks, e).length < C.limit)) notes.push("יש ברשימה שיקים שסורבו בהפרש של שנה בדיוק. ספרנו אותם כשתי תקופות נפרדות. זה מקרה גבולי, ולכן כדאי לבדוק את הספירה מול הבנק.");
    if (current.length >= C.warn && current.length < C.limit) notes.push("מ-5 שיקים שסורבו הבנק אמור לשלוח מכתב התראה. ההגבלה יכולה לחול גם אם המכתב לא הגיע אליכם, אם הבנק שלח אותו.");
    if (notice !== null) notes.push("הזנתם הודעת הגבלה, אבל לפי הרשימה התנאים לא התקיימו. ייתכן שחסרים תאריכים, ששיק נספר בטעות, או שההגבלה הוטלה מסיבה אחרת, למשל בהוצאה לפועל. בקשו מהבנק את רשימת השיקים, ושימו לב למועד הערעור.");
  }

  if (notice !== null) {
    const start = notice + C.startAfter * DAY;
    let dl = notice + C.appeal * DAY;
    if (sup !== null) dl = Math.max(dl, sup + C.appealSup * DAY);
    out.start = iso(start);
    out.end = iso(addYears(start, C.years));
    out.appeal = iso(dl);
    steps.push(
      `ההגבלה מתחילה לפחות ${C.startAfter} ימים אחרי משלוח ההודעה: ${he(notice)} ועוד ${C.startAfter} ימים = ${he(start)}. התאריך הקובע הוא זה שכתוב בהודעה.`,
      sup !== null
        ? `מועד לערעור על הגבלה חמורה: המאוחר מבין ${C.appeal} ימים מהודעת הבנק (${he(notice + C.appeal * DAY)}) ו-${C.appealSup} ימים מהודעת המפקח (${he(sup + C.appealSup * DAY)}).`
        : `מועד לערעור: ${he(notice)} ועוד ${C.appeal} ימים = ${he(dl)}.`,
    );
    notes.push(today > dl
      ? "לפי החישוב, המועד לערעור עבר. פנו לעורך דין כדי לבדוק אם אפשר עדיין לפעול."
      : `המועד לערעור קצר: נשארו ${Math.round((dl - today) / DAY)} ימים. ספרנו מיום המשלוח, כדי להיות בצד הבטוח. אל תחכו ליום האחרון.`);
    if (sup !== null) notes.push(`בהגבלה חמורה ההגבלה נמשכת שנתיים, מהתאריך שכתוב בהודעת המפקח. תאריך הסיום שמוצג כאן הוא של ההגבלה הרגילה.`);
  } else if (sup !== null) notes.push("כדי לחשב את המועד לערעור צריך גם את תאריך הודעת ההגבלה מהבנק.");

  if (checks.some((t) => t >= C.partial.from && t <= C.partial.to)) notes.push("יש ברשימה שיקים שסורבו בין 1.11.2023 ל-21.1.2024. חלק מהלקוחות, למשל משרתי מילואים ותושבי יישובים מסוימים, זכאים שהשיקים האלה לא ייספרו. הכלי ספר אותם.");
  notes.push(
    "שיק שהוצג וסורב כמה פעמים נספר פעם אחת. הזינו לכל שיק את התאריך הראשון שבו סורב.",
    "הכלי לא בודק למה השיק סורב. שיק שחזר מסיבה אחרת, ולא בגלל שאין כיסוי מספיק, בדרך כלל לא נספר.",
    "החישוב כללי ואינו ייעוץ משפטי. מה שקובע הוא הרישום בבנק וההודעה שנשלחה אליכם.",
  );
  return { outputs: out, steps, notes };
}
