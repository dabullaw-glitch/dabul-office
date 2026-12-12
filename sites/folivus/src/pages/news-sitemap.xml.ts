// Google News sitemap (12.12.2026): legal updates and rulings from the last 2 days, as Google News asks
// (https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap). Empty but valid when there is none.
import { layer3 } from '../lib/data';
import { abs, P } from '../config/routes';
import { BRAND } from '../config/brand';
const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export async function GET() {
  const L = await layer3();
  const since = Date.now() - 2 * 24 * 3600 * 1000;
  const items = L.news.filter((n) => n.published && new Date(n.published).getTime() >= since).slice(0, 1000);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${items.map((n) => `<url><loc>${x(abs(P.newsItem(n.slug)))}</loc><news:news><news:publication><news:name>${x(BRAND.name)}</news:name><news:language>he</news:language></news:publication><news:publication_date>${new Date(n.published).toISOString()}</news:publication_date><news:title>${x(n.title)}</news:title></news:news></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
