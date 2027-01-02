// "מאגרי מידע" (20.12.2026; 21.12.2026: no Cloudflare Functions any more). The register pages are static: every
// register page is the template /_tpl-reg/ (served for /<register>/* by a rewrite in _redirects, written by the build),
// and this script builds the page in the browser from the small gzip files /_reg/<register>/ that the production build
// writes once a day from the official open data of data.gov.il (scripts/registers.mjs). Nothing here runs on a server,
// so there is no daily request limit and no cost. The hub page of each register is also written as real HTML at build
// time (scripts/reg-hubs.mjs runs this same file in Node), so search engines read it without running scripts.
// Owner's rule: free only ("אני לא רוצה לשלם"), and nothing may touch the office site or the office system.

const API = 'https://data.gov.il/api/3/action/datastore_search';
const SITE = 'https://lawmap.co.il';
const PER = 50;
const LETTERS = 'אבגדהוזחטיכלמנסעפצקרשת'.split('');

const REG = {
  'חברות': {
    k: 'companies', rid: 'f004176c-b85f-4542-8901-7b3176f9a054', id: 'מספר חברה', name: 'שם חברה', city: 'שם עיר',
    active: { 'סטטוס חברה': 'פעילה' }, detail: true,
    title: 'חברות בע״מ בישראל', one: 'חברה', many: 'חברות', activeWord: 'פעילות',
    lead: (t) => `${fmt(t)} חברות פעילות במרשם החברות. הרשימה מתעדכנת כל יום מהמידע הפתוח של רשם החברות, כולל החברות החדשות.`,
    searchLabel: 'חיפוש לפי שם חברה או מספר חברה', ph: 'לדוגמה: טריקוד, או 517450383',
    source: 'מאגר החברות של רשם החברות, משרד המשפטים, שמתפרסם כמידע פתוח',
    lawyer: { href: '/עורך-דין-חברות/', t: 'מחפשים עורך דין לענייני חברות?', d: 'הקמת חברה, הסכם מייסדים, פירוק או סכסוך בין שותפים.', a: 'עורכי דין לדיני חברות' },
  },
  'עמותות': {
    k: 'amutot', rid: 'be5b7935-3922-45d4-9638-08871b17ec95', id: 'מספר עמותה', name: 'שם עמותה בעברית', city: 'כתובת - ישוב',
    active: { 'סטטוס עמותה': 'רשומה' }, detail: true,
    title: 'עמותות רשומות בישראל', one: 'עמותה', many: 'עמותות', activeWord: 'רשומות',
    lead: (t) => `${fmt(t)} עמותות רשומות ברשם העמותות. הרשימה מתעדכנת מהמידע הפתוח של רשות התאגידים.`,
    searchLabel: 'חיפוש לפי שם עמותה או מספר עמותה', ph: 'לדוגמה: שם העמותה, או 580000000',
    source: 'מאגר העמותות של רשם העמותות, רשות התאגידים, משרד המשפטים, שמתפרסם כמידע פתוח',
    lawyer: { href: '/תחומים/', t: 'צריכים עורך דין לעמותה?', d: 'הקמת עמותה, תקנון, ניהול תקין או סכסוך בין חברי העמותה.', a: 'עורכי דין לפי תחום' },
  },
  'מתווכי-מקרקעין': {
    k: 'brokers', rid: 'a0f56034-88db-4132-8803-854bcdb01ca1', id: 'מס רשיון', name: 'שם המתווך', city: 'עיר מגורים',
    active: null, detail: false,
    title: 'מתווכי מקרקעין מורשים', one: 'מתווך', many: 'מתווכים', activeWord: 'מורשים',
    lead: (t) => `${fmt(t)} מתווכי מקרקעין בעלי רישיון בתוקף, לפי פנקס המתווכים של משרד המשפטים. כך בודקים שלמתווך יש רישיון לפני שחותמים איתו.`,
    searchLabel: 'חיפוש לפי שם מתווך או מספר רישיון', ph: 'לדוגמה: כהן, או 3252607',
    source: 'מאגר המתווכים המורשים של רשם המתווכים, משרד המשפטים, שמתפרסם כמידע פתוח',
    lawyer: { href: '/עורך-דין-מקרקעין/', t: 'קונים או מוכרים דירה?', d: 'עורך דין מקרקעין בודק את החוזה ואת הזכויות לפני החתימה.', a: 'עורכי דין למקרקעין' },
    cols: [['מספר רישיון', 'מס רשיון']],
  },
  'שמאי-מקרקעין': {
    k: 'appraisers', rid: '8540534a-eccd-4568-a677-652d589ed172', id: 'מספר רשיון', name: 'שם שמאי', city: 'עיר',
    active: null, detail: false,
    title: 'שמאי מקרקעין רשומים', one: 'שמאי', many: 'שמאים', activeWord: 'רשומים',
    lead: (t) => `${fmt(t)} שמאי מקרקעין בפנקס שמאי המקרקעין של משרד המשפטים.`,
    searchLabel: 'חיפוש לפי שם שמאי או מספר רישיון', ph: 'לדוגמה: לוי, או 1386',
    source: 'מאגר שמאי המקרקעין של מועצת שמאי המקרקעין, משרד המשפטים, שמתפרסם כמידע פתוח',
    lawyer: { href: '/עורך-דין-מקרקעין/', t: 'צריכים גם עורך דין מקרקעין?', d: 'בעסקה, בהיטל השבחה או בתביעה על שווי נכס.', a: 'עורכי דין למקרקעין' },
    cols: [['מספר רישיון', 'מספר רשיון']],
  },
  'שגרירויות-בישראל': {
    k: 'embassies', rid: '95ce3d91-34fb-42d2-bcb7-fefdf54cee42', id: 'k_ntz', name: 'shem_mdn', city: 'maamad',
    active: null, detail: true, gw: 'סוג', gl: 'סוג נציגות', gt: (c) => `נציגויות זרות בישראל: ${c}`,
    title: 'שגרירויות וקונסוליות בישראל', one: 'נציגות', many: 'נציגויות', activeWord: 'זרות בישראל',
    lead: (t) => `${fmt(t)} שגרירויות, קונסוליות ונציגויות של מדינות זרות בישראל, עם כתובת וטלפון כפי שמשרד החוץ מפרסם. מתעדכן כל יום.`,
    searchLabel: 'חיפוש לפי שם מדינה', ph: 'לדוגמה: צרפת',
    source: 'רשימת הנציגויות הזרות בישראל של משרד החוץ, שמתפרסמת כמידע פתוח',
    lawyer: { href: '/עורך-דין-דרכון-זר/', t: 'צריכים דרכון זר או אזרחות נוספת?', d: 'עורכי דין שמטפלים בבקשות לאזרחות ודרכון של מדינות אחרות.', a: 'עורכי דין לדרכון זר' },
    cols: [['שם הנציגות', 'shem_ntz']],
  },
  'שגרירויות-ישראל': {
    k: 'missions', rid: '4d1ce6f0-08d9-4294-a7ae-aae1b29bb769', id: 'k_ntz', name: 'shem_ntz', city: 'ybsht',
    active: null, detail: true, gw: 'יבשת', gl: 'יבשת', gt: (c) => `נציגויות ישראל ב${c}`,
    title: 'שגרירויות וקונסוליות של ישראל בעולם', one: 'נציגות', many: 'נציגויות', activeWord: 'של ישראל בעולם',
    lead: (t) => `${fmt(t)} שגרירויות וקונסוליות של ישראל בכל היבשות: כתובת, טלפון, שעות קבלת קהל, אתר ומייל, ומידע על ויזה. מתעדכן כל יום ממשרד החוץ.`,
    searchLabel: 'חיפוש לפי מדינה או עיר', ph: 'לדוגמה: פריז, או ארגנטינה',
    source: 'רשימת נציגויות ישראל בעולם של משרד החוץ, שמתפרסמת כמידע פתוח',
    lawyer: { href: '/עורך-דין-הגירה/', t: 'צריכים עורך דין בענייני הגירה או אזרחות?', d: 'אשרות, אזרחות ומעמד בישראל ובחו״ל.', a: 'עורכי דין להגירה' },
    cols: [['מדינה', 'shem_mdn']],
  },
  'מאגר-הנוטריונים': {
    k: 'notaries', rid: '3ead5fae-3513-46f8-a458-959ea3e035ae', id: 'מספר תיק רשיון', name: 'שם', city: 'ישוב',
    active: null, detail: false,
    title: 'נוטריונים בישראל', one: 'נוטריון', many: 'נוטריונים', activeWord: 'רשומים',
    lead: (t) => `${fmt(t)} נוטריונים בפנקס הנוטריונים של משרד המשפטים, עם השפות שבהן כל נוטריון עובד.`,
    searchLabel: 'חיפוש לפי שם נוטריון, עיר או שפה', ph: 'לדוגמה: רוסית, או חיפה',
    source: 'מאגר הנוטריונים של משרד המשפטים, שמתפרסם כמידע פתוח',
    lawyer: { href: '/נוטריון/', t: 'מחפשים נוטריון לפי תחום ועיר?', d: 'במפת הדין יש גם משרדי עורכי דין שנותנים שירותי נוטריון.', a: 'משרדים עם שירותי נוטריון' },
    cols: [['שפות', 'שפות']],
  },
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmt = (n) => Number(n || 0).toLocaleString('en-US');
// the registers write a quote mark as "~" (בע~מ); show it as Hebrew gershayim
const clean = (s) => String(s ?? '').replace(/~/g, '״').replace(/\s+/g, ' ').trim();
// 20.12.2026: some government fields (site, email) arrive wrapped in <a> markup: keep the text only
const untag = (s) => clean(String(s ?? '').replace(/<[^>]*>/g, ' '));
const webUrl = (s) => { const u = untag(s); return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u : ''; };
const dmy = (s) => { const m = String(s || '').match(/^(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[1]}.${m[2]}.${m[3]}` : clean(s); };
const enc = (s) => encodeURIComponent(s);
const base = (seg) => '/' + seg + '/';

async function api() { throw new Error('no government API from the browser'); }

// our own files (written by scripts/registers.mjs in the production build)
const COLL = new Intl.Collator('he', { ignorePunctuation: true, sensitivity: 'base', numeric: true });
const META = new Map();
// where the data files come from: the site itself in a browser; the build folder when scripts/reg-hubs.mjs runs this in Node
let LOAD = (file) => fetch('/_reg/' + file);
export function setLoader(fn) { LOAD = fn; }
async function asset(env, origin, file) {
  // 24.12.2026: a short network failure is tried again (Google drew many pages without their data file and saw "not found")
  let r = null;
  for (let i = 0; i < 3; i++) {
    if (i) await new Promise((ok) => setTimeout(ok, i * 700));
    try { r = await LOAD(file); } catch { r = null; }
    if (r && (r.ok || r.status === 404)) break;
  }
  if (r && r.ok) return r;
  const e = new Error('missing ' + file);
  e.missing = !!r && r.status === 404;   // the file really does not exist, as opposed to "could not be read now"
  throw e;
}
async function meta(env, origin, R) {
  const m = META.get(R.k);
  if (m && Date.now() - m.t < 600000) return m.v;
  const v = await (await asset(env, origin, R.k + '/meta.json')).json();
  META.set(R.k, { t: Date.now(), v });
  return v;
}
async function gzjson(env, origin, file) {
  const r = await asset(env, origin, file);
  const ds = r.body.pipeThrough(new DecompressionStream('gzip'));
  return JSON.parse(await new Response(ds).text());
}
// rows [from, to) of the alphabetical list
async function azRows(env, origin, R, M, from, to) {
  const out = [];
  for (let c = Math.floor(from / M.chunk); c * M.chunk < to && c < M.chunks; c++) {
    const part = await gzjson(env, origin, `${R.k}/az/${c}.json.gz`);
    for (let i = 0; i < part.length; i++) { const g = c * M.chunk + i; if (g >= from && g < to) out.push(part[i]); }
  }
  return out;
}
const norm = (s) => clean(s).replace(/[^0-9A-Za-zא-ת ]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
// names that start with the text: find the chunk by its first name, read it and the next one
async function prefixSearch(env, origin, R, M, q) {
  const nq = norm(q); if (!nq) return [];
  // small registers (brokers, appraisers, notaries, missions): look in every field of every row, so a licence number,
  // a city or a language finds the right people too. The big two (companies, amutot) search by the start of the name.
  if (M.chunks <= 40) {
    const out = [];
    for (let c = 0; c < M.chunks && out.length < PER; c++) {
      const part = await gzjson(env, origin, `${R.k}/az/${c}.json.gz`);
      for (const x of part) if (x.some((v) => norm(v).includes(nq))) { out.push(x); if (out.length >= PER) break; }
    }
    return out;
  }
  let lo = 0, hi = M.firsts.length - 1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (COLL.compare(M.firsts[mid], q) <= 0) lo = mid; else hi = mid - 1; }
  const out = [];
  for (let c = Math.max(0, lo); c < Math.min(M.chunks, lo + 2) && out.length < PER; c++) {
    const part = await gzjson(env, origin, `${R.k}/az/${c}.json.gz`);
    for (const x of part) if (norm(x[1]).startsWith(nq)) { out.push(x); if (out.length >= PER) break; }
  }
  return out;
}
const asRec = (R, x) => ({ [R.id]: x[0], [R.name]: x[1], [R.city]: x[2], ...((R.cols || [])[0] ? { [R.cols[0][1]]: x[3] } : {}) });

function pager(path, page, pages, extra = '') {
  if (pages <= 1) return '';
  const link = (p, t, cur) => cur ? `<span aria-current="page">${t}</span>` : `<a href="${esc(path + (p > 1 ? '?page=' + p : '') + (extra && p > 1 ? '&' + extra : extra && p === 1 ? '?' + extra : ''))}">${t}</a>`;
  const out = [];
  if (page > 1) out.push(link(page - 1, 'הקודם'));
  const set = [...new Set([1, page - 2, page - 1, page, page + 1, page + 2, pages])].filter((p) => p >= 1 && p <= pages).sort((a, b) => a - b);
  let last = 0;
  for (const p of set) { if (p - last > 1) out.push('<span>…</span>'); out.push(link(p, fmt(p), p === page)); last = p; }
  if (page < pages) out.push(link(page + 1, 'הבא'));
  return `<nav class="pager" aria-label="עמודים">${out.join('')}</nav>`;
}

const h2 = (t, id = '') => `<h2 class="h3"${id ? ` id="${id}"` : ''} style="font:var(--serif-w) var(--fs-22)/1.3 var(--serif)">${t}</h2>`;
const crumbs = (items) => `<nav class="crumbs" aria-label="מיקום באתר">${items.map((x, i) => i === items.length - 1 ? `<span aria-current="page">${esc(x[0])}</span>` : `<a href="${esc(x[1])}">${esc(x[0])}</a><span aria-hidden="true">/</span>`).join('')}</nav>`;

function rowsHtml(R, seg, recs) {
  if (!recs.length) return '<p class="muted" style="margin:0">לא נמצאו תוצאות.</p>';
  return '<div class="linkgrid">' + recs.map((r) => {
    const name = clean(r[R.name]) || '(ללא שם)';
    const city = clean(r[R.city]);
    const extra = (R.cols || []).map(([, f]) => clean(r[f])).filter(Boolean).join(' · ');
    const c = [city, R.detail && !R.cols ? clean(r[R.id]) : extra].filter(Boolean).join(' · ');
    return R.detail
      ? `<a href="${esc(base(seg) + clean(r[R.id]) + '/')}"><span>${esc(name)}</span><span class="c">${esc(c)}</span></a>`
      : `<div class="lg-row" style="display:flex;justify-content:space-between;align-items:center;gap:var(--sp-12);min-height:52px;padding:var(--sp-8) var(--sp-16);border-top:1px solid var(--line);font-size:var(--fs-15)"><span>${esc(name)}</span><span class="c" style="color:var(--muted);font-size:var(--fs-13);white-space:nowrap">${esc(c)}</span></div>`;
  }).join('') + '</div>';
}

function head(R, seg, items, h1, lead, q = '', withLetters = true) {
  const lt = withLetters ? `<nav aria-label="אותיות" class="flex" style="flex-wrap:wrap;gap:var(--sp-8)">${LETTERS.map((l) => `<a class="btn btn-s" href="${esc(base(seg) + 'א-ב/?letter=' + enc(l))}">${l}</a>`).join('')}</nav>` : '';
  return `<section class="phead"><div class="wrap">${crumbs(items)}<div class="phead-in">
<h1 class="h1">${esc(h1)}</h1>${lead ? `<p class="lead" style="max-width:680px">${lead}</p>` : ''}
<form class="stack gp12" role="search" action="${esc(base(seg))}" method="get" style="max-width:640px"><div class="field"><label class="lbl" for="dbq" style="color:var(--on-ink)">${esc(R.searchLabel)}</label><div style="display:flex;gap:8px;flex-wrap:wrap"><input class="inp" id="dbq" name="q" type="search" value="${esc(q)}" placeholder="${esc(R.ph)}" autocomplete="off" enterkeyhint="search" style="flex:1 1 200px;min-width:0"><button class="btn" type="submit" style="height:48px;flex:0 0 auto;min-width:96px;background:var(--brass-on-ink);color:var(--ink);border-color:var(--brass-on-ink)">חיפוש</button></div></div></form>
${lt}</div></div></section>`;
}

const foot = (R) => `<section class="card stack gp8"><strong>${esc(R.lawyer.t)}</strong><p style="margin:0">${esc(R.lawyer.d)} <a href="${esc(R.lawyer.href)}">${esc(R.lawyer.a)}</a></p></section>
<p style="font-size:var(--fs-13);color:var(--muted);margin:0">מקור המידע: ${esc(R.source)}. המידע מוצג כפי שהוא ומתעדכן אוטומטית. מצאתם טעות או רוצים להסיר פרט? <a href="/בקשת-הסרה/">בקשה לתיקון או הסרה</a>.</p>`;

const body = (inner) => `<div class="wrap stack" style="gap:var(--sp-32);padding-top:var(--sp-32);padding-bottom:var(--sp-56)">${inner}</div>`;

const TOP_CITIES = ['תל אביב - יפו', 'ירושלים', 'חיפה', 'ראשון לציון', 'פתח תקווה', 'נתניה', 'אשדוד', 'באר שבע', 'חולון', 'בני ברק', 'רמת גן', 'הרצליה', 'רחובות', 'בת ים', 'כפר סבא', 'רעננה', 'מודיעין-מכבים-רעות', 'הוד השרון', 'אשקלון', 'חדרה', 'רמת השרון', 'ראש העין', 'נס ציונה', 'לוד', 'רמלה', 'קריית אונו', 'גבעתיים', 'אור יהודה', 'יבנה', 'עפולה', 'נצרת', 'טבריה', 'אילת', 'קיסריה', 'זכרון יעקב', 'בית שמש'];

async function hub(env, origin, R, seg, url) {
  const M = await meta(env, origin, R);
  const q = (url.searchParams.get('q') || '').trim().slice(0, 80);
  const items = [['דף הבית', '/'], ['מאגרי מידע', '/מאגרי-מידע/'], [R.title, base(seg)]];
  if (q) {
    // a number of a record with its own page: go straight to it
    if (R.detail && /^\d{5,10}$/.test(q)) return { redirect: base(seg) + q + '/' };
    let recs = (await prefixSearch(env, origin, R, M, q)).map((x) => asRec(R, x));
    if (recs.length < 10) {
      try {
        const p = { resource_id: R.rid, q, limit: String(PER) };
        if (/^\d{3,10}$/.test(q)) { delete p.q; p.filters = JSON.stringify({ [R.id]: Number(q) }); }
        const r = await api(p, 1800);
        const seen = new Set(recs.map((x) => String(x[R.id])));
        for (const x of r.records || []) if (!seen.has(String(x[R.id])) && (!R.active || Object.entries(R.active).every(([k, v]) => x[k] === v))) recs.push(x);
      } catch { /* the government API did not answer: our own results are enough */ }
    }
    recs = recs.slice(0, PER);
    const main = head(R, seg, items, R.title, `${recs.length ? 'תוצאות' : 'לא נמצאו תוצאות'} עבור "${esc(q)}".`, q) + body(`<section class="stack gp12">${rowsHtml(R, seg, recs)}</section>` + foot(R));
    return { title: `${q}: חיפוש ב${R.title}`, desc: `תוצאות חיפוש "${q}" במאגר ${R.title}.`, path: base(seg), main, noindex: true };
  }
  let newestBox = '';
  if (R.k === 'companies' || R.k === 'amutot') {
    const nw = (await gzjson(env, origin, `${R.k}/new.json.gz`)).slice(0, 12).map((x) => asRec(R, x));
    newestBox = `<section class="stack gp12">${h2('נוספו לאחרונה')}${rowsHtml(R, seg, nw)}<a href="${esc(base(seg) + 'חדשות/')}">כל ה${R.many} החדשות</a></section>`;
  }
  const GW = R.gw || 'עיר';
  const cities = M.cities.slice(0, 40).map(([c]) => `<a class="btn btn-s" href="${esc(base(seg) + GW + '/' + enc(c) + '/')}">${esc(c)}</a>`).join('');
  const more = M.cities.length > 40 ? `<details><summary style="cursor:pointer;padding-top:var(--sp-8)">עוד ${fmt(M.cities.length - 40)} ערים ויישובים</summary><div class="flex" style="flex-wrap:wrap;gap:var(--sp-8);padding-top:var(--sp-8)">${M.cities.slice(40).map(([c]) => `<a class="btn btn-s" href="${esc(base(seg) + GW + '/' + enc(c) + '/')}">${esc(c)}</a>`).join('')}</div></details>` : '';
  const main = head(R, seg, items, R.title, esc(R.lead(M.total))) + body(`${newestBox}
<section class="stack gp12">${h2(`${R.many} לפי ${R.gl || 'עיר'}`)}<div class="flex" style="flex-wrap:wrap;gap:var(--sp-8)">${cities}</div>${more}</section>
<section class="stack gp12">${h2(`כל ה${R.many} לפי א״ב`)}<p style="margin:0">רשימה מלאה בסדר אלפביתי, עם מעבר בין עמודים. <a href="${esc(base(seg) + 'א-ב/')}">לרשימה המלאה</a></p></section>` + foot(R));
  return { title: R.title, desc: R.lead(M.total).slice(0, 155), path: base(seg), main };
}

async function az(env, origin, R, seg, url) {
  const M = await meta(env, origin, R);
  const total = M.total;
  const pages = Math.max(1, Math.ceil(total / PER));
  const letter = url.searchParams.get('letter');
  if (letter && LETTERS.includes(letter) && Number.isFinite(M.letters[letter])) {
    const to = Math.floor(M.letters[letter] / PER) + 1;
    return { redirect: base(seg) + 'א-ב/' + (to > 1 ? '?page=' + to : '') };
  }
  const page = Math.max(1, Math.min(pages, parseInt(url.searchParams.get('page') || '1', 10) || 1));
  const recs = (await azRows(env, origin, R, M, (page - 1) * PER, page * PER)).map((x) => asRec(R, x));
  const items = [['דף הבית', '/'], ['מאגרי מידע', '/מאגרי-מידע/'], [R.title, base(seg)], ['לפי א״ב', base(seg) + 'א-ב/']];
  const span = recs.length ? `${recs[0][R.name]} עד ${recs[recs.length - 1][R.name]}` : '';
  const h1 = `כל ה${R.many} לפי א״ב` + (page > 1 ? `, עמוד ${fmt(page)}` : '');
  const main = head(R, seg, items, h1, `${fmt(total)} ${R.many} ${R.activeWord}, ${fmt(PER)} בכל עמוד. ${span ? 'בעמוד הזה: ' + esc(span) + '.' : ''}`) +
    body(`<section class="stack gp12">${rowsHtml(R, seg, recs)}${pager(base(seg) + 'א-ב/', page, pages)}</section>` + foot(R));
  return { title: h1 + ` | ${R.title}`, desc: `רשימת ${R.many} ${R.activeWord} בסדר א״ב${page > 1 ? `, עמוד ${page}` : ''}: ${span}`.slice(0, 155), path: base(seg) + 'א-ב/' + (page > 1 ? '?page=' + page : ''), main };
}

async function cityPage(env, origin, R, seg, url, city) {
  const M = await meta(env, origin, R);
  city = clean(city);
  const ci = M.cities.findIndex(([c]) => c === city);
  if (ci < 0) return null;
  const total = M.cities[ci][1];
  const pages = Math.max(1, Math.ceil(total / PER));
  const page = Math.max(1, Math.min(pages, parseInt(url.searchParams.get('page') || '1', 10) || 1));
  const from = (page - 1) * PER, to = page * PER, recs = [];
  for (let c = Math.floor(from / M.chunk); c * M.chunk < Math.min(to, total); c++) {
    const part = await gzjson(env, origin, `${R.k}/city/${ci}-${c}.json.gz`);
    part.forEach((x, i) => { const g = c * M.chunk + i; if (g >= from && g < to) recs.push(asRec(R, x)); });
  }
  const GW = R.gw || 'עיר'; const path = base(seg) + GW + '/' + city + '/';
  const items = [['דף הבית', '/'], ['מאגרי מידע', '/מאגרי-מידע/'], [R.title, base(seg)], [city, path]];
  const gtitle = R.gt ? R.gt(city) : `${R.many} ב${city}`;
  const h1 = gtitle + (page > 1 ? `, עמוד ${fmt(page)}` : '');
  const main = head(R, seg, items, h1, `${fmt(total)} ${R.many}, בסדר א״ב.`, '', false) +
    body(`<section class="stack gp12">${rowsHtml(R, seg, recs)}${pager(base(seg) + GW + '/' + enc(city) + '/', page, pages)}</section>` + foot(R));
  return { title: gtitle + (page > 1 ? `, עמוד ${page}` : ''), desc: `${gtitle}: רשימת ${fmt(total)} ${R.many} מתוך המאגר הרשמי, מתעדכנת אוטומטית.`, path: path + (page > 1 ? '?page=' + page : ''), main };
}

async function newest(env, origin, R, seg, url) {
  const all = await gzjson(env, origin, `${R.k}/new.json.gz`);
  const pages = Math.max(1, Math.ceil(all.length / PER));
  const page = Math.max(1, Math.min(pages, parseInt(url.searchParams.get('page') || '1', 10) || 1));
  const recs = all.slice((page - 1) * PER, page * PER).map((x) => asRec(R, x));
  const path = base(seg) + 'חדשות/';
  const items = [['דף הבית', '/'], ['מאגרי מידע', '/מאגרי-מידע/'], [R.title, base(seg)], ['חדשות', path]];
  const h1 = `${R.many} חדשות` + (page > 1 ? `, עמוד ${fmt(page)}` : '');
  const main = head(R, seg, items, h1, `ה${R.many} שנרשמו לאחרונה, מהחדשה לישנה. מתעדכן כל יום.`) +
    body(`<section class="stack gp12">${rowsHtml(R, seg, recs)}${pager(path, page, pages)}</section>` + foot(R));
  return { title: h1 + ` | ${R.title}`, desc: `ה${R.many} החדשות שנרשמו לאחרונה בישראל, לפי המאגר הרשמי. מתעדכן כל יום.`, path: path + (page > 1 ? '?page=' + page : ''), main };
}

function kv(rows) {
  return `<div class="kv" style="border-color:var(--line)">${rows.filter(([, v]) => v !== '' && v != null).map(([k, v]) => `<div style="border-color:var(--line)"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>`;
}

// how many real facts a company record has besides its name, number and date
function richness(x) {
  const v = (k) => clean(x[k]), d = v('תאור חברה');
  return [v('שם רחוב') && v('שם עיר'), v('שם באנגלית'), v('שנה אחרונה של דוח שנתי (שהוגש)'), v('מפרה') || v('תת סטטוס') || v('מגבלות') !== 'מוגבלת' || v('סוג תאגיד') !== 'ישראלית חברה פרטית', d && d !== 'לעסוק בכל עיסוק חוקי' && d !== 'כל עיסוק חוקי'].filter(Boolean).length;
}
// the same facts in plain words
function companyWords(x, name, city) {
  const y = (String(x['תאריך התאגדות'] || '').match(/^\d{2}\/\d{2}\/(\d{4})/) || [])[1], now = new Date().getFullYear(), n = y ? now - +y : 0, rep = clean(x['שנה אחרונה של דוח שנתי (שהוגש)']), sub = clean(x['תת סטטוס']), out = [];
  if (y) out.push(`${name} נרשמה ברשם החברות בשנת ${y}${n > 1 ? `, לפני ${n === 2 ? 'שנתיים' : n + (n > 10 ? ' שנה' : ' שנים')}` : ''}${city ? `, והכתובת הרשומה שלה היא ב${city}` : ''}.`);
  out.push(rep ? `הדוח השנתי האחרון שמופיע במרשם הוא לשנת ${rep}.` : 'במרשם לא מופיע דוח שנתי שהוגש.');
  if (clean(x['מפרה'])) out.push('המרשם מסמן אותה כחברה מפרה. הסימון ניתן בדרך כלל בגלל דוח שנתי שלא הוגש או אגרה שלא שולמה, והחברה יכולה להסדיר את החוב ולבקש להסיר אותו.');
  if (sub) out.push(`מצב נוסף במרשם: ${sub}.`);
  return out.join(' ');
}

async function detail(env, origin, R, seg, id) {
  if (!/^\d{1,10}$/.test(id)) return null;
  const M = await meta(env, origin, R);
  let bucket;
  try { bucket = await gzjson(env, origin, `${R.k}/id/${Math.floor(Number(id) / M.bucket)}.json.gz`); } catch (e) { if (e && e.missing) return null; throw e; }
  const arr = bucket[id];
  if (!arr) return null;
  const x = {}; M.fields.forEach((f, i) => { x[f] = arr[i]; });
  const name = clean(x[R.name]) || `${R.one} ${id}`;
  const path = base(seg) + id + '/';
  let facts, rows, extraBox = '', city, addr, ld;
  if (R.k === 'companies') {
    city = clean(x['שם עיר']);
    addr = [clean(x['שם רחוב']), clean(x['מספר בית'])].filter(Boolean).join(' ');
    facts = [['מספר חברה', id], ['סטטוס', clean(x['סטטוס חברה'])], ['עיר', city], ['התאגדה', dmy(x['תאריך התאגדות'])]];
    rows = [['שם החברה', name], ['שם באנגלית', clean(x['שם באנגלית'])], ['מספר חברה', id], ['סוג תאגיד', clean(x['סוג תאגיד'])], ['סטטוס', [clean(x['סטטוס חברה']), clean(x['תת סטטוס'])].filter(Boolean).join(', ')],
      ['תאריך התאגדות', dmy(x['תאריך התאגדות'])], ['כתובת רשומה', [addr, city].filter(Boolean).join(', ')], ['מיקוד', clean(x['מיקוד'])], ['מטרת החברה', clean(x['מטרת החברה'])], ['תיאור', clean(x['תאור חברה'])],
      ['חברה ממשלתית', clean(x['חברה ממשלתית'])], ['מגבלות', clean(x['מגבלות'])], ['דוח שנתי אחרון שהוגש', clean(x['שנה אחרונה של דוח שנתי (שהוגש)'])], ['חברה מפרה', clean(x['מפרה']) ? 'כן' : 'לא']];
    extraBox = `<section class="card stack gp8"><strong>צריכים מידע מלא על החברה?</strong><p style="margin:0">בעלי המניות, הדירקטורים והשעבודים מופיעים בנסח החברה הרשמי, שמוציאים באתר רשם החברות. <a href="https://www.gov.il/he/service/company_extract" rel="noopener" target="_blank">להוצאת נסח רשמי באתר רשם החברות</a></p></section>`;
    ld = { '@context': 'https://schema.org', '@type': 'Organization', name, identifier: id, ...(city ? { address: { '@type': 'PostalAddress', addressLocality: city, ...(addr ? { streetAddress: addr } : {}), addressCountry: 'IL' } } : {}), ...(x['תאריך התאגדות'] ? { foundingDate: String(x['תאריך התאגדות']).replace(/^(\d{2})\/(\d{2})\/(\d{4}).*$/, '$3-$2-$1') } : {}) };
  } else if (R.k === 'embassies' || R.k === 'missions') {
    const abroad = R.k === 'missions';
    city = clean(x[R.city]);
    const kind = clean(x.maamad) || 'נציגות';
    const nm2 = abroad ? `${kind} ישראל ב${clean(x.shem_ntz)}` : `${kind} ${clean(x.shem_mdn)}`;
    facts = [['מדינה', clean(x.shem_mdn)], ['סוג', clean(x.maamad)], ...(abroad ? [['יבשת', clean(x.ybsht)]] : [])];
    const yn = (v) => (v === 'כן' ? 'נדרשת' : v === 'לא' ? 'לא נדרשת' : clean(v));
    rows = abroad
      ? [['נציגות', nm2], ['מדינה', clean(x.shem_mdn)], ['עיר', clean(x.shem_ntz)], ['סוג', clean(x.maamad)], ['יבשת', clean(x.ybsht)], ['כתובת', clean(x.Address)], ['טלפון', clean(x.tel)], ['פקס', clean(x.fax)], ['שעות קבלת קהל', clean(x.Kabala)], ['אתר', webUrl(x.Atar)], ['מייל', untag(x.email)], ['ויזה לישראלים למדינה', yn(x.visa_to_mdn)], ['ויזה לאזרחי המדינה לישראל', yn(x.visa_to_Israel)]]
      : [['נציגות', nm2], ['מדינה', clean(x.shem_mdn)], ['שם רשמי', clean(x.shem_ntz)], ['סוג', clean(x.maamad)], ['כתובת', clean(x.address)], ['טלפון', clean(x.tel)], ['פקס', clean(x.fax)]];
    extraBox = abroad
      ? `<section class="card stack gp8"><strong>לפני שמגיעים</strong><p style="margin:0">שעות הקבלה והשירותים הקונסולריים (דרכון, תעודות, אישורים) מתפרסמים באתר הנציגות${webUrl(x.Atar) ? `: <a href="${esc(webUrl(x.Atar))}" rel="noopener" target="_blank">לאתר הנציגות</a>` : '.'} כדאי לבדוק שם אם צריך לקבוע תור מראש.</p></section>`
      : `<section class="card stack gp8"><strong>לפני שמגיעים</strong><p style="margin:0">שעות הקבלה והשירותים הקונסולריים משתנים בין נציגויות. כדאי להתקשר לפני ההגעה ולבדוק אם צריך לקבוע תור.</p></section>`;
    ld = { '@context': 'https://schema.org', '@type': 'GovernmentOffice', name: nm2, ...(clean(x.tel) ? { telephone: clean(x.tel) } : {}), ...(clean(abroad ? x.Address : x.address) ? { address: clean(abroad ? x.Address : x.address) } : {}), ...(webUrl(x.Atar) ? { url: webUrl(x.Atar) } : {}) };
    x[R.name] = nm2;
  } else {
    city = clean(x['כתובת - ישוב']);
    addr = [clean(x['כתובת - רחוב']), clean(x['כתובת - מספר דירה'])].filter(Boolean).join(' ');
    facts = [['מספר עמותה', id], ['סטטוס', clean(x['סטטוס עמותה'])], ['עיר', city], ['נרשמה', dmy(x['תאריך רישום עמותה'])]];
    const money = x['מחזור כספי (הכנסות)'];
    rows = [['שם העמותה', name], ['שם באנגלית', clean(x['שם עמותה באנגלית'])], ['מספר עמותה', id], ['סטטוס', clean(x['סטטוס עמותה'])], ['תאריך רישום', dmy(x['תאריך רישום עמותה'])],
      ['כתובת', [addr, city].filter(Boolean).join(', ')], ['מיקוד', clean(x['כתובת - מיקוד'])], ['מטרות', clean(x['מטרות עמותה'])], ['סיווג פעילות', clean(x['סיווג פעילות ענפי'])], ['תחום פעילות', clean(x['תחום פעילות משני'])],
      ['אזורי פעילות', clean(x['איזורי פעילות'])], ['מחזור כספי (הכנסות)', money != null && money !== '' ? fmt(money) + ' ₪' : ''], ['שנת הדוח הכספי האחרון', clean(x['שנת דיווח דוח כספי אחרון'])], ['עובדים', clean(x['כמות עובדים'])], ['מתנדבים', clean(x['כמות מתנדבים'])]];
    extraBox = `<section class="card stack gp8"><strong>מידע נוסף על העמותה</strong><p style="margin:0">דוחות כספיים, אישור ניהול תקין ופרטים נוספים מופיעים באתר הרשמי של משרד המשפטים. <a href="https://www.guidestar.org.il/organization/${esc(id)}" rel="noopener" target="_blank">לעמוד העמותה בגיידסטאר</a></p></section>`;
    ld = { '@context': 'https://schema.org', '@type': 'NGO', name, identifier: id, ...(city ? { address: { '@type': 'PostalAddress', addressLocality: city, ...(addr ? { streetAddress: addr } : {}), addressCountry: 'IL' } } : {}) };
  }
  const dispName = (R.k === 'embassies' || R.k === 'missions') ? x[R.name] : name;
  const items = [['דף הבית', '/'], ['מאגרי מידע', '/מאגרי-מידע/'], [R.title, base(seg)], [dispName, path]];
  const GW = R.gw || 'עיר';
  const glabel = R.gt ? R.gt(city) : `כל ה${R.many} ב${city}`;
  const cityLink = city && M.cities.some(([c]) => c === city) ? `<section class="stack gp12"><p style="margin:0"><a href="${esc(base(seg) + GW + '/' + enc(city) + '/')}">${esc(glabel)}</a></p></section>` : '';
  const main = `<section class="phead"><div class="wrap">${crumbs(items)}<div class="phead-in"><h1 class="h1">${esc(dispName)}</h1>
<div class="facts">${facts.filter(([, v]) => v).map(([k, v]) => `<span>${esc(k)} <b>${esc(v)}</b></span>`).join('')}</div></div></div></section>
<div class="wrap stack" style="gap:var(--sp-24);padding-top:var(--sp-32);padding-bottom:var(--sp-56);max-width:820px">
${R.k === 'companies' ? `<section class="card stack gp8"><strong>במילים פשוטות</strong><p style="margin:0">${esc(companyWords(x, name, city))}</p></section>` : ''}<section class="card"><strong>פרטי ה${R.one}</strong>${kv(rows)}</section>${extraBox}
<section class="card stack gp8"><strong>${esc(R.lawyer.t)}</strong><p style="margin:0">${esc(R.lawyer.d)} <a href="${esc(R.lawyer.href)}">${esc(R.lawyer.a)}</a></p></section>
${cityLink}
<p style="font-size:var(--fs-13);color:var(--muted);margin:0">מקור המידע: ${esc(R.source)}. המידע מוצג כפי שהוא ומתעדכן אוטומטית, ואינו מחליף מסמך רשמי. מצאתם טעות? <a href="/בקשת-הסרה/">בקשה לתיקון או הסרה</a>.</p></div>`;
  const desc = (R.k === 'embassies' || R.k === 'missions')
    ? `${dispName}: כתובת, טלפון${R.k === 'missions' ? ', שעות קבלת קהל, אתר ומידע על ויזה' : ' ופקס'}, לפי הרשימה הרשמית של משרד החוץ.`
    : R.k === 'companies'
    ? `${name}, ח.פ. ${id}: ${clean(x['סטטוס חברה'])}${city ? ', ' + city : ''}. כתובת רשומה, תאריך התאגדות, מטרה ודוח שנתי אחרון, מתוך מרשם החברות.`
    : `${name}, ע.ר. ${id}: ${clean(x['סטטוס עמותה'])}${city ? ', ' + city : ''}. מטרות, תחום פעילות, כתובת ומחזור כספי, מתוך רשם העמותות.`;
  // 29.12.2026 (owner approved): a company page with almost no information does not enter the search engines (rich() in
  // scripts/registers.mjs is the same rule for the sitemap: change both together)
  const thin = R.k === 'companies' && richness(x) < 2;
  return { noindex: thin, title: (R.k === 'embassies' || R.k === 'missions') ? `${dispName}: כתובת וטלפון` : `${name} | ${R.k === 'companies' ? 'ח.פ.' : 'ע.ר.'} ${id}`, desc: desc.slice(0, 160), path, main, ld };
}

export function render(tpl, page) {
  const canon = SITE + page.path.split('/').map((s) => s.includes('?') ? s.split('?').map((x, i) => i ? x : enc(x)).join('?') : enc(s)).join('/');
  const shellCanon = (tpl.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || '';
  let h = tpl;
  if (shellCanon) h = h.split(shellCanon).join(canon);
  const t = esc(page.title.length > 50 ? page.title : page.title + ' | מפת הדין');
  h = h.replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(page.desc)}"`)
    .replace(/<meta name="robots" content="[^"]*"/, `<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1'}"`)
    .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(page.title)}"`)
    .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(page.desc)}"`)
    .replace(/<meta property="og:image:alt" content="[^"]*"/, `<meta property="og:image:alt" content="${esc(page.title)}"`);
  if (page.ld) h = h.replace('</head>', `<script type="application/ld+json">${JSON.stringify(page.ld).replace(/</g, '\\u003c')}</script></head>`);
  return h.replace('<div id="db-main"></div>', page.main);
}


export { REG, hub, az, cityPage, newest, detail };

// -------- in the browser --------
const encPath = (p) => p.split('/').map((x) => x.includes('?') ? x.split('?').map((y, i) => i ? y : enc(y)).join('?') : enc(x)).join('/');
function setMeta(sel, attr, val) { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); }
function show(page) {
  const canon = SITE + encPath(page.path);
  const t = page.title.length > 50 ? page.title : page.title + ' | מפת הדין';
  document.title = t;
  setMeta('meta[name="description"]', 'content', page.desc);
  setMeta('meta[name="robots"]', 'content', page.noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1');
  setMeta('meta[property="og:title"]', 'content', page.title);
  setMeta('meta[property="og:description"]', 'content', page.desc);
  setMeta('meta[property="og:url"]', 'content', canon);
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
  link.href = canon;
  if (page.ld) { const sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(page.ld); document.head.appendChild(sc); }
  const box = document.getElementById('db-main');
  if (box) box.outerHTML = page.main;
}
function notFound(text) {
  setMeta('meta[name="robots"]', 'content', 'noindex, follow');
  document.title = 'העמוד לא נמצא | מפת הדין';
  const box = document.getElementById('db-main');
  if (box) box.outerHTML = `<section class="phead"><div class="wrap"><div class="phead-in"><h1 class="h1">${esc(text)}</h1><p class="lead"><a href="/מאגרי-מידע/">לכל מאגרי המידע</a></p></div></div></section>`;
}
// 24.12.2026: the data could not be read right now. The page exists, so it must never be marked noindex here (that is what
// kept about 200,000 register pages out of Google); it says what it is and asks to refresh.
function unavailable(h1) {
  const box = document.getElementById('db-main');
  if (box) box.outerHTML = `<section class="phead"><div class="wrap"><div class="phead-in"><h1 class="h1">${esc(h1)}</h1><p class="lead">הנתונים לא נטענו כרגע. רעננו את העמוד, או חזרו ל<a href="/מאגרי-מידע/">כל מאגרי המידע</a>.</p></div></div></section>`;
}
async function boot() {
  const url = new URL(location.href);
  let path;
  try { path = decodeURIComponent(url.pathname); } catch { return notFound('העמוד לא נמצא'); }
  const parts = path.split('/').filter(Boolean);
  const seg = parts[0];
  const R = REG[seg];
  if (!R) return notFound('העמוד לא נמצא');
  if (!path.endsWith('/')) { location.replace(url.pathname + '/' + url.search); return; }
  // the hub page arrives ready (built at build time); it only needs this script for a search
  const ready = !document.getElementById('db-main');
  if (ready && parts.length === 1 && !url.searchParams.get('q')) return;
  // every address gets its own title and canonical before the data arrives, so pages do not look alike to a search engine
  const sub = parts.length === 2 && /^\d{1,10}$/.test(parts[1]) ? `${R.one} מספר ${parts[1]}` : parts.length === 3 ? `${R.many} ב${parts[2]}` : R.title;
  if (!ready) {
    document.title = sub + ' | מפת הדין';
    if (!document.querySelector('link[rel="canonical"]')) {
      const link = document.createElement('link'); link.rel = 'canonical';
      const pg = url.searchParams.get('page');
      link.href = SITE + encPath(path) + (pg && /^\d+$/.test(pg) && pg !== '1' ? '?page=' + pg : '');
      document.head.appendChild(link);
    }
  }
  let page = null;
  try {
    if (parts.length === 1) page = await hub(null, '', R, seg, url);
    else if (parts[1] === 'א-ב' && parts.length === 2) page = await az(null, '', R, seg, url);
    else if (parts[1] === 'חדשות' && parts.length === 2 && R.detail) page = await newest(null, '', R, seg, url);
    else if (parts[1] === (R.gw || 'עיר') && parts.length === 3) page = await cityPage(null, '', R, seg, url, parts[2]);
    else if (parts.length === 2 && R.detail) page = await detail(null, '', R, seg, parts[1]);
  } catch (e) {
    return ready ? undefined : unavailable(sub);
  }
  if (page && page.redirect) { location.replace(encPath(page.redirect)); return; }
  if (!page) return notFound('העמוד לא נמצא');
  if (ready) {
    // a search on the ready hub page: replace the page body
    const main = document.querySelector('main') || document.body;
    const tmp = document.createElement('div'); tmp.innerHTML = page.main;
    const first = main.querySelector('section.phead');
    if (first) { while (first.nextSibling) first.nextSibling.remove(); first.replaceWith(...tmp.childNodes); }
    if (page.noindex) setMeta('meta[name="robots"]', 'content', 'noindex, follow');
    document.title = (page.title.length > 50 ? page.title : page.title + ' | מפת הדין');
    return;
  }
  show(page);
}
if (typeof document !== 'undefined') boot();
