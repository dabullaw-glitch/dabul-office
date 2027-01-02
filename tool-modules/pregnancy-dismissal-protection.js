// מחשבון הגנה מפיטורים בהריון, בחופשת לידה, אחריה ובטיפולי פוריות - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 21.12.2026, ראו pregnancy-dismissal-protection.json):
// חוק עבודת נשים, התשי"ד-1954, סעיף 9, לפי כל זכות:
//   הריון: 6 חודשי ותק אצל אותו מעסיק -> אסור לפטר או לתת הודעה בלי היתר מהממונה; ההיתר לא יינתן אם הפיטורים קשורים להריון.
//     פחות מ-6 חודשים: אסור לפטר בגלל ההריון (מהיום הראשון). הודעה לפני 6 חודשים שנכנסת לתוקף אחרי 6 חודשים - צריך היתר.
//   חופשת לידה: איסור מוחלט, אין היתר. 60 ימים אחרי חופשת הלידה (סעיף 9(ג)(1א)): רק בהיתר, ורק אם הפיטורים לא קשורים
//     ללידה והעסק הפסיק לפעול או שהמעסיק פשט רגל. חופשה שהוארכה - 60 הימים נספרים מסוף החופשה המעודכן.
//   חל"ת אחרי חופשת לידה: אסור בלי היתר במהלך החל"ת ו-60 ימים אחריו.
//   טיפולי פוריות: עם היעדרות - תקופת הטיפולים ו-150 ימים אחרי יום ההיעדרות האחרון, בלי תלות בוותק;
//     בלי היעדרות - 6 חודשי ותק, כל תקופת הטיפולים או 150 ימים מתחילתם, לפי המאוחר; הודעה למעסיק בתוך 3 ימי עבודה
//     ואישור רפואי בתוך 14 ימים.
//   חוזה לתקופה קצובה: אי חידוש נחשב פיטורים אם החוזה 12 חודשים ומעלה, או קצר יותר אבל הוא המשך של העסקה קודמת.
//   פגיעה בהיקף משרה או בהכנסה בתקופות המוגנות - גם היא רק בהיתר.

export const CONFIG = {
  pregnancyMonths: 6,
  afterLeaveDays: 60,
  afterUnpaidDays: 60,
  fertilityDays: 150,
  fertilityNotifyWorkDays: 3,
  fertilityCertDays: 14,
  fixedTermMonths: 12,
};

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
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);
const diffDays = (a, b) => Math.round((b.getTime() - a.getTime()) / 86400000);
function addMonths(d, n) {
  const y = d.getUTCFullYear(), m = d.getUTCMonth() + n, day = d.getUTCDate();
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(day, last)));
}
function fullMonths(a, b) {
  let m = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth());
  if (b.getUTCDate() < a.getUTCDate()) m -= 1;
  return Math.max(0, m);
}

const SITUATIONS = {
  pregnancy: "בהריון",
  leave: "בחופשת לידה",
  after_leave: "אחרי חופשת לידה (חזרה לעבודה)",
  unpaid: "בחופשה ללא תשלום (חל\"ת) אחרי חופשת לידה",
  fertility: "בטיפולי פוריות",
};

export function compute(inputs = {}) {
  const errors = [];
  const situation = Object.prototype.hasOwnProperty.call(SITUATIONS, inputs.situation) ? inputs.situation : "pregnancy";
  const start = has(inputs.start_date) ? parseDate(inputs.start_date) : null;
  const leaveEnd = has(inputs.leave_end_date) ? parseDate(inputs.leave_end_date) : null;
  const unpaidEnd = has(inputs.unpaid_end_date) ? parseDate(inputs.unpaid_end_date) : null;
  const fertDate = has(inputs.fertility_date) ? parseDate(inputs.fertility_date) : null;
  let check;
  if (has(inputs.check_date)) {
    check = parseDate(inputs.check_date);
    if (!check) errors.push("תאריך ההודעה או הבדיקה אינו תקין.");
  } else {
    const n = new Date();
    check = new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
  }
  if (has(inputs.start_date) && !start) errors.push("תאריך תחילת העבודה אינו תקין.");
  if (has(inputs.leave_end_date) && !leaveEnd) errors.push("תאריך סוף חופשת הלידה אינו תקין.");
  if (has(inputs.unpaid_end_date) && !unpaidEnd) errors.push("תאריך סוף החל\"ת אינו תקין.");
  if (has(inputs.fertility_date) && !fertDate) errors.push("התאריך של טיפולי הפוריות אינו תקין.");
  if (start && check && start > check) errors.push("תאריך תחילת העבודה מאוחר מתאריך הבדיקה. בדקו את התאריכים.");
  if ((situation === "pregnancy" || situation === "fertility") && !start && !errors.length) {
    if (!(situation === "fertility" && yes(inputs.fertility_absent))) errors.push("יש להזין את תאריך תחילת העבודה. בהריון ובטיפולי פוריות בלי היעדרות, ההגנה תלויה בוותק של 6 חודשים.");
  }
  if ((situation === "after_leave" || situation === "leave") && !leaveEnd && !errors.length) errors.push("יש להזין את התאריך שבו מסתיימת (או הסתיימה) חופשת הלידה, כולל הארכות.");
  if (situation === "unpaid" && !unpaidEnd && !errors.length) errors.push("יש להזין את התאריך שבו מסתיים (או הסתיים) החל\"ת.");
  if (situation === "fertility" && !fertDate && !errors.length) errors.push(yes(inputs.fertility_absent) ? "יש להזין את יום ההיעדרות האחרון בגלל הטיפולים." : "יש להזין את היום שבו התחילו הטיפולים.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const C = CONFIG;
  const steps = [];
  const notes = [];
  const rows = [];
  let status = "";
  let permit = "";
  let until = null;
  let untilText = "";
  let seniorityText = "לא הוזן תאריך תחילת עבודה";
  let months = null;
  if (start) {
    months = fullMonths(start, check);
    const y = Math.floor(months / 12), m = months % 12;
    const yTxt = y === 1 ? "שנה" : `${y} שנים`;
    seniorityText = `${months} חודשים מלאים${y ? ` (${yTxt}${m ? ` ו-${m} חודשים` : ""})` : ""}`;
    steps.push(`ותק אצל המעסיק ביום ${heDate(check)}: ${seniorityText}.`);
  }
  steps.push(`המצב שבחרתם: ${SITUATIONS[situation]}. תאריך ההודעה על הפיטורים או הבדיקה: ${heDate(check)}.`);

  const leaveRows = () => {
    if (!leaveEnd) {
      rows.push(["חופשת לידה", "איסור מוחלט לפטר או לתת הודעה, אין היתר", "עד סוף החופשה"]);
      rows.push(["60 ימים אחרי חופשת הלידה", "רק בהיתר, ורק אם העסק הפסיק לפעול או שהמעסיק פשט רגל", "60 ימים מסוף החופשה"]);
      return;
    }
    const after = addDays(leaveEnd, C.afterLeaveDays);
    rows.push(["חופשת לידה", "איסור מוחלט לפטר או לתת הודעה, אין היתר", `עד ${heDate(leaveEnd)}`]);
    rows.push(["60 ימים אחרי חופשת הלידה", "רק בהיתר, ורק אם העסק הפסיק לפעול או שהמעסיק פשט רגל", `עד ${heDate(after)}`]);
  };

  if (situation === "pregnancy") {
    const six = addMonths(start, C.pregnancyMonths);
    if (months >= C.pregnancyMonths) {
      status = "מוגנת: אסור לפטר או לתת הודעת פיטורים בלי היתר";
      permit = "רק היתר מהממונה על חוק עבודת נשים במשרד העבודה. ההיתר לא יינתן אם הפיטורים קשורים להריון.";
      steps.push(`יש ותק של ${C.pregnancyMonths} חודשים לפחות (הושלם ב-${heDate(six)}), ולכן חלה ההגנה המלאה.`);
      rows.push(["הריון", `אסור לפטר בלי היתר (ותק ${C.pregnancyMonths} חודשים ומעלה)`, "עד תחילת חופשת הלידה"]);
    } else {
      status = "אין חובת היתר, אבל אסור לפטר בגלל ההריון";
      permit = "אין צורך בהיתר, כי הוותק קצר מ-6 חודשים. עדיין אסור לפטר בגלל ההריון, וזה חל מיום העבודה הראשון.";
      steps.push(`הוותק קצר מ-${C.pregnancyMonths} חודשים. 6 חודשים יושלמו ב-${heDate(six)}.`);
      notes.push(`אם ההודעה ניתנת לפני ${heDate(six)} אבל הפיטורים נכנסים לתוקף אחרי היום הזה, המעסיק צריך היתר.`);
      notes.push("פיטורים בגלל הריון אסורים לפי חוק שוויון ההזדמנויות בעבודה, גם בלי ותק. אם הפיטורים הגיעו זמן קצר אחרי שסיפרת על ההריון, כדאי לפנות לייעוץ.");
      rows.push(["הריון, ותק פחות מ-6 חודשים", "אין חובת היתר, אבל אסור לפטר בגלל ההריון", `6 חודשים יושלמו ב-${heDate(six)}`]);
    }
    leaveRows();
    if (leaveEnd) {
      until = addDays(leaveEnd, C.afterLeaveDays);
      untilText = `ההגנה ממשיכה בחופשת הלידה ועד ${heDate(until)} (60 ימים אחרי סוף החופשה).`;
    } else {
      untilText = "ההגנה ממשיכה בכל חופשת הלידה ועוד 60 ימים אחריה. הזינו את סוף החופשה כדי לקבל תאריך.";
    }
    notes.push("עובדת בחודש החמישי להריון צריכה להודיע למעסיק על ההריון. מומלץ להודיע בכתב ולשמור העתק.");
  } else if (situation === "leave") {
    status = "מוגנת: אסור לפטר בכלל בזמן חופשת הלידה";
    permit = "אי אפשר לקבל היתר לפיטורים בזמן חופשת הלידה, גם לא כשהעסק נסגר או שהמעסיק פשט רגל.";
    leaveRows();
    until = addDays(leaveEnd, C.afterLeaveDays);
    untilText = `אסור לפטר עד ${heDate(leaveEnd)}. מ-${heDate(addDays(leaveEnd, 1))} ועד ${heDate(until)} אפשר לפטר רק בהיתר.`;
    if (check > leaveEnd) notes.push("תאריך הבדיקה אחרי סוף החופשה שהזנתם. אם החופשה הסתיימה, בחרו \"אחרי חופשת לידה\".");
    notes.push("אסור גם לתת הודעת פיטורים בזמן החופשה, אפילו אם הפיטורים ייכנסו לתוקף רק אחרי 60 הימים.");
  } else if (situation === "after_leave") {
    until = addDays(leaveEnd, C.afterLeaveDays);
    leaveRows();
    steps.push(`סוף חופשת הלידה: ${heDate(leaveEnd)}. 60 ימים אחריה: עד ${heDate(until)}.`);
    if (check <= leaveEnd) {
      status = "מוגנת: את עדיין בחופשת לידה, ואסור לפטר בכלל";
      permit = "אי אפשר לקבל היתר בזמן חופשת הלידה.";
    } else if (check <= until) {
      status = "מוגנת: אסור לפטר או לתת הודעה בלי היתר";
      permit = "רק היתר מהממונה על חוק עבודת נשים, ורק אם הפיטורים לא קשורים ללידה או לחופשה, וגם העסק הפסיק לפעול או שהמעסיק פשט רגל.";
    } else {
      status = "תקופת ההגנה של 60 הימים הסתיימה";
      permit = "אחרי 60 הימים אין חובת היתר לפי חוק עבודת נשים. עדיין אסור לפטר בגלל הלידה, ההורות או החופשה.";
      notes.push("אם יצאת לחל\"ת מיד אחרי חופשת הלידה, בחרי באפשרות של חל\"ת. ההגנה נמשכת כל החל\"ת ועוד 60 ימים.");
    }
    untilText = `ההגנה אחרי חופשת הלידה נמשכת עד ${heDate(until)}.`;
    notes.push("אם החופשה הוארכה (לידה מוקדמת, אשפוז של האם או של התינוק), 60 הימים נספרים מסוף החופשה המעודכן.");
    notes.push("זמן ההודעה המוקדמת לא נספר בתוך 60 הימים. אסור לתת הודעה בתקופה הזו גם אם הפיטורים ייכנסו לתוקף אחריה.");
  } else if (situation === "unpaid") {
    until = addDays(unpaidEnd, C.afterUnpaidDays);
    rows.push(["חל\"ת אחרי חופשת לידה", "אסור לפטר או לתת הודעה בלי היתר", `עד ${heDate(unpaidEnd)}`]);
    rows.push(["60 ימים אחרי החל\"ת", "אסור לפטר או לתת הודעה בלי היתר", `עד ${heDate(until)}`]);
    steps.push(`סוף החל\"ת: ${heDate(unpaidEnd)}. 60 ימים אחריו: עד ${heDate(until)}.`);
    if (check <= until) {
      status = "מוגנת: אסור לפטר או לתת הודעה בלי היתר";
      permit = "רק היתר מהממונה על חוק עבודת נשים, ורק אם היא משתכנעת שהפיטורים לא קשורים ללידה או לחופשה.";
    } else {
      status = "תקופת ההגנה אחרי החל\"ת הסתיימה";
      permit = "אחרי 60 הימים אין חובת היתר לפי חוק עבודת נשים. עדיין אסור לפטר בגלל הלידה או ההורות.";
    }
    untilText = `ההגנה נמשכת כל החל\"ת ועד ${heDate(until)}.`;
  } else {
    const absent = yes(inputs.fertility_absent);
    if (absent) {
      until = addDays(fertDate, C.fertilityDays);
      rows.push(["טיפולי פוריות עם היעדרות", "אסור לפטר בלי היתר, בלי תלות בוותק", `תקופת הטיפולים ועד ${heDate(until)}`]);
      steps.push(`יום ההיעדרות האחרון: ${heDate(fertDate)}. 150 ימים אחריו: ${heDate(until)}.`);
      if (check <= until) {
        status = "מוגנ/ת: אסור לפטר בלי היתר";
      } else {
        status = "עברו 150 ימים מיום ההיעדרות האחרון";
      }
      untilText = `ההגנה נמשכת בתקופת הטיפולים ועד ${heDate(until)}, 150 ימים אחרי יום ההיעדרות האחרון. היעדרות נוספת מאריכה אותה.`;
      notes.push("תנאים להגנה בהיעדרות: הודעה מראש למעסיק עם אישור רפואי, טיפולים לכל היותר לשתי לידות, ויום ההיעדרות הראשון לפני פחות משנתיים.");
    } else {
      const ongoing = yes(inputs.fertility_ongoing);
      const minEnd = addDays(fertDate, C.fertilityDays);
      if (months < C.pregnancyMonths) {
        status = "אין הגנה מיוחדת בלי היעדרות, כי הוותק קצר מ-6 חודשים";
        permit = "בלי היעדרות, ההגנה חלה רק מ-6 חודשי ותק. אם נעדרת בגלל הטיפולים, בחר/י באפשרות של היעדרות.";
        untilText = `6 חודשי ותק יושלמו ב-${heDate(addMonths(start, C.pregnancyMonths))}.`;
      } else {
        if (ongoing) {
          status = "מוגנ/ת: אסור לפטר בלי היתר";
          untilText = `ההגנה נמשכת כל עוד הטיפולים נמשכים, ולפחות עד ${heDate(minEnd)} (150 ימים מתחילתם).`;
          until = check > minEnd ? null : minEnd;
        } else {
          until = minEnd;
          status = check <= minEnd ? "מוגנ/ת: אסור לפטר בלי היתר" : "ייתכן שתקופת ההגנה הסתיימה";
          untilText = `ההגנה נמשכת כל תקופת הטיפולים או 150 ימים מתחילתם (${heDate(minEnd)}), לפי המאוחר.`;
        }
      }
      rows.push(["טיפולי פוריות בלי היעדרות", "אסור לפטר בלי היתר, אם יש ותק של 6 חודשים", `כל תקופת הטיפולים, ולפחות עד ${heDate(minEnd)}`]);
      notes.push(`בלי היעדרות צריך להודיע למעסיק על הטיפולים בתוך ${C.fertilityNotifyWorkDays} ימי עבודה מקבלת הודעת הפיטורים (או מהפיטורים אם לא הייתה הודעה), ולהמציא אישור רפואי בתוך ${C.fertilityCertDays} ימים.`);
    }
    if (!permit) permit = "רק היתר מהממונה על חוק עבודת נשים. ההיתר לא יינתן אם הפיטורים קשורים לטיפולים או להיעדרות בגללם.";
    notes.push("ההגנה בטיפולי פוריות חלה על עובדת ועל עובד שעוברים את הטיפולים בעצמם, ולא על בן או בת הזוג.");
  }

  // חוזה לתקופה קצובה
  const contract = inputs.contract || "open";
  if (contract === "fixed_short") {
    notes.unshift("חוזה לתקופה קצובה של פחות מ-12 חודשים שאינו המשך של העסקה קודמת: אי חידוש החוזה בסופו לא נחשב פיטורים לפי חוק עבודת נשים, ולכן לא צריך היתר. פיטורים לפני סוף החוזה עדיין מוגנים.");
    status = `${status} (שימו לב: בסיום חוזה קצוב קצר ייתכן שאין הגנה)`;
  } else if (contract === "fixed_long") {
    notes.push("בחוזה לתקופה קצובה של 12 חודשים ומעלה, או קצר יותר שהוא המשך של העסקה קודמת, אי חידוש החוזה נחשב פיטורים, וחלה ההגנה.");
  }

  notes.push("גם קיצוץ בהיקף המשרה או בשכר בתקופות המוגנות מותר רק בהיתר.");
  notes.push("פיטורים בלי היתר בטלים מעיקרם. אפשר לפנות למעסיק בכתב, להגיש תלונה ליחידה לאכיפת דיני עבודה במשרד העבודה, ולהגיש תביעה לבית הדין האזורי לעבודה. כדאי לפעול מהר ולהתייעץ עם עורך דין לדיני עבודה.");
  notes.push("החישוב כללי ואינו ייעוץ משפטי.");

  if (until) steps.push(`סוף תקופת ההגנה לפי הנתונים: ${heDate(until)}.`);

  return {
    outputs: {
      status,
      protected_until: until ? iso(until) : null,
      until_text: untilText,
      permit,
      seniority: seniorityText,
      periods_table: { head: ["תקופה", "מה הכלל", "עד מתי"], rows },
    },
    steps,
    notes,
  };
}

export default compute;
