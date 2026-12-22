// The parts of the pricing page that change with the visitor's choices: the preview, the list of places and the order link.
// Pure functions, used twice: at build time (so the page is complete without script) and in the browser (join.ts).
export type JPlan = { id: string; n: string; m: number; y: number };
/** a city: address key, name, firms in the directory (0 = no count is printed), names of nearby cities for the examples */
export type JCity = { s: string; n: string; c: number; near: string[] };
export type JState = { plan: string; city: JCity; firm: string };

export const esc = (s: string) => String(s).replace(/[&<>"'`]/g, (c) => '&#' + c.charCodeAt(0) + ';');
export const nis = (n: number) => n.toLocaleString('en-US') + ' ₪';
const DEFAULT_NAME = 'המשרד שלכם';
export const firmName = (s: JState) => s.firm.trim().slice(0, 42) || DEFAULT_NAME;
const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]).join('');

const row = (tile: string, name: string, sub: string, btn: string, cls: string) =>
  `<div class="jp-r ${cls}"><i>${esc(tile)}</i><div><b>${esc(name)}</b><span>${esc(sub)}</span></div><em>${btn}</em></div>`;
const bar = (t: string, s: string) => `<div class="jp-tb"><span>${esc(t)}</span>${s ? `<small>${esc(s)}</small>` : ''}</div>`;

/** the picture of the site with the firm in it (decorative: its words are repeated in previewLabel) */
export function preview(s: JState): string {
  const nm = firmName(s), ini = initials(nm), c = s.city.n;
  const me = (sub: string) => row(ini, nm, sub, 'התקשרות', 'jp-me');
  const dim = (n: number) => row(String(n), `מקום ${n} בדירוג`, 'לפי ביקורות, תחום ועיר', 'לפרופיל', 'jp-dim');
  if (s.plan === 'card-upgrade') return `${bar('כרטיס המשרד', c)}<div class="jp-in"><div class="jp-prof"><div class="jp-cov"></div><div class="jp-bd"><div class="jp-lg">${esc(ini)}</div><b class="jp-pn">${esc(nm)}</b><span class="jp-ps">${esc(c)}, מקרקעין וירושה</span><div class="jp-pix"><div></div><div></div><div></div></div><div class="jp-bt"><span>התקשרות</span><span>וואטסאפ</span><span>לאתר המשרד</span></div></div></div></div>`;
  if (s.plan === 'national') return `${bar('דף הבית', 'משרדים')}<div class="jp-in">${me('מקרקעין, כל הארץ')}</div>${bar('עורך דין מקרקעין', 'כל הארץ')}<div class="jp-in">${me('בראש דף התחום הארצי')}${dim(1)}</div>`;
  const cnt = s.city.c > 1 ? `${s.city.c.toLocaleString('en-US')} משרדים בעיר` : '';
  return `${bar(`עורך דין מקרקעין ב${c}`, cnt)}<div class="jp-in">${me(`${c}, מקרקעין`)}${dim(1)}${dim(2)}</div>`;
}
export function previewLabel(s: JState): string {
  const nm = firmName(s), c = s.city.n;
  return 'תצוגה לדוגמה: ' + (s.plan === 'card-upgrade' ? `כרטיס מלא של ${nm}, ${c}` : s.plan === 'national' ? `${nm} בדף הבית ובראש הדף הארצי עורך דין מקרקעין` : `${nm} בראש הדף עורך דין מקרקעין ב${c}, מעל הדירוג`);
}
/** where the package shows the firm, as short lines */
export function places(s: JState): string[] {
  const c = s.city.n;
  if (s.plan === 'card-upgrade') return ['לוגו, תמונות, תיאור וסרטון בכרטיס', 'כפתורי טלפון, וואטסאפ ואתר', 'בלי משרדים אחרים בכרטיס שלכם'];
  if (s.plan === 'national') return ['מקום בדף הבית של האתר', 'מקום מודגש בראש דף התחום הארצי', 'כרטיס משרד מורחב'];
  if (s.plan === 'local') return [`בראש הדף ״מקרקעין ב${c}״`, 'כרטיס משרד מורחב'];
  // three combinations: nearby cities, or more areas in the same city when there is no bigger city around
  return s.city.near.length >= 2 ? [c, ...s.city.near.slice(0, 2)].map((x) => `בראש הדף ״מקרקעין ב${x}״`) : ['מקרקעין', 'ירושה', 'גירושין'].map((a) => `בראש הדף ״${a} ב${c}״`);
}
export const placesHtml = (s: JState) => places(s).map((x) => `<li>${esc(x)}</li>`).join('');

/** The address of the order page for one product. The order page reads plan, cycle=year and code today; city, write and
 *  firm_name only save typing and are ignored until it reads them. */
export function orderUrl(base: string, plan: string, o: { cycle?: 'month' | 'year' | ''; city?: string; write?: boolean; firm?: string; code?: string } = {}): string {
  const q = new URLSearchParams({ plan });
  if (o.cycle) q.set('cycle', o.cycle);
  if (o.city) q.set('city', o.city);
  if (o.write) q.set('write', '1');
  if (o.firm) q.set('firm_name', o.firm);
  if (o.code) q.set('code', o.code);
  return base + '?' + q.toString();
}
