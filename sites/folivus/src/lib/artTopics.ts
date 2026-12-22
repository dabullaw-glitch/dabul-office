// 14.12.2026: topics for the articles archive = the group of the article's first area
import { articles, areas, type Article, type Area } from './data';
import { P } from '../config/routes';
export const ART_PER_PAGE = 12;
export const ART_ALL_SEG = 'כל-המאמרים';
export const topicSlug = (g: string) => g.replace(/["״׳']/g, '').replace(/\s+/g, '-');
export function artTopics(): { slug: string; name: string; items: Article[] }[] {
  const groups: string[] = [];
  for (const a of areas()) if (a.group && !groups.includes(a.group)) groups.push(a.group);
  const grp = (s: string) => areas().find((a) => a.slug === s)?.group;
  return groups.map((g) => ({ slug: topicSlug(g), name: g, items: articles().filter((a) => a.areas.some((s) => grp(s) === g)) })).filter((x) => x.items.length);
}
/** 22.12.2026 (owner: every legal area by its own name): one archive per area that has at least one article, next to the
 *  group archives. An area's archive is indexed (and in the sitemap) only from ART_AREA_INDEXED articles; below it the
 *  page is noindex,follow, like the other short list pages, and the area's guide stays the page for search. */
export const ART_AREA_INDEXED = 5;
export function artAreas(): { slug: string; area: Area; items: Article[] }[] {
  return areas().map((a) => ({ slug: topicSlug(a.name), area: a, items: articles().filter((x) => x.areas.includes(a.slug)) }));
}
export const allArticlesPath = (topic?: string, page = 1) => P.page('articles') + ART_ALL_SEG + '/' + (topic ? topic + '/' : '') + (page > 1 ? page + '/' : '');
