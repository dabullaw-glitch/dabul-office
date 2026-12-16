// Covers of the legal news (16.12.2026, owner: "גם את התמונות של חדשות משפטיות חייב לשדרג מקצה לקצה"): 1200 x 630,
// a gold line drawing that fits the item's area on the left (lib/homeArt.ts), and on the right the kind of item, the
// court or body it comes from (the part of the headline before the colon, when there is one) and the date, with the
// brand at the bottom. Text is drawn as vector paths (svgtext) so the SVG and the PNG look the same everywhere.
import { line, wrap } from './svgtext';
import { SEAL } from './mark';
import { BRAND } from '../config/brand';
import { artBg, NEWS_ILL, newsIll } from './homeArt';
import { areas, NEWS_KIND, type News } from './data';

const C = { gold: '#E3C98F', white: '#F3F4F1', mute: '#B9C2D0', bg: '#142338' };
const dmy = (s: string) => { const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${+m[3]}.${+m[2]}.${m[1]}` : ''; };
/** the body the item comes from, when the headline starts with it ("המחוזי בתל אביב: ...") */
export function newsBody(n: News): string {
  const m = n.title.match(/^([^:]{2,40}):/);
  return m ? m[1].trim() : '';
}
export const newsCoverName = (n: News) => 'news-' + String(n.id).replace(/[^a-z0-9]/gi, '').slice(0, 12);
export function newsCoverSvg(n: News) {
  const W = 1200, H = 630, R = 1110;
  const area = areas().find((a) => n.areas.includes(a.slug));
  const kind = NEWS_KIND[n.kind] || 'עדכון';
  const big = newsBody(n) || area?.name || kind;
  let size = 58, lines = wrap(big, size, 470, 700, 3);
  if (lines.length > 2) { size = 48; lines = wrap(big, size, 470, 700, 3); }
  const lh = Math.round(size * 1.22), y0 = 300 - ((lines.length - 1) * lh) / 2;
  const label = kind + (area ? ' · ' + area.name : '');
  const ill = NEWS_ILL[newsIll(n.areas)] || NEWS_ILL.gov;
  const seed = [...String(n.id)].reduce((s, c) => s + c.charCodeAt(0), 0) % 7;
  const markS = 1.6, mx = R - 32 * markS, my = 524;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${big.replace(/[&<>"]/g, '')}">`
    + artBg('c', W, H, 600, seed)
    + `<g transform="translate(12 52) scale(1.75)">${ill}</g>`
    + `<rect x="28.5" y="28.5" width="${W - 57}" height="${H - 57}" fill="none" stroke="${C.gold}" stroke-opacity=".38"/>`
    + line(label, { x: R, y: 150, size: 28, w: 600, fill: C.gold, anchor: 'right' })
    + `<rect x="${R - 64}" y="172" width="64" height="3" fill="${C.gold}"/>`
    + lines.map((l, i) => line(l, { x: R, y: y0 + i * lh + size * 0.35, size, w: 700, fill: C.white, anchor: 'right' })).join('')
    + line(dmy(n.published), { x: R, y: y0 + (lines.length - 1) * lh + size * 0.35 + 62, size: 28, w: 500, fill: C.mute, anchor: 'right' })
    + `<path d="M640 504.5H${R}" stroke="${C.gold}" stroke-opacity=".3"/>`
    + `<g transform="translate(${mx} ${my}) scale(${markS / 7.5})">${SEAL(C.gold, C.gold, C.bg)}</g>`
    + line('חדשות ' + BRAND.name, { x: mx - 14, y: 562, size: 30, w: 700, fill: C.white, anchor: 'right' })
    + line(BRAND.domainLabel, { x: 640, y: 560, size: 21, w: 500, fill: C.mute, anchor: 'left' })
    + `</svg>`;
}
