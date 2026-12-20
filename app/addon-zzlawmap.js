/* addon-zzlawmap.js (20.12.2026, Yakir: "כאן מתחת לקידום בגוגל בתפריט, תוסיף לי שורה של מפת הדין, ברגע שאלחץ עליה,
   אכנס למערכת ניהול של מפת הדין ... בלי התחברויות נוספות"):
   a row "מפת הדין" in the side menu, under "קידום בגוגל". A click opens the lawmap admin panel in a new tab, already
   signed in: this office session asks the server function fol-office for a one-time key (256 bits, valid 60 seconds,
   works once, only for an account that is both an office user and a lawmap admin). The panel then asks only for the
   6-digit code from the authenticator app (Yakir's choice: no email code on this path, the authenticator code stays).
   The key travels in the address fragment (#office=...), which is never sent to a server; the panel removes it at once.
   Loaded after addon-rank (name order), so the "קידום בגוגל" category already exists; addon-zzzmenu does not touch it. */
(function (s) {
  if (!s || s.LAWMAP) return; s.LAWMAP = '20261220c';
  const n = v => s.esc(v == null ? '' : String(v));
  let st = { k: 'idle' }, busy = false;

  // 20.12.2026 11:06, Yakir: "בתפריט בצד ימין מתחת לקידום בגוגל": a row of its own in the side menu, right under
  // "קידום בגוגל" (not a tab inside it)
  function place() {
    const A = s.AREAS; if (!Array.isArray(A)) return false;
    A.forEach(a => { if (a[0] !== 'lawmap' && Array.isArray(a[3])) { const i = a[3].findIndex(v => v[0] === 'lawmap'); if (i >= 0) a[3].splice(i, 1); } });
    const seoAt = A.findIndex(a => a[0] === 'seo'); if (seoAt < 0) return false;
    const at = A.findIndex(a => a[0] === 'lawmap');
    if (at === seoAt + 1) return true;
    const item = at >= 0 ? A.splice(at, 1)[0] : ['lawmap', 'מפת הדין', 'scale', [['lawmap', 'מפת הדין']]];
    A.splice(A.findIndex(a => a[0] === 'seo') + 1, 0, item); return true;
  }
  try { place(); } catch { /* menu stays as is */ }
  let tries = 0; const iv = setInterval(() => { tries++; try { if (place()) { clearInterval(iv); if (s.render) s.render(); } } catch { /* again */ } if (tries > 30) clearInterval(iv); }, 500);

  const redraw = () => { if (s.R && s.R.view === 'lawmap' && s.render) s.render(); };
  const why = (code) => code === 'not_admin' ? 'החשבון שמחובר למערכת המשרד לא מוגדר כמנהל של מפת הדין.'
    : code === 'rate' ? 'היו יותר מדי ניסיונות בשעה האחרונה. אפשר לנסות שוב בעוד שעה.'
    : code === 'login' ? 'צריך להתחבר מחדש למערכת המשרד, ואז ללחוץ שוב.' : 'לא הצלחנו לפתוח כרגע. נסו שוב בעוד דקה.';

  // the tab is opened inside the click itself (browsers block a tab opened later), then sent to the panel
  async function openPanel() {
    if (busy) return; busy = true; st = { k: 'wait' }; redraw();
    let w = null;
    try { w = window.open('', '_blank'); } catch { w = null; }
    if (w) { try { w.document.write('<!doctype html><meta charset="utf-8"><title>מפת הדין</title><p dir="rtl" style="font-family:system-ui,sans-serif;padding:24px">פותחים את ניהול מפת הדין...</p>'); w.document.close(); } catch { /* blank tab */ } }
    try {
      const sb = window.SB; if (!sb) throw new Error('server');
      // 20.12.2026 11:36: the office session can be older than an hour; take a fresh sign-in token first and send it explicitly
      let tok = '';
      try { const { data: sd } = await sb.auth.getSession(); const ss = sd && sd.session; tok = ss ? ss.access_token : '';
        if (!ss || (ss.expires_at || 0) * 1000 < Date.now() + 120e3) { const { data: rf } = await sb.auth.refreshSession(); if (rf && rf.session) tok = rf.session.access_token; } } catch { /* try with what we have */ }
      if (!tok) throw new Error('login');
      const { data, error } = await sb.functions.invoke('fol-office', { body: { action: 'handoff_create' }, headers: { Authorization: 'Bearer ' + tok } });
      let code = '';
      if (error) { try { code = (await error.context.json()).error || ''; } catch { code = ''; } throw new Error(code || 'server'); }
      if (!data || !/^https:\/\//.test(String(data.url || ''))) throw new Error((data && data.error) || 'server');
      if (w && !w.closed) { try { w.opener = null; } catch { /* fine */ } w.location.replace(data.url); st = { k: 'opened' }; }
      else st = { k: 'link', url: data.url, until: Date.now() + 55e3 };
    } catch (e) {
      if (w && !w.closed) { try { w.close(); } catch { /* fine */ } }
      st = { k: 'err', msg: why(e && e.message) };
    }
    busy = false; redraw();
  }
  // a click on the menu row opens the panel right away; the screen itself only shows what happened
  document.addEventListener('click', e => { const a = e.target && e.target.closest && e.target.closest('[data-v="lawmap"]'); if (a) openPanel(); }, true);
  s.act('lm-open', () => openPanel());

  s.V.lawmap = { title: 'מפת הדין', render(el) {
    const msg = st.k === 'wait' ? 'פותחים את ניהול מפת הדין בלשונית חדשה...'
      : st.k === 'opened' ? 'ניהול מפת הדין נפתח בלשונית חדשה. שם מקלידים רק את 6 הספרות מאפליקציית האימות בטלפון.'
      : st.k === 'link' && st.until > Date.now() ? 'הדפדפן חסם פתיחה של לשונית חדשה. לוחצים על הכפתור הירוק כדי להיכנס (הכפתור עובד דקה אחת).'
      : st.k === 'err' ? st.msg : 'לוחצים על הכפתור, וניהול מפת הדין נפתח בלשונית חדשה בלי להקליד מייל וקוד מהמייל.';
    const link = st.k === 'link' && st.until > Date.now()
      ? `<a class="btn" style="background:#1f7a4d;color:#fff" href="${n(st.url)}" target="_blank" rel="noopener" data-a="lm-used">כניסה לניהול מפת הדין</a>` : '';
    el.innerHTML = `<div>${s.pageHead('מפת הדין', 'ניהול האתר מפת הדין: בקשות בעלות, משרדים, חוות דעת, הזמנות ותשלומים.', '')}
      <div class="card" style="padding:18px;max-width:640px">
        <p style="margin:0 0 14px${st.k === 'err' ? ';color:#b42318' : ''}">${n(msg)}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">${link}<button type="button" class="btn" data-a="lm-open"${busy ? ' disabled' : ''}>${st.k === 'opened' ? 'פתיחה שוב' : 'פתיחת ניהול מפת הדין'}</button></div>
        <p style="margin:14px 0 0;font-size:13px;opacity:.75">בכל פתיחה נוצר מפתח כניסה חד פעמי, שעובד דקה אחת ורק פעם אחת. בכניסה לניהול מתבקש עדיין הקוד מאפליקציית האימות, כדי שאף אחד אחר לא ייכנס גם אם ישיג את הקישור.</p>
      </div></div>`;
  } };
  s.act('lm-used', () => { setTimeout(() => { st = { k: 'opened' }; redraw(); }, 300); });
})(window.O);
