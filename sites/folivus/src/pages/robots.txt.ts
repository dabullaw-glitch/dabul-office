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
// 21.12.2026: /_reg/ is open again: the register pages are now built in the browser from those files, and a search engine
// must be allowed to read them to see the page (the files themselves carry X-Robots-Tag: noindex). /_hub/ and /_tpl-reg/ are
// the inner copies that the register addresses are served from.
const PRIVATE = ['/_hub/', '/_tpl-reg/', '/תבנית-מאגר/', '/search-index.json', '/commerce-targets.json', '/admin-articles.json',
  // 10.12.2026: the per-firm copies of the form pages (order, review, removal, profile: ?firm=<slug>) took most AI crawler
  // requests (Cloudflare AI Crawl Control, 7 days). The form pages themselves stay open and keep their noindex tag.
  '/*?firm='];

// 21.12.2026: the register pages ("מאגרי מידע") ran on Cloudflare Pages Functions (free plan: 100,000 calls a day) and
// crawlers used 90% of it by 10:40 Israel time; they are static now (public/reg/app.js), and these two cuts stay to keep
// crawling of a few hundred thousand pages sensible:
// (1) no crawler walks the endless query-string copies of a register (?page=, ?letter=, ?q=); every single entry is in the
//     register sitemaps, so nothing is lost for search;
// (2) crawlers that only collect training data (not search, not a user's live question) stay out of the registers.
const REG_SEGS = ['חברות', 'עמותות', 'מתווכי-מקרקעין', 'שמאי-מקרקעין', 'מאגר-הנוטריונים', 'שגרירויות-בישראל', 'שגרירויות-ישראל'];
const both = (s: string) => [s, encodeURI(s)];
const REG_QUERY = REG_SEGS.flatMap((s) => both('/' + s + '/')).map((p) => p + '*?');
const REG_ALL = REG_SEGS.flatMap((s) => both('/' + s + '/'));
const TRAIN_BOTS = ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'CCBot', 'meta-externalagent', 'Amazonbot', 'cohere-ai', 'GoogleOther', 'Applebot-Extended', 'Google-Extended'];

export function GET() {
  const base = ['Allow: /', ...PRIVATE.map((p) => 'Disallow: ' + p), ...REG_QUERY.map((p) => 'Disallow: ' + p)];
  const rules = base.join('\n');
  const trainRules = [...base, ...REG_ALL.map((p) => 'Disallow: ' + p)].join('\n');
  const aiOnly = AI_BOTS.filter((b) => !TRAIN_BOTS.includes(b));
  const body = PREVIEW
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\n${rules}\n\n${aiOnly.map((b) => 'User-agent: ' + b).join('\n')}\n${rules}\n\n${TRAIN_BOTS.map((b) => 'User-agent: ' + b).join('\n')}\n${trainRules}\n\nSitemap: ${abs('sitemap.xml')}\nSitemap: ${abs('news-sitemap.xml')}\n`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
