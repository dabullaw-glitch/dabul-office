// מחולל התנגדות לביצוע שטר או תביעה על סכום קצוב בהוצאה לפועל - מפת הדין. מודול טהור, ללא רשת.
// לפי חוק ההוצאה לפועל, התשכ"ז-1967, סעיפים 81א ו-81א1. ראו payment-order-objection.json.

export const CONFIG = {
  objectionDays: 30, // סעיפים 81א(ג1) ו-81א1(ד)(1): שלושים ימים מיום המצאת האזהרה
  fixedSumCap: 75000, // סעיף 81א1(א): סכום התביעה ביום הגשתה
};

const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const val = (v) => (has(v) ? esc(String(v).trim()) : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const lines = (t) => String(t ?? "").split(/\n+/).map((x) => x.trim()).filter(Boolean);
const num = (v) => { const n = Number(String(v ?? "").replace(/[,\s₪]/g, "")); return has(v) && Number.isFinite(n) && n > 0 ? n : null; };
const money = (n) => (n ? n.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪" : "__________ ₪");
const he = (d) => (d ? d.toISOString().slice(0, 10).split("-").reverse().join(".") : "__________");
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);
function parse(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const d = new Date(s + "T00:00:00Z");
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s ? null : d;
}
function now() {
  const d = new Date();
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
}

// for: לאיזה סוג תיק הטענה מתאימה. text: נוסח ההתנגדות. fact: נוסח התצהיר, בגוף ראשון
const GROUNDS = [
  { id: "g_paid", label: "החוב שולם", for: ["bill", "claim"], text: "החוב שבגינו נפתח התיק שולם, כולו או חלקו.", fact: "שילמתי את החוב שבגינו נפתח התיק, כולו או חלקו, כמפורט להלן." },
  { id: "g_no_consideration", label: "התמורה לא ניתנה", for: ["bill", "claim"], text: "התמורה שבגינה ניתנה ההתחייבות (סחורה, שירות או עבודה) לא סופקה, או סופקה רק בחלקה.", fact: "הסחורה, השירות או העבודה שבגינם ניתנה ההתחייבות לא סופקו לי, או סופקו רק בחלקם, כמפורט להלן." },
  { id: "g_setoff", label: "קיזוז", for: ["bill", "claim"], text: "לחייב/ת עומדת זכות קיזוז מול הזוכה, בסכום ומהסיבות המפורטים להלן.", fact: "הזוכה חייב לי כסף, בסכום ומהסיבות המפורטים להלן." },
  { id: "g_forged", label: "זיוף החתימה", for: ["bill"], text: "החתימה שעל השטר אינה חתימת החייב/ת.", fact: "החתימה שעל השטר אינה חתימתי." },
  { id: "g_stolen", label: "השטר נגנב או אבד", for: ["bill"], text: "השטר נגנב או אבד, ולא נמסר על ידי החייב/ת לזוכה או למי שמסר אותו לזוכה.", fact: "השטר נגנב ממני או אבד לי, ולא מסרתי אותו לזוכה או לאדם אחר." },
  { id: "g_security", label: "שטר ביטחון", for: ["bill"], text: "השטר ניתן לביטחון בלבד, ולא התקיימו התנאים לשימוש בו.", fact: "מסרתי את השטר לביטחון בלבד, ולא התקיימו התנאים שסוכמו לשימוש בו." },
  { id: "g_endorsement", label: "פגם בהסבה", for: ["bill"], text: "נפל פגם בהסבת השטר, ולכן הזוכה אינו אוחז בו כדין.", fact: "השטר לא נמסר על ידי לזוכה. העובדות שידועות לי על העברתו מפורטות להלן." },
  { id: "g_no_warning", label: "לא התקבלה התראה לפני פתיחת התיק", for: ["claim"], text: "החייב/ת לא קיבל/ה התראה לפני פתיחת התיק, כנדרש בסעיף 81א1 לחוק.", fact: "לא קיבלתי התראה לפני פתיחת התיק." },
  { id: "g_not_fixed", label: "אין סכום קצוב או ראיה בכתב", for: ["claim"], text: "התביעה אינה עומדת בתנאי סעיף 81א1(א) לחוק: אין מדובר בסכום קצוב, או שאין לו ראיה בכתב.", fact: "לא התחייבתי בכתב לשלם את הסכום הנתבע, או שהסכום שנתבע אינו סכום שהוסכם, כמפורט להלן." },
];

export function generate(inputs = {}) {
  const warnings = [];
  const type = ["bill", "claim"].includes(inputs.case_type) ? inputs.case_type : null;
  const served = parse(inputs.served_date);
  const typed = parse(inputs.letter_date);
  const today = typed || now();
  const total = num(inputs.claim_amount);
  const part = num(inputs.disputed_amount);
  const partial = inputs.scope === "partial";

  if (!type) warnings.push("בחרו את סוג התיק. הוא כתוב באזהרה. ההתנגדות הזו מתאימה לתיק שטר (כמו צ'ק) ולתביעה על סכום קצוב, ולא לתיק של פסק דין.");
  if (!has(inputs.file_number)) warnings.push("חסר מספר התיק בהוצאה לפועל.");
  if (!served) warnings.push(`חסר התאריך שבו נמסרה האזהרה. ממנו נספרים ${CONFIG.objectionDays} הימים.`);

  const deadline = served ? addDays(served, CONFIG.objectionDays) : null;
  const future = !!(served && served > today);
  let late = false;
  if (future) warnings.push("תאריך מסירת האזהרה מאוחר מתאריך המסמך. בדקו את התאריכים.");
  if (deadline) {
    late = !future && today > deadline;
    warnings.push(`היום ה-${CONFIG.objectionDays} מיום מסירת האזהרה: ${he(deadline)}.${[5, 6].includes(deadline.getUTCDay()) ? " הוא חל בסוף שבוע, ולכן כדאי להגיש לפני כן." : ""} אל תסמכו על חג או על פגרה כדי להגיש אחריו.`);
    if (late) {
      const sat = deadline.getUTCDay() === 6 && today.getTime() === addDays(deadline, 1).getTime();
      warnings.push(`המועד חלף לפי התאריכים שהזנתם${sat ? ", אבל היום האחרון חל בשבת, וייתכן שהגשה היום עדיין במועד. בדקו זאת עם עורך דין" : ""}. למסמך נוספו בקשה להארכת מועד ובקשה לעיכוב הליכים, ותצהיר שמסביר את האיחור.`);
      if (!has(inputs.late_reason)) warnings.push("כתבו למה ההתנגדות מוגשת באיחור, עם תאריכים ומסמכים. בלי הסבר, בית המשפט עלול לדחות את הבקשה להארכת מועד.");
    }
  }

  const chosen = GROUNDS.filter((g) => yes(inputs[g.id]));
  const fit = type ? chosen.filter((g) => g.for.includes(type)) : chosen;
  const off = chosen.filter((g) => !fit.includes(g));
  if (off.length) warnings.push(`הטענות האלה לא נכנסו למסמך, כי הן לא מתאימות לסוג התיק שבחרתם: ${off.map((g) => g.label).join(", ")}.`);
  const facts = lines(inputs.facts);
  if (!fit.length && !facts.length) warnings.push("סמנו לפחות טענה אחת, או כתבו את העובדות בשדה הפירוט.");
  if (!facts.length) warnings.push("פרטו את העובדות: מה סוכם, מתי, מה שולם ואיך. טענה כללית בלי פירוט עלולה לא להספיק.");
  if (yes(inputs.g_setoff)) warnings.push("בטענת קיזוז כתבו סכום מדויק ואיך חישבתם אותו.");

  const overCap = type === "claim" && total !== null && total > CONFIG.fixedSumCap;
  if (overCap) warnings.push(`הסכום שהזנתם גבוה מ-${money(CONFIG.fixedSumCap)}. התקרה בתביעה על סכום קצוב נבדקת לפי סכום התביעה ביום הגשתה, ולא לפי החוב היום. אם גם אז הסכום היה גבוה ממנה, הוסיפו זאת לפירוט.`);
  if (partial && !part) warnings.push("בחרתם להתנגד לחלק מהסכום. כתבו לאיזה סכום אתם מתנגדים.");
  if (partial && part && total && part >= total) warnings.push("הסכום שאתם מתנגדים לו אינו קטן מסכום התיק. בדקו את הסכומים, או בחרו התנגדות לכל הסכום.");

  const law = type === "bill" ? "סעיף 81א" : type === "claim" ? "סעיף 81א1" : "סעיף 81א או סעיף 81א1";
  const subject = type === "bill" ? "ביצוע שטר" : type === "claim" ? "ביצוע תביעה על סכום קצוב" : "ביצוע הבקשה";
  const title = `התנגדות ל${subject}`;
  const docs = lines(inputs.attachments);
  const name = val(inputs.full_name);

  const caption = `<p>לשכת ההוצאה לפועל: ${val(inputs.office)}<br>תיק מס' ${val(inputs.file_number)}</p>
<p>הזוכה: ${val(inputs.creditor_name)}<br>החייב/ת: ${name}, ת"ז ${val(inputs.id_number)}, כתובת: ${val(inputs.address)}${has(inputs.phone) ? `, טלפון: ${esc(inputs.phone)}` : ""}</p>`;
  const oath = (purpose) => `<p>אני, ${name}, ת"ז ${val(inputs.id_number)}, לאחר שהוזהרתי כי עליי לומר את האמת וכי אהיה צפוי/ה לעונשים הקבועים בחוק אם לא אעשה כן, מצהיר/ה בכתב:</p>
<p>אני נותן/ת תצהיר זה לתמיכה ב${purpose}.</p>`;
  const confirm = `<p>זה שמי, זו חתימתי ותוכן תצהירי אמת.</p>
<p>חתימת המצהיר/ה: __________________</p>
<p><strong>אישור:</strong> ביום __________ הופיע/ה בפניי ${name}, שזיהיתי לפי ת"ז ${val(inputs.id_number)}, ולאחר שהזהרתי אותו/ה לומר את האמת וכי יהיה/תהיה צפוי/ה לעונשים הקבועים בחוק אם לא יעשה/תעשה כן, אישר/ה את נכונות התצהיר וחתם/ה עליו בפניי.</p>
<p>שם, תפקיד, חתימה וחותמת: __________________</p>`;
  const list = (items) => `<ol>${items.length ? items.map((x) => `<li>${x}</li>`).join("") : "<li>__________</li>"}</ol>`;

  const body = [
    `ביום ${he(served)} נמסרה לחייב/ת אזהרה בתיק שבנדון${total ? `, שסכומו ${money(total)}` : ""}.`,
    partial
      ? `החייב/ת מתנגד/ת לביצוע לגבי חלק מהסכום: ${money(part)}.`
      : "החייב/ת מתנגד/ת לביצוע לגבי כל הסכום.",
    `ההתנגדות מוגשת לפי ${law} לחוק ההוצאה לפועל, התשכ"ז-1967, ונתמכת בתצהיר המצורף.`,
  ];
  const reasons = [...fit.map((g) => g.text), ...facts.map(esc)];
  const relief = [
    late ? "להאריך את המועד להגשת ההתנגדות, כמפורט בבקשה המצורפת." : "",
    "לעכב את הליכי הביצוע בתיק ולהעביר את ההתנגדות לבית המשפט המוסמך.",
    "לתת לחייב/ת רשות להתגונן, ולאחר הבירור לקבל את ההתנגדות.",
  ].filter(Boolean);

  const lateHtml = late ? `<h2>בקשה להארכת מועד ולעיכוב הליכים</h2>
${caption}
<p>1. המועד להגשת ההתנגדות חלף ביום ${he(deadline)}. מתבקשת הארכת מועד להגשת ההתנגדות המצורפת.</p>
<p>2. הסיבה לאיחור: ${val(inputs.late_reason)}</p>
<p>3. לחייב/ת טענות הגנה, המפורטות בהתנגדות ובתצהיר.</p>
<p>4. מתבקש לעכב את הליכי הביצוע בתיק עד להחלטה בבקשה ובהתנגדות.</p>
<p>תאריך: ${he(today)}<br>שם: ${name}<br>חתימה: __________________</p>
<h2>תצהיר לתמיכה בבקשה להארכת מועד</h2>
${oath("בקשה להארכת מועד ולעיכוב הליכים")}
${list([`האזהרה נמסרה לי ביום ${he(served)}.`, `ההתנגדות לא הוגשה במועד מהסיבה הזו: ${val(inputs.late_reason)}`])}
${confirm}` : "";

  const html = `<div dir="rtl" lang="he">
<p>תאריך: ${he(today)}</p>
${caption}
<h1>${title}</h1>
${body.map((t, i) => `<p>${i + 1}. ${t}</p>`).join("\n")}
<h2>נימוקי ההתנגדות</h2>
${list(reasons)}
<h2>מה מתבקש</h2>
${list(relief)}
${docs.length ? `<h2>מסמכים מצורפים</h2>\n${list(docs.map(esc))}` : ""}
<p>שם: ${name}<br>חתימה: __________________</p>
<h2>תצהיר לתמיכה בהתנגדות</h2>
${oath("התנגדות")}
${list([...fit.map((g) => g.fact), ...facts.map(esc)])}
${confirm}
${lateHtml}
<p><em>טיוטה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי ואינה מחליפה התייעצות עם עורך דין.</em></p>
</div>`;

  warnings.push("צרפו לטופס 218 של רשות האכיפה והגבייה: את ההתנגדות, את התצהיר, צילום תעודת זהות, מסמכי פתיחת התיק והמסמכים שתומכים בטענות. בדקו עם הלשכה כמה עותקים צריך.");
  warnings.push("אל תחתמו על התצהיר בבית. חותמים עליו בפני עורך דין או גורם מוסמך אחר, אחרי אזהרה. מחקו כל שורה שאינה נכונה או שאינכם יודעים אותה בעצמכם.");
  warnings.push("אחרי ההגשה ודאו שהתיק באמת עוכב, ושמרו אישור הגשה. אם יש כמה חייבים בתיק, כל אחד מגיש התנגדות משלו.");
  warnings.push("ההתנגדות עוברת לבית המשפט, ומה שנכתב בתצהיר ישפיע על ההמשך. כדאי שעורך דין יבדוק את המסמכים לפני ההגשה.");
  return { title, html, warnings, deadline: deadline ? deadline.toISOString().slice(0, 10) : null };
}
