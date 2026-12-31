// מחולל מכתב דרישה על הפרת זכות יוצרים - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 31.12.2026, ראו copyright-infringement-letter.json): חוק זכות יוצרים, התשס"ח-2007:
// סעיפים 11, 47 (הזכות והפרתה), 34, 35, 37 (בעלות והעברה בכתב), 46, 50, 55 (זכות מוסרית), 53, 56, 57 (סעדים), 58 (מפר תמים).
// תיקון מס' 5, התשע"ט-2019: סעיף 56א, מתי אין פיצוי בלי הוכחת נזק על יצירה אמנותית ברשת.
export const CONFIG = {
  maxPerInfringement: 100000, // תקרת הפיצוי בלי הוכחת נזק לכל הפרה, סעיף 56(א)
  removeDays: 7, // ברירת מחדל נוחה, לא מועד שבחוק
  replyDays: 14, // ברירת מחדל נוחה, לא מועד שבחוק
};

const esc = (v) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const val = (v) => (has(v) ? esc(String(v).trim()) : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const lines = (t) => String(t ?? "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
const num = (v) => (has(v) && Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : null);
const days = (v, d) => (num(v) ? Math.max(1, Math.round(num(v))) : d);
const daysText = (n) => (n === 1 ? "יום אחד" : n === 2 ? "יומיים" : `${n} ימים`);
const money = (n) => Math.round(n).toLocaleString("en-US") + " ₪";
const pick = (map, k, d) => (Object.hasOwn(map, String(k)) ? String(k) : d);
function parse(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s ?? ""))) return null;
  const [y, m, d] = String(s).split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return y >= 1950 && y <= 2100 && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null;
}
const fmt = (d) => `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;
const show = (s) => (parse(s) ? fmt(parse(s)) : "__________");

// art: יצירה אמנותית, שעליה חל הסייג של סעיף 56א. moral: יש זכות מוסרית (לא בתוכנת מחשב ולא בתקליט)
const WORKS = {
  photo: { label: "צילום", art: true, moral: true },
  graphic: { label: "איור, ציור או עיצוב גרפי", art: true, moral: true },
  text: { label: "טקסט", art: false, moral: true },
  music: { label: "יצירה מוזיקלית", art: false, moral: true },
  video: { label: "סרטון", art: false, moral: true },
  code: { label: "תוכנת מחשב", art: false, moral: false },
  other: { label: "יצירה", art: false, moral: true },
};
const ROLES = {
  creator: "יצרתי את היצירה, ואני בעל/ת זכות היוצרים בה.",
  transfer: "זכות היוצרים ביצירה הועברה אליי במסמך בכתב, ואני בעל/ת הזכות.",
  employer: "היצירה נוצרה על ידי עובד/ת שלנו לצורך העבודה ובמהלכה, ולכן אנחנו הבעלים של זכות היוצרים בה.",
  license: "אני בעל/ת רישיון ייחודי ביצירה, שניתן במסמך בכתב, ולפי סעיף 54 לחוק אני רשאי/ת לתבוע על הפרתה.",
};

export function generate(inputs = {}) {
  const warnings = [];
  const w = WORKS[pick(WORKS, inputs.work_type, "photo")];
  const role = pick(ROLES, inputs.role, "creator");
  const online = !has(inputs.where) || inputs.where === "online";
  const removeDays = days(inputs.remove_days, CONFIG.removeDays);
  const replyDays = days(inputs.reply_days, CONFIG.replyDays);
  const noCredit = yes(inputs.no_credit);
  const changed = yes(inputs.changed);
  const moral = (noCredit || changed) && w.moral && role === "creator";
  const links = lines(inputs.places).map(esc);
  const amount = num(inputs.amount);

  if (!has(inputs.my_name)) warnings.push("חסר השם שלכם.");
  if (!has(inputs.other_name)) warnings.push("חסר השם של מי שהשתמש ביצירה. בדקו באתר מי הבעלים, ופנו אליו בשמו המלא.");
  if (!has(inputs.work_title)) warnings.push("תארו את היצירה כך שאפשר יהיה לזהות אותה בלי ספק, וצרפו עותק שלה.");
  if (!links.length) warnings.push("כתבו איפה בדיוק נמצא השימוש. בלי כתובת מדויקת קשה להסיר אותו.");

  // בעלות
  if (role === "creator" && yes(inputs.commissioned)) {
    warnings.push("היצירה הוזמנה אצלכם. בדרך כלל היוצר נשאר בעל הזכות, אלא אם הוסכם אחרת, במפורש או במשתמע. בדיוקן ובצילום של אירוע משפחתי או פרטי המצב הפוך: הבעלים הוא המזמין, אלא אם הוסכם אחרת. בדקו מה סוכם לפני שאתם שולחים.");
  }
  if (role === "creator") warnings.push("יצרתם את היצירה כשכירים, במסגרת העבודה? בדרך כלל המעסיק הוא בעל הזכות. במקרה כזה בדקו מי צריך לשלוח את המכתב.");
  if (role === "transfer" || role === "license") warnings.push("העברה של זכות יוצרים ורישיון ייחודי צריכים מסמך בכתב. ודאו שהמסמך אצלכם לפני שאתם שולחים.");
  if ((noCredit || changed) && !w.moral) warnings.push("בתוכנת מחשב אין זכות מוסרית, ולכן הטענה על קרדיט או על שינוי לא נכנסה למכתב.");
  else if ((noCredit || changed) && role !== "creator") warnings.push("הזכות לקרדיט ולשלמות היצירה שייכת ליוצר עצמו ולא עוברת לאחרים. לכן הטענה הזו לא נכנסה למכתב. היוצר יכול לשלוח מכתב משלו.");

  // תאריכים
  const now = new Date();
  const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const found = parse(inputs.found_date);
  if (has(inputs.found_date) && !found) warnings.push("התאריך שבו גיליתם את השימוש לא תקין.");
  if (found && found > today) warnings.push("התאריך שבו גיליתם את השימוש הוא בעתיד. בדקו אותו.");

  // המכתב
  let i = 0;
  const p = (t) => `<p>${++i}. ${t}</p>`;
  const facts = [
    `המכתב עוסק ב${w.label}: ${val(inputs.work_title)} (להלן: "היצירה").${has(inputs.work_date) ? ` היצירה נוצרה או פורסמה לראשונה ביום ${show(inputs.work_date)}.` : ""}${has(inputs.work_source) ? ` היא פורסמה על ידי או מטעמי ב: ${val(inputs.work_source)}.` : ""}`,
    ROLES[role],
    `${found ? `ביום ${fmt(found)} גיליתי` : "גיליתי"} שאתם משתמשים ביצירה בלי רשות ממני. השימוש נמצא כאן: ${links.length ? links.join("; ") : "__________"}.`,
  ];
  for (const l of lines(inputs.details)) facts.push(esc(l));

  const law = [
    "לפי חוק זכות יוצרים, התשס\"ח-2007, רק בעל הזכות רשאי להעתיק יצירה, לפרסם אותה או להעמיד אותה לרשות הציבור, ומי שעושה זאת בלי רשות מפר את הזכות (סעיפים 11 ו-47), אלא אם החוק מתיר את השימוש.",
  ];
  if (moral) {
    const parts = [];
    if (noCredit) parts.push("השם שלי לא מופיע ליד היצירה");
    if (changed) parts.push("נעשה ביצירה שינוי שפוגע בכבודי או בשמי");
    law.push(`בנוסף, ${parts.join(", ו")}. בכך נפגעה גם הזכות המוסרית שלי ביצירה, לפי סעיפים 46 ו-50 לחוק.`);
  }
  law.push(`בהליך משפטי אפשר לבקש צו שיפסיק את ההפרה ופיצוי. לפי סעיף 56 לחוק, בית המשפט רשאי לפסוק פיצוי בלי הוכחת נזק, עד ${money(CONFIG.maxPerInfringement)} לכל הפרה, לפי נסיבות המקרה.`);

  const asks = [`להפסיק את השימוש ביצירה ולהסיר אותה מכל מקום שבשליטתכם, בתוך ${daysText(removeDays)} מקבלת המכתב.`];
  if (yes(inputs.want_credit) && w.moral) asks.push("אם יוסכם בינינו בכתב על המשך השימוש, לציין ליד היצירה את שם היוצר.");
  asks.push(`למסור לי בכתב, בתוך ${daysText(replyDays)}: מאיפה הגיעה היצירה אליכם, מתי התחיל השימוש, איפה עוד השתמשתם בה, ואם העברתם אותה לאחרים.`);
  if (amount) asks.push(`לשלם לי ${money(amount)} בעד השימוש שכבר נעשה, בתוך ${daysText(replyDays)} מקבלת המכתב.`);
  else if (yes(inputs.want_payment)) asks.push(`לפנות אליי בתוך ${daysText(replyDays)} כדי להסכים על תשלום בעד השימוש שכבר נעשה.`);
  asks.push("לא להשתמש שוב ביצירה בלי רשות ממני בכתב.");
  asks.push("לשמור את כל המסמכים והנתונים שקשורים לשימוש ביצירה.");

  const contact = [has(inputs.my_address) ? esc(inputs.my_address) : "", has(inputs.phone) ? `טלפון: ${esc(inputs.phone)}` : "", has(inputs.email) ? `דוא"ל: ${esc(inputs.email)}` : ""].filter(Boolean).join("<br>");
  const html = `<div dir="rtl" lang="he">
<p>תאריך: ${show(inputs.letter_date)}</p>
<p>לכבוד<br>${val(inputs.other_name)}${has(inputs.other_contact) ? `<br>${esc(inputs.other_contact)}` : ""}</p>
<h1>הנדון: שימוש ביצירה בלי רשות, דרישה להסרה</h1>
<p>שלום רב,</p>
<h2>העובדות</h2>
${facts.map(p).join("\n")}
<h2>הזכויות שלי</h2>
${law.map(p).join("\n")}
<h2>מה אני מבקש/ת</h2>
<ol>${asks.map((a) => `<li>${a}</li>`).join("")}</ol>
<p>אם לדעתכם יש לכם רשות להשתמש ביצירה, או שהחוק מתיר את השימוש, אבקש לשלוח לי הסבר ואת המסמכים בתוך אותו זמן.</p>
<p>אם לא אקבל תשובה, אשקול את הצעדים שלי לפי החוק. אין במכתב הזה ויתור על טענה או על זכות שלי.</p>
<p>בכבוד רב,<br>${val(inputs.my_name)}${contact ? `<br>${contact}` : ""}</p>
<p>חתימה: __________</p>
<p><em>טיוטה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי ואינה מחליפה התייעצות עם עורך דין.</em></p>
</div>`;

  // לפני השליחה
  warnings.push("לפני ששולחים, שמרו הוכחות: צילום מסך מלא עם הכתובת, התאריך והשעה, וגם את הקובץ המקורי של היצירה. אחרי המכתב התוכן יכול להימחק.");
  warnings.push("שלחו בדרך שמשאירה הוכחה ליום הקבלה, למשל דואר רשום או דוא\"ל עם אישור.");
  if (w.art && online) {
    warnings.push("ביצירה אמנותית שכבר הייתה ברשת, החוק מגביל לפעמים את הפיצוי בלי הוכחת נזק (סעיף 56א). זה יכול לקרות אם מי שהשתמש הסיר אותה בזמן סביר אחרי ההודעה שלכם, לא העתיק אותה מקטלוג למכירה, והשימוש לא היה מסחרי או נעשה על ידי עמותה או גוף ללא כוונת רווח עם מחזור של עד 1,200,000 ₪ בשנה. המגבלה לא חלה על הסעדים האחרים.");
  }
  if (amount && amount > CONFIG.maxPerInfringement) {
    warnings.push(`ביקשתם ${money(amount)}. בלי הוכחת נזק, התקרה היא ${money(CONFIG.maxPerInfringement)} לכל הפרה. כמה מעשים שקשורים זה לזה יכולים להיחשב הפרה אחת.`);
  } else if (amount) {
    warnings.push(`${money(CONFIG.maxPerInfringement)} הם תקרה ולא סכום קבוע. בית המשפט בודק בין היתר את היקף השימוש, משך הזמן, הנזק, הרווח ותום הלב. אפשר להיעזר במחיר שאתם גובים בדרך כלל על שימוש דומה.`);
  }
  if (has(inputs.amount) && !amount) warnings.push("הסכום שביקשתם לא תקין, ולכן הוא לא נכנס למכתב.");
  warnings.push("בדקו גם אם השימוש מותר. החוק מתיר למשל שימוש הוגן ללימוד, לביקורת, לדיווח עיתונאי ולציטוט, ושימוש אגבי. גם תנאי השימוש של רשת חברתית יכולים להתיר שיתוף בתוך הרשת.");
  warnings.push(`${daysText(removeDays)} להסרה ו-${daysText(replyDays)} לתשובה הם זמנים שאתם בוחרים. החוק לא קובע אותם.`.replace("ו-יו", "ויו"));
  return { title: "מכתב דרישה על הפרת זכות יוצרים", html, warnings };
}
