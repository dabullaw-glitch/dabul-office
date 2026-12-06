import { rpc, esc, heDate, $, mdLite } from './api';
const root = $('#sponsored'); const out = $('[data-out]', root);
const q = new URLSearchParams(location.search); const slug = q.get('a'); const test = q.get('fol_test') === '1';
(async () => {
  const list = (await rpc('fol_public_sponsored', { p_slug: slug && /^[a-z0-9-]{2,90}$/.test(slug) ? slug : null, p_test: test })) || [];
  const box = (a: any) => `<div class="cm-sponsor-box">המאמר נכתב בחסות ${esc(a.firm.name)}${a.test ? ' (בדיקה)' : ''}. הוא עבר עריכה לפי <a href="${esc(root.dataset.editorial!)}">מדיניות העריכה</a>, ואינו המלצה על המשרד.</div>`;
  if (slug) {
    const a = list[0]; if (!a) { out.innerHTML = '<p>המאמר לא נמצא.</p>'; return; }
    $('[data-title]').textContent = a.title; document.title = a.title;
    const lead = String(a.title).split(':')[0].trim().split(' '), half = Math.ceil(lead.length / 2);
    const cover = `<span class="cover" aria-hidden="true" style="margin-bottom:var(--sp-20)"><span class="cover-k">תוכן ממומן · ${esc(a.firm.name)}</span><span class="cover-t">${esc(lead.slice(0, half).join(' '))}${lead.length > 1 ? '<br>' + esc(lead.slice(half).join(' ')) : ''}</span><span class="cover-l"></span><span class="cover-s">${esc(root.dataset.brand || '')} · כתבות</span></span>`;
    out.innerHTML = `${cover}${box(a)}<div class="prose">${mdLite(a.body_md || '')}</div><p class="small muted">פורסם ${esc(heDate(a.published_at))}. <a href="${esc(root.dataset.firmBase!.replace('__slug__', encodeURIComponent(a.firm.slug)))}">לעמוד המשרד</a></p>`;
  } else out.innerHTML = list.length ? list.map((a: any) => `<p><span class="tag">${esc(a.label)}</span> <a href="${a.test ? `${esc(root.dataset.self!)}?a=${esc(a.slug)}&fol_test=1` : esc(root.dataset.item!.replace('__slug__', encodeURIComponent(a.slug)))}">${esc(a.title)}</a> · ${esc(a.firm.name)}</p>`).join('') : '<p>אין כרגע תוכן ממומן.</p>';
})();
