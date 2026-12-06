// Site search (runs in the browser). Hebrew-aware: final letters, quotes and one-letter prefixes are normalised,
// small spelling mistakes are forgiven, everyday words map to legal areas ("פירוק נישואין" finds divorce), and a city
// written in the query ("גירושין בנתניה") becomes the city filter. Results: areas, guides and pages, forum questions,
// news and firms, together.
type Doc = { k: string; n: string; d?: string; h: string; a?: string[]; x?: number };
type Firm = { n: string; h: string; c: string; cn: string; a: string[]; promo: boolean; sample: boolean; r: number; rc: number; m: string; ts: string };
type Index = { syn: Record<string, string[]>; areas: { s: string; n: string; t: string; h: string; he: string }[]; cities: { s: string; n: string; he: string }[]; firms: Firm[]; pages: Doc[]; qs: Doc[]; news: Doc[] };

const FIN: Record<string, string> = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
const TOFIN: Record<string, string> = { 'כ': 'ך', 'מ': 'ם', 'נ': 'ן', 'פ': 'ף', 'צ': 'ץ' };
export const norm = (s: string) => String(s || '').toLowerCase()
  .replace(/[֑-ׇ]/g, '')               // niqqud and cantillation
  .replace(/["'׳״`]/g, '')                        // הוצל"פ -> הוצלפ, תמ"א -> תמא
  .replace(/[ךםןףץ]/g, (c) => FIN[c])
  .replace(/[^א-תa-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
const display = (w: string) => (w.length > 1 && TOFIN[w[w.length - 1]] ? w.slice(0, -1) + TOFIN[w[w.length - 1]] : w);
const PRE = ['וה', 'שה', 'מה', 'כש', 'וב', 'ול', 'וש', 'שב', 'של', 'לה', 'בה'];
/** a word and its forms without common prefixes and plural endings */
function forms(w: string): string[] {
  const out = new Set([w]);
  const strip = (x: string) => { out.add(x); if (x.length >= 5 && /(ים|ות)$/.test(x)) out.add(x.slice(0, -2)); };
  strip(w);
  if (w.length >= 4 && 'והבלמשכ'.includes(w[0])) strip(w.slice(1));
  if (w.length >= 5 && PRE.includes(w.slice(0, 2))) strip(w.slice(2));
  for (const x of [...out]) { const k = skel(x); if (k.length >= 2) out.add('~' + k); }
  return [...out];
}
/** spelling skeleton: the word without vav and yod after its first letter (ktiv male and ktiv haser meet) */
const skel = (w: string) => w[0] + w.slice(1).replace(/[וי]/g, '');
const STOP_RAW = ['עורך', 'עורכי', 'עורכת', 'דין', 'עוד', 'עוד', 'משרד', 'משרדי', 'עורכדין', 'של', 'על', 'עם', 'את', 'אני', 'מה', 'איך', 'צריך', 'רוצה', 'מחפש', 'מחפשת', 'טוב', 'מומלץ', 'ליד', 'באזור', 'אזור', 'כמה', 'זה', 'יש', 'לי', 'או', 'גם'];
const STOP = new Set(STOP_RAW.map((w) => norm(w)));

function lev(a: string, b: string, max: number) { // Damerau (adjacent swap) edit distance with an early stop
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const m = a.length, n = b.length; let prev2: number[] = [], prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= n; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur[j] = v; if (v < best) best = v;
    }
    if (best > max) return max + 1;
    prev2 = prev; prev = cur;
  }
  return prev[n];
}
const allow = (len: number) => (len <= 3 ? 0 : len <= 6 ? 1 : 2);

type Tok = Map<string, string>; // form -> the original word in the document
const tokSet = (s: string): Tok => { const t: Tok = new Map(); norm(s).split(' ').filter(Boolean).forEach((w) => forms(w).forEach((f) => { if (!t.has(f)) t.set(f, w); })); return t; };
/** how well one query word matches a document's tokens: 3 exact, 2 start of word, 1 spelling mistake, 0 none */
function wordHit(q: string, toks: Tok, fix: Map<string, string>): number {
  const qf = forms(q); let best = 0;
  for (const f of qf) if (!f.startsWith('~') && toks.has(f)) return 3;
  for (const f of qf) if (f.startsWith('~') && toks.has(f)) { const o = toks.get(f)!; if (o !== q && !fix.has(q)) fix.set(q, o); return 3; }
  for (const [t, o] of toks) {
    if (t.startsWith('~')) continue;
    for (const f of qf) {
      if (f.startsWith('~')) continue;
      if (f.length >= 3 && t.startsWith(f)) best = Math.max(best, 2);
      else if (best < 1 && f.length >= 4 && t === o && lev(f, t, allow(f.length)) <= allow(f.length)) { best = 1; if (!fix.has(q)) fix.set(q, o); }
    }
    if (best === 2) break;
  }
  return best;
}

/** does query word w match phrase word x (x already normalised)? records a correction when it was not exact */
function same(w: string, x: string, fix: Map<string, string>) {
  const f = forms(w);
  if (f.includes(x)) return true;
  if (f.includes('~' + skel(x)) || (x.length >= 5 && w.length >= 4 && lev(w, x, allow(x.length)) <= allow(x.length))) { if (!fix.has(w)) fix.set(w, x); return true; }
  return false;
}
/** a city word may carry one Hebrew prefix letter: בתל, מחיפה, לנתניה */
const cityWord = (w: string, x: string) => w === x || (w.length === x.length + 1 && 'בלמוה'.includes(w[0]) && w.slice(1) === x) || (w.length === x.length + 2 && ['וב', 'ומ', 'ול', 'שב', 'מה'].includes(w.slice(0, 2)) && w.slice(2) === x);

export function makeSearch(D: Index) {
  const T = new WeakMap<object, Tok>();
  const toks = (o: object, text: string) => { let t = T.get(o); if (!t) { t = tokSet(text); T.set(o, t); } return t; };
  const areaName = (s: string) => D.areas.find((a) => a.s === s)?.n || '';
  const VOCAB = new Set<string>();
  const addV = (t: string) => norm(t).split(' ').forEach((w) => w && VOCAB.add(w));
  [...D.pages, ...D.qs, ...D.news].forEach((d) => addV(d.n + ' ' + (d.d || '')));
  D.areas.forEach((a) => addV(a.n + ' ' + a.t)); Object.values(D.syn).forEach((l) => l.forEach(addV));
  // synonym phrases, normalised once: [area, phrase words]
  const SYN: [string, string[]][] = [];
  for (const [area, words] of Object.entries(D.syn)) for (const p of words) SYN.push([area, norm(p).split(' ').filter(Boolean)]);
  for (const a of D.areas) { SYN.push([a.s, norm(a.n).split(' ').filter(Boolean)]); }
  const CITY: { c: Index['cities'][number]; w: string[] }[] = [];
  for (const c of D.cities) {
    const w = norm(c.n).split(' ').filter(Boolean); CITY.push({ c, w });
    if (w.length > 2 && w[w.length - 1] === 'יפו') CITY.push({ c, w: w.slice(0, -1) }); // תל אביב
  }
  CITY.sort((a, b) => b.w.length - a.w.length);

  return function search(qRaw: string, areaSel?: string, citySel?: string) {
    const fix = new Map<string, string>();
    let words = norm(qRaw).split(' ').filter(Boolean);
    const used = new Set<number>();
    // 1. a city inside the query ("בנתניה", "תל אביב")
    let city = citySel ? D.cities.find((c) => c.s === citySel) : undefined;
    if (!city) for (const { c, w } of CITY) {
      for (let i = 0; i + w.length <= words.length; i++) {
        const ok = w.every((x, j) => cityWord(words[i + j], x));
        if (ok) { city = c; for (let j = 0; j < w.length; j++) used.add(i + j); break; }
      }
      if (city) break;
    }
    // 2. everyday phrases that mean an area (longest phrases first)
    const areaHits = new Set<string>(areaSel ? [areaSel] : []);
    const syn = [...SYN].sort((a, b) => b[1].length - a[1].length);
    for (const [area, p] of syn) {
      for (let i = 0; i + p.length <= words.length; i++) {
        if (p.some((_, j) => used.has(i + j))) continue;
        const tmp = new Map<string, string>();
        const ok = p.every((x, j) => same(words[i + j], x, tmp));
        if (ok) { areaHits.add(area); for (let j = 0; j < p.length; j++) used.add(i + j); tmp.forEach((v, k) => { if (!fix.has(k)) fix.set(k, v); }); }
      }
    }
    // 3. what is left must match the text (every word), stop words aside
    const rest = words.filter((w, i) => !used.has(i) && !STOP.has(w) && !(w.length <= 1));
    const textScore = (o: object, text: string) => {
      if (!rest.length) return 0; const t = toks(o, text); let s = 0;
      for (const w of rest) { const h = wordHit(w, t, fix); if (!h) return -1; s += h; }
      return s;
    };
    const all = words.filter((w) => !STOP.has(w) && w.length > 1);
    const soft = (o: object, text: string) => { const t = toks(o, text); let s = 0; const nofix = new Map<string, string>(); for (const w of all) s += wordHit(w, t, nofix); return s; };
    const anyQuery = words.length > 0;
    const inAreas = (a?: string[]) => !!a && a.some((x) => areaHits.has(x));
    const rank = (list: Doc[], limit: number) => list.map((d) => {
      const s = textScore(d, d.n + ' ' + (d.d || ''));
      const byArea = inAreas(d.a);
      if (s < 0) return null;
      if (!rest.length && !byArea) return null;
      return { d, s: s * 2 + soft(d, d.n + ' ' + (d.d || '')) + (byArea ? 4 : 0) + (d.x ? Math.min(d.x, 3) : 0) };
    }).filter(Boolean).sort((a: any, b: any) => b.s - a.s).slice(0, limit).map((x: any) => x.d as Doc);

    const areas = areaHits.size ? D.areas.filter((a) => areaHits.has(a.s)) : D.areas.filter((a) => rest.length && textScore(a, a.n + ' ' + a.t) > 0);
    const pages = anyQuery ? rank(D.pages, 12) : [];
    const qs = anyQuery ? rank(D.qs, 8) : [];
    const news = anyQuery ? rank(D.news, 6) : [];
    let firms = D.firms.filter((f) => !city || f.c === city.s);
    if (areaHits.size) firms = firms.filter((f) => f.a.some((x) => areaHits.has(x)));
    if (rest.length) {
      const byName = firms.filter((f) => textScore(f, f.n + ' ' + f.cn + ' ' + f.a.map(areaName).join(' ')) > 0);
      firms = byName;
    } else if (!areaHits.size && !city) firms = [];
    firms.sort((a, b) => (b.r - a.r) || (b.rc - a.rc) || a.n.localeCompare(b.n, 'he'));
    // a spelling the search corrected, to show as "חיפשנו גם: ..."
    const fixed = [...fix.entries()].filter(([a, b]) => a !== b && !VOCAB.has(a) && !forms(a).some((f) => !f.startsWith('~') && f !== a && VOCAB.has(f))).map(([, b]) => display(b));
    return { areas, pages, qs, news, firms, city, areaHits: [...areaHits], fixed: [...new Set(fixed)].slice(0, 3) };
  };
}
