// Cover of a guide or a sponsored article, drawn at build time (vector, text as paths). See lib/covers.ts.
import type { APIRoute } from 'astro';
import { coverSpecs, drawCover, GROUPS } from '../../lib/coverlist';
import { patternSvg } from '../../lib/covers';

export async function getStaticPaths() {
  const specs = await coverSpecs();
  return [
    ...specs.map((c) => ({ params: { name: c.name }, props: { svg: drawCover(c) } })),
    // the picture without text, one per area group: background for covers composed in the page (live sponsored preview)
    ...GROUPS.map((g, i) => ({ params: { name: 'pattern-' + i }, props: { svg: patternSvg(g, 'pattern-' + i) } })),
  ];
}
export const GET: APIRoute = ({ props }) => new Response((props as any).svg, { headers: { 'content-type': 'image/svg+xml; charset=utf-8' } });
