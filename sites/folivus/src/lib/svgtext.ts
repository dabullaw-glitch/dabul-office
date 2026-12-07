// Text as vector paths, for images made at build time (article covers, Open Graph images, the seals firms embed).
// An <img> SVG cannot load the site's fonts and an image converter has no Hebrew shaping, so the text is drawn from
// the font files themselves (public/fonts, IBM Plex Sans Hebrew) and every image looks the same everywhere.
// Direction: a small right to left layout. Hebrew and punctuation run right to left; numbers and Latin words stay
// left to right inside the line, so "2027", "1,500" and "lawmap.co.il" read correctly and a colon or a question
// mark lands at the end of the Hebrew word it follows (the left side in a right to left line).
import fs from 'node:fs';
import path from 'node:path';
import { create } from 'fontkitten';

type W = 400 | 500 | 600 | 700;
const cache = new Map<string, any>();
function font(set: 'he' | 'la', w: W) {
  const k = set + w;
  if (!cache.has(k)) cache.set(k, create(fs.readFileSync(path.resolve('public/fonts', `plex-${set}-${w}.woff2`))));
  return cache.get(k);
}
const isHe = (c: string) => /[֐-׿יִ-ﭏ]/.test(c);
const isL = (c: string) => /[A-Za-z0-9]/.test(c);
const MIRROR: Record<string, string> = { '(': ')', ')': '(', '[': ']', ']': '[', '<': '>', '>': '<', '{': '}', '}': '{', '«': '»', '»': '«' };

/** splits a logical line into runs and returns the characters in visual order (left to right) */
export function visual(text: string): string[] {
  const ch = [...text];
  const dir = ch.map((c) => (isHe(c) ? 'R' : isL(c) ? 'L' : 'N'));
  // a neutral between two left to right characters joins them (1,500 / 10:30 / co.il / "Tama 38"), and % or ₪
  // right after a number stays with it
  for (let i = 0; i < ch.length; i++) {
    if (dir[i] !== 'N') continue;
    let a = i - 1; while (a >= 0 && dir[a] === 'N') a--;
    let b = i; while (b < ch.length && dir[b] === 'N') b++;
    const single = b - i === 1 && i - a === 1;
    if (a >= 0 && b < ch.length && dir[a] === 'L' && dir[b] === 'L' && (single || /^[ .,:/-]+$/.test(ch.slice(a + 1, b).join('')))) dir[i] = 'L';
    else if (a >= 0 && dir[a] === 'L' && /[%]/.test(ch[i])) dir[i] = 'L';
    else dir[i] = 'R';
  }
  const runs: { d: string; c: string[] }[] = [];
  ch.forEach((c, i) => { const last = runs[runs.length - 1]; if (last && last.d === dir[i]) last.c.push(c); else runs.push({ d: dir[i], c: [c] }); });
  const out: string[] = [];
  for (const r of runs.reverse()) out.push(...(r.d === 'L' ? r.c : r.c.slice().reverse().map((c) => MIRROR[c] || c)));
  return out;
}

function glyph(c: string, w: W) {
  for (const set of ['he', 'la'] as const) { const g = font(set, w).glyphForCodePoint(c.codePointAt(0)!); if (g && g.id) return g; }
  return font('la', w).glyphForCodePoint(32);
}
/** width of a line in px */
export function measure(text: string, size: number, w: W = 700, track = 0) {
  return [...text].reduce((s, c) => s + glyph(c, w).advanceWidth, 0) * (size / 1000) + track * Math.max(0, [...text].length - 1);
}
/** greedy word wrap in logical order; returns at most maxLines lines (the last one ends with an ellipsis if cut) */
export function wrap(text: string, size: number, maxWidth: number, w: W = 700, maxLines = 4): string[] {
  const words = String(text).replace(/\s+/g, ' ').trim().split(' ');
  const lines: string[] = []; let cur = '';
  for (const word of words) {
    const t = cur ? cur + ' ' + word : word;
    if (measure(t, size, w) <= maxWidth || !cur) cur = t; else { lines.push(cur); cur = word; }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) { const keep = lines.slice(0, maxLines); keep[maxLines - 1] = keep[maxLines - 1].replace(/[\s,.:;?!]*$/, '') + '...'; return keep; }
  return lines;
}
/** one line as an SVG path. anchor: where x is (right edge, center or left edge of the line) */
export function line(text: string, o: { x: number; y: number; size: number; w?: W; fill: string; anchor?: 'right' | 'center' | 'left'; track?: number; opacity?: number }) {
  const w = o.w || 700, s = o.size / 1000, track = o.track || 0;
  const width = measure(text, o.size, w, track);
  let x = o.anchor === 'left' ? o.x : o.anchor === 'center' ? o.x - width / 2 : o.x - width;
  let d = '';
  for (const c of visual(text)) {
    const g = glyph(c, w);
    if (c !== ' ') d += g.path.scale(s, -s).translate(x, o.y).toSVG();
    x += g.advanceWidth * s + track;
  }
  return d ? `<path d="${d}" fill="${o.fill}"${o.opacity != null ? ` fill-opacity="${o.opacity}"` : ''}/>` : '';
}
/** several lines, one under the other */
export function block(lines: string[], o: { x: number; y: number; size: number; lh: number; w?: W; fill: string; anchor?: 'right' | 'center' | 'left' }) {
  return lines.map((l, i) => line(l, { ...o, y: o.y + i * o.lh })).join('');
}
