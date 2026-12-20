/* addon-zzlawmap.js (20.12.2026, Yakir: "כאן מתחת לקידום בגוגל בתפריט, תוסיף לי שורה של מפת הדין, ברגע שאלחץ עליה,
   אכנס למערכת ניהול של מפת הדין ... בלי התחברויות נוספות"):
   a row "מפת הדין" in the side menu, under "קידום בגוגל". A click opens the lawmap admin panel in a new tab, already
   signed in: this office session asks the server function fol-office for a one-time key (256 bits, valid 60 seconds,
   works once, only for an account that is both an office user and a lawmap admin). The panel then asks only for the
   6-digit code from the authenticator app (Yakir's choice: no email code on this path, the authenticator code stays).
   The key travels in the address fragment (#office=...), which is never sent to a server; the panel removes it at once.
   Loaded after addon-rank (name order), so the "קידום בגוגל" category already exists; addon-zzzmenu does not touch it. */
(function (s) {
  if (!s || s.LAWMAP) return; s.LAWMAP = '20261220d';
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

  // 20.12.2026 11:47, Yakir: "תציג את הפאנל ניהול במערכת עצמה שאוכל לראות הכל משם מבפנים בלי לעבור עמוד": the admin
  // panel is shown inside this screen in a frame (lawmap.co.il allows framing of that page by this origin only). The frame
  // gets a one-time key, so no email code is needed; the panel asks only for the authenticator code, about once in 12 hours.
  async function token() {
    const sb = window.SB; if (!sb) throw new Error('server');
    let tok = '';
    try { const { data: sd } = await sb.auth.getSession(); const ss = sd && sd.session; tok = ss ? ss.access_token : '';
      if (!ss || (ss.expires_at || 0) * 1000 < Date.now() + 120e3) { const { data: rf } = await sb.auth.refreshSession(); if (rf && rf.session) tok = rf.session.access_token; } } catch { /* try with what we have */ }
    if (!tok) throw new Error('login');
    const { data, error } = await sb.functions.invoke('fol-office', { body: { action: 'handoff_create' }, headers: { Authorization: 'Bearer ' + tok } });
    if (error) { let code = ''; try { code = (await error.context.json()).error || ''; } catch { code = ''; } throw new Error(code || 'server'); }
    if (!data || !/^https:\/\//.test(String(data.url || ''))) throw new Error((data && data.error) || 'server');
    return data.url;
  }
  let frame = null, frameAt = 0, wrap = null;
  function pos() {
    if (!wrap) return;
    const host = document.querySelector('[data-lm-host]');
    if (!(s.R && s.R.view === 'lawmap') || !host) { wrap.style.display = 'none'; return; }
    const r = host.getBoundingClientRect();
    Object.assign(wrap.style, { display: 'block', top: (r.top + window.scrollY) + 'px', left: (r.left + window.scrollX) + 'px', width: r.width + 'px', height: r.height + 'px' });
  }
  setInterval(pos, 400); window.addEventListener('resize', pos); window.addEventListener('scroll', pos, true);
  async function loadFrame(force) {
    if (busy) return; if (frame && !force && Date.now() - frameAt < 11 * 3600e3) return;
    busy = true; st = { k: 'wait' };
    try {
      const url = await token();
      if (!frame) { frame = document.createElement('iframe'); frame.title = 'ניהול מפת הדין'; frame.setAttribute('referrerpolicy', 'no-referrer');
        frame.style.cssText = 'width:100%;height:100%;border:1px solid #e3e8ea;border-radius:14px;background:#fff;display:block';
        // the frame lives in its own layer on the page and is laid over this screen, so a redraw of the screen never reloads it
        wrap = document.createElement('div'); wrap.style.cssText = 'position:absolute;z-index:5;display:none'; wrap.appendChild(frame); document.body.appendChild(wrap); }
      frame.src = url; frameAt = Date.now(); st = { k: 'opened' };
    } catch (e) { st = { k: 'err', msg: why(e && e.message) }; }
    busy = false; redraw();
  }
  s.act('lm-open', () => { loadFrame(true); });
  s.act('lm-tab', () => { const w = window.open('', '_blank'); token().then(u => { if (w && !w.closed) { try { w.opener = null; } catch { /* fine */ } w.location.replace(u); } }).catch(() => { if (w) w.close(); }); });

  s.V.lawmap = { title: 'מפת הדין', render(el) {
    if (!frame && !busy && st.k !== 'err') loadFrame(false);
    const bar = `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:0 0 12px">${st.k === 'err' ? `<span style="color:#b42318">${n(st.msg)}</span>` : st.k === 'wait' ? '<span>טוען את ניהול מפת הדין...</span>' : ''}
      <button type="button" class="btn" data-a="lm-open"${busy ? ' disabled' : ''}>רענון</button><button type="button" class="btn" data-a="lm-tab">פתיחה בלשונית נפרדת</button></div>`;
    el.innerHTML = `<div>${s.pageHead('מפת הדין', 'ניהול האתר מפת הדין, כאן בתוך מערכת המשרד. בכניסה הראשונה מקלידים רק את הקוד מאפליקציית האימות.', '')}${bar}<div data-lm-host style="height:calc(100vh - 170px);min-height:620px"></div></div>`;
    setTimeout(pos, 0);
  } };
})(window.O);
