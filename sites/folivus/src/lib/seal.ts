// "אתר מומלץ" seal that firms put on their own websites (layer 4, 7.12.2026). Plain SVG, text drawn as paths (an <img>
// cannot load fonts), right to left order from svgtext. Two shapes, each light and dark:
//  medal : a round medal with two ribbon tails, 160 x 200
//  strip : a compact horizontal strip, 248 x 60
// Dark green and brass, flat colours only, thin lines that stay crisp at small sizes.
import fs from 'node:fs';
import path from 'node:path';
import { create } from 'fontkitten';
import { line, visual } from './svgtext';
import { MARK } from './mark';
import { BRAND } from '../config/brand';

const GREEN = '#1F4B40', GREEN_D = '#163A31', INK = '#16202A', GOLD = '#E3C98F', BRASS = '#8C5A16', IVORY = '#FBFAF6';
const fonts = new Map<string, any>();
const font = (set: 'he' | 'la', w: number) => { const k = set + w; if (!fonts.has(k)) fonts.set(k, create(fs.readFileSync(path.resolve('public/fonts', `plex-${set}-${w}.woff2`)))); return fonts.get(k); };
const glyph = (c: string, w: number) => { for (const s of ['he', 'la'] as const) { const g = font(s, w).glyphForCodePoint(c.codePointAt(0)!); if (g && g.id) return g; } return font('la', w).glyphForCodePoint(32); };

/** text along a circle around (cx, cy). top: reads along the top arc, letters standing outwards; bottom: along the
 *  bottom arc, letters standing upright (tops toward the centre). r is the baseline radius. */
function arc(text: string, o: { cx: number; cy: number; r: number; size: number; w?: number; fill: string; track?: number; bottom?: boolean }) {
  const w = o.w || 600, s = o.size / 1000, tr = o.track || 0;
  const chars = visual(text); const adv = chars.map((c) => glyph(c, w).advanceWidth * s + tr);
  const total = adv.reduce((a, b) => a + b, 0) - tr;
  let x = 0, out = '';
  chars.forEach((c, i) => {
    const a = adv[i] - tr; const mid = (x + a / 2 - total / 2) / o.r; // radians from the top (or bottom) centre
    if (c !== ' ') {
      const d = glyph(c, w).path.scale(s, -s).toSVG();
      const deg = (mid * 180) / Math.PI;
      out += o.bottom
        ? `<path transform="translate(${o.cx} ${o.cy}) rotate(${(-deg).toFixed(2)}) translate(${(-a / 2).toFixed(2)} ${o.r})" d="${d}"/>`
        : `<path transform="translate(${o.cx} ${o.cy}) rotate(${deg.toFixed(2)}) translate(${(-a / 2).toFixed(2)} ${-o.r})" d="${d}"/>`;
    }
    x += adv[i];
  });
  return `<g fill="${o.fill}">${out}</g>`;
}
/** small ticks around a ring */
function ticks(cx: number, cy: number, r: number, len: number, n: number, color: string, skip: (deg: number) => boolean) {
  let d = '';
  for (let i = 0; i < n; i++) { const t = (i / n) * 360; if (skip(t)) continue; const a = (t * Math.PI) / 180; const x0 = cx + Math.sin(a) * r, y0 = cy - Math.cos(a) * r, x1 = cx + Math.sin(a) * (r - len), y1 = cy - Math.cos(a) * (r - len); d += `M${x0.toFixed(2)} ${y0.toFixed(2)}L${x1.toFixed(2)} ${y1.toFixed(2)}`; }
  return `<path d="${d}" stroke="${color}" stroke-width=".8" stroke-linecap="round"/>`;
}

export function medal(year: number, dark: boolean) {
  const W = 160, H = 200, cx = 80, cy = 80;
  const face = dark ? GREEN : IVORY, ink = dark ? '#FFFFFF' : INK, gold = dark ? GOLD : BRASS, rim = dark ? GOLD : BRASS;
  const label = `${BRAND.name}: אתר מומלץ ${year}`;
  // ribbon tails behind the medal, with a notch at the end
  const tail = (sx: number, dir: number) => { const x0 = cx + sx, x1 = x0 + dir * 22; return `<path d="M${x0 - 13} 120L${x1 - 14} 194L${x1 - 1} 184L${x1 + 12} 194L${x0 + 13} 120Z" fill="${GREEN_D}"/><path d="M${x0 - 8} 124L${x1 - 9.5} 186M${x0 + 8} 124L${x1 + 7.5} 186" stroke="${GOLD}" stroke-opacity=".7" stroke-width=".8"/>`; };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"><title>${label}</title>`
    + tail(-22, -1) + tail(22, 1)
    + `<circle cx="${cx}" cy="${cy}" r="74" fill="${face}" stroke="${rim}" stroke-width="2"/>`
    + `<circle cx="${cx}" cy="${cy}" r="69" fill="none" stroke="${rim}" stroke-width=".7"/>`
    + `<circle cx="${cx}" cy="${cy}" r="50" fill="none" stroke="${rim}" stroke-width=".7"/>`
    + ticks(cx, cy, 69, 3.2, 72, rim, (t) => t > 300 || t < 60 || (t > 120 && t < 240))
    + arc(BRAND.name, { cx, cy, r: 56, size: 13, w: 700, fill: ink, track: 1.6 })
    + arc(BRAND.domainLabel, { cx, cy, r: 63.5, size: 9.5, w: 500, fill: gold, track: 1.1, bottom: true })
    + `<g transform="translate(${cx - 9} ${cy - 40}) scale(.5625)">${MARK(gold, face)}</g>`
    + line('אתר מומלץ', { x: cx, y: cy + 1, size: 15, w: 700, fill: ink, anchor: 'center' })
    + `<path d="M${cx - 18} ${cy + 9.5}h36" stroke="${gold}" stroke-width="1"/>`
    + line(String(year), { x: cx, y: cy + 33, size: 22, w: 700, fill: gold, anchor: 'center', track: 1 })
    + `</svg>`;
}

export function strip(year: number, dark: boolean) {
  const W = 248, H = 60;
  const bg = dark ? GREEN : '#FFFFFF', ink = dark ? '#FFFFFF' : INK, gold = dark ? GOLD : BRASS, edge = dark ? GREEN : '#D9C7A0';
  const label = `${BRAND.name}: אתר מומלץ ${year}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"><title>${label}</title>`
    + `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="7" fill="${bg}" stroke="${edge}" stroke-width="1.5"/>`
    + (dark ? `<rect x="4.5" y="4.5" width="${W - 9}" height="${H - 9}" rx="4.5" fill="none" stroke="${GOLD}" stroke-opacity=".45" stroke-width=".8"/>` : '')
    // brand mark at the start (right), a hairline, then two lines of text
    + `<g transform="translate(${W - 50} 11) scale(1.19)">${MARK(dark ? GOLD : GREEN, dark ? GREEN : GOLD)}</g>`
    + `<path d="M${W - 60} 14v32" stroke="${gold}" stroke-opacity=".55" stroke-width="1"/>`
    + line(`אתר מומלץ ${year}`, { x: W - 72, y: 28, size: 16, w: 700, fill: ink, anchor: 'right' })
    + line(`${BRAND.name} · ${BRAND.domainLabel}`, { x: W - 72, y: 46, size: 11.5, w: 500, fill: gold, anchor: 'right' })
    + `</svg>`;
}
export const SEAL_VARIANTS = ['medal-dark', 'medal-light', 'strip-dark', 'strip-light'] as const;
export const sealSize = (v: string) => (v.startsWith('medal') ? { w: 160, h: 200 } : { w: 248, h: 60 });
export const drawSeal = (v: string, year: number) => (v.startsWith('medal') ? medal(year, v.endsWith('dark')) : strip(year, v.endsWith('dark')));
/** the seal year: from November the next year's seal is out */
export const sealYear = (d = new Date()) => d.getFullYear() + (d.getMonth() >= 10 ? 1 : 0);
