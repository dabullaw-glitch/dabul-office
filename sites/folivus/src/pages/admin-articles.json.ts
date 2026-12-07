// Data for the admin panel's articles tab (not linked anywhere, kept out of robots): every article and area guide with
// title, file name, dates, author, area and how many other pages of the site link to it ([[article:..]] / [[area:..]]
// placeholders and plain links in all article and guide texts). Built with the site, so it is as fresh as the last build.
import { articles, areas } from '../lib/data';
import { P, u } from '../config/routes';
const day = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : '');
export function GET() {
  const A = articles(), G = areas().filter((a) => a.guide);
  const texts = [...A.map((a) => ({ id: 'a:' + a.slug, body: a.body })), ...G.map((g) => ({ id: 'g:' + g.slug, body: g.guide!.body }))];
  const count = (id: string, re: RegExp) => texts.filter((t) => t.id !== id && re.test(t.body)).length;
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const body = {
    built: new Date().toISOString(),
    articles: A.map((a) => ({
      slug: a.slug, title: a.title, url: u(P.article(a.he)), published: day(a.published), updated: day(a.updated), author: a.author.name,
      areas: a.areas, words: a.words, scheduled: a.scheduled, draft: a.draft,
      inbound: count('a:' + a.slug, new RegExp(`\\[\\[article:${esc(a.slug)}(\\]|\\|)|/${esc(P.article(a.he).replace(/^\/|\/$/g, ''))}/|${esc(encodeURI(P.article(a.he).replace(/^\/|\/$/g, '')))}`)),
    })),
    guides: G.map((g) => ({
      slug: g.slug, title: g.guide!.seoTitle || g.title, url: u(P.area(g.he)), updated: day(g.guide!.updated), author: g.guide!.reviewedBy || 'מערכת האתר', words: g.guide!.body.split(/\s+/).filter(Boolean).length,
      draft: g.guide!.draft, inbound: count('g:' + g.slug, new RegExp(`\\[\\[area:${esc(g.slug)}(\\]|\\|)|/${esc(g.he)}/`)),
    })),
  };
  return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
