// The choices on the pricing page: package, monthly or yearly, city, firm name, who writes the article. Every price is
// already in the page (both versions); this file only shows the chosen one, redraws the preview and updates the order links.
import { preview, previewLabel, placesHtml, orderUrl, firmName, nis, type JCity, type JPlan } from './view';

const root = document.getElementById('jp')!;
const D = JSON.parse(document.getElementById('jp-data')!.textContent || '{}') as { order: string; plans: JPlan[]; cities: JCity[] };
const all = <T extends HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
const citySel = document.getElementById('jp-city') as HTMLSelectElement, firmIn = document.getElementById('jp-firm') as HTMLInputElement;
const S = { plan: 'regional', cyc: 'm' as 'm' | 'y', write: false };
const cityNow = () => D.cities.find((c) => c.s === citySel.value) || D.cities[0];
const planNow = () => D.plans.find((p) => p.id === S.plan)!;
const press = (sel: string, on: (b: HTMLElement) => boolean) => all(sel).forEach((b) => b.setAttribute('aria-pressed', String(on(b))));

function links() {
  const firm = firmIn.value.trim();
  all<HTMLAnchorElement>('a[data-o]').forEach((a) => {
    const id = a.dataset.o || S.plan, flat = 'flat' in a.dataset;
    a.href = orderUrl(D.order, id, { cycle: flat ? '' : S.cyc === 'y' ? 'year' : 'month', city: id === 'local' || id === 'regional' ? cityNow().s : '', firm: flat ? '' : firm });
  });
  all<HTMLAnchorElement>('a[data-a]').forEach((a) => { a.href = orderUrl(D.order, a.dataset.a!, { write: S.write, firm }); });
}
function see() {
  const st = { plan: S.plan, city: cityNow(), firm: firmIn.value }, box = root.querySelector<HTMLElement>('[data-scr]')!;
  box.innerHTML = preview(st); // every text in it is escaped in view.ts
  box.setAttribute('aria-label', previewLabel(st));
  root.querySelector('[data-where]')!.innerHTML = placesHtml(st);
}
function draw() {
  const p = planNow();
  root.dataset.cyc = S.cyc; root.dataset.wr = S.write ? '1' : '0';
  press('button[data-p]', (b) => b.dataset.p === S.plan); press('button[data-cyc]', (b) => b.dataset.cyc === S.cyc); press('button[data-wr]', (b) => b.dataset.wr === root.dataset.wr);
  all('[data-col]').forEach((c) => c.classList.toggle('jp-on', c.dataset.col === S.plan));
  all('[data-op]').forEach((c) => { c.hidden = c.dataset.op !== S.plan; });
  all('[data-cta]').forEach((e) => { e.textContent = `מתחילים עם ${p.n}`; });
  root.querySelector('[data-end]')!.textContent = p.n;
  root.querySelector('[data-end-p] .jp-m')!.textContent = `${nis(p.m)} לחודש`; root.querySelector('[data-end-p] .jp-y')!.textContent = `${nis(p.y)} לשנה`;
  see(); links();
}
let t: number | undefined;
const say = () => { clearTimeout(t); t = window.setTimeout(() => { const p = planNow(); root.querySelector('[data-say]')!.textContent = `${p.n}, ${S.cyc === 'm' ? nis(p.m) + ' לחודש' : nis(p.y) + ' לשנה'}, לפני מע״מ. ${firmName({ plan: p.id, city: cityNow(), firm: firmIn.value })}, ${cityNow().n}.`; }, 500); };

root.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button[data-p],button[data-cyc],button[data-wr]'); if (!b) return;
  if (b.dataset.p) S.plan = b.dataset.p; else if (b.dataset.cyc) S.cyc = b.dataset.cyc === 'y' ? 'y' : 'm'; else S.write = b.dataset.wr === '1';
  draw(); if (!b.dataset.wr) say();
});
citySel.addEventListener('change', () => { see(); links(); say(); });
firmIn.addEventListener('input', () => { see(); links(); });
addEventListener('pageshow', draw); // the browser may bring back a typed name or city after "back"
draw();

// the free add form has its own page since 14.12.2026; old links to #add go there
const add = document.querySelector<HTMLElement>('[data-add-url]')?.dataset.addUrl;
if (location.hash === '#add' && add) location.replace(add);
