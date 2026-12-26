// מחולל התנגדות לבקשה להיתר בנייה (הקלה או שימוש חורג) - מפת הדין
const esc = (v) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const val = (v) => (v === undefined || v === null || String(v).trim() === "" ? "__________" : esc(String(v).trim()));
const isDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
const fmt = (d) => `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;
const date = (s) => (isDate(s) ? s.split("-").reverse().join(".") : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const lines = (t) => String(t ?? "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);

const RELATION = {
  owner: "אני בעלים של נכס הגובל בנכס שעליו הוגשה הבקשה",
  tenant: "אני מחזיק בנכס הגובל בנכס שעליו הוגשה הבקשה",
  same_building: "אני בעלים של דירה בבניין שעליו הוגשה הבקשה",
  other: "אני מתגורר בסמוך לנכס שעליו הוגשה הבקשה, ועלול להיפגע ממנה",
};

const HARMS = [
  ["harm_light", "פגיעה באור, באוויר ובשמש: הבנייה המבוקשת תחסום אור ואוויר לדירתי ותצל עליה, ותפגע באיכות החיים בה."],
  ["harm_view", "פגיעה בנוף: הבנייה המבוקשת תחסום את המבט הפתוח מדירתי."],
  ["harm_privacy", "פגיעה בפרטיות: הבנייה המבוקשת תקרב חלונות, מרפסות או קירות אל דירתי, ותיצור מבט ישיר אל תוכה."],
  ["harm_parking", "עומס תנועה וחניה: הבקשה תוסיף שטח או יחידות בלי פתרון חניה מספק, ותגביר את העומס ברחוב שכבר עמוס."],
  ["harm_noise", "מטרדים ושינוי אופי הסביבה: השימוש או הבנייה המבוקשים יגרמו לרעש ולמטרדים, ואינם מתאימים לאופי המגורים של הסביבה."],
  ["harm_common", "פגיעה ברכוש המשותף: הבנייה המבוקשת נוגעת ברכוש המשותף של הבניין, ולא ניתנה לה הסכמה של בעלי הדירות כנדרש."],
  ["harm_value", "ירידה בשווי: הפגיעות המתוארות יגרמו לירידה בשווי הנכס שלי."],
  ["harm_plan", "חריגה מהתוכנית: ההקלות המבוקשות סוטות במידה ניכרת ממה שהתוכנית החלה על המקום מאפשרת, ואין הצדקה תכנונית לסטות ממנה."],
];

export function generate(inputs = {}) {
  const warnings = [];
  if (!inputs.request_number) warnings.push("חסר מספר הבקשה. הוא מופיע בהודעה שקיבלתם, ובלעדיו קשה לשייך את ההתנגדות.");
  if (!inputs.request_content) warnings.push("כדאי להעתיק מההודעה מה בדיוק מבקשים.");

  let deadlineText = "";
  const n = Number(inputs.notice_days) > 0 ? Math.round(Number(inputs.notice_days)) : 14;
  if (isDate(inputs.notice_date)) {
    const d = new Date(inputs.notice_date + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    deadlineText = fmt(d);
    const today = new Date();
    const t0 = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    const left = Math.round((d.getTime() - t0) / 86400000);
    if (left < 0) warnings.push(`לפי החישוב, המועד להגשת התנגדות (${deadlineText}) כבר עבר. אפשר לנסות לבקש מהוועדה לקבל את ההתנגדות באיחור ולהסביר למה, אבל אין בטחון שתתקבל. כדאי לפנות לעורך דין מיד.`);
    else if (left <= 3) warnings.push(`נשארו ${left} ימים עד ${deadlineText}. כדאי להגיש היום ולשמור אישור הגשה.`);
    warnings.push(`היום האחרון להגשה לפי החישוב: ${deadlineText} (${n} ימים מקבלת ההודעה). בדקו את המועד ואת דרך ההגשה בהודעה עצמה, כי היא קובעת.`);
  } else {
    warnings.push("לא הוזן תאריך קבלת ההודעה, ולכן לא חושב המועד האחרון. המועד כתוב בהודעה שקיבלתם.");
  }

  const chosen = HARMS.filter(([k]) => yes(inputs[k])).map(([, t]) => t);
  const own = lines(inputs.details).map(esc);
  if (!chosen.length && !own.length) warnings.push("לא סומנו נימוקים ולא נכתב פירוט. התנגדות בלי נימוקים ענייניים בדרך כלל לא מתקבלת.");

  const intro = [];
  intro.push(`${RELATION[inputs.relation] || RELATION.owner}. כתובתי: ${val(inputs.my_address)}.`);
  intro.push(`ביום ${date(inputs.notice_date)} קיבלתי הודעה לפי סעיף 149 לחוק התכנון והבנייה, התשכ"ה-1965, על בקשה מספר ${val(inputs.request_number)}${inputs.applicant ? " של " + esc(inputs.applicant) : ""}, לגבי הנכס ב${val(inputs.property_address)}${inputs.block_parcel ? " (" + esc(inputs.block_parcel) + ")" : ""}.`);
  intro.push(`לפי ההודעה, הבקשה היא: ${val(inputs.request_content)}.`);
  intro.push("אני מגיש בזאת התנגדות לבקשה, בתוך המועד שנקבע בהודעה, מהנימוקים שלהלן.");

  const reasons = [...chosen, ...own];
  const relief = inputs.requested_relief === "reduce"
    ? "לאור כל האמור, אבקש מהוועדה לדחות את ההקלות המבוקשות. לחלופין, אבקש לצמצם אותן ככל האפשר ולקבוע תנאים שימנעו את הפגיעה בי, כמו הרחקה, הנמכה, מסתור או פתרון חניה."
    : "לאור כל האמור, אבקש מהוועדה לדחות את הבקשה.";
  const ends = [relief];
  if (yes(inputs.hearing) || inputs.hearing === undefined) ends.push("אבקש להזמין אותי לדיון בהתנגדות ולאפשר לי לטעון את טענותיי בעל פה, וכן לשלוח לי את ההחלטה בבקשה.");
  ends.push("אין באמור כדי לגרוע מכל טענה או זכות אחרת שלי, ואני שומר על הזכות להוסיף נימוקים ומסמכים.");

  let i = 0;
  const num = (t) => `<p>${++i}. ${t}</p>`;
  const att = lines(inputs.attachments).map(esc);
  const contact = [inputs.phone ? "טלפון: " + esc(inputs.phone) : "", inputs.email ? "דוא\"ל: " + esc(inputs.email) : ""].filter(Boolean).join("<br>");

  const html = `<div dir="rtl" lang="he">
<p>תאריך: ${date(inputs.letter_date)}</p>
<p>לכבוד<br>${val(inputs.committee)}<br>מחלקת רישוי בנייה</p>
<h1>הנדון: התנגדות לבקשה להיתר מספר ${val(inputs.request_number)}, ${val(inputs.property_address)}</h1>
<p>שלום רב,</p>
<h2>פרטי המתנגד והבקשה</h2>
${intro.map(num).join("\n")}
<h2>נימוקי ההתנגדות</h2>
${reasons.length ? reasons.map(num).join("\n") : num("__________")}
<h2>הבקשה מהוועדה</h2>
${ends.map(num).join("\n")}
${att.length ? `<h2>מסמכים מצורפים</h2>\n<ol>${att.map((a) => `<li>${a}</li>`).join("")}</ol>` : ""}
<p>בכבוד רב,<br>${val(inputs.full_name)}${inputs.id_number ? "<br>ת\"ז " + esc(inputs.id_number) : ""}<br>${val(inputs.my_address)}${contact ? "<br>" + contact : ""}</p>
<p>חתימה: __________</p>
<p><em>טיוטה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי ואינה מחליפה התייעצות עם עורך דין.</em></p>
</div>`;
  return { title: "התנגדות לבקשה להיתר בנייה", html, warnings };
}
