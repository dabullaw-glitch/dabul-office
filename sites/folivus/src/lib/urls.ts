// Indexable URLs per type, for the sitemaps and llms.txt. Pages that carry noindex are left out, so the rules here
// must match the noindex rules in the views (scripts/check.mjs fails a live build when they drift apart).
import { READY as LGUIDES } from '../data/law-school';
import { P } from '../config/routes';
import { artTopics, artAreas, ART_AREA_INDEXED, allArticlesPath } from './artTopics';
import { areas, cities, firms, articles, authors, tools, courts, isoDate, layer3, sponsoredAll, LANG_PAGES, LANG_FOREIGN, speaks, glossary, REGIONS, type Firm } from './data';
import { OFFICES, officeSlug } from '../data/offices';
import { EVENTS } from '../data/life';
import { videos } from './videos';
export type Entry = { path: string; lastmod?: string; title?: string; video?: { id: string; title: string; description: string; thumb: string; dur: number; at: string } };

/** a list page (city, or area in a city) is indexed only with at least this many firms; below it the page is noindex */
export const MIN_FIRMS_INDEXED = 5;
/** an editorial (site) answer long enough to stand as an indexed page (13.12.2026) */
export const EDITORIAL_MIN = 500;
export const editorialIndexable = (eds: { body: string }[]) => eds.some((a) => String(a.body || '').length >= EDITORIAL_MIN);
/** an area + city page is indexed from 3 firms (owner's decision 8.12.2026): it also carries a local section built from
 *  the site's own data (counts, courts in or near the city, nearby cities, the area guide and tools) */
export const MIN_FIRMS_AREA_CITY = 3;

/** An area + city page that lists exactly the same firms as another area's page in the same city would compete with it.
 *  The page of the area with more firms nationwide is kept (a tie goes to the area listed first in AREAS.json);
 *  the smaller topic's page is noindex,follow and stays out of the sitemap. */
const _dup = new Map<string, Set<string>>();
export function areaCityDuplicate(area: string, city: string, fs: Firm[]): boolean {
  if (!_dup.has(city)) {
    const all = areas(); const size = (a: string) => fs.filter((f) => f.areas.includes(a)).length;
    const groups = new Map<string, string[]>();
    for (const a of all) {
      const ids = fs.filter((f) => f.city === city && f.areas.includes(a.slug)).map((f) => f.id).sort();
      if (!ids.length) continue;
      const k = ids.join('|'); groups.set(k, [...(groups.get(k) || []), a.slug]);
    }
    const dropped = new Set<string>();
    for (const list of groups.values()) {
      if (list.length < 2) continue;
      const keep = list.slice().sort((x, y) => size(y) - size(x) || all.findIndex((a) => a.slug === x) - all.findIndex((a) => a.slug === y))[0];
      list.filter((x) => x !== keep).forEach((x) => dropped.add(x));
    }
    _dup.set(city, dropped);
  }
  return _dup.get(city)!.has(area);
}
/** a firm paid for a place on exactly this page (23.12.2026): the page is then open to search engines also with fewer firms */
export const areaCityPaid = (area: string, city: string, fs: Firm[]) =>
  fs.some((f) => !f.isSample && !!f.featuredSlots?.some((s) => s.area === area && s.city === city));
/** whether an area + city page is indexed (AreaPage's noindex and the sitemap use this one rule) */
export const areaCityIndexable = (area: string, city: string, fs: Firm[]) => areaCityPaid(area, city, fs) ||
  (fs.filter((f) => f.city === city && f.areas.includes(area)).length >= MIN_FIRMS_AREA_CITY && !areaCityDuplicate(area, city, fs));

/** language pages (12.12.2026): the national page of a language exists from one firm and is indexed from MIN_FIRMS_INDEXED;
 *  a language + city page is built only from MIN_FIRMS_AREA_CITY firms (no thin city pages at all) */
export function langPages(fs: Firm[]) {
  return LANG_PAGES.map((l) => {
    const here = fs.filter((f) => speaks(f, l.code));
    const byCity = cities().map((c) => ({ c, list: here.filter((f) => f.city === c.slug) })).filter((x) => x.list.length > 0).sort((x, y) => y.list.length - x.list.length);
    return { ...l, list: here, byCity, cityPages: byCity.filter((x) => x.list.length >= MIN_FIRMS_AREA_CITY), indexed: here.length >= MIN_FIRMS_INDEXED };
  }).filter((l) => l.list.length > 0);
}

const ymd = (x: unknown) => { const s = String(x || '').slice(0, 10); return /^\d{4}-\d\d-\d\d$/.test(s) ? s : undefined; };
const newest = (xs: (string | undefined)[]) => xs.filter(Boolean).sort().pop();

export async function sitemapGroups(): Promise<Record<string, Entry[]>> {
  const fs = await firms();
  const now = new Date().toISOString().slice(0, 10);
  const L = await layer3();
  const ac: Entry[] = [];
  for (const a of areas()) for (const c of cities()) {
    const here = fs.filter((f) => f.city === c.slug && f.areas.includes(a.slug));
    if (areaCityIndexable(a.slug, c.slug, fs)) ac.push({ path: P.areaCity(a.he, c.he), lastmod: newest(here.map((f) => ymd(f.collectedAt))), title: `${a.title} ב${c.name}` });
  }
  const fh = (slug: string) => { const a = areas().find((x) => x.slug === slug); return a ? a.he.replace(/^עורך-דין-/, '') : slug; };
  const topicDay = (t: { lastAnswer: string | null; published: string }) => ymd(t.lastAnswer) || ymd(t.published);
  const newsDay = newest(L.news.map((n) => ymd(n.published)));
  const pub = L.cycles.filter((c) => c.phase === 'published');
  const firmIds = new Set(fs.map((f) => f.id));
  const answered = new Set(L.answers.filter((a) => (!a.editorial && !!a.firm && firmIds.has(a.firm)) || (a.editorial && String(a.body || '').length >= EDITORIAL_MIN)).map((a) => a.topic)); // same rule as TopicPage's noindex
  return {
    pages: [
      { path: '', lastmod: now, title: 'דף הבית' },
      ...(['areas', 'cities', 'tools', 'articles', 'courts', 'join', 'addFirm', 'sitemapPage', 'claim', 'removal', 'contact', 'about', 'editorial', 'method', 'terms', 'privacy', 'a11y', 'cookies', 'forum', 'news', 'ranking', 'glossary', 'costs', 'life', 'legalAid', 'feeTariff', 'numbers', 'firmsAz', 'dbHub', 'report2026'] as const)
        .map((k) => ({ path: P.page(k), ...(k === 'news' && newsDay ? { lastmod: newsDay } : {}) })),
      ...['lawGuides', 'lawPrompts'].map((k) => ({ path: P.page(k as any) })), ...LGUIDES.map((g) => ({ path: P.lawGuide(g.slug!) })), // workshops for lawyers
      // situation hubs (13.12.2026)
      ...EVENTS.map((e) => ({ path: P.life(e.slug), title: e.t })),
      // region pages (13.12.2026)
      ...REGIONS.map((r) => ({ path: P.region(r), title: 'עורכי דין באזור ' + r })),
      // writers with their own page (sample writers are noindex)
      ...authors().filter((a) => a.type === 'Person' && !a.isSample).map((a) => ({ path: P.author(a.slug), title: a.name })),
    ],
    ranking: [
      ...pub.map((c) => ({ path: P.rankYear(c.year), lastmod: ymd(c.publishOn), title: `נבחרי השנה ${c.year}` })),
      ...L.cycles.map((c) => ({ path: P.rankKit(c.year), title: `ערכת הנבחרים ${c.year}` })),
    ],
    forums: L.forums.filter((f) => areas().some((a) => a.slug === f.area)).map((f) => ({ path: P.forum(fh(f.area)), lastmod: newest(L.topics.filter((t) => t.forum === f.slug).map(topicDay)), title: f.name })),
    // a question goes to the sitemap only once a lawyer answered it (an open question alone is a thin page)
    questions: L.topics.filter((t) => L.forums.some((f) => f.slug === t.forum) && answered.has(t.id)).map((t) => ({ path: P.topic(t.slug), lastmod: topicDay(t), title: t.title })),
    news: L.news.map((n) => ({ path: P.newsItem(n.slug), lastmod: ymd(n.published), title: n.title })),
    sponsored: (await sponsoredAll()).map((s) => ({ path: P.sponsoredItem(s.slug), lastmod: ymd(s.published), title: s.title })),
    // an area page with no published guide and only a few firms is noindex (AreaPage), so it stays out of here too
    areas: areas().filter((a) => a.guide || fs.filter((f) => f.areas.includes(a.slug)).length >= MIN_FIRMS_INDEXED)
      .map((a) => ({ path: P.area(a.he), lastmod: isoDate(a.guide?.updated || null), title: a.title })),
    glossary: (await glossary()).filter((t) => t.page).map((t) => ({ path: P.term(t.slug), lastmod: ymd(t.published), title: t.term })),
    'area-cities': ac,
    languages: langPages(fs).flatMap((l) => [...(l.indexed ? [{ path: P.lang(l.he), lastmod: newest(l.list.map((f) => ymd(f.collectedAt))), title: 'עורך דין דובר ' + l.name }] : []),
      ...(l.indexed && LANG_FOREIGN[l.code] ? [{ path: P.foreign(LANG_FOREIGN[l.code].slug), lastmod: newest(l.list.map((f) => ymd(f.collectedAt))), title: LANG_FOREIGN[l.code].h1 }] : []),
      ...l.cityPages.map((x) => ({ path: P.langCity(l.he, x.c.he), lastmod: newest(x.list.map((f) => ymd(f.collectedAt))), title: `עורך דין דובר ${l.name} ב${x.c.name}` }))]),
    cities: cities().map((c) => ({ c, here: fs.filter((f) => f.city === c.slug) })).filter((x) => x.here.length >= MIN_FIRMS_INDEXED)
      .map(({ c, here }) => ({ path: P.city(c.he), lastmod: newest(here.map((f) => ymd(f.collectedAt))), title: 'עורכי דין ב' + c.name })),
    firms: fs.filter((f) => !f.isSample).map((f) => ({ path: P.firm(f.slug), lastmod: ymd(f.collectedAt), title: f.name })), // sample firms are noindex
    articles: [...articles().map((a) => ({ path: P.article(a.he), lastmod: isoDate(a.updated && a.published && +a.updated < +a.published ? a.published : a.updated), title: a.title })),
      { path: allArticlesPath(), lastmod: newest(articles().map((a) => isoDate(a.updated))), title: 'כל המאמרים' },
      ...artTopics().map((t) => ({ path: allArticlesPath(t.slug), lastmod: newest(t.items.map((a) => isoDate(a.updated))), title: 'מאמרים בנושא ' + t.name })),
      ...artAreas().filter((t) => t.items.length >= ART_AREA_INDEXED).map((t) => ({ path: allArticlesPath(t.slug), lastmod: newest(t.items.map((a) => isoDate(a.updated))), title: 'מאמרים בנושא ' + t.area.name }))],
    tools: tools().map((t) => ({ path: P.tool(t.he), lastmod: isoDate(t.updated), title: t.name })),
    // 16.12.2026: the videos page and one page per video, with the video's details for Google's video search
    videos: await (async () => { const vs = await videos(); return vs.length ? [{ path: P.page('videos'), lastmod: ymd(vs[0].at), title: 'סרטונים' },
      ...vs.map((v) => ({ path: v.path, lastmod: ymd(v.at), title: v.title, video: { id: v.id, title: v.title, description: v.description, thumb: v.og, dur: v.dur, at: v.at } }))] : []; })(),
    courts: [...courts().map((c) => ({ path: P.court(c.he), lastmod: isoDate(c.updated), title: c.name })), { path: P.page('offices'), lastmod: '2026-12-10', title: 'לשכות הוצאה לפועל ורישום מקרקעין' }, ...OFFICES.map((o) => ({ path: P.office(officeSlug(o)), lastmod: '2026-12-10', title: o.name }))],
  };
}
