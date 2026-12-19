// מחשבון שכר נוטריון - מפת הדין. מודול טהור.
// שכר הנוטריון קבוע בתקנות הנוטריונים (שכר שרותים) ומתעדכן ב-1 בינואר של כל שנה (תקנה 4; gov.il, נבדק 7.12.2026).
// הכלי אינו שומר טבלת תעריפים: המשתמש מזין את התעריף מהטבלה הרשמית של משרד המשפטים, והכלי מחשב לפי הכמות ומוסיף מע"מ.

export const CONFIG = {
  year: 2026,
  vatRate: 0.18, // מע"מ מ-1.1.2025
};

const r2 = (x) => Math.round(x * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const opt = (v) => (v === undefined || v === null || v === "" ? null : Number(v));

const SERVICES = {
  signature: "אימות חתימה",
  copy: "אישור העתק נאמן למקור",
  translation: "אישור נכונות תרגום",
  affidavit: "אימות תצהיר",
  will: "אימות צוואה",
  life_certificate: "אישור בחיים",
};

export function compute(inputs = {}, cfg = CONFIG) {
  const errors = [];
  const service = inputs.service;
  const qty = Number(inputs.quantity ?? 1);
  const extra = Number(opt(inputs.extra_copies) ?? 0);
  const first = opt(inputs.first_unit_fee);
  const add = opt(inputs.additional_unit_fee);
  const above = opt(inputs.above_1000_fee);
  const copyFee = opt(inputs.extra_copy_fee);

  if (!SERVICES[service]) errors.push("יש לבחור סוג שירות.");
  if (!Number.isInteger(qty) || qty < 1) errors.push(service === "translation" ? "יש להזין מספר מילים (מספר שלם)." : "הכמות צריכה להיות מספר שלם 1 ומעלה.");
  if (!Number.isInteger(extra) || extra < 0) errors.push("מספר העותקים הנוספים צריך להיות 0 ומעלה.");
  if (first === null || !Number.isFinite(first) || first < 0) errors.push("יש להזין את התעריף ליחידה הראשונה. את טבלת התעריפים לשנה הנוכחית מוצאים באתר משרד המשפטים (gov.il), בעמוד \"שכר שירותים לנוטריונים\", או ברשומות: הודעת הנוטריונים (שכר שירותים) שמתפרסמת בסוף כל שנה. לשנת 2026: קובץ התקנות 12158 מיום 29.12.2025.");
  for (const [v, name] of [[add, "התעריף ליחידה נוספת"], [above, "התעריף מעל 1,000 מילים"], [copyFee, "התעריף לעותק נוסף"]]) {
    if (v !== null && (!Number.isFinite(v) || v < 0)) errors.push(`${name} צריך להיות מספר 0 ומעלה.`);
  }
  if (extra > 0 && copyFee === null) errors.push("הזנתם עותקים נוספים: הזינו גם את התעריף לכל עותק נוסף מהטבלה.");
  if (errors.length) return { outputs: {}, steps: [], errors };

  const unitName = service === "translation" ? "יחידה של 100 מילים" : service === "copy" ? "עמוד" : service === "life_certificate" ? "אישור" : "חותם";
  const steps = [`שירות: ${SERVICES[service]}. ${service === "translation" ? `מספר מילים: ${qty}` : service === "copy" ? `מספר עמודים: ${qty}` : service === "life_certificate" ? `מספר אישורים: ${qty}` : `מספר חותמים: ${qty}`}.`];
  const addFee = add === null ? first : add;
  if (add === null) steps.push("לא הוזן תעריף ליחידה נוספת, ולכן הכלי משתמש בתעריף היחידה הראשונה גם ליחידות הנוספות.");

  let fee;
  if (service === "translation") {
    const blocks = Math.ceil(qty / 100);
    const upTo1000 = Math.max(0, Math.min(blocks, 10) - 1);
    const over = Math.max(0, blocks - 10);
    const overFee = above === null ? addFee : above;
    fee = first + upTo1000 * addFee + over * overFee;
    steps.push(`${blocks} יחידות של 100 מילים: ראשונה ${money(first)}, עד 1,000 מילים ${upTo1000} × ${money(addFee)}${over ? `, מעל 1,000 מילים ${over} × ${money(overFee)}` : ""} = ${money(fee)}.`);
  } else {
    fee = first + Math.max(0, qty - 1) * addFee;
    steps.push(`${unitName} ראשון ${money(first)}${qty > 1 ? `, ועוד ${qty - 1} × ${money(addFee)}` : ""} = ${money(fee)}.`);
  }
  if (extra > 0) {
    fee += extra * copyFee;
    steps.push(`עותקים נוספים: ${extra} × ${money(copyFee)} = ${money(extra * copyFee)}.`);
  }
  const vat = fee * cfg.vatRate;
  steps.push(`מע"מ ${Math.round(cfg.vatRate * 100)}%: ${money(vat)}. סך הכול: ${money(fee + vat)}.`);
  steps.push("החישוב לפי התעריפים שהזנתם. הטבלה הרשמית מתעדכנת ב-1 בינואר של כל שנה.");
  return { outputs: { service: SERVICES[service], fee_before_vat: r2(fee), vat: r2(vat), total: r2(fee + vat) }, steps };
}
