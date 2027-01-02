// מחשבון הגנה מפיטורים במילואים - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 22.12.2026, ראו reserve-dismissal-protection.json):
// חוק החיילים המשוחררים (החזרה לעבודה), התש"ט-1949, סעיפים 41א ו-41א2, לפי כל זכות ואתר משרד הביטחון:
//   אסור לפטר בגלל שירות מילואים, קריאה לשירות או שירות צפוי, בכל זמן.
//   בזמן השירות: פיטורים מכל סיבה רק בהיתר של ועדת התעסוקה במשרד הביטחון.
//   שירות של יותר מיומיים רצופים: גם 30 ימים אחרי השירות, רק בהיתר של ועדת התעסוקה.
//   ימי המילואים ו-30 הימים שאחריהם לא נספרים בהודעה המוקדמת.
//   ועדת התעסוקה: החזרה לעבודה או פיצוי של 5 משכורות (או סכום אחר מטעמים מיוחדים). ערעור: 20 ימים.
// צו הרחבה (ילקוט הפרסומים 14498, 29.4.2026): 60 ימי מילואים מצטברים בשנה קלנדרית, מתוכם 7 רצופים לפחות
//   -> 30 ימי הגנה נוספים (ימים 31 עד 60), באישור ועדת פיקוח במשרד העבודה. חל על פיטורים מיום פרסום הצו.
//   לא חל על מי שחל עליו ההסכם הקיבוצי במגזר הציבורי מ-26.3.2026.
// בן או בת זוג, או הורה נוסף של הילד: אסור לפטר בגלל שירות המילואים (סעיף 41א2).

export const CONFIG = {
  minConsecutive: 3, // יותר מיומיים רצופים
  afterDays: 30,
  extraDays: 30,
  yearDays: 60,
  yearConsecutive: 7,
  orderDate: "2026-04-29",
  compensationSalaries: 5,
  appealDays: 20,
  committeeDecisionDays: 14,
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
const daysText = (n) => (n === 1 ? "יום אחד" : n === 2 ? "יומיים" : `${n} ימים`);
const GENERAL = "החישוב כללי ואינו ייעוץ משפטי.";

export function compute(inputs = {}) {
  const C = CONFIG;
  const errors = [];
  const who = inputs.who === "partner" ? "partner" : "self";
  const read = (id, label) => {
    if (!has(inputs[id])) return null;
    const d = parseDate(inputs[id]);
    if (!d) errors.push(`${label} אינו תקין.`);
    return d;
  };
  const start = read("service_start", "תאריך תחילת השירות");
  const end = read("service_end", "תאריך סיום השירות");
  let check = read("check_date", "תאריך ההודעה על הפיטורים");
  const notice = read("notice_date", "תאריך ההודעה המוקדמת");
  if (!has(inputs.check_date)) {
    const n = new Date();
    check = new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
  }
  const num = (id, label, max) => {
    if (!has(inputs[id])) return null;
    const v = Number(inputs[id]);
    if (!Number.isFinite(v) || v < 0 || v > max) { errors.push(`${label} אינו תקין.`); return null; }
    return v;
  };
  const salary = num("salary", "השכר החודשי", 10000000);

  if (who === "partner") {
    if (errors.length) return { outputs: {}, steps: [], errors };
    return {
      outputs: {
        status: "אסור לפטר אותך בגלל המילואים של בן או בת הזוג, או של ההורה הנוסף של הילד",
        permit: "אין היתר לפיטורים בגלל המילואים. פיטורים מסיבה אחרת לגמרי נבדקים לפי הנסיבות.",
        periods_table: { head: ["מצב", "מה הכלל", "עד מתי"], rows: [
          ["בן או בת הזוג במילואים, נקראו לשירות או צפויים לשרת", "אסור לפטר בגלל השירות", "בלי הגבלת זמן"],
          ["ההורה הנוסף של הילד במילואים (ילד עד גיל 14, או עד גיל 21 עם צרכים מיוחדים)", "אסור לפטר בגלל השירות", "בלי הגבלת זמן"],
        ] },
      },
      steps: ["נבדק הכלל לבני זוג ולהורים לפי סעיף 41א2 לחוק החיילים המשוחררים (החזרה לעבודה). הכלל הזה לא תלוי בתאריכים."],
      notes: [
        "אסור גם להפלות בקבלה לעבודה או בתנאי העבודה בגלל שירות המילואים של בן או בת הזוג.",
        "בתקופות חירום היו גם הוראות זמניות שדרשו היתר לפיטורי בני זוג, ולפעמים הודעה מהירה למעסיק. המחשבון לא בודק אם הן בתוקף היום. כדאי לברר מיד עם קבלת ההודעה על הפיטורים.",
        "תביעה של בן או בת זוג מוגשת לבית הדין האזורי לעבודה. אפשר לבקש החזרה לעבודה או פיצוי.",
        GENERAL,
      ],
    };
  }

  const yearDays = num("year_days", "מספר ימי המילואים בשנה", 366);
  if (!start && !errors.length) errors.push("יש להזין את תאריך תחילת שירות המילואים.");
  if (start && end && end < start) errors.push("תאריך סיום השירות מוקדם מתאריך ההתחלה. בדקו את התאריכים.");
  const noticeDays = num("notice_days", "אורך ההודעה המוקדמת", 366);
  if (noticeDays !== null && !Number.isInteger(noticeDays)) errors.push("אורך ההודעה המוקדמת צריך להיות מספר ימים שלם.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];
  const rows = [];
  const isPublic = inputs.sector === "public";
  const len = end ? diffDays(start, end) + 1 : null;
  // בלי תאריך סיום: האורך עד יום הבדיקה, אם השירות כבר התחיל
  const lenSoFar = len !== null ? len : check >= start ? diffDays(start, check) + 1 : 0;
  const overTwo = lenSoFar >= C.minConsecutive;
  const total = Math.max(yearDays === null ? 0 : yearDays, lenSoFar);
  const seven = lenSoFar >= C.yearConsecutive || yes(inputs.seven_consecutive);
  const long = total >= C.yearDays && seven;
  const extended = long && overTwo && !isPublic;

  const day30 = end ? addDays(end, C.afterDays) : null;
  const day60 = end ? addDays(end, C.afterDays + C.extraDays) : null;
  const orderDate = parseDate(C.orderDate);
  // הצו חל על פיטורים מיום הפרסום. תקופה שהסתיימה לפניו לא נבדקת.
  const extOk = extended && (!day60 || day60 >= orderDate);

  const day31 = day30 ? addDays(day30, 1) : null;
  const extFrom = day31 && day31 < orderDate ? orderDate : day31;

  if (len !== null) steps.push(`השירות: מ-${heDate(start)} עד ${heDate(end)}, ${daysText(len)}.`);
  else steps.push(`השירות מתחיל ב-${heDate(start)}. לא הוזן תאריך סיום.`);
  steps.push(`תאריך ההודעה על הפיטורים או הבדיקה: ${heDate(check)}.`);

  const until = end ? (extOk ? day60 : overTwo ? day30 : end) : null;
  const EMP = "היתר מוועדת התעסוקה במשרד הביטחון. גם עם היתר, אסור לפטר בגלל המילואים.";
  let status, permit;
  if (check < start) {
    status = "השירות עוד לא התחיל: אסור לפטר בגלל המילואים או הקריאה לשירות";
    permit = "אין היתר לפיטורים בגלל המילואים. מיום תחילת השירות צריך היתר מוועדת התעסוקה לפיטורים מכל סיבה.";
  } else if (!end || check <= end) {
    status = "יש הגנה: אסור לפטר בזמן המילואים בלי היתר";
    permit = EMP;
  } else if (!overTwo) {
    status = "אין חובת היתר אחרי שירות של עד יומיים, אבל אסור לפטר בגלל המילואים";
    permit = "אין צורך בהיתר אחרי סוף השירות. עדיין אסור לפטר בגלל השירות.";
  } else if (check <= day30) {
    status = "יש הגנה: אסור לפטר בלי היתר";
    permit = EMP;
  } else if (check <= day60 && extended && check >= orderDate) {
    status = "יש הגנה מורחבת: אסור לפטר בלי אישור";
    permit = "אישור מוועדת הפיקוח במשרד העבודה, רק מטעמים מיוחדים ולא בגלל המילואים.";
  } else {
    status = "תקופת ההיתר הסתיימה, אבל עדיין אסור לפטר בגלל המילואים";
    permit = "לפי הנתונים שהוזנו אין חובת היתר ביום הזה. פיטורים בגלל המילואים אסורים בכל זמן.";
    if (check <= day60) {
      if (long && isPublic) notes.push("במגזר הציבורי יש הסכם קיבוצי נפרד מ-26.3.2026. ייתכן שהוא נותן הגנה נוספת אחרי 30 הימים. בדקו עם ועד העובדים או ההסתדרות.");
      else if (extended) notes.push("ההגנה המורחבת לפי צו ההרחבה הנוכחי חלה על פיטורים מ-29.4.2026. לפני כן היו הסדרים אחרים, שהמחשבון לא בודק.");
      else if (yearDays === null) notes.push(`לא הזנתם כמה ימי מילואים עשיתם השנה. אם היו ${C.yearDays} ימים ומעלה, ומתוכם ${C.yearConsecutive} רצופים, ייתכן שיש הגנה עד ${heDate(day60)}.`);
    }
  }

  rows.push(["בכל זמן", "אסור לפטר בגלל המילואים, הקריאה לשירות או שירות צפוי", "בלי הגבלת זמן"]);
  rows.push(["בזמן השירות", "פיטורים מכל סיבה רק בהיתר של ועדת התעסוקה", end ? `עד ${heDate(end)}` : "עד סוף השירות"]);
  if (overTwo || !end) rows.push([`${C.afterDays} ימים אחרי השירות (אם היה יותר מיומיים רצופים)`, "רק בהיתר של ועדת התעסוקה", end ? `עד ${heDate(day30)}` : `${C.afterDays} ימים מסוף השירות`]);
  if (extOk) rows.push(["ימים 31 עד 60 אחרי השירות", "רק באישור ועדת הפיקוח במשרד העבודה", end ? `עד ${heDate(day60)}` : "60 ימים מסוף השירות"]);

  if (len !== null && !overTwo) steps.push("השירות היה עד יומיים רצופים, ולכן אין 30 ימי הגנה אחריו.");
  else if (end) steps.push(`יותר מיומיים רצופים: ${C.afterDays} ימים אחרי סוף השירות, עד ${heDate(day30)}.`);
  if (long) {
    steps.push(`לפחות ${C.yearDays} ימי מילואים בשנה, ומתוכם ${C.yearConsecutive} רצופים: התנאים של צו ההרחבה מתקיימים לפי הנתונים.`);
    if (extOk && end) steps.push(`${C.extraDays} ימים נוספים, עד ${heDate(day60)}.`);
  } else if (total >= C.yearDays) {
    notes.push(`יש ${C.yearDays} ימי מילואים ומעלה, אבל לא סומן שמתוכם היו ${C.yearConsecutive} ימים רצופים. בלי זה ההגנה המורחבת לא חלה.`);
  }

  const untilText = !end
    ? "ההגנה נמשכת כל השירות. אחרי יותר מיומיים רצופים היא נמשכת גם 30 ימים אחריו. הזינו את תאריך הסיום כדי לקבל תאריך."
    : extOk
      ? `עד ${heDate(day30)} צריך היתר מוועדת התעסוקה. מ-${heDate(extFrom)} ועד ${heDate(day60)} צריך אישור מוועדת הפיקוח.`
      : overTwo ? `עד ${heDate(day30)}, ${C.afterDays} ימים אחרי סוף השירות.` : `עד סוף השירות, ${heDate(end)}.`;

  // הודעה מוקדמת שניתנה לפני השירות
  const outputs = { status, protected_until: until ? iso(until) : null, until_text: untilText, permit };
  if (notice && noticeDays) {
    const plain = addDays(notice, noticeDays);
    if (notice >= start) {
      const inWindow = !until || notice <= until;
      outputs.notice_text = inWindow
        ? "ההודעה ניתנה בזמן השירות או בתקופת ההגנה. בלי היתר, אסור היה לתת אותה."
        : `ההודעה ניתנה אחרי תקופת ההגנה, ולכן השירות לא מאריך אותה. היא מסתיימת ב-${heDate(plain)}.`;
    } else if (plain < start) {
      outputs.notice_text = `ההודעה המוקדמת הסתיימה ב-${heDate(plain)}, לפני תחילת השירות.`;
    } else if (!end) {
      outputs.notice_text = "ההודעה המוקדמת נעצרת ביום תחילת השירות. הזינו את תאריך הסיום כדי לחשב מתי היא מסתיימת.";
    } else if (!overTwo) {
      outputs.notice_text = "ימי המילואים לא נספרים בהודעה המוקדמת. בשירות של עד יומיים כדאי לבדוק את החישוב המדויק עם איש מקצוע.";
    } else {
      const left = noticeDays - (diffDays(notice, start) - 1);
      const newEnd = addDays(day30, left);
      outputs.notice_text = `ההודעה נעצרת בתחילת השירות וממשיכה אחרי ${heDate(day30)}. נשארו ${daysText(left)}, והיא מסתיימת ב-${heDate(newEnd)} (בלי המילואים: ${heDate(plain)}).`;
      steps.push(`הודעה מוקדמת של ${daysText(noticeDays)} מ-${heDate(notice)}: ימי המילואים (${len}) ו-${C.afterDays} הימים שאחריהם לא נספרים.`);
      if (extOk) notes.push("בחישוב ההודעה המוקדמת לא נספרו 30 הימים שאחרי השירות. המקורות שנבדקו לא מפרטים אם גם ימים 31 עד 60 לא נספרים.");
    }
  } else if (notice || noticeDays) {
    notes.push("כדי לחשב את ההודעה המוקדמת צריך להזין גם את תאריך ההודעה וגם את מספר הימים.");
  }
  if (salary) {
    outputs.compensation = salary * C.compensationSalaries;
    notes.push("סכום הפיצוי הוא אומדן לפי 5 משכורות. ועדת התעסוקה יכולה לקבוע סכום אחר מטעמים מיוחדים, או להורות על חזרה לעבודה. הפיצוי אינו אוטומטי.");
  }
  outputs.periods_table = { head: ["תקופה", "מה הכלל", "עד מתי"], rows };

  notes.push("גם קיצוץ בהיקף המשרה או בשכר והוצאה לחל\"ת מוגבלים בזמן השירות ואחריו. יש חריגים, ולכן כדאי לבדוק כל מקרה לגופו.");
  notes.push("אם היו כמה תקופות שירות, הזינו את האחרונה. שירות חדש של יותר מיומיים רצופים פותח תקופת הגנה חדשה.");
  notes.push(`פוטרת בלי היתר? אפשר לתבוע בוועדת התעסוקה במשרד הביטחון. ערעור על החלטה שלה מוגש לבית הדין האזורי לעבודה בתוך ${C.appealDays} ימים מיום שנמסרה.`);
  notes.push(GENERAL);
  return { outputs, steps, notes };
}

export default compute;
