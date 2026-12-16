import { abs } from '../../config/routes';
import { sitemapGroups, type Entry } from '../../lib/urls';
export async function getStaticPaths() {
  const g = await sitemapGroups();
  return Object.keys(g).filter((k) => g[k].length).map((type) => ({ params: { type }, props: { items: g[type] } }));
}
// 16.12.2026: entries with a video carry Google's video sitemap tags (player on YouTube, a frame of the video as thumbnail)
const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const vid = (v: NonNullable<Entry['video']>) => `<video:video><video:thumbnail_loc>${x(abs(v.thumb))}</video:thumbnail_loc><video:title>${x(v.title)}</video:title>` +
  `<video:description>${x(v.description)}</video:description><video:player_loc>${x('https://www.youtube.com/embed/' + v.id)}</video:player_loc>` +
  `<video:duration>${Math.round(v.dur)}</video:duration>${v.at ? `<video:publication_date>${x(v.at)}</video:publication_date>` : ''}<video:family_friendly>yes</video:family_friendly></video:video>`;
export function GET({ props }: { props: { items: Entry[] } }) {
  const hasVid = props.items.some((e) => e.video);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${hasVid ? ' xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"' : ''}>\n` +
    props.items.map((e) => `  <url><loc>${x(abs(e.path))}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}${e.video ? vid(e.video) : ''}</url>`).join('\n') + '\n</urlset>\n';
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
