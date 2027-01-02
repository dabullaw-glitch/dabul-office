// מחולל השגה על חיוב ארנונה למנהל הארנונה - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 31.12.2026, ראו arnona-objection.json): חוק הרשויות המקומיות (ערר על קביעת ארנונה כללית), התשל"ו-1976,
// סעיפים 3, 4 ו-6, כפי שהם מובאים במדריך משרד הפנים לוועדות ערר (ינואר 2024):
// השגה בתוך 90 ימים מקבלת הודעת התשלום, תשובה בתוך 60 ימים (הוועדה יכולה להאריך בעד 30), ערר בתוך 30 ימים מהתשובה.
const OBJECT_DAYS = 90;
const ANSWER_DAYS = 60;
const EXTEND_DAYS = 30;
const APPEAL_DAYS = 30;
const DAY = 86400000;

const esc = (v) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const val = (v) => (has(v) ? esc(String(v).trim()) : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const lines = (t) => String(t ?? "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
const num = (v) => (has(v) && Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : null);
const fmt = (d) => `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;
const add = (d, n) => new Date(d.getTime() + n * DAY);
function parse(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s ?? ""))) return null;
  const [y, m, d] = String(s).split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return y >= 2000 && y <= 2100 && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null;
}
const show = (s) => (parse(s) ? fmt(parse(s)) : "__________");

const HOLDER = {
  owner: "הבעלים של הנכס",
  tenant: "השוכרים של הנכס",
  former: "מי שהחזיק בנכס בעבר",
  other: "מי שהחיוב נשלח על שמו",
};

export function generate(inputs = {}) {
  const warnings = [];
  const now = new Date();
  const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const bill = parse(inputs.notice_date);
  const letter = parse(inputs.letter_date);
  const g = {
    zone: yes(inputs.ground_zone),
    size: yes(inputs.ground_size),
    use: yes(inputs.ground_use),
    holder: yes(inputs.ground_holder),
    business: yes(inputs.ground_business),
  };
  const any = Object.values(g).some(Boolean);

  // המועד
  let late = false;
  if (!bill) {
    warnings.push("לא הוזן תאריך תקין של קבלת הודעת התשלום, ולכן לא חושב המועד האחרון. ההשגה מוגשת בתוך 90 ימים מהיום שבו קיבלתם את ההודעה.");
  } else if (bill > today) {
    warnings.push("תאריך קבלת הודעת התשלום הוא בעתיד. בדקו אותו.");
  } else {
    const due = add(bill, OBJECT_DAYS);
    const left = Math.round((due - today) / DAY);
    late = left < 0 || (letter !== null && letter > due);
    if (left < 0) {
      warnings.push(`לפי החישוב, המועד להגשת ההשגה היה ${fmt(due)} והוא עבר. אפשר לבקש ממנהל הארנונה לקבל את ההשגה באיחור, אבל הארכה כזו ניתנת רק לעיתים רחוקות. הוסיפו הסבר לאיחור, ובדקו את המצב עם עורך דין.`);
    } else {
      const leftText = left === 0 ? "היום הוא היום האחרון" : left === 1 ? "נשאר יום אחד" : `נשארו ${left} ימים`;
      warnings.push(`היום האחרון להגשה לפי החישוב: ${fmt(due)} (90 ימים מקבלת הודעת התשלום), ${leftText}. החישוב לא בודק שבתות וחגים, ולכן עדיף להגיש מוקדם.`);
      if (late) warnings.push(`התאריך שכתבתם על המכתב מאוחר מהיום האחרון להגשה, ${fmt(due)}.`);
    }
    if (late && g.holder) warnings.push("מי שאיחר ולא החזיק בנכס יכול לפעמים להעלות את הטענה הזו בהליך בבית משפט, ברשות בית המשפט. כדאי לבדוק את זה עם עורך דין.");
  }

  // הנימוקים
  const reasons = [];
  if (g.zone) {
    reasons.push(`<strong>האזור שגוי.</strong> הנכס אינו נמצא באזור שלפיו חויב. בהודעת התשלום נרשם אזור ${val(inputs.zone_billed)}, אבל לפי צו הארנונה הנכס נמצא באזור ${val(inputs.zone_right)}.`);
    if (!has(inputs.zone_billed) || !has(inputs.zone_right)) warnings.push("סימנתם טעות באזור. השלימו מה האזור שנרשם ומה האזור הנכון לפי צו הארנונה של הרשות.");
  }
  if (g.size) {
    const billed = num(inputs.size_billed);
    const right = num(inputs.size_right);
    let t = `<strong>השטח שגוי.</strong> בהודעת התשלום נרשם שטח של ${billed ?? "__________"} מ"ר, אבל השטח הנכון לחיוב הוא ${right ?? "__________"} מ"ר.`;
    if (billed && right && billed > right) t += ` ההפרש הוא ${Math.round((billed - right) * 100) / 100} מ"ר.`;
    reasons.push(t + " אבקש לבדוק את המדידה לפי שיטת המדידה שבצו הארנונה, ולשלוח אליי את תשריט המדידה שעליו מבוסס החיוב.");
    if (!billed || !right) warnings.push("סימנתם טעות בשטח. השלימו את השטח שחויב ואת השטח הנכון במספרים.");
    else if (right >= billed) warnings.push("השטח שרשמתם כנכון לא קטן מהשטח שחויב. בדקו את המספרים, כי טענה כזו עלולה להגדיל את החיוב.");
    else warnings.push("לפני שטוענים לטעות בשטח, בדקו בצו הארנונה איך מודדים אצלכם. בדקו במיוחד אם השטח לחיוב כולל קירות, מרפסות, מחסן או חלק ברכוש המשותף.");
  }
  if (g.use) {
    reasons.push(`<strong>סוג הנכס או השימוש שגויים.</strong> הנכס חויב לפי הסיווג: ${val(inputs.use_billed)}. השימוש בפועל הוא: ${val(inputs.use_right)}. לכן אבקש לשנות את הסיווג בהתאם לשימוש בפועל.`);
    if (!has(inputs.use_billed) || !has(inputs.use_right)) warnings.push("סימנתם טעות בסוג הנכס או בשימוש. השלימו את הסיווג שחויב ואת השימוש בפועל.");
  }
  if (g.holder) {
    const left = parse(inputs.left_date);
    let t = "<strong>איני המחזיק בנכס.</strong> ";
    t += left ? `החל מיום ${fmt(left)} איני מחזיק בנכס, ולכן אין לחייב אותי בארנונה בעד התקופה שאחריו.` : "איני מחזיק בנכס בתקופה שבעדה נשלח החיוב, ולכן אין לחייב אותי בארנונה בעדה.";
    if (has(inputs.new_holder)) t += ` לפי הידוע לי, המחזיק בנכס בתקופה זו הוא ${esc(String(inputs.new_holder).trim())}.`;
    reasons.push(t);
    if (has(inputs.left_date) && !left) warnings.push("התאריך שבו הפסקתם להחזיק בנכס לא תקין.");
    warnings.push("מחזיק שעזב נכס צריך להודיע על כך לרשות בכתב, ועד ההודעה הוא עלול להישאר חייב. אם כבר הודעתם, צרפו את ההודעה. אם לא, שלחו אותה עכשיו.");
  }
  if (g.business) {
    reasons.push("<strong>הנכס היה עסק.</strong> הנכס שימש עסק, ולפי סעיף 3(א)(4) לחוק איני חייב בחוב הארנונה שלו, מהטעמים שמפורטים בהמשך ובמסמכים המצורפים.");
    warnings.push("העילה של נכס שהיה עסק היא טכנית ותלויה בשאלה מי שלט בעסק ומי שילם. כדאי לבדוק אותה עם עורך דין לפני ההגשה.");
    if (!lines(inputs.details).length) warnings.push("בעילה של נכס שהיה עסק צריך לפרט: מי הפעיל את העסק, מה הקשר שלכם אליו, והאם החוב כבר שולם ועל ידי מי.");
  }
  const own = lines(inputs.details).map(esc);
  if (!any) warnings.push("לא סימנתם עילה. החוק מאפשר השגה רק בעילות מסוימות: טעות באזור, בשטח, בסוג או בשימוש, מי שאינו המחזיק, ונכס שהיה עסק. טענה שהתעריף גבוה או לא חוקי לא מתבררת בהשגה, ובקשת הנחה מוגשת בנפרד.");
  else warnings.push("כתבו עכשיו את כל הטענות. ועדת הערר לא דנה בדרך כלל בטענה שלא הופיעה בהשגה עצמה.");
  if (!has(inputs.account_number)) warnings.push("חסר מספר הנכס או מספר המשלם. הוא מופיע בהודעת התשלום.");
  if (!has(inputs.municipality)) warnings.push("חסר שם הרשות המקומית.");
  warnings.push("אל תניחו שההשגה עוצרת את התשלום. סכום שלא שולם יכול לצבור הצמדה וריבית. בררו עם הרשות איך לשלם את החלק שאינו במחלוקת.");
  if (letter) warnings.push(`אם תגישו ב-${fmt(letter)}, מנהל הארנונה צריך לענות עד ${fmt(add(letter, ANSWER_DAYS))}, ואם ועדת הערר האריכה לו את הזמן, עד ${fmt(add(letter, ANSWER_DAYS + EXTEND_DAYS))} לכל המאוחר. הספירה היא מהיום שבו ההשגה התקבלה, ולכן שמרו אישור.`);
  warnings.push(`אם ההשגה תידחה, אפשר להגיש ערר לוועדת הערר בתוך ${APPEAL_DAYS} ימים מהיום שבו נמסרה לכם התשובה.`);

  // המכתב
  let i = 0;
  const p = (t) => `<p>${++i}. ${t}</p>`;
  const facts = [
    `ההשגה מוגשת מטעם ${HOLDER[inputs.relation] || HOLDER.owner}, בעניין הנכס ב${val(inputs.property_address)}, מספר נכס או משלם ${val(inputs.account_number)}.`,
    `ביום ${show(inputs.notice_date)} התקבלה אצלי הודעת תשלום של ארנונה כללית לשנת ${val(inputs.tax_year)}.`,
    "מוגשת בזאת השגה על החיוב, לפי סעיף 3 לחוק הרשויות המקומיות (ערר על קביעת ארנונה כללית), התשל\"ו-1976.",
  ];
  if (late) facts.push(`ההשגה מוגשת לאחר המועד, ואבקש לקבל אותה בכל זאת. הסיבה לאיחור: ${val(inputs.late_reason)}.`);
  if (late && !has(inputs.late_reason)) warnings.push("ההשגה מאוחרת. מלאו את הסיבה לאיחור, כי בלי הסבר קשה לבקש הארכה.");
  const asks = [
    "לאור האמור, אבקש לקבל את ההשגה, לתקן את החיוב בהתאם ולשלוח אליי הודעת תשלום מתוקנת.",
    "אם שולם סכום עודף בגלל הטעות, אבקש להשיב אותו או לזכות אותי בו.",
  ];
  if (yes(inputs.inspection)) asks.push("אבקש לתאם איתי ביקורת בנכס, כדי לבדוק את הנתונים בשטח.");
  asks.push(`אבקש תשובה מנומקת בכתב בתוך ${ANSWER_DAYS} ימים מקבלת ההשגה, כפי שקובע סעיף 4 לחוק.`);
  asks.push("אין באמור כדי לגרוע מכל טענה או זכות אחרת שלי.");

  const att = lines(inputs.attachments).map(esc);
  const contact = [has(inputs.phone) ? `טלפון: ${esc(inputs.phone)}` : "", has(inputs.email) ? `דוא"ל: ${esc(inputs.email)}` : ""].filter(Boolean).join("<br>");
  const all = [...reasons, ...own];

  const html = `<div dir="rtl" lang="he">
<p>תאריך: ${show(inputs.letter_date)}</p>
<p>לכבוד<br>מנהל הארנונה<br>${val(inputs.municipality)}</p>
<h1>הנדון: השגה על חיוב בארנונה, נכס מספר ${val(inputs.account_number)}</h1>
<p>שלום רב,</p>
<h2>פרטי החיוב</h2>
${facts.map(p).join("\n")}
<h2>נימוקי ההשגה</h2>
${all.length ? all.map(p).join("\n") : p("__________")}
<h2>הבקשה</h2>
${asks.map(p).join("\n")}
${att.length ? `<h2>מסמכים מצורפים</h2>\n<ol>${att.map((a) => `<li>${a}</li>`).join("")}</ol>` : ""}
<p>בכבוד רב,<br>${val(inputs.full_name)}${has(inputs.id_number) ? `<br>ת"ז או ח"פ ${esc(inputs.id_number)}` : ""}${has(inputs.my_address) ? `<br>${esc(inputs.my_address)}` : ""}${contact ? `<br>${contact}` : ""}</p>
<p>חתימה: __________</p>
<p><em>טיוטה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי ואינה מחליפה התייעצות עם עורך דין.</em></p>
</div>`;
  return { title: "השגה על חיוב בארנונה", html, warnings };
}
