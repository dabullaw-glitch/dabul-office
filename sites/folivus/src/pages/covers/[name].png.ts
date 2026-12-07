// The same cover as PNG, for og:image (social networks and messaging apps do not show SVG).
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { coverSpecs, drawCover } from '../../lib/coverlist';

export async function getStaticPaths() {
  return (await coverSpecs()).map((c) => ({ params: { name: c.name }, props: { c } }));
}
export const GET: APIRoute = async ({ props }) => {
  const png = await sharp(Buffer.from(drawCover((props as any).c))).png({ compressionLevel: 9, palette: true, quality: 90, colors: 128 }).toBuffer();
  return new Response(png, { headers: { 'content-type': 'image/png' } });
};
