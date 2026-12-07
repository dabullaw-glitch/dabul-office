// Sponsored articles page: the list, or one article (?a=<slug>, test articles with &fol_test=1 in test mode), drawn
// in the same layout as the static sponsored pages: one sponsored notice, cover, text, the sponsor box.
import { rpc, rest, esc, heDate, $, mdLite } from './api';
const root = $('#sponsored'); const out = $('[data-out]', root);
const d = root.dataset;
const AR: Record<string, [string, number, string, string]> = JSON.parse(d.ar || '{}');
const CT: Record<string, string> = JSON.parse(d.ct || '{}');
const q = new URLSearchParams(location.search); const slug = q.get('a'); const test = q.get('fol_test') === '1';
const firmUrl = (s: string) => d.firmBase!.replace('__slug__', encodeURIComponent(s));
const digits = (x: string) => String(x || '').replace(/\D/g, '').replace(/^972/, '').replace(/^0/, '');

function sponsorBox(s: any, f: any) {
  const name = f?.name || s.name; const phone = f?.phone || s.phone || '';
  const site0 = f?.website || s.website || ''; const site = /^https?:\/\//.test(site0) && !/example\.com/.test(site0) ? site0 : '';
  const waN = f?.extended?.whatsapp ? digits(f.extended.whatsapp) : /^0?5\d{8}$/.test(phone.replace(/\D/g, '')) ? digits(phone) : '';
  const ars = (f?.areas || []).slice(0, 3).map((x: string) => AR[x]?.[0]).filter(Boolean);
  const meta = [ars.length ? ars.join(' · ') : s.category || '', f ? CT[f.city_slug] || '' : ''].filter(Boolean).join(' · ');
  const photo = /^https:\/\//.test(f?.photo_url || '') ? f.photo_url : ''; const logo = !photo && /^https:\/\//.test(f?.extended?.logo || '') ? f.extended.logo : '';
  const ini = String(name).replace(/[("'].*$/, '').trim().split(/\s+/).slice(0, 2).map((w: string) => w[0]).join('');
  const pic = photo || logo ? `<span class="spb-ph${logo ? ' logo' : ''}" aria-hidden="true"><img src="${esc(photo || logo)}" alt="" width="84" height="84" loading="lazy"></span>` : `<span class="lt lt-a" aria-hidden="true"><span>${esc(ini)}</span></span>`;
  const href = f?.slug ? firmUrl(f.slug) : '';
  return `<section class="spb" id="sponsor" aria-labelledby="spb-n">${pic}<div class="spb-b"><p class="spb-k">בחסות</p><h2 class="spb-n" id="spb-n">${href ? `<a href="${esc(href)}">${esc(name)}</a>` : esc(name)}</h2>${meta ? `<p class="spb-m">${esc(meta)}</p>` : ''}</div>`
    + `<div class="spb-a">${phone ? `<a class="btn btn-p btn-sm" href="tel:${esc(phone.replace(/[^0-9+]/g, ''))}"><bdi dir="ltr" class="num">${esc(phone)}</bdi><span class="sr"> התקשרות אל ${esc(name)}</span></a>` : ''}`
    + `${waN ? `<a class="btn btn-o btn-sm" href="https://wa.me/972${waN}" target="_blank" rel="sponsored noopener">וואטסאפ</a>` : ''}`
    + `${site ? `<a class="btn btn-o btn-sm" href="${esc(site)}" target="_blank" rel="sponsored noopener">לאתר המשרד</a>` : ''}`
    + `${href ? `<a class="btn btn-o btn-sm" href="${esc(href)}">הפרופיל ב${esc(d.brand || '')}</a>` : ''}</div>`
    + `<p class="spb-ft">פונים ישירות למשרד. ${esc(d.brand || '')} לא מעבירה פניות ולא גובה עמלה על פנייה.</p></section>`;
}

(async () => {
  const list = (await rpc('fol_public_sponsored', { p_slug: slug && /^[a-z0-9-]{2,90}$/.test(slug) ? slug : null, p_test: test })) || [];
  if (slug) {
    const a = list[0]; if (!a) { out.innerHTML = '<h1 class="h1 art-h1">תוכן ממומן</h1><p>המאמר לא נמצא.</p>'; return; }
    document.title = a.title + ' | ' + (d.brand || '');
    const fr = a.firm?.slug ? await rest(`fol_firms?slug=eq.${encodeURIComponent(a.firm.slug)}&select=slug,name,city_slug,areas,phone,website,photo_url,extended`) : null;
    const f = Array.isArray(fr) ? fr[0] : null;
    const area = f?.areas?.[0] && AR[f.areas[0]] ? f.areas[0] : '';
    const A = area ? AR[area] : null;
    const kick = `<p class="art-kick"><span>תוכן ממומן</span>${A ? `<span aria-hidden="true">·</span><a href="${esc(d.areaBase!.replace('__he__', A[2]))}">${esc(A[0])}</a>` : ''}${a.test ? '<span class="draft-b">בדיקה</span>' : ''}</p>`;
    const note = `<p class="sp-note"><b>תוכן ממומן</b><span>הכתבה נכתבה בחסות <a href="#sponsor">${esc(a.firm.name)}</a> ועברה עריכה לפי <a href="${esc(d.editorial!)}">מדיניות העריכה</a>. מידע כללי, לא ייעוץ משפטי ולא המלצה על המשרד.</span></p>`;
    const words = String(a.body_md || '').split(/\s+/).filter(Boolean).length;
    // the cover drawn at build time; if this article has none yet, the same picture with the text on top
    const live = `<div class="lcov" style="background-image:url('${esc(d.covers!)}pattern-${A ? A[1] : 5}.svg')"><div><span class="lcov-k">תוכן ממומן · ${esc(a.firm.name)}</span><span class="lcov-t">${esc(a.title)}</span></div><span class="lcov-b">${esc(d.brand || '')}</span></div>`;
    out.innerHTML = `<header class="art-head">${kick}<h1 class="h1 art-h1" id="art-h">${esc(a.title)}</h1>${note}<p class="byline-d">פורסם ${esc(heDate(a.published_at))} · ${Math.max(1, Math.round(words / 200))} דק׳ קריאה</p></header>`
      + `<figure class="art-cover" data-cover><img src="${esc(d.covers!)}sp-${esc(a.slug)}.svg" width="1200" height="630" alt=""></figure>`
      + `<div class="prose">${mdLite(a.body_md || '')}</div>` + sponsorBox(a.firm, f);
    const fig = $('[data-cover]', out); const img = fig.querySelector('img')!;
    img.addEventListener('error', () => { fig.outerHTML = live; }, { once: true });
  } else out.innerHTML = '<h1 class="h1 art-h1">תוכן ממומן</h1>' + (list.length ? '<ul class="aa-list">' + list.map((a: any) => `<li><a href="${a.test ? `${esc(d.self!)}?a=${esc(a.slug)}&fol_test=1` : esc(d.item!.replace('__slug__', encodeURIComponent(a.slug)))}"><strong>${esc(a.title)}</strong><span>${esc(a.label)} · ${esc(a.firm.name)}</span></a></li>`).join('') + '</ul>' : '<p>אין כרגע תוכן ממומן.</p>');
})();
