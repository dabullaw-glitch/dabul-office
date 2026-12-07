// Sitemap index: one child sitemap per page type. Each child's lastmod is the newest lastmod inside it (not the build
// time), so search engines can trust it.
import { abs } from '../config/routes';
import { sitemapGroups } from '../lib/urls';
export async function GET() {
  const g = await sitemapGroups();
  const newest = (k: string) => g[k].map((e) => e.lastmod || '').filter(Boolean).sort().pop();
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    Object.keys(g).filter((k) => g[k].length).map((k) => { const m = newest(k); return `  <sitemap><loc>${abs('sitemaps/' + k + '.xml')}</loc>${m ? `<lastmod>${m}</lastmod>` : ''}</sitemap>`; }).join('\n') + '\n</sitemapindex>\n';
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
