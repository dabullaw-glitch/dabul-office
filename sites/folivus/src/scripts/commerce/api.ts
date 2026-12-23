// Client side of the commerce layer: calls the server function fol-api, keeps the sign-in session, small helpers.
// No prices or rules are decided here: the server checks and computes everything again.
import { DB } from '../../config/brand';

export const FN = DB.url + '/functions/v1/fol-api';
const KEY = 'fol_session';
export type Session = { access_token: string; refresh_token: string; expires_at: number };

export function session(): Session | null { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } }
export function setSession(s: Session | null) { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); }
async function fresh(): Promise<Session | null> {
  const s = session(); if (!s) return null;
  if (s.expires_at * 1000 - Date.now() > 60e3) return s;
  const r = await fetch(DB.url + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: DB.key, 'content-type': 'application/json' }, body: JSON.stringify({ refresh_token: s.refresh_token }) }).catch(() => null);
  if (!r || !r.ok) { setSession(null); return null; }
  const j = await r.json(); const n = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: j.expires_at };
  setSession(n); return n;
}
export async function api(action: string, body: Record<string, unknown> = {}, auth = false): Promise<any> {
  const h: Record<string, string> = { 'content-type': 'application/json', apikey: DB.key };
  if (auth) { const s = await fresh(); if (s) h.authorization = 'Bearer ' + s.access_token; }
  try {
    const r = await fetch(FN, { method: 'POST', headers: h, body: JSON.stringify({ action, ...body }) });
    const j = await r.json().catch(() => ({}));
    return { ...j, state: j.status, status: r.status }; // state = the server's own status field (for example an order state)
  } catch { return { status: 0, error: 'network' }; }
}
// the admin panel's editing server (11.12.2026): sponsored articles, legal updates, forum, image upload
export async function apiEdit(op: string, body: Record<string, unknown> = {}): Promise<any> {
  const s = await fresh(); const h: Record<string, string> = { 'content-type': 'application/json', apikey: DB.key };
  if (s) h.authorization = 'Bearer ' + s.access_token;
  try {
    const r = await fetch(DB.url + '/functions/v1/fol-admin-edit', { method: 'POST', headers: h, body: JSON.stringify({ op, ...body }) });
    const j = await r.json().catch(() => ({}));
    return { ...j, status: r.status };
  } catch { return { status: 0, error: 'network' }; }
}
// fol-office (20.12.2026): the entry from the office system, the advice on ownership claims, revoking an ownership
export async function apiOffice(action: string, body: Record<string, unknown> = {}): Promise<any> {
  const s = await fresh(); const h: Record<string, string> = { 'content-type': 'application/json', apikey: DB.key };
  if (s) h.authorization = 'Bearer ' + s.access_token;
  try {
    const r = await fetch(DB.url + '/functions/v1/fol-office', { method: 'POST', headers: h, body: JSON.stringify({ action, ...body }) });
    const j = await r.json().catch(() => ({}));
    return { ...j, status: r.status };
  } catch { return { status: 0, error: 'network' }; }
}
// fol-claim (23.12.2026): approving an ownership claim, with the short approval mail (no packages, no prices)
export async function apiClaim(action: string, body: Record<string, unknown> = {}): Promise<any> {
  const s = await fresh(); const h: Record<string, string> = { 'content-type': 'application/json', apikey: DB.key };
  if (s) h.authorization = 'Bearer ' + s.access_token;
  try {
    const r = await fetch(DB.url + '/functions/v1/fol-claim', { method: 'POST', headers: h, body: JSON.stringify({ action, ...body }) });
    const j = await r.json().catch(() => ({}));
    return { ...j, status: r.status };
  } catch { return { status: 0, error: 'network' }; }
}
// fol-billing (22.12.2026): monthly subscriptions and article packs (only when the build switch __MONTHLY__ is on), and the enquiry form of the firm area
export async function apiBilling(action: string, body: Record<string, unknown> = {}): Promise<any> {
  const s = await fresh(); const h: Record<string, string> = { 'content-type': 'application/json', apikey: DB.key };
  if (s) h.authorization = 'Bearer ' + s.access_token;
  try {
    const r = await fetch(DB.url + '/functions/v1/fol-billing', { method: 'POST', headers: h, body: JSON.stringify({ action, ...body }) });
    const j = await r.json().catch(() => ({}));
    return { ...j, status: r.status };
  } catch { return { status: 0, error: 'network' }; }
}
export async function rpc(fn: string, args: Record<string, unknown>): Promise<any> {
  const r = await fetch(`${DB.url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: DB.key, 'content-type': 'application/json' }, body: JSON.stringify(args) }).catch(() => null);
  return r && r.ok ? r.json() : null;
}
export async function rest(path: string): Promise<any> {
  const r = await fetch(`${DB.url}/rest/v1/${path}`, { headers: { apikey: DB.key } }).catch(() => null);
  return r && r.ok ? r.json() : null;
}
export async function testMode(): Promise<boolean> {
  const j = await rest('fol_settings?key=eq.test_mode&select=value');
  return !(Array.isArray(j) && j[0] && j[0].value === false);
}
export async function salesWhatsapp(): Promise<string> {
  const j = await rest('fol_settings?key=eq.sales&select=value');
  const n = Array.isArray(j) && j[0] && j[0].value && String(j[0].value.whatsapp || '').replace(/[^0-9]/g, '');
  return n ? n.replace(/^0/, '972') : '';
}

export const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
export const ils = (n: unknown) => (Number(n) || 0).toLocaleString('he-IL', { maximumFractionDigits: 2 }) + ' ₪';
// a paid article has no end (the server keeps 2099 for it, 23.12.2026)
export const noEnd = (d: unknown) => !!d && new Date(String(d)).getFullYear() >= 2099;
export const heDate = (d: unknown) => (noEnd(d) ? 'בלי מועד סיום' : d ? new Date(String(d)).toLocaleDateString('he-IL') : '');
export const $ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector(sel) as T;
export const $$ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll(sel)] as T[];
export function say(el: HTMLElement | null, text: string, kind: 'ok' | 'bad' | 'info' = 'info') { if (!el) return; el.className = 'msg show ' + kind; el.textContent = text; }

// error codes from the server, in simple Hebrew
export const ERR: Record<string, string> = {
  offer_link: 'הקישור מהמייל לא תקף או שפג תוקפו (30 יום). אפשר לבחור חבילה כאן, או לבקש מאיתנו קישור חדש.',
  name: 'נא לכתוב שם מלא.', email: 'כתובת המייל לא נראית תקינה.', phone: 'מספר הטלפון לא נראה תקין.', rate: 'נשלחו יותר מדי בקשות. נסו שוב בעוד שעה.',
  network: 'אין חיבור כרגע. נסו שוב בעוד כמה דקות.', server: 'משהו השתבש אצלנו. נסו שוב בעוד כמה דקות.', test_mode_on: 'האתר במצב בדיקה: אפשר לבצע רכישת בדיקה בלי חיוב.',
  test_mode_off: 'רכישת בדיקה אפשרית רק במצב בדיקה.', no_plan: 'החבילה לא זמינה.', no_price: 'המחיר של המוצר הזה עוד לא נקבע.', slots: 'נא לבחור תחום ועיר.',
  too_many_slots: 'בחרתם יותר מקומות ממה שהחבילה כוללת.', area: 'נא לבחור תחום.', city: 'נא לבחור עיר.', duplicate_slot: 'בחרתם את אותו תחום ועיר פעמיים.',
  target: 'נא לבחור עמוד מהרשימה.', sold_out: 'המקום הזה כבר תפוס. נא לבחור מקום אחר.', months: 'נא לבחור מספר חודשים.', brief: 'נא לכתוב את נושא המאמר.',
  ad_name: 'נא לכתוב את שם העסק.', ad_category: 'נא לבחור תחום שירות.', ad_text: 'הטקסט של המודעה כולל ניסוח שאסור לפרסם (לשון הפלגה או הבטחה).', website: 'כתובת האתר צריכה להתחיל ב https://',
  account: 'אי אפשר לפתוח כניסה לאזור המשרדים עם המייל הזה, כי הוא משמש כבר לכניסה למערכת אחרת. בקשו מהמשרד מייל אחר, או שנו את המייל בבקשה ואשרו שוב.',
  claim: 'הבקשה כבר טופלה או שהיא עוד לא אומתה במייל.', has_owner: 'למשרד הזה כבר יש בעלים מאושרים.', manual_only: 'צריך לאשר את הבקשה הזו ביד מתוך הפאנל.',
    login_required: 'כדי לקנות למשרד שכבר מופיע באתר צריך להיכנס לאזור המשרדים.', not_owner: 'רק בעלי הפרופיל יכולים לקנות עבורו.', firm_name: 'נא לכתוב את שם המשרד.',
  branch_login: 'כרטיס נוסף לסניף אפשר לפתוח רק מתוך החשבון של המשרד. נכנסים לאזור המשרדים וחוזרים לכאן.', branch_city: 'כבר יש למשרד כרטיס בעיר הזאת. עוד כתובת באותה עיר מוסיפים לכרטיס הקיים, ללא עלות.', branch_address: 'צריך למלא את העיר ואת הכתובת של הסניף.', branch_plan: 'כרטיס לסניף נפתח בשדרוג כרטיס או בחבילה.',
  firm_name_words: 'שם המשרד כולל ניסוח שאסור לפרסם.', card_included: 'הכרטיס המשודרג כבר כלול בחבילה שלכם. אין צורך לשלם עליו בנפרד.', buyer_mail: 'אי אפשר לפתוח כניסה לאזור המשרדים עם המייל הזה, כי הוא משמש כבר למערכת אחרת. כתבו מייל אחר.', firm_exists: 'המשרד כבר מופיע באתר. קודם מאשרים בעלות על הפרופיל, ואז קונים מאזור המשרדים.',
  pay_unavailable: 'דף התשלום לא זמין כרגע. נסו שוב בעוד כמה דקות.', targets_unavailable: 'רשימת העמודים לא זמינה כרגע. נסו שוב בעוד כמה דקות.',
  renew_link: 'קישור החידוש לא בתוקף. היכנסו לאזור המשרדים כדי לחדש.', review: 'ההזמנה עברה לבדיקה ידנית.', code: 'הקוד לא נכון.', expired: 'הקוד פג תוקף. שלחו את הטופס שוב.',
  attempts: 'היו יותר מדי ניסיונות. שלחו את הטופס שוב.', firm: 'המשרד לא נמצא.', claimed: 'כבר יש בעלים מאושרים לפרופיל הזה. אם זו טעות, כתבו לנו.',
  rating: 'נא לבחור ציון.', body_short: 'נא לכתוב לפחות 30 תווים.', consent: 'צריך לאשר את התנאים.', duplicate: 'כבר כתבתם חוות דעת על המשרד הזה בשנה האחרונה.',
  invite: 'קישור ההזמנה לא בתוקף.', words: 'הטקסט כולל ביטויים שהאתר לא מפרסם, כמו לשון הפלגה. נסחו מחדש בבקשה.', login: 'הכניסה לא הצליחה. בקשו קישור חדש.',
  not_enabled: 'זה חלק מהכרטיס המשודרג. אפשר לשדרג בעמוד ההזמנה.', too_big: 'הקובץ גדול מדי.', type: 'אפשר להעלות רק תמונה (PNG, JPG או WEBP).', rules: 'הטקסט לא עומד בכללי הפרסום.',
  not_admin: 'אין הרשאה.', link: 'הקישור לא בתוקף.', status: 'הפעולה כבר בוצעה.',
  msg_topic: 'נא לבחור נושא.', msg_text: 'נא לכתוב את הפנייה.', msg_rate: 'שלחתם היום 5 פניות. אפשר לשלוח שוב מחר, או לכתוב לנו במייל.',
};
export const errText = (j: any) => ERR[j?.error] || 'משהו השתבש. נסו שוב.';

// tiny, safe markdown for sponsored drafts and articles: headings, lists, bold, paragraphs (everything escaped first)
export function mdLite(src: string): string {
  const out: string[] = []; let list = false;
  for (const raw of esc(src).split(/\n/)) {
    const line = raw.trim();
    // bold, and links [text](https://...) only. Links are regular follow links (owner, 13.12.2026, for BestLinks).
    const inline = (t: string) => t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]{1,120})\]\((https:\/\/[^\s)<>"]{4,300})\)/g, '<a href="$2" rel="noopener" target="_blank">$1</a>');
    if (/^[-*] /.test(line)) { if (!list) { out.push('<ul>'); list = true; } out.push(`<li>${inline(line.slice(2))}</li>`); continue; }
    if (list) { out.push('</ul>'); list = false; }
    if (!line) continue;
    const h = line.match(/^(#{2,4}) (.+)$/);
    out.push(h ? `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>` : `<p>${inline(line)}</p>`);
  }
  if (list) out.push('</ul>');
  return out.join('');
}
export const LANGS = ['עברית', 'אנגלית', 'ערבית', 'רוסית', 'צרפתית', 'ספרדית', 'אמהרית', 'יידיש', 'גרמנית', 'איטלקית', 'פורטוגזית', 'רומנית', 'אוקראינית', 'הונגרית', 'פרסית', 'טורקית'];
export const DAYS: [string, string][] = [['sun', 'ראשון'], ['mon', 'שני'], ['tue', 'שלישי'], ['wed', 'רביעי'], ['thu', 'חמישי'], ['fri', 'שישי'], ['sat', 'שבת']];

// gives every label in generated forms a working "for" (screen readers and tap on the label)
let lid = 0;
export function linkLabels(root: ParentNode) {
  root.querySelectorAll<HTMLLabelElement>('.field > label:not([for])').forEach((l) => {
    if (l.querySelector('input,select,textarea')) return;
    const c = l.nextElementSibling as HTMLElement | null;
    if (!c || !/^(INPUT|SELECT|TEXTAREA)$/.test(c.tagName)) return;
    if (!c.id) c.id = 'fx' + ++lid;
    l.htmlFor = c.id;
  });
}
export function autoLink(root: HTMLElement | null) { if (!root) return; linkLabels(root); new MutationObserver(() => linkLabels(root)).observe(root, { childList: true, subtree: true }); }

// layer 3 server (forums, ranking, opt-out, admin of those): the separate function fol-portal
export const FN3 = DB.url + '/functions/v1/fol-portal';
export async function api3(action: string, body: Record<string, unknown> = {}, auth = false): Promise<any> {
  const h: Record<string, string> = { 'content-type': 'application/json', apikey: DB.key };
  if (auth) { const s = await fresh(); if (s) h.authorization = 'Bearer ' + s.access_token; }
  try {
    const r = await fetch(FN3, { method: 'POST', headers: h, body: JSON.stringify({ action, ...body }) });
    const j = await r.json().catch(() => ({}));
    return { ...j, state: j.status, status: r.status };
  } catch { return { status: 0, error: 'network' }; }
}
Object.assign(ERR, {
  title_short: 'הכותרת קצרה מדי: לפחות 8 תווים.', body_short: 'הטקסט קצר מדי.', consent: 'נא לאשר את התנאים.', words: 'יש בטקסט ניסוח שהאתר לא מפרסם (לשון הפלגה או תואר שאסור לפי כללי הלשכה). נא לנסח מחדש.',
  rules: 'הנוסח לא עומד בכללי הפרסום.', already_answered: 'המשרד כבר ענה על השאלה הזו.', firm_not_active: 'רק משרד שאישר בעלות על הפרופיל יכול לענות.',
  topic: 'השאלה לא נמצאה או עדיין לא פורסמה.', forum: 'הפורום לא נמצא.', closed: 'הגשת המועמדות סגורה כרגע.', summary_short: 'התיאור קצר מדי.', link: 'הקישור לא תקין או שפג תוקפו.',
  not_admin: 'אין לך הרשאת ניהול.', login: 'צריך להיכנס קודם.', not_owner: 'החשבון הזה לא מנהל את המשרד הזה.', phase: 'הפעולה לא אפשרית בשלב הנוכחי.',
});
// 7.12.2026: discount codes, lawyers of a firm, the firm's basic details
Object.assign(ERR, {
  discount: 'קוד ההנחה לא נמצא או לא פעיל.', discount_expired: 'תוקף קוד ההנחה הסתיים.', discount_not_started: 'קוד ההנחה עוד לא בתוקף.', discount_plan: 'קוד ההנחה לא חל על המוצר הזה.',
  discount_used_up: 'קוד ההנחה כבר נוצל עד הסוף.', discount_too_big: 'אי אפשר להשתמש בקוד ההנחה הזה במוצר הזה.', too_many: 'אפשר עד 50 עורכי דין במשרד.', license: 'מספר רישיון: ספרות בלבד.',
  mfa_required: 'צריך להזין את הקוד מאפליקציית האימות.',
});
declare const __MONTHLY__: boolean;
if (__MONTHLY__) Object.assign(ERR, {
  monthly_off: 'אי אפשר להזמין כרגע בתשלום חודשי. נסו שוב מאוחר יותר.', no_monthly: 'המוצר הזה לא נמכר בתשלום חודשי.', already_active: 'המקום הזה כבר פעיל אצלכם. אפשר לבחור מקום אחר עכשיו, או לבטל את המנוי הקיים באזור המשרדים ולהזמין את החבילה החדשה כשהוא מסתיים.',
  pay_link: 'הקישור לתשלום לא תקף. אפשר לשלם באזור המשרדים, או לכתוב לנו.', pay_done: 'החודש הזה כבר שולם. אין צורך לשלם שוב.', pay_ended: 'המנוי בוטל או הסתיים, ולכן אין מה לשלם.',
  consent: 'צריך לסמן את האישור לתשלום החודשי.', consent_changed: 'המחיר התעדכן. קראו שוב את האישור וסמנו אותו.', order: 'ההזמנה לא נפתחה. אם המקום הזה כבר בתשלום חודשי, עוברים לשנתי באזור המשרדים.',
  sub_status: 'הפעולה לא אפשרית במצב הנוכחי של המנוי.', sub_busy: 'יש חיוב בטיפול כרגע. נסו שוב בעוד כמה דקות.', body_short: 'הטקסט קצר מדי (לפחות 300 תווים).', business_one: 'עסק שאינו משרד עורכי דין יכול לקנות מאמר אחד בכל הזמנה.', no_credit: 'כל המאמרים בחבילה כבר נוצלו.', credit: 'החבילה לא נמצאה.', id: 'הפריט לא נמצא.',
});
