// מחשבון הרוב הנדרש בהתחדשות עירונית - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 26.12.2026, ראו urban-renewal-majority.json):
// חוק פינוי ובינוי, סעיף 1: שני שלישים מכלל הדירות במקבץ, 3/5 מהדירות בכל בית משותף (ב-4 או 5 דירות: 3 דירות ויותר משני בעלים),
// ויותר ממחצית הרכוש המשותף בכל בית משותף. סעיף 4: בעלות על יותר מ-30% בבית של 6 דירות או יותר. סעיף 1ד: ביטול עסקה.
// חוק המקרקעין (חיזוק בתים משותפים מפני רעידות אדמה): סעיף 4 (הרחבה, 60%), סעיף 5 (דירות חדשות, 2/3 + 2/3),
// סעיף 5א (הריסה ובנייה, 2/3 + 2/3, 4 דירות לפחות ויותר משני בעלים; (א1) חישוב לפי סעיף 4 לחוק פינוי ובינוי), סעיף 5ג (מועדים).

export const CONFIG = {
  compound: [2, 3],
  building: [3, 5],
  smallBuildingFlats: 3,
  strengthen: [2, 3],
  expand: [3, 5],
  ownerCapPct: 30,
  ownerCapMinFlats: 6,
  minFlats: 4,
  bigCompoundFlats: 120,
  cancelLawFrom: "2021-11-18",
};

const C = CONFIG;
const EPS = 1e-9;
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const yes = (v) => v === true || v === "true" || v === "on" || v === 1 || v === "1";
const need = (n, [a, b]) => Math.ceil((n * a) / b - EPS);
const r2 = (n) => Math.round(n * 100) / 100;
const flats = (n) => (n === 1 ? "דירה אחת" : `${r2(n)} דירות`);
const heDate = (d) => `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`;
function parseDate(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null;
}
function addMonths(d, n) {
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, Math.min(d.getUTCDate(), last)));
}

// שורה לכל בניין נוסף: מספר דירות, כמה הסכימו
function parseBuildings(text, errors) {
  const list = [];
  String(text ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean).forEach((line, i) => {
    const m = line.match(/^(\d+)\s*[,;\/ \t]\s*(\d+)$/);
    if (!m) { errors.push(`בניין נוסף, שורה ${i + 1}: כתבו שני מספרים עם פסיק ביניהם, למשל 20, 13.`); return; }
    const total = Number(m[1]);
    const signed = Number(m[2]);
    if (total < 1 || total > 2000) errors.push(`בניין נוסף, שורה ${i + 1}: מספר הדירות אינו תקין.`);
    else if (signed > total) errors.push(`בניין נוסף, שורה ${i + 1}: מספר המסכימים גדול ממספר הדירות.`);
    else list.push({ total, signed });
  });
  return list;
}

export function compute(inputs = {}) {
  const errors = [];
  const track = String(inputs.track ?? "");
  const total = has(inputs.total_flats) ? Number(inputs.total_flats) : NaN;
  const signed = has(inputs.agreed_flats) ? Number(inputs.agreed_flats) : NaN;
  const owners = has(inputs.owners) ? Number(inputs.owners) : null;
  const share = has(inputs.common_share) ? Number(inputs.common_share) : null;
  const big = has(inputs.big_owner_flats) ? Number(inputs.big_owner_flats) : 0;
  const first = has(inputs.first_deal) ? parseDate(inputs.first_deal) : null;

  if (!["evacuate", "rebuild", "new_flats", "expand"].includes(track)) errors.push("יש לבחור את סוג הפרויקט.");
  if (!Number.isInteger(total) || total < 2 || total > 2000) errors.push("יש להזין כמה דירות יש בבניין (מספר שלם, 2 או יותר).");
  if (!Number.isInteger(signed) || signed < 0) errors.push("יש להזין כמה דירות כבר הסכימו (מספר שלם, 0 או יותר).");
  else if (signed > total) errors.push("מספר הדירות שהסכימו גדול ממספר הדירות בבניין.");
  if (owners !== null && (!Number.isInteger(owners) || owners < 1)) errors.push("מספר בעלי הדירות צריך להיות מספר שלם, 1 או יותר.");
  if (share !== null && !(share >= 0 && share <= 100)) errors.push("אחוז הרכוש המשותף צריך להיות בין 0 ל-100.");
  if (!Number.isInteger(big) || big < 0 || big > total) errors.push("מספר הדירות של הבעלים הגדול אינו תקין.");
  if (yes(inputs.big_owner_agreed) && big > signed) errors.push("סימנתם שהבעלים הגדול הסכים, אבל מספר הדירות שלו גדול ממספר הדירות שהסכימו.");
  if (has(inputs.first_deal) && !first) errors.push("תאריך העסקה הראשונה אינו תקין.");
  const others = track === "evacuate" ? parseBuildings(inputs.other_buildings, errors) : [];
  if (errors.length) return { outputs: {}, steps: [], errors };

  const steps = [];
  const notes = [];
  const rows = [];
  const isEvac = track === "evacuate";
  const capTrack = isEvac || track === "rebuild";
  let failed = false;
  let unknown = false;
  const check = (what, rule, now, ok) => {
    if (ok === null) unknown = true;
    else if (!ok) failed = true;
    rows.push([what, rule, now, ok === null ? "חסר נתון" : ok ? "מתקיים" : "עדיין לא"]);
  };

  // בניין קטן מ-4 דירות
  if (capTrack && total < C.minFlats) {
    return {
      outputs: {
        status: "המסלול של תביעה לפי רוב לא חל על הבניין",
        next_step: "נדרשת הסכמה של כל בעלי הדירות, או מסלול אחר",
      },
      steps: [`בבניין ${total} דירות. החוק מאפשר לתבוע לפי רוב רק בבית משותף של ${C.minFlats} דירות לפחות.`],
      notes: ["כדאי לבדוק עם עורך דין איזה מסלול מתאים לבניין קטן. המידע כללי ואינו ייעוץ משפטי."],
    };
  }

  // בעלים אחד עם יותר מ-30% מהדירות
  let counted = signed;
  const bigPct = (big / total) * 100;
  const isBig = bigPct > C.ownerCapPct + EPS;
  if (isBig && capTrack && total >= C.ownerCapMinFlats) {
    const pct = C.ownerCapPct + (bigPct - C.ownerCapPct) / 3;
    const asFlats = (pct / 100) * total;
    if (yes(inputs.big_owner_agreed)) {
      counted = signed - big + asFlats;
      steps.push(`בעלים אחד מחזיק ${flats(big)}, שהן ${r2(bigPct)}% מהבניין. בחישוב הרוב הוא נספר כ-30% ועוד שליש מהיתרה: ${r2(pct)}%, כלומר ${r2(asFlats)} דירות. לכן נספרות ${r2(counted)} דירות מסכימות במקום ${signed}.`);
    } else {
      steps.push(`בעלים אחד מחזיק ${flats(big)}, שהן ${r2(bigPct)}% מהבניין. הוא לא ברשימת המסכימים, ולכן החישוב לא השתנה. אם יסכים, הוא ייספר כ-${r2(pct)}% בלבד.`);
    }
  } else if (big && !isBig) {
    steps.push(`הבעלים שמחזיק ${flats(big)} הוא לא מעל 30% מהבניין, ולכן כל הדירות שלו נספרות כרגיל.`);
  } else if (isBig && capTrack) {
    steps.push("הכלל על בעלים שמחזיק מעל 30% חל רק בבניין של 6 דירות או יותר, ולכן כל הדירות שלו נספרות כרגיל.");
  }

  if (isBig && !capTrack) steps.push("הכלל שמפחית את המשקל של בעלים שמחזיק מעל 30% לא מופיע בחוק לגבי המסלול הזה, ולכן כל הדירות שלו נספרות כרגיל.");

  // הבניין שלכם
  const small = isEvac && total < 6;
  const frac = isEvac ? C.building : track === "expand" ? C.expand : C.strengthen;
  const needBuilding = small ? C.smallBuildingFlats : need(total, frac);
  const okBuilding = counted + EPS >= needBuildingExact(total, frac, small);
  const fracText = small ? "3 דירות לפחות בבניין של 4 או 5 דירות" : frac === C.strengthen ? "שני שלישים מהדירות" : "60% מהדירות";
  check(isEvac && others.length ? "דירות בבניין שלכם" : "דירות בבניין", `${fracText}: ${needBuilding} מתוך ${total}`, `${r2(counted)} (${r2((counted / total) * 100)}%)`, okBuilding);
  steps.push(small ? `בבניין ${total} דירות, ולכן נדרשות 3 דירות לפחות.` : `${fracText} מתוך ${total} = ${r2((total * frac[0]) / frac[1])}, כלומר ${needBuilding} דירות.`);
  let missing = okBuilding ? 0 : Math.max(1, Math.ceil(needBuildingExact(total, frac, small) - counted - EPS));

  // מספר בעלים
  if (track === "rebuild" || small) check("מספר הבעלים בבניין", "יותר משני בעלי דירות", owners === null ? "לא הוזן" : String(owners), owners === null ? null : owners > 2);

  // רכוש משותף
  if (isEvac) check(others.length ? "רכוש משותף בבניין שלכם" : "רכוש משותף בבניין", "יותר ממחצית הרכוש המשותף", share === null ? "לא הוזן" : `${r2(share)}%`, share === null ? null : share > 50);
  else if (track !== "expand") check("רכוש משותף בבניין", "שני שלישים מהרכוש המשותף (66.67%)", share === null ? "לא הוזן" : `${r2(share)}%`, share === null ? null : share >= 66.66);

  // בניינים נוספים והמתחם
  const outputs = {};
  let sumTotal = total;
  let sumCounted = counted;
  let sumRaw = signed;
  if (isEvac) {
    others.forEach((b, i) => {
      const s = b.total < 6;
      sumTotal += b.total;
      sumCounted += b.signed;
      sumRaw += b.signed;
      if (b.total < C.minFlats) {
        notes.push(`בניין ${i + 2} בן ${flats(b.total)}. ההגדרה בחוק מדברת על בית משותף של 4 דירות לפחות, ולכן צריך לבדוק בנפרד איך סופרים אותו. במחשבון הוא נספר רק בסך הדירות.`);
        return;
      }
      const n = s ? C.smallBuildingFlats : need(b.total, C.building);
      const ok = b.signed >= n;
      check(`דירות בבניין ${i + 2}`, `${s ? "3 דירות לפחות" : "60% מהדירות"}: ${n} מתוך ${b.total}`, `${b.signed} (${r2((b.signed / b.total) * 100)}%)`, ok);
      if (!ok) missing += n - b.signed;
    });
    const n = need(sumTotal, C.compound);
    const ok = sumCounted + EPS >= (sumTotal * 2) / 3;
    check(others.length ? "דירות בכל המתחם" : "דירות במתחם (בניין אחד)", `שני שלישים מהדירות: ${n} מתוך ${sumTotal}`, `${r2(sumCounted)} (${r2((sumCounted / sumTotal) * 100)}%)`, ok);
    steps.push(`שני שלישים מתוך ${flats(sumTotal)} ${others.length ? "בכל הבניינים" : "בבניין"} = ${r2((sumTotal * 2) / 3)}, כלומר ${n} דירות.`);
    if (!ok) missing = Math.max(missing, Math.ceil((sumTotal * 2) / 3 - sumCounted - EPS));
    if (!ok && sumRaw * 3 >= sumTotal * 2) notes.push("בלי ההפחתה של הבעלים הגדול היה רוב במתחם. החוק מזכיר את ההפחתה ביחס לבית המשותף, וכאן היא נספרה גם ברוב של המתחם. בדקו את הנקודה הזאת עם עורך דין.");
    outputs.needed_compound = `${n} מתוך ${sumTotal}`;
    if (others.length) notes.push("בכל אחד מהבניינים הנוספים צריך גם יותר ממחצית הרכוש המשותף, ובבניין של 4 או 5 דירות גם יותר משני בעלי דירות. המחשבון לא בודק את זה עבורם.");
    else notes.push("אם הפרויקט כולל עוד בניינים, הוסיפו אותם. הרוב נבדק גם בכל בניין וגם בכל המתחם.");
  }

  const free = sumTotal - sumRaw;
  const status = failed
    ? "לפי הנתונים עדיין אין את הרוב הנדרש"
    : unknown ? "יש רוב בדירות, חסרים נתונים להשלמת הבדיקה" : "לפי הנתונים יש את הרוב הנדרש";
  outputs.status = status;
  outputs.needed_building = `${needBuilding} מתוך ${total}`;
  const bigOut = isBig && capTrack && total >= C.ownerCapMinFlats && !yes(inputs.big_owner_agreed);
  const needsBig = bigOut && missing > free - big;
  outputs.missing_flats = missing === 0 ? "אין, הרוב בדירות הושג" : needsBig ? "אין מספיק דירות בלי הבעלים הגדול, ראו הערה" : missing <= free ? `עוד ${flats(missing)} לפחות` : "אי אפשר להגיע לרוב בחישוב הזה, ראו הערה";
  if (needsBig) notes.push("הדירות של שאר הבעלים לא מספיקות לרוב, והדירות של הבעלים הגדול נספרות בפחות כשהוא מסכים. כדי לראות את החישוב אם יסכים, סמנו שהוא הסכים והוסיפו את הדירות שלו למספר המסכימים.");
  else if (missing > free) notes.push("בגלל הכלל על בעלים שמחזיק מעל 30%, גם הסכמה של כל שאר הדירות לא תספיק בחישוב הזה. כדאי להתייעץ עם עורך דין.");
  else if (missing && bigOut) notes.push("מספר הדירות החסרות מחושב לפי דירות של בעלים אחרים. הדירות של הבעלים הגדול נספרות בפחות.");
  outputs.next_step = {
    evacuate: "כשיש רוב, אפשר לתבוע בבית המשפט בעל דירה שמסרב סירוב בלתי סביר",
    rebuild: "כשיש רוב, אפשר להגיש תביעה למפקח על רישום מקרקעין, שיכול לאשר את העבודה",
    new_flats: "כשיש רוב, אפשר להגיש תביעה למפקח על רישום מקרקעין, שיכול לאשר את העבודה",
    expand: "החלטה מראש של בעלי 60% מהדירות. אין צורך בהסכמה של כולם",
  }[track];
  outputs.check_table = { head: ["מה בודקים", "הכלל", "המצב שלכם", "תוצאה"], rows };

  // מועדים לביטול עסקה
  if (first) {
    if (first < parseDate(C.cancelLawFrom)) {
      notes.push("העסקה הראשונה נחתמה לפני 18.11.2021, ועל עסקאות כאלה חלות הוראות מעבר. לכן המחשבון לא מציג מועדי ביטול. בדקו אותם עם עורך דין.");
    } else {
      const plus = isEvac && yes(inputs.big_compound) ? 12 : 0;
      const at = (m) => heDate(addMonths(first, m + plus));
      outputs.cancel_table = {
        head: ["אם עד התאריך הזה", "תאריך"],
        rows: isEvac
          ? [["היזם לא חתם עם מחצית מבעלי הדירות בבניין", at(24)], ["היזם לא חתם עם 60% מבעלי הדירות בבניין", at(48)], ["היזם לא הגיש תוכנית מפורטת", at(54)]]
          : [["היזם לא חתם עם מחצית מבעלי הדירות בבניין", at(18)], [`היזם לא חתם עם ${track === "expand" ? "60%" : "הרוב שמאפשר תביעה למפקח"}`, at(36)], ["לא נקלטה בקשה להיתר בנייה", at(42)]],
      };
      notes.push("אם אחד מהמועדים עבר והיזם לא עמד בו, רוב בעלי הדירות בבניין יכולים להחליט באסיפה כללית שמי שחתם רשאי לבטל. הביטול לא קורה מעצמו, ולפעמים צריך לשלם ליזם לפי התקנות.");
      if (isEvac) notes.push("המועד להגשת תוכנית מפורטת לא חל במתחם שהוכרז במסלול הרשויות המקומיות. במתחם מוכרז, או עם אישור מקדמי, שיש בו 120 יחידות לפחות, מוסיפים שנה לכל המועדים.");
    }
  }

  // הערות כלליות
  if (isEvac) notes.push("חוק פינוי ובינוי חל במתחם שהוכרז לפינוי בינוי. אם אין הכרזה והפרויקט הוא של בניין אחד, בדקו את המסלול של הריסה ובנייה של בניין אחד.");
  if (isEvac || track === "rebuild") notes.push("גם כשיש רוב, התוצאה לא אוטומטית. החוק מונה סיבות שבגללן סירוב נחשב סביר, למשל עסקה לא כדאית, היעדר בטוחות או דיור חלופי, ונסיבות אישיות מיוחדות. יש כללים מיוחדים לקשישים ולאנשים עם מוגבלות.");
  if (track === "rebuild") notes.push("הרוב נבדק לפי המצב ביום הגשת התביעה. בבניין שבו בעלי 80% מהדירות ומהרכוש המשותף כבר חתמו עד 1.7.2023 חל הנוסח הקודם של החוק.");
  if (track === "new_flats") notes.push("הרוב נבדק לפי המצב ביום הגשת התביעה. בלי תביעה, בניית דירות חדשות דורשת הסכמה של כל בעלי הדירות.");
  if (track === "expand") notes.push("המסלול הזה מתאים רק להרחבה של דירות קיימות יחד עם חיזוק הבניין. אם נבנות גם דירות חדשות, בחרו את המסלול של דירות חדשות.");
  if (track !== "evacuate") notes.push("ההסכמה צריכה להיות בכתב ומאומתת בידי עורך דין. תמ\"א 38 פקעה ברוב הארץ, ולכן בדקו בוועדה המקומית לפי איזו תוכנית אפשר לקדם את הפרויקט.");
  notes.push("המידע כללי ואינו ייעוץ משפטי. לפני תביעה או חתימה בדקו את הנתונים מול נסח הטאבו עם עורך דין.");

  return { outputs, steps, notes };
}

function needBuildingExact(total, [a, b], small) {
  return small ? CONFIG.smallBuildingFlats : (total * a) / b;
}

export default compute;
