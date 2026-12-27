// מחולל ערר של מתלונן על סגירת תיק חקירה, בקשה להארכת מועד ובקשה לעיון בחומר החקירה - מפת הדין. מודול טהור, ללא רשת.
// מקורות (נבדקו 27.12.2026, ראו case-closure-appeal.json): הנחיית פרקליט המדינה 1.20 (27.1.2025), סעיפים 64 ו-65 לחוק סדר הדין הפלילי
// כפי שהם מובאים בהנחיה ובדף הארכת המועד ב-gov.il, הנחיית פרקליט המדינה 1.11, ודף כל זכות.

export const CONFIG = {
  appealDays: 60, // סעיף 65: מיום שנמסרה למתלונן ההודעה
  soonDays: 14, // התראה בלבד, לא מועד מהחוק
};

const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const val = (v) => (has(v) ? esc(String(v).trim()) : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const lines = (t) => String(t ?? "").split(/\n+/).map((x) => x.trim()).filter(Boolean);
const iso = (d) => (d ? d.toISOString().slice(0, 10) : null);
const he = (d) => (d ? iso(d).split("-").reverse().join(".") : "__________");
const DAY = 86400000;
const addDays = (d, n) => new Date(d.getTime() + n * DAY);
const days = (n) => (n === 1 ? "יום אחד" : `${n} ימים`);
function parse(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const d = new Date(s + "T00:00:00Z");
  return Number.isNaN(d.getTime()) || iso(d) !== s ? null : d;
}
function now() {
  const d = new Date();
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
}

const TITLES = {
  appeal: "ערר על סגירת תיק חקירה",
  extension: "בקשה להארכת המועד להגשת ערר",
  access: "בקשה לעיון בחומר חקירה לצורך הגשת ערר",
};
const REASONS = {
  evidence: "חוסר ראיות",
  innocence: "חוסר אשמה",
  public: "נסיבות העניין אינן מתאימות להעמדה לדין (חוסר עניין לציבור)",
  unknown_offender: "עבריין לא נודע",
  not_opened: "החלטה שלא לפתוח בחקירה",
  arrangement: "הסדר מותנה",
};
const ROLES = ["self", "parent", "lawyer", "other"];

// for: לאילו עילות סגירה הנימוק מתאים בעיקר. null = לכולן
const GROUNDS = [
  { id: "g_witness", fit: null, label: "עדים שלא נחקרו", text: "יש עדים שלמיטב ידיעתי לא נחקרו, כמפורט להלן. עדותם יכולה לשפוך אור על האירוע." },
  { id: "g_evidence", fit: null, label: "ראיות שלא נאספו", text: "יש ראיות שלמיטב ידיעתי לא נאספו או לא נבדקו, כמפורט להלן, למשל צילומים, הודעות, מסמכים או בדיקות." },
  { id: "g_new", fit: null, label: "ראיה חדשה", text: "יש בידי ראיה חדשה שלא הייתה בתיק כשהוחלט לסגור אותו, כמפורט להלן." },
  { id: "g_weight", fit: ["evidence", "innocence"], label: "הראיות בתיק מספיקות", text: "לדעתי, הראיות שכבר נאספו, כשבוחנים אותן יחד, תומכות בתלונה ומצדיקות העמדה לדין." },
  { id: "g_lead", fit: ["unknown_offender", "not_opened"], label: "יש כיוון לזיהוי החשוד", text: "יש מידע שיכול לסייע בזיהוי מי שביצע את המעשה, כמפורט להלן." },
  { id: "g_harm", fit: ["public", "not_opened"], label: "הפגיעה הייתה חמורה", text: "המעשה גרם לפגיעה של ממש, כמפורט להלן, ולכן יש עניין בהמשך ההליך." },
  { id: "g_repeat", fit: ["public", "not_opened"], label: "המעשים חוזרים", text: "לא מדובר באירוע יחיד. המעשים חזרו, כמפורט להלן." },
];

export function generate(inputs = {}) {
  const warnings = [];
  const doc = Object.hasOwn(TITLES, String(inputs.doc_type)) ? inputs.doc_type : null;
  const reason = Object.hasOwn(REASONS, String(inputs.close_reason)) ? inputs.close_reason : null;
  const by = ["police", "state", "other"].includes(inputs.closed_by) ? inputs.closed_by : null;
  const role = ROLES.includes(inputs.role) ? inputs.role : "self";
  const today = parse(inputs.letter_date) || now();
  const served = parse(inputs.notice_date);
  const event = parse(inputs.event_date);
  const deadline = served ? addDays(served, CONFIG.appealDays) : null;
  const left = deadline ? Math.round((deadline.getTime() - today.getTime()) / DAY) : null;
  const badServed = !!served && served > today;
  const late = left !== null && left < 0;

  // הסדר מותנה: אין זכות ערר (סעיף 67ו(ב) לחוק, לפי הנחיה 1.20)
  if (reason === "arrangement") {
    warnings.push("לפי סעיף 67ו(ב) לחוק סדר הדין הפלילי, אין זכות ערר על תיק שנסגר בהסדר מותנה. לכן הכלי לא הכין מסמך. עורך דין יכול לבדוק אם יש דרך אחרת, למשל פנייה לגוף שערך את ההסדר או עתירה.");
    warnings.push("אם אתם לא בטוחים שזו עילת הסגירה, בדקו בהודעה שקיבלתם ובחרו שוב.");
    return {
      title: "אין זכות ערר על הסדר מותנה",
      html: `<div dir="rtl" lang="he">
<h1>אין זכות ערר על הסדר מותנה</h1>
<p>לפי מה שבחרתם, התיק נסגר בהסדר מותנה. על סגירה כזו החוק לא נותן למתלונן זכות ערר, ולכן לא הוכנה טיוטה.</p>
<p><em>מידע כללי של מפת הדין. הוא אינו ייעוץ משפטי.</em></p>
</div>`,
      warnings,
      deadline: null,
    };
  }

  if (!doc) warnings.push("בחרו איזה מסמך להכין: ערר, בקשה להארכת מועד או בקשה לעיון בחומר. עד אז המסמך חלקי.");

  // המועד
  if (!served) warnings.push(`חסר התאריך שבו קיבלתם את ההודעה על הסגירה. ממנו נספרים ${CONFIG.appealDays} הימים להגשת ערר.`);
  else if (badServed) warnings.push("תאריך קבלת ההודעה מאוחר מתאריך המסמך. בדקו את התאריכים.");
  else if (late) warnings.push(`המועד להגשת ערר היה ${he(deadline)}, ${left === -1 ? "ועבר ממנו" : "ועברו ממנו"} ${days(-left)}. ערר באיחור לא נבדק לגופו בלי הארכת מועד, ולכן צריך לבקש ארכה ולהסביר את האיחור.`);
  else {
    warnings.push(`המועד האחרון להגשת הערר: ${he(deadline)} (${CONFIG.appealDays} ימים מיום קבלת ההודעה). ${left === 0 ? "זה היום." : `${left === 1 ? "נשאר" : "נשארו"} ${days(left)}.`}`);
    if (left <= CONFIG.soonDays) warnings.push("המועד קרוב. אם אין זמן להכין ערר מלא, בקשו הארכת מועד לפני שהוא חולף, ואל תניחו שהארכה תינתן.");
    if ([5, 6].includes(deadline.getUTCDay())) warnings.push("המועד האחרון חל בסוף השבוע. עדיף להגיש לפני כן ולא להסתמך על דחייה ליום העבודה הבא.");
  }
  if (event && event > today) warnings.push("תאריך האירוע מאוחר מתאריך המסמך. בדקו את התאריכים.");
  if (event && served && served < event) warnings.push("תאריך קבלת ההודעה מוקדם מתאריך האירוע. בדקו את התאריכים.");

  if (!has(inputs.file_number)) warnings.push("חסר מספר התיק. הוא כתוב בהודעה על סגירת התיק.");
  if (!has(inputs.full_name) || !has(inputs.id_number)) warnings.push("חסרים שם מלא או ת\"ז של המתלונן.");
  if (!reason && doc === "appeal") warnings.push("עילת הסגירה לא צוינה. היא אמורה להופיע בהודעה, והערר חזק יותר כשהוא עונה עליה.");
  if (role !== "self" && !has(inputs.filer_name)) warnings.push("המסמך מוגש בשם המתלונן, אבל חסר שם המגיש.");
  if (role === "other") warnings.push("זכות הערר נתונה למתלונן עצמו. אדם אחר יכול להגיש רק במקרים חריגים, למשל כשהמתלונן לא יכול לערור בעצמו בגלל מצבו הרפואי או הנפשי. הסבירו זאת בפירוט וצרפו מסמך.");
  if (role === "lawyer") warnings.push("אם עורך דין מגיש בשם המתלונן, מצרפים ייפוי כוח.");

  const filer = val(inputs.filer_name);
  const name = val(inputs.full_name);
  const roleLine = { parent: `מוגש על ידי ההורה: ${filer}`, lawyer: `באמצעות עו"ד ${filer}`, other: `מוגש על ידי: ${filer}` }[role];
  const signer = role === "self" ? name : filer;

  // הנמען: ערר ועיון - לגוף שסגר את התיק. ארכה - למחלקת עררים
  let to;
  if (doc === "extension") to = "לכבוד<br>מחלקת עררים<br>פרקליטות המדינה";
  else {
    const body = { police: "משטרת ישראל", state: "פרקליטות המדינה" }[by];
    to = `לכבוד<br>${body ? `${body}<br>` : ""}${has(inputs.unit_name) ? esc(String(inputs.unit_name).trim()) : by ? "__________" : "הגוף שסגר את התיק: __________"}`;
    if (doc && !by) warnings.push("בחרו מי סגר את התיק. את הערר ואת הבקשה לעיון מגישים לגוף שסגר אותו.");
    else if (doc && !has(inputs.unit_name)) warnings.push("חסר שם היחידה או המחוז. הוא כתוב בהודעה על סגירת התיק.");
  }

  const facts = lines(inputs.facts);
  const actions = lines(inputs.actions);
  const docs = lines(inputs.attachments);
  const lateReason = lines(inputs.late_reason);
  const accessPending = yes(inputs.access_pending);
  const chosen = GROUNDS.filter((g) => yes(inputs[g.id]));

  const intro = [
    `${role === "self" ? "אני המתלונן/ת" : `${name} הוא/היא המתלונן/ת`} בתיק מס' ${val(inputs.file_number)}${has(inputs.offense) ? `, שעניינו ${esc(String(inputs.offense).trim())}` : ""}${event ? `. האירוע היה ביום ${he(event)}` : ""}.`,
    `${served && !badServed ? `ביום ${he(served)}` : "ביום __________"} התקבלה הודעה ${reason === "not_opened" ? "על ההחלטה שלא לפתוח בחקירה" : `על סגירת התיק${reason ? ` בעילה: ${REASONS[reason]}` : ""}`}.`,
  ];
  const ol = (items) => `<ol>${items.length ? items.map((x) => `<li>${x}</li>`).join("") : "<li>__________</li>"}</ol>`;
  const sec = (h, items) => `<h2>${h}</h2>\n${ol(items)}`;
  const parts = [];

  const lateItems = [
    ...(accessPending ? ["ביקשתי לעיין בחומר החקירה כדי להכין את הערר, והחומר עדיין לא נמסר לי."] : []),
    ...lateReason.map(esc),
  ];

  if (doc === "appeal") {
    intro.push("זהו ערר על ההחלטה, לפי סעיפים 64 ו-65 לחוק סדר הדין הפלילי [נוסח משולב], התשמ\"ב-1982.");
    if (deadline && !late && !badServed) intro.push(`הערר מוגש במועד, בתוך ${CONFIG.appealDays} ימים מקבלת ההודעה.`);
    if (late) {
      parts.push(sec("בקשה להארכת המועד", [
        `המועד להגשת הערר היה ${he(deadline)}. אבקש להעביר את הבקשה למחלקת עררים בפרקליטות המדינה, ולהאריך את המועד עד ליום הגשת הערר הזה.`,
        ...(lateItems.length ? lateItems : ["סיבת האיחור: __________"]),
      ]));
      if (!lateItems.length) warnings.push("לא נכתבה סיבה לאיחור. בבקשת ארכה בודקים בין היתר את משך האיחור, את ההצדקה לו, את סיכויי הערר ואת חומרת העבירה.");
    }
    const g = [...chosen.map((x) => x.text), ...facts.map(esc)];
    parts.push(sec("נימוקי הערר", g));
    if (!g.length) warnings.push("ערר צריך להיות מנומק. סמנו לפחות נימוק אחד, או כתבו את הנימוקים בשדה הפירוט.");
    else if (!facts.length) warnings.push("הנימוקים שסימנתם כלליים. הוסיפו פירוט: שם של עד, איפה המצלמה, איזה מסמך, ומה הוא מוכיח.");
    if (actions.length) parts.push(sec("פעולות חקירה שמתבקשות", actions.map(esc)));
    if (!late && accessPending) parts.push(sec("חומר החקירה", ["ביקשתי לעיין בחומר החקירה, והוא עדיין לא נמסר לי. אבקש לאפשר לי להשלים את נימוקי הערר אחרי העיון."]));
    if (!late && accessPending) warnings.push("לא מצאנו כלל שמבטיח השלמת נימוקים אחרי ההגשה. אם החומר מתעכב, אפשר לבקש הארכת מועד לפני שהמועד חולף.");
    parts.push(sec("מה מתבקש", [
      reason === "not_opened" ? "לבטל את ההחלטה ולהורות על פתיחה בחקירה." : "לבטל את ההחלטה לסגור את התיק.",
      ...(reason === "not_opened" ? [] : ["להורות על השלמת חקירה, או על העמדה לדין אם הראיות מספיקות."]),
      "להשיב לי בכתב, עם נימוקים.",
    ]));
    if (reason) {
      const off = chosen.filter((x) => x.fit && !x.fit.includes(reason));
      if (off.length) warnings.push(`הנימוקים האלה לא עונים ישירות על עילת הסגירה שבחרתם: ${off.map((x) => x.label).join(", ")}. הם נשארו בטיוטה. בדקו אם הם עוזרים.`);
      if (reason === "public" && !chosen.some((x) => ["g_harm", "g_repeat"].includes(x.id))) warnings.push("התיק נסגר בגלל נסיבות העניין ולא בגלל הראיות. לכן כדאי להסביר למה יש חשיבות בהליך: חומרת הפגיעה, מעשים שחוזרים או סיכון לאחרים.");
    }
    if (by === "state") warnings.push("כשהפרקליטות סגרה את התיק, אפשר להגיש את הערר גם בטופס המקוון באתר הפרקליטות.");
    if (by && by !== "state") warnings.push("כשהתיק נסגר במשטרה או בגוף אחר, מגישים את הערר בכתב לגוף הזה. הוא בוחן את ההחלטה שוב ומעביר את הערר למחלקת עררים.");
    warnings.push("על ההחלטה בערר אין ערר נוסף. לפי כל זכות, אפשר לתקוף אותה רק בעתירה לבג\"ץ.");
  } else if (doc === "extension") {
    intro.push(`לפי סעיף 65 לחוק סדר הדין הפלילי [נוסח משולב], התשמ"ב-1982, המועד להגשת הערר הוא ${CONFIG.appealDays} ימים מיום מסירת ההודעה${deadline && !badServed ? `, כלומר ${he(deadline)}` : ""}. בעל הסמכות רשאי להאריך אותו.`);
    const until = parse(inputs.extension_until);
    parts.push(sec("סיבת הבקשה", lateItems));
    if (!lateItems.length) warnings.push("הסבירו למה צריך ארכה. בודקים בין היתר את משך האיחור, את ההצדקה לו, את סיכויי הערר ואת חומרת העבירה.");
    if (chosen.length || facts.length) parts.push(sec("עיקרי הערר", [...chosen.map((x) => x.text), ...facts.map(esc)]));
    else warnings.push("כדאי להוסיף בקצרה גם את נימוקי הערר, כי גם סיכויי הערר נבדקים.");
    parts.push(sec("מה מתבקש", [`להאריך את המועד להגשת הערר עד ${he(until)}.`, "להשיב לי בכתב."]));
    if (!until) warnings.push("חסר התאריך שעד אליו מבקשים להאריך.");
    else if (until <= today || (deadline && until <= deadline)) warnings.push("התאריך המבוקש אינו מאוחר מהמועד הנוכחי או מתאריך המסמך. בדקו אותו.");
    warnings.push("אפשר להגיש את הבקשה גם בטופס מקוון באתר משרד המשפטים. מצרפים את ההודעה על סגירת התיק ומסמכים שתומכים בבקשה. הגשת הבקשה לבדה לא מאריכה את המועד.");
  } else if (doc === "access") {
    intro.push("אני שוקל/ת להגיש ערר, ומבקש/ת לעיין בחומר החקירה כדי להכין אותו.");
    parts.push(sec("מה מתבקש", [
      "לאפשר לי לעיין בחומר החקירה בתיק ולקבל העתק שלו.",
      "אם אי אפשר למסור את כל החומר, לאפשר עיון בחלק ממנו או למסור תמצית, ולפרט מה לא נמסר ולמה.",
      `להשיב בהקדם, כי המועד להגשת הערר הוא ${deadline && !badServed ? he(deadline) : "__________"}.`,
    ]));
    if (facts.length) parts.push(sec("פירוט", facts.map(esc)));
    warnings.push("הבקשה לעיון לא עוצרת את ספירת 60 הימים. אם החומר מתעכב, הגישו בקשה להארכת מועד לפני שהמועד חולף. לפי הנחיה 1.20, עיכוב שבאחריות הגוף הסוגר יצדיק כמעט תמיד ארכה.");
    warnings.push("ייתכן שתתבקשו לחתום על אישור שהעיון עלול לפגוע במשקל העדות שלכם אם יהיה משפט. כדאי להתייעץ עם עורך דין לפני העיון.");
    warnings.push("אפשר להגיש ערר גם אם העיון לא אושר או אושר רק בחלקו.");
  }

  const title = doc ? TITLES[doc] + (doc === "appeal" && late ? " ובקשה להארכת מועד" : "") : "פנייה בעניין תיק חקירה שנסגר";
  const html = `<div dir="rtl" lang="he">
<p>תאריך: ${he(today)}</p>
<p>${to}</p>
<h1>הנדון: ${title}</h1>
<p>המתלונן/ת: ${name}, ת"ז ${val(inputs.id_number)}${roleLine ? `<br>${roleLine}` : ""}<br>כתובת: ${val(inputs.address)}<br>טלפון: ${val(inputs.phone)}${has(inputs.email) ? `<br>דוא"ל: ${esc(String(inputs.email).trim())}` : ""}</p>
${intro.map((t, i) => `<p>${i + 1}. ${t}</p>`).join("\n")}
${parts.join("\n")}
${docs.length ? sec("מסמכים מצורפים", docs.map(esc)) : ""}
<p>בכבוד רב,<br>${signer}</p>
<p>חתימה: __________________</p>
<p><em>טיוטה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי ואינה מחליפה התייעצות עם עורך דין.</em></p>
</div>`;

  if (doc && !docs.length) warnings.push("צרפו את ההודעה על סגירת התיק ורשמו אותה בשדה המסמכים.");
  warnings.push("כתבו רק עובדות נכונות שאתם יודעים, והפרידו בין מה שראיתם לבין מה ששמעתם או משערים.");
  warnings.push("שמרו עותק ואישור על ההגשה. אם יש סכנה מיידית, פנו למשטרה בטלפון 100 ואל תחכו להחלטה.");
  return { title, html, warnings, deadline: badServed ? null : iso(deadline) };
}
