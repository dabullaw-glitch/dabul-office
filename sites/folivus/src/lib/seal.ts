// "משרד מומלץ" seal (until 16.12.2026 "אתר מומלץ") that firms put on their own websites (layer 4). 16.12.2026: new design, see medalFace. Old design: concept 1 "רוזטה מלכותית", approved by the
// owner 7.12.2026: a serrated, pleated gold rosette with a laurel wreath on a deep green (or ivory) enamel face.
// Plain SVG, no script. Text is drawn as outlines (an <img> cannot load fonts) from the font files in
// src/assets/seal-fonts (Frank Ruhl Libre for Hebrew, Cinzel for the year and the address; both SIL OFL), right to left
// order from svgtext. Every gradient/filter id carries a prefix of its own (shape, year, theme), so several seals can
// sit inline on one page. Two shapes, each dark and light:
//  medal : the rosette with two ribbon tails, drawn on a 200 x 250 grid, shown at 160 x 200 (embed size, sealSize)
//  strip : a framed bar with the small rosette at the start (right), drawn on 390 x 130, shown at 300 x 100
import fs from 'node:fs';
import path from 'node:path';
import { create } from 'fontkitten';
import { visual } from './svgtext';
import { MARK } from './mark';
import { BRAND } from '../config/brand';

type FK = 'frank600' | 'frank700' | 'frank800' | 'cinzel700' | 'bask400' | 'bask700' | 'as600' | 'as800';
const FONT_FILE: Record<FK, string> = { frank600: 'frank-he-600', frank700: 'frank-he-700', frank800: 'frank-he-800', cinzel700: 'cinzel-la-700',
  // 16.12.2026 seal: Libre Baskerville ("LawMap", the year, the address) and Assistant (Hebrew), both SIL OFL
  bask400: 'baskerville-la-400', bask700: 'baskerville-la-700', as600: 'assistant-he-600', as800: 'assistant-he-800' };
const fonts = new Map<string, any>();
const font = (k: FK) => { if (!fonts.has(k)) fonts.set(k, create(fs.readFileSync(path.resolve('src/assets/seal-fonts', FONT_FILE[k] + '.woff2')))); return fonts.get(k); };
function glyph(c: string, k: FK) {
  const fo = font(k); const g = fo.glyphForCodePoint(c.codePointAt(0)!);
  if (g && (g.id || c === ' ')) return { g, upm: fo.unitsPerEm as number };
  throw new Error(`seal: no glyph for "${c}" in ${k}`);
}
const adv = (c: string, k: FK, size: number) => { const { g, upm } = glyph(c, k); return (g.advanceWidth * size) / upm; };
const width = (t: string, k: FK, size: number, track = 0) => { const v = visual(t); return v.reduce((a, c) => a + adv(c, k, size), 0) + track * (v.length - 1); };

// ---------- compact path output: absolute points in, short relative commands out ----------
const n1 = (v: number) => { const r = Math.round(v * 10) / 10; return (Object.is(r, -0) ? 0 : r).toString().replace(/^(-?)0\./, '$1.'); };
const f = (v: number) => (Math.round(v * 100) / 100).toString();
type Cmd = [string, number[]];
/** parses an absolute M L Q C Z path (as fontkitten and the helpers below write it) */
function parse(d: string): Cmd[] {
  const out: Cmd[] = [];
  d.replace(/([MLQCZ])([^MLQCZ]*)/g, (_m, c: string, a: string) => { out.push([c, a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []]); return ''; });
  return out;
}
/** writes commands as relative ones, rounding every absolute point first so the error never piles up */
function emit(cmds: Cmd[]) {
  let o = '', cx = 0, cy = 0, sx = 0, sy = 0, first = true;
  const num = (vals: number[]) => vals.map(n1).join(' ').replace(/ -/g, '-');
  for (const [c, a] of cmds) {
    if (c === 'Z') { o += 'z'; cx = sx; cy = sy; continue; }
    const pts = a.map((v) => Math.round(v * 10) / 10);
    const rel = pts.map((v, i) => v - (i % 2 ? cy : cx));
    if (c === 'M') { o += first ? 'M' + num(pts) : 'm' + num(rel); first = false; sx = pts[0]; sy = pts[1]; }
    else o += c.toLowerCase() + num(rel);
    cx = pts[pts.length - 2]; cy = pts[pts.length - 1];
  }
  return o;
}
const mini = (d: string) => emit(parse(d));

// ---------- text ----------
/** a text line as one path; anchor center | right */
function textD(t: string, k: FK, o: { x: number; y: number; size: number; track?: number; anchor?: 'center' | 'right' }) {
  const tr = o.track || 0, w = width(t, k, o.size, tr), cmds: Cmd[] = [];
  let x = o.anchor === 'right' ? o.x - w : o.x - w / 2;
  for (const c of visual(t)) {
    const { g, upm } = glyph(c, k); const s = o.size / upm, x0 = x;
    if (c !== ' ') for (const [cc, a] of parse(g.path.toSVG())) cmds.push([cc, a.map((v, i) => (i % 2 ? o.y - v * s : x0 + v * s))]);
    x += g.advanceWidth * s + tr;
  }
  return emit(cmds);
}
/** text along the top of a circle (letters standing outwards), r = baseline radius */
function arcD(t: string, k: FK, o: { cx: number; cy: number; r: number; size: number; track?: number }) {
  const tr = o.track || 0, chars = visual(t), a = chars.map((c) => adv(c, k, o.size));
  const total = a.reduce((p, q) => p + q, 0) + tr * (chars.length - 1);
  const cmds: Cmd[] = []; let x = 0;
  chars.forEach((c, i) => {
    if (c !== ' ') {
      const { g, upm } = glyph(c, k); const s = o.size / upm;
      const rad = (x + a[i] / 2 - total / 2) / o.r, ca = Math.cos(rad), sa = Math.sin(rad);
      for (const [cc, v] of parse(g.path.toSVG())) {
        const out: number[] = [];
        for (let j = 0; j < v.length; j += 2) { const px = v[j] * s - a[i] / 2, py = -v[j + 1] * s - o.r; out.push(o.cx + px * ca - py * sa, o.cy + px * sa + py * ca); }
        cmds.push([cc, out]);
      }
    }
    x += a[i] + tr;
  });
  return emit(cmds);
}

// ---------- geometry ----------
const P = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + Math.sin((deg * Math.PI) / 180) * r, cy - Math.cos((deg * Math.PI) / 180) * r];
const ring = (cx: number, cy: number, r1: number, r2: number) => `M${f(cx - r1)} ${f(cy)}a${f(r1)} ${f(r1)} 0 1 0 ${f(2 * r1)} 0a${f(r1)} ${f(r1)} 0 1 0 ${f(-2 * r1)} 0ZM${f(cx - r2)} ${f(cy)}a${f(r2)} ${f(r2)} 0 1 1 ${f(2 * r2)} 0a${f(r2)} ${f(r2)} 0 1 1 ${f(-2 * r2)} 0Z`;
/** serrated edge: n points between r1 (valleys) and r2 (tips) */
function serrate(cx: number, cy: number, r1: number, r2: number, n: number) { let d = ''; for (let i = 0; i < n * 2; i++) { const [x, y] = P(cx, cy, i % 2 ? r1 : r2, (i * 180) / n); d += (i ? 'L' : 'M') + x + ' ' + y; } return mini(d + 'Z'); }
/** pleated rosette wedges (alternating light and shade) */
function pleats(cx: number, cy: number, r: number, n: number) {
  let a = '', b = '';
  for (let i = 0; i < n; i++) { const [x0, y0] = P(cx, cy, r, (i * 360) / n), [x1, y1] = P(cx, cy, r, ((i + 1) * 360) / n); const w = `M${cx} ${cy}L${x0} ${y0}L${x1} ${y1}Z`; if (i % 2) a += w; else b += w; }
  return [mini(a), mini(b)];
}
/** laurel branch along a circle arc from a0 to a1 (degrees, clockwise from the top), leaves on both sides */
function laurel(cx: number, cy: number, r: number, a0: number, a1: number, o: { n: number; L: number; W: number; tilt: number }) {
  const grow = 0.35, dir = a1 > a0 ? 1 : -1; let leaves = '', stem = '';
  for (let i = 0; i <= 24; i++) { const [x, y] = P(cx, cy, r, a0 + ((a1 - a0) * i) / 24); stem += (i ? 'L' : 'M') + x + ' ' + y; }
  for (let i = 0; i < o.n; i++) {
    const t = (i + 0.6) / o.n, a = a0 + (a1 - a0) * t, sc = 1 - grow * t, [x, y] = P(cx, cy, r, a), tangent = a + 90 * dir;
    for (const side of [-1, 1]) {
      const rad = ((tangent - side * o.tilt * dir) * Math.PI) / 180, ax = Math.sin(rad), ay = -Math.cos(rad), px = -ay, py = ax, l = o.L * sc, w = o.W * sc;
      const tip = [x + ax * l, y + ay * l], m = [x + ax * l * 0.42, y + ay * l * 0.42];
      leaves += `M${x} ${y}Q${m[0] + px * w} ${m[1] + py * w} ${tip[0]} ${tip[1]}Q${m[0] - px * w} ${m[1] - py * w} ${x} ${y}Z`;
    }
  }
  const [tx, ty] = P(cx, cy, r, a1), ta = a1 + 90 * dir, tip = P(tx, ty, o.L * (1 - grow) * 0.9, ta), b1 = P(tx, ty, o.L * 0.35, ta - 22), b2 = P(tx, ty, o.L * 0.35, ta + 22);
  leaves += `M${tx} ${ty}Q${b1[0]} ${b1[1]} ${tip[0]} ${tip[1]}Q${b2[0]} ${b2[1]} ${tx} ${ty}Z`;
  return { leaves: mini(leaves), stem: mini(stem) };
}

// ---------- paint ----------
const GRAD: Record<string, string> = {
  gold: `<linearGradient id="#gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4C9"/><stop offset=".16" stop-color="#E9C66E"/><stop offset=".34" stop-color="#B0812C"/><stop offset=".5" stop-color="#F7E09A"/><stop offset=".64" stop-color="#CFA049"/><stop offset=".82" stop-color="#8A5D1B"/><stop offset="1" stop-color="#D6AF5B"/></linearGradient>`,
  goldR: `<linearGradient id="#goldR" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFF1BF"/><stop offset=".2" stop-color="#DDB45C"/><stop offset=".45" stop-color="#94671F"/><stop offset=".62" stop-color="#E7C877"/><stop offset=".85" stop-color="#A97A2A"/><stop offset="1" stop-color="#6E4A14"/></linearGradient>`,
  goldV: `<linearGradient id="#goldV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0BC"/><stop offset=".3" stop-color="#EBC871"/><stop offset=".55" stop-color="#C08F37"/><stop offset=".78" stop-color="#E5C273"/><stop offset="1" stop-color="#9A6B22"/></linearGradient>`,
  goldT: `<linearGradient id="#goldT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF2C2"/><stop offset=".45" stop-color="#EDCB78"/><stop offset=".7" stop-color="#D2A24A"/><stop offset="1" stop-color="#F2D88E"/></linearGradient>`,
  goldDk: `<linearGradient id="#goldDk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9C6E22"/><stop offset=".5" stop-color="#7A5216"/><stop offset="1" stop-color="#5E3D0E"/></linearGradient>`,
  green: `<radialGradient id="#green" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#2C4262"/><stop offset=".55" stop-color="#142338"/><stop offset="1" stop-color="#0B1624"/></radialGradient>`,
  ivory: `<radialGradient id="#ivory" cx=".42" cy=".36" r=".78"><stop offset="0" stop-color="#FFFEF9"/><stop offset=".6" stop-color="#F7F2E8"/><stop offset="1" stop-color="#E6DAC0"/></radialGradient>`,
  ribbon: `<linearGradient id="#ribbon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0E1A2B"/><stop offset=".35" stop-color="#1F3350"/><stop offset=".6" stop-color="#192B45"/><stop offset="1" stop-color="#0B1624"/></linearGradient>`,
  shade: `<linearGradient id="#shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-opacity=".55"/><stop offset=".35" stop-opacity="0"/><stop offset=".8" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-opacity=".15"/></linearGradient>`,
  panel: `<linearGradient id="#panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F3350"/><stop offset=".55" stop-color="#172840"/><stop offset="1" stop-color="#0E1A2B"/></linearGradient>`,
  panelL: `<linearGradient id="#panelL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF7"/><stop offset="1" stop-color="#F3ECDD"/></linearGradient>`,
  glint: `<radialGradient id="#glint"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#FFF8DC" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`,
  drop: `<filter id="#drop" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.6" flood-opacity=".38"/></filter>`,
  soft: `<filter id="#soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy=".8" stdDeviation=".7" flood-opacity=".45"/></filter>`,
  inset: `<filter id="#inset" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2"/><feOffset dy="1.6"/><feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="sh"/><feFlood flood-opacity=".55"/><feComposite in2="sh" operator="in"/><feComposite in2="SourceGraphic" operator="over"/></filter>`,
};
const theme = (dark: boolean) => dark
  ? { face: 'green', ink: '#FFFFFF', goldText: 'goldT', panel: 'panel', panelInk: '#FFFFFF', panelSub: '#E3D6B6' }
  : { face: 'ivory', ink: '#0E1A2B', goldText: 'goldDk', panel: 'panelL', panelInk: '#0E1A2B', panelSub: '#6B5326' };

/** one drawing: ids get the prefix p; embossed text goes to <defs> once and is painted twice with <use> (shadow + fill) */
class Pen {
  p: string; defs: string[] = []; n = 0; used = new Set<string>();
  constructor(p: string) { this.p = p; }
  u(name: string) { this.used.add(name); return `url(#${this.p}${name})`; }
  id() { return this.p + 't' + this.n++; }
  emboss(d: string, fill: string, darkO: number, off = 0.7) {
    const id = this.id(); this.defs.push(`<path id="${id}" d="${d}"/>`);
    return (darkO ? `<use href="#${id}" fill-opacity="${darkO}" transform="translate(0 ${off})"/>` : '') + `<use href="#${id}" fill="${fill}"/>`;
  }
  clip(d: string, rule = '') { const id = this.id(); this.defs.push(`<clipPath id="${id}"><path d="${d}"${rule}/></clipPath>`); return `url(#${id})`; }
  svg(w: number, h: number, vw: number, vh: number, label: string, body: string) {
    const g = Object.keys(GRAD).filter((k) => this.used.has(k)).map((k) => GRAD[k].replace('id="#', `id="${this.p}`)).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" role="img" aria-label="${label}"><title>${label}</title><defs>${g}${this.defs.join('')}</defs>${body}</svg>`;
  }
}

/** a ribbon tail from (x0,y0) to (x1,y1), width w, swallowtail notch at the end, two gold stripes */
function tail(pen: Pen, x0: number, y0: number, x1: number, y1: number, w: number, notch: number) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, h = w / 2;
  const pt = (x: number, y: number, s: number, t = 0) => [x + nx * s + ux * t, y + ny * s + uy * t];
  const poly = mini([pt(x0, y0, -h), pt(x0, y0, h), pt(x1, y1, h), pt(x1, y1, 0, -notch), pt(x1, y1, -h)].map((q, i) => (i ? 'L' : 'M') + q[0] + ' ' + q[1]).join('') + 'Z');
  const s = h - 2.6, e = notch * (1 - s / h) + 0.5;
  let st = ''; for (const sg of [-1, 1]) { const q0 = pt(x0, y0, sg * s), q1 = pt(x1, y1, sg * s, -e - 1.5); st += `M${n1(q0[0])} ${n1(q0[1])}L${n1(q1[0])} ${n1(q1[1])}`; }
  return `<path d="${poly}" fill="${pen.u('ribbon')}"/><path d="${poly}" fill="${pen.u('shade')}"/><path d="${st}" stroke="${pen.u('gold')}" stroke-width="1.3"/>`;
}
/** bevelled gold ring between r1 (outer) and r2 (inner) */
const bevel = (pen: Pen, cx: number, cy: number, r1: number, r2: number) =>
  `<path d="${ring(cx, cy, r1, r2)}" fill="${pen.u('goldR')}" fill-rule="evenodd"/><circle cx="${cx}" cy="${cy}" r="${f(r1 - 0.4)}" fill="none" stroke="#FFF6D6" stroke-opacity=".55" stroke-width=".6"/><circle cx="${cx}" cy="${cy}" r="${f(r2 + 0.3)}" fill="none" stroke="#5A3A0C" stroke-opacity=".55" stroke-width=".6"/>`;
/** a soft light spot on a rim, clipped to the rim */
function glint(pen: Pen, cx: number, cy: number, r: number, a: number, len: number, th: number, rOut: number, rIn: number) {
  const [x, y] = P(cx, cy, r, a);
  return `<g clip-path="${pen.clip(ring(cx, cy, rOut, rIn), ' clip-rule="evenodd"')}"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(len)}" ry="${f(th * 1.6)}" transform="rotate(${f(a + 90)} ${f(x)} ${f(y)})" fill="${pen.u('glint')}"/></g>`;
}
const markAt = (x: number, y: number, size: number, fg: string, ac: string) => `<g transform="translate(${f(x - size / 2)} ${f(y - size / 2)}) scale(${f(size / 32)})">${MARK(fg, ac)}</g>`;

/** the rosette. full: name on the top arc, wreath, mark, "אתר מומלץ", rule, year. small (for the strip): mark, "מומלץ", year */
function rosette(pen: Pen, cx: number, cy: number, R: number, dark: boolean, year: number, small = false) {
  const t = theme(dark), s = R / 94; let o = '';
  const edge = serrate(cx, cy, R - 7 * s, R, 72), [pa, pb] = pleats(cx, cy, R, 72);
  o += `<path d="${edge}" fill="${pen.u('gold')}" filter="${pen.u('drop')}"/>`;
  o += `<g clip-path="${pen.clip(edge)}"><path d="${pa}" fill="#fff" fill-opacity=".16"/><path d="${pb}" fill="#5A3A0C" fill-opacity=".16"/></g>`;
  o += bevel(pen, cx, cy, R - 8 * s, R - 13 * s);
  o += glint(pen, cx, cy, R - 4 * s, -48, 16 * s, 3.2 * s, R - 3 * s, R - 7 * s) + glint(pen, cx, cy, R - 10.5 * s, 132, 10 * s, 2.4 * s, R - 8 * s, R - 13 * s);
  o += `<circle cx="${cx}" cy="${cy}" r="${f(R - 13 * s)}" fill="${pen.u(t.face)}" filter="${pen.u('inset')}"/>`;
  o += `<circle cx="${cx}" cy="${cy}" r="${f(R - 17 * s)}" fill="none" stroke="${pen.u('gold')}" stroke-width="${f(0.8 * s)}"/>`;
  const markFg = dark ? '#E7C978' : '#142338', markAc = dark ? '#0E1A2B' : '#E7C978';
  if (!small) {
    // wreath from the bottom up both sides, the top stays free for the name
    const lr = R - 24 * s, lo = { n: 11, L: 14 * s, W: 5.6 * s, tilt: 30 };
    const A = laurel(cx, cy, lr, 186, 300, lo), B = laurel(cx, cy, lr, 174, 60, lo), lg = pen.u(dark ? 'goldV' : 'gold');
    o += `<path d="${A.leaves}${B.leaves}" fill="${lg}" filter="${pen.u('soft')}"/><path d="${A.stem}${B.stem}" fill="none" stroke="${lg}" stroke-width="${f(s)}"/>`;
    o += pen.emboss(arcD(BRAND.name, 'frank700', { cx, cy, r: R - 28.5 * s, size: 18.5 * s, track: 1.4 * s }), pen.u(t.goldText), dark ? 0.5 : 0.1);
    o += markAt(cx, cy - 33 * s, 19 * s, markFg, markAc);
    o += pen.emboss(textD('אתר מומלץ', 'frank800', { x: cx, y: cy + 3 * s, size: 25 * s }), t.ink, dark ? 0.5 : 0.08);
    const ry = cy + 12 * s, half = 26 * s;
    o += `<path d="M${f(cx - half)} ${f(ry)}H${f(cx - 5)}M${f(cx + 5)} ${f(ry)}H${f(cx + half)}" stroke="#D6B160" stroke-width=".9"/><path d="M${cx} ${f(ry - 2.4)}l2.4 2.4-2.4 2.4-2.4-2.4z" fill="${pen.u('gold')}"/>`;
    o += pen.emboss(textD(String(year), 'cinzel700', { x: cx, y: cy + 36 * s, size: 24 * s, track: s }), pen.u(t.goldText), dark ? 0.55 : 0.12);
  } else {
    const lr = R - 22 * s, lo = { n: 8, L: 15 * s, W: 6.2 * s, tilt: 30 };
    const A = laurel(cx, cy, lr, 192, 300, lo), B = laurel(cx, cy, lr, 168, 60, lo), lg = pen.u('goldV');
    o += `<path d="${A.leaves}${B.leaves}" fill="${lg}"/><path d="${A.stem}${B.stem}" fill="none" stroke="${lg}" stroke-width="${f(1.1 * s)}"/>`;
    o += markAt(cx, cy - 30 * s, 24 * s, markFg, markAc);
    o += pen.emboss(textD('מומלץ', 'frank800', { x: cx, y: cy + 8 * s, size: 30 * s }), t.ink, dark ? 0.5 : 0.08);
    o += pen.emboss(textD(String(year), 'cinzel700', { x: cx, y: cy + 38 * s, size: 25 * s, track: s }), pen.u(t.goldText), dark ? 0.55 : 0.12);
  }
  return o;
}

// ---------- 16.12.2026 seal: "משרד מומלץ" (owner approved sketch 4, 16.12.2026) ----------
// A gold scalloped medal with a deep navy face (or ivory, the light version), scales, "LawMap" (English, owner), the line
// "אינדקס עורכי דין בישראל", a gold banner across with "משרד מומלץ" / "על ידי אינדקס עורכי הדין", laurels, the year with
// three stars (or, in the version without a year, five stars), and LAWMAP.CO.IL along the bottom. Drawn on a 1000 x 1100
// grid (the round part alone is 1000 x 940 around the centre 500,470). All text is outlines, as above.
const SC = 500, SCY = 470;
const Q = (a: number, r: number): [number, number] => [SC + r * Math.cos((a * Math.PI) / 180), SCY + r * Math.sin((a * Math.PI) / 180)];
Object.assign(GRAD, {
  nGoldD: `<linearGradient id="#nGoldD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1d896"/><stop offset=".16" stop-color="#c79c48"/><stop offset=".34" stop-color="#7f5a1c"/><stop offset=".5" stop-color="#e6c87e"/><stop offset=".66" stop-color="#a9802f"/><stop offset=".84" stop-color="#5f4213"/><stop offset="1" stop-color="#c9a457"/></linearGradient>`,
  nGoldD2: `<linearGradient id="#nGoldD2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6c4b15"/><stop offset=".28" stop-color="#d9b968"/><stop offset=".5" stop-color="#8f6824"/><stop offset=".76" stop-color="#ecd291"/><stop offset="1" stop-color="#7a5719"/></linearGradient>`,
  nGoldV: `<linearGradient id="#nGoldV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4dfa2"/><stop offset=".45" stop-color="#d1aa58"/><stop offset=".75" stop-color="#9c7329"/><stop offset="1" stop-color="#dcbc6c"/></linearGradient>`,
  nLeaf: `<linearGradient id="#nLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecd08a"/><stop offset=".5" stop-color="#bf9442"/><stop offset="1" stop-color="#7f5a1c"/></linearGradient>`,
  nBand: `<linearGradient id="#nBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dc9c"/><stop offset=".18" stop-color="#d9b464"/><stop offset=".5" stop-color="#b38833"/><stop offset=".78" stop-color="#e2c47a"/><stop offset="1" stop-color="#7d5a1d"/></linearGradient>`,
  nBandX: `<linearGradient id="#nBandX" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-opacity=".35"/><stop offset=".14" stop-color="#fff" stop-opacity=".1"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-opacity=".35"/></linearGradient>`,
  nTail: `<linearGradient id="#nTail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c59b4a"/><stop offset=".5" stop-color="#8d6524"/><stop offset="1" stop-color="#cfad5f"/></linearGradient>`,
  nNavy: `<radialGradient id="#nNavy" cx=".5" cy=".4" r=".62"><stop offset="0" stop-color="#1c3560"/><stop offset=".55" stop-color="#11244a"/><stop offset="1" stop-color="#060f22"/></radialGradient>`,
  nIvory: `<radialGradient id="#nIvory" cx=".5" cy=".4" r=".62"><stop offset="0" stop-color="#fffdf7"/><stop offset=".6" stop-color="#f6efdf"/><stop offset="1" stop-color="#e3d5b5"/></radialGradient>`,
  nNavyR: `<linearGradient id="#nNavyR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#071329"/><stop offset=".5" stop-color="#18305a"/><stop offset="1" stop-color="#071329"/></linearGradient>`,
  nVig: `<radialGradient id="#nVig" cx=".5" cy=".5" r=".5"><stop offset=".78" stop-opacity="0"/><stop offset="1" stop-opacity=".45"/></radialGradient>`,
  nVigL: `<radialGradient id="#nVigL" cx=".5" cy=".5" r=".5"><stop offset=".8" stop-color="#7a5719" stop-opacity="0"/><stop offset="1" stop-color="#7a5719" stop-opacity=".22"/></radialGradient>`,
  nDsh: `<filter id="#nDsh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="8" stdDeviation="9" flood-opacity=".4"/></filter>`,
  nTsh: `<filter id="#nTsh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-opacity=".55"/></filter>`,
  nLsh: `<filter id="#nLsh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.2" flood-opacity=".5"/></filter>`,
});
/** text along the bottom of a circle, upright (letters stand towards the centre), r = baseline radius */
function arcBottomD(t: string, k: FK, o: { r: number; size: number; track?: number }) {
  const tr = o.track || 0, chars = visual(t), a = chars.map((c) => adv(c, k, o.size));
  const total = a.reduce((p, q) => p + q, 0) + tr * (chars.length - 1);
  const cmds: Cmd[] = []; let x = 0;
  chars.forEach((c, i) => {
    if (c !== ' ') {
      const { g, upm } = glyph(c, k); const s = o.size / upm, u = x + a[i] / 2 - total / 2, th = Math.PI / 2 - u / o.r;
      const bx = SC + o.r * Math.cos(th), by = SCY + o.r * Math.sin(th), Tx = Math.sin(th), Ty = -Math.cos(th), Ux = -Math.cos(th), Uy = -Math.sin(th);
      for (const [cc, v] of parse(g.path.toSVG())) {
        const out: number[] = [];
        for (let j = 0; j < v.length; j += 2) { const lx = v[j] * s - a[i] / 2, ly = v[j + 1] * s; out.push(bx + lx * Tx + ly * Ux, by + lx * Ty + ly * Uy); }
        cmds.push([cc, out]);
      }
    }
    x += a[i] + tr;
  });
  return { d: emit(cmds), span: total };
}
const LEAF = 'M0 0C8-9 9-23 0-38C-9-23-8-9 0 0Z';
/** a laurel branch from (x0,y0) growing towards ang (deg, 0 = up), bending by side * 8 deg a step, leaves in pairs */
function branch2(pen: Pen, x0: number, y0: number, ang: number, length: number, n: number, side: number, scale: number) {
  let o = '', x = x0, y = y0, a = ang, stem = `M${f(x0)} ${f(y0)}`;
  for (let k = 0; k < n; k++) {
    const r = (a * Math.PI) / 180, nx = x + (Math.sin(r) * length) / n, ny = y - (Math.cos(r) * length) / n, s = scale * (1 - (0.3 * k) / n);
    for (const off of [-46, 46]) o += `<path d="${LEAF}" transform="translate(${f(nx)} ${f(ny)}) rotate(${f(a + off)}) scale(${f(s)})"/>`;
    x = nx; y = ny; a += side * 8; stem += `L${f(x)} ${f(y)}`;
  }
  o += `<path d="${LEAF}" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(scale * 0.6)})"/>`;
  return `<g filter="${pen.u('nLsh')}" fill="${pen.u('nLeaf')}" stroke="#5c3f0f" stroke-width=".8" stroke-opacity=".6"><path d="${stem}" fill="none" stroke="${pen.u('nLeaf')}" stroke-width="3.2" stroke-opacity="1" stroke-linecap="round"/>${o}</g>`;
}
function star2(cx: number, cy: number, r: number) {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.4 : r; d += (i ? 'L' : 'M') + f(cx + rr * Math.cos(a)) + ' ' + f(cy + rr * Math.sin(a)); }
  return d + 'Z';
}
const SCALES = `<g fill="#G"><circle cx="0" cy="-60" r="8"/><rect x="-3.5" y="-54" width="7" height="100" rx="3"/><path d="M-82-34Q0-50 82-34L82-28Q0-44-82-28Z"/><circle cx="-82" cy="-31" r="5"/><circle cx="82" cy="-31" r="5"/><path d="M-112 16Q-82 42-52 16Z"/><path d="M52 16Q82 42 112 16Z"/><path d="M-30 56Q0 40 30 56L34 63L-34 63Z"/><rect x="-48" y="62" width="96" height="7" rx="3"/></g><path d="M-82-29L-109 16M-82-29L-55 16M82-29L55 16M82-29L109 16" stroke="#G" stroke-width="2" fill="none"/>`;
/** the round medal (no ribbon tails): everything inside the scalloped rim. year null: five stars instead of the year */
function medalFace(pen: Pen, dark: boolean, year: number | null) {
  const gold = pen.u('nGoldV'); let o = '';
  const scal = (r0: number, amp: number, n: number) => { let d = ''; for (let i = 0; i < n * 14; i++) { const a = (i / (n * 14)) * 360, [x, y] = Q(a, r0 + amp * Math.cos((a * n * Math.PI) / 180)); d += (i ? 'L' : 'M') + x + ' ' + y; } return mini(d + 'Z'); };
  o += `<path d="${scal(434, 13, 32)}" fill="${pen.u('nGoldD')}" filter="${pen.u('nDsh')}"/>`;
  o += `<path d="${scal(424, 11, 32)}" fill="none" stroke="#fbe9b4" stroke-opacity=".35" stroke-width="1.5"/>`;
  o += `<circle cx="${SC}" cy="${SCY}" r="404" fill="#4a330c"/><circle cx="${SC}" cy="${SCY}" r="401" fill="${pen.u('nGoldD2')}"/>`;
  o += `<circle cx="${SC}" cy="${SCY}" r="384" fill="none" stroke="#4a330c" stroke-width="1.5" stroke-opacity=".8"/><circle cx="${SC}" cy="${SCY}" r="372" fill="#3b2909"/>`;
  o += `<circle cx="${SC}" cy="${SCY}" r="368" fill="${pen.u(dark ? 'nNavy' : 'nIvory')}"/>`;
  let rays = ''; for (let i = 0; i < 120; i++) { const [x0, y0] = Q(i * 3, 60), [x1, y1] = Q(i * 3, 366); rays += `M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`; }
  o += `<path d="${rays}" stroke="${dark ? '#fff' : '#7a5719'}" stroke-opacity="${dark ? '.035' : '.05'}" stroke-width="1.2"/>`;
  o += `<circle cx="${SC}" cy="${SCY}" r="368" fill="${pen.u(dark ? 'nVig' : 'nVigL')}"/>`;
  o += `<circle cx="${SC}" cy="${SCY}" r="354" fill="none" stroke="${gold}" stroke-width="1.6"/><circle cx="${SC}" cy="${SCY}" r="346" fill="none" stroke="${gold}" stroke-width="3.2" stroke-dasharray=".1 9" stroke-linecap="round" opacity=".9"/>`;
  o += `<g transform="translate(${SC} 196) scale(.74)" filter="${pen.u('nTsh')}">${SCALES.replace(/#G/g, gold)}</g>`;
  // "LawMap" centred (owner, 16.12.2026), the map pin at the top right of the word
  const ink = dark ? '#f4ecda' : '#12284a';
  o += pen.emboss(textD('LawMap', 'bask400', { x: SC, y: 348, size: 96, track: 1 }), ink, dark ? 0.55 : 0.12, 2);
  o += `<g transform="translate(736 252) scale(.6)" filter="${pen.u('nTsh')}"><path d="M0 0C-16 0-27 12-27 27C-27 46 0 70 0 70C0 70 27 46 27 27C27 12 16 0 0 0Z" fill="${gold}"/><circle cx="0" cy="27" r="9.5" fill="${dark ? '#11244a' : '#f6efdf'}"/></g>`;
  o += `<path d="M314 388H342M658 388H686" stroke="${gold}" stroke-width="2"/>`;
  o += `<path d="${textD('אינדקס עורכי דין בישראל', 'as600', { x: SC, y: 398, size: 29, track: 0.5 })}" fill="${dark ? '#e0c88e' : '#6e5320'}"/>`;
  o += branch2(pen, 258, 398, -24, 116, 5, -1, 0.88) + branch2(pen, 742, 398, 24, 116, 5, 1, 0.88);
  // the banner
  const bx0 = 118, bx1 = 882, by = 416, bh = 142, sag = 24;
  const band = `M${bx0} ${by}Q${SC} ${by + sag} ${bx1} ${by}L${bx1} ${by + bh}Q${SC} ${by + bh + sag} ${bx0} ${by + bh}Z`;
  let b = `<path d="M${bx0 + 36} ${by + 38}L28 ${by + 58}L74 ${by + 120}L34 ${by + 184}L${bx0 + 66} ${by + 176}Z" fill="${pen.u('nTail')}" stroke="#5f4213" stroke-width="1.5"/>`;
  b += `<path d="M${bx1 - 36} ${by + 38}L972 ${by + 58}L926 ${by + 120}L966 ${by + 184}L${bx1 - 66} ${by + 176}Z" fill="${pen.u('nTail')}" stroke="#5f4213" stroke-width="1.5"/>`;
  b += `<path d="M44 ${by + 66}L${bx0 + 30} ${by + 60}M52 ${by + 170}L${bx0 + 40} ${by + 166}M956 ${by + 66}L${bx1 - 30} ${by + 60}M948 ${by + 170}L${bx1 - 40} ${by + 166}" stroke="#f3dc9c" stroke-opacity=".35" stroke-width="1.2"/>`;
  b += `<path d="M${bx0} ${by + bh}L${bx0 + 66} ${by + 176}L${bx0 + 66} ${by + bh + 10}Z" fill="#3b2909"/><path d="M${bx1} ${by + bh}L${bx1 - 66} ${by + 176}L${bx1 - 66} ${by + bh + 10}Z" fill="#3b2909"/>`;
  b += `<path d="${band}" fill="${pen.u('nBand')}" stroke="#5f4213" stroke-width="1.6"/><path d="${band}" fill="${pen.u('nBandX')}"/>`;
  b += `<path d="M${bx0 + 10} ${by + 10}Q${SC} ${by + sag + 10} ${bx1 - 10} ${by + 10}" fill="none" stroke="#fbeab8" stroke-width="1.6" stroke-opacity=".75"/>`;
  b += `<path d="M${bx0 + 10} ${by + bh - 9}Q${SC} ${by + bh + sag - 9} ${bx1 - 10} ${by + bh - 9}" fill="none" stroke="#5f4213" stroke-width="1.6" stroke-opacity=".8"/>`;
  o += `<g filter="${pen.u('nDsh')}">${b}</g>`;
  const hl = (d: string, fill: string) => { const id = pen.id(); pen.defs.push(`<path id="${id}" d="${d}"/>`); return `<use href="#${id}" fill="#f8e7b0" fill-opacity=".75" transform="translate(0 1.4)"/><use href="#${id}" fill="${fill}"/>`; };
  o += hl(textD('משרד מומלץ', 'as800', { x: SC, y: by + 86, size: 86 }), '#0e1b33');
  o += hl(textD('על ידי אינדקס עורכי הדין', 'as600', { x: SC, y: by + 126, size: 30, track: 0.5 }), '#1a2640');
  o += branch2(pen, 398, 716, -74, 104, 5, 1, 0.76) + branch2(pen, 602, 716, 74, 104, 5, -1, 0.76);
  const stars = year == null
    ? star2(408, 692, 14) + star2(454, 682, 18) + star2(500, 676, 23) + star2(546, 682, 18) + star2(592, 692, 14)
    : star2(464, 728, 11) + star2(500, 724, 14) + star2(536, 728, 11);
  const yearInk = dark ? pen.u('nGoldV') : pen.u('goldDk');
  o += `<g filter="${pen.u('nTsh')}">${year == null ? '' : `<path d="${textD(String(year), 'bask700', { x: SC, y: 690, size: 76, track: 2 })}" fill="${yearInk}"/>`}<path d="${stars}" fill="${gold}"/></g>`;
  // the address along the bottom, a small gold diamond at each end
  const addr = arcBottomD(BRAND.domainLabel.toUpperCase(), 'bask400', { r: 334, size: 31, track: 6 });
  const half = (addr.span / 2 / 334) * (180 / Math.PI) + 3.2;
  let dm = ''; for (const a of [90 + half, 90 - half]) { const [x, y] = Q(a, 322); dm += `<path d="M0-7L4.2 0 0 7-4.2 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a - 90)})"/>`; }
  o += `<g filter="${pen.u('nTsh')}" fill="${dark ? gold : pen.u('goldDk')}"><path d="${addr.d}"/>${dm}</g>`;
  return o;
}
const RIBBONS = (pen: Pen) => `<g filter="${pen.u('nDsh')}"><path d="M318 800L222 1048L296 1012L332 1086L430 834Z" fill="${pen.u('nNavyR')}" stroke="${pen.u('nGoldD')}" stroke-width="6" stroke-linejoin="round"/><path d="M682 800L778 1048L704 1012L668 1086L570 834Z" fill="${pen.u('nNavyR')}" stroke="${pen.u('nGoldD')}" stroke-width="6" stroke-linejoin="round"/><path d="M330 846L252 1036M670 846L748 1036" stroke="#b8924a" stroke-opacity=".55" stroke-width="1.6"/><path d="M406 846L330 1040M594 846L670 1040" stroke="#b8924a" stroke-opacity=".35" stroke-width="1.2"/></g>`;

const label = (year: number | null) => `${BRAND.name}: משרד מומלץ${year == null ? '' : ' ' + year}`;
const pre = (shape: string, year: number | null, dark: boolean) => `lm${shape}${year == null ? 'n' : year % 100}${dark ? 'd' : 'l'}-`;

/** the medal with its two ribbon tails. year null: the version without a year (owner, 16.12.2026) */
export function medal(year: number | null, dark: boolean) {
  const pen = new Pen(pre('m', year, dark)), z = sealSize('medal');
  return pen.svg(z.w, z.h, 1000, 1100, label(year), RIBBONS(pen) + medalFace(pen, dark, year));
}

export function strip(year: number | null, dark: boolean) {
  const pen = new Pen(pre('s', year, dark)), t = theme(dark), z = sealSize('strip');
  let o = `<rect x="6" y="15" width="318" height="100" rx="9" fill="${pen.u(t.panel)}" filter="${pen.u('drop')}"/>`;
  o += `<rect x="6" y="15" width="318" height="100" rx="9" fill="none" stroke="${pen.u('gold')}" stroke-width="2"/>`;
  o += `<rect x="11.5" y="20.5" width="307" height="89" rx="5.5" fill="none" stroke="${pen.u('gold')}" stroke-width=".7" stroke-opacity=".8"/>`;
  // text block, right aligned next to the medal: "משרד מומלץ", "LawMap", the address (16.12.2026 design)
  const right = 244, left = 22, l1 = 'משרד מומלץ באינדקס עורכי הדין' /* the year is on the medal; the Hebrew font has no digits */, l3 = BRAND.domainLabel.toUpperCase();
  const s1 = Math.min(17, (right - left) / width(l1, 'as600', 1));
  o += `<path d="${textD(l1, 'as600', { x: right, y: 38, size: s1, anchor: 'right' })}" fill="${t.panelInk}"/>`;
  o += pen.emboss(textD('LawMap', 'bask400', { x: right, y: 80, size: 40, anchor: 'right', track: 0.4 }), pen.u(dark ? 'goldT' : 'goldDk'), dark ? 0.5 : 0.12, 0.9);
  const w3 = width(l3, 'bask400', 10.5, 1.8);
  o += `<path d="${textD(l3, 'bask400', { x: right, y: 103, size: 10.5, anchor: 'right', track: 1.8 })}" fill="${t.panelSub}"/>`;
  o += `<path d="M${f(right - w3 - 8)} 99.5H${f(right - w3 - 60)}" stroke="#C9A04A"/>`;
  // the round medal, small, at the start (right); its own grid is 1000 wide around 500,470, radius ~447
  o += `<g transform="translate(${f(318 - 0.142 * 500)} ${f(65 - 0.142 * 470)}) scale(.142)">${medalFace(pen, true, year)}</g>`;
  return pen.svg(z.w, z.h, 390, 130, label(year), o);
}
export const SEAL_VARIANTS = ['medal-dark', 'medal-light', 'strip-dark', 'strip-light'] as const;
/** the size a seal is shown at: the width/height of the SVG itself and of the embed code */
export function sealSize(v: string) { return v.startsWith('medal') ? { w: 160, h: 176 } : { w: 300, h: 100 }; } // medal 1000 x 1100 grid (16.12.2026)
export const drawSeal = (v: string, year: number | null) => (v.startsWith('medal') ? medal(year, v.endsWith('dark')) : strip(year, v.endsWith('dark')));
/** the seal year: from November the next year's seal is out */
// 7.12.2026: from November the seal moves to next year, except while this year's "נבחרי השנה" list exists and is not
// published yet: then it waits for the publication (pass the rank cycles; sealYearNow() in lib/data does it).
export const sealYear = (d = new Date(), cycles: { year: number; phase: string }[] = []) => {
  const y = d.getFullYear(); if (d.getMonth() < 10) return y;
  const c = cycles.find((x) => x.year === y);
  return c && c.phase !== 'published' ? y : y + 1;
};
