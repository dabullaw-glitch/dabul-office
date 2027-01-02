// מחולל מכתב לנציגות הבית המשותף לתיקון ברכוש המשותף - מפת הדין
const esc = (v) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const val = (v) => (v === undefined || v === null || String(v).trim() === "" ? "__________" : esc(String(v).trim()));
const date = (s) => (typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) ? s.split("-").reverse().join(".") : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const days = (v, d) => (Number(v) > 0 ? Math.round(Number(v)) : d);
const ISSUES = { roof: "דליפה מהגג ובעיית איטום", pipes: "תקלה בצנרת הראשית או בביוב", elevator: "תקלה במעלית", stairs: "תקלה בחדר המדרגות, בתאורה או בניקיון", other: "תקלה ברכוש המשותף" };

export function generate(inputs = {}) {
  const warnings = [];
  const issue = ISSUES[inputs.issue] || ISSUES.other;
  if (!inputs.details) warnings.push("כדאי לפרט מה קורה וממתי.");
  const n = days(inputs.deadline_days, 14);
  const p = [];
  p.push(`אני בעל דירה בבניין${inputs.my_apartment ? " (דירה " + esc(inputs.my_apartment) + ")" : ""}, ומבקש להביא לטיפולכם ${issue}.`);
  p.push(`פרטי התקלה: ${val(inputs.details)}.`);
  if (yes(inputs.safety)) p.push("לתקלה יש גם היבט בטיחותי, ולכן אבקש לטפל בה בדחיפות ולהודיע לדיירים על אמצעי זהירות עד לתיקון.");
  p.push("הרכוש המשותף מנוהל ומתוחזק על ידי הנציגות, וההוצאות מתחלקות בין בעלי הדירות לפי הדין והתקנון.");
  p.push(`אבקש לקבל בתוך ${n} ימים עדכון בכתב: מה הוחלט, מי יבצע את התיקון ומתי.`);
  p.push("אם התיקון מחייב החלטה של בעלי הדירות או הוצאה מיוחדת, אבקש לכנס אספה של בעלי הדירות כדי להחליט על כך.");
  p.push("אין במכתב זה כדי לגרוע מכל זכות או טענה שלי.");
  const html = `<div dir="rtl" lang="he">
<p>תאריך: ${date(inputs.letter_date)}</p>
<p>לכבוד<br>${esc(inputs.committee || "נציגות הבית המשותף")}<br>${val(inputs.building_address)}</p>
<h1>הנדון: בקשה לתיקון ${issue}</h1>
<p>שלום רב,</p>
${p.map((t, i) => `<p>${i + 1}. ${t}</p>`).join("\n")}
<p>בברכה,<br>${val(inputs.my_name)}${inputs.my_apartment ? "<br>דירה " + esc(inputs.my_apartment) : ""}</p>
<p><em>טיוטה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי ואינה מחליפה התייעצות עם עורך דין.</em></p>
</div>`;
  return { title: "מכתב לנציגות הבית המשותף", html, warnings };
}
