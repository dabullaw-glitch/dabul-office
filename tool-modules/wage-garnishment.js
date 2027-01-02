// מחשבון עיקול משכורת: כמה כסף מוגן מעיקול - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 25.12.2026, ראו wage-garnishment.json): חוק הגנת השכר סעיף 8 (עותק באתר ביטוח לאומי), סכומי הבטחת הכנסה בטור של גיל 55 ומעלה
// (ביטוח לאומי, מ-1.1.2026), דף כל זכות (עודכן 11.5.2026) שממנו גם הסכומים היומיים, וסיכום פסיקה 225 של רשות האכיפה והגבייה (ינואר 2026).
// הכלל: מוגן הסכום לפי הרכב המשפחה, ואם הוא יותר מ-80% מהנטו - מוגנים 80%. הסעיף לא חל על חוב מזונות.
// שכר שכולו מתחת לסכום המוגן: לפי החלטות של רשמי הוצאה לפועל אין עיקול כלל. אין הלכה מחייבת.

export const CONFIG = {
  year: 2026,
  share: 0.8,
  bankDays: 30,
  families: {
    single: { label: "יחיד או יחידה", month: 2596, day: 103.82 },
    couple: { label: "בני זוג בלי ילדים", month: 3893, day: 155.73 },
    couple1: { label: "בני זוג עם ילד אחד", month: 4516, day: 180.65 },
    couple2: { label: "בני זוג עם שני ילדים או יותר", month: 5139, day: 205.56 },
    parent1: { label: "הורה עצמאי עם ילד אחד", month: 4250, day: 170.01 },
    parent2: { label: "הורה עצמאי עם שני ילדים או יותר", month: 5289, day: 211.54 },
  },
};

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const ils = (x) => r2(x).toLocaleString("he-IL", { maximumFractionDigits: 2 }) + " ₪";
const GENERAL = "החישוב כללי ואינו ייעוץ משפטי. מי שקובע במחלוקת הוא רשם ההוצאה לפועל או בית המשפט.";

const TABLE = {
  head: ["הרכב המשפחה", "מוגן בחודש", "מוגן ליום עבודה"],
  rows: Object.values(CONFIG.families).map((f) => [f.label, ils(f.month), ils(f.day)]),
};

export function compute(inputs = {}, now = new Date()) {
  const C = CONFIG;
  const errors = [];
  const fam = Object.hasOwn(C.families, String(inputs.family)) ? C.families[inputs.family] : null;
  const debt = inputs.debt;
  const kind = inputs.pay_type;
  const num = (id, label, max) => {
    if (!has(inputs[id])) return null;
    const v = Number(inputs[id]);
    if (!Number.isFinite(v) || v < 0 || v > max) { errors.push(`${label}: יש להזין מספר בין 0 ל-${max.toLocaleString("he-IL")}.`); return null; }
    return v;
  };
  if (!["regular", "alimony"].includes(debt)) errors.push("יש לבחור מה סוג החוב.");
  if (!["month", "day", "pension"].includes(kind)) errors.push("יש לבחור איך משולם השכר.");
  if (!fam) errors.push("יש לבחור את הרכב המשפחה.");
  const net = num("net", "סכום הנטו", 1000000);
  if (net === null && !errors.some((e) => e.startsWith("סכום הנטו"))) errors.push("יש להזין את סכום הנטו.");
  else if (net === 0) errors.push("סכום הנטו צריך להיות גדול מאפס.");
  const taken = num("taken", "הסכום שעוקל", 1000000);
  if (errors.length) return { outputs: {}, steps: [], errors };

  const daily = kind === "day";
  const per = daily ? "ליום" : "לחודש";
  const word = kind === "pension" ? "הקצבה" : "השכר";
  const outputs = {};
  const steps = [];
  const notes = [];

  if (now.getFullYear() > C.year) notes.push(`הסכומים כאן הם של שנת ${C.year}. הם מתעדכנים בדרך כלל בתחילת שנה, ולכן צריך לבדוק את הסכום החדש בדף של כל זכות או בביטוח הלאומי.`);

  if (debt === "alimony") {
    outputs.status = "בחוב מזונות אין סכום מוגן לפי סעיף 8 לחוק הגנת השכר";
    outputs.reason_text = `ההגבלה הרגילה לא חלה כשהעיקול הוא לתשלום מזונות, ולכן אפשר לעקל גם את כל ${word}. הסכום בפועל נקבע בתיק ההוצאה לפועל.`;
    outputs.todo = [
      "לבדוק בתיק ההוצאה לפועל מה גובה החוב ומה נקבע לגבי הניכוי מהשכר",
      "אם לא נשאר ממה לחיות, אפשר לבקש מהרשם להתחשב במצב ולצרף מסמכים על הכנסות והוצאות",
      "אם הנסיבות השתנו, לבדוק עם עורך דין אם יש מקום לבקש שינוי של המזונות עצמם",
    ];
    outputs.table = TABLE;
    steps.push("סוג החוב: מזונות. סעיף 8(ב) לחוק הגנת השכר מוציא חוב כזה מההגבלה.");
    notes.push("אם יש גם חובות אחרים, לגביהם ההגנה הרגילה עדיין קיימת. בחרו חוב רגיל כדי לראות את הסכום.");
    notes.push(GENERAL);
    return { outputs, steps, notes };
  }

  const base = daily ? fam.day : fam.month;
  const cap = r2(net * C.share);
  steps.push(`הסכום המוגן לפי הרכב המשפחה (${fam.label}): ${ils(base)} ${per}.`);
  steps.push(`80% מהנטו: ${ils(net)} כפול 0.8 = ${ils(cap)}.`);

  let kept;
  if (net <= base) {
    kept = net;
    outputs.status = `כל ${word} מתחת לסכום המוגן, ולפי החלטות של רשמי הוצאה לפועל אין מה לעקל`;
    outputs.reason_text = `הנטו, ${ils(net)}, לא עולה על הסכום המוגן, ${ils(base)}.`;
    steps.push(`הנטו לא עולה על הסכום המוגן, ולכן לפי ההחלטות האלה הכול נשאר בידיך.`);
    notes.push(`יש גורמים שקוראים את החוק אחרת, ומעקלים 20% גם משכר נמוך. כאן זה יוצא ${ils(net - cap)} ${per}. רשמים דחו את הקריאה הזו, בין היתר בהחלטה מינואר 2026, אבל אלה החלטות של רשמים ולא הלכה מחייבת.`);
  } else if (base > cap) {
    kept = cap;
    outputs.status = `אפשר לעקל עד ${ils(net - cap)} ${per}`;
    outputs.reason_text = `הסכום המוגן הוא יותר מ-80% מהנטו, ולכן החוק מקטין אותו ל-80% מהנטו.`;
    steps.push(`${ils(base)} הם יותר מ-${ils(cap)}, ולכן מוגנים 80% מהנטו: ${ils(cap)}.`);
    notes.push(`הנטו גבוה רק במעט מהסכום המוגן. בהחלטת רשמת מינואר 2026 נאמר שהעיקול חל רק על מה שמעל הסכום המוגן, וכאן זה ${ils(net - base)} ${per}. לא ברור אם זה נכון גם במצב שלך, ואפשר להעלות את הטענה בפני הרשם.`);
  } else {
    kept = base;
    outputs.status = `אפשר לעקל עד ${ils(net - base)} ${per}`;
    outputs.reason_text = `הסכום המוגן לא עולה על 80% מהנטו, ולכן הוא נשאר בידיך במלואו, וכל מה שמעליו ניתן לעיקול.`;
    steps.push(`${ils(base)} הם לא יותר מ-${ils(cap)}, ולכן מוגן הסכום המלא: ${ils(base)}.`);
  }
  const open = r2(net - kept);
  outputs.kept = r2(kept);
  outputs.open = open;
  steps.push(`ניתן לעיקול: ${ils(net)} פחות ${ils(kept)} = ${ils(open)} ${per}.`);

  let over = 0;
  if (taken !== null) {
    if (taken > net) notes.push("הסכום שעוקל גבוה מהנטו שהזנתם. בדקו את המספרים בתלוש.");
    over = r2(taken - open);
    outputs.check = over > 0 ? `עוקלו ${ils(over)} ${per} יותר מהמותר לפי החישוב` : "לפי החישוב, הסכום שעוקל לא עובר את המותר";
    steps.push(`עוקלו ${ils(taken)}, לעומת ${ils(open)} שניתן לעקל.`);
  }

  const todo = [];
  if (over > 0) todo.push("לפנות בכתב למעסיק או לגוף המשלם, לצרף את החישוב ותלוש שכר, ולבקש תיקון");
  else todo.push("לבדוק בתלוש הבא שהסכום המוגן נשאר בידיך");
  todo.push("לוודא שהמעסיק יודע מה הרכב המשפחה שלך, כי הסכום תלוי בו");
  todo.push("אם הסכום לא מתוקן, להגיש בקשה בתיק ההוצאה לפועל (בקשה כללית, טופס 988) לשחרור הכסף");
  todo.push(`אם הכסף עוקל בחשבון הבנק, להראות שמדובר בשכר שהופקד ב-${C.bankDays} הימים האחרונים. ההגנה חלה גם עליו`);
  outputs.todo = todo;
  outputs.table = TABLE;

  if (daily) notes.push("החישוב הוא לכל יום עבודה בנפרד. בשכר לפי שעה מחשבים את כל מה שהרווחת באותו יום.");
  if (kind === "pension") notes.push(`קצבה ממעסיק או מקופת גמל נחשבת כאן כמו שכר. לפי כל זכות, בקצבאות פנסיה מסוימות מוגן הגבוה מבין הסכום הזה לבין חצי מהקצבה (כאן ${ils(net / 2)}). בדקו איזה כלל חל על הקצבה שלך.`);
  notes.push("אם יש יותר ממעסיק אחד או כמה עיקולים במקביל, החישוב כאן לא מספיק. כדאי לבקש מהרשם הוראה ברורה.");
  notes.push(GENERAL);
  return { outputs, steps, notes };
}

export default compute;
