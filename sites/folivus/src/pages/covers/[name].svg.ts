// Cover of a guide or a sponsored article, drawn at build time (vector, text as paths). See lib/covers.ts.
// 16.12.2026: also the cover of every legal news item (lib/newsCover.ts).
import type { APIRoute } from 'astro';
import { coverSpecs, drawCover, GROUPS } from '../../lib/coverlist';
import { patternSvg } from '../../lib/covers';
import { layer3 } from '../../lib/data';
import { newsCoverName, newsCoverSvg } from '../../lib/newsCover';

export async function getStaticPaths() {
  const specs = await coverSpecs();
  const L = await layer3();
  return [
    ...specs.map((c) => ({ params: { name: c.name }, props: { svg: drawCover(c) } })),
    // the picture without text, one per area group: background for covers composed in the page (live sponsored preview)
    ...GROUPS.map((g, i) => ({ params: { name: 'pattern-' + i }, props: { svg: patternSvg(g, 'pattern-' + i) } })),
    ...L.news.map((n) => ({ params: { name: newsCoverName(n) }, props: { svg: newsCoverSvg(n) } })),
  ];
}
export const GET: APIRoute = ({ props }) => new Response((props as any).svg, { headers: { 'content-type': 'image/svg+xml; charset=utf-8' } });
