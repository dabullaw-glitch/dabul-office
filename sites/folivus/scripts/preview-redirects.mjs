// After launch: the GitHub Pages preview (…github.io/dabul-office/folivus/) must not compete with the real site.
// GitHub Pages cannot send server redirects, so every preview page becomes a small page that sends the visitor (and
// search engines, which treat an instant refresh as a permanent redirect) to the same address on the live domain.
//   node sites/folivus/scripts/preview-redirects.mjs <preview folder> <https://domain>
// Run by the workflow only when launch.json has live: true.
import fs from 'node:fs';
import path from 'node:path';

const [dir, origin] = process.argv.slice(2);
if (!dir || !/^https:\/\/[a-z0-9.-]+$/.test(origin || '')) { console.error('usage: preview-redirects.mjs <folder> <https://domain>'); process.exit(1); }
const root = path.resolve(dir);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
let n = 0;
function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) { walk(p); continue; }
    const rel = path.relative(root, p).split(path.sep).join('/');
    if (f.name.endsWith('.html')) {
      const page = rel === 'index.html' ? '' : rel === '404.html' ? '' : rel.replace(/index\.html$/, '');
      const to = new URL(encodeURI('/' + page), origin).href;
      const title = (fs.readFileSync(p, 'utf8').match(/<title>([^<]*)<\/title>/) || [])[1] || '';
      fs.writeFileSync(p, `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><title>${title}</title>` +
        `<meta name="robots" content="noindex"><link rel="canonical" href="${esc(to)}"><meta http-equiv="refresh" content="0; url=${esc(to)}">` +
        `<script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script></head>` +
        `<body><p>האתר עבר לכתובת קבועה: <a href="${esc(to)}">${esc(to)}</a></p></body></html>\n`);
      n++;
    } else if (/^(sitemap\.xml|sitemaps\/|llms(-full)?\.txt|rss\.xml|robots\.txt)/.test(rel)) {
      fs.rmSync(p); // the live site has its own; the preview must not offer a second set of addresses
    }
  }
}
walk(root);
console.log(`[preview-redirects] ${n} pages now point to ${origin}`);
