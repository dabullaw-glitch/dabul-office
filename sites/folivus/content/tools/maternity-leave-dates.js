// מחשבון תאריכי חופשת לידה (תקופת לידה והורות) - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 26.12.2026, ראו maternity-leave-dates.json):
// חוק עבודת נשים, סעיף 6(ב): 26 שבועות (עד 7 מהם לפני הלידה), קיצור עד 15 שבועות לפחות. פחות מ-12 חודשי ותק: 15 שבועות.
// 6(ב1): אשפוז היולדת מעל שבועיים, עד 4 שבועות. 6(ג): 3 שבועות לכל ילד נוסף. 6(ד): אשפוז התינוק מעל שבועיים, עד 20 שבועות.
// 6(ד3): פעוט עם מוגבלות מורכבת, 5 שבועות. 6(ד2): הארכות אשפוז ומוגבלות יחד עד 20 שבועות.
// 6(ח): בן זוג יכול להחליף אחרי 6 השבועות הראשונים שאחרי הלידה.
// 7(ד): חל"ת של רבע ממספר חודשי העבודה (חודש חלקי לא נספר), עד 12 חודשים מהלידה, פחות השבועות שמעל 15 (בתוספת הארכות).
// 7(ג)(3): שעת הורות, 4 חודשים מתום תקופת הלידה וההורות. 9(ג)(1א), 9(ג)(2): 60 ימי הגנה מפיטורים.

export const CONFIG = {
  fullWeeks: 26,
  minWeeks: 15,
  seniorityMonths: 12,
  maxWeeksBefore: 7,
  extraChildWeeks: 3,
  extraChildPaidWeeksShort: 2,
  hospitalMinDays: 15, // אשפוז העולה על שבועיים
  motherMaxDays: 28,
  babyMaxDays: 140,
  disabilityDays: 35,
  combinedMaxDays: 140,
  partnerFromDays: 42,
  parentingMonths: 4,
  protectionDays: 60,
  shortenNoticeDays: 21,
  unpaidReturnNoticeDays: 28,
  declarationDays: 21,
};

const C = CONFIG;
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
const diffDays = (a, b) => Math.round((b - a) / 86400000);
const minDate = (a, b) => (a <= b ? a : b);
function addMonths(d, n) {
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, Math.min(d.getUTCDate(), last)));
}
function fullMonths(a, b) {
  let n = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
  while (n > 0 && addMonths(a, n) > b) n--;
  return Math.max(0, n);
}
function weeksText(days) {
  const w = Math.floor(days / 7);
  const r = days % 7;
  const dd = r === 1 ? "יום אחד" : `${r} ימים`;
  if (!w) return dd;
  const ww = w === 1 ? "שבוע אחד" : `${w} שבועות`;
  return r ? `${ww} ו-${dd}` : ww;
}

export function compute(inputs = {}) {
  const errors = [];
  const birth = parseDate(inputs.birth_date);
  const start = has(inputs.leave_start) ? parseDate(inputs.leave_start) : birth;
  const work = parseDate(inputs.work_start);
  const planned = has(inputs.planned_return) ? parseDate(inputs.planned_return) : null;
  const babies = has(inputs.babies) ? Number(inputs.babies) : 1;
  const babyHosp = has(inputs.baby_hospital_days) ? Number(inputs.baby_hospital_days) : 0;
  const motherHosp = has(inputs.mother_hospital_days) ? Number(inputs.mother_hospital_days) : 0;
  const track = has(inputs.paid_track) ? String(inputs.paid_track) : "";
  const fullTime = has(inputs.full_time) ? String(inputs.full_time) : "";

  if (!birth) errors.push("יש להזין את תאריך הלידה, או את התאריך המשוער.");
  if (!work) errors.push("יש להזין את תאריך תחילת העבודה אצל המעסיק.");
  if (has(inputs.leave_start) && !start) errors.push("תאריך תחילת החופשה אינו תקין.");
  if (has(inputs.planned_return) && !planned) errors.push("תאריך החזרה המתוכנן אינו תקין.");
  if (birth && start && start > birth) errors.push("החופשה מתחילה ביום הלידה או לפניו. בדקו את תאריך תחילת החופשה.");
  if (birth && start && diffDays(start, birth) > 100) errors.push("תאריך תחילת החופשה מוקדם מדי ביחס ללידה. אפשר להתחיל עד 7 שבועות לפני יום הלידה המשוער.");
  if (work && start && work > start) errors.push("תאריך תחילת העבודה מאוחר מתחילת החופשה.");
  if (planned && birth && planned <= birth) errors.push("תאריך החזרה המתוכנן צריך להיות אחרי הלידה.");
  if (!Number.isInteger(babies) || babies < 1 || babies > 8) errors.push("מספר התינוקות צריך להיות מספר שלם, 1 או יותר.");
  if (!Number.isInteger(babyHosp) || babyHosp < 0 || babyHosp > 400) errors.push("ימי האשפוז של התינוק צריכים להיות מספר שלם, 0 או יותר.");
  if (!Number.isInteger(motherHosp) || motherHosp < 0 || motherHosp > 400) errors.push("ימי האשפוז של היולדת צריכים להיות מספר שלם, 0 או יותר.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];
  const rows = [];

  // ותק והיקף החופשה הבסיסי
  const months = fullMonths(work, start);
  const senior = months >= C.seniorityMonths;
  const baseDays = (senior ? C.fullWeeks : C.minWeeks) * 7;
  steps.push(`ותק מלא אצל המעסיק עד תחילת החופשה: ${months} חודשים. ${senior ? "12 חודשים לפחות, ולכן החופשה הבסיסית היא 26 שבועות." : "פחות מ-12 חודשים, ולכן החופשה הבסיסית היא 15 שבועות."}`);

  // הארכות
  const twinsDays = (babies - 1) * C.extraChildWeeks * 7;
  if (twinsDays) steps.push(`לידה מרובה: ${C.extraChildWeeks} שבועות לכל תינוק נוסף, יחד ${weeksText(twinsDays)}.`);
  const babyExt = babyHosp >= C.hospitalMinDays ? Math.min(babyHosp, C.babyMaxDays) : 0;
  const motherExt = motherHosp >= C.hospitalMinDays ? Math.min(motherHosp, C.motherMaxDays) : 0;
  const disExt = yes(inputs.complex_disability) ? C.disabilityDays : 0;
  if (babyHosp > 0) steps.push(babyExt ? `אשפוז התינוק ${babyHosp} ימים: אפשר להאריך עד ${weeksText(babyExt)} (לכל היותר 20 שבועות).` : `אשפוז התינוק ${babyHosp} ימים: אין הארכה, כי נדרש אשפוז של יותר משבועיים.`);
  if (motherHosp > 0) steps.push(motherExt ? `אשפוז היולדת ${motherHosp} ימים: אפשר להאריך עד ${weeksText(motherExt)} (לכל היותר 4 שבועות).` : `אשפוז היולדת ${motherHosp} ימים: אין הארכה, כי נדרש אשפוז של יותר משבועיים.`);
  if (disExt) steps.push("פעוט עם מוגבלות מורכבת שהוכר בתוך תקופת החופשה: 5 שבועות נוספים.");
  const rawExt = babyExt + motherExt + disExt;
  const capExt = Math.min(rawExt, C.combinedMaxDays);
  if (rawExt > capExt) steps.push("הארכות בשל אשפוז ומוגבלות מצטברות יחד עד 20 שבועות, ולכן הסכום הוגבל.");
  const ext = twinsDays + capExt;

  const totalDays = baseDays + ext;
  const legalReturn = addDays(start, totalDays);
  const minReturn = addDays(start, C.minWeeks * 7 + ext);
  steps.push(`החופשה נספרת מ-${heDate(start)}: ${weeksText(totalDays)}. היום האחרון: ${heDate(addDays(legalReturn, -1))}. יום אחרי החופשה: ${heDate(legalReturn)}.`);

  const before = diffDays(start, birth);
  if (before > C.maxWeeksBefore * 7) notes.push("החופשה התחילה יותר מ-7 שבועות לפני הלידה שהזנתם. החוק מודד את 7 השבועות מול יום הלידה המשוער. אם התחלתם לפני המועד הזה, או שהלידה התאחרה, בדקו את הספירה מול המעסיק וביטוח לאומי.");

  // חזרה בפועל
  let ret = legalReturn; // סוף חופשת הלידה בפועל
  let status = `חזרה אחרי מלוא החופשה: ${show(legalReturn)}`;
  let unpaidPlanned = false;
  if (planned) {
    if (planned < minReturn) {
      status = "התאריך שתכננתם מוקדם מהמותר";
      notes.push(`אי אפשר לקצר את החופשה לפחות מ-${weeksText(C.minWeeks * 7 + ext)}, ולכן יום החזרה המוקדם הוא ${heDate(minReturn)}. חריג: בן או בת הזוג יכולים להחליף אתכם בחלק מהחופשה, בתנאים שבחוק. לוח התאריכים חושב לפי מלוא החופשה.`);
    } else if (planned < legalReturn) {
      ret = planned;
      status = "קיצור חופשת הלידה, אפשרי לפי החוק";
    } else if (planned > legalReturn) {
      unpaidPlanned = true;
    }
  }

  // חל"ת
  const usedOver = senior ? Math.max(0, diffDays(start, ret) - ext - C.minWeeks * 7) : 0;
  const whole = Math.floor(months / 4);
  const fracDays = Math.round(((months % 4) / 4) * 30);
  const gross = addDays(addMonths(ret, whole), fracDays);
  const net = addDays(gross, -usedOver);
  const cap = addMonths(birth, 12);
  const unpaidUntil = minDate(net, cap); // יום אחרי סוף החל"ת
  const hasUnpaid = unpaidUntil > ret;
  steps.push(`חופשה ללא תשלום: רבע מ-${months} חודשי עבודה = ${months / 4} חודשים${usedOver ? `, פחות ${weeksText(usedOver)} של חופשת לידה מעל 15 השבועות${ext ? " וההארכות" : ""}` : ""}. ${hasUnpaid ? `אפשר עד ${heDate(addDays(unpaidUntil, -1))}${net > cap ? " (הוגבל לשנה מיום הלידה)" : ""}.` : "לפי החישוב לא נשארה תקופה."}`);

  let protectEnd = addDays(ret, C.protectionDays - 1);
  if (unpaidPlanned) {
    protectEnd = addDays(planned, C.protectionDays - 1);
    if (hasUnpaid && planned <= unpaidUntil) {
      status = "חזרה אחרי חופשה ללא תשלום, בתוך התקופה שהחוק מאפשר";
    } else {
      status = "חזרה מאוחרת מהתקופה שהחוק מאפשר, נדרשת הסכמת המעסיק";
      notes.push(`לפי החישוב, החופשה ללא תשלום שאינה תלויה בהסכמת המעסיק ${hasUnpaid ? `מסתיימת ב-${heDate(addDays(unpaidUntil, -1))}` : "לא עומדת לכם אחרי מלוא חופשת הלידה"}. להיעדרות נוספת סכמו עם המעסיק בכתב. ההגנה מפיטורים בחלק הנוסף עשויה להיות שונה, ולכן היא מחושבת כאן רק לפי התקופה שבחוק.`);
      protectEnd = addDays(hasUnpaid ? unpaidUntil : ret, C.protectionDays - 1);
    }
  }

  // לוח
  rows.push(["תחילת החופשה", "עד 7 שבועות לפני הלידה המשוערת", show(start)]);
  rows.push(["בן או בת הזוג יכולים להתחיל להחליף אתכם", "אחרי 6 השבועות הראשונים שאחרי הלידה, בתנאים שבחוק", show(addDays(birth, C.partnerFromDays))]);
  if (track === "15" || (track === "8" && !capExt)) {
    const pd = track === "15" ? C.minWeeks * 7 + ext : 56 + (babies - 1) * C.extraChildPaidWeeksShort * 7;
    rows.push(["היום האחרון של דמי הלידה, אם לא חזרתם קודם", weeksText(pd), show(addDays(start, pd - 1))]);
  } else if (track === "8") {
    notes.push("במסלול של 8 שבועות דמי לידה, עם אשפוז או מוגבלות, כדאי לברר מול ביטוח לאומי עד מתי משולמים דמי הלידה. המחשבון לא מציג לכך תאריך.");
  }
  if (senior) rows.push(["יום החזרה המוקדם בקיצור החופשה", `אחרי ${weeksText(C.minWeeks * 7 + ext)}`, show(minReturn)]);
  if (ret < legalReturn) {
    rows.push(["הודעה למעסיק על הקיצור", "המעסיק יכול לדחות את החזרה עד 3 שבועות מההודעה", `עד ${show(addDays(ret, -C.shortenNoticeDays))}`]);
    rows.push(["החזרה שתכננתם", "קיצור חופשה", show(ret)]);
  }
  rows.push(["היום שאחרי מלוא חופשת הלידה", weeksText(totalDays), show(legalReturn)]);
  rows.push(["סוף אפשרי של חופשה ללא תשלום ברצף", "רבע מתקופת העבודה, עד שנה מהלידה", hasUnpaid ? show(addDays(unpaidUntil, -1)) : "לא נשארה תקופה לפי החישוב"]);
  if (unpaidPlanned) {
    rows.push(["החזרה שתכננתם", "אחרי חופשה ללא תשלום", show(planned)]);
    notes.push("אם אתם רוצים לחזור מהחופשה ללא תשלום לפני המועד שסיכמתם, המעסיק לא יכול לדחות את החזרה מעבר ל-4 שבועות. כדאי להודיע לפחות 4 שבועות מראש.");
  }

  // שעת הורות
  const hourUntil = addMonths(ret, C.parentingMonths); // יום אחרי הסוף
  const hourFrom = unpaidPlanned ? planned : ret;
  let hour;
  if (fullTime === "no") {
    hour = "לא לפי הנתונים: נדרשת משרה מלאה או 174 שעות בחודש";
  } else if (hourFrom >= hourUntil) {
    hour = "לא נשארה: 4 החודשים מסתיימים לפני החזרה";
  } else {
    hour = `מ-${heDate(hourFrom)} עד ${heDate(addDays(hourUntil, -1))}`;
    if (fullTime !== "yes") notes.push("שעת הורות מגיעה למי שעובדת במשרה מלאה כנהוג במקום העבודה, או 174 שעות בחודש לפחות.");
    rows.push(["הצהרה למעסיקים, אם מחלקים את שעת ההורות עם בן או בת הזוג", "21 ימים לפני סוף חופשת הלידה", `עד ${show(addDays(ret, -C.declarationDays))}`]);
  }
  rows.push(["שעת הורות, שעה ביום בלי ניכוי משכר", "4 חודשים מסוף חופשת הלידה", hour]);
  steps.push(`שעת הורות: 4 חודשים מ-${heDate(ret)}, כלומר עד ${heDate(addDays(hourUntil, -1))}. חופשה ללא תשלום לא מאריכה את התקופה.`);

  rows.push(["סוף 60 ימי ההגנה מפיטורים", unpaidPlanned ? "60 ימים אחרי החופשה ללא תשלום" : "60 ימים אחרי חופשת הלידה", `${show(protectEnd)}`]);
  steps.push(`הגנה מפיטורים: 60 ימים אחרי סוף ${unpaidPlanned ? "ההיעדרות" : "החופשה"}, עד ${heDate(protectEnd)}.`);

  // הערות
  if (senior && addMonths(work, C.seniorityMonths + 1) > start) notes.push("הוותק שלכם קרוב ל-12 חודשים. המחשבון מודד אותו ביום תחילת החופשה. כדאי לוודא את הספירה מול המעסיק.");
  if (!senior && months >= C.seniorityMonths - 2) notes.push("הוותק שלכם קרוב ל-12 חודשים. המחשבון מודד אותו ביום תחילת החופשה, ואם תתחילו אותה מאוחר יותר התוצאה יכולה להשתנות.");
  if (capExt) notes.push("הארכה בשל אשפוז מותנית בהודעה למעסיק לפי הכללים. במקום להאריך אפשר לפעמים לפצל את החופשה. שמרו את אישורי האשפוז.");
  if (hasUnpaid) notes.push("המחשבון סופר לחופשה ללא תשלום רק חודשי עבודה מלאים עד תחילת חופשת הלידה, וחלק של חודש בתוצאה מחושב לפי 30 ימים. סכמו את התאריך עם המעסיק בכתב.");
  if (!track) notes.push("דמי הלידה מביטוח לאומי משולמים רק על חלק מהחופשה, לרוב 15 או 8 שבועות. בחרו את תקופת הזכאות כדי לראות את התאריך.");
  notes.push("יש הוראות זמניות שלפיהן ימי חל\"ת מסוימים לא נספרים ב-60 ימי ההגנה, ואז ההגנה ארוכה יותר.");
  notes.push("אם תאריך יוצא בשבת או בחג, החזרה בפועל היא ביום העבודה הבא. המידע כללי ואינו ייעוץ משפטי.");

  return {
    outputs: {
      return_date: iso(legalReturn),
      leave_length: weeksText(totalDays),
      status,
      unpaid_until: hasUnpaid ? `עד ${show(addDays(unpaidUntil, -1))}` : "לא נשארה תקופה לפי החישוב",
      parenting_hour: hour,
      calendar_table: { head: ["מה", "כלל", "תאריך"], rows },
    },
    steps,
    notes,
  };
}

export default compute;
