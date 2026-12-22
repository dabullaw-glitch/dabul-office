// One-off: draws public/favicon.svg, public/icon-512.png and public/og/default.png (1200 x 630) from the logo (src/lib/logo.ts).
// Run from sites/folivus: node --experimental-strip-types scripts/brand-images.mts
import fs from 'node:fs';
import sharp from 'sharp';
import { line } from '../src/lib/svgtext.ts';
import { barAt, icon, LOGO_ON_DARK } from '../src/lib/logo.ts';
const NAVY = '#142338', GOLD = '#D9B46A', PAPER = '#F3F4F1', SOFT = '#B9C2D0';
const W = 1200, H = 630, R = W - 110;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
  + `<rect width="${W}" height="${H}" fill="${NAVY}"/>`
  + `<rect x="30" y="30" width="${W - 60}" height="${H - 60}" fill="none" stroke="${GOLD}" stroke-opacity=".45" stroke-width="1.5"/>`
  + barAt(R, 118, 190, ...LOGO_ON_DARK)
  + `<rect x="${R - 90}" y="352" width="90" height="3" fill="${GOLD}"/>`
  + line('המדריך לעורכי דין בישראל', { x: R, y: 432, size: 50, w: 700, fill: PAPER })
  + line('עורכי דין לפי תחום ועיר, מדריכים בשפה פשוטה, מחשבונים ומחוללי מסמכים', { x: R, y: 494, size: 29, w: 400, fill: SOFT })
  + `</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og/default.png');
fs.writeFileSync('public/favicon.svg', icon() + '\n');
await sharp(Buffer.from(icon(0).replace('<svg ', '<svg width="512" height="512" '))).png({ compressionLevel: 9 }).toFile('public/icon-512.png');
console.log('ok');
