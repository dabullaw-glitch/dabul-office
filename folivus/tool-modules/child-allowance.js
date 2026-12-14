// מחשבון קצבת ילדים - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// סכומים מ-1.1.2026 (ביטוח לאומי). ראו child-allowance.json.

export const CONFIG = {
  year: 2026,
  // סכום לחודש לפי מקום הילד במשפחה (מבין הילדים עד גיל 18)
  byOrder: [173, 219, 219, 219], // ראשון, שני, שלישי, רביעי
  fifthOnward: 173,
  incomeSupportExtra: 113, // לילד השלישי והרביעי, למקבלי הבטחת הכנסה ועוד
  savingsDeposit: 58, // מופקד בידי ביטוח לאומי לכל ילד בחודש
  parentAddition: 58, // ההורים יכולים להוסיף מתוך הקצבה
  maxChildren: 20,
};

const r2 = (x) => Math.round(x * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const ordName = ["הראשון", "השני", "השלישי", "הרביעי"];

export function amountFor(order) {
  return order <= 4 ? CONFIG.byOrder[order - 1] : CONFIG.fifthOnward;
}

export function compute(inputs = {}) {
  const errors = [];
  const raw = inputs.children;
  const n = raw === undefined || raw === null || raw === "" ? NaN : Number(raw);
  const support = inputs.income_support === true || inputs.income_support === "true";
  const addSavings = inputs.parent_adds_savings === true || inputs.parent_adds_savings === "true";
  if (!Number.isInteger(n) || n < 1 || n > CONFIG.maxChildren) {
    errors.push("יש להזין את מספר הילדים עד גיל 18 שלא נישאו (מספר שלם בין 1 ל-20).");
  }
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  let allowance = 0;
  let extra = 0;
  const lines = [];
  for (let k = 1; k <= n; k++) {
    const a = amountFor(k);
    allowance += a;
    let e = 0;
    if (support && (k === 3 || k === 4)) e = CONFIG.incomeSupportExtra;
    extra += e;
    if (k <= 4) lines.push(`הילד ${ordName[k - 1]}: ${money(a)}${e ? ` ועוד תוספת ${money(e)}` : ""}`);
  }
  if (n >= 5) lines.push(`הילד החמישי ואילך: ${money(CONFIG.fifthOnward)} לכל ילד (${n - 4} ילדים)`);
  steps.push(`קצבה לפי מקום הילד במשפחה, מבין הילדים עד גיל 18 (סכומים מ-1.1.2026): ${lines.join("; ")}.`);
  if (support) {
    steps.push(n >= 3
      ? `תוספת למקבלי הבטחת הכנסה, מזונות מביטוח לאומי, או קצבת זקנה או שאירים עם השלמת הכנסה: ${money(CONFIG.incomeSupportExtra)} לילד השלישי ולילד הרביעי. סך התוספת: ${money(extra)}.`
      : "התוספת למקבלי הבטחת הכנסה ניתנת רק לילד השלישי והרביעי, ולכן אין תוספת במשפחה עם פחות מ-3 ילדים.");
  }
  const total = allowance + extra;
  const deduction = addSavings ? CONFIG.parentAddition * n : 0;
  const toBank = total - deduction;
  const savings = (CONFIG.savingsDeposit + (addSavings ? CONFIG.parentAddition : 0)) * n;
  steps.push(`סך קצבת הילדים לחודש: ${money(total)}.`);
  steps.push(`חיסכון לכל ילד: ביטוח לאומי מפקיד ${money(CONFIG.savingsDeposit)} לחודש לכל ילד לחשבון חיסכון נפרד (לא מתוך הקצבה).${addSavings ? ` בחרתם להוסיף ${money(CONFIG.parentAddition)} לכל ילד מתוך הקצבה, ולכן מנוכים ${money(deduction)} מהתשלום לבנק.` : ""} סך ההפקדה החודשית לחיסכון: ${money(savings)}.`);
  steps.push(`לחשבון הבנק יועברו בכל חודש כ-${money(toBank)}. הקצבה פטורה ממס הכנסה, ובשנה זה כ-${money(toBank * 12)}.`);

  const notes = [
    "הקצבה משולמת עד סוף החודש שבו הילד מגיע לגיל 18. כשהילד הבכור מגיע לגיל 18, מקום הילדים האחרים במשפחה משתנה והסכום מתעדכן.",
    "תביעה יש להגיש תוך 12 חודשים. ביטוח לאומי משלם רטרואקטיבית עד 12 חודשים לפני הגשת התביעה.",
    "החישוב כללי ואינו ייעוץ משפטי. הסכום הקובע הוא זה שביטוח לאומי קובע.",
  ];
  return {
    outputs: {
      monthly_allowance: r2(total),
      monthly_to_bank: r2(toBank),
      monthly_savings: r2(savings),
      yearly_to_bank: r2(toBank * 12),
    },
    steps,
    notes,
  };
}
