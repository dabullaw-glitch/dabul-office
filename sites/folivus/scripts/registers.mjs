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
const clean = (s) => String(s ?? '').replace(/~/g, '״').replace(/\s+/g, ' ').trim();
const firstLetter = (s) => { const c = clean(s).replace(/[^0-9A-Za-zא-ת]/g, '')[0] || ''; const h = FINAL[c] || c; return LETTERS.indexOf(h); };

const REGS = [
  { k: 'companies', rid: 'f004176c-b85f-4542-8901-7b3176f9a054', id: 'מספר חברה', name: 'שם חברה', city: 'שם עיר', active: ['סטטוס חברה', 'פעילה'], date: 'תאריך התאגדות', bucket: 10000,
    full: ['מספר חברה', 'שם חברה', 'שם באנגלית', 'סוג תאגיד', 'סטטוס חברה', 'תת סטטוס', 'תאור חברה', 'מטרת החברה', 'תאריך התאגדות', 'חברה ממשלתית', 'מגבלות', 'מפרה', 'שנה אחרונה של דוח שנתי (שהוגש)', 'שם עיר', 'שם רחוב', 'מספר בית', 'מיקוד'] },
  { k: 'amutot', rid: 'be5b7935-3922-45d4-9638-08871b17ec95', id: 'מספר עמותה', name: 'שם עמותה בעברית', city: 'כתובת - ישוב', active: ['סטטוס עמותה', 'רשומה'], date: 'תאריך רישום עמותה', bucket: 10000,
    full: ['מספר עמותה', 'שם עמותה בעברית', 'שם עמותה באנגלית', 'סטטוס עמותה', 'תאריך רישום עמותה', 'כתובת - ישוב', 'כתובת - רחוב', 'כתובת - מספר דירה', 'כתובת - מיקוד', 'מטרות עמותה', 'סיווג פעילות ענפי', 'תחום פעילות משני', 'איזורי פעילות', 'מחזור כספי (הכנסות)', 'שנת דיווח דוח כספי אחרון', 'כמות עובדים', 'כמות מתנדבים'] },
  { k: 'brokers', rid: 'a0f56034-88db-4132-8803-854bcdb01ca1', id: 'מס רשיון', name: 'שם המתווך', city: 'עיר מגורים', extra: 'מס רשיון' },
  { k: 'appraisers', rid: '8540534a-eccd-4568-a677-652d589ed172', id: 'מספר רשיון', name: 'שם שמאי', city: 'עיר', extra: 'מספר רשיון' },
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

async function download(rid, k) {
  if (process.env.REG_LOCAL) return fs.readFileSync(path.join(process.env.REG_LOCAL, k + '.csv'), 'utf8'); // tests only
  const urls = [`https://data.gov.il/datastore/dump/${rid}?bom=true`, `https://data.gov.il/datastore/dump/${rid}`];
  let last = '';
  for (const u of urls) {
    for (let a = 0; a < 3; a++) {
      try {
        const r = await fetch(u, { headers: { 'user-agent': 'lawmap.co.il daily register build (once a day)' } });
        if (r.ok) { const t = await r.text(); if (t.length > 100 && !/^\s*</.test(t)) return t; last = 'not csv'; }
        else last = 'status ' + r.status;
      } catch (e) { last = String(e.message || e); }
      await new Promise((res) => setTimeout(res, 15000 * (a + 1)));
    }
  }
  throw new Error(last);
}

const gz = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, zlib.gzipSync(JSON.stringify(data), { level: 9 })); };
const parseDate = (s) => { const m = String(s || '').match(/^(\d{2})\/(\d{2})\/(\d{4})/); return m ? +(m[3] + m[2] + m[1]) : 0; };

async function build(R) {
  const rows = parseCSV(await download(R.rid, R.k));
  const hdr = rows.shift().map((h) => h.trim());
  const ix = (n) => hdr.indexOf(n);
  for (const n of [R.id, R.name, R.city, ...(R.full || []), ...(R.active ? [R.active[0]] : []), ...(R.extra ? [R.extra] : [])]) if (ix(n) < 0) throw new Error('missing column ' + n);
  let recs = rows.filter((r) => r.length >= hdr.length - 1 && r[ix(R.id)]);
  const all = recs.length;
  if (R.active) recs = recs.filter((r) => clean(r[ix(R.active[0])]) === R.active[1]);
  if (recs.length < 100) throw new Error('too few rows ' + recs.length);
  const dir = path.join(OUT, R.k);
  fs.rmSync(dir, { recursive: true, force: true });
  // list row: [id, name, city, extra]
  const list = recs.map((r) => [clean(r[ix(R.id)]), clean(r[ix(R.name)]), clean(r[ix(R.city)]), R.extra ? clean(r[ix(R.extra)]) : '', R.date ? parseDate(r[ix(R.date)]) : 0, r]);
  list.sort((a, b) => coll.compare(a[1], b[1]) || a[0].localeCompare(b[0]));
  const letters = {};
  for (let i = 0, L = 0; i < list.length && L < LETTERS.length; i++) { const f = firstLetter(list[i][1]); while (L < LETTERS.length && f >= L) { letters[LETTERS[L]] = i; L++; } }
  const firsts = [];
  for (let c = 0; c * CHUNK < list.length; c++) { const part = list.slice(c * CHUNK, (c + 1) * CHUNK); firsts.push(part[0][1]); gz(path.join(dir, 'az', c + '.json.gz'), part.map((x) => x.slice(0, 4))); }
  // cities
  const byCity = new Map();
  for (const x of list) { if (!x[2]) continue; if (!byCity.has(x[2])) byCity.set(x[2], []); byCity.get(x[2]).push(x); }
  const cities = [];
  [...byCity.entries()].filter(([, v]) => v.length >= MIN_CITY).sort((a, b) => b[1].length - a[1].length).forEach(([name, v], ci) => {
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
    for (const x of list) { const b = Math.floor(Number(x[0]) / R.bucket); if (!buckets.has(b)) buckets.set(b, {}); buckets.get(b)[x[0]] = R.full.map((n) => clean(x[5][ix(n)])); }
    for (const [b, obj] of buckets) gz(path.join(dir, 'id', b + '.json.gz'), obj);
  }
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
for (const R of REGS) {
  try { console.log('register', JSON.stringify(await build(R))); }
  catch (e) { console.log('register FAILED', R.k, e.message); failed.push(R.k); }
  await new Promise((res) => setTimeout(res, 5000)); // gentle: one download, then a pause
}
fs.writeFileSync(path.join(OUT, 'failed.txt'), failed.join('\n'));

// Sitemaps for search engines: one child sitemap per 45,000 addresses, added to the existing sitemap index.
// Run with --sitemaps after the files exist (also when yesterday's files were kept).
export function sitemaps(distDir, site) {
  const SEG = { companies: 'חברות', amutot: 'עמותות', brokers: 'מתווכי-מקרקעין', appraisers: 'שמאי-מקרקעין', notaries: 'מאגר-הנוטריונים' };
  const loc = (p) => site.replace(/\/$/, '') + '/' + p.split('/').map(encodeURIComponent).join('/');
  const entries = [];
  for (const [k, seg] of Object.entries(SEG)) {
    const mf = path.join(distDir, '_reg', k, 'meta.json');
    if (!fs.existsSync(mf)) continue;
    const m = JSON.parse(fs.readFileSync(mf, 'utf8'));
    const day = String(m.at || '').slice(0, 10);
    const urls = [seg + '/', seg + '/א-ב/', ...m.cities.map(([c]) => seg + '/עיר/' + c + '/')];
    if (m.fields) { for (let c = 0; c < m.chunks; c++) for (const x of JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(distDir, '_reg', k, 'az', c + '.json.gz'))))) urls.push(seg + '/' + x[0] + '/'); }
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
