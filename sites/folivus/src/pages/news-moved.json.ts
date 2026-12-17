// old news address -> readable address, read by scripts/news-redirects.mjs after the build (which then deletes this file)
import { layer3, articles } from '../lib/data';
import { P } from '../config/routes';
export async function GET() {
  const L = await layer3();
  // 17.12.2026: also articles linked by their english slug (firm pages did that until today) -> the hebrew address
  const art = articles().filter((a) => a.he && a.he !== a.slug).map((a) => [P.article(a.slug), P.article(a.he)]);
  const rows = L.news.filter((n) => n.old && n.old !== n.slug).map((n) => [P.newsItem(n.old), P.newsItem(n.slug)]);
  return new Response(JSON.stringify([...rows, ...art]), { headers: { 'content-type': 'application/json' } });
}
