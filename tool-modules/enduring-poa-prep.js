// שאלון הכנה לייפוי כוח מתמשך - מפת הדין
const esc = (v) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const val = (v) => (v === undefined || v === null || String(v).trim() === "" ? "__________" : esc(String(v).trim()));
const date = (s) => (typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) ? s.split("-").reverse().join(".") : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const days = (v, d) => (Number(v) > 0 ? Math.round(Number(v)) : d);

export function generate(inputs = {}) {
  const warnings = [];
  if (!inputs.attorney) warnings.push("חסר מי יהיה מיופה הכוח.");
  const areas = [];
  if (inputs.personal !== false && inputs.personal !== "false") areas.push("עניינים אישיים");
  if (inputs.medical !== false && inputs.medical !== "false") areas.push("עניינים רפואיים");
  if (inputs.property !== false && inputs.property !== "false") areas.push("עניינים רכושיים");
  if (!areas.length) warnings.push("לא נבחר אף תחום. בייפוי כוח מתמשך בוחרים לפחות תחום אחד.");
  const rows = [
    ["מיופה הכוח", val(inputs.attorney)],
    ["מחליף", inputs.alternate ? esc(inputs.alternate) : "לא נבחר. כדאי לשקול מחליף למקרה שמיופה הכוח לא יוכל לפעול."],
    ["תחומים", areas.length ? areas.join(", ") : "__________"],
    ["מגורים", inputs.residence ? esc(inputs.residence) : "לא נכתב"],
    ["התייעצות לפני החלטה חשובה", inputs.consult ? esc(inputs.consult) : "לא נכתב"],
    ["כסף ונכסים", inputs.money ? esc(inputs.money) : "לא נכתב"],
  ];
  const bring = [
    "תעודת זהות שלכם, ופרטי מיופה הכוח והמחליף (שם, תעודת זהות, כתובת וטלפון).",
    "רשימה של חשבונות בנק ונכסים, אם בחרתם בעניינים רכושיים.",
    "פרטי רופא המשפחה, אם בחרתם בעניינים רפואיים.",
    "הסיכום הזה, כדי שעורך הדין ינסח לפיו את ההנחיות.",
  ];
  const html = `<div dir="rtl" lang="he">
<h1>הכנה לייפוי כוח מתמשך${inputs.name ? " של " + esc(inputs.name) : ""}</h1>
<table>${rows.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join("")}</table>
<h2>מה להביא לפגישה</h2>
<ul>${bring.map((t) => `<li>${t}</li>`).join("")}</ul>
<p>את ייפוי הכוח חותמים בפני עורך דין שעבר את ההכשרה של האפוטרופוס הכללי, והוא מופקד אצל האפוטרופוס הכללי. גם מיופה הכוח חותם על הסכמה לשמש בתפקיד.</p>
<p><em>סיכום הכנה שהופק בכלי של מפת הדין. הוא אינו ייפוי כוח מתמשך ואינו ייעוץ משפטי.</em></p>
</div>`;
  return { title: "הכנה לייפוי כוח מתמשך", html, warnings };
}
