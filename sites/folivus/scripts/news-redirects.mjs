// After the build: turn dist/news-moved.json (old news address -> readable one) into permanent redirects in dist/_redirects
// (Cloudflare Pages), then remove the json so it is not published. Addresses are written percent-encoded.
import fs from 'node:fs';
import path from 'node:path';
const src = path.resolve('dist/news-moved.json');
if (!fs.existsSync(src)) process.exit(0);
const base = (process.env.BASE || '/').replace(/\/$/, '');
const rows = JSON.parse(fs.readFileSync(src, 'utf8'));
fs.unlinkSync(src);
const enc = (p) => encodeURI(decodeURI((p.startsWith('/') ? '' : base + '/') + p));
const lines = rows.map(([from, to]) => `${enc(from)} ${enc(to)} 301`);
if (lines.length) fs.appendFileSync(path.resolve('dist/_redirects'), lines.join('\n') + '\n');
console.log(`[news-redirects] ${lines.length} old news addresses redirect to readable ones`);
