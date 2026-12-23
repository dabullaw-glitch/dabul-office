// What can be bought, by slug (read by the server function fol-api to check every order, and by the checkout page).
// Areas, cities, courts and tools come from the built site, so an order can only name a page that exists.
import { areas, cities, courts, tools, layer3 } from '../lib/data';
import { P, u } from '../config/routes';
export async function GET() {
  const body = {
    areas: areas().map((a) => ({ slug: a.slug, name: a.name, group: a.group })),
    cities: cities().map((c) => ({ slug: c.slug, name: c.name, region: c.region })),
    courts: courts().map((c) => ({ slug: c.slug, name: c.name, city: cities().find((x) => x.name === c.city || x.name.split('-')[0] === c.city.split('-')[0])?.slug || '', href: u(P.court(c.he)) })),
    tools: tools().map((t) => ({ slug: t.slug, name: t.name, href: u(P.tool(t.he)) })),
    forums: (await layer3()).forums.map((f) => { const a = areas().find((x) => x.slug === f.area); return { slug: f.slug, name: f.name, href: u(P.forum(a ? a.he.replace(/^עורך-דין-/, '') : f.slug)) }; }),
  };
  return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
