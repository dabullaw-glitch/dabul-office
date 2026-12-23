// מחשבון בדיקת שכר מינימום - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 23.12.2026, ראו minimum-wage-check.json).
// שכר לשעה למבוגר: השכר החודשי חלקי 182, מעוגל כלפי מטה לאגורה, כמו בטבלה של ביטוח לאומי. נוער וחניכים: חלקי 173.
// ענפים: רק סכומים שאומתו. null = לא אומת לתקופה, ואז משווים לשכר המינימום הכללי ומציינים זאת.

export const CONFIG = {
  hours: 182,
  youthHours: 173,
  tolerance: 1,
  periods: {
    "2027-01": { label: "ינואר עד מרץ 2027", monthly: 6443.85, cleaning: 6443.85 + 750, security: null, catering: 1.13 },
    "2026-04": { label: "אפריל עד דצמבר 2026", monthly: 6443.85, cleaning: 6443.85 + 675, security: 7118.85, catering: 1.13 },
    "2025-04": { label: "אפריל 2025 עד מרץ 2026", monthly: 6247.67, cleaning: null, security: null, catering: 1.1 },
    "2024-04": { label: "אפריל 2024 עד מרץ 2025", monthly: 5880.02, cleaning: null, security: null, catering: null },
    "2023-04": { label: "אפריל 2023 עד מרץ 2024", monthly: 5571.75, cleaning: null, security: null, catering: null },
    "2018-04": { label: "אפריל 2018 עד מרץ 2023", monthly: 5300, cleaning: null, security: null, catering: null },
  },
  youth: { under16: 0.7, age16: 0.75, age17: 0.83, apprentice: 0.6 },
};

const WORKERS = {
  adult: "עובד מגיל 18",
  under16: "נוער עד גיל 16",
  age16: "נוער מגיל 16 עד 17",
  age17: "נוער מגיל 17 עד 18",
  apprentice: "חניך עד גיל 18",
  cleaning: "עובד של חברת ניקיון",
  security: "עובד של חברת שמירה",
  catering: "עובד בהסעדה מוסדית",
};

const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const floor2 = (x) => Math.floor(x * 100 + 1e-6) / 100;
const ils = (x) => r2(x).toLocaleString("he-IL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " ₪";
const GENERAL = "הבדיקה כללית ואינה ייעוץ משפטי. חוזה, הסכם קיבוצי או צו הרחבה יכולים לתת יותר.";

export function rates(worker, period) {
  const p = CONFIG.periods[period];
  if (!p || !WORKERS[worker]) return null;
  if (CONFIG.youth[worker]) {
    const monthly = r2(p.monthly * CONFIG.youth[worker]);
    return { monthly, hourly: r2(monthly / CONFIG.youthHours), known: true };
  }
  let monthly = p.monthly;
  let known = true;
  if (worker !== "adult") {
    if (p[worker] === null) known = false;
    else monthly = worker === "catering" ? r2(p.monthly * p.catering) : r2(p[worker]);
  }
  return { monthly, hourly: floor2(monthly / CONFIG.hours), known };
}

export function compute(inputs = {}) {
  const errors = [];
  const { worker, period, basis } = inputs;
  if (!WORKERS[worker]) errors.push("יש לבחור סוג עובד.");
  if (!CONFIG.periods[period]) errors.push("יש לבחור את התקופה שבודקים.");
  if (basis !== "hourly" && basis !== "monthly") errors.push("יש לבחור אם השכר שעתי או חודשי.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const num = (id, label, min, max, required) => {
    if (!has(inputs[id])) { if (required) errors.push(`${label}: יש להזין מספר.`); return null; }
    const v = Number(inputs[id]);
    if (!Number.isFinite(v) || v < min || v > max) { errors.push(`${label}: יש להזין מספר בין ${min} ל-${max}.`); return null; }
    return v;
  };
  const hours = basis === "hourly" ? num("hours", "שעות עבודה בחודש", 0.5, 400, true) : null;
  const job = basis === "monthly" ? num("job_percent", "היקף המשרה", 1, 100, true) : null;
  const base = num("base_pay", "שכר היסוד לחודש", 0, 1000000, true);
  const variable = num("variable_pay", "עמלות או טיפים", 0, 1000000, false) ?? 0;
  const months = num("months", "מספר החודשים", 1, 84, false) ?? 1;
  if (has(inputs.months) && !Number.isInteger(Number(inputs.months))) errors.push("מספר החודשים צריך להיות שלם.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const p = CONFIG.periods[period];
  const rate = rates(worker, period);
  const minimum = basis === "hourly" ? r2(hours * rate.hourly) : r2((rate.monthly * job) / 100);
  const steps = [];
  const notes = [];
  steps.push(`${WORKERS[worker]}, ${p.label}: ${ils(rate.monthly)} לחודש במשרה מלאה, ${ils(rate.hourly)} לשעה.`);
  if (CONFIG.youth[worker]) steps.push(`הסכום לנוער הוא ${Math.round(CONFIG.youth[worker] * 100)}% משכר המינימום הכללי (${ils(p.monthly)}), והשכר לשעה הוא הסכום החודשי חלקי ${CONFIG.youthHours}.`);
  steps.push(basis === "hourly"
    ? `${hours.toLocaleString("he-IL")} שעות כפול ${ils(rate.hourly)}: ${ils(minimum)}.`
    : `היקף משרה של ${job.toLocaleString("he-IL")}%: ${ils(minimum)}.`);

  const counted = r2(base + variable);
  steps.push(variable > 0
    ? `שכר יסוד ${ils(base)} ועוד עמלות או טיפים ${ils(variable)}: ${ils(counted)}.`
    : `השכר שנספר: ${ils(base)}.`);

  const outputs = { minimum, counted, hourly_min: rate.hourly };
  if (basis === "hourly") outputs.hourly_actual = r2(counted / hours);
  const gap = r2(minimum - counted);
  if (gap >= CONFIG.tolerance) {
    outputs.status = "השכר נמוך משכר המינימום";
    outputs.reason = "לפי הנתונים שהזנתם, השכר שנספר לא מגיע לסכום שהחוק דורש. המעסיק צריך להשלים את ההפרש.";
    outputs.gap = gap;
    steps.push(`ההפרש לחודש: ${ils(gap)}.`);
    if (months > 1) {
      outputs.gap_total = r2(gap * months);
      steps.push(`${months} חודשים כפול ${ils(gap)}: ${ils(outputs.gap_total)}.`);
      notes.push("ההפרש המצטבר מניח שהנתונים זהים בכל החודשים, ושכולם בתקופה שבחרתם. לתקופה אחרת עושים בדיקה נפרדת.");
    }
    notes.push("הסכמה לקבל פחות משכר המינימום לא תופסת, גם אם חתמת עליה.");
  } else {
    outputs.status = rate.known ? "השכר לא נמוך משכר המינימום" : "השכר לא נמוך משכר המינימום הכללי";
    outputs.reason = "לפי הנתונים שהזנתם, השכר שנספר מגיע לסכום שהחוק דורש.";
  }
  if (variable > 0 && gap < CONFIG.tolerance && minimum - base >= CONFIG.tolerance) {
    outputs.reason = "התוצאה תלויה בעמלות או בטיפים שהזנתם. שכר היסוד לבדו נמוך משכר המינימום.";
    notes.push("אם הסכום הנוסף הוא פרמיה, מענק או תוספת אחרת ולא עמלות או טיפים, הוא לא נספר, ואז יש הפרש. כשיש גם שכר יסוד וגם עמלות כדאי לבדוק את החוזה ואת התלוש.");
  }

  if (!rate.known) notes.push("לא אומת אצלנו סכום ענפי לתקופה הזאת, ולכן ההשוואה היא לשכר המינימום הכללי בלבד. ייתכן שמגיע לך יותר.");
  if (worker === "cleaning" || worker === "security") notes.push("הסכום הענפי הוא לעובד רגיל שמועסק דרך חברת ניקיון או שמירה. לאחראי, ולמאבטח בתפקיד שדורש הכשרה, מגיע סכום גבוה יותר.");
  if (worker === "catering") notes.push("הסכום הענפי הוא להסעדה מוסדית, למשל חדר אוכל במפעל. הוא לא חל על מסעדות, אולמות וגני אירועים.");
  if (CONFIG.youth[worker]) notes.push("בחודש שבו יש יום הולדת שמשנה את התעריף, השכר מחושב באופן יחסי לפי הגיל בכל חלק של החודש.");
  notes.push("נסיעות, ארוחות, ותק, תוספת משמרות, פרמיות, מענקים ומשכורת 13 לא נספרים. גם התוספת על שעות נוספות משולמת מעל שכר המינימום.");
  notes.push(GENERAL);
  return { outputs, steps, notes };
}

export default compute;
