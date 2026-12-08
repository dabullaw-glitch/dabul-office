// old news address -> readable address, read by scripts/news-redirects.mjs after the build (which then deletes this file)
import { layer3 } from '../lib/data';
import { P } from '../config/routes';
export async function GET() {
  const L = await layer3();
  const rows = L.news.filter((n) => n.old && n.old !== n.slug).map((n) => [P.newsItem(n.old), P.newsItem(n.slug)]);
  return new Response(JSON.stringify(rows), { headers: { 'content-type': 'application/json' } });
}
