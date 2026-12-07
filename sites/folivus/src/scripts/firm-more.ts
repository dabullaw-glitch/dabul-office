// Long firm lists: the first rows are in the page, the rest wait in a <template> (not part of the page's DOM) and come in
// 30 at a time with the "הצגת עוד" button. Filtering, sorting and a map pin that points to a waiting row bring in all of them.
export const STEP = 30;
const tpl = (id: string) => document.querySelector<HTMLTemplateElement>(`template[data-more="${id}"]`);
const btn = (id: string) => document.querySelector<HTMLButtonElement>(`[data-more-btn="${id}"]`);
function sync(id: string) {
  const t = tpl(id), b = btn(id); if (!b) return;
  const left = t ? t.content.querySelectorAll('.fr').length : 0;
  b.hidden = left === 0;
  const n = b.querySelector('[data-more-n]'); if (n) n.textContent = left === 1 ? 'משרד אחד' : `${left} משרדים`;
}
/** move up to n waiting rows (all when n is omitted) into the list; returns the first row that came in */
export function expand(id: string, n = Infinity): HTMLElement | null {
  const list = document.getElementById(id), t = tpl(id); if (!list || !t) return null;
  const rows = Array.from(t.content.querySelectorAll<HTMLElement>('.fr')).slice(0, n);
  rows.forEach((r) => list.appendChild(r));
  sync(id);
  return rows[0] || null;
}
export function initMore() {
  document.querySelectorAll<HTMLButtonElement>('[data-more-btn]').forEach((b) => {
    if (b.dataset.ready) return; b.dataset.ready = '1';
    const id = b.dataset.moreBtn!;
    b.addEventListener('click', () => { const first = expand(id, STEP); first?.querySelector<HTMLElement>('a')?.focus(); });
    sync(id);
  });
  // a map pin (or any #fr-... link) to a row that is still waiting
  const reveal = (hash: string) => {
    if (!/^#fr-/.test(hash) || document.getElementById(decodeURIComponent(hash.slice(1)))) return;
    document.querySelectorAll<HTMLTemplateElement>('template[data-more]').forEach((t) => expand(t.dataset.more!));
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  };
  document.addEventListener('click', (e) => { const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#fr-"]'); if (a) reveal(a.getAttribute('href')!); }, true);
  if (location.hash) reveal(location.hash);
}
