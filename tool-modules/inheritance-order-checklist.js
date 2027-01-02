// רשימת הכנה לבקשת צו ירושה או צו קיום צוואה - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 30.12.2026, ראו inheritance-order-checklist.json): תקנות הירושה 13, 14, 17-20; דפי השירות ב-gov.il; כל זכות (אגרות 2026).
export const CONFIG = {
  year: 2026,
  feeOnline: 507, // אגרת פתיחה בהגשה מקוונת
  feeManual: 597, // אגרת פתיחה בהגשה ידנית
  feePublish: 66, // הוצאות פרסום
  feeObjection: 1140, // אגרת התנגדות
  willDays: 7, // מסירת הצוואה המקורית אחרי הגשה מקוונת, תקנה 14(ד)(1)
  objectionDays: 14, // התנגדות מיום הפרסום, תקנה 17
  orderDays: 50, // זמן טיפול משוער
};

const esc = (v) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const yes = (v) => v === true || v === "true" || v === "on";
const parse = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(typeof s === "string" ? s : "");
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] ? d : null;
};
const plus = (d, n) => new Date(d.getTime() + n * 86400000);
const he = (d) => `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`;
const list = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
const pick = (map, v) => (Object.prototype.hasOwnProperty.call(map, v) ? map[v] : "");

const WILL = { no: "אין צוואה", yes: "יש צוואה על כל הרכוש", partial: "יש צוואה, אבל רק על חלק מהרכוש", unknown: "לא יודעים" };
const ORIGINAL = { have: "המקור אצלנו", deposited: "הופקדה אצל הרשם", lost: "המקור לא נמצא", abroad: "המקור בחוץ לארץ" };
const LAWYER = { yes: "כן", no: "לא" };

export function generate(inputs = {}) {
  inputs = inputs || {};
  const C = CONFIG;
  const warnings = [];
  const will = pick(WILL, inputs.will) ? inputs.will : "";
  const withWill = will === "yes" || will === "partial";
  const noWill = will === "no";
  const orig = withWill && pick(ORIGINAL, inputs.original) ? inputs.original : "";
  const rep = inputs.lawyer === "yes";
  const single = yes(inputs.single_heir);
  const distant = yes(inputs.distant_heirs);
  // ההגבלה להגשה ידנית מופיעה בדפי צו הירושה בלבד
  const manualOnly = distant && (noWill || will === "partial");
  const online = parse(inputs.filed_on);
  const published = parse(inputs.published_on);
  const groups = [];

  // 1. איזה צו
  const which = [];
  if (noWill) which.push("אין צוואה: מגישים <strong>בקשה לצו ירושה</strong>. הצו קובע מי היורשים לפי החוק ומה החלק של כל אחד.");
  else if (will === "yes") which.push("יש צוואה: מגישים <strong>בקשה לצו קיום צוואה</strong>. בלי הצו אי אפשר לחלק את הרכוש לפי הצוואה.");
  else if (will === "partial") which.push("הצוואה לא כוללת את כל הרכוש: מגישים <strong>בקשה לצו קיום צוואה</strong>, וגם <strong>בקשה לצו ירושה</strong> על שאר הרכוש.");
  else which.push("קודם מבררים אם יש צוואה. אם אין, מבקשים צו ירושה. אם יש, מבקשים צו קיום צוואה.");
  if (!withWill) which.push("לבדוק אם הופקדה צוואה אצל הרשם לענייני ירושה. לפי כל זכות הבדיקה ללא תשלום. כדאי לחפש גם בבית ולשאול את עורך הדין של הנפטר.");
  which.push("לבדוק שלא הוגשה כבר בקשה על אותו עיזבון, למשל על ידי קרוב אחר.");
  groups.push(["איזה צו מבקשים", which]);

  // 2. איך ואיפה
  const how = [];
  how.push("מגישים לרשם לענייני ירושה באזור שבו הנפטר גר ביום הפטירה.");
  if (manualOnly) {
    how.push("<strong>הגשה ידנית בלבד לצו הירושה:</strong> לפי כל זכות, כשאחד היורשים הוא אח, אחיין, סב, סבתא, דוד או בן דוד של הנפטר, אי אפשר להגיש אותה באופן מקוון. זה נכון גם כשיש עורך דין.");
    if (will === "partial") how.push(`בקשה לצו קיום הצוואה: ${rep ? "עורך דין מגיש אותה באופן מקוון בלבד." : "אפשר להגיש באופן מקוון או ידני."}`);
  } else if (rep) how.push("<strong>הגשה מקוונת בלבד:</strong> כשעורך דין מייצג אתכם, הוא מגיש באופן מקוון.");
  else how.push("בלי עורך דין אפשר לבחור: הגשה מקוונת, שהאגרה בה נמוכה יותר, או הגשה ידנית.");
  if (manualOnly || !rep) how.push("בררו עם המוקד של הרשם (*2416) איך מגישים אצלכם הגשה ידנית וכמה עותקים צריך. התקנות מדברות על שני עותקים, אבל לפי כל זכות מספיק עותק אחד כששולחים בדואר אלקטרוני.");
  how.push("יש גם אפשרות לפנות לבית הדין הרבני, אבל רק אם <strong>כל היורשים או הזוכים</strong> מסכימים לכך בכתב. האגרות והטפסים שם אחרים.");
  if (yes(inputs.abroad)) how.push("הנפטר גר בחוץ לארץ: לפני ההגשה, לברר עם המוקד של הרשם (*2416) לאיזה רשם פונים ואילו מסמכים נוספים נדרשים.");
  groups.push(["איך ואיפה מגישים", how]);

  // 3. מסמכים
  const docs = [];
  docs.push(noWill ? "טופס בקשה לצו ירושה, מלא בכל הסעיפים." : will === "yes" ? "טופס בקשה לצו קיום צוואה, מלא בכל הסעיפים." : will === "partial" ? "שני טפסים מלאים: בקשה לצו קיום צוואה ובקשה לצו ירושה." : "טופס הבקשה המתאים, מלא בכל הסעיפים.");
  docs.push(yes(inputs.no_id)
    ? "תעודת פטירה: לנפטר לא הייתה תעודת זהות ישראלית, ולכן צריך אותה גם בהגשה מקוונת."
    : "תעודת פטירה. בהגשה מקוונת, כשלנפטר הייתה תעודת זהות ישראלית, היא לא מופיעה ברשימת המסמכים לצירוף. כדאי להחזיק אותה בכל מקרה.");
  if (withWill) {
    if (orig === "deposited") docs.push("הצוואה הופקדה אצל הרשם: לכתוב זאת בבקשה ולצרף עותק, אם יש לכם.");
    else if (orig === "lost") docs.push("המקור של הצוואה לא נמצא: צריך לבקש היתר להוכיח את הצוואה בדרך אחרת, ולשלם על כך אגרה נוספת. את העתק הבקשה מצרפים לבקשה לצו.");
    else if (orig === "abroad") docs.push("המקור של הצוואה בחוץ לארץ: אם בית משפט זר כבר נתן צו לקיומה, מצרפים את הצו הזר כשהוא מאומת כדין. אם אין צו כזה, בררו עם הרשם מה להגיש.");
    else docs.push(`<strong>הצוואה המקורית.</strong> בהגשה ידנית מצרפים אותה לבקשה. בהגשה מקוונת מעלים סריקה, ואת המקור שולחים בדואר רשום או מוסרים למשרד הרשם תוך ${C.willDays} ימים מהשליחה.`);
  }
  if (single) docs.push("אתם היורש או הזוכה היחיד, ולכן אין יורשים אחרים שצריך לשלוח להם הודעה. בררו אם יש קרוב אחר שצריך לדעת.");
  else docs.push("הוכחה שנמסרה הודעה לכל היורשים או הזוכים: אישור על דואר רשום או אישור על מסירה אישית. נוסח ההודעה נמצא באתר הרשם.");
  if (rep) docs.push("ייפוי כוח לעורך הדין.");
  if (yes(inputs.waiver)) docs.push("תצהיר הסתלקות של כל מי שמוותר על חלקו, חתום ומאומת על ידי עורך דין.");
  if (yes(inputs.dead_heir)) docs.push("תעודת פטירה של היורש או הזוכה שמת, לפני הנפטר או אחריו.");
  if (yes(inputs.foreign_docs)) docs.push("תרגום לעברית או לערבית, באישור נוטריון, לכל מסמך בשפה זרה. מסמך באנגלית בדרך כלל לא צריך תרגום, אבל הרשם יכול לדרוש אותו.");
  if (yes(inputs.property) && !manualOnly) docs.push("יש דירה או קרקע: בטופס המקוון אפשר לבקש גם רישום בטאבו על שם היורשים. מצרפים טופס בקשה לרישום, חתום ומאומת, ומשלמים אגרת רישום נפרדת.");
  else if (yes(inputs.property)) docs.push("יש דירה או קרקע: לברר עם הרשם או עם הטאבו איך רושמים את הזכויות על שם היורשים אחרי שהצו ניתן.");
  docs.push("אישורים על תשלום האגרה והוצאות הפרסום.");
  groups.push(["מסמכים לאסוף", docs]);

  // 4. היורשים
  const heirs = [];
  heirs.push("לרשום לכל יורש או זוכה: שם מלא, תעודת זהות, כתובת, טלפון והקשר לנפטר.");
  if (withWill && yes(inputs.non_family)) heirs.push("הזוכים בצוואה אינם בני משפחה קרובים: צריך להודיע על הבקשה גם לילדים ולבן או בת הזוג של הנפטר. אם אין כאלה מודיעים להורים, ואם אין הורים, לאחים.");
  if (yes(inputs.minor)) heirs.push("יש יורש קטין, נעדר, או אדם שיש לו אפוטרופוס או ייפוי כוח מתמשך: חייבים לציין זאת בטופס. במצב כזה כדאי להתייעץ לפני ההגשה.");
  if (yes(inputs.waiver)) heirs.push("לפני שחותמים על ויתור, לברר מה המשמעות שלו, לטובת מי הוא נעשה והאם יש לו השפעה על מס או על חובות.");
  if (yes(inputs.dispute)) heirs.push(`יש מחלוקת: אם מישהו יגיש התנגדות, הרשם יעביר את התיק לבית המשפט לענייני משפחה. אגרת ההתנגדות היא ${C.feeObjection.toLocaleString("en-US")} ₪ (${C.year}). כדאי לשקול גישור.`);
  if (heirs.length === 1) heirs.push("לעדכן את כולם מראש. שיחה קצרה לפני ההודעה הרשמית יכולה למנוע אי הבנות.");
  groups.push(["היורשים והזוכים", heirs]);

  // 5. תשלום
  const pay = [];
  const line = (name, fee) => `${name}: ${fee} ₪ אגרת פתיחה ועוד ${C.feePublish} ₪ הוצאות פרסום, ביחד ${fee + C.feePublish} ₪.`;
  if (yes(inputs.exempt)) pay.push("בן משפחה מדרגה ראשונה של חלל צה\"ל, של מי שמת בשירות מילואים או של חלל פעולת איבה: יש פטור מתשלום. לברר עם המוקד של הרשם איזה אישור לצרף.");
  if (!manualOnly || will === "partial") pay.push(line("הגשה מקוונת", C.feeOnline));
  if (manualOnly || !rep) pay.push(line("הגשה ידנית", C.feeManual));
  if (will === "partial") pay.push("אתם צריכים שני צווים. הסכומים כאן הם לבקשה אחת, ולכן בררו עם המוקד כמה משלמים על שתי הבקשות יחד.");
  pay.push(`אלה הסכומים לשנת ${C.year}. אגרות מתעדכנות מעת לעת, ולכן בודקים את הסכום באתר התשלומים הממשלתי ביום התשלום.`);
  groups.push(["כמה משלמים לרשם", pay]);

  // 6. אחרי ההגשה
  const after = [];
  if (withWill && (orig === "have" || !orig)) after.push(online
    ? `הגשתם באופן מקוון ב-${he(online)}: את הצוואה המקורית שולחים או מוסרים עד <strong>${he(plus(online, C.willDays))}</strong>.`
    : `בהגשה מקוונת: למסור את הצוואה המקורית תוך ${C.willDays} ימים מהשליחה.`);
  after.push("לשמור את מספר התיק ולבדוק את הדואר האלקטרוני. אישור על קבלת הבקשה לא אומר שהיא תקינה, וייתכן שתישלח דרישה להשלמת פרטים.");
  after.push(`הרשם מפרסם הודעה על הבקשה. מי שמתנגד יכול להגיש התנגדות תוך ${C.objectionDays} ימים מיום הפרסום, או במועד ארוך יותר שהרשם קבע, וכל עוד הצו לא ניתן.${published ? ` הפרסום היה ב-${he(published)}, ולכן ${C.objectionDays} הימים מסתיימים ב-<strong>${he(plus(published, C.objectionDays))}</strong>.` : ""}`);
  after.push(`לפי כל זכות, הצו ניתן בדרך כלל תוך ${C.orderDays} ימים מהגשה תקינה. השלמות, התנגדות או העברה לבית משפט מאריכות את הזמן.`);
  after.push("הצו נשלח כקובץ דיגיטלי. לשמור אותו במקום בטוח, ולבדוק מיד שהשמות, מספרי הזהות והחלקים נכונים. אם יש טעות, מבקשים לתקן את הצו.");
  after.push("לפני חלוקה, לברר אילו חובות יש לעיזבון, ולפנות לבנקים, לחברות הביטוח ולקרנות הפנסיה כדי לדעת מה כל גוף דורש.");
  groups.push(["אחרי ההגשה", after]);

  let lead;
  if (noWill) lead = "אין צוואה, ולכן מתחילים מבקשה לצו ירושה.";
  else if (will === "yes") lead = "יש צוואה, ולכן מתחילים מבקשה לצו קיום צוואה ומשמירה על המסמך המקורי.";
  else if (will === "partial") lead = "הצוואה לא מכסה הכול, ולכן צריך להכין שתי בקשות.";
  else lead = "מתחילים מחיפוש צוואה. התשובה קובעת איזו בקשה מגישים.";

  if (!will) warnings.push("לא סימנתם אם יש צוואה. זה הפרט שקובע איזו בקשה מגישים.");
  if (withWill && !orig) warnings.push("לא סימנתם איפה הצוואה המקורית. הרשימה מניחה שהיא אצלכם.");
  if (withWill && orig === "have") warnings.push("אל תשדכו, תסמנו או תתקנו את הצוואה המקורית. צלמו אותה ושמרו אותה במעטפה.");
  if (single && yes(inputs.waiver)) warnings.push("סימנתם יורש יחיד וגם ויתור של יורש. בדקו מי היורשים לפני הוויתור, כי כולם נרשמים בבקשה.");
  if (yes(inputs.dispute)) warnings.push("כשיש מחלוקת או חשש לגבי הצוואה, כדאי לדבר עם עורך דין לפני ההגשה.");
  if (has(inputs.filed_on) && !online) warnings.push("תאריך ההגשה אינו תקין, ולכן המועד למסירת הצוואה לא חושב.");
  if (has(inputs.published_on) && !published) warnings.push("תאריך הפרסום אינו תקין, ולכן מועד ההתנגדות לא חושב.");
  if (online && published && published < online) warnings.push("תאריך הפרסום מוקדם מתאריך ההגשה. בדקו את התאריכים.");
  if (published || (online && withWill)) warnings.push("המועדים חושבו בימים רגילים, בלי להתחשב בשבת ובחג. אל תחכו ליום האחרון.");

  const facts = [
    ["שם הנפטר או הנפטרת", has(inputs.deceased) ? esc(String(inputs.deceased).trim()) : ""],
    ["מי מגיש את הבקשה", has(inputs.applicant) ? esc(String(inputs.applicant).trim()) : ""],
    ["צוואה", pick(WILL, will)],
    ...(withWill ? [["הצוואה המקורית", pick(ORIGINAL, orig)]] : []),
    ["ייצוג של עורך דין", pick(LAWYER, inputs.lawyer)],
    ["הערות", has(inputs.notes) ? esc(String(inputs.notes).trim()).replace(/\r?\n/g, "<br>") : ""],
  ];
  const title = noWill ? "רשימת הכנה לבקשת צו ירושה" : will === "yes" ? "רשימת הכנה לבקשת צו קיום צוואה" : "רשימת הכנה לצו ירושה או לצו קיום צוואה";
  const html = `<div dir="rtl" lang="he">
<h1>${title}</h1>
<p><strong>מאיפה להתחיל:</strong> ${lead}</p>
<h2>הפרטים בקצרה</h2>
<ul>${facts.map(([k, v]) => `<li>${k}: ${v || "__________"}</li>`).join("")}</ul>
${groups.map(([h, items]) => `<h2>${h}</h2>\n${list(items)}`).join("\n")}
<p><em>רשימה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי, ואינה קובעת מי יורש או אם צוואה תקפה. לפני הגשה כדאי להתייעץ עם עורך דין.</em></p>
</div>`;
  return { title, html, warnings };
}
