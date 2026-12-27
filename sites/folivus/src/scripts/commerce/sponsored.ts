// Sponsored articles page: the list, or one article (?a=<slug>, test articles with &fol_test=1 in test mode), drawn
// in the same layout as the static sponsored pages: one sponsored notice, cover, text. No sponsor box after the text
// (owner, 7.12.2026: some buyers come from article-selling sites and have no profile here).
import { rpc, rest, esc, heDate, $, mdLite } from './api';
const root = $('#sponsored'); const out = $('[data-out]', root);
const d = root.dataset;
const AR: Record<string, [string, number, string, string]> = JSON.parse(d.ar || '{}');
const q = new URLSearchParams(location.search); const slug = q.get('a'); const test = q.get('fol_test') === '1';
(async () => {
  const list = (await rpc('fol_public_sponsored', { p_slug: slug && /^[a-z0-9-]{2,90}$/.test(slug) ? slug : null, p_test: test })) || [];
  if (slug) {
    const a = list[0]; if (!a) { out.innerHTML = '<h1 class="h1 art-h1">תוכן ממומן</h1><p>המאמר לא נמצא.</p>'; return; }
    document.title = a.title + ' | ' + (d.brand || '');
    const fr = a.firm?.slug ? await rest(`fol_firms?slug=eq.${encodeURIComponent(a.firm.slug)}&select=areas`) : null;
    const f = Array.isArray(fr) ? fr[0] : null;
    const area = f?.areas?.[0] && AR[f.areas[0]] ? f.areas[0] : '';
    const A = area ? AR[area] : null;
    const kick = `<p class="art-kick"><span>תוכן ממומן</span>${A ? `<span aria-hidden="true">·</span><a href="${esc(d.areaBase!.replace('__he__', A[2]))}">${esc(A[0])}</a>` : ''}${a.test ? '<span class="draft-b">בדיקה</span>' : ''}</p>`;
    const note = `<p class="sp-note"><b>תוכן ממומן</b><span>הכתבה נכתבה בחסות ${esc(a.firm.name)} ועברה עריכה לפי <a href="${esc(d.editorial!)}">מדיניות העריכה</a>. מידע כללי, לא ייעוץ משפטי ולא המלצה על המשרד.</span></p>`;
    const words = String(a.body_md || '').split(/\s+/).filter(Boolean).length;
    // the cover drawn at build time; if this article has none yet, the same picture with the text on top
    const live = `<div class="lcov" style="background-image:url('${esc(d.covers!)}pattern-${A ? A[1] : 5}.svg')"><div><span class="lcov-k">תוכן ממומן · ${esc(a.firm.name)}</span><span class="lcov-t">${esc(a.title)}</span></div><span class="lcov-b">${esc(d.brand || '')}</span></div>`;
    out.innerHTML = `<header class="art-head">${kick}<h1 class="h1 art-h1" id="art-h">${esc(a.title)}</h1>${note}<p class="byline-d">פורסם ${esc(heDate(a.published_at))} · ${Math.max(1, Math.round(words / 200))} דק׳ קריאה</p></header>`
      + `<figure class="art-cover" data-cover><img src="${esc(d.covers!)}sp-${esc(a.slug)}.svg" width="1200" height="630" alt=""></figure>`
      + `<div class="prose">${mdLite(a.body_md || '')}</div>`;
    // contents list (27.12.2026): the same as on the static pages (ArtToc.astro)
    const prose = $('.prose', out); const hs = [...prose.querySelectorAll<HTMLElement>('h2')]; const use = hs.length > 1 ? hs : [...prose.querySelectorAll<HTMLElement>('h2,h3')];
    if (use.length > 1) {
      const li = use.map((h, i) => { h.id = h.id || 's' + (i + 1); return `<li><a href="#${esc(h.id)}">${esc(h.textContent || '')}</a></li>`; }).join('');
      prose.insertAdjacentHTML('beforebegin', `<nav class="art-toc show-lg" aria-labelledby="toc-h"><h2 id="toc-h">תוכן העניינים</h2><ol>${li}</ol></nav><details class="toc-m toc"><summary>תוכן העניינים</summary><ol>${li}</ol></details>`);
    }
    // the end of the article (ArtEnd.astro), with this article's title and address
    const end = document.querySelector<HTMLTemplateElement>('template[data-art-end]');
    if (end) { const enc = (t: string) => encodeURIComponent(t).replace(/'/g, '%27'); const url = new URL(d.item!.replace('__slug__', encodeURIComponent(a.slug)), location.href).href;
      out.insertAdjacentHTML('beforeend', end.innerHTML.split('__T__').join(enc(a.title)).split('data-copy="__U__"').join(`data-copy="${esc(url)}"`).split('__U__').join(enc(url))); }
    const fig = $('[data-cover]', out); const img = fig.querySelector('img')!;
    img.addEventListener('error', () => { fig.outerHTML = live; }, { once: true });
  } else out.innerHTML = '<h1 class="h1 art-h1">תוכן ממומן</h1>' + (list.length ? '<ul class="aa-list">' + list.map((a: any) => `<li><a href="${a.test ? `${esc(d.self!)}?a=${esc(a.slug)}&fol_test=1` : esc(d.item!.replace('__slug__', encodeURIComponent(a.slug)))}"><strong>${esc(a.title)}</strong><span>${esc(a.label)} · ${esc(a.firm.name)}</span></a></li>`).join('') + '</ul>' : '<p>אין כרגע תוכן ממומן.</p>');
})();
