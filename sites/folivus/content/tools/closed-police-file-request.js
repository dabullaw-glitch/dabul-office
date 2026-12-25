// מחולל בקשה בעניין תיק שנסגר במשטרה: שינוי עילת הסגירה לחוסר אשמה, או ביטול הרישום המשטרתי - מפת הדין. מודול טהור, ללא רשת.
// מקורות (נבדקו 25.12.2026, ראו closed-police-file-request.json): הנחיית פרקליט המדינה 1.3 (סעיף 62(ב)(4) לחוק סדר הדין הפלילי),
// נוהל אח"מ 155.50.003, חוק המידע הפלילי ותקנת השבים סעיפים 27 ו-33, ודפי כל זכות.

export const CONFIG = {
  // מתי אפשר לבקש ביטול רישום, בשנים מיום האירוע (כל זכות)
  request: { adult: { felony: 7, misdemeanor: 5 }, minor: { felony: 5, misdemeanor: 3 } },
  // ביטול בלי בקשה בעבירה שאינה פשע, בשנים מיום האירוע (סעיף 33(ג))
  automatic: { adult: 7, minor: 5 },
};

const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const val = (v) => (has(v) ? esc(String(v).trim()) : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const lines = (t) => String(t ?? "").split(/\n+/).map((x) => x.trim()).filter(Boolean);
const iso = (d) => (d ? d.toISOString().slice(0, 10) : null);
const he = (d) => (d ? iso(d).split("-").reverse().join(".") : "__________");
function parse(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const d = new Date(s + "T00:00:00Z");
  return Number.isNaN(d.getTime()) || iso(d) !== s ? null : d;
}
function addYears(d, n) {
  const y = d.getUTCFullYear() + n;
  const r = new Date(Date.UTC(y, d.getUTCMonth(), d.getUTCDate()));
  return r.getUTCMonth() === d.getUTCMonth() ? r : new Date(Date.UTC(y, 2, 1)); // 29 בפברואר
}
function now() {
  const d = new Date();
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
}

const CLOSED_BY = {
  station: "לכבוד<br>הקצין המוסמך שסגר את התיק",
  police_prosecution: "לכבוד<br>ראש יחידת התביעות, משטרת ישראל",
  state: "לכבוד<br>פרקליט/ת המחוז",
};
const REASONS = {
  evidence: "חוסר ראיות",
  public: "חוסר עניין לציבור (נסיבות העניין אינן מצדיקות העמדה לדין)",
  arrangement: "סגירה בהסדר",
  innocence: "חוסר אשמה",
};
const OFFENSES = ["felony", "misdemeanor"];

// for: לאיזו בקשה הנימוק מתאים
const GROUNDS = [
  { id: "c_not_me", for: "change", label: "לא אני ביצעתי את המעשה", text: "לא ביצעתי את המעשה שיוחס לי." },
  { id: "c_only_word", for: "change", label: "אין ראיה מלבד התלונה", text: "למיטב ידיעתי, מלבד התלונה, שאותה הכחשתי, אין בתיק ראיה שמבססת את החשד." },
  { id: "c_no_offense", for: "change", label: "המעשה אינו עבירה", text: "המעשה שיוחס לי, גם כפי שתואר בתלונה, אינו עבירה פלילית." },
  { id: "c_support", for: "change", label: "יש ראיות שתומכות בגרסה", text: "יש ראיות שתומכות בגרסה שלי, כמפורט להלן." },
  { id: "d_no_other", for: "cancel", label: "אין רישומים אחרים", text: "אין לי, למיטב ידיעתי, תיקים פתוחים, רישום פלילי או רישומי משטרה אחרים." },
  { id: "d_minor_event", for: "cancel", label: "האירוע לא היה חמור", text: "האירוע לא היה חמור, ולא נגרמה בו פגיעה של ממש באדם או ברכוש." },
  { id: "d_personal", for: "cancel", label: "לימודים, עבודה, שירות או התנדבות", text: "מאז האירוע אני מנהל/ת אורח חיים תקין, כפי שעולה מהמסמכים על לימודים, עבודה, שירות או התנדבות." },
  { id: "d_harm", for: "cancel", label: "הרישום פוגע בי", text: "הרישום פוגע בי, כמפורט להלן." },
];

export function generate(inputs = {}) {
  const warnings = [];
  const kind = ["change", "cancel"].includes(inputs.request_type) ? inputs.request_type : null;
  const reason = Object.hasOwn(REASONS, String(inputs.close_reason)) ? inputs.close_reason : null;
  const by = Object.hasOwn(CLOSED_BY, String(inputs.closed_by)) ? inputs.closed_by : null;
  const today = parse(inputs.letter_date) || now();
  const event = parse(inputs.event_date);
  const closed = parse(inputs.closed_date);
  const minor = yes(inputs.was_minor);
  const who = minor ? "minor" : "adult";
  const cancel = kind === "cancel";

  if (!kind) warnings.push("בחרו מה לבקש: שינוי עילת הסגירה או ביטול הרישום. עד אז המסמך חלקי.");
  if (!has(inputs.file_number)) warnings.push("חסר מספר התיק (פל\"א). הוא כתוב בהודעה על סגירת התיק, ואפשר לברר אותו בתחנת משטרה.");
  if (!has(inputs.full_name) || !has(inputs.id_number)) warnings.push("חסרים שם מלא או ת\"ז של מי שהתיק נפתח נגדו.");
  if (event && event > today) warnings.push("תאריך האירוע מאוחר מתאריך הבקשה. בדקו את התאריכים.");
  if (closed && closed > today) warnings.push("תאריך סגירת התיק מאוחר מתאריך הבקשה. בדקו את התאריכים.");
  if (event && closed && closed < event) warnings.push("תאריך סגירת התיק מוקדם מתאריך האירוע. בדקו את התאריכים.");

  if (reason === "innocence") warnings.push("לפי מה שבחרתם, התיק כבר נסגר מחוסר אשמה. תיק כזה לא נכלל במרשם המשטרתי, ולכן בדרך כלל אין צורך בבקשה. אם הוא עדיין מופיע, בקשו מהמשטרה לתקן את הרישום.");
  if (reason === "arrangement") warnings.push("תיק שנסגר בהסדר הוא מקרה מיוחד, כי ההסדר עצמו כולל תנאים והסכמות. קראו את ההסדר והתייעצו עם עורך דין לפני שמגישים.");
  if (!reason) warnings.push("עילת הסגירה לא צוינה. אם היא לא כתובה בהודעה שקיבלתם, אפשר לברר אותה בכל תחנת משטרה. כדאי לעשות זאת לפני ההגשה.");

  // מועדים: רק בבקשה לביטול הרישום
  let eligible = null;
  let timing = "";
  if (cancel) {
    const Y = CONFIG.request[who];
    const offense = OFFENSES.includes(inputs.offense_type) ? inputs.offense_type : null;
    if (!event) warnings.push("חסר תאריך האירוע. ממנו נספרות השנים לביטול הרישום.");
    else {
      if (offense) {
        eligible = addYears(event, Y[offense]);
        const passed = eligible <= today;
        warnings.push(passed
          ? `לפי התאריכים, אפשר לבקש ביטול מאז ${he(eligible)} (${Y[offense]} שנים מיום האירוע).`
          : `לפי התאריכים, אפשר לבקש ביטול רק מ-${he(eligible)} (${Y[offense]} שנים מיום האירוע). בקשה מוקדמת עלולה להידחות. עד אז אפשר לשקול בקשה לשינוי עילת הסגירה.`);
        if (passed) timing = `חלפו יותר מ-${Y[offense]} שנים מיום האירוע.`;
        if (passed && eligible.getTime() === today.getTime()) timing = `חלפו ${Y[offense]} שנים מיום האירוע.`;
      } else {
        warnings.push(`לא ידוע אם העבירה היא עוון או פשע. בעוון אפשר לבקש מ-${he(addYears(event, Y.misdemeanor))}, ובפשע מ-${he(addYears(event, Y.felony))}. בדקו מה העונש המרבי על העבירה שנחשדתם בה: יותר מ-3 שנות מאסר הוא פשע.`);
      }
      if (offense !== "felony") {
        const auto = addYears(event, CONFIG.automatic[who]);
        warnings.push(`${offense ? "" : "אם העבירה אינה פשע: "}לפי החוק הרישום מתבטל בלי בקשה ${CONFIG.automatic[who]} שנים מיום האירוע, כאן ב-${he(auto)}. יש חריגים, למשל כשיש רישומים נוספים או בעבירות מסוימות כמו הטרדה מינית ושיבוש הליכי משפט.${auto <= today ? " המועד הזה עבר, ולכן כדאי לברר קודם אם הרישום עדיין קיים." : ""}`);
      }
    }
  }

  const chosen = GROUNDS.filter((g) => yes(inputs[g.id]));
  const fit = kind ? chosen.filter((g) => g.for === kind) : chosen;
  const off = chosen.filter((g) => !fit.includes(g));
  if (off.length) warnings.push(`הנימוקים האלה לא נכנסו למסמך, כי הם מתאימים לבקשה מהסוג השני: ${off.map((g) => g.label).join(", ")}.`);
  const facts = lines(inputs.facts);
  const docs = lines(inputs.attachments);
  if (!fit.length && !facts.length) warnings.push("הבקשה צריכה להיות מנומקת. סמנו לפחות נימוק אחד, או כתבו את הנימוקים בשדה הפירוט.");
  else if (!facts.length && kind === "change") warnings.push("פרטו למה אין אשמה: מה קרה, מי ראה, ואיזה מסמך או צילום תומך בזה. נימוק כללי בלבד הוא חלש.");
  if ((yes(inputs.c_support) && kind === "change") || (yes(inputs.d_harm) && cancel)) {
    if (!facts.length) warnings.push("סימנתם נימוק שמפנה לפירוט, אבל שדה הפירוט ריק.");
  }

  const name = val(inputs.full_name);
  const title = cancel ? "בקשה לביטול רישום משטרתי של תיק סגור" : kind === "change" ? "בקשה לשינוי עילת הסגירה לחוסר אשמה" : "בקשה בעניין תיק שנסגר";
  let to;
  if (cancel) to = "לכבוד<br>מדור מידע פלילי, המטה הארצי<br>משטרת ישראל";
  else {
    to = `${by ? CLOSED_BY[by] : "לכבוד<br>הגורם שסגר את התיק: __________"}${has(inputs.unit_name) || by ? `<br>${val(inputs.unit_name)}` : ""}`;
    if (kind && !by) warnings.push("בחרו מי סגר את התיק. הבקשה מוגשת לגורם שסגר אותו.");
    else if (kind && !has(inputs.unit_name)) warnings.push("חסר שם התחנה, היחידה או המחוז. הוא כתוב בהודעה על סגירת התיק.");
  }

  const closedText = `${closed ? `ביום ${he(closed)} ` : ""}התיק נסגר${reason ? ` בעילה: ${REASONS[reason]}` : ". עילת הסגירה: __________"}.`;
  const p = [
    `נגדי נפתח תיק חקירה מס' ${val(inputs.file_number)}${has(inputs.offense) ? `, בחשד ל${esc(String(inputs.offense).trim())}` : ""}${event ? `. האירוע היה ביום ${he(event)}` : ""}.`,
    closedText,
  ];
  if (kind === "change") {
    p.push("לפי סעיף 62(ב)(4) לחוק סדר הדין הפלילי [נוסח משולב], התשמ\"ב-1982, אני מבקש/ת לשנות את עילת הסגירה לחוסר אשמה.");
    p.push("לפי הנחיית פרקליט המדינה 1.3, כשהסיכוי שהחשוד ביצע את העבירה נמוך, העילה המתאימה היא העדר אשמה ולא חוסר ראיות. לדעתי זה המצב בתיק הזה.");
  } else if (cancel) {
    p.push("לפי סעיף 33 לחוק המידע הפלילי ותקנת השבים, התשע\"ט-2019, אני מבקש/ת לבטל את הרישום של התיק במרשם המשטרתי.");
    if (timing) p.push(timing);
    if (minor) p.push("ביום האירוע הייתי קטין/ה, מתחת לגיל 18.");
  }
  const relief = kind === "change"
    ? ["לבחון מחדש את חומר החקירה, יחד עם הנימוקים והמסמכים שבבקשה.", "לשנות את עילת הסגירה לחוסר אשמה, ולעדכן את רישומי המשטרה בהתאם.", "להשיב לי בכתב. אם הבקשה תידחה, אבקש לקבל את הנימוקים ולהעביר אותה לבדיקה של הגורם הממונה."]
    : cancel
      ? ["לבטל את הרישום של התיק במרשם המשטרתי.", "להשיב לי בכתב. אם הבקשה תידחה, אבקש לקבל את הנימוקים ולדעת מתי אפשר לפנות שוב."]
      : ["__________"];
  const ol = (items) => `<ol>${items.length ? items.map((x) => `<li>${x}</li>`).join("") : "<li>__________</li>"}</ol>`;

  const html = `<div dir="rtl" lang="he">
<p>תאריך: ${he(today)}</p>
<p>${to}</p>
<h1>הנדון: ${title}</h1>
<p>שם: ${name}, ת"ז ${val(inputs.id_number)}<br>כתובת: ${val(inputs.address)}<br>טלפון: ${val(inputs.phone)}${has(inputs.email) ? `<br>דוא"ל: ${esc(String(inputs.email).trim())}` : ""}</p>
${p.map((t, i) => `<p>${i + 1}. ${t}</p>`).join("\n")}
<h2>הנימוקים</h2>
${ol([...fit.map((g) => g.text), ...facts.map(esc)])}
<h2>מה מתבקש</h2>
${ol(relief)}
${docs.length ? `<h2>מסמכים מצורפים</h2>\n${ol(docs.map(esc))}` : ""}
<p>בכבוד רב,<br>${name}</p>
<p>חתימה: __________________</p>
<p><em>טיוטה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי ואינה מחליפה התייעצות עם עורך דין.</em></p>
</div>`;

  if (kind === "change") warnings.push("אם הבקשה נדחתה, אין זכות ערר לפי החוק. נוהל המשטרה מאפשר, לפנים משורת הדין, בדיקה נוספת של הגורם הממונה.");
  if (cancel) warnings.push("בדרך כלל מגישים את הבקשה באתר המשטרה, עם הזדהות ממשלתית, ואפשר להשתמש בנוסח הזה בשדה הפירוט או כמסמך מצורף. כדאי לצרף אישורים והמלצות מלימודים, מעבודה, משירות או מהתנדבות.");
  warnings.push("כתבו רק עובדות נכונות שאתם יודעים. מה שכתוב כאן מגיע למשטרה או לתביעה, ולכן כדאי שעורך דין פלילי יקרא את הבקשה לפני ההגשה.");
  warnings.push("שמרו עותק של הבקשה ואישור על ההגשה.");
  return { title, html, warnings, eligible: iso(eligible) };
}
