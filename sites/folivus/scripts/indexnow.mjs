// IndexNow (Bing, Yandex, Seznam, Naver and others share it): tells search engines right away which pages are new or
// changed, so they do not wait for the next crawl. Runs only for the live site (launch.json live: true).
//   node scripts/indexnow.mjs plan    after the production build: writes the key file into dist/ (it is published with
//                                     the site) and lists the addresses whose sitemap entry is new or has a new lastmod,
//                                     compared with the sitemaps that are online now (first launch: every address)
//   node scripts/indexnow.mjs submit  after the site is published: sends that list (up to 10,000 per request)
// The key is not a secret (it must be readable at /indexnow-key.txt); it is derived from the domain so nothing is stored.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const cfg = JSON.parse(fs.readFileSync(path.resolve('launch.json'), 'utf8'));
const domain = String(cfg.domain || '');
const mode = process.argv[2];
if (!domain || cfg.live !== true) { console.log('[indexnow] the site is not live: nothing to do'); process.exit(0); }
const origin = 'https://' + domain;
const key = crypto.createHash('sha256').update('indexnow:' + domain).digest('hex').slice(0, 32);
const keyFile = 'indexnow-key.txt';
const list = path.resolve('../../indexnow-urls.txt'); // outside dist, never published

const locs = (xml) => [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)].map((m) => [m[1].replace(/&amp;/g, '&'), m[2] || '']);
async function get(u) { try { const r = await fetch(u, { headers: { 'user-agent': 'site-build' } }); return r.ok ? await r.text() : ''; } catch { return ''; } }

if (mode === 'plan') {
  fs.writeFileSync(path.resolve('dist', keyFile), key);
  const dir = path.resolve('dist/sitemaps');
  const now = new Map();
  for (const f of fs.readdirSync(dir).filter((f) => !f.startsWith('reg-'))) for (const [u, m] of locs(fs.readFileSync(path.join(dir, f), 'utf8'))) now.set(u, m);
  const before = new Map();
  const idx = await get(origin + '/sitemap.xml');
  for (const sm of [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !u.includes('/sitemaps/reg-'))) for (const [u, m] of locs(await get(sm))) before.set(u, m);
  // indexnow-all.flag (one build only): send every address, e.g. on launch day when the pages were online but hidden
  if (fs.existsSync(path.resolve('indexnow-all.flag'))) { console.log('[indexnow] indexnow-all.flag: sending every address'); before.clear(); }
  const changed = [...now].filter(([u, m]) => !before.has(u) || before.get(u) !== m).map(([u]) => u);
  // pages that left the sitemaps are reported too, so engines re-check them (they now answer 404 or noindex)
  const gone = before.size ? [...before.keys()].filter((u) => !now.has(u)) : [];
  fs.writeFileSync(list, [...changed, ...gone].join('\n'));
  console.log(`[indexnow] ${changed.length} new or changed, ${gone.length} removed (online before: ${before.size})`);
} else if (mode === 'submit') {
  const urls = fs.existsSync(list) ? fs.readFileSync(list, 'utf8').split('\n').filter(Boolean) : [];
  if (!urls.length) { console.log('[indexnow] nothing changed'); process.exit(0); }
  if ((await get(`${origin}/${keyFile}`)).trim() !== key) { console.warn('[indexnow] key file is not online yet: skipped this time'); process.exit(0); }
  for (let i = 0; i < urls.length; i += 10000) {
    const r = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: domain, key, keyLocation: `${origin}/${keyFile}`, urlList: urls.slice(i, i + 10000) }),
    }).catch((e) => ({ status: 'error ' + e }));
    console.log(`[indexnow] sent ${Math.min(10000, urls.length - i)} addresses: ${r.status}`);
  }
} else {
  console.error('usage: node scripts/indexnow.mjs plan|submit'); process.exit(1);
}
