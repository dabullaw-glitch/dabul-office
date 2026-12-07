// Admin dashboard: lists and one-click actions. Every call is checked on the server (admin role only).
import { api, api3, session, esc, ils, heDate, $, $$, say, errText } from './api';
import { autoLink } from './api';

const root = $('#admin'); const top = $('[data-top]', root); const view = $('[data-view]', root);
type Col = [string, string, ((v: any, r: any) => string)?];
const yes = (v: any) => (v ? 'כן' : '');
const date = (v: any) => esc(heDate(v));
const Y = new Date().getFullYear() + 1;
const TABS: Record<string, { t: string; op: string; args?: any; cols: Col[]; acts?: [string, string][]; srv?: 3 }> = {
  overview: { t: 'סקירה', op: 'overview', cols: [] },
  money: { t: 'כספים וחיובים', op: 'payments', cols: [] },
  orders: { t: 'הזמנות', op: 'orders', cols: [['created_at', 'תאריך', date], ['plan_id', 'מוצר'], ['firm_name', 'משרד'], ['email', 'מייל'], ['total_ils', 'סכום', (v) => esc(ils(v))], ['installments', 'תשלומים'], ['status', 'מצב'], ['provider', 'אמצעי'], ['is_test', 'בדיקה', yes]], acts: [['order_mark_paid', 'סימון כשולם (העברה)']] },
  payments: { t: 'תשלומים', op: 'payments', cols: [['paid_at', 'תאריך', date], ['plan_id', 'מוצר'], ['firm_name', 'משרד'], ['net_ils', 'לפני מע"מ', (v) => esc(ils(v))], ['vat_ils', 'מע"מ', (v) => esc(ils(v))], ['total_ils', 'סך הכול', (v) => esc(ils(v))], ['provider_doc', 'מסמך במורנינג'], ['is_test', 'בדיקה', yes]] },
  renewals: { t: 'חידושים', op: 'placements', args: { renewals: true }, cols: [['ends_at', 'מסתיים', date], ['kind', 'סוג'], ['plan_id', 'מוצר'], ['target', 'עמוד'], ['area_slug', 'תחום'], ['city_slug', 'עיר'], ['auto_renew', 'אוטומטי', yes], ['reminders', 'תזכורות', (v) => esc(Object.keys(v || {}).join(', '))]], acts: [['placement_cancel', 'ביטול']] },
  placements: { t: 'מיקומים', op: 'placements', cols: [['created_at', 'נוצר', date], ['kind', 'סוג'], ['plan_id', 'מוצר'], ['target', 'עמוד'], ['area_slug', 'תחום'], ['city_slug', 'עיר'], ['ends_at', 'עד', date], ['status', 'מצב'], ['is_test', 'בדיקה', yes]], acts: [['placement_cancel', 'ביטול']] },
  firms: { t: 'משרדים', op: 'firms', cols: [['name', 'שם'], ['slug', 'כתובת'], ['plan', 'חבילה'], ['plan_until', 'עד', date], ['status', 'מצב'], ['claimed', 'בעלות', yes], ['review_avg', 'ציון'], ['site_ok', 'האתר עונה', (v) => (v === false ? 'לא' : v ? 'כן' : '')], ['is_test', 'בדיקה', yes]], acts: [['firm_hide', 'הסתרה'], ['firm_publish', 'הצגה'], ['profile_unpublish', 'הסרת פרופיל מורחב']] },
  reviews: { t: 'חוות דעת', op: 'reviews', cols: [['created_at', 'תאריך', date], ['rating', 'ציון'], ['title', 'כותרת'], ['body', 'טקסט'], ['author_display', 'כותב'], ['status', 'מצב'], ['moderation', 'סיבות', (v) => esc((v || []).join(', '))]], acts: [['review_publish', 'פרסום'], ['review_hide', 'הסתרה'], ['review_reject', 'דחייה']] },
  removals: { t: 'הסרות ותיקונים', op: 'removals', cols: [['created_at', 'תאריך', date], ['firm_slug', 'משרד'], ['kind', 'סוג'], ['requester_name', 'מבקש'], ['email', 'מייל'], ['details', 'פרטים'], ['status', 'מצב'], ['owner_verified', 'בעלים מאומת', yes], ['due_at', 'יעד', date]], acts: [['removal_hide', 'הסתרת המשרד'], ['removal_done', 'טופל'], ['removal_reject', 'דחייה']] },
  claims: { t: 'בקשות בעלות', op: 'claims', cols: [['created_at', 'תאריך', date], ['firm_slug', 'משרד'], ['name', 'שם'], ['email', 'מייל'], ['phone', 'טלפון'], ['license_no', 'רישיון'], ['domain_match', 'דומיין תואם', yes], ['status', 'מצב']], acts: [['claim_approve', 'אישור'], ['claim_reject', 'דחייה']] },
  sponsored: { t: 'תוכן ממומן', op: 'sponsored', cols: [['created_at', 'תאריך', date], ['title', 'כותרת'], ['brief', 'בקשה', (v) => esc(v ? `${v.topic || ''} ${v.points || ''}` : '')], ['status', 'מצב'], ['firm_note', 'הערות המשרד'], ['slug', 'כתובת']], acts: [['sponsored_draft', 'שליחת טיוטה לאישור']] },
  forum: { t: 'פורום: לבדיקה', op: 'forum_pending', srv: 3, cols: [['created_at', 'תאריך', date], ['forum_slug', 'פורום'], ['title', 'כותרת'], ['body', 'שאלה'], ['moderation', 'סיבות', (v) => esc(((v && v.issues) || []).join(', ') + (v && v.verified ? '' : ' (טרם אומתה במייל)'))]], acts: [['forum_publish', 'פרסום'], ['forum_reject', 'דחייה']] },
  news: { t: 'חדשות: טיוטות', op: 'news_drafts', srv: 3, cols: [['created_at', 'תאריך', date], ['kind', 'סוג'], ['title', 'כותרת'], ['summary', 'סיכום'], ['source_name', 'מקור'], ['source_url', 'קישור', (v) => `<a href="${esc(v)}" target="_blank" rel="noopener">מקור</a>`]], acts: [['news_publish', 'פרסום'], ['news_hide', 'הסתרה']] },
  forums: { t: 'פורומים: מנהלים', op: 'forums', srv: 3, cols: [['name', 'פורום'], ['moderator_firm_id', 'מנהל הפורום', (v) => (v ? 'יש' : 'אין')], ['moderator_until', 'עד', date]], acts: [['forum_moderator_set', 'קביעה או הסרה']] },
  rank: { t: 'נבחרי השנה', op: 'rank_cycles', srv: 3, cols: [['year', 'שנה'], ['phase', 'שלב', (v) => esc(({ closed: 'סגור', applications: 'הגשת מועמדות', scanning: 'סריקה', review: 'ממתין לאישורך', approved: 'אושר, ממתין לפרסום', published: 'פורסם' } as any)[v] || v)], ['opens', 'פתיחה', date], ['closes', 'סגירה', date], ['publish_on', 'פרסום', date], ['scanned_at', 'נסרק', date], ['report', 'נבחרו', (v) => esc(v ? `${v.selected} מתוך ${v.scored}, ${(v.flagged || []).length} לבדיקה` : '')]], acts: [['rank_scan_now', 'סריקה עכשיו'], ['rank_view', 'הרשימה'], ['rank_apps', 'מועמדויות'], ['rank_approve', 'אישור ופרסום בתאריך']] },
  outbox: { t: 'דואר יוצא', op: 'outbox', cols: [['at', 'זמן', date], ['template', 'סוג'], ['to_masked', 'אל'], ['subject', 'נושא'], ['status', 'מצב'], ['html', 'תוכן', (v) => (v ? '<button type="button" class="btn btn-line btn-sm" data-show>הצגה</button>' : '')]] },
  settings: { t: 'הגדרות', op: 'settings_get', cols: [] },
};
let current = 'overview', rows: any[] = [];

async function load(tab: string) {
  current = tab; $$('[data-tabs] button', root).forEach((b) => b.setAttribute('aria-selected', String(b.dataset.t === tab)));
  const T = TABS[tab]; view.innerHTML = '<p class="muted">טוען...</p>';
  const r = T.srv === 3 ? await api3('admin_portal', { op: T.op, ...(T.args || {}) }, true) : await api('admin', { op: T.op, ...(T.args || {}) }, true);
  if (r.status !== 200) { view.innerHTML = ''; return say(top, errText(r), 'bad'); }
  if (tab === 'overview') {
    const L: [string, string][] = [['orders_pending', 'הזמנות ממתינות'], ['orders_review', 'תשלומים לבדיקה'], ['orders_paid', 'הזמנות ששולמו'], ['revenue', 'הכנסות (לא כולל בדיקות)'], ['placements_active', 'מיקומים פעילים'], ['renewals_30', 'חידושים ב 30 יום'], ['reviews_held', 'חוות דעת לבדיקה'], ['removals_open', 'בקשות הסרה פתוחות'], ['claims_waiting', 'בקשות בעלות לאישור'], ['sites_broken', 'אתרי משרדים שלא עונים'], ['sponsored_briefs', 'מאמרים ממומנים לכתיבה'], ['outbox', 'מיילים בתיבת היוצא']];
    view.innerHTML = `${r.test_mode ? '<div class="cm-test">מצב בדיקה פעיל: אין חיובים אמיתיים, ומיילים נשמרים בתיבת היוצא.</div>' : ''}<div class="cm-kv">${L.map(([k, t]) => `<div>${t}<b>${k === 'revenue' ? esc(ils(r[k])) : esc(r[k])}</b></div>`).join('')}</div>
      <p class="mt2"><button type="button" class="btn btn-line btn-sm" data-run="run_daily">הרצת המשימה היומית עכשיו</button> <button type="button" class="btn btn-line btn-sm" data-run="site_check">בדיקת אתרי משרדים</button></p>`;
    return;
  }
  if (tab === 'money') { money(r.rows || []); return; }
  if (tab === 'settings') {
    view.innerHTML = r.rows.map((s: any) => `<div class="field"><label>${esc(s.key)}</label><textarea rows="3" dir="ltr" data-set="${esc(s.key)}">${esc(JSON.stringify(s.value, null, 1))}</textarea><button type="button" class="btn btn-line btn-sm" data-save-set="${esc(s.key)}">שמירה</button></div>`).join('') + '<p class="xs muted">test_mode: true עד ההשקה. mail.test_to: הכתובות היחידות שמקבלות מייל אמיתי במצב בדיקה. mail.admin_to: לאן נשלחות התראות למנהל. sales.whatsapp: מספר לשאלות לפני קנייה (ריק = מוסתר).</p>';
    return;
  }
  rows = r.rows;
  view.innerHTML = rows.length ? `<div class="cm-table"><table><thead><tr>${T.cols.map((c) => `<th>${c[1]}</th>`).join('')}${T.acts ? '<th>פעולות</th>' : ''}</tr></thead><tbody>${rows.map((row, i) => `<tr data-i="${i}">${T.cols.map(([k, , f]) => `<td>${f ? f(row[k], row) : esc(row[k] ?? '')}</td>`).join('')}${T.acts ? `<td>${T.acts.map(([op, t]) => `<button type="button" class="btn btn-line btn-sm" data-act="${op}">${t}</button>`).join(' ')}</td>` : ''}</tr>`).join('')}</tbody></table></div>` : '<p>אין רשומות.</p>';
}

view.addEventListener('click', async (e) => {
  const b = e.target as HTMLElement; const tr = b.closest('tr'); const row = tr ? rows[Number(tr.dataset.i)] : null;
  // the mail is shown inside a sandboxed frame: no script in it can run with the admin's signed-in session
  if (b.matches('[data-show]') && row) { const w = window.open('', '_blank'); if (w) { w.document.write(`<!doctype html><meta charset="utf-8"><title>תצוגת מייל</title><iframe sandbox="" style="border:0;width:100%;height:100vh" srcdoc="${esc(row.html)}"></iframe>`); w.document.close(); } return; }
  if (b.matches('[data-run]')) { say(top, 'רץ...', 'info'); const r = await api('admin', { op: b.dataset.run }, true); say(top, r.status === 200 ? 'בוצע: ' + JSON.stringify(r).slice(0, 300) : errText(r), r.status === 200 ? 'ok' : 'bad'); return; }
  if (b.matches('[data-save-set]')) {
    const k = b.dataset.saveSet!; let value; try { value = JSON.parse(($(`[data-set="${k}"]`, view) as HTMLTextAreaElement).value); } catch { return say(top, 'זה לא JSON תקין.', 'bad'); }
    if (k === 'test_mode' && value === false && !confirm('לכבות את מצב הבדיקה? מעכשיו יהיו חיובים אמיתיים ומיילים אמיתיים.')) return;
    const r = await api('admin', { op: 'settings_set', key: k, value }, true); return say(top, r.status === 200 ? 'נשמר.' : errText(r), r.status === 200 ? 'ok' : 'bad');
  }
  if (b.matches('[data-act]') && row) {
    const op = b.dataset.act!; const extra: any = {};
    if (TABS[current].srv === 3) {
      if (op === 'rank_view' || op === 'rank_apps') return rankList(op, row.year);
      if (op === 'rank_approve' && !confirm(`לאשר את רשימת ${row.year}? ההודעות למשרדים יישלחו בתאריך הפרסום.`)) return;
      if (op === 'forum_moderator_set') {
        const fs = (prompt('הכתובת של המשרד (כפי שמופיעה בטבלת המשרדים). להסרת מנהל, להשאיר ריק.') || '').trim();
        const until = fs ? (prompt('עד איזה תאריך? בפורמט 2027-12-31') || '').trim() : '';
        const r = await api3('admin_portal', { op, forum: row.slug, firm_slug: fs, until }, true);
        say(top, r.status === 200 ? 'נשמר.' : errText(r), r.status === 200 ? 'ok' : 'bad'); if (r.status === 200) load(current); return;
      }
      const r = await api3('admin_portal', { op, id: row.id, year: row.year }, true);
      say(top, r.status === 200 ? (r.note || 'בוצע.') : errText(r), r.status === 200 ? 'ok' : 'bad'); if (r.status === 200) load(current); return;
    }
    if (op === 'sponsored_draft') { extra.title = prompt('כותרת המאמר') || ''; extra.body_md = prompt('טקסט המאמר (Markdown). אפשר גם לשלוח מהמערכת של צוות התוכן.') || ''; if (!extra.title) return; }
    if (op === 'order_mark_paid') { extra.ref = prompt('אסמכתא של ההעברה') || ''; if (!extra.ref) return; }
    if (['firm_hide', 'removal_reject', 'claim_reject', 'placement_cancel'].includes(op) && !confirm('לבצע?')) return;
    const r = await api('admin', { op, id: row.id, ...extra }, true);
    say(top, r.status === 200 ? 'בוצע.' : errText(r) + (r.issues ? ' ' + r.issues.join(' ') : ''), r.status === 200 ? 'ok' : 'bad');
    if (r.status === 200) load(current);
  }
});

(async () => {
  if (!session()) { say(top, '', 'info'); top.innerHTML = `צריך להיכנס קודם. <a href="${esc(root.dataset.portal!)}">לכניסה</a>`; return; }
  $('[data-tabs]', root).innerHTML = Object.entries(TABS).map(([k, v]) => `<button type="button" role="tab" data-t="${k}">${v.t}</button>`).join('');
  $$('[data-tabs] button', root).forEach((b) => b.addEventListener('click', () => load(b.dataset.t!)));
  load('overview');
})();

autoLink(document.querySelector('#admin'));

// money: everything paid, by month and by product (test purchases shown apart)
function money(rows: any[]) {
  const real = rows.filter((r) => !r.is_test), test = rows.filter((r) => r.is_test);
  const sum = (a: any[], k: string) => a.reduce((x, r) => x + Number(r[k] || 0), 0);
  const by = (a: any[], f: (r: any) => string) => { const m = new Map<string, any[]>(); a.forEach((r) => { const k = f(r); m.set(k, [...(m.get(k) || []), r]); }); return [...m.entries()].sort((x, y) => (x[0] < y[0] ? 1 : -1)); };
  const tbl = (head: string[], body: string[][]) => `<div class="cm-table"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  view.innerHTML = `<div class="cm-kv"><div>הכנסות לפני מע"מ<b>${esc(ils(sum(real, 'net_ils')))}</b></div><div>מע"מ<b>${esc(ils(sum(real, 'vat_ils')))}</b></div><div>סך הכול שנגבה<b>${esc(ils(sum(real, 'total_ils')))}</b></div><div>מספר תשלומים<b>${real.length}</b></div><div>רכישות בדיקה<b>${test.length}</b></div></div>
  <h2 class="mt2">לפי חודש</h2>${tbl(['חודש', 'תשלומים', 'לפני מע"מ', 'מע"מ', 'סך הכול'], by(real, (r) => String(r.paid_at || '').slice(0, 7)).map(([k, a]) => [esc(k), String(a.length), esc(ils(sum(a, 'net_ils'))), esc(ils(sum(a, 'vat_ils'))), esc(ils(sum(a, 'total_ils')))]))}
  <h2 class="mt2">לפי מוצר</h2>${tbl(['מוצר', 'תשלומים', 'לפני מע"מ', 'סך הכול'], by(real, (r) => r.plan_id).map(([k, a]) => [esc(k), String(a.length), esc(ils(sum(a, 'net_ils'))), esc(ils(sum(a, 'total_ils')))]))}
  <h2 class="mt2">כל התשלומים</h2>${tbl(['תאריך', 'מוצר', 'משרד', 'סך הכול', 'מסמך', 'בדיקה'], rows.map((r) => [date(r.paid_at), esc(r.plan_id), esc(r.firm_name || ''), esc(ils(r.total_ils)), esc(r.provider_doc || ''), r.is_test ? 'כן' : '']))}
  <p class="xs muted">ההכנסות לא כוללות רכישות בדיקה. החשבוניות עצמן נמצאות במערכת החשבוניות.</p>`;
}
async function rankList(op: string, year: number) {
  const r = await api3('admin_portal', { op: op === 'rank_view' ? 'rank_entries' : 'rank_applications', year }, true);
  if (r.status !== 200) return say(top, errText(r), 'bad');
  const rows2 = r.rows || [];
  view.innerHTML = `<p><button type="button" class="btn btn-line btn-sm" data-back>חזרה</button></p>` + (rows2.length ? `<div class="cm-table"><table><thead><tr>${op === 'rank_view' ? '<th>משרד</th><th>תחום</th><th>אזור</th><th>ציון</th><th>דרגה</th><th>נבחר</th><th>חריגים</th><th>פירוק</th><th></th>' : '<th>משרד</th><th>תחום</th><th>תיאור</th><th>תיקים</th><th>מצב</th><th></th>'}</tr></thead><tbody>${rows2.map((e: any) => op === 'rank_view'
    ? `<tr><td>${esc(e.firm_id)}</td><td>${esc(e.area_slug)}</td><td>${esc(e.region || '')}</td><td>${esc(e.score)}</td><td>${esc(e.tier || '')}</td><td>${e.selected ? 'כן' : ''}</td><td>${esc((e.flags || []).join(', '))}</td><td class="xs">${esc(JSON.stringify(e.parts))}</td><td>${e.selected ? `<button type="button" class="btn btn-line btn-sm" data-excl="${esc(e.firm_id)}|${esc(e.area_slug)}">הוצאה מהרשימה</button>` : esc(e.excluded_reason || '')}</td></tr>`
    : `<tr><td>${esc(e.firm_id)}</td><td>${esc(e.area_slug)}</td><td>${esc(e.summary)}</td><td>${esc((e.cases || []).map((c: any) => c.title).join(', '))}</td><td>${esc(e.status)}</td><td><button type="button" class="btn btn-line btn-sm" data-app="${esc(e.id)}|1">אישור</button> <button type="button" class="btn btn-line btn-sm" data-app="${esc(e.id)}|0">דחייה</button></td></tr>`).join('')}</tbody></table></div>` : '<p>אין רשומות.</p>');
  view.onclick = async (ev) => {
    const t = ev.target as HTMLElement;
    if (t.matches('[data-back]')) { view.onclick = null; return load('rank'); }
    if (t.matches('[data-excl]')) { const [firm, area] = t.dataset.excl!.split('|'); const reason = prompt('סיבה להוצאה מהרשימה') || ''; if (!reason) return; const x = await api3('admin_portal', { op: 'rank_exclude', year, firm, area, reason }, true); say(top, x.status === 200 ? 'הוצא.' : errText(x), x.status === 200 ? 'ok' : 'bad'); return rankList(op, year); }
    if (t.matches('[data-app]')) { const [id, ok] = t.dataset.app!.split('|'); const x = await api3('admin_portal', { op: 'rank_application_decide', id, accept: ok === '1' }, true); say(top, x.status === 200 ? 'עודכן.' : errText(x), x.status === 200 ? 'ok' : 'bad'); return rankList(op, year); }
  };
}
void Y;
