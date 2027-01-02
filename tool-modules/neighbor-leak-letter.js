// מחולל מכתב לשכן על נזילה ורטיבות - מפת הדין
const esc = (v) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const val = (v) => (v === undefined || v === null || String(v).trim() === "" ? "__________" : esc(String(v).trim()));
const date = (s) => (typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) ? s.split("-").reverse().join(".") : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const days = (v, d) => (Number(v) > 0 ? Math.round(Number(v)) : d);

export function generate(inputs = {}) {
  const warnings = [];
  if (!inputs.neighbor_name) warnings.push("חסר שם השכן.");
  if (!inputs.where) warnings.push("כדאי לתאר איפה רואים את הנזק.");
  const n = days(inputs.deadline_days, 7);
  const p = [];
  p.push(`ביום ${date(inputs.found_date)} גילינו נזילה ורטיבות בדירתנו${inputs.my_apartment ? " (דירה " + esc(inputs.my_apartment) + ")" : ""}, ב${val(inputs.where)}.`);
  if (inputs.damage) p.push(`הנזק שנגרם עד עכשיו: ${esc(inputs.damage)}.`);
  p.push(yes(inputs.plumber_checked)
    ? "אינסטלטור שבדק את המקום מצא שמקור הנזילה בדירתך. אשמח להעביר לך את ממצאי הבדיקה."
    : "לפי מיקום הנזק, נראה שמקור הנזילה בדירתך, שנמצאת מעל דירתנו. כדי לברר זאת בוודאות נדרשת בדיקה של איש מקצוע.");
  p.push(`אבקש לאפשר לאינסטלטור להיכנס לדירתך ולבדוק את מקור הנזילה בתוך ${n} ימים ממועד מכתב זה, בתיאום מראש ובשעה שנוחה לך.`);
  p.push("ככל שיימצא שמקור הנזילה בדירתך, אבקש לתקן אותו בהקדם, כדי שהנזק לא יחמיר, ולשאת בעלות תיקון הנזק שנגרם לדירתנו.");
  p.push("כדאי שגם אתה תבדוק עם חברת הביטוח שלך, אם יש לך ביטוח דירה. אני אפנה גם לביטוח שלי, ונשמח לסגור את העניין בהסכמה ובשכנות טובה.");
  p.push("ככל שהמקור יימצא ברכוש המשותף של הבניין, נפנה יחד לנציגות הבית. אין במכתב זה כדי לגרוע מכל זכות או טענה שלי.");
  const html = `<div dir="rtl" lang="he">
<p>תאריך: ${date(inputs.letter_date)}</p>
<p>לכבוד<br>${val(inputs.neighbor_name)}${inputs.neighbor_apartment ? "<br>דירה " + esc(inputs.neighbor_apartment) : ""}<br>${val(inputs.building_address)}</p>
<h1>הנדון: נזילה מדירתך לדירתנו, בקשה לבדיקה ולתיקון</h1>
<p>שלום רב,</p>
${p.map((t, i) => `<p>${i + 1}. ${t}</p>`).join("\n")}
<p>בברכה,<br>${val(inputs.my_name)}<br>${val(inputs.building_address)}</p>
<p><em>טיוטה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי ואינה מחליפה התייעצות עם עורך דין.</em></p>
</div>`;
  return { title: "מכתב לשכן על נזילה", html, warnings };
}
