// Admin dashboard (7.12.2026). Sign-in: the same email code as the firm area, then a second step with an authenticator
// app (Supabase auth two-step, TOTP): a one-time setup with a QR code, then a 6-digit code at least every 12 hours.
// The server refuses every admin call without that second step (aal2) and checks the admin role on every call.
import { api, api3, session, setSession, esc, ils, heDate, $, $$, say, errText, ERR, autoLink } from './api';
import { DB } from '../../config/brand';

const root = $('#admin'); const top = $('[data-top]', root); const view = $('[data-view]', root);
const MFA_HOURS = 12;
type Col = [string, string, ((v: any, r: any) => string)?];
const yes = (v: any) => (v ? 'כן' : '');
const date = (v: any) => esc(heDate(v));
const money = (v: any) => esc(ils(v));
const r2 = (n: number) => Math.round(n * 100) / 100;
const STATUS: Record<string, string> = { active: 'פעיל', expired: 'הסתיים', cancelled: 'בוטל', refunded: 'הוחזר כסף', paid: 'שולם', pending: 'ממתין לתשלום', review: 'לבדיקה', failed: 'נכשל', new: 'חדש',
  verified: 'אומת', approved: 'אושר', rejected: 'נדחה', published: 'מפורסם', hidden: 'מוסתר', held: 'ממתין לבדיקה', queued: 'בתור', writing: 'בכתיבה', done: 'נכתב', skipped: 'דולג', brief: 'בכתיבה', changes: 'בתיקון' };
const st = (v: any) => esc(STATUS[v] || v || '');
const KIND: Record<string, string> = { listing: 'מיקום ברשימה', court: 'עמוד בית משפט', tool: 'חסות על כלי', article: 'כתבה ממומנת', provider: 'נותן שירות', forum: 'מנהל פורום', rank: 'ערכת נבחרים' };
Object.assign(ERR, {
  mfa_required: 'צריך להזין את הקוד מאפליקציית האימות.', days: 'מספר ימים לא תקין.', cancelled: 'המנוי בוטל, אי אפשר להאריך אותו.', not_supported: 'אי אפשר להעניק את המוצר הזה ידנית.',
  no_user: 'אין מייל של משתמש למשרד הזה.', no_firm: 'למנוי הזה אין משרד.', account: 'אי אפשר ליצור חשבון למייל הזה.', code_format: 'קוד הנחה: אותיות באנגלית, ספרות ומקף, 2 עד 32 תווים.',
  code_exists: 'כבר יש קוד כזה.', kind: 'נא לבחור סוג הנחה.', value: 'ערך ההנחה לא תקין (באחוזים: פחות מ 100).', plan: 'אחד המוצרים לא קיים.', dates: 'התאריכים לא תקינים.',
  max_uses: 'מספר השימושים לא תקין.', date: 'נא לבחור תאריך.', amount: 'הסכום לא תקין.', vat: 'המע"מ לא יכול להיות גדול מהסכום.', not_yours: 'אפשר לשנות רק הוצאות שהזנת בעצמך.',
  title_short: 'הכותרת קצרה מדי.', slug: 'שם הקובץ של המאמר לא תקין.', already_queued: 'כבר יש בקשת עדכון פתוחה למאמר הזה.', prio: 'עדיפות: מספר בין 1 ל 5.', status: 'הפעולה לא מתאימה למצב הנוכחי.',
  has_owner: 'כבר יש בעלים מאושרים למשרד הזה.', not_fix: 'אפשר להכין עדכון כרטיס רק מבקשת תיקון.', reply_short: 'התשובה קצרה מדי.', nothing: 'לא שונה שום דבר.', change: 'השינוי לא תקין:', note: 'נא לכתוב איך אימתת (למשל: שיחה למספר שבכרטיס).', firm: 'המשרד לא נמצא.', rules: 'הנוסח לא עומד בכללי הכתיבה:', manual_only: 'צריך אישור ידני.', reason: 'נא לכתוב סיבה.', id: 'הרשומה לא נמצאה.', op: 'פעולה לא מוכרת.',
});

// ---------- sign-in: email code, then the authenticator app ----------
const AUTH = DB.url + '/auth/v1';
async function auth(path: string, method = 'GET', body?: unknown): Promise<any> {
  const s = session(); const h: Record<string, string> = { apikey: DB.key, 'content-type': 'application/json' };
  if (s) h.authorization = 'Bearer ' + s.access_token;
  try { const r = await fetch(AUTH + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined }); const j = await r.json().catch(() => ({})); return { ...j, _status: r.status }; }
  catch { return { _status: 0 }; }
}
function claims(): any { try { const p = session()!.access_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(atob(p + '='.repeat((4 - (p.length % 4)) % 4))); } catch { return {}; } }
function mfaFresh(): boolean {
  const c = claims(); if (c.aal !== 'aal2') return false;
  const t = (c.amr || []).filter((x: any) => x.method === 'totp').map((x: any) => Number(x.timestamp) || 0);
  return t.length > 0 && Math.max(...t) * 1000 > Date.now() - MFA_HOURS * 3600e3 + 5 * 60e3;
}
const box = (k: string) => $(`[data-${k}]`, root);
function only(k: 'login' | 'mfa' | 'app' | 'none') { ['login', 'mfa', 'app'].forEach((x) => box(x).classList.toggle('cm-hidden', x !== k)); }

function showLogin() {
  only('login'); const b = box('login');
  b.innerHTML = `<h2>כניסה לניהול האתר</h2><p class="small muted">שלב 1 מתוך 2: כותבים את המייל של מנהל האתר. נשלח אליו קוד בן 6 ספרות.</p>
    <div class="field"><label for="a-mail">מייל</label><input id="a-mail" type="email" autocomplete="email" dir="ltr" /></div>
    <button type="button" class="btn btn-pine btn-sm" data-send>שליחת קוד</button>
    <div class="field mt2"><label for="a-code">הקוד מהמייל</label><input id="a-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" dir="ltr" /></div>
    <button type="button" class="btn btn-line btn-sm" data-code>המשך</button><div class="msg" data-lmsg role="status"></div>`;
  const m = $('[data-lmsg]', b);
  $('[data-send]', b).addEventListener('click', async () => { const r = await api('login', { email: ($('#a-mail') as HTMLInputElement).value }); say(m, r.status === 200 ? 'אם המייל רשום, נשלח אליו קוד. כדאי לבדוק גם בספאם.' : errText(r), r.status === 200 ? 'ok' : 'bad'); });
  $('[data-code]', b).addEventListener('click', async () => {
    const r = await api('login_verify', { email: ($('#a-mail') as HTMLInputElement).value, code: ($('#a-code') as HTMLInputElement).value });
    if (r.status !== 200) return say(m, errText(r), 'bad');
    setSession(r.session); start();
  });
}
function keepSession(j: any) {
  if (!j.access_token) return false;
  setSession({ access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Number(j.expires_at) || Math.floor(Date.now() / 1000) + Number(j.expires_in || 3600) });
  return true;
}
async function verifyCode(factor: string, code: string): Promise<string> {
  if (!/^\d{6}$/.test(code)) return 'נא להקליד את 6 הספרות מהאפליקציה.';
  const ch = await auth(`/factors/${factor}/challenge`, 'POST', {}); if (!ch.id) return 'לא הצלחנו להתחיל את הבדיקה. נסו שוב.';
  const v = await auth(`/factors/${factor}/verify`, 'POST', { challenge_id: ch.id, code });
  return keepSession(v) ? '' : 'הקוד לא נכון או שפג תוקפו. מקלידים את הקוד שמוצג עכשיו באפליקציה.';
}
async function showMfa() {
  only('mfa'); const b = box('mfa'); b.innerHTML = '<p class="muted">בודקים...</p>';
  const u = await auth('/user'); if (u._status !== 200) { setSession(null); return showLogin(); }
  const totp = (u.factors || []).filter((f: any) => f.factor_type === 'totp');
  const okF = totp.find((f: any) => f.status === 'verified');
  if (okF) {
    b.innerHTML = `<h2>קוד מאפליקציית האימות</h2><p class="small muted">שלב 2 מתוך 2: פותחים את אפליקציית האימות בטלפון ומקלידים את 6 הספרות שמופיעות ליד "מפת הדין".</p>
      <div class="field"><label for="a-totp">קוד בן 6 ספרות</label><input id="a-totp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" dir="ltr" /></div>
      <div class="flex"><button type="button" class="btn btn-pine btn-sm" data-go>כניסה</button><button type="button" class="btn btn-line btn-sm" data-out>יציאה</button></div><div class="msg" data-mmsg role="status"></div>
      <p class="xs muted">אין גישה לטלפון? אפשר לאפס את שלב האימות דרך מסד הנתונים, לפי ההוראות בקובץ ההנחיות למנהל.</p>`;
    const go = async () => { const e = await verifyCode(okF.id, ($('#a-totp') as HTMLInputElement).value.trim()); if (e) return say($('[data-mmsg]', b), e, 'bad'); showApp(); };
    $('[data-go]', b).addEventListener('click', go); $('#a-totp').addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter') go(); });
    $('[data-out]', b).addEventListener('click', () => { setSession(null); location.reload(); });
    ($('#a-totp') as HTMLInputElement).focus();
    return;
  }
  // first time: remove setups that were started and not finished, then a new one
  for (const f of totp) await auth(`/factors/${f.id}`, 'DELETE');
  const en = await auth('/factors', 'POST', { factor_type: 'totp', friendly_name: 'ניהול ' + Date.now().toString(36), issuer: 'מפת הדין' });
  if (!en.id || !en.totp) { b.innerHTML = `<p>לא הצלחנו להתחיל את ההגדרה (${esc(en.msg || en.error_code || en._status)}). נסו שוב בעוד דקה.</p>`; return; }
  const qr = String(en.totp.qr_code || '');
  b.innerHTML = `<h2>הגדרה חד פעמית: אימות בשני שלבים</h2>
    <ol class="small"><li>מתקינים בטלפון אפליקציית אימות, למשל המאמת של גוגל או המאמת של מיקרוסופט (מחפשים בחנות האפליקציות "מאמת").</li><li>באפליקציה בוחרים "הוספה" ואז "סריקת קוד", וסורקים את הריבוע שכאן.</li><li>מקלידים למטה את 6 הספרות שהאפליקציה מציגה.</li></ol>
    ${/^data:image\/svg\+xml/.test(qr) ? `<img src="${esc(qr)}" width="200" height="200" alt="קוד לסריקה בהגדרת אפליקציית האימות" style="background:#fff;padding:8px;border-radius:8px" />` : ''}
    <p class="small">אי אפשר לסרוק? מקלידים באפליקציה את המפתח הזה: <code dir="ltr" style="user-select:all">${esc(en.totp.secret)}</code></p>
    <div class="field"><label for="a-totp">הקוד מהאפליקציה</label><input id="a-totp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" dir="ltr" /></div>
    <button type="button" class="btn btn-pine btn-sm" data-go>סיום ההגדרה</button><div class="msg" data-mmsg role="status"></div>
    <p class="xs muted">אחרי ההגדרה, בכל כניסה (ולפחות פעם ב 12 שעות) מקלידים קוד חדש מהאפליקציה. את המפתח לא שומרים בשום מקום אחר.</p>`;
  $('[data-go]', b).addEventListener('click', async () => { const e = await verifyCode(en.id, ($('#a-totp') as HTMLInputElement).value.trim()); if (e) return say($('[data-mmsg]', b), e, 'bad'); say(top, 'אימות בשני שלבים הוגדר.', 'ok'); showApp(); });
}
let who = '';
async function start() {
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get('login')) { const r = await api('login_verify', { token_hash: h.get('login') }); history.replaceState(null, '', location.pathname); if (r.status === 200) setSession(r.session); }
  if (!session()) return showLogin();
  const me = await api('me', {}, true);
  if (me.status === 401 || me.status === 0) { setSession(null); return showLogin(); }
  if (!me.admin) { only('none'); top.className = 'msg show bad'; top.innerHTML = 'לחשבון הזה אין הרשאת ניהול. <button type="button" class="btn btn-line btn-sm" id="a-out">יציאה</button>'; $('#a-out').addEventListener('click', () => { setSession(null); location.reload(); }); return; }
  who = me.email;
  if (!mfaFresh()) return showMfa();
  showApp();
}

// ---------- the panel ----------
type Tab = { t: string; op?: string; args?: any; cols?: Col[]; acts?: [string, string][]; srv?: 3; fn?: () => Promise<void> };
const TABS: Record<string, Tab> = {
  overview: { t: 'סקירה', fn: () => overview() },
  subs: { t: 'מנויים', fn: () => subs() },
  users: { t: 'משתמשים', fn: () => users() },
  discounts: { t: 'קודי הנחה', fn: () => discounts() },
  money: { t: 'כספים, הכנסות והוצאות', fn: () => finance() },
  stats: { t: 'נתונים', fn: () => stats() },
  articles: { t: 'מאמרים ומדריכים', fn: () => articlesTab() },
  inbox: { t: 'פניות במייל', fn: () => inboxTab() },
  orders: { t: 'הזמנות', op: 'orders', cols: [['created_at', 'תאריך', date], ['plan_id', 'מוצר'], ['firm_name', 'משרד'], ['email', 'מייל'], ['total_ils', 'סכום', money], ['discount_code', 'קוד הנחה'], ['installments', 'תשלומים'], ['status', 'מצב', st], ['refund_ils', 'הוחזר', (v) => (Number(v) ? money(v) : '')], ['provider', 'אמצעי'], ['is_test', 'בדיקה', yes]], acts: [['order_mark_paid', 'סימון כשולם (העברה)'], ['order_cancel', 'ביטול'], ['order_refund', 'החזר כספי']] },
  payments: { t: 'תשלומים', op: 'payments', cols: [['paid_at', 'תאריך', date], ['plan_id', 'מוצר'], ['firm_name', 'משרד'], ['net_ils', 'לפני מע"מ', money], ['vat_ils', 'מע"מ', money], ['total_ils', 'סך הכול', money], ['discount_code', 'קוד הנחה'], ['provider_doc', 'מסמך במורנינג'], ['is_test', 'בדיקה', yes]] },
  renewals: { t: 'חידושים קרובים', op: 'placements', args: { renewals: true }, cols: [['ends_at', 'מסתיים', date], ['kind', 'סוג', (v) => esc(KIND[v] || v)], ['plan_id', 'מוצר'], ['target', 'עמוד'], ['area_slug', 'תחום'], ['city_slug', 'עיר'], ['auto_renew', 'אוטומטי', yes], ['reminders', 'תזכורות', (v) => esc(Object.keys(v || {}).join(', '))]], acts: [['placement_cancel', 'ביטול']] },
  firms: { t: 'משרדים', op: 'firms', cols: [['name', 'שם'], ['slug', 'כתובת'], ['plan', 'חבילה'], ['plan_until', 'עד', date], ['status', 'מצב', st], ['claimed', 'בעלות', yes], ['review_avg', 'ציון'], ['site_ok', 'האתר עונה', (v) => (v === false ? 'לא' : v ? 'כן' : '')], ['is_test', 'בדיקה', yes]], acts: [['firm_hide', 'הסתרה'], ['firm_publish', 'הצגה'], ['profile_unpublish', 'הסרת פרופיל מורחב']] },
  lawyers: { t: 'עורכי דין במשרדים', op: 'lawyers', cols: [['created_at', 'נוסף', date], ['full_name', 'שם'], ['role', 'תפקיד'], ['license_no', 'רישיון'], ['firm_id', 'משרד'], ['status', 'מצב', st], ['hidden_reason', 'סיבה']], acts: [['lawyer_hide', 'הסתרה'], ['lawyer_show', 'הצגה']] },
  reviews: { t: 'חוות דעת', op: 'reviews', cols: [['created_at', 'תאריך', date], ['rating', 'ציון'], ['title', 'כותרת'], ['body', 'טקסט'], ['author_display', 'כותב'], ['status', 'מצב', st], ['moderation', 'סיבות', (v) => esc((v || []).join(', '))]], acts: [['review_publish', 'פרסום'], ['review_hide', 'הסתרה'], ['review_reject', 'דחייה']] },
  removals: { t: 'הסרות ותיקונים', op: 'removals', cols: [['created_at', 'תאריך', date], ['firm_slug', 'משרד'], ['kind', 'סוג'], ['requester_name', 'מבקש'], ['email', 'מייל'], ['details', 'פרטים'], ['status', 'מצב', st], ['owner_verified', 'בעלים מאומת', yes], ['due_at', 'יעד', date]], acts: [['fix_to_inbox', 'הכנת עדכון כרטיס'], ['removal_hide', 'הסתרת המשרד'], ['removal_done', 'טופל'], ['removal_reject', 'דחייה']] },
  claims: { t: 'בקשות בעלות', op: 'claims', cols: [['created_at', 'תאריך', date], ['firm_slug', 'משרד'], ['name', 'שם'], ['email', 'מייל'], ['phone', 'טלפון'], ['license_no', 'רישיון'], ['domain_match', 'מייל בדומיין המשרד', yes], ['status', 'מצב', st]], acts: [['claim_approve', 'אישור'], ['claim_reject', 'דחייה']] },
  placements: { t: 'מיקומים', op: 'placements', cols: [['created_at', 'נוצר', date], ['kind', 'סוג', (v) => esc(KIND[v] || v)], ['plan_id', 'מוצר'], ['target', 'עמוד'], ['area_slug', 'תחום'], ['city_slug', 'עיר'], ['ends_at', 'עד', date], ['status', 'מצב', st], ['is_test', 'בדיקה', yes]], acts: [['placement_cancel', 'ביטול']] },
  sponsored: { t: 'תוכן ממומן', op: 'sponsored', cols: [['created_at', 'תאריך', date], ['title', 'כותרת'], ['brief', 'בקשה', (v) => esc(v ? `${v.topic || ''} ${v.points || ''}` : '')], ['status', 'מצב', st], ['firm_note', 'הערות המשרד'], ['slug', 'כתובת']], acts: [['sponsored_draft', 'שליחת טיוטה לאישור']] },
  forum: { t: 'פורום: לבדיקה', op: 'forum_pending', srv: 3, cols: [['created_at', 'תאריך', date], ['forum_slug', 'פורום'], ['title', 'כותרת'], ['body', 'שאלה'], ['moderation', 'סיבות', (v) => esc(((v && v.issues) || []).join(', ') + (v && v.verified ? '' : ' (טרם אומתה במייל)'))]], acts: [['forum_publish', 'פרסום'], ['forum_reject', 'דחייה']] },
  news: { t: 'חדשות: טיוטות', op: 'news_drafts', srv: 3, cols: [['created_at', 'תאריך', date], ['kind', 'סוג'], ['title', 'כותרת'], ['summary', 'סיכום'], ['source_name', 'מקור'], ['source_url', 'קישור', (v) => `<a href="${esc(v)}" target="_blank" rel="noopener">מקור</a>`]], acts: [['news_publish', 'פרסום'], ['news_hide', 'הסתרה']] },
  forums: { t: 'פורומים: מנהלים', op: 'forums', srv: 3, cols: [['name', 'פורום'], ['moderator_firm_id', 'מנהל הפורום', (v) => (v ? 'יש' : 'אין')], ['moderator_until', 'עד', date]], acts: [['forum_moderator_set', 'קביעה או הסרה']] },
  rank: { t: 'נבחרי השנה', op: 'rank_cycles', srv: 3, cols: [['year', 'שנה'], ['phase', 'שלב', (v) => esc(({ closed: 'סגור', applications: 'הגשת מועמדות', scanning: 'סריקה', review: 'ממתין לאישורך', approved: 'אושר, ממתין לפרסום', published: 'פורסם' } as any)[v] || v)], ['opens', 'פתיחה', date], ['closes', 'סגירה', date], ['publish_on', 'פרסום', date], ['scanned_at', 'נסרק', date], ['report', 'נבחרו', (v) => esc(v ? `${v.selected} מתוך ${v.scored}, ${(v.flagged || []).length} לבדיקה` : '')]], acts: [['rank_scan_now', 'סריקה עכשיו'], ['rank_view', 'הרשימה'], ['rank_apps', 'מועמדויות'], ['rank_approve', 'אישור ופרסום בתאריך']] },
  outbox: { t: 'דואר יוצא', op: 'outbox', cols: [['at', 'זמן', date], ['template', 'סוג'], ['to_masked', 'אל'], ['subject', 'נושא'], ['status', 'מצב'], ['html', 'תוכן', (v) => (v ? '<button type="button" class="btn btn-line btn-sm" data-show>הצגה</button>' : '')]] },
  settings: { t: 'הגדרות', op: 'settings_get' },
};
let current = 'overview', rows: any[] = [];
const A = (op: string, b: any = {}) => api('admin', { op, ...b }, true);
// every answer passes here: a refused second step sends the admin back to the code screen
async function call(p: Promise<any>): Promise<any> { const r = await p; if (r.status === 403 && r.error === 'mfa_required') { showMfa(); throw new Error('mfa'); } if (r.status === 401) { setSession(null); showLogin(); throw new Error('login'); } return r; }
const ok = (r: any, text = 'בוצע.') => say(top, r.status === 200 ? text : errText(r) + (r.issues ? ' ' + r.issues.join(' ') : ''), r.status === 200 ? 'ok' : 'bad');
const tbl = (head: string[], body: string[][], cls = '') => `<div class="cm-table ${cls}"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const btn = (attrs: string, text: string) => `<button type="button" class="btn btn-line btn-sm" ${attrs}>${text}</button>`;
const val = (id: string) => (($('#' + id) as HTMLInputElement | null)?.value || '').trim();

function showApp() {
  only('app');
  $('[data-who]', root).textContent = `מחובר/ת בתור ${who} · אימות בשני שלבים פעיל`;
  $('[data-tabs]', root).innerHTML = Object.entries(TABS).map(([k, v]) => `<button type="button" role="tab" data-t="${k}">${v.t}</button>`).join('');
  $$('[data-tabs] button', root).forEach((b) => b.addEventListener('click', () => load(b.dataset.t!)));
  load(new URLSearchParams(location.hash.slice(1)).get('tab') || 'overview');
}
$('[data-logout]', root).addEventListener('click', () => { setSession(null); location.reload(); });

async function load(tab: string) {
  if (!TABS[tab]) tab = 'overview';
  current = tab; $$('[data-tabs] button', root).forEach((b) => b.setAttribute('aria-selected', String(b.dataset.t === tab)));
  history.replaceState(null, '', '#tab=' + tab);
  const T = TABS[tab]; handler = null; view.innerHTML = '<p class="muted">טוען...</p>'; top.className = 'msg';
  try {
    if (T.fn) return await T.fn();
    const r = await call(T.srv === 3 ? api3('admin_portal', { op: T.op, ...(T.args || {}) }, true) : A(T.op!, T.args || {}));
    if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
    if (tab === 'settings') {
      view.innerHTML = r.rows.map((s: any) => `<div class="field"><label>${esc(s.key)}</label><textarea rows="3" dir="ltr" data-set="${esc(s.key)}">${esc(JSON.stringify(s.value, null, 1))}</textarea><button type="button" class="btn btn-line btn-sm" data-save-set="${esc(s.key)}">שמירה</button></div>`).join('') + '<p class="xs muted">test_mode: true עד ההשקה. mail.test_to: הכתובות היחידות שמקבלות מייל אמיתי במצב בדיקה. mail.admin_to: לאן נשלחות התראות למנהל. sales.whatsapp: מספר לשאלות לפני קנייה (ריק = מוסתר).</p>';
      return;
    }
    rows = r.rows;
    view.innerHTML = rows.length ? `<div class="cm-table"><table><thead><tr>${T.cols!.map((c) => `<th>${c[1]}</th>`).join('')}${T.acts ? '<th>פעולות</th>' : ''}</tr></thead><tbody>${rows.map((row, i) => `<tr data-i="${i}">${T.cols!.map(([k, , f]) => `<td>${f ? f(row[k], row) : esc(row[k] ?? '')}</td>`).join('')}${T.acts ? `<td>${T.acts.map(([op, t]) => `<button type="button" class="btn btn-line btn-sm" data-act="${op}">${t}</button>`).join(' ')}</td>` : ''}</tr>`).join('')}</tbody></table></div>` : '<p>אין רשומות.</p>';
    handler = tableClick;
  } catch (e) { if (!/mfa|login/.test(String(e))) { view.innerHTML = ''; say(top, 'משהו השתבש. נסו שוב.', 'bad'); } }
}
// one click listener for the whole view; each screen sets its own handler
let handler: ((t: HTMLElement) => Promise<void> | void) | null = null;
view.addEventListener('click', async (e) => {
  const t = e.target as HTMLElement;
  try {
    if (t.matches('[data-run]')) { say(top, 'רץ...', 'info'); const r = await call(A(t.dataset.run!)); say(top, r.status === 200 ? 'בוצע.' : errText(r), r.status === 200 ? 'ok' : 'bad'); return; }
    if (t.matches('[data-save-set]')) {
      const k = t.dataset.saveSet!; let value; try { value = JSON.parse(($(`[data-set="${k}"]`, view) as HTMLTextAreaElement).value); } catch { return say(top, 'הנוסח לא תקין: צריך לשמור על המבנה של הסוגריים והמרכאות.', 'bad'); }
      if (k === 'test_mode' && value === false && !confirm('לכבות את מצב הבדיקה? מעכשיו יהיו חיובים אמיתיים ומיילים אמיתיים.')) return;
      ok(await call(A('settings_set', { key: k, value })), 'נשמר.'); return;
    }
    if (handler) await handler(t);
  } catch (err) { if (!/mfa|login/.test(String(err))) say(top, 'משהו השתבש. נסו שוב.', 'bad'); }
});

async function tableClick(b: HTMLElement) {
  const tr = b.closest('tr'); const row = tr ? rows[Number(tr.dataset.i)] : null;
  // the mail is shown inside a sandboxed frame: no script in it can run with the admin's signed-in session
  if (b.matches('[data-show]') && row) { const w = window.open('', '_blank'); if (w) { w.document.write(`<!doctype html><meta charset="utf-8"><title>תצוגת מייל</title><iframe sandbox="" style="border:0;width:100%;height:100vh" srcdoc="${esc(row.html)}"></iframe>`); w.document.close(); } return; }
  if (!b.matches('[data-act]') || !row) return;
  const op = b.dataset.act!; const extra: any = {};
  if (TABS[current].srv === 3) {
    if (op === 'rank_view' || op === 'rank_apps') return rankList(op, row.year);
    if (op === 'rank_approve' && !confirm(`לאשר את רשימת ${row.year}? ההודעות למשרדים יישלחו בתאריך הפרסום.`)) return;
    if (op === 'forum_moderator_set') {
      const fs = (prompt('הכתובת של המשרד (כפי שמופיעה בטבלת המשרדים). להסרת מנהל, להשאיר ריק.') || '').trim();
      const until = fs ? (prompt('עד איזה תאריך? בפורמט 2027-12-31') || '').trim() : '';
      const r = await call(api3('admin_portal', { op, forum: row.slug, firm_slug: fs, until }, true)); ok(r, 'נשמר.'); if (r.status === 200) load(current); return;
    }
    const r = await call(api3('admin_portal', { op, id: row.id, year: row.year }, true)); ok(r, r.note || 'בוצע.'); if (r.status === 200) load(current); return;
  }
  if (op === 'sponsored_draft') { extra.title = prompt('כותרת המאמר') || ''; extra.body_md = prompt('טקסט המאמר. אפשר גם לשלוח מהמערכת של צוות התוכן.') || ''; if (!extra.title) return; }
  if (op === 'order_mark_paid') { extra.ref = prompt('אסמכתא של ההעברה') || ''; if (!extra.ref) return; }
  if (op === 'order_cancel' || op === 'order_refund') return orderCancel(row, op === 'order_refund');
  if (op === 'claim_approve') return claimPreview(row);
  if (op === 'fix_to_inbox') { const q = await call(A(op, { id: row.id })); ok(q, q.again ? 'הבקשה כבר נמצאת בפניות במייל.' : 'הבקשה עברה לפניות במייל. שם בודקים, מתקנים ושולחים.'); if (q.status === 200) load('inbox'); return; }
  if (op === 'lawyer_hide') extra.reason = prompt('סיבה להסתרה (לא חובה)') || '';
  if (['firm_hide', 'removal_reject', 'claim_reject', 'placement_cancel'].includes(op) && !confirm('לבצע?')) return;
  let r = await call(A(op, { id: row.id, ...extra }));
  if (op === 'claim_approve' && r.status === 409 && r.error === 'has_owner' && confirm('למשרד הזה כבר יש בעלים מאושרים. להוסיף את המבקש כבעלים נוסף?')) r = await call(A(op, { id: row.id, second: true }));
  ok(r); if (r.status === 200) load(current);
}
async function orderCancel(o: any, refund: boolean) {
  const reason = (prompt(refund ? 'סיבת ההחזר (תופיע במייל ללקוח)' : 'סיבת הביטול (תופיע במייל ללקוח)') || '').trim(); if (!reason) return;
  let amount = 0;
  if (refund) { amount = Number((prompt(`סכום ההחזר בשקלים, כולל מע"מ (עד ${o.paid_amount ?? o.total_ils})`, String(o.paid_amount ?? o.total_ils)) || '').replace(/[^\d.]/g, '')); if (!(amount > 0)) return; }
  const close = confirm('לסגור גם את המיקומים שנקנו בהזמנה הזו? (אישור = כן, ביטול = להשאיר אותם פעילים)');
  if (!confirm(`${refund ? `לרשום החזר של ${ils(amount)}` : 'לבטל את ההזמנה'} ולשלוח ללקוח מייל אישור?`)) return;
  const r = await call(A('order_cancel', { id: o.id, refund, amount, reason, close }));
  ok(r, refund ? 'נרשם. עכשיו מוציאים במורנינג מסמך זיכוי ומחזירים את הכסף (ההוראות בקובץ ההנחיות).' : 'ההזמנה בוטלה.'); if (r.status === 200) load(current);
}

// ---------- the mail preview: the exact mail, in a sandboxed frame (no script runs with the admin's session) ----------
const frame = (html: string) => `<iframe sandbox="" title="תצוגה מקדימה של המייל" style="width:100%;height:560px;border:1px solid #E6E2D8;border-radius:8px;background:#fff" srcdoc="${esc(html)}"></iframe>`;
const offerBox = (checked: boolean) => `<label class="check"><input type="checkbox" data-with-offer ${checked ? 'checked' : ''} /><span>לצרף את החבילות והקישורים האישיים (אם מותר: לא ברשימת ההסרה ולא נשלח למשרד ב 30 הימים האחרונים)</span></label>`;
// claims: approving shows the mail first; the second click approves the claim and sends that mail
async function claimPreview(c: any, withOffer = true) {
  const q = await call(A('claim_preview', { id: c.id, include_offer: withOffer }));
  if (q.status !== 200) return ok(q);
  const box = document.createElement('div'); box.className = 'cm-panel mt2'; box.setAttribute('data-preview', '');
  box.innerHTML = `<h2>אישור בעלות: ${esc(c.firm_slug || '')}</h2><p class="small">המייל יישלח אל ${esc(q.to)}. נושא: <b>${esc(q.subject)}</b></p><p class="small muted">${esc(q.offer_note)}</p>${offerBox(withOffer)}
    ${frame(q.html)}<div class="flex mt2"><button type="button" class="btn btn-pine btn-sm" data-cok>אישור הבעלות ושליחת המייל</button>${btn('data-cno', 'ביטול')}</div>`;
  $$('[data-preview]', view).forEach((x) => x.remove()); view.prepend(box); box.scrollIntoView({ behavior: 'smooth' });
  $('[data-with-offer]', box).addEventListener('change', (e) => claimPreview(c, (e.target as HTMLInputElement).checked));
  $('[data-cno]', box).addEventListener('click', () => box.remove());
  $('[data-cok]', box).addEventListener('click', async () => {
    let r = await call(A('claim_approve', { id: c.id, include_offer: withOffer }));
    if (r.status === 409 && r.error === 'has_owner' && confirm('למשרד הזה כבר יש בעלים מאושרים. להוסיף את המבקש כבעלים נוסף?')) r = await call(A('claim_approve', { id: c.id, include_offer: withOffer, second: true }));
    ok(r, `הבעלות אושרה. המייל: ${r.mail === 'sent' ? 'נשלח' : r.mail === 'outbox' ? 'נשמר בתיבת היוצא' : r.mail || ''}. ${r.note || ''}`); if (r.status === 200) load('claims');
  });
}

// ---------- mail inbox: what firms wrote to the site address. Nothing is sent or changed without a click here. ----------
const IDENT: Record<string, string> = { verified: 'מאומת (כתובת מאושרת או דומיין האתר)', verified_manual: 'אומת ביד', needs_verification: 'צריך אימות בטלפון של הכרטיס', no_firm: 'לא זוהה משרד' };
const ISTAT: Record<string, string> = { new: 'חדש', sending: 'נשלח עכשיו', sent: 'נשלח', rejected: 'נדחה', error: 'שגיאה' };
let IB: any = null;
async function inboxTab(state = 'open') {
  const r = await call(A('inbox', { state }));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  IB = r; const list: any[] = r.rows || [];
  view.innerHTML = `<p class="small muted">מיילים שמשרדים שלחו לכתובת האתר. לכל פנייה הוכנו שינוי מוצע ותשובה. שום דבר לא נשלח ושום פרט לא משתנה עד שלוחצים "אישור ושליחה" אחרי התצוגה המקדימה. שולח שלא אומת מקבל רק בקשה לאשר בטלפון של הכרטיס.</p>
    <div class="flex" style="flex-wrap:wrap;gap:var(--sp-8)">${[['open', 'פתוחות'], ['done', 'שטופלו'], ['all', 'הכול']].map(([k, t]) => btn(`data-state="${k}" aria-pressed="${k === state}"`, t)).join('')}</div>
    ${list.length ? tbl(['התקבל', 'מאת', 'נושא', 'משרד', 'זהות', 'שינוי מוצע', 'מצב', ''], list.map((x, i) => [date(x.received_at), esc(x.from_email), esc(x.subject || ''), esc(x.firm_name || 'לא זוהה') + (x.is_test ? ' <span class="xs muted">(בדיקה)</span>' : ''),
      esc(IDENT[x.identity] || x.identity), esc((x.proposed_text || []).join(' · ') || 'אין'), esc(ISTAT[x.status] || x.status), btn(`data-open="${i}"`, 'פתיחה')]), 'mt2') : '<p class="mt2">אין פניות ברשימה הזו.</p>'}
    <div data-ibox></div>`;
  handler = async (t) => {
    if (t.dataset.state) return inboxTab(t.dataset.state);
    if (t.dataset.open !== undefined) return inboxItem(list[Number(t.dataset.open)], state);
  };
}
function inboxItem(x: any, state: string) {
  const el = $('[data-ibox]', view); const p = x.proposed || {}; const open = ['new', 'error'].includes(x.status);
  const opt = (map: Record<string, string>, sel: string[]) => Object.entries(map).sort((a, b) => a[1].localeCompare(b[1], 'he')).map(([k, v]) => `<option value="${esc(k)}" ${sel.includes(k) ? 'selected' : ''}>${esc(v)}</option>`).join('');
  el.innerHTML = `<div class="cm-panel mt2"><h2>${esc(x.subject || 'בלי נושא')}</h2>
    <p class="small">מאת ${esc(x.from_name ? x.from_name + ' ' : '')}&lt;${esc(x.from_email)}&gt; · ${date(x.received_at)} · ${x.source === 'fix_request' ? 'בקשת תיקון מהאתר' : 'מייל'}</p>
    <div class="small" style="white-space:pre-wrap;background:#F6F5F1;padding:12px;border-radius:8px;max-height:260px;overflow:auto">${esc(x.body_text || '')}</div>
    <p class="mt2"><b>משרד:</b> ${esc(x.firm_name || 'לא זוהה')}${x.firm_slug ? ` (${esc(x.firm_slug)})` : ''}${x.firm_phone ? ` · הטלפון בכרטיס: <span dir="ltr">${esc(x.firm_phone)}</span>` : ''}<br><b>זהות השולח:</b> ${esc(IDENT[x.identity] || x.identity)}${x.identity_note ? ` · ${esc(x.identity_note)}` : ''}</p>
    ${(x.proposed_issues || []).length ? `<p class="small" style="color:#8a1c1c">לא נכנס לשינוי: ${esc(x.proposed_issues.join(' '))}</p>` : ''}
    ${open ? `<div class="field"><label for="i-firm">משרד אחר? כתובת המשרד (מהטבלה "משרדים")</label><input id="i-firm" dir="ltr" placeholder="${esc(x.firm_slug || '')}" /></div>
    <h3 class="mt2">השינוי המוצע בכרטיס</h3><p class="xs muted">שדה ריק = לא משנים אותו. השינוי נכנס רק לשולח מאומת, ורק אחרי "אישור ושליחה".</p>
    <div class="row2"><div class="field"><label for="i-name">שם המשרד</label><input id="i-name" value="${esc(p.name || '')}" maxlength="120" /></div><div class="field"><label for="i-phone">טלפון</label><input id="i-phone" dir="ltr" value="${esc(p.phone || '')}" /></div></div>
    <div class="row2"><div class="field"><label for="i-addr">כתובת</label><input id="i-addr" value="${esc(p.address || '')}" maxlength="160" /></div><div class="field"><label for="i-web">אתר המשרד</label><input id="i-web" dir="ltr" value="${esc(p.website || '')}" /></div></div>
    <div class="row2"><div class="field"><label for="i-city">עיר</label><select id="i-city"><option value="">בלי שינוי</option>${opt(IB.cities || {}, p.city_slug ? [p.city_slug] : [])}</select></div><div class="field"><label for="i-areas">תחומי עיסוק (בלי בחירה = בלי שינוי)</label><select id="i-areas" multiple size="5">${opt(IB.areas || {}, p.areas || [])}</select></div></div>
    <h3 class="mt2">התשובה</h3><div class="field"><label for="i-subj">נושא (לתשובה בלי שינוי)</label><input id="i-subj" value="${esc(x.reply_subject || '')}" maxlength="150" /></div>
    <div class="field"><label for="i-reply">הטקסט בראש המייל</label><textarea id="i-reply" rows="6">${esc(x.reply_text || '')}</textarea></div>
    <div class="flex" style="flex-wrap:wrap;gap:var(--sp-8)">${btn('data-isave', 'שמירת העריכה')} ${x.identity === 'needs_verification' ? btn('data-iver', 'אימתתי בטלפון של הכרטיס') : ''} <button type="button" class="btn btn-pine btn-sm" data-iprev>תצוגה מקדימה ושליחה</button> ${btn('data-irej', 'דחייה')}</div><div data-iprevbox></div>`
    : `<p class="small">מצב: ${esc(ISTAT[x.status] || x.status)}${x.result && x.result.mail ? ` · המייל: ${esc(x.result.mail)}${x.result.offer ? ' · עם החבילות' : ''}` : ''}</p>`}</div>`;
  el.scrollIntoView({ behavior: 'smooth' });
  if (!open) return;
  const proposed = () => { const o: any = {}; const v = (id: string) => val(id); if (v('i-name')) o.name = v('i-name'); if (v('i-phone')) o.phone = v('i-phone'); if (v('i-addr')) o.address = v('i-addr'); if (v('i-web')) o.website = v('i-web'); if (v('i-city')) o.city_slug = v('i-city');
    const ar = [...($('#i-areas') as HTMLSelectElement).selectedOptions].map((o2) => o2.value); if (ar.length) o.areas = ar; return o; };
  const save = async () => { const q = await call(A('inbox_update', { id: x.id, reply_text: ($('#i-reply') as HTMLTextAreaElement).value, reply_subject: val('i-subj'), proposed: proposed(), ...(val('i-firm') ? { firm_slug: val('i-firm') } : {}) })); if (q.status !== 200) { ok(q); return false; } return true; };
  const preview = async (withOffer: boolean) => {
    const q = await call(A('inbox_preview', { id: x.id, include_offer: withOffer })); if (q.status !== 200) return ok(q);
    const pb = $('[data-iprevbox]', el);
    pb.innerHTML = `<div class="mt2"><p class="small">אל ${esc(q.to)} · נושא: <b>${esc(q.subject)}</b></p>${q.changes && q.changes.length ? `<p class="small">ישתנה בכרטיס: ${esc(q.changes.map((c: any) => `${c.label}: ${c.from} ל ${c.to}`).join(' · '))}</p>` : '<p class="small">שום פרט בכרטיס לא ישתנה.</p>'}${(q.issues || []).length ? `<p class="small" style="color:#8a1c1c">${esc(q.issues.join(' '))}</p>` : ''}<p class="small muted">${esc(q.offer_note)}</p>${q.verified ? offerBox(withOffer) : ''}${frame(q.html)}
      <div class="flex mt2"><button type="button" class="btn btn-pine btn-sm" data-isend ${(q.issues || []).length ? 'disabled' : ''}>אישור ושליחה</button></div></div>`;
    $('[data-with-offer]', pb)?.addEventListener('change', (e) => preview((e.target as HTMLInputElement).checked));
    $('[data-isend]', pb).addEventListener('click', async () => { const r = await call(A('inbox_send', { id: x.id, include_offer: withOffer })); ok(r, `נשלח (${r.mail === 'sent' ? 'נשלח' : r.mail === 'outbox' ? 'נשמר בתיבת היוצא' : r.mail}). שינויים בכרטיס: ${r.applied || 0}. ${r.note || ''}`); if (r.status === 200) inboxTab(state); });
    pb.scrollIntoView({ behavior: 'smooth' });
  };
  $('[data-isave]', el).addEventListener('click', async () => { if (await save()) { say(top, 'נשמר.', 'ok'); inboxTab(state); } });
  $('[data-iprev]', el).addEventListener('click', async () => { if (await save()) preview(true); });
  $('[data-iver]', el)?.addEventListener('click', async () => { const note = (prompt('איך אימתת? למשל: שיחה למספר שבכרטיס, דיברתי עם עורכת הדין') || '').trim(); if (!note) return; const q = await call(A('inbox_verify', { id: x.id, note })); ok(q, 'סומן כמאומת. עכשיו אפשר לראות תצוגה מקדימה ולשלוח.'); if (q.status === 200) inboxTab(state); });
  $('[data-irej]', el).addEventListener('click', async () => { if (!confirm('לדחות את הפנייה? לא יישלח שום מייל.')) return; const q = await call(A('inbox_reject', { id: x.id })); ok(q, 'נדחתה.'); if (q.status === 200) inboxTab(state); });
}

// ---------- overview ----------
async function overview() {
  const [a, b, arts] = await Promise.all([call(A('overview')), call(A('overview2')), articlesData()]);
  if (a.status !== 200 || b.status !== 200) { view.innerHTML = ''; return say(top, errText(a.status !== 200 ? a : b), 'bad'); }
  const last = [...(arts?.articles || [])].filter((x: any) => x.published && !x.scheduled).map((x: any) => x.published).sort().pop();
  const kv = (t: string, v: string, sub = '') => `<div>${t}<b>${v}</b>${sub ? `<span class="xs muted">${sub}</span>` : ''}</div>`;
  view.innerHTML = `${a.test_mode ? '<div class="cm-test">מצב בדיקה פעיל: אין חיובים אמיתיים, ומיילים יוצאים רק לכתובות הבדיקה. כל השאר נשמר בתיבת הדואר היוצא.</div>' : ''}
    <h2 class="mt2">הכנסות (בלי רכישות בדיקה)</h2><div class="cm-kv">${kv('היום', money(b.revenue_today.total), `${b.revenue_today.n} תשלומים`)}${kv('7 ימים', money(b.revenue_7.total), `${b.revenue_7.n} תשלומים`)}${kv('30 יום', money(b.revenue_30.total), `לפני מע"מ ${ils(b.revenue_30.net)}`)}${kv('הוצאות החודש', money(b.expenses_month))}${kv('הכנסות מאז ההתחלה', money(a.revenue))}</div>
    <h2 class="mt2">מה מחכה לך</h2><div class="cm-kv">${kv('מנויים פעילים', esc(b.subs_active))}${kv('בקשות בעלות פתוחות', esc(b.claims_open))}${kv('חוות דעת לבדיקה', esc(b.reviews_pending))}${kv('תשלומים לבדיקה', esc(a.orders_review))}${kv('הזמנות ממתינות לתשלום', esc(a.orders_pending))}${kv('חידושים ב 30 יום', esc(a.renewals_30))}${kv('בקשות הסרה פתוחות', esc(a.removals_open))}${kv('כתבות ממומנות לכתיבה', esc(a.sponsored_briefs))}${kv('אתרי משרדים שלא עונים', esc(a.sites_broken))}${kv('מיילים בתיבת היוצא', esc(a.outbox))}</div>
    <h2 class="mt2">תוכן</h2><div class="cm-kv">${kv('נושאים בתור הכתיבה', esc(b.queue))}${kv('המאמר האחרון', last ? esc(heDate(last)) : 'אין')}${kv('מאמרים באתר', esc((arts?.articles || []).length))}${kv('קודי הנחה פעילים', esc(b.discounts_active))}</div>
    <p class="mt2">${btn('data-run="run_daily"', 'הרצת המשימה היומית עכשיו')} ${btn('data-run="site_check"', 'בדיקת אתרי משרדים')}</p>`;
}

// ---------- subscriptions ----------
async function subs(state = 'active') {
  const r = await call(A('subs', { state }));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  const list: any[] = r.rows;
  view.innerHTML = `<div class="flex" style="flex-wrap:wrap;gap:var(--sp-8)">${[['active', 'פעילים'], ['ended', 'שהסתיימו או בוטלו'], ['all', 'הכול']].map(([k, t]) => btn(`data-state="${k}" aria-pressed="${k === state}"`, t)).join('')}</div>
    ${list.length ? tbl(['משרד', 'מוצר', 'סוג', 'מיקום', 'התחלה', 'סיום', 'חידוש אוטומטי', 'מצב', 'איך ניתן', 'פעולות'], list.map((p, i) => [
      esc(p.firm_name) + (p.is_test ? ' <span class="xs muted">(בדיקה)</span>' : ''), esc(p.plan_name), esc(KIND[p.kind] || p.kind), esc([p.area_slug, p.city_slug, p.target].filter(Boolean).join(', ')),
      date(p.starts_at), date(p.ends_at), p.auto_renew && !p.auto_renew_cancelled_at ? 'כן' : '', st(p.status), p.manual ? 'הענקה ידנית' : p.paid_ils !== null ? 'בתשלום ' + money(p.paid_ils) : '',
      `${p.status !== 'cancelled' ? btn(`data-ext="${i}"`, 'הארכה') : ''} ${p.status === 'active' ? btn(`data-can="${i}"`, 'ביטול') : ''} ${p.firm_slug ? btn(`data-acc="${i}"`, 'שליחת קישור כניסה') : ''}`]), 'mt2') : '<p class="mt2">אין מנויים ברשימה הזו.</p>'}
    <h2 class="mt2">הענקת חבילה ידנית (בלי חיוב)</h2>
    <p class="small muted">למשל לשותף או לפיצוי. נרשמת הזמנה של 0 ₪ שמסומנת "הענקה ידנית", והחבילה מופעלת כמו אחרי תשלום. לא נשלח מייל ללקוח.</p>
    <div class="row2"><div class="field"><label for="g-firm">כתובת המשרד (מהטבלה "משרדים")</label><input id="g-firm" dir="ltr" /></div>
    <div class="field"><label for="g-plan">חבילה</label><select id="g-plan"><option value="local">מקומית</option><option value="regional">אזורית</option><option value="national">ארצית</option><option value="card-upgrade">שדרוג כרטיס</option><option value="court-page">עמוד בית משפט</option><option value="tool-sponsor">חסות על כלי</option><option value="forum-moderator">מנהל פורום</option></select></div></div>
    <div class="row2"><div class="field"><label for="g-area">תחום (לחבילות מיקום)</label><input id="g-area" dir="ltr" placeholder="real-estate" /></div><div class="field"><label for="g-city">עיר (מקומית ואזורית)</label><input id="g-city" dir="ltr" placeholder="tel-aviv" /></div></div>
    <div class="row2"><div class="field"><label for="g-target">עמוד (בית משפט, כלי או פורום)</label><input id="g-target" dir="ltr" /></div><div class="field"><label for="g-note">הערה</label><input id="g-note" maxlength="200" /></div></div>
    <button type="button" class="btn btn-pine btn-sm" data-grant>הענקה</button>`;
  handler = async (t) => {
    if (t.dataset.state) return subs(t.dataset.state);
    const p = list[Number(t.dataset.ext ?? t.dataset.can ?? t.dataset.acc)];
    if (t.dataset.ext !== undefined) { const d = Number(prompt('בכמה ימים להאריך?', '30')); if (!(d > 0)) return; const q = await call(A('sub_extend', { id: p.id, days: d })); ok(q, q.ends_at ? `הוארך עד ${heDate(q.ends_at)}.` : 'בוצע.'); if (q.status === 200) subs(state); return; }
    if (t.dataset.can !== undefined) { if (!confirm(`לבטל את ${p.plan_name} של ${p.firm_name}? המיקום יורד מהאתר בעדכון הקרוב.`)) return; const q = await call(A('sub_cancel', { id: p.id })); ok(q, 'בוטל.'); if (q.status === 200) subs(state); return; }
    if (t.dataset.acc !== undefined) { const q = await call(A('sub_access', { id: p.id })); ok(q, 'נשלח: ' + (q.sent || []).join(', ')); return; }
    if (t.matches('[data-grant]')) {
      const plan = val('g-plan'); const listing = ['local', 'regional', 'national'].includes(plan);
      const body: any = { firm_slug: val('g-firm'), plan, note: val('g-note') };
      if (listing) body.slots = [{ area: val('g-area'), city: plan === 'national' ? null : val('g-city') || null }]; else if (plan !== 'card-upgrade') body.target = val('g-target');
      if (!confirm('להעניק את החבילה בלי חיוב?')) return;
      const q = await call(A('sub_grant', body)); ok(q, q.ends_at ? `הוענק עד ${heDate(q.ends_at)}.` : 'הוענק.'); if (q.status === 200) subs(state);
    }
  };
}

// ---------- users ----------
async function users() {
  const r = await call(A('users'));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  const fu: any[] = r.firm_users || [];
  view.innerHTML = `<h2>משתמשי המשרדים</h2>${fu.length ? tbl(['מייל', 'משרד', 'תפקיד', 'בעלות מאושרת', 'כניסה אחרונה', 'נוסף', 'פעולות'], fu.map((x: any, i: number) => [esc(x.email), esc(x.firm_name || '') + (x.is_test ? ' <span class="xs muted">(בדיקה)</span>' : ''), x.role === 'editor' ? 'עורך' : 'בעלים', yes(x.claimed), x.last_sign_in_at ? date(x.last_sign_in_at) : 'עוד לא נכנס', date(x.added_at), btn(`data-rm="${i}"`, 'הסרת גישה')])) : '<p>אין עדיין משתמשים.</p>'}
    <h2 class="mt2">הוספת משתמש למשרד</h2><p class="small muted">המשתמש מקבל מייל עם קוד וקישור כניסה לאזור המשרדים. במצב בדיקה המייל נשמר בתיבת היוצא (חוץ מכתובות הבדיקה).</p>
    <div class="row2"><div class="field"><label for="u-mail">מייל</label><input id="u-mail" type="email" dir="ltr" /></div><div class="field"><label for="u-firm">כתובת המשרד (מהטבלה "משרדים")</label><input id="u-firm" dir="ltr" /></div></div>
    <div class="field"><label for="u-role">תפקיד</label><select id="u-role"><option value="owner">בעלים</option><option value="editor">עורך</option></select></div>
    <button type="button" class="btn btn-pine btn-sm" data-add>הוספה ושליחת מייל</button>
    <h2 class="mt2">מנהלי האתר</h2>${tbl(['מייל', 'אימות בשני שלבים', 'כניסה אחרונה', 'נוסף'], (r.admins || []).map((x: any) => [esc(x.email) + (x.banned ? ' <span class="xs muted">(חסום)</span>' : ''), x.mfa ? 'פעיל' : 'עוד לא הוגדר', x.last_sign_in_at ? date(x.last_sign_in_at) : '', date(x.added_at)]))}
    <p class="xs muted">מטעמי אבטחה, הוספה והסרה של מנהלים נעשות רק במסד הנתונים (ההוראות בקובץ ההנחיות למנהל), לא מהמסך הזה.</p>`;
  handler = async (t) => {
    if (t.dataset.rm !== undefined) { const x = fu[Number(t.dataset.rm)]; if (!confirm(`להסיר את הגישה של ${x.email} למשרד ${x.firm_name}?`)) return; const q = await call(A('user_remove', { firm_id: x.firm_id, user_id: x.user_id })); ok(q, 'הגישה הוסרה.'); if (q.status === 200) users(); return; }
    if (t.matches('[data-add]')) { const q = await call(A('user_add', { email: val('u-mail'), firm_slug: val('u-firm'), role: val('u-role') })); ok(q, q.mail === 'sent' ? 'נוסף, והמייל נשלח.' : 'נוסף. המייל נשמר בתיבת היוצא.'); if (q.status === 200) users(); }
  };
}

// ---------- discount codes ----------
async function discounts() {
  const r = await call(A('discounts'));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  const list: any[] = r.rows || [];
  view.innerHTML = `${list.length ? tbl(['קוד', 'הנחה', 'מוצרים', 'מתאריך', 'עד תאריך', 'שימושים', 'מקסימום', 'פעיל', 'הערה', ''], list.map((d: any, i: number) => [`<b dir="ltr">${esc(d.code)}</b>${d.is_test ? ' <span class="xs muted">(בדיקה)</span>' : ''}`,
      d.kind === 'percent' ? `${esc(d.value)}%` : `${money(d.value)} לפני מע"מ`, esc((d.plan_ids || []).join(', ') || 'כל המוצרים'), date(d.valid_from), date(d.valid_until), `${esc(d.uses)}${d.test_uses ? ` (ועוד ${esc(d.test_uses)} בבדיקה)` : ''}`, esc(d.max_uses ?? 'ללא'), yes(d.active), esc(d.note || ''),
      btn(`data-tog="${i}"`, d.active ? 'השבתה' : 'הפעלה')])) : '<p>אין עדיין קודי הנחה.</p>'}
    <h2 class="mt2">קוד חדש</h2><p class="small muted">ההנחה יורדת מהמחיר לפני מע"מ, והמע"מ מחושב על הסכום אחרי ההנחה. שימוש נספר רק אחרי שהתשלום אושר. בקוד עם מקסימום שימושים, הזמנות שממתינות לתשלום בשעתיים האחרונות שומרות מקום.</p>
    <div class="row2"><div class="field"><label for="d-code">הקוד (אותיות באנגלית, ספרות ומקף)</label><input id="d-code" dir="ltr" maxlength="32" /></div>
    <div class="field"><label for="d-kind">סוג</label><select id="d-kind"><option value="percent">אחוז מהמחיר</option><option value="fixed">סכום קבוע בשקלים (לפני מע"מ)</option></select></div></div>
    <div class="row2"><div class="field"><label for="d-val">ערך</label><input id="d-val" inputmode="decimal" /></div><div class="field"><label for="d-max">מקסימום שימושים (ריק = ללא הגבלה)</label><input id="d-max" inputmode="numeric" /></div></div>
    <div class="row2"><div class="field"><label for="d-from">בתוקף מתאריך (לא חובה)</label><input id="d-from" type="date" /></div><div class="field"><label for="d-until">בתוקף עד תאריך, כולל (לא חובה)</label><input id="d-until" type="date" /></div></div>
    <fieldset class="field" style="border:0;padding:0"><legend>לאילו מוצרים (בלי סימון = כולם)</legend><div class="flex" style="flex-wrap:wrap">${[['local', 'מקומית'], ['regional', 'אזורית'], ['national', 'ארצית'], ['card-upgrade', 'שדרוג כרטיס'], ['court-page', 'עמוד בית משפט'], ['tool-sponsor', 'חסות על כלי'], ['sponsored-article', 'כתבה ממומנת'], ['service-provider', 'נותני שירות'], ['forum-moderator', 'מנהל פורום']].map(([k, t]) => `<label class="check"><input type="checkbox" data-dplan value="${k}" /><span>${t}</span></label>`).join('')}</div></fieldset>
    <div class="field"><label for="d-note">הערה לעצמך</label><input id="d-note" maxlength="300" /></div>
    <label class="check"><input type="checkbox" id="d-test" /><span>קוד בדיקה</span></label>
    <button type="button" class="btn btn-pine btn-sm" data-new>יצירת הקוד</button>`;
  handler = async (t) => {
    if (t.dataset.tog !== undefined) { const d = list[Number(t.dataset.tog)]; const q = await call(A('discount_active', { id: d.id, active: !d.active })); ok(q); if (q.status === 200) discounts(); return; }
    if (t.matches('[data-new]')) {
      const q = await call(A('discount_create', { code: val('d-code'), kind: val('d-kind'), value: Number(val('d-val')), max_uses: val('d-max') || null, valid_from: val('d-from') || null, valid_until: val('d-until') || null,
        plan_ids: $$('[data-dplan]', view).filter((c) => (c as HTMLInputElement).checked).map((c) => (c as HTMLInputElement).value), note: val('d-note'), test: ($('#d-test') as HTMLInputElement).checked }));
      ok(q, `הקוד ${q.code || ''} נוצר.`); if (q.status === 200) discounts();
    }
  };
}

// ---------- money: income and expenses by month, CSV ----------
let FIN: any = null;
async function finance() {
  const r = await call(A('finance', { months: 24 }));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  FIN = r;
  const real = r.orders.filter((o: any) => !o.is_test);
  // a refund lowers the order's income: net and VAT in proportion
  const inc = (o: any) => { const t = Number(o.total_ils || 0), rf = Number(o.refund_ils || 0), n = Number(o.net_ils || 0); const rn = t > 0 ? r2(rf * n / t) : 0; return { net: n - rn, vat: Number(o.vat_ils || 0) - (rf - rn), total: t - rf }; };
  const months = new Map<string, any>();
  const m = (k: string) => { if (!months.has(k)) months.set(k, { net: 0, vat: 0, total: 0, n: 0, exp: 0, expVat: 0 }); return months.get(k); };
  real.forEach((o: any) => { const x = m(String(o.paid_at).slice(0, 7)), i = inc(o); x.net += i.net; x.vat += i.vat; x.total += i.total; x.n++; });
  r.expenses.filter((e: any) => !e.is_test).forEach((e: any) => { const x = m(String(e.date).slice(0, 7)); x.exp += Number(e.amount_ils); x.expVat += Number(e.vat_ils); });
  const keys = [...months.keys()].sort().reverse();
  const tot = keys.reduce((a, k) => { const x = months.get(k); return { net: a.net + x.net, exp: a.exp + x.exp - x.expVat }; }, { net: 0, exp: 0 });
  const cats: string[] = r.cats || [];
  view.innerHTML = `<div class="cm-kv"><div>הכנסות לפני מע"מ<b>${money(tot.net)}</b><span class="xs muted">מאז ${esc(heDate(r.from))}</span></div><div>הוצאות לפני מע"מ<b>${money(tot.exp)}</b></div><div>רווח לפני מס<b>${money(tot.net - tot.exp)}</b></div><div>רכישות בדיקה<b>${r.orders.length - real.length}</b></div></div>
    <h2 class="mt2">לפי חודש</h2>${keys.length ? tbl(['חודש', 'תשלומים', 'הכנסות לפני מע"מ', 'מע"מ שנגבה', 'הוצאות (כולל מע"מ)', 'מע"מ בהוצאות', 'רווח לפני מס'], keys.map((k) => { const x = months.get(k); return [esc(k), String(x.n), money(x.net), money(x.vat), money(x.exp), money(x.expVat), money(x.net - (x.exp - x.expVat))]; })) : '<p>אין עדיין נתונים.</p>'}
    <p class="mt2">${btn('data-csv="income"', 'הורדת קובץ הכנסות לאקסל')} ${btn('data-csv="expenses"', 'הורדת קובץ הוצאות לאקסל')}</p>
    <h2 class="mt2">הוצאה חדשה</h2><input type="hidden" id="e-id" />
    <div class="row2"><div class="field"><label for="e-date">תאריך</label><input id="e-date" type="date" value="${new Date().toISOString().slice(0, 10)}" /></div><div class="field"><label for="e-cat">קטגוריה</label><select id="e-cat">${cats.map((c) => `<option>${esc(c)}</option>`).join('')}</select></div></div>
    <div class="row2"><div class="field"><label for="e-vendor">ספק</label><input id="e-vendor" maxlength="120" /></div><div class="field"><label for="e-note">הערה</label><input id="e-note" maxlength="500" /></div></div>
    <div class="row2"><div class="field"><label for="e-amount">סכום ששולם, כולל מע"מ (₪)</label><input id="e-amount" inputmode="decimal" /></div><div class="field"><label for="e-vat">מתוכו מע"מ (₪, 0 אם אין חשבונית מס)</label><input id="e-vat" inputmode="decimal" /></div></div>
    <p class="small">${btn('data-vat', 'חישוב מע"מ 18% מתוך הסכום')} <label class="check" style="display:inline-flex"><input type="checkbox" id="e-test" /><span>הוצאת בדיקה</span></label></p>
    <button type="button" class="btn btn-pine btn-sm" data-esave>שמירת ההוצאה</button>
    <h2 class="mt2">ההוצאות</h2>${r.expenses.length ? tbl(['תאריך', 'קטגוריה', 'ספק', 'סכום', 'מע"מ', 'הערה', ''], r.expenses.map((x: any, i: number) => [date(x.date), esc(x.category), esc(x.vendor || ''), money(x.amount_ils), money(x.vat_ils), esc(x.note || '') + (x.is_test ? ' <span class="xs muted">(בדיקה)</span>' : ''), x.mine ? `${btn(`data-eedit="${i}"`, 'עריכה')} ${btn(`data-edel="${i}"`, 'מחיקה')}` : ''])) : '<p>אין עדיין הוצאות.</p>'}
    <h2 class="mt2">כל התשלומים</h2>${r.orders.length ? tbl(['תאריך', 'מוצר', 'משרד', 'לפני מע"מ', 'סך הכול', 'הנחה', 'הוחזר', 'מסמך', 'בדיקה'], r.orders.map((o: any) => [date(o.paid_at), esc(o.plan_id), esc(o.firm_name || ''), money(o.net_ils), money(o.total_ils), o.discount_code ? `${esc(o.discount_code)}: ${money(o.discount_ils)}` : '', Number(o.refund_ils) ? money(o.refund_ils) : '', esc(o.provider_doc || ''), yes(o.is_test)])) : '<p>אין עדיין תשלומים.</p>'}
    <p class="xs muted">ההכנסות לא כוללות רכישות בדיקה, ומחושבות אחרי החזרים. החשבוניות עצמן נמצאות במערכת החשבוניות (מורנינג).</p>`;
  handler = async (t) => {
    if (t.dataset.csv) return csv(t.dataset.csv);
    if (t.matches('[data-vat]')) { const a = Number(val('e-amount')); if (a > 0) ($('#e-vat') as HTMLInputElement).value = String(r2(a - a / 1.18)); return; }
    if (t.dataset.eedit !== undefined) { const x = FIN.expenses[Number(t.dataset.eedit)]; ($('#e-id') as HTMLInputElement).value = x.id; ($('#e-date') as HTMLInputElement).value = x.date; ($('#e-cat') as HTMLSelectElement).value = x.category; ($('#e-vendor') as HTMLInputElement).value = x.vendor || ''; ($('#e-note') as HTMLInputElement).value = x.note || ''; ($('#e-amount') as HTMLInputElement).value = x.amount_ils; ($('#e-vat') as HTMLInputElement).value = x.vat_ils; $('#e-date').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    if (t.dataset.edel !== undefined) { const x = FIN.expenses[Number(t.dataset.edel)]; if (!confirm(`למחוק את ההוצאה של ${ils(x.amount_ils)} מ ${heDate(x.date)}?`)) return; const q = await call(A('expense_delete', { id: x.id })); ok(q, 'נמחק.'); if (q.status === 200) finance(); return; }
    if (t.matches('[data-esave]')) { const q = await call(A('expense_save', { id: val('e-id') || undefined, date: val('e-date'), category: val('e-cat'), vendor: val('e-vendor'), note: val('e-note'), amount_ils: Number(val('e-amount')), vat_ils: Number(val('e-vat') || 0), test: ($('#e-test') as HTMLInputElement).checked })); ok(q, 'נשמר.'); if (q.status === 200) finance(); }
  };
}
function csv(kind: string) {
  const cell = (v: unknown) => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const lines = kind === 'income'
    ? [['תאריך תשלום', 'מוצר', 'משרד', 'לפני מע"מ', 'מע"מ', 'סך הכול', 'קוד הנחה', 'הנחה לפני מע"מ', 'הוחזר', 'מצב', 'תשלומים', 'מסמך במורנינג', 'בדיקה'],
      ...FIN.orders.map((o: any) => [String(o.paid_at).slice(0, 10), o.plan_id, o.firm_name, o.net_ils, o.vat_ils, o.total_ils, o.discount_code || '', o.discount_ils || 0, o.refund_ils || 0, STATUS[o.status] || o.status, o.installments || 1, o.provider_doc || '', o.is_test ? 'כן' : ''])]
    : [['תאריך', 'קטגוריה', 'ספק', 'סכום כולל מע"מ', 'מע"מ', 'הערה', 'בדיקה'], ...FIN.expenses.map((x: any) => [x.date, x.category, x.vendor || '', x.amount_ils, x.vat_ils, x.note || '', x.is_test ? 'כן' : ''])];
  const blob = new Blob(['﻿' + lines.map((l: any[]) => l.map(cell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${kind === 'income' ? 'הכנסות' : 'הוצאות'}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

// ---------- statistics: bar charts in plain SVG ----------
async function stats(days = 30) {
  const [r, arts] = await Promise.all([call(A('stats', { days })), articlesData()]);
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  const s = r.series; const D: string[] = s.days || [];
  const pub: Record<string, number> = {}; (arts?.articles || []).forEach((a: any) => { if (a.published && !a.scheduled) pub[a.published] = (pub[a.published] || 0) + 1; });
  s.articles = D.map((d) => pub[d] || 0);
  // 30 days: a bar per day; 90: per week; 365: per month
  const group = days <= 30 ? (d: string) => d : days <= 90 ? (d: string) => D[Math.floor(D.indexOf(d) / 7) * 7] : (d: string) => d.slice(0, 7);
  const agg = (vals: number[]) => { const mm = new Map<string, number>(); D.forEach((d, i) => mm.set(group(d), (mm.get(group(d)) || 0) + Number(vals?.[i] || 0))); return [...mm.entries()]; };
  const label = (k: string) => (k.length === 7 ? `${k.slice(5)}/${k.slice(2, 4)}` : `${Number(k.slice(8))}.${Number(k.slice(5, 7))}`);
  const chart = (title: string, vals: number[], fmt = (n: number) => String(Math.round(n))) => {
    const data = agg(vals); const max = Math.max(1, ...data.map(([, v]) => v)); const sum = data.reduce((a, [, v]) => a + v, 0);
    const W = 600, H = 150, bw = W / Math.max(1, data.length);
    // right to left: the newest bar is on the left, like the reading direction of the dates
    const bars = data.map(([k, v], i) => { const h = Math.round((v / max) * (H - 24)); return `<g><title>${esc(label(k))}: ${esc(fmt(v))}</title><rect x="${(W - (i + 1) * bw + bw * 0.15).toFixed(1)}" y="${H - 16 - h}" width="${(bw * 0.7).toFixed(1)}" height="${h}" rx="2" fill="currentColor"/></g>`; }).join('');
    const ticks = data.map(([k], i) => (i % Math.ceil(data.length / 8) === 0 ? `<text x="${(W - i * bw - bw / 2).toFixed(1)}" y="${H - 3}" font-size="10" text-anchor="middle" fill="currentColor" opacity=".7">${esc(label(k))}</text>` : '')).join('');
    return `<figure class="cm-slot" style="margin:0"><figcaption><strong>${esc(title)}</strong> <span class="small muted">סך הכול ${esc(fmt(sum))}</span></figcaption><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(title)}: סך הכול ${esc(fmt(sum))}" style="color:var(--ink);display:block">${bars}${ticks}</svg></figure>`;
  };
  view.innerHTML = `<div class="flex" style="gap:var(--sp-8)">${[30, 90, 365].map((d) => btn(`data-days="${d}" aria-pressed="${d === days}"`, d === 365 ? 'שנה' : `${d} יום`)).join('')}</div>
    <div class="mt2" style="display:grid;gap:var(--sp-12);grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">
    ${chart('הכנסות לפני מע"מ (₪)', s.revenue, (n) => ils(n))}${chart('תשלומים', s.paid)}${chart('הזמנות חדשות', s.orders)}${chart('משרדים חדשים', s.firms)}${chart('בקשות בעלות', s.claims)}
    ${chart('צפיות בפרופילי משרדים', s.views)}${chart('לחיצות על טלפון, אתר ווואטסאפ', s.contacts)}${chart('פניות מטופס יצירת קשר', s.leads)}${chart('חוות דעת חדשות', s.reviews)}
    ${chart('שאלות בפורום', s.questions)}${chart('תשובות בפורום', s.answers)}${chart('מאמרים שפורסמו', s.articles)}${chart('עדכונים משפטיים שפורסמו', s.news)}</div>
    <p class="xs muted mt1">בלי נתוני בדיקה ובלי משרדי דוגמה. הצפיות והלחיצות נספרות בלי לשמור פרטים על המבקרים. מאמרים נספרים לפי תאריך הפרסום, כפי שהיה בבנייה האחרונה של האתר.</p>`;
  handler = (t) => { if (t.dataset.days) return stats(Number(t.dataset.days)); };
}

// ---------- articles and guides, the writing queue ----------
let ARTS: any = null;
async function articlesData() { if (ARTS) return ARTS; try { const r = await fetch(root.dataset.articles!, { cache: 'no-store' }); ARTS = r.ok ? await r.json() : null; } catch { ARTS = null; } return ARTS; }
async function articlesTab() {
  const [arts, q] = await Promise.all([articlesData(), call(A('queue'))]);
  const list: any[] = arts?.articles || [], guides: any[] = arts?.guides || [], queue: any[] = q.status === 200 ? q.rows : [];
  view.innerHTML = `<h2>תור הכתיבה</h2><p class="small muted">הכותבים לוקחים את הנושא הבא מהתור (עדיפות 1 קודם, 5 אחרון). "בקשת עדכון" מוסיפה לתור כתיבה מחדש של מאמר קיים.</p>
    ${queue.length ? tbl(['נוסף', 'נושא', 'מילת מפתח', 'תחום', 'עדיפות', 'מקור', 'מצב', 'מאמר', ''], queue.map((x: any, i: number) => [date(x.created_at), esc(x.title), esc(x.keyword || ''), esc(x.area_slug || ''), esc(x.prio), x.source === 'update' ? 'בקשת עדכון' : x.source === 'admin' ? 'מנהל' : esc(x.source), st(x.status), esc(x.article_slug || ''),
      `${x.status === 'queued' ? `${btn(`data-prio="${i}"`, 'עדיפות')} ${btn(`data-skip="${i}"`, 'דילוג')}` : ''}${x.status === 'skipped' ? btn(`data-restore="${i}"`, 'החזרה לתור') : ''}`])) : '<p>התור ריק.</p>'}
    <h3 class="mt2">נושא חדש לתור</h3>
    <div class="row2"><div class="field"><label for="q-title">נושא או כותרת עבודה</label><input id="q-title" maxlength="140" /></div><div class="field"><label for="q-key">מילת מפתח (לא חובה)</label><input id="q-key" maxlength="120" /></div></div>
    <div class="row2"><div class="field"><label for="q-area">תחום (כתובת התחום, לא חובה)</label><input id="q-area" dir="ltr" placeholder="real-estate" /></div><div class="field"><label for="q-prio">עדיפות</label><select id="q-prio">${[1, 2, 3, 4, 5].map((n) => `<option ${n === 3 ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
    <div class="field"><label for="q-angle">זווית או דגשים (לא חובה)</label><textarea id="q-angle" maxlength="500" rows="2"></textarea></div>
    <button type="button" class="btn btn-pine btn-sm" data-qadd>הוספה לתור</button>
    <h2 class="mt2">מאמרים באתר (${list.length})</h2>${list.length ? tbl(['כותרת', 'פורסם', 'עודכן', 'כותב', 'תחום', 'מילים', 'קישורים נכנסים', ''], list.map((a: any, i: number) => [`<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.title)}</a>${a.scheduled ? ' <span class="xs muted">(מתוזמן)</span>' : ''}${a.draft ? ' <span class="xs muted">(טיוטה)</span>' : ''}`, date(a.published), date(a.updated), esc(a.author), esc((a.areas || []).join(', ')), esc(a.words), esc(a.inbound), btn(`data-upd="a${i}"`, 'בקשת עדכון')])) : '<p>אין נתונים (הקובץ נבנה עם האתר).</p>'}
    <h2 class="mt2">מדריכים לפי תחום (${guides.length})</h2>${guides.length ? tbl(['מדריך', 'עודכן', 'כותב או בודק', 'מילים', 'קישורים נכנסים', ''], guides.map((g: any, i: number) => [`<a href="${esc(g.url)}" target="_blank" rel="noopener">${esc(g.title)}</a>`, date(g.updated), esc(g.author), esc(g.words), esc(g.inbound), btn(`data-upd="g${i}"`, 'בקשת עדכון')])) : ''}
    <p class="xs muted">הנתונים נכונים לבנייה האחרונה של האתר${arts?.built ? ` (${esc(heDate(arts.built))})` : ''}. קישורים נכנסים = כמה מאמרים ומדריכים אחרים מקשרים לעמוד.</p>`;
  handler = async (t) => {
    const x = queue[Number(t.dataset.prio ?? t.dataset.skip ?? t.dataset.restore)];
    if (t.dataset.prio !== undefined) { const p = Number(prompt('עדיפות חדשה, 1 עד 5 (1 = קודם)', String(x.prio))); if (!p) return; const r = await call(A('queue_prio', { id: x.id, prio: p })); ok(r); if (r.status === 200) articlesTab(); return; }
    if (t.dataset.skip !== undefined || t.dataset.restore !== undefined) { const r = await call(A(t.dataset.skip !== undefined ? 'queue_skip' : 'queue_restore', { id: x.id })); ok(r); if (r.status === 200) articlesTab(); return; }
    if (t.matches('[data-qadd]')) { const r = await call(A('queue_add', { title: val('q-title'), keyword: val('q-key'), area_slug: val('q-area'), prio: Number(val('q-prio')), angle: val('q-angle') })); ok(r, 'נוסף לתור.'); if (r.status === 200) articlesTab(); return; }
    if (t.dataset.upd) {
      const g = t.dataset.upd[0] === 'g'; const it = g ? guides[Number(t.dataset.upd.slice(1))] : list[Number(t.dataset.upd.slice(1))];
      const note = prompt(`מה לעדכן ב"${it.title}"? (ריק = רענון כללי: מידע, מקורות, תאריכים וקישורים)`); if (note === null) return;
      const r = await call(A('queue_update', { slug: it.slug, title: it.title, note, area_slug: g ? it.slug : (it.areas || [])[0] || '', prio: 2 })); ok(r, 'בקשת העדכון נוספה לתור.'); if (r.status === 200) articlesTab();
    }
  };
}

async function rankList(op: string, year: number) {
  const r = await call(api3('admin_portal', { op: op === 'rank_view' ? 'rank_entries' : 'rank_applications', year }, true));
  if (r.status !== 200) return say(top, errText(r), 'bad');
  const rows2 = r.rows || [];
  view.innerHTML = `<p>${btn('data-back', 'חזרה')}</p>` + (rows2.length ? `<div class="cm-table"><table><thead><tr>${op === 'rank_view' ? '<th>משרד</th><th>תחום</th><th>אזור</th><th>ציון</th><th>דרגה</th><th>נבחר</th><th>חריגים</th><th>פירוק</th><th></th>' : '<th>משרד</th><th>תחום</th><th>תיאור</th><th>תיקים</th><th>מצב</th><th></th>'}</tr></thead><tbody>${rows2.map((e: any) => op === 'rank_view'
    ? `<tr><td>${esc(e.firm_id)}</td><td>${esc(e.area_slug)}</td><td>${esc(e.region || '')}</td><td>${esc(e.score)}</td><td>${esc(e.tier || '')}</td><td>${e.selected ? 'כן' : ''}</td><td>${esc((e.flags || []).join(', '))}</td><td class="xs">${esc(JSON.stringify(e.parts))}</td><td>${e.selected ? btn(`data-excl="${esc(e.firm_id)}|${esc(e.area_slug)}"`, 'הוצאה מהרשימה') : esc(e.excluded_reason || '')}</td></tr>`
    : `<tr><td>${esc(e.firm_id)}</td><td>${esc(e.area_slug)}</td><td>${esc(e.summary)}</td><td>${esc((e.cases || []).map((c: any) => c.title).join(', '))}</td><td>${st(e.status)}</td><td>${btn(`data-app="${esc(e.id)}|1"`, 'אישור')} ${btn(`data-app="${esc(e.id)}|0"`, 'דחייה')}</td></tr>`).join('')}</tbody></table></div>` : '<p>אין רשומות.</p>');
  handler = async (t) => {
    if (t.matches('[data-back]')) return load('rank');
    if (t.matches('[data-excl]')) { const [firm, area] = t.dataset.excl!.split('|'); const reason = prompt('סיבה להוצאה מהרשימה') || ''; if (!reason) return; const x = await call(api3('admin_portal', { op: 'rank_exclude', year, firm, area, reason }, true)); ok(x, 'הוצא.'); return rankList(op, year); }
    if (t.matches('[data-app]')) { const [id, y1] = t.dataset.app!.split('|'); const x = await call(api3('admin_portal', { op: 'rank_application_decide', id, accept: y1 === '1' }, true)); ok(x, 'עודכן.'); return rankList(op, year); }
  };
}

start();
autoLink(document.querySelector('#admin'));
