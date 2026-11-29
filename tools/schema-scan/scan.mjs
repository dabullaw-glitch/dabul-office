// scan.mjs (29.11.2026): reads every URL in the site map of dabullaw.co.il, and checks each page's structured data
// (JSON-LD blocks): does it parse, which types, missing fields, duplicates, noindex/canonical, broken status.
// Writes out/schema-report.json and out/schema-issues.txt. Read only, changes nothing on the site.
import fs from 'fs';
const BASE = 'https://dabullaw.co.il';
const UA = 'Mozilla/5.0 (compatible; dabul-schema-scan/1.0; +https://dabullaw.co.il)';
const get = async (u, tries = 3) => {
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(u, { headers: { 'user-agent': UA }, redirect: 'manual' }); return { status: r.status, loc: r.headers.get('location'), text: r.status === 200 ? await r.text() : '' }; }
    catch (e) { if (i === tries - 1) return { status: 0, err: String(e), text: '' }; await new Promise((s) => setTimeout(s, 1500)); }
  }
};
const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
const idx = await get(BASE + '/sitemap_index.xml');
let maps = locs(idx.text);
let urls = [];
for (const m of maps) { const r = await get(m); urls.push(...locs(r.text)); }
urls = [...new Set(urls)].filter((u) => !/\.(jpg|jpeg|png|webp|gif|pdf|mp4)$/i.test(u));
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, '&');
const types = (n) => (Array.isArray(n['@type']) ? n['@type'] : n['@type'] ? [n['@type']] : []);
const flat = (j) => { const out = []; const walk = (n, top) => { if (Array.isArray(n)) return n.forEach((x) => walk(x, top)); if (!n || typeof n !== 'object') return; if (n['@type']) out.push(n); for (const [k, v] of Object.entries(n)) if (k !== '@context' && typeof v === 'object') walk(v, false); }; walk(j['@graph'] || j, true); return out; };
const nameOf = (a) => (Array.isArray(a) ? a[0] : a) && ((Array.isArray(a) ? a[0] : a).name || (Array.isArray(a) ? a[0] : a)['@id']);
const report = [];
const issuesTxt = [];
async function scan(u) {
  const r = await get(u + (u.includes('?') ? '&' : '?') + 'dblscan=' + Date.now());
  const res = { url: u, status: r.status, issues: [], types: {} };
  if (r.status !== 200) { res.issues.push(`status ${r.status}${r.loc ? ' -> ' + r.loc : ''}`); return res; }
  const h = r.text;
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(h)) res.issues.push('noindex in a page listed in the site map');
  const can = (h.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i) || [])[1];
  if (!can) res.issues.push('no canonical');
  else if (decodeURIComponent(can).replace(/\/$/, '') !== decodeURIComponent(u).replace(/\/$/, '')) res.issues.push('canonical points elsewhere: ' + can);
  const blocks = [...h.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1].trim());
  res.blocks = blocks.length;
  if (!blocks.length) res.issues.push('no structured data at all');
  const nodes = [];
  blocks.forEach((b, i) => { try { const j = JSON.parse(b); nodes.push(...flat(j)); } catch (e) { res.issues.push(`block ${i + 1} does not parse: ${String(e).slice(0, 80)}`); } });
  for (const n of nodes) for (const t of types(n)) res.types[t] = (res.types[t] || 0) + 1;
  const top = (t) => nodes.filter((n) => types(n).includes(t));
  if ((res.types.FAQPage || 0) > 1) res.issues.push(`${res.types.FAQPage} FAQPage blocks (should be 1)`);
  if ((res.types.BreadcrumbList || 0) > 1) res.issues.push(`${res.types.BreadcrumbList} BreadcrumbList blocks`);
  for (const f of top('FAQPage')) {
    const q = [].concat(f.mainEntity || []);
    if (!q.length) res.issues.push('FAQPage without questions');
    q.forEach((x, i) => { if (!x.name || !x.acceptedAnswer || !String(x.acceptedAnswer.text || '').trim()) res.issues.push(`FAQPage question ${i + 1} missing question or answer`); });
    const names = q.map((x) => x.name); if (new Set(names).size !== names.length) res.issues.push('FAQPage has the same question twice');
  }
  for (const a of [...top('Article'), ...top('BlogPosting'), ...top('NewsArticle')].filter((a) => !a.url || decodeURIComponent(a.url).replace(/\/$/, '') === decodeURIComponent(u).replace(/\/$/, '') || a['@id']?.startsWith(u))) {
    if (!a.headline) res.issues.push('Article without headline');
    else if (String(a.headline).length > 110) res.issues.push(`Article headline longer than 110 characters (${String(a.headline).length})`);
    if (!a.image) res.issues.push('Article without image');
    if (!a.datePublished) res.issues.push('Article without datePublished');
    if (!a.author) res.issues.push('Article without author');
  }
  for (const v of top('VideoObject')) { for (const k of ['name', 'thumbnailUrl', 'uploadDate']) if (!v[k]) res.issues.push(`VideoObject "${(v.name || '').slice(0, 30)}" without ${k}`); if (!v.description) res.issues.push(`VideoObject "${(v.name || '').slice(0, 30)}" without description`); if (!v.contentUrl && !v.embedUrl) res.issues.push('VideoObject without contentUrl or embedUrl'); }
  for (const rv of top('Review')) { if (!nameOf(rv.author)) res.issues.push('Review without author name'); if (!rv.reviewRating || rv.reviewRating.ratingValue == null) res.issues.push('Review without rating'); }
  for (const ar of top('AggregateRating')) { if (ar.ratingValue == null) res.issues.push('AggregateRating without ratingValue'); if (ar.reviewCount == null && ar.ratingCount == null) res.issues.push('AggregateRating without count'); }
  for (const b of top('BreadcrumbList')) { const it = [].concat(b.itemListElement || []); if (!it.length) res.issues.push('BreadcrumbList empty'); it.forEach((x, i) => { if (x.position == null || !x.name) res.issues.push(`Breadcrumb item ${i + 1} missing position or name`); if (i < it.length - 1 && !x.item) res.issues.push(`Breadcrumb item ${i + 1} missing link`); }); }
  for (const p of top('Person')) if (!p.name && !p['@id']) res.issues.push('Person without name');
  for (const o of [...top('LegalService'), ...top('LocalBusiness'), ...top('Attorney')]) if (o.name && !o['@id']?.includes('#organization')) { if (!o.address) res.issues.push(`${types(o).join('/')} "${o.name}" without address`); }
  for (const l of top('ItemList')) if (![].concat(l.itemListElement || []).length) res.issues.push('ItemList empty');
  if (top('HowTo').length) res.issues.push('note: HowTo (Google no longer shows it, harmless)');
  // standing rules of the office: the old firm name and the word "expert" in structured data
  const all = blocks.join('\n');
  if (/דבול ושות|דבול ושות׳|DABUL & CO/i.test(decode(all))) res.issues.push('old firm name (דבול ושות׳) in structured data');
  if (/מומחה/.test(decode(all))) res.issues.push('the word מומחה in structured data');
  // ids defined twice with different names
  const byId = {}; for (const n of nodes) if (n['@id'] && n.name) { (byId[n['@id']] = byId[n['@id']] || new Set()).add(String(n.name)); }
  for (const [id, s] of Object.entries(byId)) if (s.size > 1) res.issues.push(`@id ${id} has different names: ${[...s].join(' / ')}`);
  return res;
}
let i = 0; const N = 6;
await Promise.all(Array.from({ length: N }, async () => { while (i < urls.length) { const u = urls[i++]; const r = await scan(u); report.push(r); } }));
report.sort((a, b) => a.url.localeCompare(b.url));
const typeTotals = {}; for (const r of report) for (const [t, c] of Object.entries(r.types)) typeTotals[t] = (typeTotals[t] || 0) + 1;
const issueCount = {}; for (const r of report) for (const x of r.issues) { const k = x.replace(/\d+/g, '#').replace(/"[^"]*"/g, '"…"').replace(/: .*/, ''); issueCount[k] = (issueCount[k] || 0) + 1; }
fs.mkdirSync('out', { recursive: true });
fs.writeFileSync('out/schema-report.json', JSON.stringify({ when: new Date().toISOString(), sitemaps: maps.length, pages: urls.length, typeTotals, issueCount, pagesWithIssues: report.filter((r) => r.issues.length).length, report }, null, 1));
for (const r of report) if (r.issues.length) issuesTxt.push(decodeURIComponent(r.url) + '\n  - ' + r.issues.join('\n  - '));
fs.writeFileSync('out/schema-issues.txt', issuesTxt.join('\n'));
console.log('pages', urls.length, 'with issues', report.filter((r) => r.issues.length).length);
