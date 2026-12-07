// Which covers the build draws: one per guide, one per sponsored article (and, in the preview only, one per test
// sponsored article so the live preview page can show it). Names are ASCII: covers/<slug>.svg and .png.
import { articles, areas, firms, sponsoredAll } from './data';
import { DB, PREVIEW } from '../config/brand';
import { coverSvg, GROUPS } from './covers';

export type CoverSpec = { name: string; title: string; label: string; group: string; area?: string };
const groupOf = (area?: string) => areas().find((a) => a.slug === area)?.group || 'אזרחי ומסחרי';

async function testSponsored(): Promise<any[]> {
  if (!PREVIEW || process.env.FOL_L3_FIXTURE) return [];
  try {
    const r = await fetch(`${DB.url}/rest/v1/rpc/fol_public_sponsored`, { method: 'POST', headers: { apikey: DB.key, Authorization: `Bearer ${DB.key}`, 'content-type': 'application/json' }, body: JSON.stringify({ p_slug: null, p_test: true }) });
    const j = r.ok ? await r.json() : []; return Array.isArray(j) ? j.filter((x) => x?.test && /^[a-z0-9-]{2,90}$/.test(x.slug || '')) : [];
  } catch { return []; }
}
/** the main practice area of a sponsored article: the firm's first area, else a guess from the advertiser's category */
export async function sponsorArea(firm: { slug: string | null; category?: string }) {
  const f = firm.slug ? (await firms()).find((x) => x.slug === firm.slug) : null;
  if (f?.areas?.length) return f.areas[0];
  const cat = String(firm.category || '');
  return areas().find((a) => cat && (cat.includes(a.name) || a.name.includes(cat)))?.slug;
}
let _specs: CoverSpec[] | null = null;
export async function coverSpecs(): Promise<CoverSpec[]> {
  if (_specs) return _specs;
  const out: CoverSpec[] = [];
  for (const a of articles()) {
    const main = areas().find((x) => x.slug === a.areas[0]);
    out.push({ name: a.slug, title: a.title, label: 'מדריך' + (main ? ' · ' + main.name : ''), group: groupOf(a.areas[0]), area: a.areas[0] });
  }
  const seen = new Set<string>();
  for (const s of [...(await sponsoredAll()), ...(await testSponsored())]) {
    if (seen.has(s.slug)) continue; seen.add(s.slug);
    const area = await sponsorArea(s.firm || { slug: null });
    out.push({ name: 'sp-' + s.slug, title: String(s.title), label: 'תוכן ממומן · ' + String(s.firm?.name || ''), group: groupOf(area), area });
  }
  return (_specs = out);
}
export const drawCover = (c: CoverSpec) => coverSvg({ title: c.title, label: c.label, group: c.group, area: c.area, seed: c.name });
export { GROUPS };
