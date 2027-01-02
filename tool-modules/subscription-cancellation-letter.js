// מחולל מכתב ביטול מנוי או עסקה מתמשכת - מפת הדין. מודול טהור, ללא תלויות וללא רשת.
// מקורות (נבדקו 1.1.2027, ראו subscription-cancellation-letter.json): חוק הגנת הצרכן, התשמ"א-1981, סעיפים 13ג, 13ד, 31א (תיקון משנת 2008),
// סעיף 13א1 והתוספת הרביעית, פרט 2: מכון כושר (תיקון 37, 2014); תקנות הגנת הצרכן (ביטול עסקה), התשע"א-2010 (ביטול מנוי כושר בתוך 14 ימים).
export const CONFIG = {
  endDays: 3, // ימי עסקים מהודעת הביטול, סעיף 13ד
  endDaysRegistered: 6, // ימי עסקים מיום המשלוח בדואר רשום
  gymNoticeMonths: 1, // בתום חודש ממועד מסירת הודעת הביטול, התוספת הרביעית
  gymCaps: [0.25, 0.2, 0.17], // לפי השליש של התקופה, מכלל התמורה
  earlyDays: 14, // ביטול מנוי כושר לפי תקנות הביטול
  earlyPct: 0.05,
  earlyMax: 100,
  maxNoDamage: 10000, // פיצויים לדוגמה, סעיף 31א
};

const esc = (v) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const val = (v) => (has(v) ? esc(String(v).trim()) : "__________");
const yes = (v) => v === true || v === "true" || v === "on";
const pos = (v) => (has(v) && Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : 0);
const DAY = 86400000;
function parse(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s ?? ""))) return null;
  const [y, m, d] = String(s).split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return y >= 2000 && y <= 2100 && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null;
}
const fmt = (d) => `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;
const money = (n) => `${Math.round(n).toLocaleString("en-US")} ₪`;
const num = (n) => String(Math.round(n * 10) / 10);
function addMonths(d, n) {
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0));
  const day = Math.min(d.getUTCDate(), last.getUTCDate());
  return new Date(Date.UTC(last.getUTCFullYear(), last.getUTCMonth(), day));
}
// ימי עסקים: ראשון עד חמישי, בלי חגים
function addBusinessDays(d, n) {
  let t = d;
  while (n > 0) {
    t = new Date(t.getTime() + DAY);
    if (t.getUTCDay() < 5) n--;
  }
  return t;
}
function monthsBetween(a, b) {
  if (b <= a) return 0;
  let n = 0;
  while (addMonths(a, n + 1) <= b) n++;
  const from = addMonths(a, n);
  return n + (b - from) / (addMonths(a, n + 1) - from);
}

// כמה מכון כושר רשאי לגבות בביטול מנוי לתקופה קצובה. used: חודשים עד כניסת הביטול לתוקף, atNotice: חודשים עד מסירת ההודעה
export function gymCharge({ total, term, used, atNotice = used, alt = 0 }) {
  const third = (m) => Math.min(2, Math.max(0, Math.ceil(m / (term / 3) - 1e-9) - 1));
  const u = Math.min(Math.max(used, 0), term);
  const monthly = total / term;
  const usage = monthly * u;
  const pct = CONFIG.gymCaps[third(Math.min(atNotice, term))];
  const formula = alt > monthly ? (alt - monthly) * u : 0;
  const fee = Math.min(formula, pct * total, total - usage);
  return { usage, fee, pct, formula, boundary: third(Math.min(atNotice, term)) !== third(u) };
}

const SERVICE = {
  gym: "מנוי למכון כושר",
  internet: "שירותי אינטרנט, טלוויזיה או טלפון",
  cellular: "מנוי סלולרי",
  streaming: "מנוי דיגיטלי",
  press: "מנוי לעיתון או למגזין",
  other: "שירות או אספקה קבועים",
};
const METHOD = {
  email: "בדוא\"ל",
  registered: "בדואר רשום",
  fax: "בפקס",
  online: "דרך אתר האינטרנט של העסק",
  oral: "בעל פה, בטלפון או במקום העסק",
};

export function generate(inputs = {}) {
  const C = CONFIG;
  const warnings = [];
  const service = SERVICE[inputs.service] ? inputs.service : "other";
  const method = METHOD[inputs.method] ? inputs.method : "email";
  const gymFixed = service === "gym" && inputs.gym_plan !== "open";
  const charged = inputs.purpose === "charged";
  const gymOral = gymFixed && charged && method === "oral"; // מנוי כושר לתקופה קצובה מבטלים רק בכתב
  const notice = parse(inputs.notice_date);
  if (has(inputs.notice_date) && !notice) warnings.push("תאריך ההודעה לא תקין, ולכן לא חושב מתי המנוי נגמר.");
  if (!has(inputs.notice_date)) warnings.push("מלאו את תאריך ההודעה, כדי שהכלי יחשב מתי העסק צריך להפסיק לחייב.");
  if (!has(inputs.my_name)) warnings.push("חסר השם שלכם. החוק דורש לכתוב אותו בהודעת הביטול.");
  if (!has(inputs.my_id)) warnings.push("חסר מספר תעודת הזהות. החוק דורש לכתוב אותו בהודעת הביטול.");
  if (!has(inputs.business_name)) warnings.push("חסר שם העסק.");

  const signed = parse(inputs.contract_date);
  const start = parse(inputs.start_date) || signed;
  const total = pos(inputs.total_price);
  const term = pos(inputs.term_months);
  const alt = pos(inputs.alt_price);
  const sinceSigned = signed && notice ? Math.round((notice - signed) / DAY) : null;
  const early = gymFixed && sinceSigned !== null && sinceSigned >= 0 && sinceSigned <= C.earlyDays;
  if (gymFixed && sinceSigned !== null && sinceSigned < 0) warnings.push("תאריך ההודעה מוקדם מתאריך החוזה. בדקו את התאריכים.");

  // מתי המנוי נגמר
  let end = null;
  let termEnd = null;
  if (notice && !early) {
    end = gymFixed ? addMonths(notice, C.gymNoticeMonths) : addBusinessDays(notice, method === "registered" ? C.endDaysRegistered : C.endDays);
    if (gymFixed && start && term) {
      termEnd = addMonths(start, Math.round(term));
      if (termEnd < end) end = termEnd;
    }
  }
  const later = parse(inputs.later_date);
  const useLater = !charged && !gymFixed && later && end && later > end;
  if (useLater) end = later;
  else if (!charged && !gymFixed && later && end) warnings.push(`התאריך שביקשתם לסיום מוקדם מהמועד שבחוק, ולכן המכתב נוקב במועד שבחוק: ${fmt(end)}.`);
  const endTxt = end ? fmt(end) : "__________";

  let n = 0;
  const p = (t) => `<p>${++n}. ${t}</p>`;
  const out = [];
  const ident = has(inputs.customer_number) ? `, מספר לקוח או מנוי ${esc(inputs.customer_number)}` : "";
  const what = has(inputs.service_details) ? `${SERVICE[service]} (${esc(inputs.service_details)})` : SERVICE[service];
  out.push(p(`אני, ${val(inputs.my_name)}, ת"ז ${val(inputs.my_id)}, לקוח/ה שלכם${ident}. העסקה: ${what}.`));

  if (charged) {
    out.push(p(`ביום ${notice ? fmt(notice) : "__________"} מסרתי לכם הודעת ביטול ${METHOD[method]}.`));
    if (gymOral) out.push(p(`המכתב הזה הוא גם הודעת ביטול בכתב, לפי סעיף 13א1 לחוק הגנת הצרכן, התשמ"א-1981, והתוספת הרביעית לחוק. הביטול ייכנס לתוקף לכל המאוחר בתום חודש ממסירת המכתב.`));
    else if (early) out.push(p(`ההודעה נמסרה בתוך ${C.earlyDays} ימים מהחוזה, ולכן חלה גם הזכות לביטול לפי תקנות הגנת הצרכן (ביטול עסקה), התשע"א-2010.`));
    else out.push(p(gymFixed
      ? `לפי סעיף 13א1 לחוק הגנת הצרכן, התשמ"א-1981, והתוספת הרביעית לחוק, הביטול נכנס לתוקף בתום חודש ממסירת ההודעה. לכן לא הייתם רשאים לחייב אותי על תקופה שאחרי ${endTxt}.`
      : `לפי סעיף 13ד לחוק הגנת הצרכן, התשמ"א-1981, העסקה הסתיימה לכל המאוחר ביום ${endTxt}. מהיום הזה אסור לחייב אותי על שירות נוסף.`));
    out.push(p(`${gymOral ? "בינתיים אתם ממשיכים לחייב אותי" : "למרות זאת המשכתם לחייב אותי"}${has(inputs.charges) ? `: ${esc(inputs.charges)}` : ""}.`));
    out.push(p(`אבקש להפסיק מיד כל חיוב, להחזיר לי${pos(inputs.charged_sum) ? ` ${money(pos(inputs.charged_sum))}` : gymOral ? " את מה שנגבה אחרי שביקשתי לבטל" : " את הכסף שנגבה שלא כדין"}, ולשלוח לי אישור בכתב, בתוך 7 ימים.`));
    if (method === "oral" && !gymFixed) out.push(p("למען הזהירות, המכתב הזה הוא גם הודעת ביטול בכתב."));
    if (gymOral) out.push(p("אם לא נגיע להסכמה, אשקול לפנות לבית המשפט ולרשות להגנת הצרכן."));
    else out.push(p(`אם לא תעשו זאת, אשקול לפנות לבית המשפט ולרשות להגנת הצרכן. סעיף 31א לחוק מאפשר לבית המשפט לפסוק פיצויים לדוגמה, גם בלי הוכחת נזק, כשעסק ממשיך לחייב אחרי ביטול.`));
  } else {
    if (early) {
      out.push(p(`החוזה ${signed ? `מיום ${fmt(signed)} ` : ""}נעשה לפני לא יותר מ-${C.earlyDays} ימים. לכן אני מבטל/ת את העסקה לפי תקנות הגנת הצרכן (ביטול עסקה), התשע"א-2010.`));
      out.push(p(`אם ייקבע שהתקנות האלה לא חלות, ההודעה היא גם הודעת ביטול לפי סעיף 13א1 לחוק הגנת הצרכן, התשמ"א-1981.`));
      out.push(p("אבקש לבטל את החיובים העתידיים ולהחזיר לי את מה ששילמתי, פחות הסכומים שמותר לכם לגבות לפי התקנות. אבקש פירוט של כל סכום שתנכו."));
    } else if (gymFixed) {
      out.push(p(`אני מבטל/ת את המנוי, לפי סעיף 13א1 לחוק הגנת הצרכן, התשמ"א-1981, והתוספת הרביעית לחוק.`));
      out.push(p(`הביטול נכנס לתוקף בתום חודש ממסירת ההודעה הזו${end && method !== "registered" ? `, כלומר ביום ${endTxt}` : ""}. אבקש לא לחייב אותי על תקופה שאחרי המועד הזה.`));
      out.push(p("אבקש להחזיר לי את מה ששילמתי, כולל דמי רישום, או לבטל את החיובים, פחות הסכומים שמותר לכם לגבות לפי החוק: החלק היחסי עד כניסת הביטול לתוקף, ודמי ביטול רק אם נמסר לי בכתב לפני החוזה המחיר החודשי של מסלול בלי התחייבות."));
      out.push(p("אבקש לקבל בכתב חישוב מפורט של כל סכום שאתם גובים בגלל הביטול."));
    } else {
      out.push(p(`אני מבטל/ת את העסקה לפי סעיף 13ד לחוק הגנת הצרכן, התשמ"א-1981.`));
      out.push(p(useLater
        ? `אבקש שהעסקה תסתיים ביום ${endTxt}. מהיום הזה אבקש להפסיק את השירות וכל חיוב.`
        : `לפי החוק, העסקה מסתיימת בתוך ${method === "registered" ? `${C.endDaysRegistered} ימי עסקים ממשלוח ההודעה בדואר רשום` : `${C.endDays} ימי עסקים ממסירת ההודעה`}${end ? `, כלומר לכל המאוחר ביום ${endTxt}` : ""}. מהיום הזה אבקש להפסיק את השירות וכל חיוב.`));
      out.push(p("אם שילמתי מראש על תקופה שאחרי הסיום, אבקש להחזיר לי את החלק הזה. אם אתם סבורים שמגיע לכם תשלום בגלל הביטול, אבקש לפרט אותו בכתב ולהפנות לסעיף בחוזה."));
    }
    if (yes(inputs.equipment)) out.push(p(`יש אצלי ציוד שלכם${has(inputs.equipment_details) ? `: ${esc(inputs.equipment_details)}` : ""}. אבקש להודיע לי איך ומתי להחזיר אותו, ולתת לי אישור על ההחזרה.`));
    if (yes(inputs.stop_card)) out.push(p("אני מבטל/ת גם את ההרשאה לחייב את כרטיס האשראי או את חשבון הבנק שלי על תקופה שאחרי הסיום."));
    out.push(p("אבקש אישור בכתב שההודעה התקבלה, עם תאריך הסיום והחיוב האחרון."));
  }

  const contact = [
    has(inputs.phone) ? `טלפון: ${esc(inputs.phone)}` : "",
    has(inputs.email) ? `דוא"ל: ${esc(inputs.email)}` : "",
    has(inputs.my_address) ? esc(inputs.my_address) : "",
  ].filter(Boolean).join("<br>");
  const title = charged ? "דרישה להפסיק חיוב אחרי ביטול" : gymFixed ? "הודעה על ביטול מנוי למכון כושר" : "הודעה על ביטול מנוי או עסקה מתמשכת";
  const html = `<div dir="rtl" lang="he">
<p>תאריך: ${!charged && notice ? fmt(notice) : "__________"}</p>
<p>לכבוד<br>${val(inputs.business_name)}${has(inputs.business_contact) ? `<br>${esc(inputs.business_contact)}` : ""}</p>
${!charged && method !== "oral" ? `<p>נשלח ${METHOD[method]}</p>` : ""}
<h1>הנדון: ${title}</h1>
<p>שלום רב,</p>
${out.join("\n")}
<p>אין במכתב הזה ויתור על טענה או על זכות.</p>
<p>בכבוד רב,<br>${val(inputs.my_name)}${contact ? `<br>${contact}` : ""}</p>
<p>חתימה: __________</p>
<p><em>טיוטה כללית שהופקה בכלי של מפת הדין. היא אינה ייעוץ משפטי ואינה מחליפה התייעצות עם עורך דין.</em></p>
</div>`;

  // מועדים
  if (end && !gymOral) {
    warnings.push(gymFixed
      ? `המנוי נגמר ב-${endTxt}: ${termEnd && end.getTime() === termEnd.getTime() ? "זה סוף התקופה בחוזה, והוא מגיע לפני תום חודש מההודעה." : "חודש אחרי מסירת ההודעה. אם המכון יקבל אותה ביום אחר, גם המועד יזוז."}`
      : useLater ? `המנוי נגמר ב-${endTxt}, לפי התאריך שבחרתם.`
        : `העסק צריך להפסיק לחייב לכל המאוחר ב-${endTxt}. ספרנו ימים ראשון עד חמישי, בלי חגים. אם יש חג באמצע, המועד נדחה.`);
  }
  if (gymFixed && !early && termEnd && notice && termEnd <= notice) warnings.push("לפי הפרטים, תקופת המנוי כבר נגמרה. אם עדיין מחייבים אתכם, בדקו אם הסכמתם להמשך, ובחרו \"כבר ביטלתי, וממשיכים לחייב\" אם כבר מסרתם הודעה.");

  // חישוב למנוי כושר
  if (early) {
    warnings.push(total
      ? `בביטול בתוך ${C.earlyDays} ימים דמי הביטול הם עד ${money(Math.min(total * C.earlyPct, C.earlyMax))} (הנמוך מבין 5% מהמחיר ו-${C.earlyMax} ₪). המכון רשאי לגבות גם תשלום יחסי על הימים שכבר השתמשתם, ולפעמים עמלת סליקה.`
      : `בביטול בתוך ${C.earlyDays} ימים דמי הביטול הם עד 5% מהמחיר או ${C.earlyMax} ₪, הנמוך מביניהם, ועוד תשלום יחסי על הימים שכבר השתמשתם.`);
    warnings.push(`היום האחרון לביטול כזה הוא ${fmt(new Date(signed.getTime() + C.earlyDays * DAY))}. ודאו שההודעה מגיעה למכון לפני כן.`);
  } else if (gymFixed && !gymOral && notice && start && total && term && !(termEnd <= notice)) {
    const used = monthsBetween(start, end);
    const g = gymCharge({ total, term, used, atNotice: monthsBetween(start, notice), alt });
    warnings.push(`החלק היחסי על השימוש עד ${endTxt}: בערך ${money(g.usage)} (${num(used)} חודשים מתוך ${num(term)}).`);
    warnings.push(alt
      ? g.fee > 0
        ? `דמי הביטול: עד ${money(g.fee)} בערך. החישוב: ההפרש בין ${money(alt)} ל-${money(total / term)} לחודש, כפול חודשי השימוש. התקרה היא ${Math.round(g.pct * 100)}% מהמחיר הכולל, ולא יותר ממה שנשאר לשלם.`
        : "לפי המחירים שכתבתם אין הפרש לטובת המכון, ולכן החישוב לא נותן דמי ביטול."
      : `לא כתבתם מחיר של מסלול בלי התחייבות. אם המכון לא מסר לכם אותו בכתב לפני החוזה, הוא לא רשאי לגבות דמי ביטול. אם מסר, התקרה היא ${Math.round(g.pct * 100)}% מהמחיר הכולל, ולא יותר ממה שנשאר לשלם.`);
    warnings.push(`בסך הכול המכון רשאי לגבות בערך ${money(g.usage + g.fee)}. אם כבר שילמתם יותר, בקשו החזר. זה אומדן לפי הפרטים שכתבתם.`);
    if (g.boundary) warnings.push("ההודעה נמסרת בשליש אחד של התקופה, והביטול נכנס לתוקף בשליש הבא. חישבנו לפי השליש שבו נמסרה ההודעה, שבו התקרה גבוהה יותר. ייתכן שחלה התקרה הנמוכה.");
  } else if (gymFixed && !charged && !(start && total && term)) {
    warnings.push("כדי לקבל אומדן של הסכום שהמכון רשאי לגבות, מלאו תאריך התחלה, מחיר כולל ומספר חודשים.");
  }

  // דרך המסירה
  if (gymFixed && (method === "oral" || method === "online")) warnings.push(method === "oral"
    ? "ביטול מנוי כושר לתקופה קצובה צריך להיות בכתב. הודעה בטלפון או בדלפק לא מספיקה. שלחו דוא\"ל, דואר רשום או פקס. החודש נספר מהיום שבו המכון קיבל הודעה בכתב."
    : "ביטול מנוי כושר לתקופה קצובה צריך להיות בכתב. אם ביטלתם דרך האתר, שלחו את ההודעה גם בדוא\"ל או בדואר רשום.");
  else if (method === "oral") warnings.push("הודעה בעל פה תקפה בעסקה מתמשכת, אבל קשה להוכיח אותה. שלחו גם הודעה בכתב. סעיף 31א דורש הודעה בכתב כדי לבקש פיצויים לדוגמה.");
  if (method === "registered" && !gymFixed && !charged) warnings.push(`בדואר רשום יש לעסק ${C.endDaysRegistered} ימי עסקים במקום ${C.endDays}. דוא"ל מהיר יותר. אפשר לשלוח בשתי הדרכים.`);
  warnings.push("שמרו העתק של ההודעה והוכחה לתאריך שבו נשלחה, ובדקו את החיוב הבא.");

  // לפי סוג השירות
  if (service === "internet" || service === "cellular") warnings.push("בחברות תקשורת, למי שהצטרף או חידש חוזה מאוגוסט 2011 אין בדרך כלל קנס יציאה, לפי אתר כל זכות. ייתכן שיישאר חוב על מכשיר או על ציוד שקניתם בתשלומים.");
  if (service === "streaming") warnings.push("אם נרשמתם דרך חנות אפליקציות, בטלו גם שם. מחיקת האפליקציה לא מבטלת את המנוי. מול חברה מחו\"ל קשה יותר לאכוף את החוק הישראלי.");
  if (service === "other") warnings.push("הכלי לא מתאים לאספקת גז, לביטוח ולשירותי רפואה. יש להם כללים אחרים.");
  if (!gymFixed && !charged) warnings.push("לעסקה עם הנחה לתקופה קבועה ייתכן שיש בחוזה תשלום על יציאה מוקדמת. בדקו מה כתוב שם. אם הסכום לא סביר, אפשר לחלוק עליו.");
  if (gymOral) warnings.push("המכון עלול לטעון שהביטול בעל פה לא תקף. אם יש לכם תיעוד של השיחה או אישור מהמכון, צרפו אותו.");
  else if (charged) warnings.push(`בית המשפט רשאי לפסוק עד ${C.maxNoDamage.toLocaleString("en-US")} ₪ בלי הוכחת נזק כשעסק ממשיך לחייב אחרי המועד. זו תקרה ולא סכום קבוע. צרפו למכתב את הודעת הביטול ואת פירוט החיובים.`);
  return { title, html, warnings };
}
