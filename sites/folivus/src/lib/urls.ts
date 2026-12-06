// Indexable URLs per type, for the sitemaps and llms.txt. Pages that carry noindex are left out.
import { P } from '../config/routes';
import { areas, cities, firms, articles, tools, courts, isoDate, layer3, sponsoredAll } from './data';
export type Entry = { path: string; lastmod?: string; title?: string };
export async function sitemapGroups(): Promise<Record<string, Entry[]>> {
  const fs = await firms();
  const now = new Date().toISOString().slice(0, 10);
  const ac: Entry[] = [];
  for (const a of areas()) for (const c of cities()) if (fs.filter((f) => f.city === c.slug && f.areas.includes(a.slug)).length >= 3) ac.push({ path: P.areaCity(a.he, c.he), title: `${a.title} ב${c.name}` });
  const L = await layer3();
  const fh = (slug: string) => { const a = areas().find((x) => x.slug === slug); return a ? a.he.replace(/^עורך-דין-/, '') : slug; };
  return {
    pages: [
      { path: '', lastmod: now, title: 'דף הבית' },
      ...(['areas', 'cities', 'tools', 'articles', 'courts', 'join', 'claim', 'removal', 'contact', 'about', 'editorial', 'method', 'terms', 'privacy', 'a11y', 'cookies', 'forum', 'news', 'ranking', 'glossary', 'costs', 'life', 'numbers'] as const).map((k) => ({ path: P.page(k) })),
    ],
    forums: L.forums.map((f) => ({ path: P.forum(fh(f.area)), title: f.name })),
    questions: L.topics.map((t) => ({ path: P.topic(t.slug), lastmod: String(t.lastAnswer || t.published || '').slice(0, 10) || undefined, title: t.title })),
    news: L.news.map((n) => ({ path: P.newsItem(n.slug), lastmod: String(n.published || '').slice(0, 10) || undefined, title: n.title })),
    sponsored: (await sponsoredAll()).map((s) => ({ path: P.sponsoredItem(s.slug), lastmod: s.published || undefined, title: s.title })),
    areas: areas().map((a) => ({ path: P.area(a.he), lastmod: isoDate(a.guide?.updated || null), title: a.title })),
    'area-cities': ac,
    cities: cities().filter((c) => fs.filter((f) => f.city === c.slug).length >= 3).map((c) => ({ path: P.city(c.he), title: 'עורכי דין ב' + c.name })),
    firms: fs.map((f) => ({ path: P.firm(f.slug), title: f.name })),
    articles: articles().map((a) => ({ path: P.article(a.he), lastmod: isoDate(a.updated), title: a.title })),
    tools: tools().map((t) => ({ path: P.tool(t.he), lastmod: isoDate(t.updated), title: t.name })),
    courts: courts().map((c) => ({ path: P.court(c.he), lastmod: isoDate(c.updated), title: c.name })),
  };
}
