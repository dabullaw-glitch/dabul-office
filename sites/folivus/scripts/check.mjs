// Post-build guard. Fails the build if the output has: em/en dashes, our own superlatives, the word "expert",
// any mention of a specific law office or its owner, a hardcoded domain, or wording that presents paid slots as
// recommendations. Hebrew has no \b, so word edges are checked by hand.
import fs from 'node:fs';
import path from 'node:path';
const dist = path.resolve('dist');
const H = '[\\u0590-\\u05FF]';
const rules = [
  [/[–—]/, 'en/em dash'],
  [new RegExp(`(^|[^\\u0590-\\u05FF])הכי(?=[^\\u0590-\\u05FF]|$)`), '"הכי"'],
  [/הטוב ביותר|הטובים ביותר/, '"הטוב ביותר"'],
  [/מומח/, '"מומחה"'],
  [/עורכי דין מומלצים|עורך דין מומלץ/, 'paid slots called recommended'],
  // 17.12.2026: was /דבול|dabul|יקיר|yakir/i, which also caught other lawyers whose first name is Yakir (e.g. a Beer Sheva firm)
  [/דבול|dabul/i, 'law office / owner mention'],
  [/folivus\.com/i, 'hardcoded domain (domain comes from launch.json / SITE_URL)'],
];
let bad = 0;
function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (/\.(html|xml|txt|js|css|json)$/.test(f.name)) {
      // the preview copy lives under the repo's GitHub Pages address; that is hosting, not content
      const t = fs.readFileSync(p, 'utf8').replace(/https?:\/\/dabullaw-glitch\.github\.io/g, '').replace(/\/dabul-office\//g, '/')
        // the owner's own firm is listed like any other firm (owner's decision, 6.12.2026): its card data is allowed;
        // any other mention (articles, guides, site texts) still fails the build
        .replace(/יקיר דבול - משרד עורכי דין/g, '')
        // the accessibility coordinator, named in the accessibility statement (owner decision 7.12.2026)
        .replace(/עו״ד יקיר דבול/g, '').replace(/yakir-dabul-law/g, '').replace(/https?:\/\/(www\.)?dabullaw\.co\.il\/?/g, '').replace(/dabullaw\.co\.il/g, '')
        .replace(/<span>יקיר<\/span><i><\/i><span>דבול<\/span>/g, '').replace(/"m":\["יקיר","דבול"\]/g, '')
        // another lawyer whose family name is "בן יקיר" (e.g. עו"ד טלי בן יקיר, Raanana) is a different firm, not the owner
        .replace(/בן[ -]יקיר/g, '').replace(/ben-yakir/gi, '');
      for (const [re, name] of rules) {
        const m = t.match(re);
        if (m) { bad++; if (bad < 40) console.error(`[check] ${name} in ${path.relative(dist, p)}: ...${t.slice(Math.max(0, m.index - 50), m.index + 50).replace(/\s+/g, ' ')}...`); }
      }
    }
  }
}
walk(dist);

// ---------- SEO guards ----------
// Fatal (they guard what search engines see): every page has a title, a description and a canonical address; every
// address in the sitemaps is a real page; in a live build no sitemap address is noindex or points its canonical elsewhere.
// Warnings (printed, never fail the build): titles that are long or repeated, pages without exactly one H1, the old
// working name, and words the Bar's advertising rules avoid ("חינם").
const LIVE = process.env.PREVIEW === '0';
const BASE = process.env.BASE ?? '/dabul-office/folivus/';
const warn = [];
const pages = new Map(); // site path ("" for home) -> { title, desc, canonical, robots, h1 }
function html(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) html(p);
    else if (f.name.endsWith('.html')) {
      const t = fs.readFileSync(p, 'utf8');
      const rel = path.relative(dist, p).split(path.sep).join('/');
      const key = rel === 'index.html' ? '' : rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
      const attr = (re) => { const m = t.match(re); return m ? m[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'") : ''; };
      pages.set(key, {
        title: attr(/<title>([^<]*)<\/title>/), desc: attr(/<meta name="description" content="([^"]*)"/),
        canonical: attr(/<link rel="canonical" href="([^"]*)"/), robots: attr(/<meta name="robots" content="([^"]*)"/),
        h1: (t.match(/<h1[\s>]/g) || []).length,
        // leftovers that must never reach a page: content link placeholders and "awaiting the owner" markers
        raw: (t.match(/\[\[(?:tool|area|article|court|city|page):[^\]]*\]\]|\[ממתי[^\]]*\]/) || [''])[0],
      });
    }
  }
}
html(dist);
let seoBad = 0;
const fail = (msg) => { seoBad++; if (seoBad < 40) console.error('[check:seo] ' + msg); };
for (const [k, pg] of pages) {
  const where = '/' + k;
  if (!pg.title) fail(`no <title> in ${where}`);
  if (!pg.desc) fail(`no meta description in ${where}`);
  if (!pg.canonical && k !== '404.html') fail(`no canonical in ${where}`);
  if (pg.raw) fail(`raw placeholder ${pg.raw} in ${where}`);
  if (pg.h1 !== 1) warn.push(`${pg.h1} H1 tags in ${where}`);
  if (pg.title.length > 60 && (!LIVE || !/noindex/.test(pg.robots))) warn.push(`title over 60 characters (${pg.title.length}) in ${where}`);
}
const seen = new Map();
for (const [k, pg] of pages) if (!/noindex/.test(pg.robots) || !LIVE) { if (seen.has(pg.title)) warn.push(`same title on /${k} and /${seen.get(pg.title)}`); else seen.set(pg.title, k); }
const smDir = path.join(dist, 'sitemaps');
let smCount = 0;
if (fs.existsSync(smDir)) for (const f of fs.readdirSync(smDir)) {
  for (const m of fs.readFileSync(path.join(smDir, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    smCount++;
    const loc = m[1].replace(/&amp;/g, '&');
    let p = decodeURI(new URL(loc).pathname);
    if (!p.startsWith(BASE)) { fail(`sitemap ${f}: ${loc} is outside the site base ${BASE}`); continue; }
    p = p.slice(BASE.length);
    const pg = pages.get(p);
    if (!pg) { fail(`sitemap ${f}: ${p || '/'} is not a built page`); continue; }
    if (LIVE && /noindex/.test(pg.robots)) fail(`sitemap ${f}: ${p} is noindex`);
    if (LIVE && pg.canonical && pg.canonical !== loc) fail(`sitemap ${f}: canonical of ${p} is ${pg.canonical}`);
  }
}
for (const f of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt']) if (!fs.existsSync(path.join(dist, f))) fail(`missing ${f}`);
if (LIVE) {
  const rb = fs.existsSync(path.join(dist, 'robots.txt')) ? fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8') : '';
  if (/^Disallow:\s*\/\s*$/m.test(rb)) fail('robots.txt closes the whole live site');
  const home = pages.get('');
  if (home && /noindex/.test(home.robots)) fail('the home page is noindex in a live build');
}
// entity and wording (warnings): the old working name, and "חינם" (avoided in ads under the Bar's rules)
function words(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) words(p);
    else if (/\.(html|txt|xml)$/.test(f.name)) {
      const t = fs.readFileSync(p, 'utf8').replace(/\/dabul-office\/folivus\//g, '/');
      if (/פוליבוס|Folivus/.test(t)) warn.push(`old working name in /${path.relative(dist, p)}`);
      if (/חינם|חינמי/.test(t)) warn.push(`"חינם" in /${path.relative(dist, p)}`);
    }
  }
}
words(dist);
if (warn.length) {
  const byKind = new Map();
  for (const w of warn) { const k = w.replace(/ in \/.*$| on \/.*$|\(\d+\)/g, ''); byKind.set(k, [...(byKind.get(k) || []), w]); }
  for (const [k, list] of byKind) console.warn(`[check:seo] warning: ${k}: ${list.length} page(s), e.g. ${list.slice(0, 3).map((x) => x.replace(/^.* (in|on) /, '')).join(' | ')}`);
}
bad += seoBad;
if (bad) { console.error(`[check] ${bad} problem(s)`); process.exit(1); }
console.log(`[check] ok: no dashes, superlatives, forbidden words, office mentions or hardcoded domain; SEO: ${pages.size} pages, ${smCount} sitemap addresses checked${LIVE ? ' (live rules)' : ''}`);
