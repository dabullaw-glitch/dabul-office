// One-off: draws public/og/default.png (1200 x 630) and public/icon-512.png from the brand mark and name.
// Run from sites/folivus: node --experimental-strip-types scripts/brand-images.mts
import sharp from 'sharp';
import { line } from '../src/lib/svgtext.ts';
import { MARK } from '../src/lib/mark.ts';
import { BRAND } from '../src/config/brand.ts';
const GREEN = '#1F4B40', GOLD = '#E3C98F', PAPER = '#F3F4F1', SOFT = '#C9D6D0';
const W = 1200, H = 630, R = W - 110;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
  + `<rect width="${W}" height="${H}" fill="${GREEN}"/>`
  + `<rect x="30" y="30" width="${W - 60}" height="${H - 60}" fill="none" stroke="${GOLD}" stroke-opacity=".45" stroke-width="1.5"/>`
  + `<g transform="translate(${R - 150} 150) scale(4.7)">${MARK(GOLD, GREEN)}</g>`
  + line(BRAND.name, { x: R - 186, y: 268, size: 118, w: 700, fill: PAPER })
  + `<rect x="${R - 90}" y="350" width="90" height="3" fill="${GOLD}"/>`
  + line('מדריך עורכי הדין והמידע המשפטי בישראל', { x: R, y: 430, size: 44, w: 600, fill: PAPER })
  + line('עורכי דין לפי תחום ועיר, מדריכים בשפה פשוטה, מחשבונים ומחוללי מסמכים', { x: R, y: 492, size: 29, w: 400, fill: SOFT })
  + `</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og/default.png');
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" fill="${PAPER}"/><g transform="translate(64 60) scale(12)">${MARK(GREEN, GOLD)}</g></svg>`;
await sharp(Buffer.from(icon)).png({ compressionLevel: 9 }).toFile('public/icon-512.png');
console.log('ok');
