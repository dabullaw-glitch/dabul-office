// The same cover as PNG, for og:image (social networks and messaging apps do not show SVG).
// 16.12.2026: also the news covers (lib/newsCover.ts).
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { coverSpecs, drawCover } from '../../lib/coverlist';
import { layer3 } from '../../lib/data';
import { newsCoverName, newsCoverSvg } from '../../lib/newsCover';

export async function getStaticPaths() {
  const L = await layer3();
  return [
    ...(await coverSpecs()).map((c) => ({ params: { name: c.name }, props: { svg: drawCover(c) } })),
    ...L.news.map((n) => ({ params: { name: newsCoverName(n) }, props: { svg: newsCoverSvg(n) } })),
  ];
}
export const GET: APIRoute = async ({ props }) => {
  const png = await sharp(Buffer.from((props as any).svg)).png({ compressionLevel: 9, palette: true, quality: 90, colors: 128 }).toBuffer();
  return new Response(png, { headers: { 'content-type': 'image/png' } });
};
