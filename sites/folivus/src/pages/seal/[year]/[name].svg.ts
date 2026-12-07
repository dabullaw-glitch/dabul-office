// "משרד שותף" seal for firms' own websites (same pattern as badges/[year]/[name].svg.ts): plain SVG, no script,
// no tracking. medal-dark / medal-light (round, with ribbon), strip-dark / strip-light (compact). The
// firm area gives a firm with a paid package its personal code, linking to its profile (?seal=1). Drawn in lib/seal.ts.
import type { APIRoute } from 'astro';
import { SEAL_VARIANTS, drawSeal } from '../../../lib/seal';

export function getStaticPaths() {
  const y = new Date().getFullYear(); // the calendar year; the seal is this year or next year
  return [y - 1, y, y + 1].flatMap(  // next year too: it is used once this year's list is published
    (year) => SEAL_VARIANTS.map((v) => ({ params: { year: String(year), name: v }, props: { v, year } })));
}
export const GET: APIRoute = ({ props }) => {
  const p = props as { v: string; year: number };
  return new Response(drawSeal(p.v, p.year), { headers: { 'content-type': 'image/svg+xml; charset=utf-8' } });
};
