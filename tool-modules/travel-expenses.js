// מחשבון החזר הוצאות נסיעה לעובד - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 23.12.2026, ראו travel-expenses.json): דפי כל זכות וצו ההרחבה משנת 2000 באתר gov.il.
// תקרה: 22.60 ₪ ליום עבודה (מ-1.2.2016). בניין ושיפוצים, מעל 40 ק"מ בלי הסעה: 33.90 ₪, או הוצאות בפועל לפי הסיכום.
// ההחזר: הזול מבין עלות יומית כפול ימי עבודה לבין הסדר חודשי. הסעה לכיוון אחד: עד מחצית (סעיף 6 להסכם שהורחב).
// יום בלי תחבורה ציבורית: עלות בפועל עד התקרה, גם אם שולם החזר חודשי.

export const CONFIG = { cap: 22.6, capConstruction: 33.9, oneWayShare: 0.5 };

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const ils = (x) => r2(x).toLocaleString("he-IL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " ₪";
const daysText = (n) => (n === 1 ? "יום אחד" : n === 2 ? "יומיים" : `${n} ימים`);
const GENERAL = "הבדיקה כללית ואינה ייעוץ משפטי. הסכם קיבוצי, חוזה או נוהג במקום העבודה יכולים לתת יותר.";

export function compute(inputs = {}) {
  const errors = [];
  const need = inputs.need;
  if (!["yes", "near", "near_need", "free", "shuttle"].includes(need)) return { outputs: {}, steps: [], errors: ["יש לבחור איך מגיעים לעבודה."] };

  if (need === "near" || need === "free" || need === "shuttle") {
    const text = {
      near: ["בדרך כלל אין זכאות להחזר נסיעות", "מי שגר במרחק של פחות מ-500 מטר מהעבודה נחשב ברוב המקרים כמי שלא צריך תחבורה. אם יש סיבה מיוחדת, למשל קושי בהליכה, אפשר להוכיח צורך ולבחור באפשרות המתאימה."],
      free: ["בדרך כלל אין זכאות להחזר נסיעות", "מי שפטור מתשלום בתחבורה הציבורית, למשל מגיל 67, לא זכאי להחזר על הנסיעות האלה."],
      shuttle: ["אין החזר על ימים עם הסעה לשני הכיוונים", "ההחזר לא משולם למי שמוסע לעבודה וממנה על חשבון המעסיק. אם ההסעה היא רק בחלק מהימים או רק לכיוון אחד, בחרו באפשרות הראשונה והזינו את הימים בהתאם."],
    }[need];
    const notes = [];
    if (need === "free") notes.push("אם נדרשת לעבוד ביום שאין בו תחבורה ציבורית ושילמת על הנסיעה, כדאי לבדוק את הזכאות לאותו יום בנפרד.");
    notes.push(GENERAL);
    return { outputs: { status: text[0], reason: text[1] }, steps: [], notes };
  }

  const num = (id, label, max, whole) => {
    if (!has(inputs[id])) return null;
    const v = Number(inputs[id]);
    if (!Number.isFinite(v) || v < 0 || v > max || (whole && !Number.isInteger(v))) { errors.push(`${label}: יש להזין מספר${whole ? " שלם" : ""} בין 0 ל-${max}.`); return null; }
    return v;
  };
  const days = num("days", "ימי עבודה עם נסיעה לשני הכיוונים", 31, true) ?? 0;
  const oneWay = num("days_one_way", "ימים עם הסעה לכיוון אחד", 31, true) ?? 0;
  const noPt = num("days_no_transport", "ימים בלי תחבורה ציבורית", 31, true) ?? 0;
  const fare = num("daily_fare", "עלות הנסיעה ליום", 1000);
  const pass = num("monthly_pass", "מחיר ההסדר החודשי", 5000);
  const noPtCost = num("no_transport_cost", "עלות נסיעה ביום בלי תחבורה ציבורית", 5000);
  const paid = num("paid", "הסכום ששולם בתלוש", 100000);
  if (!errors.length) {
    if (days + oneWay + noPt === 0) errors.push("יש להזין לפחות יום עבודה אחד.");
    else if (days + oneWay + noPt > 31) errors.push("סך הימים גדול מ-31. כל יום נספר פעם אחת בלבד.");
    if (days + oneWay > 0 && !fare) errors.push("יש להזין את עלות הנסיעה ליום בתחבורה ציבורית, הלוך ושוב.");
    if (noPt > 0 && !noPtCost) errors.push("יש להזין כמה עלתה הנסיעה ביום בלי תחבורה ציבורית.");
  }
  if (errors.length) return { outputs: {}, steps: [], errors };

  const construction = inputs.sector === "construction_far";
  const cap = construction ? CONFIG.capConstruction : CONFIG.cap;
  const steps = [`התקרה: ${ils(cap)} ליום עבודה.`];
  const notes = [];
  const outputs = {};
  let regular = 0;

  if (days + oneWay > 0) {
    const daily = Math.min(fare, cap);
    outputs.daily = daily;
    steps.push(fare > cap ? `עלות הנסיעה ${ils(fare)} ליום גבוהה מהתקרה, ולכן מחשבים לפי ${ils(cap)}.` : `עלות הנסיעה ליום: ${ils(fare)}, בתוך התקרה.`);
    regular = r2(days * daily + oneWay * daily * CONFIG.oneWayShare);
    if (days) steps.push(`${daysText(days)} עם נסיעה לשני הכיוונים: ${ils(days * daily)}.`);
    if (oneWay) steps.push(`${daysText(oneWay)} עם הסעה לכיוון אחד, לפי מחצית: ${ils(oneWay * daily * CONFIG.oneWayShare)}.`);
    outputs.by_days = regular;
    if (pass) {
      // כשבכל הימים יש הסעה לכיוון אחד, גם ההסדר החודשי נלקח עד מחציתו
      const passLimit = days === 0 ? r2(pass * CONFIG.oneWayShare) : pass;
      outputs.by_pass = passLimit;
      if (days === 0) steps.push(`יש הסעה לכיוון אחד בכל הימים, ולכן ההסדר החודשי נספר לפי מחצית: ${ils(passLimit)}.`);
      else if (oneWay) notes.push("בחודש שיש בו גם ימים מלאים וגם ימים עם הסעה לכיוון אחד, ההשוואה נעשתה למחיר המלא של ההסדר החודשי. הצו לא מפרט את המקרה הזה.");
      if (passLimit < regular) {
        steps.push(`ההסדר החודשי (${ils(passLimit)}) זול מהחישוב היומי (${ils(regular)}), ולכן המעסיק רשאי לשלם לפיו.`);
        outputs.method = "לפי הסדר חודשי, כי הוא זול יותר";
        regular = passLimit;
        notes.push("לפי פסיקה של בית הדין האזורי לעבודה, כשמשלמים לפי הסדר חודשי אין להפחית ממנו חלק יחסי בגלל ימי היעדרות. אין בזה עדיין פסיקה מחייבת של בית הדין הארצי.");
      } else {
        steps.push(`החישוב היומי (${ils(regular)}) לא גבוה מההסדר החודשי (${ils(passLimit)}), ולכן מחשבים לפי ימים.`);
        outputs.method = "לפי ימי עבודה בפועל";
      }
    } else {
      outputs.method = "לפי ימי עבודה בפועל";
      notes.push("לא הזנתם מחיר של הסדר חודשי (חופשי חודשי). אם הוא זול מהחישוב היומי, המעסיק רשאי לשלם לפיו, והסכום יהיה נמוך יותר.");
    }
  }

  let extra = 0;
  if (noPt) {
    extra = r2(noPt * Math.min(noPtCost, cap));
    outputs.extra = extra;
    steps.push(`${daysText(noPt)} בלי תחבורה ציבורית, עד ${ils(cap)} ליום: ${ils(extra)}. הסכום מתווסף גם כשמשלמים לפי הסדר חודשי.`);
  }
  const total = r2(regular + extra);
  outputs.total = total;
  steps.push(`סך הכול לחודש: ${ils(total)} ברוטו.`);

  if (paid !== null) {
    const gap = r2(total - paid);
    if (gap > 0) { outputs.gap = gap; outputs.gap_text = "שולם פחות מהאומדן. כדאי לבקש מהמעסיק הסבר בכתב על דרך החישוב."; }
    else outputs.gap_text = gap === 0 ? "הסכום ששולם זהה לאומדן." : "הסכום ששולם גבוה מהאומדן. ייתכן שיש לך הסכם טוב יותר.";
  }

  if (construction) notes.push("בבניין ובשיפוצים, במרחק של יותר מ-40 ק\"מ ובלי הסעה, אפשר גם לסכם עם המעסיק על החזר של ההוצאות בפועל לפי קבלות. מנופאים לא נכללים בכלל הזה.");
  notes.push("ימי מחלה, חופשה ועבודה מהבית לא נספרים.");
  notes.push("מחירי הנסיעה משתנים. הזינו את המחיר שהיה בתוקף בחודש שבודקים, אחרי ההנחה שמגיעה לך.");
  notes.push(GENERAL);
  return { outputs, steps, notes };
}

export default compute;
