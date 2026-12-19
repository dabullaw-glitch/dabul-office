// מחשבון מע"מ 2026 - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות: רשות המסים, הוראת פרשנות 01/2025 (העלאת שיעור המע"מ מ-17% ל-18% מיום 1.1.2025, וכללי המעבר),
// כל זכות: מס ערך מוסף (18% מ-1.1.2025, מע"מ אפס, פטורים) ועוסק פטור (תקרת מחזור 122,833 ₪ ל-2026).
// נבדק 19.12.2026. ראו vat-calculator.json.

export const CONFIG = {
  year: 2026,
  vatRate: 0.18, // מיום 1.1.2025
  oldRate: 0.17, // עד 31.12.2024
  rateChangeDate: "2025-01-01",
  exemptDealerCeiling: 122833, // מחזור שנתי, 2026
};

const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " ₪";
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";

const RATES = {
  current: { label: "18% (שיעור רגיל מ-1.1.2025)", rate: CONFIG.vatRate },
  old: { label: "17% (עסקה שחלה עד 31.12.2024)", rate: CONFIG.oldRate },
  zero: { label: "0% (מע\"מ בשיעור אפס, למשל יצוא)", rate: 0 },
};

export function compute(inputs = {}) {
  const errors = [];
  const amount = Number(inputs.amount);
  const mode = has(inputs.mode) ? String(inputs.mode) : "add";
  const rateKey = has(inputs.rate) ? String(inputs.rate) : "current";
  const qty = has(inputs.quantity) ? Number(inputs.quantity) : 1;

  if (!has(inputs.amount) || !Number.isFinite(amount) || amount <= 0) errors.push("יש להזין סכום גדול מאפס.");
  if (!["add", "extract"].includes(mode)) errors.push("יש לבחור אם הסכום הוא לפני מע\"מ או כולל מע\"מ.");
  if (!RATES[rateKey]) errors.push("יש לבחור שיעור מע\"מ מהרשימה.");
  if (!Number.isFinite(qty) || qty <= 0) errors.push("הכמות צריכה להיות מספר גדול מאפס, או ריקה.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const { rate, label } = RATES[rateKey];
  const pct = Math.round(rate * 100);
  const steps = [];
  const notes = [];

  let unitNet, unitVat, unitGross;
  if (mode === "add") {
    unitNet = amount;
    unitVat = amount * rate;
    unitGross = amount + unitVat;
    steps.push(`הסכום שהזנתם הוא לפני מע"מ: ${money(amount)}.`);
    steps.push(`מע"מ ${pct}%: ${money(amount)} × ${pct}% = ${money(unitVat)}.`);
    steps.push(`סכום כולל מע"מ: ${money(amount)} + ${money(unitVat)} = ${money(unitGross)}.`);
  } else {
    unitGross = amount;
    unitNet = amount / (1 + rate);
    unitVat = amount - unitNet;
    steps.push(`הסכום שהזנתם כולל מע"מ: ${money(amount)}.`);
    steps.push(`הסכום לפני מע"מ: ${money(amount)} ÷ ${(1 + rate).toFixed(2)} = ${money(unitNet)}.`);
    steps.push(`המע"מ שבתוך הסכום: ${money(amount)} פחות ${money(unitNet)} = ${money(unitVat)}${rate > 0 ? ` (כלומר ${pct} חלקי ${100 + pct} מהסכום)` : ""}.`);
  }

  let net = unitNet, vat = unitVat, gross = unitGross;
  if (qty !== 1) {
    net = unitNet * qty;
    vat = unitVat * qty;
    gross = unitGross * qty;
    steps.push(`כפול כמות ${qty}: לפני מע"מ ${money(net)}, מע"מ ${money(vat)}, כולל מע"מ ${money(gross)}.`);
  }

  const outputs = {
    total_with_vat: r2(gross),
    net_amount: r2(net),
    vat_amount: r2(vat),
    rate_used: label,
    compare_table: {
      head: ["שיעור", "לפני מע\"מ", "מע\"מ", "כולל מע\"מ"],
      rows: Object.values(RATES).map((r) => {
        const n = mode === "add" ? amount * qty : (amount * qty) / (1 + r.rate);
        const g = mode === "add" ? n * (1 + r.rate) : amount * qty;
        return [r.label, money(n), money(g - n), money(g)];
      }),
    },
  };

  if (rateKey === "old") notes.push("שיעור 17% חל רק על עסקאות שלפי כללי המעבר של רשות המסים חלו עד 31.12.2024 (למשל טובין שנמסרו עד אז). הוצאת חשבונית מוקדמת לא משנה את השיעור.");
  if (rateKey === "zero") notes.push("מע\"מ בשיעור אפס חל רק על עסקאות שהחוק קובע, כמו יצוא טובין ושירותים מסוימים לתושבי חוץ, ובדרך כלל בכפוף לתנאים ולמסמכים. בדקו שהעסקה שלכם עומדת בהם.");
  notes.push(
    `עוסק פטור אינו גובה מע"מ מהלקוחות (חוץ ממכירת נדל"ן ומקרים מעטים נוספים). ב-${CONFIG.year} עוסק פטור הוא מי שהמחזור השנתי שלו אינו עולה על ${money(CONFIG.exemptDealerCeiling).replace(".00", "")}, ויש מקצועות שלא יכולים להיות עוסק פטור בכלל.`,
    "יש עסקאות פטורות ממע\"מ, למשל השכרת דירה למגורים לתקופה של עד 25 שנה. בעסקה פטורה לא מוסיפים מע\"מ.",
    "החישוב מעוגל לאגורות. בחשבונית עם כמה פריטים ייתכן הפרש של אגורות בגלל אופן העיגול.",
    "החישוב כללי ואינו ייעוץ משפטי או ייעוץ מס.",
  );
  return { outputs, steps, notes };
}

export default compute;
