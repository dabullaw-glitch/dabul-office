// Index for the site search (client side). Public business details, page titles, forum questions and news only.
import { areas, cities, firms, articles, tools, courts, layer3, glossary as glossaryAll } from '../lib/data';
import { P, u } from '../config/routes';
import { scoreOf, mono, toneOf } from '../lib/ui';
import { AREA_WORDS } from '../data/synonyms';
import { EVENTS } from '../data/life';
import { termIds } from '../lib/md';
export async function GET() {
  const fs = await firms();
  const L = await layer3();
  const city = (s: string) => cities().find((c) => c.slug === s);
  const forumArea = (s: string) => L.forums.find((f) => f.slug === s)?.area || '';
  const clip = (s: string, n: number) => { const t = String(s || '').replace(/[#*_>`\[\]]/g, '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  const glossary = await glossaryAll();
  const gids = termIds(glossary.map((g) => g.term));
  const body = {
    syn: AREA_WORDS,
    areas: areas().map((a) => ({ s: a.slug, n: a.name, t: a.title, h: u(P.area(a.he)), he: a.he })),
    cities: cities().map((c) => ({ s: c.slug, n: c.name, he: c.he })),
    firms: fs.map((f) => ({ n: f.name, h: u(P.firm(f.slug)), c: f.city, cn: city(f.city)?.name || '', a: f.areas, p: f.phone, promo: f.plan !== 'free', sample: f.isSample, claimed: f.claimed, r: scoreOf(f).score, rc: scoreOf(f).count, m: mono(f.name), ts: 'p' + toneOf(f.areas[0]) })),
    pages: [
      ...articles().map((a) => ({ k: 'מדריך', n: a.title, d: clip(a.description, 160), h: u(P.article(a.he)), a: a.areas })),
      ...tools().map((t) => ({ k: 'כלי', n: t.name, d: clip(t.description, 160), h: u(P.tool(t.he)), a: t.area ? [t.area] : [] })),
      ...courts().map((c) => ({ k: 'בית משפט', n: c.name, d: c.address, h: u(P.court(c.he)), a: [] })),
      ...EVENTS.map((e) => ({ k: 'מצב בחיים', n: e.t, d: e.d, h: u(P.page('life')), a: e.areas })),
      ...glossary.map((g, i) => ({ k: 'מילון', n: g.term, d: clip(g.def, 160), h: g.page ? u(P.term(g.slug)) : u(P.page('glossary')) + '#' + gids[i], a: g.area ? [g.area] : [] })),
      { k: 'מדריך', n: 'כמה עולה עורך דין', d: 'איך נקבע שכר הטרחה בכל תחום, ומה החוק קובע.', h: u(P.page('costs')), a: [] },
    ],
    // forum questions that already have an answer, and legal news
    qs: L.topics.filter((t) => t.answers > 0).map((t) => ({ k: t.editorial ? 'שאלה נפוצה' : 'שאלה בפורום', n: t.title, d: clip(t.body, 140), h: u(P.topic(t.slug)), a: [forumArea(t.forum)].filter(Boolean), x: t.answers })),
    news: L.news.slice(0, 300).map((n) => ({ k: 'חדשות', n: n.title, d: clip(n.summary, 140), h: u(P.newsItem(n.slug)), a: n.areas })),
  };
  return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
