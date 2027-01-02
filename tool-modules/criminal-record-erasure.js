// מחשבון התיישנות ומחיקה של רישום פלילי - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 24.12.2026, ראו criminal-record-erasure.json):
// חוק המידע הפלילי ותקנת השבים, התשע"ט-2019 (בתוקף מ-12.7.2022):
//   ס' 17 - החלטות בלי הרשעה, צו מבחן לקטין והרשעת קטין על עבירה לפני גיל 16 בלי מאסר בפועל: מתיישנות ביום ההחלטה.
//   ס' 18 - המניין מיום פסק הדין גם אם הוגש ערעור; לא מתיישן לפני שהעונש כולו נשא; הרשעה חדשה בתוך התקופה מאריכה את כולם.
//   ס' 19 - בגירים: 4 (או 5) שנים, 7 שנים, מאסר + 7, מאסר + 10. מאסר כולל מאסר על תנאי שהופעל.
//   ס' 20 - קטינים: 3 שנים, מאסר עד 3 שנים + 5, מאסר מעל 3 שנים + 7.
//   ס' 21 עד 23 - מחיקה, מתום ההתיישנות. ס' 24 - עבירות בלי התיישנות ומחיקה.

export const CONFIG = {
  adult: {
    first: { lim: 4, era: 4 },
    firstListed: { lim: 5, era: 5 },
    other: { lim: 7, era: 7 },
    prisonShort: { lim: 7, era: 7 },
    prisonLong: { lim: 10, era: 10 },
    prisonLimitMonths: 60,
    noConviction: { lim: 0, era: 5 },
  },
  minor: {
    after16: { lim: 3, era: 5 },
    before16Felony: { lim: 0, era: 5 },
    before16Misd: { lim: 0, era: 3 },
    prisonShort: { lim: 5, era: 7 },
    prisonLong: { lim: 7, era: 7 },
    prisonLimitMonths: 36,
    noConviction: { lim: 0, era: 5 },
  },
  commencement: Date.UTC(2022, 6, 12),
};

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
function parseDate(s) {
  const m = String(s ?? "").trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  const d = new Date(t);
  return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] ? t : null;
}
export function addMonths(t, n) {
  const d = new Date(t);
  const total = d.getUTCFullYear() * 12 + d.getUTCMonth() + n;
  const y = Math.floor(total / 12);
  const m = total % 12;
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return Date.UTC(y, m, Math.min(d.getUTCDate(), last));
}
const heDate = (t) => { const d = new Date(t); return `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`; };
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const yearsText = (n) => `${n} שנים`;
function termText(months) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const a = [];
  if (y) a.push(y === 1 ? "שנה" : y === 2 ? "שנתיים" : `${y} שנים`);
  if (m) a.push(m === 1 ? "חודש" : m === 2 ? "חודשיים" : `${m} חודשים`);
  return a.join(" ו-").replace(/ו-(?=[א-ת])/g, "ו");
}
function whole(v) {
  if (!has(v)) return 0;
  const n = Number(String(v).replace(/,/g, ""));
  return Number.isInteger(n) && n >= 0 ? n : NaN;
}

export function compute(inputs = {}) {
  const errors = [];
  const { age, result, prison, offense, other, severity, later, grave } = inputs;
  const minor = age === "minor16" || age === "minor";

  if (!has(age)) errors.push("בחרו בן כמה היית כשנעברה העבירה.");
  if (age === "under12") return { outputs: { status: "עבירה שנעברה לפני גיל 12 לא אמורה להופיע במרשם הפלילי או במרשם המשטרתי.", next: ["אם מופיע רישום כזה, אפשר לפנות למשטרה ולבקש לתקן אותו."] }, steps: ["סעיף 34 לחוק אוסר לכלול במרשם מידע על עבירה שעבר מי שטרם מלאו לו 12."], notes: ["המידע כללי ואינו ייעוץ משפטי."] };

  const start = parseDate(inputs.judgment_date);
  if (!has(inputs.judgment_date)) errors.push("הזינו את תאריך פסק הדין.");
  else if (start === null) errors.push("תאריך פסק הדין אינו תקין.");
  if (!has(result)) errors.push("בחרו איך הסתיים התיק.");

  const n = new Date();
  const today = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
  let check = today;
  if (has(inputs.check_date)) {
    check = parseDate(inputs.check_date);
    if (check === null) errors.push("תאריך הבדיקה אינו תקין.");
  }
  if (start !== null && check !== null && start > check) errors.push("תאריך פסק הדין מאוחר מתאריך הבדיקה.");

  const convicted = result === "convicted";
  let months = 0;
  if (convicted) {
    if (!has(prison)) errors.push("בחרו אם הוטל מאסר.");
    if (prison === "yes") {
      const y = whole(inputs.prison_years);
      const m = whole(inputs.prison_months);
      if (Number.isNaN(y) || Number.isNaN(m) || y > 60 || m > 720) errors.push("תקופת המאסר צריכה להיות במספרים שלמים של שנים וחודשים.");
      else if (y * 12 + m === 0) errors.push("הזינו את תקופת המאסר בשנים או בחודשים.");
      else months = y * 12 + m;
    } else if (has(prison)) {
      if (age === "adult" && !has(other)) errors.push("בחרו אם יש רישום פלילי נוסף.");
      if (age === "adult" && other === "no" && !has(offense)) errors.push("בחרו את סוג העבירה.");
      if (age === "minor" && !has(severity)) errors.push("בחרו אם העבירה היא עוון או פשע.");
    }
  }
  let sentenceEnd = null;
  if (convicted && has(inputs.sentence_end)) {
    sentenceEnd = parseDate(inputs.sentence_end);
    if (sentenceEnd === null) errors.push("תאריך סיום העונש אינו תקין.");
    else if (start !== null && sentenceEnd < start) errors.push("תאריך סיום העונש מוקדם מתאריך פסק הדין.");
  }
  if (errors.length) return { outputs: {}, steps: [], errors: errors.slice(0, 4) };

  const base = ["החישוב כללי, לפי הנתונים שהזנתם, ואינו ייעוץ משפטי. את הרישום עצמו אפשר לראות בעיון במידע הפלילי במשטרה."];
  if (grave === "yes") {
    return {
      outputs: {
        status: "לעבירות האלה אין התיישנות ואין מחיקה לפי החוק.",
        next: ["אפשר להגיש בקשת חנינה לנשיא המדינה, שיש לו סמכות להתערב גם במקרים כאלה. בקשות כאלה מתקבלות רק במקרים נדירים.", "רישומים מאוחרים יותר של אותו אדם מושפעים גם הם, ולכן כדאי לבדוק את התיק עם עורך דין פלילי."],
      },
      steps: ["סעיף 24 לחוק קובע רשימה של עבירות חמורות שתקופות ההתיישנות והמחיקה לא חלות עליהן, חלקן רק מעונש מאסר מסוים."],
      notes: base,
    };
  }

  // בחירת הכלל
  const C = minor ? CONFIG.minor : CONFIG.adult;
  let rule;
  let ruleText;
  if (!convicted) {
    rule = C.noConviction;
    ruleText = minor ? "קטין, תיק שהסתיים בלי הרשעה" : "בגיר, תיק שהסתיים בלי הרשעה אבל עם צו או התחייבות";
  } else if (months) {
    const long = months > C.prisonLimitMonths;
    rule = long ? C.prisonLong : C.prisonShort;
    ruleText = `${minor ? "קטין" : "בגיר"}, מאסר ${long ? "של יותר מ" : "של עד "}${long ? "-" : ""}${C.prisonLimitMonths / 12} שנים`;
  } else if (!minor) {
    if (other === "yes") { rule = C.other; ruleText = "בגיר, בלי מאסר, עם רישום פלילי נוסף"; }
    else if (offense === "listed") { rule = C.firstListed; ruleText = "בגיר, בלי מאסר, בלי רישום נוסף, עבירת מין, אלימות או סמים"; }
    else { rule = C.first; ruleText = "בגיר, בלי מאסר ובלי רישום נוסף"; }
  } else if (age === "minor16") { rule = C.after16; ruleText = "קטין, עבירה אחרי גיל 16, בלי מאסר"; }
  else if (severity === "felony") { rule = C.before16Felony; ruleText = "קטין, פשע לפני גיל 16, בלי מאסר"; }
  else { rule = C.before16Misd; ruleText = "קטין, עוון לפני גיל 16, בלי מאסר"; }

  const steps = [`המצב שנבדק: ${ruleText}.`, `המניין מתחיל ביום פסק הדין או ההחלטה, ${heDate(start)}, גם אם הוגש ערעור.`];
  let lim = addMonths(start, months + rule.lim * 12);
  if (rule.lim === 0) steps.push("במצב הזה הרישום מתיישן כבר ביום ההחלטה, ותקופת המחיקה מתחילה מיד.");
  else steps.push(`תקופת ההתיישנות: ${months ? `תקופת המאסר (${termText(months)}) ועוד ` : ""}${yearsText(rule.lim)}, עד ${heDate(lim)}.`);
  const delayed = sentenceEnd !== null && rule.lim > 0 && sentenceEnd > lim;
  if (delayed) {
    lim = sentenceEnd;
    steps.push(`רישום לא מתיישן לפני שהעונש כולו הסתיים, ולכן ההתיישנות נדחתה ל-${heDate(lim)}.`);
  }
  const era = addMonths(lim, rule.era * 12);
  steps.push(`תקופת המחיקה: ${yearsText(rule.era)} מתום ההתיישנות, עד ${heDate(era)}.`);

  let status;
  if (check >= era) status = "לפי הנתונים, הרישום הזה נחשב מחוק.";
  else if (check >= lim) status = "לפי הנתונים, הרישום הזה התיישן, ועדיין לא נמחק.";
  else status = "לפי הנתונים, הרישום הזה עוד לא התיישן.";
  if (later === "yes") status = "התאריכים כאן הם המוקדמים האפשריים, כי הייתה הרשעה או החלטה מאוחרת יותר. צריך לחשב גם אותה.";

  const notes = [];
  if (later === "yes") notes.push("הרשעה או החלטה חדשה בתוך תקופת ההתיישנות או המחיקה דוחה את כל הרישומים, עד המועד המאוחר מביניהם. חשבו כל רישום בנפרד וקחו את התאריך המאוחר.");
  else if (convicted && !minor && !months && other === "yes") notes.push("יש לכם רישום נוסף: חשבו גם אותו. אם אחד מהם ניתן בתוך התקופה של האחר, הקובע הוא התאריך המאוחר.");
  if (start < CONFIG.commencement) notes.push("פסק הדין ניתן לפני 12.7.2022, היום שבו החוק הנוכחי נכנס לתוקף. החישוב הוא לפי החוק הנוכחי. בחוק הקודם היו תקופות אחרות, ולכן כדאי לבדוק את הרישום עצמו במשטרה.");
  if (months && !has(grave)) notes.push("יש עבירות חמורות, למשל רצח, ועבירות ביטחון, טרור ומין מסוימות עם מאסר של 5 שנים ומעלה, שאין להן התיישנות או מחיקה. החישוב מניח שזה לא המצב.");
  if (convicted && prison === "suspended") notes.push("אם המאסר על תנאי הופעל בהמשך, הוא נחשב מאסר והתקופה ארוכה יותר. במקרה כזה בחרו באפשרות של מאסר.");
  if (convicted && !has(inputs.sentence_end) && rule.lim > 0) notes.push("אם יש עונש שעדיין לא הסתיים, הרישום לא יתיישן לפני סיומו. אפשר להזין את תאריך הסיום.");
  notes.push("גם אחרי המחיקה המידע לא נעלם: רשימה קצרה של גופים שהחוק מונה עדיין יכולה לקבל אותו.");
  notes.push("עבירות תעבורה, תיקים סגורים במשטרה ודין משמעתי בצבא לא מחושבים כאן.");
  notes.push(...base);

  const next = [];
  if (check < lim) next.push("כמעט תמיד אסור למעסיק לדרוש מכם מידע פלילי, גם לא בשאלון או בתצהיר, אלא אם חוק מתיר לו במפורש.");
  else next.push("אתם רשאים לא לגלות רישום שהתיישן או נמחק למי שהחוק לא מתיר לו לקבל את המידע (סעיף 37 לחוק).");
  if (check < era) next.push("אפשר לבקש מנשיא המדינה לקצר את התקופה, בבקשת חנינה בלי אגרה, אחרי שכל ההליכים הסתיימו. בקשות מתקבלות רק במקרים נדירים.");
  next.push("כדאי לעיין במידע הפלילי שלכם במשטרה ולוודא שהוא נכון, לפני שמסתמכים על התאריכים.");

  return {
    outputs: {
      status,
      limitation_end: iso(lim),
      erasure_end: iso(era),
      rule: ruleText,
      next,
      table: {
        head: ["שלב", "מתי", "מי יכול לקבל את המידע"],
        rows: [
          ["עד ההתיישנות", rule.lim === 0 ? "אין, מתיישן מיד" : `עד ${heDate(lim)}`, "הגופים שהחוק מתיר להם, לפי מטרה"],
          ["תקופת המחיקה", `${heDate(lim)} עד ${heDate(era)}`, "רשימה מצומצמת יותר של גופים"],
          ["אחרי המחיקה", `מ-${heDate(era)}`, "רק הגופים הבודדים שהחוק מונה"],
        ],
      },
    },
    steps,
    notes,
  };
}

export default compute;
