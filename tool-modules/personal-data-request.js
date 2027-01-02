// מחולל בקשה לעיון, לתיקון או למחיקה של מידע אישי - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 1.1.2027, ראו personal-data-request.json): חוק הגנת הפרטיות, התשמ"א-1981, סעיפים 13, 13א, 14, 15, 15א, 17ו;
// תקנות הגנת הפרטיות (תנאים לעיון במידע וסדרי הדין בערעור על סירוב לבקשת עיון), התשמ"א-1981, תקנות 1, 2, 5, 7, 8;
// הנחיות הרשות להגנת הפרטיות 1/2017 (הקלטות ומידע דיגיטלי) ו-2/2017 (דיוור ישיר).
export const CONFIG = {
  accessDays: 30, // מתן העיון, תקנה 2
  accessRefusalDays: 21, // הודעה על סירוב לעיון, תקנה 5. שתיקה נחשבת סירוב
  correctionDays: 30, // הודעה על סירוב לתקן או למחוק, תקנה 7. שתיקה נחשבת סירוב
  marketingDays: 30, // סעיף 17ו(ה)
  extensionDays: 15, // הארכה אפשרית באישור הרשם
  courtDays: 30, // פנייה לבית משפט השלום מהודעת הסירוב, תקנה 8
  maxNoDamage: 10000, // תקרת פיצוי בלי הוכחת נזק לכל הפרה, סעיף 15א
};

const esc = (v) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const val = (v) => (has(v) ? esc(String(v).trim()) : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const lines = (t) => String(t ?? "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
function parse(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s ?? ""))) return null;
  const [y, m, d] = String(s).split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return y >= 2000 && y <= 2100 && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null;
}
const fmt = (d) => `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;
const add = (d, n) => new Date(d.getTime() + n * 86400000);

export function generate(inputs = {}) {
  const warnings = [];
  const C = CONFIG;
  let access = !has(inputs.want_access) || yes(inputs.want_access);
  const fix = yes(inputs.want_fix);
  const marketing = yes(inputs.want_marketing);
  if (!access && !fix && !marketing) {
    access = true;
    warnings.push("לא סימנתם מה לבקש, ולכן המכתב מבקש לעיין במידע. אפשר לסמן בקשה אחרת.");
  }
  const self = inputs.on_behalf !== "other";
  const body = ["business", "public", "health", "security"].includes(inputs.body_type) ? inputs.body_type : "business";
  const fixes = lines(inputs.fix_details);
  const recordings = access && yes(inputs.want_recordings);

  if (!has(inputs.my_name)) warnings.push("חסר השם שלכם.");
  if (!has(inputs.body_name)) warnings.push("חסר השם של הגוף שמחזיק במידע. בדרך כלל הוא מופיע במדיניות הפרטיות באתר שלו.");
  if (!has(inputs.email) && !has(inputs.my_address)) warnings.push("כתבו דוא\"ל או כתובת, כדי שיהיה לאן לשלוח את התשובה.");
  if (!has(inputs.identifiers)) warnings.push("כתבו פרטים שיעזרו למצוא אתכם במאגר, למשל מספר לקוח או מספר הטלפון שנתתם להם.");
  if (!self && !has(inputs.subject_name)) warnings.push("חסר השם של האדם שהמידע הוא עליו.");
  if (fix && !fixes.length) warnings.push("פרטו מה לא נכון ומה צריך להיות כתוב במקומו. בלי זה קשה לתקן.");
  if (recordings && !has(inputs.recording_details)) warnings.push("כתבו תאריך וטווח שעות של ההקלטה, ומאיזה טלפון או מקום. כך קל יותר למצוא אותה.");

  const subj = self ? "עליי" : `על ${val(inputs.subject_name)}`;
  let n = 0;
  const p = (t) => `<p>${++n}. ${t}</p>`;
  const out = [];

  out.push("<h2>מי אני</h2>");
  out.push(p(self
    ? `אני, ${val(inputs.my_name)}${has(inputs.my_id) ? `, ת"ז ${esc(inputs.my_id)}` : ""}, פונה אליכם בעניין מידע אישי שאתם מחזיקים עליי.`
    : `אני, ${val(inputs.my_name)}${has(inputs.my_id) ? `, ת"ז ${esc(inputs.my_id)}` : ""}, פונה אליכם בשם ${val(inputs.subject_name)}, בעניין מידע אישי שאתם מחזיקים. מצורף מסמך שמראה שמותר לי לפנות בשמו/ה.`));
  if (has(inputs.identifiers)) out.push(p(`פרטים שיעזרו לאתר את המידע: ${lines(inputs.identifiers).map(esc).join("; ")}.`));

  if (access) {
    out.push("<h2>בקשה לעיין במידע</h2>");
    out.push(p(`לפי סעיף 13 לחוק הגנת הפרטיות, התשמ"א-1981, אבקש לעיין בכל המידע האישי שיש ${subj} במאגרי המידע שלכם${has(inputs.access_details) ? ", ובמיוחד ב:" : "."}`)
      + (has(inputs.access_details) ? `<ul>${lines(inputs.access_details).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""));
    if (recordings) out.push(p(`הבקשה כוללת גם הקלטות קול או וידאו${has(inputs.recording_details) ? `: ${lines(inputs.recording_details).map(esc).join("; ")}` : ""}. אבקש לקבל עותק של הקובץ, ולא למחוק את ההקלטות עד שהבקשה תטופל.`));
    out.push(p(`אבקש לקבל את המידע ${inputs.format === "paper" ? "מודפס" : "כקובץ דיגיטלי, בדרך מאובטחת, בלי צורך להגיע אליכם"}.`));
    out.push(p("אם מישהו אחר מחזיק במידע בשבילכם, אבקש להפנות אותי אליו ולהורות לו בכתב לאפשר לי לעיין במידע, לפי סעיף 13א לחוק."));
    out.push(p(`לפי התקנות, יש לאפשר את העיון בתוך ${C.accessDays} ימים מקבלת הבקשה, והודעה על סירוב צריך לשלוח בתוך ${C.accessRefusalDays} ימים. אם תסרבו לחלק מהבקשה, אבקש לקבל את יתר המידע והסבר בכתב.`));
  }
  if (fix) {
    out.push("<h2>בקשה לתקן או למחוק מידע לא נכון</h2>");
    out.push(p(`לפי סעיף 14 לחוק, אדם שעיין במידע ומצא שהוא לא נכון, לא שלם, לא ברור או לא מעודכן רשאי לבקש לתקן אותו או למחוק אותו. אבקש לתקן או למחוק את המידע הבא ${subj}:`)
      + `<ol>${fixes.length ? fixes.map((x) => `<li>${esc(x)}</li>`).join("") : "<li>__________</li>"}</ol>`);
    out.push(p("אחרי התיקון או המחיקה, אבקש להודיע על כך גם למי שקיבל מכם את המידע, כפי שהחוק והתקנות קובעים, ולאשר לי בכתב שהדבר נעשה."));
    out.push(p(`אם אתם מסרבים, אבקש הודעה בכתב בתוך ${C.correctionDays} ימים מקבלת הבקשה.`));
  }
  if (marketing) {
    out.push("<h2>דרישה להימחק מרשימות דיוור</h2>");
    out.push(p(`לפי סעיף 17ו לחוק, אני דורש/ת למחוק את המידע ${subj} מכל מאגר שמשמש אתכם לדיוור ישיר, ולא למסור אותו לאדם אחר.`));
    out.push(p("אבקש לכתוב לי מאיפה קיבלתם את המידע, ולמי מסרתם אותו לצורך דיוור."));
    out.push(p(`אבקש אישור בכתב שהמידע נמחק, בתוך ${C.marketingDays} ימים מקבלת הדרישה.`));
  }

  const names = [access && "עיון במידע אישי", fix && "תיקון מידע", marketing && "מחיקה מרשימות דיוור"].filter(Boolean);
  const contact = [
    has(inputs.my_address) ? esc(inputs.my_address) : "",
    has(inputs.phone) ? `טלפון: ${esc(inputs.phone)}` : "",
    has(inputs.email) ? `דוא"ל: ${esc(inputs.email)}` : "",
  ].filter(Boolean).join("<br>");
  const letter = parse(inputs.letter_date);

  const html = `<div dir="rtl" lang="he">
<p>תאריך: ${letter ? fmt(letter) : "__________"}</p>
<p>לכבוד<br>${val(inputs.body_name)}${has(inputs.body_contact) ? `<br>${esc(inputs.body_contact)}` : ""}<br>לידי הממונה על הגנת הפרטיות או מי שמטפל בפניות בנושא</p>
<h1>הנדון: ${names.join(", ")} לפי חוק הגנת הפרטיות</h1>
<p>שלום רב,</p>
${out.join("\n")}
<p>אין במכתב הזה ויתור על טענה או על זכות.</p>
<p>בכבוד רב,<br>${val(inputs.my_name)}${contact ? `<br>${contact}` : ""}</p>
<p>חתימה: __________</p>
<p><em>טיוטה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי ואינה מחליפה התייעצות עם עורך דין.</em></p>
</div>`;

  // מועדים
  const got = parse(inputs.received_date);
  if (has(inputs.received_date) && !got) warnings.push("תאריך הקבלה לא תקין, ולכן לא חושבו מועדים.");
  if (got) {
    if (access) warnings.push(`עיון: התשובה על סירוב צריכה להגיע עד ${fmt(add(got, C.accessRefusalDays))}, והעיון עצמו עד ${fmt(add(got, C.accessDays))}. אם לא ענו עד המועד הראשון, התקנות רואות בכך סירוב.`);
    if (fix) warnings.push(`תיקון או מחיקה: הודעה על סירוב צריכה להגיע עד ${fmt(add(got, C.correctionDays))}. אם לא ענו עד אז, התקנות רואות בכך סירוב.`);
    if (marketing) warnings.push(`רשימות דיוור: אם המידע לא נמחק עד ${fmt(add(got, C.marketingDays))}, אפשר לפנות לבית המשפט.`);
    warnings.push("המועדים נספרו מיום הקבלה שכתבתם, בלי התאמה לשבתות ולחגים.");
  } else if (!has(inputs.received_date)) {
    warnings.push("אחרי שהמכתב יתקבל, חזרו לכאן ומלאו את תאריך הקבלה. הכלי יחשב עד מתי צריכים לענות לכם.");
  }
  if (access || fix) {
    warnings.push(`הרשם ברשות להגנת הפרטיות יכול להאריך את המועדים ב-${C.extensionDays} ימים. אם סירבו או לא ענו, יש ${C.courtDays} ימים בלבד לפנות לבית משפט השלום באזור שבו נמצא המאגר.`);
  }

  // לפני השליחה
  warnings.push(fix
    ? "בקשה לתיקון או למחיקה שולחים בדואר רשום, כך קובעות התקנות. שמרו העתק ואת אישור המסירה."
    : "חתמו על המכתב, ושלחו אותו בדרך שמשאירה הוכחה ליום הקבלה, למשל דואר רשום או דוא\"ל עם אישור.");
  if (fix && !access) warnings.push("סעיף 14 מדבר על מי שעיין במידע ומצא טעות. אם עוד לא ראיתם מה כתוב עליכם, סמנו גם את הבקשה לעיון.");
  if (fix) warnings.push("סעיף 14 עוסק במידע שגוי, חסר, לא ברור או לא מעודכן. הוא לא נותן זכות כללית למחוק מידע נכון רק כי לא רוצים שיישמר.");
  if (marketing) warnings.push("אם אתם עדיין לקוחות, הגוף יכול להמשיך להחזיק במידע שדרוש לו למטרות אחרות, למשל חשבוניות. הדרישה חלה על הדיוור.");
  warnings.push("הגוף צריך לוודא שאתם מי שאתם אומרים. אם מבקשים צילום של תעודת זהות, אפשר לשאול אם יש דרך אחרת להזדהות, ולהסתיר פרטים שלא נחוצים.");
  if (!self) warnings.push("מי שפונה בשם אדם אחר צריך הרשאה ממנו בכתב, או מינוי כאפוטרופוס. צרפו עותק של המסמך.");
  if (recordings) warnings.push("הקלטות נמחקות לפעמים אחרי זמן קצר. שלחו את הבקשה מוקדם ככל האפשר. לפני המסירה הגוף יכול להסתיר פרטים של אנשים אחרים.");
  if (access) warnings.push("אם דורשים תשלום על העיון, שאלו לפי איזה חוק. האגרה בתקנות נקבעה ב-1981 ל-20 שקלים ישנים, ששווים היום 2 אגורות.");
  if (body === "security") warnings.push("זכות העיון לא חלה על חלק מהמאגרים, למשל של המשטרה, השב\"כ, המוסד, שירות בתי הסוהר ורשות המסים. ייתכן שהבקשה תידחה, וכדאי להתייעץ לפני הפנייה.");
  if (body === "health") warnings.push("לקבלת תיק רפואי יש גם זכות נפרדת לפי חוק זכויות החולה. באתר יש כלי מתאים לבקשת רשומה רפואית. אם המידע עלול לגרום נזק חמור לבריאות המבקש, הוא יימסר לרופא או לפסיכולוג מטעמו.");
  if (body === "public") warnings.push("מול רשות ציבורית אפשר לבקש גם מסמכים שאינם מידע אישי עליכם. לזה מתאימה בקשה לפי חוק חופש המידע, ויש באתר כלי נפרד.");
  warnings.push(`לא ענו לכם? אפשר להתלונן לרשות להגנת הפרטיות. בית המשפט רשאי לפסוק עד ${C.maxNoDamage.toLocaleString("en-US")} ₪ לכל הפרה בלי הוכחת נזק, למשל על סירוב לעיון בניגוד לחוק. זו תקרה ולא סכום קבוע.`);
  return { title: "בקשה לפי חוק הגנת הפרטיות: " + names.join(", "), html, warnings };
}
