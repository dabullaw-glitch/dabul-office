// Designed covers for guides and sponsored articles, drawn at build time (1200 x 630, the Open Graph size).
// Dark green with brass lines, the title as vector text (svgtext: correct right to left, colons and question marks at
// the end of the Hebrew word), the area label, the brand mark and name. Each practice-area group has its own quiet
// line drawing (a building elevation for real estate, a family chart for family law, and so on) over faint map
// contour lines, the brand's "map". No gradients, no photos, no icons in circles.
import { line, wrap, measure } from './svgtext';
import { SEAL } from './mark';
import { BRAND } from '../config/brand';

export const C = { bg: '#142338', bg2: '#0E1A2B', gold: '#E3C98F', goldD: '#8C5A16', ink: '#16202A', white: '#F3F4F1', mute: '#B9C2D0', soft: '#2C4262' };
export const GROUPS = ['נדל"ן ובנייה', 'משפחה וירושה', 'עבודה וביטוח לאומי', 'נזיקין וביטוח', 'פלילי ותעבורה', 'אזרחי ומסחרי', 'עסקים ומיסים', 'מנהלי והגירה'];

/** small deterministic random from a string */
export function seeded(s: string) {
  let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
}
const r1 = (n: number) => Math.round(n * 10) / 10;

/** smooth closed curve through points (Catmull-Rom to cubic Bezier) */
function closed(pts: [number, number][]) {
  const n = pts.length; let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d + 'Z';
}

/** faint contour lines (the "map" under every cover), centred near (cx, cy) */
export function contours(seed: string, cx: number, cy: number, rings = 9, step = 34, opacity = 0.13) {
  const rnd = seeded(seed); const ph = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28]; const amp = [0.1 + rnd() * 0.08, 0.05 + rnd() * 0.05, 0.03];
  let d = '';
  for (let k = 1; k <= rings; k++) {
    const R = k * step; const pts: [number, number][] = [];
    for (let i = 0; i < 40; i++) {
      const t = (i / 40) * Math.PI * 2;
      const w = 1 + amp[0] * Math.sin(2 * t + ph[0] + k * 0.15) + amp[1] * Math.sin(3 * t + ph[1]) + amp[2] * Math.sin(5 * t + ph[2] - k * 0.2);
      pts.push([cx + Math.cos(t) * R * w * 1.25, cy + Math.sin(t) * R * w]);
    }
    d += closed(pts);
  }
  return `<path d="${d}" fill="none" stroke="${C.gold}" stroke-opacity="${opacity}" stroke-width="1.2"/>`;
}

// ---- one line drawing per group, in a 380 x 380 box ----
const S = (d: string, o = 0.75, w = 2) => `<path d="${d}" fill="none" stroke="${C.gold}" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const SL = (d: string, w = 1.5) => `<path d="${d}" fill="none" stroke="${C.mute}" stroke-opacity=".38" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const F = (d: string, o = 0.16) => `<path d="${d}" fill="${C.gold}" fill-opacity="${o}"/>`;

function building() {
  // a front elevation with windows, a lower building behind it (dashed, like a plan), ground line and a dimension line
  let w = '';
  for (let f = 0; f < 7; f++) for (let c = 0; c < 4; c++) { const x = 150 + c * 44, y = 72 + f * 38; w += `M${x} ${y}h26v22h-26z`; }
  let fl = ''; for (let f = 1; f < 8; f++) fl += `M136 ${60 + f * 38}h176`;
  let back = ''; for (let f = 0; f < 4; f++) for (let c = 0; c < 2; c++) back += `M${40 + c * 40} ${200 + f * 36}h22v20h-22z`;
  return SL('M24 186h118M24 186v150', 1.4) + `<path d="${back}" fill="none" stroke="${C.mute}" stroke-opacity=".38" stroke-width="1.3" stroke-dasharray="4 4"/>`
    + S('M136 336V52h176v284') + S('M126 52h196', 0.75, 2) + S(fl, 0.35, 1.2) + S(w, 0.6, 1.4) + F('M150 72h26v22h-26zM238 186h26v22h-26zM194 262h26v22h-26z', 0.28)
    + S('M206 336v-40h36v40', 0.75, 1.6) + S('M0 336h380', 0.6, 1.6)
    + SL('M136 360h176M136 352v16M312 352v16') + SL('M336 52v284M328 52h16M328 336h16');
}
function family() {
  // a family chart: two generations above, children below, one marriage line to a new household
  const n = (x: number, y: number, sq = false) => (sq ? `M${x - 11} ${y - 11}h22v22h-22z` : `M${x + 12} ${y}a12 12 0 1 1-24 0a12 12 0 1 1 24 0z`);
  const nodes = [n(110, 60, true), n(190, 60), n(70, 170), n(150, 170, true), n(230, 170), n(310, 170, true), n(190, 290, true), n(270, 290), n(230, 360)].join('');
  const links = 'M122 60h56M150 60v54M70 114h160M70 114v44M150 114v44M230 114v44M242 170h56M270 170v60M190 230h80M190 230v48M270 230v48M190 302v18h80v-18M230 320v28';
  return S(links, 0.55, 1.6) + S(nodes, 0.85, 2) + F(n(150, 170, true) + n(270, 290), 0.25) + SL('M20 60h50M330 290h40M20 360h150', 1.2);
}
function labor() {
  // a month sheet with marked days and a working-hours bar
  let g = ''; for (let i = 0; i <= 7; i++) g += `M${40 + i * 44} 90v220`; for (let j = 0; j <= 5; j++) g += `M40 ${90 + j * 44}h308`;
  const marks = [[1, 0], [2, 0], [3, 1], [4, 1], [0, 2], [1, 2], [2, 3], [5, 3], [6, 4], [3, 4]].map(([c, r]) => `M${44 + c * 44} ${94 + r * 44}h36v36h-36z`).join('');
  return S('M40 60h308v250H40z', 0.75, 2) + S('M84 44v32M304 44v32', 0.8, 2.2) + S(g, 0.32, 1.2) + F(marks, 0.2) + S('M88 120l8 8 16-16M220 252l8 8 16-16', 0.8, 1.8)
    + SL('M40 344h308') + S('M40 344h188', 0.85, 4);
}
function road() {
  // an intersection from above: two roads, lane marks, a crossing
  let cw = ''; for (let i = 0; i < 6; i++) cw += `M${236 + i * 12} 150v80`;
  return SL('M0 150h380M0 230h380', 1.6) + SL('M150 0v380M230 0v380', 1.6)
    + `<path d="M0 190h130M250 190h130M190 0v130M190 250v130" fill="none" stroke="${C.gold}" stroke-opacity=".6" stroke-width="2" stroke-dasharray="14 12"/>`
    + S(cw, 0.5, 5) + S('M150 150h80v80h-80z', 0.25, 1) + S('M60 166h46v24H60zM62 166l8-10h28l8 10', 0.85, 1.8)
    + S('M300 214a18 18 0 1 0 .1 0', 0.35, 1.2);
}
function print() {
  // a fingerprint: open arcs around a core
  let d = '';
  for (let k = 0; k < 11; k++) {
    const rx = 22 + k * 15, ry = 30 + k * 17, gap = 0.25 + (k % 3) * 0.12;
    const a0 = -Math.PI / 2 + gap, a1 = Math.PI * 1.5 - gap * (k % 2 ? 1.6 : 0.6);
    const p = (a: number) => [190 + rx * Math.cos(a), 200 + ry * Math.sin(a)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    d += `M${r1(x0)} ${r1(y0)}A${rx} ${ry} 0 1 1 ${r1(x1)} ${r1(y1)}`;
  }
  return S(d, 0.6, 1.8) + S('M190 170v36', 0.8, 2) + SL('M20 360h340');
}
function contract() {
  // two pages, text lines, a signature and a stamp line
  let tl = ''; for (let i = 0; i < 8; i++) tl += `M${120} ${110 + i * 24}h${i === 7 ? 120 : 180}`;
  return SL('M60 70h200v260H60z', 1.4) + S('M100 40h220v280H100z', 0.8, 2) + S(tl, 0.4, 1.4) + S('M120 80h100', 0.85, 2.4)
    + S('M126 292c14-22 22-22 18 2-3 18 10 6 18-6s14-8 12 6c-1 10 10 6 22-6', 0.85, 1.8) + S('M250 300h48', 0.4, 1.2)
    + S('M300 150l60-60M352 82l16 16-60 60-22 6 6-22z', 0.7, 1.8);
}
function ledger() {
  // a ledger grid with columns and a line chart
  let g = ''; for (let i = 0; i < 7; i++) g += `M40 ${80 + i * 40}h300`;
  const bars = [[70, 200], [120, 150], [170, 180], [220, 110], [270, 130]].map(([x, y]) => `M${x} 320V${y}h28V320`).join('');
  return SL(g, 1.1) + S('M40 60v260h300', 0.8, 2) + S(bars, 0.55, 1.6) + F('M220 320V110h28V320z', 0.2) + S('M50 260 110 190 160 214 214 130 262 150 330 84', 0.9, 2.2)
    + S('M330 84l-14 2M330 84l-2 14', 0.9, 2.2);
}
function facade() {
  // a public building: pediment, columns, steps
  let cols = ''; for (let i = 0; i < 6; i++) { const x = 70 + i * 48; cols += `M${x} 150v150M${x + 18} 150v150M${x - 4} 150h26M${x - 4} 300h26`; }
  return S('M40 140h300L190 60z', 0.85, 2) + S('M40 140h300', 0.85, 2) + S(cols, 0.55, 1.6) + S('M30 312h320M20 330h340M10 348h360', 0.7, 1.8) + SL('M190 84v30', 1.4) + SL('M150 120h80', 1.2);
}
function receipt() {
  // a receipt with a torn edge and a returned-goods arrow (consumer protection)
  let tl = ''; for (let i = 0; i < 7; i++) tl += `M126 ${100 + i * 28}h${i % 3 === 2 ? 70 : 128}`;
  let zig = 'M100 330'; for (let i = 0; i < 9; i++) zig += `l${10} ${i % 2 ? -12 : 12}l10 ${i % 2 ? 12 : -12}`;
  return S('M100 60h180v270M100 60v270', 0.8, 2) + S(zig, 0.8, 2) + S(tl, 0.4, 1.4) + S('M126 296h128', 0.85, 2.4)
    + S('M330 150a50 50 0 1 1-14-36M316 100v16h-16', 0.7, 2) + SL('M20 360h340');
}
const MOTIFS = [building, family, labor, road, print, contract, ledger, facade];
// a few areas get the drawing that fits them better than their group's
const AREA_MOTIF: Record<string, () => string> = { insolvency: ledger, enforcement: ledger, banking: ledger, consumer: receipt, 'work-accidents': road, military: facade };
export const motifFor = (group: string, area?: string) => (area && AREA_MOTIF[area]) || MOTIFS[Math.max(0, GROUPS.indexOf(group))] || contract;

/** the cover. label: small brass line above the title (e.g. "מדריך · מקרקעין"). */
export function coverSvg(o: { title: string; label: string; group: string; area?: string; seed: string; foot?: string }) {
  const W = 1200, H = 630, R = 1116, maxW = 530;
  let size = 60, lines = wrap(o.title, size, maxW, 700, 5);
  for (const s of [54, 48, 44]) { if (lines.length <= 3) break; size = s; lines = wrap(o.title, size, maxW, 700, 4); }
  const lh = Math.round(size * 1.24);
  const top = 236, block = lines.length * lh;
  const y0 = Math.min(top, 470 - block + size * 0.2);
  const label = o.label.length > 46 ? o.label.slice(0, 44) + '...' : o.label;
  const markS = 1.6, mx = R - 32 * markS, my = 524;
  const name = line(BRAND.name, { x: mx - 14, y: 562, size: 30, w: 700, fill: C.white, anchor: 'right' });
  const foot = o.foot || BRAND.domainLabel;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.title.replace(/[&<>"]/g, '')}">`
    + `<rect width="${W}" height="${H}" fill="${C.bg}"/>`
    + `<rect x="0" y="0" width="560" height="${H}" fill="${C.bg2}"/>`
    + contours(o.seed, 250, 300, 10, 32, 0.12)
    + `<g transform="translate(92 92)">${motifFor(o.group, o.area)()}</g>`
    + `<rect x="28.5" y="28.5" width="${W - 57}" height="${H - 57}" fill="none" stroke="${C.gold}" stroke-opacity=".38"/>`
    + line(label, { x: R, y: 136, size: 26, w: 600, fill: C.gold, anchor: 'right' })
    + `<rect x="${R - 64}" y="158" width="64" height="3" fill="${C.gold}"/>`
    + lines.map((l, i) => line(l, { x: R, y: y0 + i * lh + size * 0.9, size, w: 700, fill: C.white, anchor: 'right' })).join('')
    + `<path d="M620 504.5H${R}" stroke="${C.gold}" stroke-opacity=".3"/>`
    + `<g transform="translate(${mx} ${my}) scale(${markS / 7.5})">${SEAL(C.gold, C.gold, C.bg)}</g>` + name
    + line(foot, { x: 620, y: 560, size: 21, w: 500, fill: C.mute, anchor: 'left' })
    + `</svg>`;
}

/** the same picture without any text: the background of covers drawn in the page (live sponsored preview) */
export function patternSvg(group: string, seed: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${C.bg}"/>`
    + `<rect width="560" height="630" fill="${C.bg2}"/>` + contours(seed, 250, 300, 10, 32, 0.12) + `<g transform="translate(92 92)">${motifFor(group)()}</g>`
    + `<rect x="28.5" y="28.5" width="1143" height="573" fill="none" stroke="${C.gold}" stroke-opacity=".38"/></svg>`;
}
export { measure };
