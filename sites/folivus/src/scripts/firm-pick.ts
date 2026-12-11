// 11.12.2026: firm search box instead of scrolling through about 800 firms (claim and removal pages).
// The select stays: it is what the form sends and what works without script; with script it hides behind the search.
export function firmPick(s: HTMLSelectElement | null, inp: HTMLInputElement | null, res: HTMLUListElement | null, sel: HTMLElement | null) {
  if (!s || !inp || !res || !sel) return;
  const norm = (t: string) => t.toLowerCase().replace(/["'׳״\-.,]/g, ' ').replace(/\s+/g, ' ').trim();
  const all = [...s.options].filter((o) => o.value).map((o) => ({ v: o.value, t: o.text, n: norm(o.text) }));
  s.hidden = true; inp.hidden = false;
  const show = (v: string) => {
    const o = all.find((x) => x.v === v);
    s.value = o ? v : '';
    sel.hidden = !o;
    sel.textContent = '';
    if (o) {
      sel.append('נבחר: ', Object.assign(document.createElement('b'), { textContent: o.t }), ' ');
      const ch = Object.assign(document.createElement('button'), { type: 'button', className: 'lnk', textContent: 'החלפה' });
      ch.addEventListener('click', () => { show(''); inp.hidden = false; inp.value = ''; inp.focus(); });
      sel.append(ch);
      inp.hidden = true; res.hidden = true;
    }
    s.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const run = () => {
    const words = norm(inp.value).split(' ').filter(Boolean);
    res.textContent = '';
    if (!words.length) { res.hidden = true; return; }
    const hits = all.filter((x) => words.every((w) => x.n.includes(w))).slice(0, 12);
    if (!hits.length) { const li = document.createElement('li'); li.className = 'fpick-none'; li.textContent = 'לא נמצא משרד. נסו שם אחר או שם העיר.'; res.append(li); }
    for (const h of hits) {
      const li = document.createElement('li');
      const b = Object.assign(document.createElement('button'), { type: 'button', textContent: h.t });
      b.setAttribute('role', 'option');
      b.addEventListener('click', () => show(h.v));
      li.append(b); res.append(li);
    }
    res.hidden = false;
  };
  inp.addEventListener('input', run);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); const f = res.querySelector('button'); if (f) (f as HTMLButtonElement).click(); } });
  if (s.value) show(s.value);

}
