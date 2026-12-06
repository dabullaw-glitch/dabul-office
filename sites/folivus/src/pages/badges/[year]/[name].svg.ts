// Badge images for selected firms ("נבחרי השנה"): plain SVG, no script, no tracking. Three versions per firm and year,
// plus "sample-*" for the kit page. Only published, selected rows get a firm badge.
import type { APIRoute } from 'astro';
import { areas, firms, layer3 } from '../../../lib/data';
import { BRAND } from '../../../config/brand';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const F = "font-family=\"'IBM Plex Sans Hebrew','Arial Hebrew',Arial,sans-serif\"";
function svg(v: string, year: number, area: string, tier: string) {
  if (v === 'strip') return `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="64" viewBox="0 0 260 64" role="img" aria-label="${esc(`נבחרי השנה ${year}: ${area}`)}"><rect x="1" y="1" width="258" height="62" fill="#FFFFFF" stroke="#16202A" stroke-width="2"/><rect x="200" y="1" width="59" height="62" fill="#1F4B40"/><text x="229.5" y="40" text-anchor="middle" ${F} font-size="18" font-weight="700" fill="#FFFFFF">${year}</text><text x="188" y="27" text-anchor="end" direction="rtl" ${F} font-size="13" font-weight="600" fill="#7A5214">נבחרי השנה</text><text x="188" y="47" text-anchor="end" direction="rtl" ${F} font-size="15" font-weight="700" fill="#16202A">${esc(area)}</text><text x="12" y="47" ${F} font-size="10" fill="#5B6470" direction="rtl">${esc(BRAND.name)}</text></svg>`;
  const dark = v === 'dark';
  const bg = dark ? '#1F4B40' : '#FFFFFF', ink = dark ? '#FFFFFF' : '#16202A', acc = dark ? '#E3C98F' : '#8C5A16', sub = dark ? '#BFD0C9' : '#5B6470', line = dark ? '#3D6A5E' : '#16202A';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="220" viewBox="0 0 180 220" role="img" aria-label="${esc(`נבחרי השנה ${year}: ${area}`)}"><rect x="1" y="1" width="178" height="218" fill="${bg}" stroke="${line}" stroke-width="2"/><rect x="62" y="22" width="56" height="3" fill="${acc}"/><text x="90" y="52" text-anchor="middle" direction="rtl" ${F} font-size="14" font-weight="600" fill="${acc}">נבחרי השנה</text><text x="90" y="106" text-anchor="middle" ${F} font-size="52" font-weight="700" fill="${ink}">${year}</text><text x="90" y="138" text-anchor="middle" direction="rtl" ${F} font-size="${area.length > 14 ? 14 : 17}" font-weight="700" fill="${ink}">${esc(area)}</text><text x="90" y="160" text-anchor="middle" direction="rtl" ${F} font-size="12" fill="${sub}">${esc(tier)}</text><rect x="16" y="176" width="148" height="1" fill="${line}"/><text x="90" y="202" text-anchor="middle" direction="rtl" ${F} font-size="13" font-weight="700" fill="${ink}">${esc(BRAND.name)} · מאומת</text></svg>`;
}
export async function getStaticPaths() {
  const L = await layer3(); const fs = await firms(); const out: any[] = [];
  for (const c of L.cycles) for (const v of ['dark', 'light', 'strip']) out.push({ params: { year: String(c.year), name: `sample-${v}` }, props: { v, year: c.year, area: 'מקרקעין ונדל״ן', tier: 'דרגה ראשונה · כל הארץ' } });
  const pubYears = new Set(L.cycles.filter((c) => c.phase === 'published').map((c) => c.year));
  const seen = new Set<string>();
  for (const e of L.entries.filter((x) => pubYears.has(x.year))) {
    const f = fs.find((x) => x.id === e.firm); if (!f) continue;
    const k = e.year + f.slug; if (seen.has(k)) continue; seen.add(k);
    const mine = L.entries.filter((x) => x.year === e.year && x.firm === e.firm);
    const best = mine.sort((a, b) => a.tier - b.tier)[0];
    const area = areas().find((a) => a.slug === best.area)?.name || '';
    for (const v of ['dark', 'light', 'strip']) out.push({ params: { year: String(e.year), name: `${f.slug}-${v}` }, props: { v, year: e.year, area: mine.length > 1 ? `${area} ועוד ${mine.length - 1}` : area, tier: `דרגה ${best.tier === 1 ? 'ראשונה' : 'שנייה'}` } });
  }
  return out;
}
export const GET: APIRoute = ({ props }) => new Response(svg((props as any).v, (props as any).year, (props as any).area, (props as any).tier), { headers: { 'content-type': 'image/svg+xml; charset=utf-8' } });
