// מחשבון מענק לידה - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// סכומים מ-1.1.2026 (ביטוח לאומי). ראו birth-grant.json.

export const CONFIG = {
  year: 2026,
  single: { first: 2103, second: 946, thirdPlus: 631 },
  twins: 10514,
  triplets: 15771,
  extraPerChildAboveTriplets: 5257,
  // קצבת לידה חודשית ללידה של 3 ילדים ומעלה, 20 חודשים, לפי טווחי חודשים
  monthlyRanges: [
    { from: 1, to: 3 },
    { from: 4, to: 6 },
    { from: 7, to: 9 },
    { from: 10, to: 12 },
    { from: 13, to: 20 },
  ],
  monthly: {
    3: [13458, 10514, 8411, 6308, 3680],
    4: [17874, 14194, 11565, 7886, 4626],
    5: [26285, 21028, 15771, 10514, 5993],
  },
  maxBabies: 8,
};

const r2 = (x) => Math.round(x * 100) / 100;
const money = (x) => r2(x).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " ₪";
const isTrue = (v) => v === true || v === "true" || v === "on" || v === 1 || v === "1";

const ORDER_LABEL = { first: "הילד הראשון במשפחה", second: "הילד השני במשפחה", third_plus: "הילד השלישי ואילך" };
const EVENT_LABEL = {
  birth: "לידה חיה",
  stillbirth: "לידה שקטה אחרי 22 שבועות הריון",
  adoption: "אימוץ ילד מתחת לגיל 10",
  surrogacy: "קבלת ילד בהליך פונדקאות",
};

export function grantFor(babies, order) {
  if (babies === 1) return CONFIG.single[order] ?? CONFIG.single.thirdPlus;
  if (babies === 2) return CONFIG.twins;
  if (babies === 3) return CONFIG.triplets;
  return CONFIG.triplets + CONFIG.extraPerChildAboveTriplets * (babies - 3);
}

export function compute(inputs = {}) {
  const errors = [];
  const rawB = inputs.babies;
  const babies = rawB === undefined || rawB === null || rawB === "" ? 1 : Number(rawB);
  const order = ["first", "second", "third_plus"].includes(inputs.child_order) ? inputs.child_order : "";
  const event = EVENT_LABEL[inputs.event] ? inputs.event : "birth";
  const resident = inputs.resident === undefined || inputs.resident === "" ? true : isTrue(inputs.resident);

  if (!Number.isInteger(babies) || babies < 1 || babies > CONFIG.maxBabies) {
    errors.push("יש להזין את מספר התינוקות שנולדו או התקבלו יחד (מספר שלם בין 1 ל-8).");
  }
  if (babies === 1 && !order) {
    errors.push("יש לבחור את מקום התינוק בין ילדי המשפחה (ראשון, שני, שלישי ואילך).");
  }
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];
  const grant = grantFor(babies, order);

  steps.push(`סוג האירוע: ${EVENT_LABEL[event]}.`);
  if (babies === 1) {
    steps.push(`תינוק אחד, ${ORDER_LABEL[order]}: מענק לידה של ${money(grant)} (סכומים מ-1.1.2026: ראשון ${money(CONFIG.single.first)}, שני ${money(CONFIG.single.second)}, שלישי ואילך ${money(CONFIG.single.thirdPlus)}).`);
  } else if (babies === 2) {
    steps.push(`תאומים: מענק לידה של ${money(CONFIG.twins)} ללידה, בלי קשר למקום הילדים במשפחה.`);
  } else if (babies === 3) {
    steps.push(`שלישייה: מענק לידה של ${money(CONFIG.triplets)} ללידה, בלי קשר למקום הילדים במשפחה.`);
  } else {
    steps.push(`${babies} ילדים בלידה אחת: ${money(CONFIG.triplets)} לשלישייה, ועוד ${money(CONFIG.extraPerChildAboveTriplets)} לכל ילד נוסף (${babies - 3}). סך המענק: ${money(grant)}.`);
  }

  let firstMonth = 0;
  let allowanceTotal = 0;
  if (babies >= 3) {
    const table = CONFIG.monthly[Math.min(babies, 5)];
    const parts = CONFIG.monthlyRanges.map((rg, i) => {
      const months = rg.to - rg.from + 1;
      allowanceTotal += table[i] * months;
      return `חודשים ${rg.from} עד ${rg.to}: ${money(table[i])} לחודש`;
    });
    firstMonth = table[0];
    steps.push(`קצבת לידה חודשית ללידה של ${babies > 5 ? "5 ילדים ומעלה (לפי הטבלה של 5 ילדים)" : `${babies} ילדים`}, ל-20 חודשים מהחודש שאחרי הלידה: ${parts.join("; ")}. סך הכול לאורך 20 החודשים: ${money(allowanceTotal)}, בהנחה שכל הילדים בחיים לאורך כל התקופה.`);
    notes.push("קצבת הלידה החודשית ניתנת רק אם לפחות 3 ילדים בחיים 30 יום אחרי הלידה. הסכום בכל חודש נקבע לפי מספר הילדים שבחיים באותו חודש.");
    if (babies > 5) notes.push("לוח הסכומים של ביטוח לאומי מפרט קצבה עד 5 ילדים. ללידה של יותר מ-5 ילדים כדאי לברר את הסכום מול ביטוח לאומי.");
  }

  const total = grant + allowanceTotal;
  steps.push(`סך הכול צפוי: ${money(total)}. המענק משולם לאם, בדרך כלל אוטומטית ותוך כחודש מהלידה, לחשבון שנמסר בבית החולים או לחשבון של קצבת הילדים.`);

  if (!resident) {
    notes.push("מי שאינה תושבת ישראל זכאית רק אם עבדה בישראל בזמן ההריון, או שבן הזוג עבד בישראל לפחות 6 חודשים רצופים לפני הלידה, והלידה הייתה בישראל (לא באזור יהודה ושומרון). בדקו את הזכאות מול ביטוח לאומי.");
  }
  if (event === "adoption") notes.push("באימוץ: הזכאות היא לאימוץ ילד מתחת לגיל 10. מי שמאמץ את ילד בן או בת הזוג אינו זכאי. יש להגיש תביעה לביטוח לאומי.");
  if (event === "surrogacy") notes.push("בפונדקאות: הורים מיועדים שקיבלו יותר מילד אחד בלידות קרובות (עד 105 ימים זו מזו) עשויים לקבל סכום של תאומים או שלישייה. כדאי לברר בסניף ביטוח לאומי.");
  if (event === "stillbirth") notes.push("לידה שקטה אחרי 22 שבועות הריון מזכה במענק לידה לפי החוק.");
  notes.push("בלידה בחו\"ל צריך להגיש תביעה. תביעה, כשצריך להגיש אותה, מגישים תוך 18 חודשים מתאריך הלידה.");
  notes.push("מקום הילד במשפחה נקבע לפי כללי ביטוח לאומי. אם אינכם בטוחים, בדקו מול ביטוח לאומי.");
  notes.push("החישוב כללי ואינו ייעוץ משפטי. הסכום הקובע הוא זה שביטוח לאומי קובע.");

  return {
    outputs: {
      birth_grant: r2(grant),
      monthly_allowance_first: babies >= 3 ? r2(firstMonth) : 0,
      allowance_total: r2(allowanceTotal),
      total: r2(total),
    },
    steps,
    notes,
  };
}
