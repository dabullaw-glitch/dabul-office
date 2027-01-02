// מחשבון מועדים בחוק השכירות (שכירות דירה למגורים) - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 20.12.2026, ראו rental-law-deadlines.json):
// כל זכות: תיקון ליקויים בדירה מושכרת (עודכן 2.3.2025) - פגם דחוף עד 3 ימים, פגם אחר עד 30 ימים מדרישת השוכר, או תקופה קצרה יותר בחוזה.
// כל זכות: הארכת תקופת השכירות (אופציה) (עודכן 24.11.2026, סעיף 25יב) - אופציה של המשכיר 90 ימים, של השוכר 60 ימים לפני סיום החוזה.
// כל זכות: ביטול חד-צדדי של חוזה שכירות (עודכן 24.11.2026, סעיפים 25יג, 25יד(2)) - משכיר 90 ימים לפחות, שוכר 60 ימים או פחות אם נקבע בחוזה.
// כל זכות: הגבלת סכום הערובה (עודכן 24.11.2026, סעיף 25י) - החזרת הבטוחה תוך 60 ימים.

export const CONFIG = {
  rentCeiling: 20000,
  events: {
    calendar: { kind: "end", label: "לוח מועדים לפי תאריך סיום החוזה" },
    repair_urgent: { kind: "after", days: 3, contractShorter: true, label: "תיקון פגם דחוף בדירה (מיום דרישת השוכר)" },
    repair_regular: { kind: "after", days: 30, contractShorter: true, label: "תיקון פגם רגיל בדירה (מיום דרישת השוכר)" },
    option_tenant: { kind: "before", days: 60, label: "הודעת שוכר על מימוש אופציה להארכה (לפני סיום החוזה)" },
    option_landlord: { kind: "before", days: 90, label: "הודעת משכיר על מימוש אופציה שבידיו (לפני סיום החוזה)" },
    exit_tenant: { kind: "after", days: 60, contractShorter: true, label: "יציאה מוקדמת של השוכר לפי סעיף יציאה בחוזה (מיום ההודעה)" },
    exit_landlord: { kind: "after", days: 90, contractShorter: false, label: "סיום מוקדם בידי המשכיר לפי סעיף בחוזה (מיום ההודעה)" },
    security_return: { kind: "after", days: 60, label: "החזרת פיקדון או ערבות (מהמאוחר מבין החזרת הדירה ותשלום החובות)" },
  },
};

const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const yes = (v) => v === true || v === "true" || v === "on" || v === 1 || v === "1";
function parseDate(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return dt;
}
const iso = (d) => d.toISOString().slice(0, 10);
const heDate = (d) => `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`;
const show = (d) => `יום ${DAYS[d.getUTCDay()]}, ${heDate(d)}`;
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);

export function compute(inputs = {}) {
  const errors = [];
  const type = has(inputs.event_type) ? String(inputs.event_type) : "calendar";
  const ev = CONFIG.events[type];
  const base = parseDate(inputs.base_date);
  const rent = has(inputs.monthly_rent) ? Number(inputs.monthly_rent) : null;
  const contractDays = has(inputs.contract_days) ? Number(inputs.contract_days) : null;
  if (!ev) errors.push("סוג המועד לא מוכר.");
  if (!base) errors.push("יש להזין תאריך תקין (לפי סוג המועד: תאריך סיום החוזה, יום הדרישה, יום ההודעה או יום החזרת הדירה).");
  if (rent !== null && (!Number.isFinite(rent) || rent < 0)) errors.push("שכר הדירה צריך להיות מספר חיובי, או ריק.");
  if (contractDays !== null && (!Number.isInteger(contractDays) || contractDays < 1 || contractDays > 365)) errors.push("מספר הימים בחוזה צריך להיות מספר שלם בין 1 ל-365, או ריק.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];

  // תחולת הכללים
  const reasons = [];
  if (rent !== null && rent > CONFIG.rentCeiling) reasons.push("שכר הדירה גבוה מ-20,000 ₪ לחודש");
  if (yes(inputs.short_or_long)) reasons.push("השכירות קצרה מ-3 חודשים בלי אופציה, או ארוכה מ-10 שנים");
  if (yes(inputs.excluded_type)) reasons.push("סוג הדירה מוחרג (מלון או נופש, מעונות, דיור מוגן, דירה שחל עליה חוק הגנת הדייר או דיור ציבורי)");
  const applies = reasons.length === 0;
  if (yes(inputs.relatives)) notes.push("בין קרובי משפחה חלק מהכללים לא חלים או שאפשר לשנות אותם בחוזה (למשל חובת התיקון ותקופת ההודעה של השוכר). בדקו את החוזה.");

  let deadline = null;
  let rule = "";
  const rows = [];

  if (type === "calendar") {
    const tenantOpt = addDays(base, -60);
    const landlordOpt = addDays(base, -90);
    const secReturn = addDays(base, 60);
    rows.push(["משכיר שהאופציה בידיו: הודעה אם הוא מממש אותה", "90 ימים לפני הסיום", show(landlordOpt)]);
    rows.push(["שוכר שהאופציה בידיו: הודעה על מימוש", "60 ימים לפני הסיום", show(tenantOpt)]);
    rows.push(["אין אופציה בחוזה: המשכיר מודיע אם ירצה להאריך ובאילו תנאים", "זמן סביר מראש", "אין מספר ימים קבוע"]);
    rows.push(["סיום החוזה", "-", show(base)]);
    rows.push(["החזרת הבטוחה, אם הדירה הוחזרה והחובות שולמו ביום הסיום", "60 ימים אחרי", show(secReturn)]);
    deadline = landlordOpt;
    rule = "לוח המועדים המרכזיים סביב סיום החוזה. המועד הראשון בלוח הוא הודעת המשכיר על אופציה שבידיו, 90 ימים לפני הסיום.";
    steps.push(`תאריך סיום החוזה: ${show(base)}.`);
    steps.push(`90 ימים לפני: ${show(landlordOpt)}. 60 ימים לפני: ${show(tenantOpt)}. 60 ימים אחרי: ${show(secReturn)}.`);
    steps.push("המועדים של \"לפחות X ימים לפני\" מחושבים כיום האחרון למסירת ההודעה. כדאי למסור אותה כמה ימים קודם, בכתב ובדרך שאפשר להוכיח.");
  } else {
    let days = ev.days;
    if (ev.contractShorter && contractDays !== null && contractDays < days) {
      steps.push(`בחוזה נקבעו ${contractDays} ימים, פחות מ-${days} הימים שבחוק. בעניין הזה החוזה יכול לקבוע תקופה קצרה יותר, ולכן החישוב לפי ${contractDays} ימים.`);
      days = contractDays;
    } else if (contractDays !== null && !ev.contractShorter && ev.kind === "after" && type === "exit_landlord" && contractDays < days) {
      steps.push(`בחוזה נקבעו ${contractDays} ימים, אבל המשכיר חייב לתת הודעה של 90 ימים לפחות, ואי אפשר לקצר אותה בחוזה. החישוב לפי 90 ימים.`);
    } else if (contractDays !== null && contractDays > days && (type === "repair_urgent" || type === "repair_regular")) {
      steps.push(`בחוזה נקבעו ${contractDays} ימים, יותר מהמותר בחוק. אי אפשר להאריך בחוזה את מועד התיקון של המשכיר, ולכן החישוב לפי ${days} ימים.`);
    } else if (contractDays !== null && contractDays > days && type === "exit_tenant") {
      steps.push(`בחוזה נקבעו ${contractDays} ימים. לפי כל זכות, השוכר מודיע 60 ימים מראש, או פחות אם החוזה קובע זאת במפורש. החישוב מוצג לפי 60 ימים. אם החוזה דורש יותר, כדאי לבדוק את התוקף של הדרישה לפני שמסתמכים על 60 ימים.`);
    }
    deadline = ev.kind === "before" ? addDays(base, -days) : addDays(base, days);
    if (type === "repair_urgent") rule = `פגם שתיקונו דחוף: המשכיר צריך לתקן בתוך זמן סביר ולא יותר מ-${days} ימים מיום הדרישה.`;
    if (type === "repair_regular") rule = `פגם אחר שאינו קל ערך: המשכיר צריך לתקן בתוך זמן סביר ולא יותר מ-${days} ימים מיום הדרישה.`;
    if (type === "option_tenant") rule = `שוכר שרוצה לממש אופציה להארכה צריך להודיע למשכיר לפחות ${days} ימים לפני סיום החוזה.`;
    if (type === "option_landlord") rule = `כשהאופציה בידי המשכיר, הוא צריך להודיע לשוכר לפחות ${days} ימים לפני סיום החוזה אם הוא מממש אותה.`;
    if (type === "exit_tenant") rule = `לפי סעיף יציאה בחוזה, השוכר צריך להודיע לפחות ${days} ימים מראש. המועד המוקדם לסיום השכירות הוא התאריך שמוצג.`;
    if (type === "exit_landlord") rule = "לפי סעיף בחוזה שמאפשר למשכיר לסיים מוקדם, הוא צריך להודיע לפחות 90 ימים מראש. המועד המוקדם לסיום השכירות הוא התאריך שמוצג.";
    if (type === "security_return") rule = "המשכיר צריך להחזיר את הבטוחה, או את מה שנשאר ממנה, תוך 60 ימים מהמאוחר מבין יום החזרת הדירה ויום תשלום החובות של השוכר.";
    const dirWord = ev.kind === "before" ? "לפני" : "אחרי";
    steps.push(`התאריך הקובע: ${show(base)}. ${days} ימים ${dirWord}: ${show(deadline)}.`);
    if (ev.kind === "before") steps.push("זה היום האחרון למסירת ההודעה. כדאי למסור אותה כמה ימים קודם, בכתב ובדרך שאפשר להוכיח.");
    rows.push([ev.label, `${days} ימים ${dirWord}`, show(deadline)]);
  }

  if (type === "repair_urgent" || type === "repair_regular") {
    notes.push("אם המשכיר לא תיקן בזמן, השוכר רשאי לתקן בעצמו אחרי הודעה סבירה מראש ולדרוש החזר של הוצאות סבירות, וכל עוד הפגם לא תוקן הוא רשאי להפחית משכר הדירה לפי הירידה בערך השימוש. בפגם דחוף שאי אפשר לחכות לו, אפשר לתקן גם בלי לפנות קודם.");
    notes.push("מועדים אלה לא חלים על פגם שנגרם משימוש לא סביר של השוכר או על פגם קל ערך. כדאי לדרוש את התיקון בכתב ולשמור תיעוד של התאריך.");
  }
  if (type === "exit_tenant" || type === "exit_landlord") {
    notes.push("ביטול חוזה שכירות בלי הפרה אפשרי רק אם יש בחוזה סעיף שמאפשר זאת. אם אין סעיף כזה, יציאה מוקדמת היא בדרך כלל הפרת חוזה.");
  }
  if (type === "option_tenant" || type === "option_landlord" || type === "calendar") {
    notes.push("צד שמסרב לכבד אופציה שנקבעה בחוזה מפר את החוזה, והצד השני יכול לתבוע אכיפה או פיצוי.");
  }
  if (!applies) notes.unshift("לפי הנתונים ייתכן שכללי שכירות הדירה בחוק לא חלים כאן: " + reasons.join("; ") + ". אז המועדים נקבעים בעיקר לפי החוזה.");
  notes.push("אם המועד חל בשבת או בחג, כדאי לפעול קודם. החוק לא דוחה את המועדים האלה אוטומטית.");
  notes.push("החישוב כללי ואינו ייעוץ משפטי. החוזה והנסיבות יכולים לשנות את התוצאה.");

  return {
    outputs: {
      deadline_date: iso(deadline),
      deadline_display: show(deadline),
      rule,
      law_applies: applies,
      calendar_table: { head: ["מה", "כלל", "תאריך"], rows },
    },
    steps,
    notes,
  };
}

export default compute;
