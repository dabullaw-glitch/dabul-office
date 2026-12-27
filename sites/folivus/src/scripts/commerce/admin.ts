// Admin dashboard (7.12.2026). Sign-in: the same email code as the firm area, then a second step with an authenticator
// app (Supabase auth two-step, TOTP): a one-time setup with a QR code, then a 6-digit code at least every 12 hours.
// The server refuses every admin call without that second step (aal2) and checks the admin role on every call.
import { api, api3, apiEdit, apiOffice, apiClaim, session, setSession, esc, ils, heDate, $, $$, say, errText, ERR, autoLink } from './api';
import { DB } from '../../config/brand';
import { firmPick } from '../firm-pick';
import { billingAdmin } from './billing-ui';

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
  no_user: 'אין מייל של משתמש למשרד הזה.', no_firm: 'למנוי הזה אין משרד.', account: 'אי אפשר לפתוח כניסה לאזור המשרדים עם המייל הזה, כי הוא כבר משמש לכניסה למערכת אחרת (למשל מערכת המשרד). צריך מייל אחר של המשרד.', code_format: 'קוד הנחה: אותיות באנגלית, ספרות ומקף, 2 עד 32 תווים.',
  code_exists: 'כבר יש קוד כזה.', kind: 'נא לבחור סוג הנחה.', value: 'ערך ההנחה לא תקין (באחוזים: פחות מ 100).', plan: 'אחד המוצרים לא קיים.', dates: 'התאריכים לא תקינים.',
  max_uses: 'מספר השימושים לא תקין.', date: 'נא לבחור תאריך.', amount: 'הסכום לא תקין.', vat: 'המע"מ לא יכול להיות גדול מהסכום.', not_yours: 'אפשר לשנות רק הוצאות שהזנת בעצמך.',
  title_short: 'הכותרת קצרה מדי.', slug: 'שם הקובץ של המאמר לא תקין.', already_queued: 'כבר יש בקשת עדכון פתוחה למאמר הזה.', prio: 'עדיפות: מספר בין 1 ל 5.', status: 'הפעולה לא מתאימה למצב הנוכחי.',
  has_owner: 'כבר יש בעלים מאושרים למשרד הזה.', not_fix: 'אפשר להכין עדכון כרטיס רק מבקשת תיקון.', reply_short: 'התשובה קצרה מדי.', nothing: 'לא שונה שום דבר.', change: 'השינוי לא תקין:', note: 'נא לכתוב איך אימתת (למשל: שיחה למספר שבכרטיס).', firm: 'המשרד לא נמצא.', rules: 'הנוסח לא עומד בכללי הכתיבה:', manual_only: 'צריך אישור ידני.', reason: 'נא לכתוב סיבה.', id: 'הרשומה לא נמצאה.', op: 'פעולה לא מוכרת.',
});

// ---------- 11.12.2026 upgrade: names instead of codes, in-page dialogs instead of browser pop-ups ----------
const NM: { areas: Record<string, string>; cities: Record<string, string>; firms: [string, string, string, string, string][]; firmBase: string } =
  (() => { try { return JSON.parse(document.getElementById('admin-names')!.textContent || '{}'); } catch { return { areas: {}, cities: {}, firms: [], firmBase: '' }; } })();
NM.areas = NM.areas || {}; NM.cities = NM.cities || {}; NM.firms = NM.firms || [];
const FBS = new Map(NM.firms.map((f) => [f[1], f])); const FBI = new Map(NM.firms.map((f) => [f[0], f]));
const PLAN: Record<string, string> = { free: 'רישום בסיסי', local: 'מקומית', regional: 'אזורית', national: 'ארצית', 'card-upgrade': 'שדרוג כרטיס', 'court-page': 'עמוד בית משפט',
  'forum-moderator': 'מנהל פורום', 'tool-sponsor': 'חסות על כלי', 'sponsored-article': 'מאמר ממומן', 'service-provider': 'נותני שירות', 'rank-digital': 'ערכת נבחרים דיגיטלית', 'rank-full': 'ערכת נבחרים מלאה' };
const planN = (v: any) => esc(PLAN[v] || v || '');
const areaN = (v: any) => esc(NM.areas[v] || v || '');
const cityN = (v: any) => esc(NM.cities[v] || v || '');
const firmLink = (f: any, fallback = '') => (f ? `<a href="${esc(f[4])}" target="_blank" rel="noopener">${esc(f[2])}</a>` : esc(fallback));
const firmS = (v: any) => (v ? firmLink(FBS.get(v), v) : '');
const firmI = (v: any) => (v ? firmLink(FBI.get(v), 'משרד שלא מופיע באתר') : '');
const placeN = (r: any) => esc([NM.areas[r.area_slug] || r.area_slug, r.city_slug ? NM.cities[r.city_slug] || r.city_slug : r.area_slug ? 'כל הארץ' : '', r.home ? 'וגם בעמוד הבית' : '', r.target === 'card' ? 'כרטיס המשרד' : r.target].filter(Boolean).join(', '));
const PROVIDER: Record<string, string> = { morning: 'כרטיס אשראי', transfer: 'העברה בנקאית', manual: 'הענקה ידנית', owner: 'ללא תשלום (בעל האתר)', test: 'בדיקה' };
const TPL: Record<string, string> = { claim_code: 'קוד אימות בעלות', claim_approved: 'אישור בעלות', claim_invite: 'הזמנה לאשר בעלות', order_paid: 'אישור תשלום', card_offer: 'הצעת חבילות', lead_ack: 'אישור קבלת פנייה', login: 'קוד כניסה', admin: 'התראה למנהל', access: 'קישור כניסה', monthly: 'דוח חודשי', removal_code: 'קוד אימות להסרה', renewal: 'תזכורת חידוש' };
const MSTAT: Record<string, string> = { sent: 'נשלח', outbox: 'נשמר בלי שליחה (מצב בדיקה)', failed: 'נכשל', queued: 'ממתין' };

const firmOpts = () => NM.firms.map((f) => `<option value="${esc(f[1])}">${esc(f[2])}${f[3] ? ', ' + esc(f[3]) : ''}</option>`).join('');
const pickHtml = (id: string, label: string, value = '') => `<div class="field fpick" data-pick><label for="${id}-q">${esc(label)}</label><input class="inp fpick-q" id="${id}-q" type="search" placeholder="הקלידו שם משרד, שם עורך דין או עיר" autocomplete="off" hidden /><ul class="fpick-res" role="listbox" aria-label="תוצאות חיפוש משרד" hidden></ul><p class="fpick-sel small" hidden></p><select id="${id}" data-val="${esc(value)}"><option value="">בחרו משרד</option>${firmOpts()}</select></div>`;
function bindPicks(scope: HTMLElement) {
  scope.querySelectorAll<HTMLElement>('[data-pick]').forEach((w) => {
    if (w.dataset.bound) return; w.dataset.bound = '1';
    const s = w.querySelector('select') as HTMLSelectElement; if (s.dataset.val) s.value = s.dataset.val;
    firmPick(s, w.querySelector('.fpick-q') as HTMLInputElement, w.querySelector('.fpick-res') as HTMLUListElement, w.querySelector('.fpick-sel') as HTMLElement);
  });
}
const optsOf = (map: Record<string, string>, sel = '', empty = '') => (empty ? `<option value="">${esc(empty)}</option>` : '') + Object.entries(map).sort((a, b) => a[1].localeCompare(b[1], 'he')).map(([k, v]) => `<option value="${esc(k)}" ${k === sel ? 'selected' : ''}>${esc(v)}</option>`).join('');

type Field = { id: string; label: string; type?: 'text' | 'number' | 'date' | 'textarea' | 'firm' | 'select' | 'checks'; value?: string; help?: string; optional?: boolean; opts?: Record<string, string>; more?: boolean };
const dlg = $('[data-dlg]', root) as HTMLDialogElement;
function fieldHtml(f: Field) {
  const id = 'dlg-' + f.id; const help = f.help ? `<div class="help">${esc(f.help)}</div>` : '';
  if (f.type === 'firm') return pickHtml(id, f.label, f.value) + help;
  if (f.type === 'select') return `<div class="field"><label for="${id}">${esc(f.label)}</label><select id="${id}">${optsOf(f.opts || {}, f.value || '')}</select>${help}</div>`;
  // several choices (27.12.2026): the answer is the chosen keys, joined with a comma
  if (f.type === 'checks') { const on = String(f.value || '').split(','); return `<fieldset class="field" id="${id}" data-checks style="border:0;padding:0;margin:0"><legend>${esc(f.label)}</legend>${help}<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:2px 12px;max-height:190px;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:8px 10px">${Object.entries(f.opts || {}).sort((a, b) => Number(on.includes(b[0])) - Number(on.includes(a[0])) || a[1].localeCompare(b[1], 'he')).map(([k, v]) => `<label class="check"><input type="checkbox" value="${esc(k)}" ${on.includes(k) ? 'checked' : ''} /><span>${esc(v)}</span></label>`).join('')}</div></fieldset>`; }
  if (f.type === 'textarea') return `<div class="field"><label for="${id}">${esc(f.label)}</label><textarea id="${id}" rows="5">${esc(f.value || '')}</textarea>${help}</div>`;
  return `<div class="field"><label for="${id}">${esc(f.label)}</label><input id="${id}" type="${f.type === 'date' ? 'date' : 'text'}" ${f.type === 'number' ? 'inputmode="decimal" dir="ltr"' : ''} value="${esc(f.value || '')}" />${help}</div>`;
}
// one dialog for every question: replaces confirm() and prompt(), which are unclear and blocked in some phone browsers
function ask(o: { title: string; text?: string; fields?: Field[]; ok?: string; danger?: boolean }): Promise<Record<string, string> | null> {
  return new Promise((res) => {
    let settled = false; const done = (v: Record<string, string> | null) => { if (settled) return; settled = true; if (dlg.open) dlg.close(); res(v); };
    dlg.innerHTML = `<form class="ad-dlg-in" novalidate><h2 id="ad-dlg-t">${esc(o.title)}</h2>${o.text ? `<p>${esc(o.text)}</p>` : ''}${(o.fields || []).filter((f) => !f.more).map(fieldHtml).join('')}${(o.fields || []).some((f) => f.more) ? `<details class="mt1"><summary class="small">לתקן גם פרט אחר</summary>${(o.fields || []).filter((f) => f.more).map(fieldHtml).join('')}</details>` : ''}
      <div class="msg" data-dmsg role="status"></div><div class="flex mt2" style="gap:var(--sp-8);flex-wrap:wrap"><button type="submit" class="btn btn-pine btn-sm">${esc(o.ok || 'אישור')}</button><button type="button" class="btn btn-line btn-sm" data-dno>ביטול</button></div></form>`;
    bindPicks(dlg);
    const form = dlg.querySelector('form')!;
    form.addEventListener('submit', (e) => {
      e.preventDefault(); const out: Record<string, string> = {};
      for (const f of o.fields || []) {
        const v = f.type === 'checks' ? [...dlg.querySelectorAll<HTMLInputElement>(`#dlg-${f.id} input:checked`)].map((x) => x.value).join(',') : ((dlg.querySelector('#dlg-' + f.id) as HTMLInputElement | null)?.value || '').trim();
        if (!v && !f.optional) { say(dlg.querySelector('[data-dmsg]') as HTMLElement, `נא למלא: ${f.label}`, 'bad'); return; }
        out[f.id] = v;
      }
      done(out);
    });
    dlg.querySelector('[data-dno]')!.addEventListener('click', () => done(null));
    dlg.addEventListener('close', () => done(null), { once: true });
    dlg.showModal();
    (dlg.querySelector('input:not([hidden]),textarea,select') as HTMLElement | null)?.focus();
  });
}
const askYes = async (text: string, okText = 'כן, לבצע', danger = false) => !!(await ask({ title: 'לאשר?', text, ok: okText, danger }));
const askText = async (title: string, def = '', optional = true) => { const r = await ask({ title, fields: [{ id: 'v', label: 'התשובה', value: def, optional }] }); return r ? r.v : null; };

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
  b.innerHTML = `<h2>כניסה לניהול האתר</h2><p class="small muted">שלב 1 מתוך 2: כותבים את המייל של מנהל האתר. נשלח אליו קוד במייל.</p>
    <div class="field"><label for="a-mail">מייל</label><input id="a-mail" type="email" autocomplete="email" dir="ltr" /></div>
    <button type="button" class="btn btn-pine btn-sm" data-send>שליחת קוד</button>
    <div class="field mt2"><label for="a-code">הקוד מהמייל</label><input id="a-code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" dir="ltr" /></div>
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
  // 20.12.2026: opened from the office system ("מפת הדין" in its menu) with a one-time key. The key leaves the address bar
  // before anything else; a session that already passed the authenticator code recently is kept as it is.
  const officeKey = h.get('office');
  if (officeKey) {
    history.replaceState(null, '', location.pathname);
    if (!(session() && mfaFresh())) {
      const r = await apiOffice('handoff_redeem', { key: officeKey });
      if (r.status === 200 && r.session) setSession(r.session);
      else say(top, 'הקישור מהמערכת של המשרד כבר לא בתוקף (הוא עובד דקה אחת ופעם אחת). פותחים שוב מהתפריט במערכת המשרד, או נכנסים כאן עם המייל.', 'bad');
    }
  }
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
  overview: { t: 'מה מחכה לי', fn: () => overview() },
  firms: { t: 'משרדים', fn: () => firmsTab() },
  claims: { t: 'בקשות בעלות', op: 'claims', cols: [['created_at', 'תאריך', date], ['firm_slug', 'משרד', firmS], ['advice', 'המלצה', advice], ['name', 'המבקש', claimant], ['status', 'מצב', st]], acts: [['claim_approve', 'אישור'], ['claim_reject', 'דחייה'], ['owner_fix', 'ביטול בעלות או העברה']] },
  // 22.12.2026 owner: two buttons only, "do what they asked" or "reject"
  removals: { t: 'תיקונים והסרות', op: 'removals', cols: [['created_at', 'תאריך', date], ['firm_slug', 'משרד', firmS], ['details', 'מה ביקשו', remAsk], ['requester_name', 'מי ביקש', remWho], ['status', 'מצב', remSt]], acts: [['fix_to_inbox', 'אישור ותיקון'], ['removal_remove', 'אישור והסרה'], ['removal_reject', 'דחייה']] },
  inbox: { t: 'פניות במייל', fn: () => inboxTab() },
  reviews: { t: 'חוות דעת', op: 'reviews', cols: [['created_at', 'תאריך', date], ['firm_id', 'משרד', firmI], ['rating', 'ציון'], ['title', 'כותרת'], ['body', 'טקסט'], ['author_display', 'כותב'], ['status', 'מצב', st], ['moderation', 'למה נעצרה', (v) => esc((v || []).join(', '))]], acts: [['review_publish', 'פרסום'], ['review_hide', 'הסתרה'], ['review_reject', 'דחייה']] },
  lawyers: { t: 'עורכי דין במשרדים', op: 'lawyers', cols: [['created_at', 'נוסף', date], ['full_name', 'שם'], ['role', 'תפקיד'], ['license_no', 'רישיון'], ['firm_id', 'משרד', firmI], ['status', 'מצב', st], ['hidden_reason', 'סיבה']], acts: [['lawyer_hide', 'הסתרה'], ['lawyer_show', 'הצגה']] },
  users: { t: 'משתמשים', fn: () => users() },
  sales: { t: 'מכירות', fn: () => salesTab() },
  orders: { t: 'הזמנות', op: 'orders', cols: [['created_at', 'תאריך', date], ['plan_id', 'חבילה', planN], ['firm_name', 'משרד'], ['email', 'מייל'], ['total_ils', 'סכום', money], ['discount_code', 'קוד הנחה'], ['installments', 'תשלומים'], ['status', 'מצב', st], ['refund_ils', 'הוחזר', (v) => (Number(v) ? money(v) : '')], ['provider', 'איך שולם', (v) => esc(PROVIDER[v] || v || '')], ['is_test', 'בדיקה', yes]], acts: [['order_mark_paid', 'סימון כשולם (העברה)'], ['order_cancel', 'ביטול'], ['order_refund', 'החזר כספי']] },
  payments: { t: 'תשלומים', op: 'payments', cols: [['paid_at', 'תאריך', date], ['plan_id', 'חבילה', planN], ['firm_name', 'משרד'], ['net_ils', 'לפני מע"מ', money], ['vat_ils', 'מע"מ', money], ['total_ils', 'סך הכול', money], ['discount_code', 'קוד הנחה'], ['provider_doc', 'מסמך במורנינג'], ['is_test', 'בדיקה', yes]] },
  subs: { t: 'חבילות פעילות', fn: () => subs() },
  renewals: { t: 'חידושים קרובים', op: 'placements', args: { renewals: true }, cols: [['ends_at', 'מסתיים', date], ['firm_id', 'משרד', firmI], ['plan_id', 'חבילה', planN], ['kind', 'סוג', (v) => esc(KIND[v] || v)], ['area_slug', 'איפה מופיע', (_v, r) => placeN(r)], ['auto_renew', 'חידוש אוטומטי', yes], ['reminders', 'תזכורות שנשלחו', (v) => esc(String(Object.keys(v || {}).length || ''))]], acts: [['placement_cancel', 'ביטול']] },
  discounts: { t: 'קודי הנחה', fn: () => discounts() },
  money: { t: 'הכנסות והוצאות', fn: () => finance() },
  placements: { t: 'כל המיקומים בתשלום', op: 'placements', cols: [['created_at', 'נוצר', date], ['firm_id', 'משרד', firmI], ['plan_id', 'חבילה', planN], ['kind', 'סוג', (v) => esc(KIND[v] || v)], ['area_slug', 'איפה מופיע', (_v, r) => placeN(r)], ['ends_at', 'עד', date], ['status', 'מצב', st], ['is_test', 'בדיקה', yes]], acts: [['placement_cancel', 'ביטול']] },
  sponsored: { t: 'כתבות ממומנות', fn: () => spTab() },
  articles: { t: 'מאמרים ומדריכים', fn: () => articlesTab() },
  news: { t: 'עדכונים משפטיים', fn: () => newsTab() },
  topics: { t: 'שאלות ותשובות בפורום', fn: () => topicsTab() },
  forum: { t: 'שאלות בפורום לבדיקה', op: 'forum_pending', srv: 3, cols: [['created_at', 'תאריך', date], ['forum_slug', 'פורום', areaN], ['title', 'כותרת'], ['body', 'שאלה'], ['moderation', 'למה נעצרה', (v) => esc(((v && v.issues) || []).join(', ') + (v && v.verified ? '' : ' (עוד לא אומתה במייל)'))]], acts: [['forum_publish', 'פרסום'], ['forum_reject', 'דחייה']] },
  forums: { t: 'מנהלי פורומים', op: 'forums', srv: 3, cols: [['name', 'פורום'], ['moderator_firm_id', 'משרד שמנהל', (v) => (v ? firmI(v) : 'אין')], ['moderator_until', 'עד', date]], acts: [['forum_moderator_set', 'קביעה או הסרה']] },
  rank: { t: 'נבחרי השנה', op: 'rank_cycles', srv: 3, cols: [['year', 'שנה'], ['phase', 'שלב', (v) => esc(({ closed: 'סגור', applications: 'הגשת מועמדות', scanning: 'סריקה', review: 'ממתין לאישורך', approved: 'אושר, ממתין לפרסום', published: 'פורסם' } as any)[v] || v)], ['opens', 'פתיחה', date], ['closes', 'סגירה', date], ['publish_on', 'פרסום', date], ['scanned_at', 'נסרק', date], ['report', 'נבחרו', (v) => esc(v ? `${v.selected} מתוך ${v.scored}, ${(v.flagged || []).length} לבדיקה` : '')]], acts: [['rank_scan_now', 'סריקה עכשיו'], ['rank_view', 'הרשימה'], ['rank_apps', 'מועמדויות'], ['rank_approve', 'אישור ופרסום בתאריך']] },
  stats: { t: 'נתונים', fn: () => stats() },
  outbox: { t: 'מיילים שיצאו', op: 'outbox', cols: [['at', 'זמן', date], ['template', 'סוג', (v) => esc(TPL[v] || v || '')], ['to_masked', 'אל'], ['subject', 'נושא'], ['status', 'מצב', (v) => esc(MSTAT[v] || v || '')], ['html', 'תוכן', (v) => (v ? '<button type="button" class="btn btn-line btn-sm" data-show>הצגה</button>' : '')]] },
  settings: { t: 'הגדרות', fn: () => settingsTab() },
};
// six areas instead of 26 tabs in one row
const GROUPS: [string, string, string[]][] = [
  ['home', 'מה מחכה לי', ['overview']],
  ['firms', 'משרדים', ['firms', 'claims', 'removals', 'inbox', 'reviews', 'lawyers', 'users']],
  ['money', 'כסף', ['sales', 'orders', 'payments', 'subs', 'renewals', 'discounts', 'money']],
  ['ads', 'פרסום באתר', ['placements', 'sponsored']],
  ['content', 'תוכן', ['articles', 'news', 'topics', 'forum', 'forums', 'rank']],
  ['system', 'מערכת', ['stats', 'outbox', 'settings']],
];
const groupOf = (tab: string) => GROUPS.find((g) => g[2].includes(tab)) || GROUPS[0];
// one line on every screen: what it is for and what to do in it
const HELP: Record<string, string> = {
  overview: 'כל מה שמחכה לטיפול שלך, במקום אחד. לוחצים על כרטיס כדי להגיע ישר למסך.',
  firms: 'כל המשרדים באתר. מחפשים לפי שם ולוחצים "פתיחה" כדי לראות הכול על המשרד ולפעול עליו.',
  claims: 'משרדים שביקשו לנהל את הכרטיס שלהם. ליד כל בקשה פתוחה יש המלצה: לאשר, או לבדוק עוד, עם הסיבות. בעלות שניתנה בטעות מבטלים או מעבירים בכפתור "ביטול בעלות או העברה". כל בקשה מאושרת רק כאן, ביד. "אישור" מראה קודם אם המייל בדומיין של אתר המשרד ואת המייל שיישלח, ורק אחר כך מאשרים.',
  removals: 'משרדים שביקשו לתקן פרט בכרטיס או לרדת מהאתר. לכל בקשה יש שני כפתורים: לאשר את מה שביקשו, או לדחות.',
  inbox: 'מיילים שמשרדים שלחו לכתובת האתר. לכל פנייה הוכן שינוי מוצע ותשובה, ושום דבר לא נשלח בלי אישורך.',
  reviews: 'חוות דעת שנעצרו לבדיקה. מפרסמים חוות דעת אמיתית, ודוחים פרסומת, קללות או פרטים אישיים.',
  lawyers: 'עורכי הדין שמשרדים הוסיפו לכרטיס שלהם.',
  users: 'מי יכול להיכנס לאזור המשרדים של כל משרד, ומי מנהל את האתר.',
  sales: 'תמונה אחת של המכירות: הזמנות לפי מצב, כסף שנכנס, השימוש בקוד ההשקה, בקשות בעלות ומקומות פעילים. בלי הזמנות בדיקה.',
  orders: 'כל ההזמנות, גם כאלה שעוד לא שולמו. כאן מסמנים העברה בנקאית כשולמה, מבטלים או מחזירים כסף.',
  payments: 'תשלומים שהתקבלו בפועל.',
  subs: 'החבילות שפעילות עכשיו באתר. כאן מאריכים, מבטלים או נותנים חבילה ללא תשלום.',
  renewals: 'חבילות שמסתיימות ב 30 הימים הקרובים.',
  discounts: 'קודי הנחה ללקוחות. ההנחה יורדת מהמחיר לפני מע"מ.',
  money: 'הכנסות והוצאות לפי חודש, והורדה לאקסל לרואה החשבון.',
  placements: 'כל מקום בתשלום באתר: באיזה תחום ועיר, ועד מתי.',
  sponsored: 'כתבות ממומנות: כותבים ועורכים טקסט, מוסיפים תמונות, מפרסמים או מורידים מהאתר. אפשר גם לכתוב כתבה חדשה.',
  articles: 'המאמרים והמדריכים באתר, ותור הנושאים שהכותבים לוקחים ממנו.',
  news: 'כל העדכונים המשפטיים באתר: עריכת כותרת, סיכום והסבר, פרסום או הסתרה.',
  topics: 'כל השאלות בפורום והתשובות שלהן: עריכה, פרסום או הסתרה.',
  forum: 'שאלות חדשות של גולשים שנעצרו לבדיקה לפני פרסום.',
  forums: 'איזה משרד מנהל כל פורום, ועד מתי.',
  rank: 'הדירוג השנתי "נבחרי השנה": מועמדויות, סריקה ואישור הרשימה.',
  stats: 'גרפים של כניסות, פניות, הכנסות ותוכן לאורך זמן.',
  outbox: 'כל המיילים שהאתר שלח, ומה היה בהם.',
  settings: 'הגדרות האתר. משנים רק כשיודעים מה עושים, ושומרים כל שורה בנפרד.',
};

// ---------- editing (11.12.2026): sponsored articles, legal updates, forum. Server: fol-admin-edit ----------
const E = async (op: string, b: any = {}) => call(apiEdit(op, b));
const NB = NM as any;
Object.assign(ERR, { title_short: 'הכותרת קצרה מדי.', summary_short: 'הסיכום קצר מדי (לפחות 40 תווים).', body_short: 'הטקסט קצר מדי.', reply_short: 'התשובה קצרה מדי (לפחות 40 תווים).',
  cover: 'התמונה צריכה להיות תמונה שהועלתה מכאן.', image_type: 'אפשר להעלות רק תמונה (JPG, PNG או WEBP).', image_size: 'התמונה גדולה מדי (עד 5MB).', slug_taken: 'כבר יש כתבה עם הכתובת הזו. בחרו כתובת אחרת.',
  seo_title: 'כותרת לגוגל: בין 10 ל 70 תווים, או ריק.', seo_description: 'תיאור לגוגל: בין 50 ל 170 תווים, או ריק.', not_admin: 'לחשבון הזה אין הרשאת ניהול.' });
const SPST: Record<string, string> = { brief: 'המשרד ביקש, ממתין לכתיבה', awaiting_firm: 'נשלח למשרד לאישור', changes: 'המשרד ביקש תיקונים', approved: 'מוכן, לא מוצג באתר', published: 'מוצג באתר', expired: 'הסתיים', rejected: 'נדחה' };
const NST: Record<string, string> = { draft: 'טיוטה', published: 'מוצג באתר', hidden: 'מוסתר', pending: 'ממתין לבדיקה', rejected: 'נדחה' };
const KINDN: Record<string, string> = { news: 'חדשות', ruling: 'פסק דין', law: 'חוק', regulation: 'תקנות', procedure: 'נוהל' };

// images: picked on the phone or computer, made smaller in the browser (up to 1600 px wide), sent as JPEG
function pickImage(): Promise<string | null> {
  return new Promise((res) => {
    const f = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/png,image/jpeg,image/webp' });
    f.addEventListener('change', async () => {
      const file = f.files?.[0]; if (!file) return res(null);
      say(top, 'מעלה את התמונה...', 'info');
      try {
        const img = await new Promise<HTMLImageElement>((ok2, bad) => { const i = new Image(); i.onload = () => ok2(i); i.onerror = bad; i.src = URL.createObjectURL(file); });
        const w = Math.min(1600, img.naturalWidth); const h = Math.round(img.naturalHeight * (w / img.naturalWidth));
        const c = Object.assign(document.createElement('canvas'), { width: w, height: h }); c.getContext('2d')!.drawImage(img, 0, 0, w, h);
        const data = c.toDataURL('image/jpeg', 0.85).split(',')[1];
        const r = await E('upload', { mime: 'image/jpeg', data });
        if (r.status !== 200) { ok(r); return res(null); }
        say(top, 'התמונה הועלתה.', 'ok'); res(r.url);
      } catch { say(top, 'לא הצלחנו לקרוא את התמונה. נסו תמונה אחרת.', 'bad'); res(null); }
    });
    f.click();
  });
}
// a toolbar over a text box: headings, bold, link, image. The text is kept as simple marks (## for a heading, ** for bold)
function toolbar(id: string) {
  return `<div class="ad-tools" data-tools="${id}">${btn('data-tb="h2"', 'כותרת')} ${btn('data-tb="b"', 'מודגש')} ${btn('data-tb="ul"', 'רשימה')} ${btn('data-tb="link"', 'קישור')} ${btn('data-tb="img"', 'תמונה בתוך הטקסט')} ${btn('data-tb="prev"', 'תצוגה מקדימה')}</div>`;
}
async function toolClick(t: HTMLElement): Promise<boolean> {
  const bar = t.closest('[data-tools]') as HTMLElement | null; if (!bar || !t.dataset.tb) return false;
  const ta = $('#' + bar.dataset.tools) as HTMLTextAreaElement; const k = t.dataset.tb;
  const ins = (before: string, after = '', ph = '') => { const s0 = ta.selectionStart, e0 = ta.selectionEnd; const sel = ta.value.slice(s0, e0) || ph; ta.setRangeText(before + sel + after, s0, e0, 'end'); ta.focus(); };
  if (k === 'h2') ins('\n\n## ', '\n\n', 'כותרת משנה');
  if (k === 'b') ins('**', '**', 'טקסט מודגש');
  if (k === 'ul') ins('\n\n- ', '\n- \n\n', 'פריט');
  if (k === 'link') { const v = await ask({ title: 'הוספת קישור', ok: 'הוספה', fields: [{ id: 't', label: 'המילים שיופיעו', value: ta.value.slice(ta.selectionStart, ta.selectionEnd) }, { id: 'u', label: 'כתובת הקישור', help: 'מתחילה ב https://' }] }); if (v) { if (!/^https:\/\//.test(v.u)) { say(top, 'כתובת הקישור צריכה להתחיל ב https://', 'bad'); return true; } ins('[' + v.t + '](' + v.u + ')'); } }
  if (k === 'img') { const url = await pickImage(); if (url) { const v = await ask({ title: 'תיאור התמונה', text: 'משפט קצר שמתאר מה רואים בתמונה (לנגישות ולגוגל).', ok: 'הוספה', fields: [{ id: 'a', label: 'תיאור', optional: true }] }); ins('\n\n![' + ((v && v.a) || '') + '](' + url + ')\n\n'); } }
  if (k === 'prev') { const box = $('[data-prev="' + bar.dataset.tools + '"]', view); if (box) { box.hidden = !box.hidden; if (!box.hidden) box.innerHTML = mdPreview(ta.value); } }
  return true;
}
// a plain preview, close to the site (headings, bold, lists, links, images). Any HTML in the text is shown as text.
function mdPreview(src: string) {
  const inline = (s: string) => esc(s).replace(/!\[([^\]]*)\]\((https:[^)\s]+)\)/g, (_m, a, u) => `<img src="${u}" alt="${a}" style="max-width:100%;border-radius:8px">`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  return src.split(/\n{2,}/).map((p) => { const t = p.trim(); if (!t) return ''; if (/^###\s/.test(t)) return `<h4>${inline(t.slice(4))}</h4>`; if (/^##\s/.test(t)) return `<h3>${inline(t.slice(3))}</h3>`;
    if (/^[-*]\s/.test(t)) return `<ul>${t.split('\n').map((l) => `<li>${inline(l.replace(/^[-*]\s/, ''))}</li>`).join('')}</ul>`; return `<p>${inline(t).replace(/\n/g, '<br>')}</p>`; }).join('');
}
async function rebuildNow() {
  const r = await E('rebuild'); ok(r, 'נשלחה בקשה לעדכן את האתר. השינויים יופיעו באתר תוך כ 20 דקות.');
}
const statusBtns = (cur: string, kind: string) => cur === 'published' ? btn(`data-st="hidden"`, kind === 'sp' ? 'הורדה מהאתר' : 'הסתרה מהאתר') : `<button type="button" class="btn btn-pine btn-sm" data-st="published">פרסום באתר</button>`;

// ----- sponsored articles -----
let SP: any[] = [];
async function spTab() {
  const r = await E('sp_list'); if (r.status !== 200) { view.innerHTML = ''; return ok(r); }
  SP = r.rows || [];
  const who = (x: any) => (x.firm_id ? firmI(x.firm_id) : esc((x.advertiser && x.advertiser.name) || ''));
  view.innerHTML = `<p class="flex" style="gap:var(--sp-8);flex-wrap:wrap"><button type="button" class="btn btn-pine btn-sm" data-new>כתבה ממומנת חדשה</button> ${btn('data-rebuild', 'לעדכן את האתר עכשיו')}</p>
    ${SP.length ? tbl(['כותרת', 'בחסות', 'מצב', 'פורסם', 'עד', ''], SP.map((x, i) => [esc(x.title || 'בלי כותרת') + (x.cover_url ? ' <span class="xs muted">(עם תמונה)</span>' : ''), who(x), esc(SPST[x.status] || x.status), date(x.published_at), date(x.ends_at),
      `<div class="ad-acts"><button type="button" class="btn btn-pine btn-sm" data-ed="${i}">עריכה</button>${x.status === 'published' ? `<a class="btn btn-line btn-sm" href="${esc(NB.spBase + x.slug + '/')}" target="_blank" rel="noopener">באתר</a>` : ''}</div>`]), 'mt2') : '<p class="ad-empty">אין עדיין כתבות ממומנות.</p>'}`;
  handler = async (t) => {
    if (t.matches('[data-new]')) return spEdit(null);
    if (t.matches('[data-rebuild]')) return rebuildNow();
    if (t.dataset.ed !== undefined) return spEdit(SP[Number(t.dataset.ed)].id);
  };
}
async function spEdit(id: string | null) {
  let x: any = { title: '', body_md: '', cover_url: '', status: 'approved', slug: '' };
  if (id) { const r = await E('sp_get', { id }); if (r.status !== 200) return ok(r); x = r.row; }
  const brand = x.slug && x.status === 'published' ? NB.coverBase + x.slug + '.svg' : '';
  let cover = x.cover_url || '';
  const coverBox = () => cover ? `<img src="${esc(cover)}" alt="התמונה הראשית" class="ad-cover" /><p class="flex" style="gap:var(--sp-8);flex-wrap:wrap">${btn('data-cup', 'החלפת התמונה')} ${btn('data-cbrand', 'חזרה לשער הממותג')}</p>`
    : `${brand ? `<img src="${esc(brand)}" alt="השער הממותג" class="ad-cover" />` : ''}<p class="small muted">${brand ? 'זה השער הממותג שהאתר מצייר לבד מהכותרת, בצבעי האתר. בלי עלות.' : 'אם לא מעלים תמונה, האתר מצייר לבד שער ממותג עם הכותרת, בצבעי האתר. בלי עלות.'}</p><p>${btn('data-cup', 'העלאת תמונה משלך')}</p>`;
  view.innerHTML = `<p>${btn('data-back', 'חזרה לרשימה')}</p>
    <div class="cm-panel mt2"><h2>${id ? 'עריכת כתבה ממומנת' : 'כתבה ממומנת חדשה'}</h2><p class="small">מצב: <b>${esc(SPST[x.status] || x.status)}</b>${x.status === 'published' && x.slug ? ` · <a href="${esc(NB.spBase + x.slug + '/')}" target="_blank" rel="noopener">לכתבה באתר</a>` : ''}</p>
    ${id ? '' : `<h3>בחסות מי</h3>${pickHtml('sp-firm', 'משרד מהאתר')}<p class="small muted">או עסק שלא מופיע באתר:</p><div class="row2"><div class="field"><label for="sp-adn">שם העסק</label><input id="sp-adn" /></div><div class="field"><label for="sp-adw">אתר העסק (לא חובה)</label><input id="sp-adw" dir="ltr" placeholder="https://" /></div></div>
      <div class="field"><label for="sp-slug">כתובת הכתבה באנגלית (לא חובה)</label><input id="sp-slug" dir="ltr" placeholder="למשל: buying-apartment-netanya" /><div class="help">אותיות באנגלית, ספרות ומקף. ריק = כתובת אוטומטית.</div></div>`}
    <div class="field"><label for="sp-title">כותרת</label><input id="sp-title" value="${esc(x.title || '')}" maxlength="160" /></div>
    <h3>תמונה ראשית</h3><div data-coverbox>${coverBox()}</div>
    <h3>הטקסט</h3>${toolbar('sp-body')}<div class="field"><label for="sp-body" class="sr-only">הטקסט</label><textarea id="sp-body" rows="18">${esc(x.body_md || '')}</textarea><div class="help">שורה ריקה בין פסקאות. ## בתחילת שורה = כותרת משנה. **מילים** = מודגש. הקישורים בכתבה ממומנת מסומנים לגוגל כקישורי חסות.</div></div><div class="ad-prev prose" data-prev="sp-body" hidden></div>
    <div class="flex mt2" style="gap:var(--sp-8);flex-wrap:wrap"><button type="button" class="btn btn-pine btn-sm" data-save>שמירה</button> ${id ? statusBtns(x.status, 'sp') : ''} ${id && ['brief', 'changes'].includes(x.status) ? btn('data-tofirm', 'שליחה למשרד לאישור') : ''} ${btn('data-rebuild', 'לעדכן את האתר עכשיו')}</div>
    <p class="xs muted mt1">אחרי שמירה או פרסום, האתר מתעדכן לבד תוך כמה שעות. כדי לראות את השינוי מהר, לוחצים "לעדכן את האתר עכשיו".</p></div>`;
  bindPicks(view);
  const body = () => ({ id: id || undefined, title: val('sp-title'), body_md: ($('#sp-body') as HTMLTextAreaElement).value, cover_url: cover,
    ...(id ? {} : { firm_slug: val('sp-firm'), advertiser_name: val('sp-adn'), advertiser_website: val('sp-adw'), slug: val('sp-slug') }) });
  handler = async (t) => {
    if (await toolClick(t)) return;
    if (t.matches('[data-back]')) return spTab();
    if (t.matches('[data-rebuild]')) return rebuildNow();
    if (t.matches('[data-cup]')) { const u = await pickImage(); if (u) { cover = u; $('[data-coverbox]', view).innerHTML = coverBox(); say(top, 'התמונה הועלתה. לוחצים "שמירה" כדי שתיכנס לכתבה.', 'ok'); } return; }
    if (t.matches('[data-cbrand]')) { cover = ''; $('[data-coverbox]', view).innerHTML = coverBox(); say(top, 'חזרה לשער הממותג. לוחצים "שמירה".', 'info'); return; }
    if (t.matches('[data-save]')) { const r = await E('sp_save', body()); ok(r, 'נשמר.'); if (r.status === 200 && r.created) return spEdit(r.id); return; }
    if (t.dataset.st) {
      const r0 = await E('sp_save', body()); if (r0.status !== 200) return ok(r0);
      const to = t.dataset.st; if (to === 'hidden' && !(await askYes('להוריד את הכתבה מהאתר? היא תישמר כאן, ואפשר לפרסם אותה שוב.', 'הורדה מהאתר'))) return;
      const r = await E('sp_status', { id, status: to }); ok(r, to === 'published' ? 'הכתבה מסומנת לפרסום. היא תופיע באתר בעדכון הקרוב, או מיד אחרי "לעדכן את האתר עכשיו".' : 'הכתבה תרד מהאתר בעדכון הקרוב.'); if (r.status === 200) spEdit(id!); return;
    }
    if (t.matches('[data-tofirm]')) { const r0 = await E('sp_save', body()); if (r0.status !== 200) return ok(r0); const r = await call(A('sponsored_draft', { id, title: val('sp-title'), body_md: ($('#sp-body') as HTMLTextAreaElement).value })); ok(r, 'הטיוטה נשלחה למשרד לאישור.'); return; }
  };
}

// ----- legal updates -----
let NW: any[] = [];
async function newsTab(state = 'all') {
  const r = await E('news_list', { state }); if (r.status !== 200) { view.innerHTML = ''; return ok(r); }
  NW = r.rows || [];
  view.innerHTML = `<div class="flex" style="flex-wrap:wrap;gap:var(--sp-8)">${[['all', 'הכול'], ['draft', 'טיוטות'], ['published', 'מוצגים'], ['hidden', 'מוסתרים']].map(([k, t]) => btn(`data-state="${k}" aria-pressed="${k === state}"`, t)).join('')} ${btn('data-rebuild', 'לעדכן את האתר עכשיו')}</div>
    ${NW.length ? tbl(['תאריך', 'סוג', 'כותרת', 'מקור', 'מצב', ''], NW.map((x, i) => [date(x.published_at || x.created_at), esc(KINDN[x.kind] || x.kind), esc(x.title), esc(x.source_name || ''), esc(NST[x.status] || x.status),
      `<div class="ad-acts"><button type="button" class="btn btn-pine btn-sm" data-ed="${i}">עריכה</button>${x.status === 'published' ? `<a class="btn btn-line btn-sm" href="${esc(NB.newsBase + x.slug + '/')}" target="_blank" rel="noopener">באתר</a>` : ''}</div>`]), 'mt2') : '<p class="ad-empty">אין עדכונים ברשימה הזו.</p>'}`;
  handler = async (t) => { if (t.dataset.state) return newsTab(t.dataset.state); if (t.matches('[data-rebuild]')) return rebuildNow(); if (t.dataset.ed !== undefined) return newsEdit(NW[Number(t.dataset.ed)].id, state); };
}
async function newsEdit(id: string, back: string) {
  const r = await E('news_get', { id }); if (r.status !== 200) return ok(r); const x = r.row;
  const ar: string[] = x.area_slugs || [];
  view.innerHTML = `<p>${btn('data-back', 'חזרה לרשימה')}</p><div class="cm-panel mt2"><h2>עריכת עדכון משפטי</h2><p class="small">מצב: <b>${esc(NST[x.status] || x.status)}</b> · מקור: <a href="${esc(x.source_url)}" target="_blank" rel="noopener">${esc(x.source_name || 'למקור')}</a></p>
    <div class="field"><label for="nw-title">כותרת</label><input id="nw-title" value="${esc(x.title)}" maxlength="160" /></div>
    <div class="field"><label for="nw-sum">סיכום (2 עד 4 משפטים)</label><textarea id="nw-sum" rows="4">${esc(x.summary || '')}</textarea></div>
    <h3>הסבר מורחב (לא חובה)</h3>${toolbar('nw-body')}<div class="field"><textarea id="nw-body" rows="8" aria-label="הסבר מורחב">${esc(x.body_md || '')}</textarea></div><div class="ad-prev prose" data-prev="nw-body" hidden></div>
    <div class="row2"><div class="field"><label for="nw-kind">סוג</label><select id="nw-kind">${optsOf(KINDN, x.kind)}</select></div>
    <div class="field"><label>תחומים (עד 4)</label>${[0, 1, 2, 3].map((i) => `<select data-nwa aria-label="תחום ${i + 1}">${optsOf(NM.areas, ar[i] || '', 'בלי')}</select>`).join('')}</div></div>
    <div class="flex mt2" style="gap:var(--sp-8);flex-wrap:wrap"><button type="button" class="btn btn-pine btn-sm" data-save>שמירה</button> ${statusBtns(x.status, 'nw')} ${btn('data-rebuild', 'לעדכן את האתר עכשיו')}</div></div>`;
  const body = () => ({ id, title: val('nw-title'), summary: ($('#nw-sum') as HTMLTextAreaElement).value, body_md: ($('#nw-body') as HTMLTextAreaElement).value, kind: val('nw-kind'), area_slugs: $$('[data-nwa]', view).map((s) => (s as HTMLSelectElement).value).filter(Boolean) });
  handler = async (t) => {
    if (await toolClick(t)) return;
    if (t.matches('[data-back]')) return newsTab(back);
    if (t.matches('[data-rebuild]')) return rebuildNow();
    if (t.matches('[data-save]')) { ok(await E('news_save', body()), 'נשמר.'); return; }
    if (t.dataset.st) { const r0 = await E('news_save', body()); if (r0.status !== 200) return ok(r0); const q = await E('news_status', { id, status: t.dataset.st }); ok(q, t.dataset.st === 'published' ? 'העדכון יופיע באתר בעדכון הקרוב.' : 'העדכון יוסתר בעדכון הקרוב.'); if (q.status === 200) newsEdit(id, back); }
  };
}

// ----- forum questions and answers -----
let TP: any[] = [];
async function topicsTab(o: { q?: string; state?: string } = {}) {
  const r = await E('topics', { q: o.q || '', state: o.state || 'all' }); if (r.status !== 200) { view.innerHTML = ''; return ok(r); }
  TP = r.rows || [];
  view.innerHTML = `<div class="ad-search"><div class="field"><label for="tp-q">חיפוש שאלה לפי כותרת</label><input id="tp-q" type="search" value="${esc(o.q || '')}" /></div>
    <div class="flex" style="flex-wrap:wrap;gap:var(--sp-8)">${btn('data-tq', 'חיפוש')} ${[['all', 'הכול'], ['pending', 'ממתינות'], ['published', 'מוצגות'], ['hidden', 'מוסתרות']].map(([k, t]) => btn(`data-state="${k}" aria-pressed="${k === (o.state || 'all')}"`, t)).join('')}</div></div>
    ${TP.length ? tbl(['תאריך', 'פורום', 'שאלה', 'תשובות', 'מצב', ''], TP.map((x, i) => [date(x.created_at), areaN(x.forum_slug), esc(x.title), esc(x.answers_count), esc(NST[x.status] || x.status), `<button type="button" class="btn btn-pine btn-sm" data-ed="${i}">עריכה</button>`]), 'mt2') : '<p class="ad-empty">לא נמצאו שאלות.</p>'}`;
  $('#tp-q').addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter') topicsTab({ q: val('tp-q'), state: o.state }); });
  handler = async (t) => { if (t.matches('[data-tq]')) return topicsTab({ q: val('tp-q'), state: o.state }); if (t.dataset.state) return topicsTab({ q: o.q, state: t.dataset.state }); if (t.dataset.ed !== undefined) return topicEdit(TP[Number(t.dataset.ed)].id, o); };
}
async function topicEdit(id: string, back: any) {
  const r = await E('topic_get', { id }); if (r.status !== 200) return ok(r); const x = r.row; const ans: any[] = r.answers || [];
  view.innerHTML = `<p>${btn('data-back', 'חזרה לרשימה')}</p><div class="cm-panel mt2"><h2>עריכת שאלה</h2><p class="small">מצב: <b>${esc(NST[x.status] || x.status)}</b> · ${x.source === 'editorial' ? 'נכתבה על ידי האתר' : 'נשאלה על ידי גולש'}${x.status === 'published' ? ` · <a href="${esc(NB.topicBase + x.slug + '/')}" target="_blank" rel="noopener">לשאלה באתר</a>` : ''}</p>
    <div class="field"><label for="tp-title">כותרת השאלה</label><input id="tp-title" value="${esc(x.title)}" maxlength="140" /></div>
    <div class="field"><label for="tp-body">השאלה</label><textarea id="tp-body" rows="6">${esc(x.body || '')}</textarea></div>
    <details><summary class="small">איך השאלה מופיעה בגוגל (לא חובה)</summary><div class="field"><label for="tp-st">כותרת לגוגל (10 עד 70 תווים)</label><input id="tp-st" value="${esc(x.seo_title || '')}" maxlength="70" /></div><div class="field"><label for="tp-sd">תיאור לגוגל (50 עד 170 תווים)</label><textarea id="tp-sd" rows="2" maxlength="170">${esc(x.seo_description || '')}</textarea></div></details>
    <div class="flex mt2" style="gap:var(--sp-8);flex-wrap:wrap"><button type="button" class="btn btn-pine btn-sm" data-save>שמירת השאלה</button> ${statusBtns(x.status, 'tp')}</div></div>
    <h3 class="mt2">תשובות (${ans.length})</h3>${ans.length ? ans.map((a, i) => `<div class="cm-panel mt1"><p class="small">${a.source === 'editorial' ? 'תשובת האתר' : firmI(a.firm_id) || 'משרד'} · ${date(a.created_at)} · <b>${esc(NST[a.status] || a.status)}</b></p>
      <div class="field"><textarea id="ans-${i}" rows="6" aria-label="התשובה">${esc(a.body)}</textarea></div><div class="flex" style="gap:var(--sp-8);flex-wrap:wrap">${btn(`data-asave="${i}"`, 'שמירת התשובה')} ${a.status === 'published' ? btn(`data-ast="${i}|hidden"`, 'הסתרה') : btn(`data-ast="${i}|published"`, 'פרסום')}</div></div>`).join('') : '<p class="small">אין עדיין תשובות.</p>'}
    <p class="mt2">${btn('data-rebuild', 'לעדכן את האתר עכשיו')}</p>`;
  const body = () => ({ id, title: val('tp-title'), body: ($('#tp-body') as HTMLTextAreaElement).value, seo_title: val('tp-st'), seo_description: ($('#tp-sd') as HTMLTextAreaElement).value });
  handler = async (t) => {
    if (t.matches('[data-back]')) return topicsTab(back);
    if (t.matches('[data-rebuild]')) return rebuildNow();
    if (t.matches('[data-save]')) { ok(await E('topic_save', body()), 'נשמר.'); return; }
    if (t.dataset.st) { const r0 = await E('topic_save', body()); if (r0.status !== 200) return ok(r0); const q = await E('topic_status', { id, status: t.dataset.st }); ok(q, 'עודכן.'); if (q.status === 200) topicEdit(id, back); return; }
    if (t.dataset.asave !== undefined) { const i = Number(t.dataset.asave); ok(await E('answer_save', { id: ans[i].id, body: ($('#ans-' + i) as HTMLTextAreaElement).value }), 'התשובה נשמרה.'); return; }
    if (t.dataset.ast) { const [i, to] = t.dataset.ast.split('|'); const q = await E('answer_status', { id: ans[Number(i)].id, status: to }); ok(q, 'עודכן.'); if (q.status === 200) topicEdit(id, back); }
  };
}

let current = 'overview', rows: any[] = [];
const A = (op: string, b: any = {}) => api('admin', { op, ...b }, true);
// every answer passes here: a refused second step sends the admin back to the code screen
async function call(p: Promise<any>): Promise<any> { const r = await p; if (r.status === 403 && r.error === 'mfa_required') { showMfa(); throw new Error('mfa'); } if (r.status === 401) { setSession(null); showLogin(); throw new Error('login'); } return r; }
const ok = (r: any, text = 'בוצע.') => { say(top, r.status === 200 ? text : errText(r) + (r.issues ? ' ' + r.issues.join(' ') : ''), r.status === 200 ? 'ok' : 'bad'); top.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
const tbl = (head: string[], body: string[][], cls = '') => `<div class="cm-table ${cls}"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const btn = (attrs: string, text: string) => `<button type="button" class="btn btn-line btn-sm" ${attrs}>${text}</button>`;
const val = (id: string) => (($('#' + id) as HTMLInputElement | null)?.value || '').trim();

function showApp() {
  only('app');
  $('[data-who]', root).textContent = `מחובר/ת בתור ${who} · אימות בשני שלבים פעיל`;
  $('[data-groups]', root).innerHTML = GROUPS.map(([k, t]) => `<button type="button" data-g="${k}">${t}</button>`).join('');
  $$('[data-groups] button', root).forEach((b) => b.addEventListener('click', () => { const g = GROUPS.find((x) => x[0] === b.dataset.g)!; load(g[2][0]); }));
  load(new URLSearchParams(location.hash.slice(1)).get('tab') || 'overview');
}
$('[data-logout]', root).addEventListener('click', () => { setSession(null); location.reload(); });

function nav(tab: string) {
  const g = groupOf(tab);
  $$('[data-groups] button', root).forEach((b) => b.setAttribute('aria-current', String(b.dataset.g === g[0])));
  const tabs = $('[data-tabs]', root);
  tabs.innerHTML = g[2].length > 1 ? g[2].map((k) => `<button type="button" role="tab" data-t="${k}" aria-selected="${k === tab}">${TABS[k].t}</button>`).join('') : '';
  tabs.hidden = g[2].length < 2;
  $$('[data-tabs] button', root).forEach((b) => b.addEventListener('click', () => load(b.dataset.t!)));
  $('[data-help]', root).textContent = HELP[tab] || '';
}
// monthly subscriptions (build switch: src/data/plans.json monthly.enabled)
declare const __MONTHLY__: boolean;
if (__MONTHLY__) {
  TABS.monthly = { t: 'מנויים חודשיים', fn: () => billingAdmin(view, top, call, { ask: askYes, text: askText }, (h) => { handler = h; }) };
  GROUPS[2][2].splice(3, 0, 'monthly'); HELP.monthly = 'מנויים שמשלמים בכל חודש, החיובים שלהם וחבילות המאמרים. חיוב "לבדיקה" הוא חיוב בלי תשובה ברורה: בודקים במורנינג ומסמנים כאן אם הכסף נכנס.';
  Object.assign(PLAN, { 'articles-1': 'מאמר אחד', 'articles-3': '3 מאמרים', 'articles-5': '5 מאמרים', 'articles-10': '10 מאמרים' });
}
async function load(tab: string) {
  if (!TABS[tab]) tab = 'overview';
  current = tab; nav(tab);
  history.replaceState(null, '', '#tab=' + tab);
  const T = TABS[tab]; handler = null; view.innerHTML = '<p class="muted">טוען...</p>'; top.className = 'msg';
  try {
    if (T.fn) return await T.fn();
    const r = await call(T.srv === 3 ? api3('admin_portal', { op: T.op, ...(T.args || {}) }, true) : A(T.op!, T.args || {}));
    if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
    rows = r.rows;
    // 20.12.2026: the advice line and the current owners come from fol-office; without them the table still works
    if (tab === 'claims' && rows.length) { const a = await call(apiOffice('claims_advice')); if (a.status === 200 && a.claims) rows.forEach((x: any) => Object.assign(x, a.claims[x.id] || {})); }
    view.innerHTML = rows.length ? `<div class="cm-table"><table><thead><tr>${T.cols!.map((c) => `<th>${c[1]}</th>`).join('')}${T.acts ? '<th>פעולות</th>' : ''}</tr></thead><tbody>${rows.map((row, i) => `<tr data-i="${i}">${T.cols!.map(([k, , f]) => `<td>${f ? f(row[k], row) : esc(row[k] ?? '')}</td>`).join('')}${T.acts ? `<td><div class="ad-acts">${T.acts.filter(([op]) => fits(op, row)).map(([op, t]) => `<button type="button" class="btn ${MAIN_ACT.includes(op) ? 'btn-pine' : 'btn-line'} btn-sm" data-act="${op}">${t}</button>`).join('') || '<span class="xs muted">אין פעולה</span>'}</div></td>` : ''}</tr>`).join('')}</tbody></table></div>` : '<p class="ad-empty">אין כאן כלום כרגע.</p>';
    handler = tableClick;
  } catch (e) { if (!/mfa|login/.test(String(e))) { view.innerHTML = ''; say(top, 'משהו השתבש. נסו שוב.', 'bad'); } }
}

// an action is offered only when it makes sense for the row (no "mark as paid" on a paid order)
const WHEN: Record<string, (r: any) => boolean> = {
  order_mark_paid: (r) => ['pending', 'review'].includes(r.status), order_cancel: (r) => ['pending', 'review', 'paid'].includes(r.status), order_refund: (r) => r.status === 'paid' && Number(r.total_ils) > 0,
  claim_approve: (r) => ['new', 'verified'].includes(r.status), claim_reject: (r) => ['new', 'verified'].includes(r.status), owner_fix: (r) => r.status === 'approved' && !!r.firm_id,
  removal_reject: (r) => !['done', 'rejected'].includes(r.status), removal_remove: (r) => r.kind === 'remove' && !['done', 'rejected'].includes(r.status), fix_to_inbox: (r) => r.kind === 'fix' && !['done', 'rejected'].includes(r.status),
  placement_cancel: (r) => r.status === 'active', review_publish: (r) => r.status !== 'published', review_hide: (r) => r.status === 'published', review_reject: (r) => !['published', 'rejected'].includes(r.status),
  lawyer_hide: (r) => r.status !== 'hidden', lawyer_show: (r) => r.status === 'hidden', sponsored_draft: (r) => ['brief', 'changes'].includes(r.status),
};
const MAIN_ACT = ['fix_to_inbox', 'removal_remove']; // the green button of a request row
const fits = (op: string, r: any) => (WHEN[op] ? WHEN[op](r) : true);
// every table: on a phone each row becomes a card (the column name next to each value), and a long list gets a search box
function enhance() {
  view.querySelectorAll<HTMLElement>('.cm-table').forEach((w) => {
    if (w.dataset.ok) return; w.dataset.ok = '1';
    const heads = [...w.querySelectorAll('thead th')].map((th) => th.textContent || '');
    w.querySelectorAll('tbody tr').forEach((tr) => [...tr.children].forEach((td, i) => { if (heads[i]) td.setAttribute('data-label', heads[i]); }));
    const trs = [...w.querySelectorAll<HTMLTableRowElement>('tbody tr')];
    if (trs.length < 8) return;
    const box = document.createElement('div'); box.className = 'field ad-filter';
    box.innerHTML = `<input type="search" aria-label="חיפוש ברשימה" placeholder="חיפוש ברשימה (${trs.length} שורות)" />`;
    w.before(box);
    const inp = box.querySelector('input')!;
    inp.addEventListener('input', () => { const q = inp.value.trim().toLowerCase(); trs.forEach((tr) => { tr.hidden = !!q && !(tr.textContent || '').toLowerCase().includes(q); }); });
  });
}
new MutationObserver(() => enhance()).observe(view, { childList: true, subtree: true });

// one click listener for the whole view; each screen sets its own handler
let handler: ((t: HTMLElement) => Promise<void> | void) | null = null;
view.addEventListener('click', async (e) => {
  const t = e.target as HTMLElement;
  try {
    if (t.matches('[data-run]')) { say(top, 'רץ...', 'info'); const r = await call(A(t.dataset.run!)); say(top, r.status === 200 ? 'בוצע.' : errText(r), r.status === 200 ? 'ok' : 'bad'); return; }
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
    if (op === 'rank_approve' && !(await askYes(`לאשר את רשימת ${row.year}? ההודעות למשרדים יישלחו בתאריך הפרסום.`, 'אישור הרשימה'))) return;
    if (op === 'forum_moderator_set') {
      const v = await ask({ title: `מנהל הפורום: ${row.name}`, text: 'בוחרים משרד ותאריך סיום. כדי להסיר מנהל, משאירים את המשרד ריק.', ok: 'שמירה', fields: [{ id: 'firm', label: 'המשרד', type: 'firm', optional: true }, { id: 'until', label: 'עד תאריך', type: 'date', optional: true }] });
      if (!v) return; if (v.firm && !v.until) return say(top, 'נא לבחור תאריך סיום.', 'bad');
      const r = await call(api3('admin_portal', { op, forum: row.slug, firm_slug: v.firm, until: v.until }, true)); ok(r, v.firm ? 'מנהל הפורום נקבע.' : 'מנהל הפורום הוסר.'); if (r.status === 200) load(current); return;
    }
    const r = await call(api3('admin_portal', { op, id: row.id, year: row.year }, true)); ok(r, r.note || 'בוצע.'); if (r.status === 200) load(current); return;
  }
  if (op === 'sponsored_draft') { const v = await ask({ title: 'שליחת טיוטה לאישור המשרד', text: 'בדרך כלל הכותבים שולחים את הטיוטה לבד. כאן אפשר לשלוח טיוטה ידנית.', ok: 'שליחה למשרד', fields: [{ id: 'title', label: 'כותרת המאמר' }, { id: 'body', label: 'טקסט המאמר', type: 'textarea' }] }); if (!v) return; extra.title = v.title; extra.body_md = v.body; }
  if (op === 'order_mark_paid') { const v = await ask({ title: `סימון כשולם: ${row.firm_name}`, text: `לסמן שהסכום ${ils(row.total_ils)} הגיע בהעברה בנקאית? החבילה תופעל מיד.`, ok: 'סימון כשולם', fields: [{ id: 'ref', label: 'אסמכתא של ההעברה (מספר או תאריך)' }] }); if (!v) return; extra.ref = v.ref; }
  if (op === 'order_cancel' || op === 'order_refund') return orderCancel(row, op === 'order_refund');
  if (op === 'claim_approve') return claimPreview(row);
  if (op === 'removal_remove') {
    if (!(await askYes(`להסיר את ${firmName(row.firm_slug)} מהאתר לגמרי? הפרופיל יירד מכל עמודי האתר בעדכון הקרוב, הבעלות והמייל שנאספו יימחקו, לא יישלחו אליהם יותר מיילים, ותישלח למבקש הודעה שהפרופיל הוסר. אי אפשר להחזיר את זה בלחיצה.`, 'כן, להסיר לגמרי', true))) return;
    const q = await call(apiOffice('firm_remove', { id: row.id }));
    ok(q, `המשרד הוסר מהאתר לגמרי. הוא יירד מהעמודים בעדכון הקרוב של האתר.${q.mail === 'sent' ? ' נשלחה למבקש הודעה.' : ''}`); if (q.status === 200) load(current); return;
  }
  if (op === 'owner_fix') { if (await ownerFix({ id: row.firm_id, slug: row.firm_slug, name: firmName(row.firm_slug) }, (row.owners || []), row.claim_user || '')) load(current); return; }
  if (op === 'fix_to_inbox') return fixCard(row);
  if (op === 'lawyer_hide') { const v = await ask({ title: `להסתיר את ${row.full_name}?`, ok: 'הסתרה', fields: [{ id: 'r', label: 'סיבה (לא חובה)', optional: true }] }); if (!v) return; extra.reason = v.r; }
  const SURE: Record<string, string> = { firm_hide: `להסתיר את ${row.name || 'המשרד'} מהאתר?`, removal_reject: 'לדחות את הבקשה? שום דבר בכרטיס לא ישתנה, ולא יישלח מייל למי שביקש.', claim_reject: `לדחות את בקשת הבעלות של ${row.name || ''}?`, placement_cancel: 'לבטל את המיקום? הוא יורד מהאתר בעדכון הקרוב, ולא מוחזר כסף אוטומטית.',
    review_reject: 'לדחות את חוות הדעת? היא לא תפורסם.', review_hide: 'להסתיר את חוות הדעת מהאתר?', profile_unpublish: 'להוריד את הפרופיל המורחב של המשרד?', news_hide: 'להסתיר את העדכון?', forum_reject: 'לדחות את השאלה?' };
  if (SURE[op] && !(await askYes(SURE[op]))) return;
  let r = await call(A(op, { id: row.id, ...extra }));
  if (op === 'claim_approve' && r.status === 409 && r.error === 'has_owner' && (await askYes('למשרד הזה כבר יש בעלים מאושרים. להוסיף את המבקש כבעלים נוסף?', 'כן, להוסיף'))) r = await call(A(op, { id: row.id, second: true }));
  ok(r); if (r.status === 200) load(current);
}
async function orderCancel(o: any, refund: boolean) {
  const max = Number(o.paid_amount ?? o.total_ils) || 0;
  const v = await ask({ title: refund ? `החזר כספי: ${o.firm_name}` : `ביטול הזמנה: ${o.firm_name}`, ok: refund ? 'רישום ההחזר ושליחת מייל' : 'ביטול ושליחת מייל', fields: [
    { id: 'reason', label: refund ? 'סיבת ההחזר (תופיע במייל ללקוח)' : 'סיבת הביטול (תופיע במייל ללקוח)', type: 'textarea' },
    ...(refund ? [{ id: 'amount', label: `סכום ההחזר בשקלים, כולל מע"מ (עד ${ils(max)})`, type: 'number' as const, value: String(max) }] : []),
    { id: 'close', label: 'המיקומים שנקנו בהזמנה', type: 'select', value: '1', opts: { '1': 'לסגור אותם (יורדים מהאתר)', '0': 'להשאיר אותם פעילים' } }] });
  if (!v) return;
  const amount = refund ? Number(String(v.amount).replace(/[^\d.]/g, '')) : 0;
  if (refund && !(amount > 0 && amount <= max)) return say(top, 'סכום ההחזר לא תקין.', 'bad');
  const r = await call(A('order_cancel', { id: o.id, refund, amount, reason: v.reason, close: v.close === '1' }));
  ok(r, refund ? 'נרשם. עכשיו מוציאים במורנינג מסמך זיכוי ומחזירים את הכסף (ההוראות בקובץ ההנחיות).' : 'ההזמנה בוטלה.'); if (r.status === 200) load(current);
}

// ---------- the mail preview: the exact mail, in a sandboxed frame (no script runs with the admin's session) ----------
const frame = (html: string) => `<iframe sandbox="" title="תצוגה מקדימה של המייל" style="width:100%;height:560px;border:1px solid #E6E2D8;border-radius:8px;background:#fff" srcdoc="${esc(html)}"></iframe>`;
const offerBox = (checked: boolean) => `<label class="check"><input type="checkbox" data-with-offer ${checked ? 'checked' : ''} /><span>לצרף את החבילות והקישורים האישיים (אם מותר: לא ברשימת ההסרה ולא נשלח למשרד ב 30 הימים האחרונים)</span></label>`;
// 20.12.2026 owner: a line next to every open claim, "approve" or "check more", with the reasons (fol-office claims_advice)
function advice(v: any, r: any): string {
  if (!v) return r.status === 'approved' && (r.owners || []).length ? `<span class="xs muted">הבעלים היום: ${esc((r.owners || []).map((o: any) => o.email).join(', '))}</span>` : '';
  const li = (t: string, a: string[]) => (a && a.length ? `<div class="xs"><b>${t}</b> ${a.map((x) => esc(x)).join('. ')}.</div>` : '');
  return `<div class="note ${v.level === 'approve' ? 'ok' : 'warn'}" style="margin:0;min-width:14em"><b>${esc(v.text)}</b>${li('בעד:', v.yes)}${li('נגד:', v.no)}${li('מה לבדוק:', v.todo)}</div>`;
}
// the state of a fix or removal request in words that fit it ("done" of an article is "נכתב")
function remSt(v: any, r: any): string {
  const t = v === 'done' ? (r.kind === 'remove' ? 'הוסר מהאתר' : 'טופל') : v === 'hidden' ? 'הוסתר' : ['new', 'verified'].includes(v) ? 'מחכה לך' : v === 'rejected' ? 'נדחה' : String(v || '');
  return `<span style="white-space:nowrap">${esc(t)}</span>`;
}
const remOpen = (r: any) => ['new', 'verified'].includes(r.status);
const remKnown = (r: any) => !!r.owner_verified && r.status !== 'new'; // the mail was confirmed with a code and belongs to the firm
function remAsk(v: any, r: any): string { return `<div><b>${r.kind === 'remove' ? 'להסיר את המשרד מהאתר' : 'לתקן את הכרטיס'}</b>${v ? `<div>${esc(v)}</div>` : ''}</div>`; }
function remWho(v: any, r: any): string {
  return `<div><b>${esc(v || '')}</b><div class="xs" dir="ltr" style="text-align:right;word-break:break-all">${esc(r.email || '')}</div>${remOpen(r) ? `<div class="xs">${remKnown(r) ? 'המייל אומת ושייך למשרד' : 'לא ידוע אם זה באמת המשרד. כדאי להתקשר למשרד לפני שמאשרים'}</div>` : ''}</div>`;
}
// 22.12.2026 owner: one dialog that does it all. What they asked is filled in; one click changes the card, sends the short
// mail (no offer), closes the request (database trigger fol_fix_sync) and asks the site to update itself.
async function fixCard(row: any) {
  const name = firmName(row.firm_slug); const txt = String(row.details || '');
  const fr = await call(A('firms', { q: name })); const now: any = (fr.rows || []).find((f: any) => f.slug === row.firm_slug) || {};
  const digits = (p: any) => String(p || '').replace(/\D/g, '').replace(/^972/, '0');
  const tel = (txt.match(/(?:\+?972[\s-]?|0)[2-9](?:[\s-]?\d){7,8}(?!\d)/g) || []).map((x) => x.trim()).filter((x) => digits(x) !== digits(now.phone)).pop() || '';
  const web = (txt.match(/(?:https?:\/\/|www\.)[^\s,]+/gi) || []).filter((x) => !/lawmap/i.test(x)).pop() || '';
  const was = (v: any) => (v ? `היום בכרטיס: ${v}` : '');
  // 27.12.2026 owner: everything a firm may ask for is changed here: also the name, the areas, and taking out the address or
  // the city. What the request says is filled in ("שם:", "תחומים:", "להסיר את ..."); the owner checks it before approving.
  const part = (re: RegExp) => ((txt.match(re) || [])[1] || '').trim().replace(/[.,;]+$/, '');
  const nmNew = part(/(?:^|\n)\s*שם(?: המשרד)?\s*:\s*([^\n]{2,120})/);
  const hasArea = (t: string, n: string) => new RegExp(`(^|[^א-ת])(?:ו|ב|ל|את )?${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[^א-ת])`).test(t);
  const outTxt = (txt.match(/(?:להסיר|להוריד|למחוק|איני עוסקת? עוד ב|כבר לא עוסקת? ב)[^\n.]{0,120}/g) || []).join(' ; ');
  const inTxt = txt.replace(/(?:להסיר|להוריד|למחוק|איני עוסקת? עוד ב|כבר לא עוסקת? ב)[^\n.]{0,120}/g, ' ');
  const listed = part(/תחומי?ם?(?: עיסוק)?\s*:\s*([^\n]{2,200})/).split(/להסיר|להוריד/)[0];
  const cur: string[] = Array.isArray(now.areas) ? now.areas : [];
  const add = Object.keys(NM.areas).filter((k) => hasArea(listed || inTxt, NM.areas[k])), del = Object.keys(NM.areas).filter((k) => hasArea(outTxt, NM.areas[k]));
  const areasNew = (listed && add.length ? add : [...new Set([...cur, ...(listed ? add : [])])]).filter((k) => !del.includes(k) || (listed && add.includes(k)));
  const areaChange = areasNew.length > 0 && JSON.stringify([...areasNew].sort()) !== JSON.stringify([...cur].sort());
  const noAddr = /(?:להסיר|להוריד|למחוק)(?: את)?(?: ה)?כתובת|כתובת\s*:\s*להסיר/.test(txt);
  const all: Field[] = [{ id: 'name', label: 'שם המשרד', value: nmNew && nmNew !== now.name ? nmNew : '', help: was(now.name) }, { id: 'phone', label: 'טלפון', value: tel, help: was(now.phone) }, { id: 'website', label: 'אתר המשרד', value: web, help: was(now.website) },
    { id: 'address', label: 'כתובת חדשה', help: was(now.address) },
    { id: 'address_do', label: 'הכתובת שמופיעה היום', type: 'select', value: noAddr && now.address ? 'del' : '', opts: { '': 'להשאיר (או להחליף בכתובת החדשה)', del: 'למחוק את הכתובת מהכרטיס' } },
    { id: 'city_slug', label: 'עיר', type: 'select', opts: { '': 'בלי שינוי', '-': 'בלי עיר (משרד בלי כתובת בישראל)', ...NM.cities }, help: was(NM.cities[now.city_slug]) },
    { id: 'areas', label: 'תחומי עיסוק', type: 'checks', value: areasNew.length ? areasNew.join(',') : cur.join(','), opts: NM.areas, help: was(cur.map((k) => NM.areas[k] || k).join(', ')) }];
  const found = all.some((f) => f.value && f.id !== 'areas') || areaChange;
  const fields: Field[] = all.map((f) => ({ ...f, optional: true, more: found && (f.id === 'areas' ? !areaChange : !f.value && !(f.id === 'city_slug' && noAddr)) })); const known = remKnown(row);
  if (!known) fields.push({ id: 'how', label: 'איך וידאת שהבקשה באמת מהמשרד? (למשל: התקשרתי למשרד)' });
  const v = await ask({ title: `תיקון הכרטיס: ${name}`, text: `מה ביקשו: "${txt}". ${found ? 'מילאתי לך את מה שזיהיתי בבקשה, רק לבדוק שהכול נכון.' : 'כותבים כאן את הפרט החדש.'} שדה ריק לא משתנה. אחרי האישור הכרטיס מתעדכן, ונשלח מייל קצר ל ${row.email} עם רשימת מה שהשתנה.`, ok: 'אישור ותיקון', fields });
  if (!v) return;
  const proposed: any = {}; ['name', 'phone', 'website', 'address'].forEach((k) => { if (v[k]) proposed[k] = v[k]; });
  if (!v.address && v.address_do === 'del') proposed.address = '';
  if (v.city_slug) proposed.city_slug = v.city_slug === '-' ? '' : v.city_slug;
  const pickA = v.areas ? v.areas.split(',') : [];
  if (pickA.length > 10) return say(top, 'אפשר לבחור עד 10 תחומים.', 'bad');
  if (pickA.length && JSON.stringify([...pickA].sort()) !== JSON.stringify([...cur].sort())) proposed.areas = pickA;
  if (!Object.keys(proposed).length) return say(top, 'לא כתבת מה לתקן, ולכן שום דבר לא השתנה.', 'bad');
  say(top, 'מתקן את הכרטיס...', 'info');
  const q = await call(A('fix_to_inbox', { id: row.id })); if (q.status !== 200) return ok(q);
  const steps: [string, any][] = [['inbox_update', { proposed, reply_text: 'תודה על הפנייה. תיקנו את הכרטיס שלכם לפי הבקשה.' }], ...(known ? [] : [['inbox_verify', { note: v.how }] as [string, any]])];
  for (const [op, b] of steps) { const r = await call(A(op, { id: q.id, ...b })); if (r.status !== 200) return ok(r); }
  const r = await call(A('inbox_send', { id: q.id, include_offer: false })); if (r.status !== 200) return ok(r);
  const up = await E('rebuild').catch(() => null);
  await load('removals');
  say(top, `${r.applied ? 'הכרטיס תוקן.' : 'הפרט הזה כבר היה בכרטיס, ולכן לא היה מה לשנות.'} ${r.mail === 'sent' ? 'נשלח מייל למי שביקש.' : 'המייל למי שביקש לא נשלח.'} ${up && up.status === 200 ? 'השינוי יופיע באתר תוך כ 20 דקות.' : 'השינוי יופיע באתר בעדכון הקרוב, תוך כמה שעות.'}`, r.mail === 'failed' ? 'bad' : 'ok');
}
function claimant(_v: any, r: any): string {
  return `<b>${esc(r.name || '')}</b>${/^לקוח משלם/.test(r.admin_note || '') ? `<div class="small"><strong>לקוח משלם, מחכה לכניסה</strong></div><div class="xs muted">${esc(r.admin_note)}</div>` : ''}<div class="xs" dir="ltr" style="text-align:right;word-break:break-all">${esc(r.email || '')}</div>${r.phone ? `<div class="xs" dir="ltr" style="text-align:right">${esc(r.phone)}</div>` : ''}<div class="xs">${r.license_no ? 'מספר רישיון: ' + esc(r.license_no) : 'לא מסר מספר רישיון'}</div>`;
}
function firmName(slug: string): string { const f = FBS.get(slug); return f ? String(f[2] || slug) : slug; }
// an ownership given by mistake: remove it, and if the real owner is known, give it to them (fol-api user_add sends them
// an access mail first; only then fol-office removes the others and records the transfer). Nothing is sent to the removed person.
async function ownerFix(f: { id: string; slug: string; name: string }, owners: any[], onlyUser = ''): Promise<boolean> {
  const who = owners.map((o: any) => o.email).filter(Boolean);
  const v = await ask({ title: `ביטול בעלות: ${f.name}`, text: `${who.length ? 'הבעלים היום: ' + who.join(', ') + '. ' : ''}אם יודעים מי הבעלים האמיתי, כותבים את המייל שלו: הבעלות עוברת אליו והוא מקבל מייל עם קוד כניסה. אם משאירים ריק, הבעלות רק מבוטלת. לא נשלח שום מייל למי שהבעלות שלו מבוטלת.`, ok: 'המשך', fields: [
    { id: 'note', label: 'למה מבטלים (נשמר ביומן הפעולות, לא נשלח לאף אחד)', type: 'textarea' },
    { id: 'to', label: 'המייל של הבעלים האמיתי (לא חובה)', optional: true },
    { id: 'name', label: 'השם של הבעלים האמיתי (לא חובה)', optional: true },
    { id: 'method', label: 'איך אימתתם שהוא הבעלים', type: 'select', value: 'phone_call', opts: { phone_call: 'בשיחת טלפון למשרד', document: 'לפי מסמך' } }] });
  if (!v) return false;
  const to = v.to.toLowerCase();
  if (to && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(to)) { say(top, 'המייל של הבעלים האמיתי לא תקין.', 'bad'); return false; }
  const removing = to ? who.filter((e: string) => e.toLowerCase() !== to) : onlyUser ? owners.filter((o: any) => o.user_id === onlyUser).map((o: any) => o.email) : who;
  if (!(await askYes(`${removing.length ? 'הבעלות של ' + removing.join(', ') + ' תבוטל, והגישה שלהם לכרטיס תיחסם מיד. ' : ''}${to ? `הבעלות תעבור אל ${to}, והוא יקבל מייל עם קוד כניסה.` : 'הכרטיס יישאר בלי הבעלים האלה.'} לבצע?`, to ? 'כן, להעביר' : 'כן, לבטל', true))) return false;
  if (to) {
    const a = await call(A('user_add', { email: to, firm_slug: f.slug, role: 'owner' }));
    if (a.status !== 200) { ok(a); return false; }
  }
  const r = await call(apiOffice('owner_revoke', to ? { firm_id: f.id, note: v.note, transfer_to: to, name: v.name, method: v.method } : { firm_id: f.id, note: v.note, ...(onlyUser ? { user_id: onlyUser } : {}) }));
  ok(r, to ? `הבעלות עברה אל ${to} ונשלח אליו מייל כניסה.${r.removed && r.removed.length ? ' בוטלה הבעלות של ' + r.removed.join(', ') + '.' : ''}` : `הבעלות בוטלה${r.removed && r.removed.length ? ' (' + r.removed.join(', ') + ')' : ''}.${r.owners_left ? '' : ' לכרטיס אין עכשיו בעלים, והוא יכול לקבל בקשת בעלות חדשה.'}`);
  return r.status === 200;
}
// claims: approving shows the mail first; the second click approves the claim and sends that mail
// 14.12.2026 owner: every claim is approved here by hand. What supports the request is shown first, in plain words.
const claimCheck = (c: any) => {
  const dom = String(c.email || '').split('@')[1] || '';
  const line1 = c.domain_match
    ? `<p class="note ok"><b>המייל של המבקש (${esc(c.email)}) הוא בדומיין של אתר המשרד (${esc(dom)}).</b> זה מחזק את הבקשה.</p>`
    : `<p class="note warn"><b>המייל של המבקש (${esc(c.email)}) לא בדומיין של אתר המשרד.</b> כדאי לאמת בטלפון של המשרד או לפי מספר רישיון לפני האישור.</p>`;
  const line2 = c.verified_at ? '<p class="small">המבקש אימת את המייל בקוד.</p>' : '<p class="note warn"><b>המבקש עוד לא אימת את המייל בקוד.</b></p>';
  return line1 + line2 + `<p class="small">שם: ${esc(c.name || '')}${c.phone ? `, טלפון: <span dir="ltr">${esc(c.phone)}</span>` : ''}${c.license_no ? `, מספר רישיון: ${esc(c.license_no)}` : ''}</p>`;
};
// 23.12.2026 owner: the approval mail is short, with the way in and no packages (the claim form promises no marketing mail)
async function claimPreview(c: any) {
  const q = await call(apiClaim('claim_preview', { id: c.id }));
  if (q.status !== 200) return ok(q);
  const box = document.createElement('div'); box.className = 'cm-panel mt2'; box.setAttribute('data-preview', '');
  box.innerHTML = `<h2>אישור בעלות: ${firmS(c.firm_slug)}</h2>${claimCheck(c)}<p class="small">המייל יישלח אל ${esc(q.to)}. נושא: <b>${esc(q.subject)}</b></p>
    ${frame(q.html)}<div class="flex mt2"><button type="button" class="btn btn-pine btn-sm" data-cok>אישור הבעלות ושליחת המייל</button>${btn('data-cno', 'ביטול')}</div>`;
  $$('[data-preview]', view).forEach((x) => x.remove()); view.prepend(box); box.scrollIntoView({ behavior: 'smooth' });
  $('[data-cno]', box).addEventListener('click', () => box.remove());
  $('[data-cok]', box).addEventListener('click', async () => {
    let r = await call(apiClaim('claim_approve', { id: c.id }));
    if (r.status === 409 && r.error === 'has_owner' && (await askYes('למשרד הזה כבר יש בעלים מאושרים. להוסיף את המבקש כבעלים נוסף?', 'כן, להוסיף'))) r = await call(apiClaim('claim_approve', { id: c.id, second: true }));
    ok(r, `הבעלות אושרה. המייל: ${r.mail === 'sent' ? 'נשלח' : r.mail === 'outbox' ? 'נשמר בתיבת היוצא' : r.mail || ''}.`); if (r.status === 200) load('claims');
  });
}

// ---------- mail inbox: what firms wrote to the site address. Nothing is sent or changed without a click here. ----------
const IDENT: Record<string, string> = { verified: 'מאומת (כתובת מאושרת או דומיין האתר)', verified_manual: 'אומת ביד', needs_verification: 'צריך אימות בטלפון של הכרטיס', no_firm: 'לא זוהה משרד' };
const ISTAT: Record<string, string> = { new: 'חדש', sending: 'נשלח עכשיו', sent: 'נשלח', rejected: 'נדחה', error: 'שגיאה' };
let IB: any = null;
async function inboxTab(state = 'open') {
  const r = await call(A('inbox', { state }));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  IB = r; const list: any[] = (r.rows || []).filter((x: any) => x.source !== 'fix_request' || !['new', 'error'].includes(x.status)); // an open fix request is handled in "תיקונים והסרות"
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
    ${open ? `${pickHtml('i-firm', x.firm_slug ? 'זה לא המשרד הנכון? בוחרים משרד אחר (לא חובה)' : 'המשרד לא זוהה. בוחרים אותו כאן')}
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
  bindPicks(el);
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
  $('[data-iver]', el)?.addEventListener('click', async () => { const v = await ask({ title: 'סימון השולח כמאומת', ok: 'סימון כמאומת', fields: [{ id: 'note', label: 'איך אימתת?', help: 'למשל: שיחה למספר שבכרטיס, דיברתי עם עורכת הדין' }] }); if (!v) return; const note = v.note; const q = await call(A('inbox_verify', { id: x.id, note })); ok(q, 'סומן כמאומת. עכשיו אפשר לראות תצוגה מקדימה ולשלוח.'); if (q.status === 200) inboxTab(state); });
  $('[data-irej]', el).addEventListener('click', async () => { if (!(await askYes('לדחות את הפנייה? לא יישלח שום מייל.', 'דחייה'))) return; const q = await call(A('inbox_reject', { id: x.id })); ok(q, 'נדחתה.'); if (q.status === 200) inboxTab(state); });
}

// ---------- overview: what is waiting for you ----------
async function overview() {
  const [a, b, arts, ib, fp, nd] = await Promise.all([call(A('overview')), call(A('overview2')), articlesData(), call(A('inbox', { state: 'open' })),
    call(api3('admin_portal', { op: 'forum_pending' }, true)), call(api3('admin_portal', { op: 'news_drafts' }, true))]);
  // 20.12.2026 (owner "מה זה ולמה זה נשאר פתוח?"): the cards count only real items, no test rows and only firms on the site
  const clean: any = await apiOffice('counts', {}).catch(() => null);
  const cn = (k: string, fb: number) => (clean && clean.status === 200 && Number.isFinite(Number(clean[k])) ? Number(clean[k]) : fb);
  if (a.status !== 200 || b.status !== 200) { view.innerHTML = ''; return say(top, errText(a.status !== 200 ? a : b), 'bad'); }
  const n = (r: any) => (r && r.status === 200 ? (r.rows || []).length : 0);
  const todo: [string, string, number, string][] = [
    ['claims', 'בקשות בעלות לאישור', Number(b.claims_open) || 0, 'משרד שרוצה לנהל את הכרטיס שלו'],
    ['removals', 'בקשות תיקון או הסרה', Number(a.removals_open) || 0, 'לאשר או לדחות'],
    ['inbox', 'פניות במייל ממשרדים', Math.max(0, cn('inbox_open', n(ib)) - (ib.rows || []).filter((x: any) => x.source === 'fix_request' && !x.is_test).length), 'תשובה ושינוי מוכנים, מחכים לאישור'],
    ['reviews', 'חוות דעת לבדיקה', Number(b.reviews_pending) || 0, 'לפרסם או לדחות'],
    ['orders', 'תשלומים שנעצרו', cn('orders_review', Number(a.orders_review) || 0), 'סכום לא תואם או מקום שנתפס'],
    ['sponsored', 'מאמרים ממומנים לכתיבה', Number(a.sponsored_briefs) || 0, 'הכותבים מטפלים, אפשר לעקוב'],
    ['forum', 'שאלות בפורום לבדיקה', n(fp), 'לפרסם או לדחות'],
    ['news', 'עדכונים משפטיים בטיוטה', n(nd), 'נעצרו בגלל ניסוח, אפשר לערוך'],
    ['firms:broken', 'אתרי משרדים שלא עונים', cn('sites_broken', Number(a.sites_broken) || 0), 'כדאי לבדוק את הקישור'],
  ];
  const waiting = todo.filter((x) => x[2] > 0);
  const last = [...(arts?.articles || [])].filter((x: any) => x.published && !x.scheduled).map((x: any) => x.published).sort().pop();
  const kv = (t: string, v: string, sub = '') => `<div>${t}<b>${v}</b>${sub ? `<span class="xs muted">${sub}</span>` : ''}</div>`;
  view.innerHTML = `${a.test_mode ? '<div class="cm-test">מצב בדיקה פעיל: אין חיובים אמיתיים, ומיילים יוצאים רק לכתובות הבדיקה.</div>' : ''}
    <h2>מחכה לטיפול</h2>
    ${waiting.length ? `<div class="ad-todo">${waiting.map(([k, t, c, s]) => `<button type="button" class="ad-card" data-go="${k}"><span class="ad-n">${c}</span><span class="ad-t">${t}</span><span class="xs muted">${s}</span><span class="ad-go">לטיפול</span></button>`).join('')}</div>` : '<p class="ad-empty">אין כרגע שום דבר שמחכה לך. הכול מטופל.</p>'}
    <h2 class="mt2">כסף</h2><div class="cm-kv">${kv('היום', money(b.revenue_today.total), `${b.revenue_today.n} תשלומים`)}${kv('7 ימים', money(b.revenue_7.total), `${b.revenue_7.n} תשלומים`)}${kv('30 יום', money(b.revenue_30.total), `לפני מע"מ ${ils(b.revenue_30.net)}`)}${kv('הוצאות החודש', money(b.expenses_month))}${kv('מאז ההתחלה', money(a.revenue))}</div>
    <h2 class="mt2">המצב באתר</h2><div class="cm-kv">${kv('חבילות פעילות', esc(b.subs_active))}${kv('חידושים ב 30 יום', esc(a.renewals_30))}${kv('הזמנות שעוד לא שולמו', esc(a.orders_pending))}${kv('מאמרים באתר', esc((arts?.articles || []).length))}${kv('המאמר האחרון', last ? esc(heDate(last)) : 'אין')}${kv('נושאים בתור הכתיבה', esc(b.queue))}${kv('קודי הנחה פעילים', esc(b.discounts_active))}</div>
    <details class="mt2"><summary class="small">פעולות מערכת (בדרך כלל רצות לבד)</summary><p class="small muted">המשימה היומית מעדכנת חבילות שהסתיימו ושולחת תזכורות. בדיקת האתרים בודקת אילו קישורים לאתרי משרדים לא עובדים.</p><p>${btn('data-run="run_daily"', 'הרצת המשימה היומית עכשיו')} ${btn('data-run="site_check"', 'בדיקת אתרי משרדים')}</p></details>`;
  handler = (t) => { const g = (t.closest('[data-go]') as HTMLElement | null)?.dataset.go; if (!g) return; if (g === 'firms:broken') { current = 'firms'; nav('firms'); return firmsTab({ broken: true }); } return load(g); };
}

// ---------- firms: search, and one card with everything about a firm ----------
let FIRMS: any[] = [];
async function firmsTab(o: { q?: string; broken?: boolean } = {}) {
  const r = await call(A('firms', o.q ? { q: o.q } : o.broken ? { broken: true } : {}));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  FIRMS = r.rows || [];
  view.innerHTML = `<div class="ad-search"><div class="field"><label for="f-q">חיפוש משרד לפי שם</label><input id="f-q" type="search" value="${esc(o.q || '')}" placeholder="למשל: כהן, או חלק משם המשרד" /></div>
      <div class="flex" style="gap:var(--sp-8);flex-wrap:wrap">${btn('data-fq', 'חיפוש')} ${btn(`data-fb aria-pressed="${!!o.broken}"`, 'רק משרדים שהאתר שלהם לא עונה')} ${o.q || o.broken ? btn('data-fa', 'כל המשרדים') : ''}</div></div>
    <p class="xs muted">${o.q ? `תוצאות עבור "${esc(o.q)}"` : o.broken ? 'משרדים שהקישור לאתר שלהם לא עובד' : 'מוצגים 200 המשרדים שעודכנו לאחרונה. כדי למצוא משרד מסוים, כותבים את שמו.'}</p>
    ${FIRMS.length ? tbl(['משרד', 'עיר', 'חבילה', 'עד', 'מצב', 'יש בעלים', 'חוות דעת', 'האתר עונה', ''], FIRMS.map((f, i) => [firmLink(FBS.get(f.slug), f.name) + (f.is_test ? ' <span class="xs muted">(בדיקה)</span>' : ''), cityN(f.city_slug), planN(f.plan), date(f.plan_until), st(f.status), yes(f.claimed), f.review_count ? `${esc(f.review_avg)} (${esc(f.review_count)})` : '', f.site_ok === false ? 'לא' : f.site_ok ? 'כן' : '', `<button type="button" class="btn btn-pine btn-sm" data-open="${i}">פתיחה</button>`]), 'mt2') : '<p class="ad-empty">לא נמצאו משרדים.</p>'}`;
  const go = () => firmsTab({ q: val('f-q') });
  $('#f-q').addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter') go(); });
  handler = async (t) => {
    if (t.matches('[data-fq]')) return go();
    if (t.matches('[data-fb]')) return firmsTab({ broken: !o.broken });
    if (t.matches('[data-fa]')) return firmsTab();
    if (t.dataset.open !== undefined) return firmCard(FIRMS[Number(t.dataset.open)]);
  };
}
async function firmCard(f: any) {
  view.innerHTML = '<p class="muted">טוען את כל הפרטים של המשרד...</p>'; root.scrollIntoView({ behavior: 'smooth' });
  const [s, c, rm, u, rv] = await Promise.all([call(A('subs', { state: 'all' })), call(A('claims')), call(A('removals')), call(A('users')), call(A('reviews'))]);
  const subsL = (s.rows || []).filter((p: any) => p.firm_slug === f.slug);
  const cl = (c.rows || []).filter((x: any) => x.firm_slug === f.slug);
  const rem = (rm.rows || []).filter((x: any) => x.firm_slug === f.slug);
  const us = (u.firm_users || []).filter((x: any) => x.firm_id === f.id);
  const rev = (rv.rows || []).filter((x: any) => x.firm_id === f.id);
  const pub = FBS.get(f.slug);
  view.innerHTML = `<p>${btn('data-back', 'חזרה לרשימת המשרדים')}</p>
    <div class="cm-panel mt2"><h2>${esc(f.name)}</h2>
      <div class="cm-kv">${[['עיר', cityN(f.city_slug)], ['טלפון', `<span dir="ltr">${esc(f.phone || '')}</span>`], ['חבילה', planN(f.plan) + (f.plan_until ? ` עד ${date(f.plan_until)}` : '')], ['מצב באתר', st(f.status) + (f.hidden_reason ? ` (${esc(f.hidden_reason)})` : '')], ['יש בעלים מאושרים', f.claimed ? 'כן' : 'לא'], ['חוות דעת', f.review_count ? `${esc(f.review_avg)} מתוך 5 (${esc(f.review_count)})` : 'אין']].map(([k, v]) => `<div>${k}<b class="ad-small">${v || '-'}</b></div>`).join('')}</div>
      <p class="mt2 flex" style="gap:var(--sp-8);flex-wrap:wrap">${pub ? `<a class="btn btn-line btn-sm" href="${esc(pub[4])}" target="_blank" rel="noopener">לעמוד המשרד באתר</a>` : ''}${f.website ? `<a class="btn btn-line btn-sm" href="${esc(f.website)}" target="_blank" rel="noopener">לאתר של המשרד</a>` : ''}
      ${f.status === 'published' ? btn('data-fhide', 'הסתרת המשרד מהאתר') : btn('data-fshow', 'הצגת המשרד באתר')} <button type="button" class="btn btn-pine btn-sm" data-fgrant>מתן חבילה ללא תשלום</button> ${btn('data-fuser', 'הוספת משתמש למשרד')}</p></div>
    <h3 class="mt2">חבילות (${subsL.length})</h3>${subsL.length ? tbl(['חבילה', 'איפה מופיע', 'התחלה', 'סיום', 'מצב', 'איך ניתן'], subsL.map((p: any) => [esc(p.plan_name), placeN(p), date(p.starts_at), date(p.ends_at), st(p.status), p.manual ? 'ללא תשלום' : p.paid_ils !== null ? 'בתשלום ' + money(p.paid_ils) : ''])) : '<p class="small">אין חבילות. המשרד מופיע ברישום הבסיסי.</p>'}
    <h3 class="mt2">משתמשים שנכנסים בשם המשרד (${us.length})</h3>${us.length ? tbl(['מייל', 'תפקיד', 'כניסה אחרונה'], us.map((x: any) => [esc(x.email), x.role === 'editor' ? 'עורך' : 'בעלים', x.last_sign_in_at ? date(x.last_sign_in_at) : 'עוד לא נכנס'])) + `<p class="mt2">${btn('data-fowner', 'ביטול בעלות או העברה לבעלים האמיתי')}</p>` : '<p class="small">אין עדיין משתמשים.</p>'}
    <h3 class="mt2">בקשות בעלות (${cl.length})</h3>${cl.length ? tbl(['תאריך', 'מבקש', 'מייל', 'מצב'], cl.map((x: any) => [date(x.created_at), esc(x.name), esc(x.email), st(x.status)])) : '<p class="small">אין.</p>'}
    <h3 class="mt2">בקשות תיקון והסרה (${rem.length})</h3>${rem.length ? tbl(['תאריך', 'סוג', 'פרטים', 'מצב'], rem.map((x: any) => [date(x.created_at), x.kind === 'remove' ? 'הסרה' : 'תיקון', esc(x.details || ''), st(x.status)])) : '<p class="small">אין.</p>'}
    <h3 class="mt2">חוות דעת אחרונות (${rev.length})</h3>${rev.length ? tbl(['תאריך', 'ציון', 'כותרת', 'מצב'], rev.map((x: any) => [date(x.created_at), esc(x.rating), esc(x.title || ''), st(x.status)])) : '<p class="small">אין חוות דעת שממתינות או חדשות.</p>'}`;
  handler = async (t) => {
    if (t.matches('[data-back]')) return firmsTab();
    if (t.matches('[data-fhide]')) { const r = await ask({ title: `להסתיר את ${f.name} מהאתר?`, text: 'המשרד לא יופיע באתר אחרי העדכון הקרוב. אפשר להחזיר אותו בכל רגע.', fields: [{ id: 'reason', label: 'סיבה (לא חובה)', optional: true }], ok: 'הסתרה' }); if (!r) return; const q = await call(A('firm_hide', { id: f.id, reason: r.reason })); ok(q, 'המשרד הוסתר.'); if (q.status === 200) { f.status = 'hidden'; firmCard(f); } return; }
    if (t.matches('[data-fshow]')) { if (!(await askYes(`להציג את ${f.name} באתר?`))) return; const q = await call(A('firm_publish', { id: f.id })); ok(q, 'המשרד מוצג.'); if (q.status === 200) { f.status = 'published'; f.hidden_reason = null; firmCard(f); } return; }
    if (t.matches('[data-fgrant]')) { if (await grantDialog(f.slug)) firmCard(f); return; }
    if (t.matches('[data-fuser]')) { if (await userDialog(f.slug)) firmCard(f); return; }
    if (t.matches('[data-fowner]')) { if (await ownerFix({ id: f.id, slug: f.slug, name: f.name }, us.map((x: any) => ({ user_id: x.user_id, email: x.email })))) firmCard(f); return; }
  };
}
// give a package without charge: the same as after a payment, with a 0 ₪ order marked as given by hand
async function grantDialog(slug = ''): Promise<boolean> {
  const r = await ask({ title: 'מתן חבילה ללא תשלום', text: 'למשל לשותף או כפיצוי. החבילה פועלת בדיוק כמו אחרי תשלום, לשנה. לא נשלח מייל ללקוח.', ok: 'מתן החבילה', fields: [
    { id: 'firm', label: 'המשרד', type: 'firm', value: slug },
    { id: 'plan', label: 'החבילה', type: 'select', value: 'national', opts: { local: 'מקומית (תחום אחד בעיר אחת)', regional: 'אזורית (עד 3 תחומים בעיר)', national: 'ארצית (תחום אחד בכל הארץ וגם בעמוד הבית)', 'card-upgrade': 'שדרוג כרטיס', 'court-page': 'עמוד בית משפט', 'tool-sponsor': 'חסות על כלי', 'forum-moderator': 'מנהל פורום' } },
    { id: 'area', label: 'תחום (לחבילות מקומית, אזורית וארצית)', type: 'select', opts: { '': 'בלי', ...NM.areas }, optional: true },
    { id: 'city', label: 'עיר (רק למקומית ואזורית)', type: 'select', opts: { '': 'בלי', ...NM.cities }, optional: true },
    { id: 'target', label: 'עמוד (לבית משפט, כלי או פורום)', help: 'כתובת העמוד כפי שהיא מופיעה אחרי הסלש, למשל השם של בית המשפט בכתובת.', optional: true },
    { id: 'note', label: 'הערה לעצמך', optional: true }] });
  if (!r) return false;
  const listing = ['local', 'regional', 'national'].includes(r.plan);
  if (listing && !r.area) { say(top, 'נא לבחור תחום לחבילה.', 'bad'); return false; }
  if (r.plan !== 'national' && listing && !r.city) { say(top, 'נא לבחור עיר לחבילה מקומית או אזורית.', 'bad'); return false; }
  const body: any = { firm_slug: r.firm, plan: r.plan, note: r.note };
  if (listing) body.slots = [{ area: r.area, city: r.plan === 'national' ? null : r.city }]; else if (r.plan !== 'card-upgrade') body.target = r.target;
  const q = await call(A('sub_grant', body)); ok(q, q.ends_at ? `החבילה ניתנה, בתוקף עד ${heDate(q.ends_at)}. היא תופיע באתר בעדכון הקרוב (עד 6 שעות).` : 'החבילה ניתנה.');
  return q.status === 200;
}
async function userDialog(slug = ''): Promise<boolean> {
  const r = await ask({ title: 'הוספת משתמש למשרד', text: 'המשתמש יקבל מייל עם קוד וקישור כניסה לאזור המשרדים.', ok: 'הוספה ושליחת מייל', fields: [
    { id: 'email', label: 'מייל' }, { id: 'firm', label: 'המשרד', type: 'firm', value: slug }, { id: 'role', label: 'תפקיד', type: 'select', value: 'owner', opts: { owner: 'בעלים', editor: 'עורך' } }] });
  if (!r) return false;
  const q = await call(A('user_add', { email: r.email, firm_slug: r.firm, role: r.role })); ok(q, q.mail === 'sent' ? 'המשתמש נוסף, והמייל נשלח.' : 'המשתמש נוסף. המייל נשמר בלי שליחה (מצב בדיקה).');
  return q.status === 200;
}

// ---------- settings: plain fields with Hebrew names instead of raw code ----------
const SET: Record<string, [string, Record<string, string>]> = {
  test_mode: ['מצב בדיקה', { '': 'מצב בדיקה פעיל (בלי חיובים אמיתיים, מיילים רק לכתובות הבדיקה)' }],
  show_google_ratings: ['דירוג מגוגל', { '': 'להציג באתר את הדירוג של המשרדים בגוגל' }],
  notify: ['התראות', { telegram: 'לשלוח התראות גם בטלגרם' }],
  sales: ['מכירות', { whatsapp: 'מספר וואטסאפ לשאלות לפני קנייה (ריק = לא מוצג)' }],
  limits: ['כמה מקומות בתשלום יש באתר', { home_slots: 'משרדים ממומנים בעמוד הבית', listing_per_page: 'משרדים ממומנים בכל עמוד תחום', court_firms: 'משרדים בכל עמוד בית משפט', court_providers: 'נותני שירות בכל עמוד בית משפט', tool_sponsors: 'נותני חסות לכל כלי' }],
  mail: ['מיילים', { from: 'השולח', admin_to: 'לאן נשלחות התראות למנהל (מופרד בפסיקים)', test_to: 'מי מקבל מיילים במצב בדיקה (מופרד בפסיקים)' }],
  pay: ['תשלומים', { provider: 'מערכת התשלום', vat_rate: 'שיעור מע"מ (0.18 = 18%)', max_installments: 'מספר תשלומים מקסימלי' }],
  inbox: ['תיבת המייל של האתר', { address: 'הכתובת' }],
  brand: ['האתר', { name: 'שם האתר' }],
};
async function settingsTab() {
  const r = await call(A('settings_get'));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  const all: any[] = r.rows || [];
  const inp = (key: string, sub: string, label: string, v: any) => {
    const id = `set-${key}-${sub || 'v'}`;
    if (typeof v === 'boolean') return `<div class="field"><label for="${id}">${esc(label)}</label><select id="${id}" data-k="${esc(key)}" data-s="${esc(sub)}" data-type="b"><option value="1" ${v ? 'selected' : ''}>כן</option><option value="0" ${v ? '' : 'selected'}>לא</option></select></div>`;
    const t = typeof v === 'number' ? 'n' : Array.isArray(v) ? 'a' : 's';
    return `<div class="field"><label for="${id}">${esc(label)}</label><input id="${id}" data-k="${esc(key)}" data-s="${esc(sub)}" data-type="${t}" value="${esc(Array.isArray(v) ? v.join(', ') : v ?? '')}" ${t !== 's' || /@|whatsapp/.test(sub) ? 'dir="ltr"' : ''} /></div>`;
  };
  const known = all.filter((s) => SET[s.key]); const other = all.filter((s) => !SET[s.key]);
  view.innerHTML = known.map((s) => { const [title, fields] = SET[s.key];
    const body = '' in fields ? inp(s.key, '', fields[''], s.value) : Object.entries(fields).filter(([k]) => s.value && k in s.value).map(([k, l]) => inp(s.key, k, l, s.value[k])).join('');
    return `<div class="cm-panel mt2"><h3>${esc(title)}</h3>${body}${btn(`data-save-set="${esc(s.key)}"`, 'שמירה')}</div>`; }).join('')
    + (other.length ? `<details class="mt2"><summary class="small">הגדרות טכניות</summary>${other.map((s) => `<div class="field"><label>${esc(s.key)}</label><textarea rows="3" dir="ltr" data-raw="${esc(s.key)}">${esc(JSON.stringify(s.value, null, 1))}</textarea>${btn(`data-save-raw="${esc(s.key)}"`, 'שמירה')}</div>`).join('')}</details>` : '');
  handler = async (t) => {
    const raw = t.dataset.saveRaw; const k = t.dataset.saveSet;
    if (raw) { let value; try { value = JSON.parse(($(`[data-raw="${raw}"]`, view) as HTMLTextAreaElement).value); } catch { return say(top, 'הנוסח לא תקין: צריך לשמור על המבנה של הסוגריים והמרכאות.', 'bad'); } ok(await call(A('settings_set', { key: raw, value })), 'נשמר.'); return; }
    if (!k) return;
    const cur = all.find((s) => s.key === k); let value: any = cur.value && typeof cur.value === 'object' && !Array.isArray(cur.value) ? { ...cur.value } : cur.value;
    for (const el of view.querySelectorAll<HTMLInputElement>(`[data-k="${k}"]`)) {
      const ty = el.dataset.type; const v = el.value.trim();
      const x = ty === 'b' ? v === '1' : ty === 'n' ? Number(v) : ty === 'a' ? v.split(',').map((y) => y.trim()).filter(Boolean) : v;
      if (ty === 'n' && !Number.isFinite(x as number)) return say(top, 'אחד המספרים לא תקין.', 'bad');
      if (el.dataset.s) value[el.dataset.s] = x; else value = x;
    }
    if (k === 'test_mode' && cur.value === false && value === true && !(await askYes('להפעיל מצב בדיקה? כל עוד הוא פעיל לא יהיו חיובים אמיתיים, ומיילים יישלחו רק לכתובות הבדיקה.'))) return;
    if (k === 'test_mode' && cur.value === true && value === false && !(await askYes('לכבות את מצב הבדיקה? מעכשיו יהיו חיובים אמיתיים ומיילים אמיתיים.', 'כן, לכבות'))) return;
    const q = await call(A('settings_set', { key: k, value })); ok(q, 'נשמר.'); if (q.status === 200) cur.value = value;
  };
}

// ---------- subscriptions ----------
async function subs(state = 'active') {
  const r = await call(A('subs', { state }));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  const list: any[] = r.rows;
  view.innerHTML = `<div class="flex" style="flex-wrap:wrap;gap:var(--sp-8)">${[['active', 'פעילים'], ['ended', 'שהסתיימו או בוטלו'], ['all', 'הכול']].map(([k, t]) => btn(`data-state="${k}" aria-pressed="${k === state}"`, t)).join('')}</div>
    ${list.length ? tbl(['משרד', 'מוצר', 'סוג', 'מיקום', 'התחלה', 'סיום', 'חידוש אוטומטי', 'מצב', 'איך ניתן', 'פעולות'], list.map((p, i) => [
      esc(p.firm_name) + (p.is_test ? ' <span class="xs muted">(בדיקה)</span>' : ''), esc(p.plan_name), esc(KIND[p.kind] || p.kind), placeN(p),
      date(p.starts_at), date(p.ends_at), p.auto_renew && !p.auto_renew_cancelled_at ? 'כן' : '', st(p.status), p.manual ? 'הענקה ידנית' : p.paid_ils !== null ? 'בתשלום ' + money(p.paid_ils) : '',
      `${p.status !== 'cancelled' ? btn(`data-ext="${i}"`, 'הארכה') : ''} ${p.status === 'active' ? btn(`data-can="${i}"`, 'ביטול') : ''} ${p.firm_slug ? btn(`data-acc="${i}"`, 'שליחת קישור כניסה') : ''}`]), 'mt2') : '<p class="mt2">אין מנויים ברשימה הזו.</p>'}
    <p class="mt2"><button type="button" class="btn btn-pine btn-sm" data-grant>מתן חבילה ללא תשלום</button></p>`;
  handler = async (t) => {
    if (t.dataset.state) return subs(t.dataset.state);
    const p = list[Number(t.dataset.ext ?? t.dataset.can ?? t.dataset.acc)];
    if (t.dataset.ext !== undefined) { const v = await ask({ title: `הארכת ${p.plan_name} של ${p.firm_name}`, ok: 'הארכה', fields: [{ id: 'd', label: 'בכמה ימים להאריך?', type: 'number', value: '30' }] }); if (!v) return; const d = Number(v.d); if (!(d > 0)) return say(top, 'מספר ימים לא תקין.', 'bad'); const q = await call(A('sub_extend', { id: p.id, days: d })); ok(q, q.ends_at ? `הוארך עד ${heDate(q.ends_at)}.` : 'בוצע.'); if (q.status === 200) subs(state); return; }
    if (t.dataset.can !== undefined) { if (!(await askYes(`לבטל את ${p.plan_name} של ${p.firm_name}? המיקום יורד מהאתר בעדכון הקרוב.`, 'ביטול החבילה'))) return; const q = await call(A('sub_cancel', { id: p.id })); ok(q, 'בוטל.'); if (q.status === 200) subs(state); return; }
    if (t.dataset.acc !== undefined) { const q = await call(A('sub_access', { id: p.id })); ok(q, 'נשלח: ' + (q.sent || []).join(', ')); return; }
    if (t.matches('[data-grant]')) { if (await grantDialog()) subs(state); }
  };
}

// ---------- users ----------
async function users() {
  const r = await call(A('users'));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  const fu: any[] = r.firm_users || [];
  view.innerHTML = `<h2>משתמשי המשרדים</h2>${fu.length ? tbl(['מייל', 'משרד', 'תפקיד', 'בעלות מאושרת', 'כניסה אחרונה', 'נוסף', 'פעולות'], fu.map((x: any, i: number) => [esc(x.email), esc(x.firm_name || '') + (x.is_test ? ' <span class="xs muted">(בדיקה)</span>' : ''), x.role === 'editor' ? 'עורך' : 'בעלים', yes(x.claimed), x.last_sign_in_at ? date(x.last_sign_in_at) : 'עוד לא נכנס', date(x.added_at), btn(`data-rm="${i}"`, 'הסרת גישה')])) : '<p>אין עדיין משתמשים.</p>'}
    <p class="mt2"><button type="button" class="btn btn-pine btn-sm" data-add>הוספת משתמש למשרד</button></p>
    <h2 class="mt2">מנהלי האתר</h2>${tbl(['מייל', 'אימות בשני שלבים', 'כניסה אחרונה', 'נוסף'], (r.admins || []).map((x: any) => [esc(x.email) + (x.banned ? ' <span class="xs muted">(חסום)</span>' : ''), x.mfa ? 'פעיל' : 'עוד לא הוגדר', x.last_sign_in_at ? date(x.last_sign_in_at) : '', date(x.added_at)]))}
    <p class="xs muted">מטעמי אבטחה, הוספה והסרה של מנהלים נעשות רק במסד הנתונים (ההוראות בקובץ ההנחיות למנהל), לא מהמסך הזה.</p>`;
  handler = async (t) => {
    if (t.dataset.rm !== undefined) { const x = fu[Number(t.dataset.rm)]; if (!(await askYes(`להסיר את הגישה של ${x.email} למשרד ${x.firm_name}?`, 'הסרת הגישה'))) return; const q = await call(A('user_remove', { firm_id: x.firm_id, user_id: x.user_id })); ok(q, 'הגישה הוסרה.'); if (q.status === 200) users(); return; }
    if (t.matches('[data-add]')) { if (await userDialog()) users(); }
  };
}

// ---------- discount codes ----------
// ---------- sales (12.12.2026): one screen from fol-admin-edit 'sales' ----------
async function salesTab() {
  const r = await E('sales');
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  const d = r; const n = (k: string) => Number(d.by?.[k] || 0);
  const kv = (t: string, v: string, sub = '') => `<div>${t}<b>${v}</b>${sub ? `<span class="xs muted">${sub}</span>` : ''}</div>`;
  const total = Object.values(d.by || {}).reduce((a: number, b: any) => a + Number(b), 0);
  const launch = (d.discounts || []).find((x: any) => x.code === 'LAUNCH30');
  const PK: Record<string, string> = { listing: 'מקומות מקודמים', card: 'שדרוגי כרטיס', court: 'דפי בתי משפט', tool: 'חסויות על כלים', provider: 'נותני שירות', article: 'כתבות ממומנות', forum: 'מנהלי פורום', rank: 'ערכות נבחרים' };
  view.innerHTML = `<h2>90 הימים האחרונים</h2><div class="cm-kv">${kv('הזמנות שנפתחו', String(total))}${kv('שולמו', String(n('paid')))}${kv('ממתינות לתשלום', String(n('pending') + n('new')))}${kv('בוטלו או נכשלו', String(n('cancelled') + n('failed')))}${kv('לבדיקה', String(n('review')))}</div>
    <h2 class="mt2">כסף שנכנס</h2><div class="cm-kv">${kv('החודש', money(d.paidMonth))}${kv('90 ימים', money(d.paid90))}</div>
    <h2 class="mt2">קוד ההשקה</h2><div class="cm-kv">${launch ? kv('LAUNCH30', `${esc(launch.uses)} מתוך ${esc(launch.max_uses ?? 'ללא הגבלה')}`, launch.active ? 'פעיל' : 'לא פעיל') : kv('LAUNCH30', 'לא נמצא')}</div>
    <h2 class="mt2">בקשות בעלות</h2><div class="cm-kv">${kv('ממתינות לאישור', String(Number(d.claims?.verified || 0) + Number(d.claims?.pending || 0)))}${kv('אושרו', String(Number(d.claims?.approved || 0)))}</div>
    <h2 class="mt2">מקומות פעילים באתר</h2><div class="cm-kv">${Object.keys(PK).map((k) => kv(PK[k], String(d.places?.[k] || 0))).join('')}</div>
    <h2 class="mt2">ההזמנות האחרונות</h2>${(d.recent || []).length ? tbl(['תאריך', 'חבילה', 'משרד', 'סכום', 'קוד', 'מצב'], d.recent.map((o: any) => [date(o.created_at), planN(o.plan_id), esc(o.firm_name || ''), money(o.total_ils), esc(o.discount_code || ''), esc(STATUS[o.status] || o.status)])) : '<p>אין עדיין הזמנות.</p>'}`;
}

async function discounts() {
  const r = await call(A('discounts'));
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  const list: any[] = r.rows || [];
  view.innerHTML = `${list.length ? tbl(['קוד', 'הנחה', 'מוצרים', 'מתאריך', 'עד תאריך', 'שימושים', 'מקסימום', 'פעיל', 'הערה', ''], list.map((d: any, i: number) => [`<b dir="ltr">${esc(d.code)}</b>${d.is_test ? ' <span class="xs muted">(בדיקה)</span>' : ''}`,
      d.kind === 'percent' ? `${esc(d.value)}%` : `${money(d.value)} לפני מע"מ`, esc((d.plan_ids || []).map((z: string) => PLAN[z] || z).join(', ') || 'כל המוצרים'), date(d.valid_from), date(d.valid_until), `${esc(d.uses)}${d.test_uses ? ` (ועוד ${esc(d.test_uses)} בבדיקה)` : ''}`, esc(d.max_uses ?? 'ללא'), yes(d.active), esc(d.note || ''),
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
    <h2 class="mt2">כל התשלומים</h2>${r.orders.length ? tbl(['תאריך', 'מוצר', 'משרד', 'לפני מע"מ', 'סך הכול', 'הנחה', 'הוחזר', 'מסמך', 'בדיקה'], r.orders.map((o: any) => [date(o.paid_at), planN(o.plan_id), esc(o.firm_name || ''), money(o.net_ils), money(o.total_ils), o.discount_code ? `${esc(o.discount_code)}: ${money(o.discount_ils)}` : '', Number(o.refund_ils) ? money(o.refund_ils) : '', esc(o.provider_doc || ''), yes(o.is_test)])) : '<p>אין עדיין תשלומים.</p>'}
    <p class="xs muted">ההכנסות לא כוללות רכישות בדיקה, ומחושבות אחרי החזרים. החשבוניות עצמן נמצאות במערכת החשבוניות (מורנינג).</p>`;
  handler = async (t) => {
    if (t.dataset.csv) return csv(t.dataset.csv);
    if (t.matches('[data-vat]')) { const a = Number(val('e-amount')); if (a > 0) ($('#e-vat') as HTMLInputElement).value = String(r2(a - a / 1.18)); return; }
    if (t.dataset.eedit !== undefined) { const x = FIN.expenses[Number(t.dataset.eedit)]; ($('#e-id') as HTMLInputElement).value = x.id; ($('#e-date') as HTMLInputElement).value = x.date; ($('#e-cat') as HTMLSelectElement).value = x.category; ($('#e-vendor') as HTMLInputElement).value = x.vendor || ''; ($('#e-note') as HTMLInputElement).value = x.note || ''; ($('#e-amount') as HTMLInputElement).value = x.amount_ils; ($('#e-vat') as HTMLInputElement).value = x.vat_ils; $('#e-date').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    if (t.dataset.edel !== undefined) { const x = FIN.expenses[Number(t.dataset.edel)]; if (!(await askYes(`למחוק את ההוצאה של ${ils(x.amount_ils)} מ ${heDate(x.date)}?`, 'מחיקה'))) return; const q = await call(A('expense_delete', { id: x.id })); ok(q, 'נמחק.'); if (q.status === 200) finance(); return; }
    if (t.matches('[data-esave]')) { const q = await call(A('expense_save', { id: val('e-id') || undefined, date: val('e-date'), category: val('e-cat'), vendor: val('e-vendor'), note: val('e-note'), amount_ils: Number(val('e-amount')), vat_ils: Number(val('e-vat') || 0), test: ($('#e-test') as HTMLInputElement).checked })); ok(q, 'נשמר.'); if (q.status === 200) finance(); }
  };
}
function csv(kind: string) {
  const cell = (v: unknown) => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const lines = kind === 'income'
    ? [['תאריך תשלום', 'מוצר', 'משרד', 'לפני מע"מ', 'מע"מ', 'סך הכול', 'קוד הנחה', 'הנחה לפני מע"מ', 'הוחזר', 'מצב', 'תשלומים', 'מסמך במורנינג', 'בדיקה'],
      ...FIN.orders.map((o: any) => [String(o.paid_at).slice(0, 10), PLAN[o.plan_id] || o.plan_id, o.firm_name, o.net_ils, o.vat_ils, o.total_ils, o.discount_code || '', o.discount_ils || 0, o.refund_ils || 0, STATUS[o.status] || o.status, o.installments || 1, o.provider_doc || '', o.is_test ? 'כן' : ''])]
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
    ${queue.length ? tbl(['נוסף', 'נושא', 'מילת מפתח', 'תחום', 'עדיפות', 'מקור', 'מצב', 'מאמר', ''], queue.map((x: any, i: number) => [date(x.created_at), esc(x.title), esc(x.keyword || ''), areaN(x.area_slug), esc(x.prio), x.source === 'update' ? 'בקשת עדכון' : x.source === 'admin' ? 'מנהל' : esc(x.source), st(x.status), esc(x.article_slug || ''),
      `${x.status === 'queued' ? `${btn(`data-prio="${i}"`, 'עדיפות')} ${btn(`data-skip="${i}"`, 'דילוג')}` : ''}${x.status === 'skipped' ? btn(`data-restore="${i}"`, 'החזרה לתור') : ''}`])) : '<p>התור ריק.</p>'}
    <h3 class="mt2">נושא חדש לתור</h3>
    <div class="row2"><div class="field"><label for="q-title">נושא או כותרת עבודה</label><input id="q-title" maxlength="140" /></div><div class="field"><label for="q-key">מילת מפתח (לא חובה)</label><input id="q-key" maxlength="120" /></div></div>
    <div class="row2"><div class="field"><label for="q-area">תחום (לא חובה)</label><select id="q-area">${optsOf(NM.areas, '', 'בלי תחום')}</select></div><div class="field"><label for="q-prio">עדיפות</label><select id="q-prio">${[1, 2, 3, 4, 5].map((n) => `<option ${n === 3 ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
    <div class="field"><label for="q-angle">זווית או דגשים (לא חובה)</label><textarea id="q-angle" maxlength="500" rows="2"></textarea></div>
    <button type="button" class="btn btn-pine btn-sm" data-qadd>הוספה לתור</button>
    <h2 class="mt2">מאמרים באתר (${list.length})</h2>${list.length ? tbl(['כותרת', 'פורסם', 'עודכן', 'כותב', 'תחום', 'מילים', 'קישורים נכנסים', ''], list.map((a: any, i: number) => [`<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.title)}</a>${a.scheduled ? ' <span class="xs muted">(מתוזמן)</span>' : ''}${a.draft ? ' <span class="xs muted">(טיוטה)</span>' : ''}`, date(a.published), date(a.updated), esc(a.author), esc((a.areas || []).map((z: string) => NM.areas[z] || z).join(', ')), esc(a.words), esc(a.inbound), btn(`data-upd="a${i}"`, 'בקשת עדכון')])) : '<p>אין נתונים (הקובץ נבנה עם האתר).</p>'}
    <h2 class="mt2">מדריכים לפי תחום (${guides.length})</h2>${guides.length ? tbl(['מדריך', 'עודכן', 'כותב או בודק', 'מילים', 'קישורים נכנסים', ''], guides.map((g: any, i: number) => [`<a href="${esc(g.url)}" target="_blank" rel="noopener">${esc(g.title)}</a>`, date(g.updated), esc(g.author), esc(g.words), esc(g.inbound), btn(`data-upd="g${i}"`, 'בקשת עדכון')])) : ''}
    <p class="xs muted">הנתונים נכונים לבנייה האחרונה של האתר${arts?.built ? ` (${esc(heDate(arts.built))})` : ''}. קישורים נכנסים = כמה מאמרים ומדריכים אחרים מקשרים לעמוד.</p>`;
  handler = async (t) => {
    const x = queue[Number(t.dataset.prio ?? t.dataset.skip ?? t.dataset.restore)];
    if (t.dataset.prio !== undefined) { const v = await ask({ title: `עדיפות: ${x.title}`, ok: 'שמירה', fields: [{ id: 'p', label: 'עדיפות (1 = נכתב קודם, 5 = אחרון)', type: 'select', value: String(x.prio), opts: { '1': '1', '2': '2', '3': '3', '4': '4', '5': '5' } }] }); if (!v) return; const p = Number(v.p); const r = await call(A('queue_prio', { id: x.id, prio: p })); ok(r); if (r.status === 200) articlesTab(); return; }
    if (t.dataset.skip !== undefined || t.dataset.restore !== undefined) { const r = await call(A(t.dataset.skip !== undefined ? 'queue_skip' : 'queue_restore', { id: x.id })); ok(r); if (r.status === 200) articlesTab(); return; }
    if (t.matches('[data-qadd]')) { const r = await call(A('queue_add', { title: val('q-title'), keyword: val('q-key'), area_slug: val('q-area'), prio: Number(val('q-prio')), angle: val('q-angle') })); ok(r, 'נוסף לתור.'); if (r.status === 200) articlesTab(); return; }
    if (t.dataset.upd) {
      const g = t.dataset.upd[0] === 'g'; const it = g ? guides[Number(t.dataset.upd.slice(1))] : list[Number(t.dataset.upd.slice(1))];
      const v = await ask({ title: `בקשת עדכון: ${it.title}`, ok: 'הוספה לתור', fields: [{ id: 'n', label: 'מה לעדכן?', type: 'textarea', optional: true, help: 'ריק = רענון כללי: מידע, מקורות, תאריכים וקישורים' }] }); if (!v) return; const note = v.n;
      const r = await call(A('queue_update', { slug: it.slug, title: it.title, note, area_slug: g ? it.slug : (it.areas || [])[0] || '', prio: 2 })); ok(r, 'בקשת העדכון נוספה לתור.'); if (r.status === 200) articlesTab();
    }
  };
}

async function rankList(op: string, year: number) {
  const r = await call(api3('admin_portal', { op: op === 'rank_view' ? 'rank_entries' : 'rank_applications', year }, true));
  if (r.status !== 200) return say(top, errText(r), 'bad');
  const rows2 = r.rows || [];
  view.innerHTML = `<p>${btn('data-back', 'חזרה')}</p>` + (rows2.length ? `<div class="cm-table"><table><thead><tr>${op === 'rank_view' ? '<th>משרד</th><th>תחום</th><th>אזור</th><th>ציון</th><th>דרגה</th><th>נבחר</th><th>חריגים</th><th>פירוק</th><th></th>' : '<th>משרד</th><th>תחום</th><th>תיאור</th><th>תיקים</th><th>מצב</th><th></th>'}</tr></thead><tbody>${rows2.map((e: any) => op === 'rank_view'
    ? `<tr><td>${firmI(e.firm_id)}</td><td>${areaN(e.area_slug)}</td><td>${esc(e.region || '')}</td><td>${esc(e.score)}</td><td>${esc(e.tier || '')}</td><td>${e.selected ? 'כן' : ''}</td><td>${esc((e.flags || []).join(', '))}</td><td class="xs">${esc(JSON.stringify(e.parts))}</td><td>${e.selected ? btn(`data-excl="${esc(e.firm_id)}|${esc(e.area_slug)}"`, 'הוצאה מהרשימה') : esc(e.excluded_reason || '')}</td></tr>`
    : `<tr><td>${firmI(e.firm_id)}</td><td>${areaN(e.area_slug)}</td><td>${esc(e.summary)}</td><td>${esc((e.cases || []).map((c: any) => c.title).join(', '))}</td><td>${st(e.status)}</td><td>${btn(`data-app="${esc(e.id)}|1"`, 'אישור')} ${btn(`data-app="${esc(e.id)}|0"`, 'דחייה')}</td></tr>`).join('')}</tbody></table></div>` : '<p>אין רשומות.</p>');
  handler = async (t) => {
    if (t.matches('[data-back]')) return load('rank');
    if (t.matches('[data-excl]')) { const [firm, area] = t.dataset.excl!.split('|'); const v = await ask({ title: 'הוצאה מרשימת נבחרי השנה', ok: 'הוצאה', fields: [{ id: 'r', label: 'סיבה' }] }); if (!v) return; const reason = v.r; const x = await call(api3('admin_portal', { op: 'rank_exclude', year, firm, area, reason }, true)); ok(x, 'הוצא.'); return rankList(op, year); }
    if (t.matches('[data-app]')) { const [id, y1] = t.dataset.app!.split('|'); const x = await call(api3('admin_portal', { op: 'rank_application_decide', id, accept: y1 === '1' }, true)); ok(x, 'עודכן.'); return rankList(op, year); }
  };
}

start();
autoLink(document.querySelector('#admin'));
