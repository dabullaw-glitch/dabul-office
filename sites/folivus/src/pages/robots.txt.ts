// robots.txt. Preview (and a domain that is not live yet): closed to every crawler.
// Live: open to search engines and to AI assistants (GEO). The AI crawlers get their own group with the same rules,
// so a later "User-agent: *" change can never shut them out by accident. Pages that must stay out of search
// (order, portal, review form, admin, search results) are NOT blocked here: they carry a noindex tag, and a crawler
// has to be allowed in to see that tag. Script modules the tool pages run on stay open, so pages render fully.
import { PREVIEW } from '../config/brand';
import { abs } from '../config/routes';

// search engines' AI products and AI assistants that read or cite pages (kept explicit on purpose)
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'GoogleOther', 'Applebot', 'Applebot-Extended',
  'bingbot', 'DuckAssistBot', 'Amazonbot', 'meta-externalagent', 'MistralAI-User', 'cohere-ai', 'CCBot',
];

// data files that only the site's own scripts read; nothing for a search result there
const PRIVATE = ['/_reg/', '/תבנית-מאגר/', '/search-index.json', '/commerce-targets.json', '/admin-articles.json',
  // 10.12.2026: the per-firm copies of the form pages (order, review, removal, profile: ?firm=<slug>) took most AI crawler
  // requests (Cloudflare AI Crawl Control, 7 days). The form pages themselves stay open and keep their noindex tag.
  '/*?firm='];

export function GET() {
  const rules = ['Allow: /', ...PRIVATE.map((p) => 'Disallow: ' + p)].join('\n');
  const body = PREVIEW
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\n${rules}\n\n${AI_BOTS.map((b) => 'User-agent: ' + b).join('\n')}\n${rules}\n\nSitemap: ${abs('sitemap.xml')}\nSitemap: ${abs('news-sitemap.xml')}\n`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
