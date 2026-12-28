// "מאגרי מידע" data (20.12.2026, owner approved). Once per production build: download each official register from
// data.gov.il in ONE request per register (the full CSV), and write small gzip files under dist/_reg/<register>/ that the
// Pages function functions/[[path]].js reads to build the pages. Nothing goes to a database. Live per-page calls to the
// government API were tried first and data.gov.il blocks bursts of requests (403), so pages never call it.
// Usage: node scripts/registers.mjs <outDir>   (exit 0 even when one register fails: the workflow keeps yesterday's files)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const OUT = path.resolve(process.argv[2] || 'dist/_reg');
const CHUNK = 1000;          // rows per alphabetical or city file
const MIN_CITY = 30;         // a city gets its own pages from this many rows
const coll = new Intl.Collator('he', { ignorePunctuation: true, sensitivity: 'base', numeric: true });
const LETTERS = 'אבגדהוזחטיכלמנסעפצקרשת'.split('');
const FINAL = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
const strip = (s) => { const t = String(s ?? ''); const m = t.match(/href="(?:mailto:)?([^"]+)"/); return clean(m ? m[1] : t.replace(/<[^>]*>/g, '')); };
const clean = (s) => String(s ?? '').replace(/~/g, '״').replace(/\s+/g, ' ').trim();
const firstLetter = (s) => { const c = clean(s).replace(/[^0-9A-Za-zא-ת]/g, '')[0] || ''; const h = FINAL[c] || c; return LETTERS.indexOf(h); };

const REGS = [
  { k: 'companies', rid: 'f004176c-b85f-4542-8901-7b3176f9a054', id: 'מספר חברה', name: 'שם חברה', city: 'שם עיר', active: ['סטטוס חברה', 'פעילה'], date: 'תאריך התאגדות', bucket: 10000,
    full: ['מספר חברה', 'שם חברה', 'שם באנגלית', 'סוג תאגיד', 'סטטוס חברה', 'תת סטטוס', 'תאור חברה', 'מטרת החברה', 'תאריך התאגדות', 'חברה ממשלתית', 'מגבלות', 'מפרה', 'שנה אחרונה של דוח שנתי (שהוגש)', 'שם עיר', 'שם רחוב', 'מספר בית', 'מיקוד'] },
  { k: 'amutot', rid: 'be5b7935-3922-45d4-9638-08871b17ec95', id: 'מספר עמותה', name: 'שם עמותה בעברית', city: 'כתובת - ישוב', active: ['סטטוס עמותה', 'רשומה'], date: 'תאריך רישום עמותה', bucket: 10000,
    full: ['מספר עמותה', 'שם עמותה בעברית', 'שם עמותה באנגלית', 'סטטוס עמותה', 'תאריך רישום עמותה', 'כתובת - ישוב', 'כתובת - רחוב', 'כתובת - מספר דירה', 'כתובת - מיקוד', 'מטרות עמותה', 'סיווג פעילות ענפי', 'תחום פעילות משני', 'איזורי פעילות', 'מחזור כספי (הכנסות)', 'שנת דיווח דוח כספי אחרון', 'כמות עובדים', 'כמות מתנדבים'] },
  { k: 'brokers', rid: 'a0f56034-88db-4132-8803-854bcdb01ca1', id: 'מס רשיון', name: 'שם המתווך', city: 'עיר מגורים', extra: 'מס רשיון' },
  { k: 'appraisers', rid: '8540534a-eccd-4568-a677-652d589ed172', id: 'מספר רשיון', name: 'שם שמאי', city: 'עיר', extra: 'מספר רשיון' },
  // 20.12.2026 owner: diplomatic missions (Ministry of Foreign Affairs open data, updated daily)
  { k: 'embassies', rid: '95ce3d91-34fb-42d2-bcb7-fefdf54cee42', id: 'k_ntz', name: 'shem_mdn', city: 'maamad', extra: 'shem_ntz', minGroup: 1, minRows: 50, bucket: 100000,
    display: (r) => clean(`${r.maamad || ''} ${r.shem_mdn || ''}`), full: ['shem_mdn', 'shem_ntz', 'maamad', 'address', 'tel', 'fax'] },
  { k: 'missions', rid: '4d1ce6f0-08d9-4294-a7ae-aae1b29bb769', id: 'k_ntz', name: 'shem_ntz', city: 'ybsht', extra: 'shem_mdn', minGroup: 1, minRows: 50, bucket: 100000,
    display: (r) => clean(`${r.maamad || 'נציגות'} ישראל ב${r.shem_ntz || ''}`), full: ['shem_mdn', 'shem_ntz', 'maamad', 'ybsht', 'Address', 'tel', 'fax', 'Kabala', 'Atar', 'email', 'visa_to_mdn', 'visa_to_Israel'] },
  { k: 'notaries', rid: '3ead5fae-3513-46f8-a458-959ea3e035ae', id: 'מספר תיק רשיון', name: 'שם', city: 'ישוב', extra: 'שפות' },
];

// RFC 4180 CSV parser (quoted fields, doubled quotes, newlines inside quotes)
function parseCSV(text) {
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const rows = []; let row = []; let f = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; continue; }
    if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  return rows;
}

// data.gov.il blocks plain file downloads from servers (403) and blocks bursts of API calls, so the register is read
// through the official API in pages of 32,000 rows, one call every few seconds (about 30 calls a day for all registers).
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));
async function call(params) {
  const u = 'https://data.gov.il/api/3/action/datastore_search?' + new URLSearchParams(params).toString();
  let last = '';
  for (let a = 0; a < 4; a++) {
    try {
      const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; lawmap.co.il daily register update)', accept: 'application/json' } });
      if (r.ok) { const j = await r.json(); if (j.success) return j.result; last = 'not success'; } else last = 'status ' + r.status;
    } catch (e) { last = String(e.message || e); }
    await sleep(20000 * (a + 1));
  }
  throw new Error(last);
}
async function fetchAll(R) {
  if (process.env.REG_LOCAL) { // tests only: a CSV file per register
    const rows = parseCSV(fs.readFileSync(path.join(process.env.REG_LOCAL, R.k + '.csv'), 'utf8')); const h = rows.shift().map((x) => x.trim());
    return rows.filter((r) => r.length >= h.length - 1).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]])));
  }
  const fields = [...new Set([R.id, R.name, R.city, ...(R.full || []), ...(R.active ? [R.active[0]] : []), ...(R.extra ? [R.extra] : []), ...(R.date ? [R.date] : []), ...(R.more || [])])];
  const out = []; const LIM = 32000;
  for (let off = 0; ; off += LIM) {
    const p = { resource_id: R.rid, limit: String(LIM), offset: String(off), sort: '_id asc', fields: fields.join(',') };
    if (R.active) p.filters = JSON.stringify({ [R.active[0]]: R.active[1] });
    const res = await call(p);
    out.push(...(res.records || []));
    if (!res.records || res.records.length < LIM || out.length >= res.total) break;
    await sleep(6000);
  }
  return out;
}

const gz = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, zlib.gzipSync(JSON.stringify(data), { level: 9 })); };
const parseDate = (s) => { const m = String(s || '').match(/^(\d{2})\/(\d{2})\/(\d{4})/); return m ? +(m[3] + m[2] + m[1]) : 0; };

async function build(R) {
  let recs = (await fetchAll(R)).filter((r) => r[R.id] !== undefined && r[R.id] !== null && r[R.id] !== '');
  if (recs.length && R.name in recs[0] === false && !R.display) throw new Error('missing field ' + R.name);
  const all = recs.length;
  if (R.active) recs = recs.filter((r) => clean(r[R.active[0]]) === R.active[1]);
  const v = (r, n) => r[n];
  if (recs.length < (process.env.REG_MIN ? +process.env.REG_MIN : (R.minRows || 100))) throw new Error('too few rows ' + recs.length);
  const dir = path.join(OUT, R.k);
  fs.rmSync(dir, { recursive: true, force: true });
  // list row: [id, name, city, extra]
  const list = recs.map((r) => [clean(v(r, R.id)), R.display ? R.display(r) : clean(v(r, R.name)), clean(v(r, R.city)), R.extra ? clean(v(r, R.extra)) : '', R.date ? parseDate(v(r, R.date)) : 0, r]);
  list.sort((a, b) => coll.compare(a[1], b[1]) || a[0].localeCompare(b[0]));
  const letters = {};
  for (let i = 0, L = 0; i < list.length && L < LETTERS.length; i++) { const f = firstLetter(list[i][1]); while (L < LETTERS.length && f >= L) { letters[LETTERS[L]] = i; L++; } }
  const firsts = [];
  for (let c = 0; c * CHUNK < list.length; c++) { const part = list.slice(c * CHUNK, (c + 1) * CHUNK); firsts.push(part[0][1]); gz(path.join(dir, 'az', c + '.json.gz'), part.map((x) => x.slice(0, 4))); }
  // cities
  const byCity = new Map();
  for (const x of list) { if (!x[2]) continue; if (!byCity.has(x[2])) byCity.set(x[2], []); byCity.get(x[2]).push(x); }
  const cities = [];
  [...byCity.entries()].filter(([, g]) => g.length >= (R.minGroup || MIN_CITY)).sort((a, b) => b[1].length - a[1].length).forEach(([name, v], ci) => {
    cities.push([name, v.length]);
    for (let c = 0; c * CHUNK < v.length; c++) gz(path.join(dir, 'city', ci + '-' + c + '.json.gz'), v.slice(c * CHUNK, (c + 1) * CHUNK).map((x) => x.slice(0, 4)));
  });
  // newest (by registration date, then by number)
  if (R.date) {
    const nw = [...list].sort((a, b) => b[4] - a[4] || Number(b[0]) - Number(a[0])).slice(0, 2000).map((x) => [...x.slice(0, 4), x[4]]);
    gz(path.join(dir, 'new.json.gz'), nw);
  }
  // full records by id bucket (registers with a page per record)
  if (R.full) {
    const buckets = new Map();
    for (const x of list) { const b = Math.floor(Number(x[0]) / R.bucket); if (!buckets.has(b)) buckets.set(b, {}); buckets.get(b)[x[0]] = R.full.map((n) => strip(x[5][n])); }
    for (const [b, obj] of buckets) gz(path.join(dir, 'id', b + '.json.gz'), obj);
  }
  fs.mkdirSync(dir, { recursive: true });
  const meta = { k: R.k, at: new Date().toISOString(), total: list.length, all, chunk: CHUNK, chunks: firsts.length, letters, firsts, cities, fields: R.full || null, bucket: R.bucket || null };
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(meta));
  return { k: R.k, total: list.length, all, cities: cities.length };
}

let failed = [];
if (process.argv.includes('--sitemaps')) {
  const n = sitemaps(path.dirname(OUT), process.env.SITE_URL || 'https://lawmap.co.il');
  console.log('register sitemaps:', n);
  process.exit(0);
}
fs.mkdirSync(OUT, { recursive: true });
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' });
for (const R of REGS) {
  // once a day: a register already built today (kept from the live site) is not downloaded again
  try { const m = JSON.parse(fs.readFileSync(path.join(OUT, R.k, 'meta.json'), 'utf8')); if (new Date(m.at).toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' }) === today && !process.env.REG_FORCE) { console.log('register', R.k, 'already updated today'); continue; } } catch {}
  try { console.log('register', JSON.stringify(await build(R))); }
  catch (e) { console.log('register FAILED', R.k, e.message); failed.push(R.k); }
  await sleep(6000); // gentle: a pause between registers
}
fs.writeFileSync(path.join(OUT, 'failed.txt'), failed.join('\n'));

// Sitemaps for search engines: one child sitemap per 45,000 addresses, added to the existing sitemap index.
// Run with --sitemaps after the files exist (also when yesterday's files were kept).
function rich(fields, a) {
  const v = (n) => clean(a[fields.indexOf(n)]), d = v('תאור חברה');
  return [v('שם רחוב') && v('שם עיר'), v('שם באנגלית'), v('שנה אחרונה של דוח שנתי (שהוגש)'), v('מפרה') || v('תת סטטוס') || v('מגבלות') !== 'מוגבלת' || v('סוג תאגיד') !== 'ישראלית חברה פרטית', d && d !== 'לעסוק בכל עיסוק חוקי' && d !== 'כל עיסוק חוקי'].filter(Boolean).length;
}
export function sitemaps(distDir, site) {
  const SEG = { companies: 'חברות', amutot: 'עמותות', brokers: 'מתווכי-מקרקעין', appraisers: 'שמאי-מקרקעין', notaries: 'מאגר-הנוטריונים', embassies: 'שגרירויות-בישראל', missions: 'שגרירויות-ישראל' };
  const GW = { embassies: 'סוג', missions: 'יבשת' };
  const loc = (p) => site.replace(/\/$/, '') + '/' + p.split('/').map(encodeURIComponent).join('/');
  const entries = [];
  for (const [k, seg] of Object.entries(SEG)) {
    const mf = path.join(distDir, '_reg', k, 'meta.json');
    if (!fs.existsSync(mf)) continue;
    const m = JSON.parse(fs.readFileSync(mf, 'utf8'));
    const day = String(m.at || '').slice(0, 10);
    const urls = [seg + '/', seg + '/א-ב/', ...m.cities.map(([c]) => seg + '/' + (GW[k] || 'עיר') + '/' + c + '/')];
    // 29.12.2026 (owner approved): a company with almost no information is not offered to search engines (richness() in public/reg/app.js)
    const skip = new Set();
    if (k === 'companies' && m.fields) for (const f of fs.readdirSync(path.join(distDir, '_reg', k, 'id'))) for (const [id, a] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(distDir, '_reg', k, 'id', f)))))) if (rich(m.fields, a) < 2) skip.add(id);
    if (skip.size) console.log('companies without real information, left out of the sitemap:', skip.size);
    if (m.fields) { for (let c = 0; c < m.chunks; c++) for (const x of JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(distDir, '_reg', k, 'az', c + '.json.gz'))))) if (!skip.has(String(x[0]))) urls.push(seg + '/' + x[0] + '/'); }
    for (let i = 0; i * 45000 < urls.length; i++) {
      const name = `reg-${k}-${i + 1}.xml`;
      const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.slice(i * 45000, (i + 1) * 45000).map((u) => `<url><loc>${loc(u).replace(/&/g, '&amp;')}</loc><lastmod>${day}</lastmod></url>`).join('\n') + '\n</urlset>\n';
      fs.mkdirSync(path.join(distDir, 'sitemaps'), { recursive: true });
      fs.writeFileSync(path.join(distDir, 'sitemaps', name), body);
      entries.push(`  <sitemap><loc>${site.replace(/\/$/, '')}/sitemaps/${name}</loc><lastmod>${day}</lastmod></sitemap>`);
    }
  }
  const idx = path.join(distDir, 'sitemap.xml');
  if (entries.length && fs.existsSync(idx)) fs.writeFileSync(idx, fs.readFileSync(idx, 'utf8').replace('</sitemapindex>', entries.join('\n') + '\n</sitemapindex>'));
  return entries.length;
}
console.log('registers done; failed:', failed.join(',') || 'none');
