// Files for firms selected to "נבחרי השנה": plain SVG, no script, no tracking.
//  dark / light / strip : the seal for the firm's site (links to the verification page)
//  certificate          : A4 landscape certificate to print (vector, also good for a print shop)
//  post                 : 1080x1080 image for social networks
// "sample-*" versions are for the kit page. A firm's own files exist only after it bought the kit for that year
// (fol_rank_entries.kit, set by the payment step); the verification page itself is free for every selected firm.
// Hebrew in SVG: with direction="rtl", text-anchor "start" is the right edge and "end" is the left edge.
import type { APIRoute } from 'astro';
import { areas, firms, layer3 } from '../../../lib/data';
import { BRAND } from '../../../config/brand';
import { P, abs } from '../../../config/routes';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const F = "font-family=\"'IBM Plex Sans Hebrew','Arial Hebrew',Arial,sans-serif\"";
const INK = '#16202A', GREEN = '#142338', BRASS = '#8C5A16', BRASS_L = '#E3C98F', MUTED = '#5B6470';
type Props = { v: string; year: number; area: string; tier: string; firm: string; verify: string; date: string };

/** splits a long name into at most two lines, at the space nearest the middle */
function lines(t: string, max: number): string[] {
  if (t.length <= max) return [t];
  const mid = t.length / 2; let best = -1;
  for (let i = 0; i < t.length; i++) if (t[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  return best < 0 ? [t] : [t.slice(0, best), t.slice(best + 1)];
}

function seal(v: string, year: number, area: string, tier: string) {
  const label = esc(`נבחרי השנה ${year}: ${area}`);
  if (v === 'strip') return `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="64" viewBox="0 0 280 64" role="img" aria-label="${label}">`
    + `<rect x="1" y="1" width="278" height="62" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><rect x="2" y="2" width="70" height="60" fill="${GREEN}"/>`
    + `<text x="37" y="40" text-anchor="middle" ${F} font-size="19" font-weight="700" fill="#FFFFFF">${year}</text>`
    + `<text x="266" y="26" text-anchor="start" direction="rtl" ${F} font-size="12" font-weight="600" fill="${BRASS}">נבחרי השנה · ${esc(BRAND.name)}</text>`
    + `<text x="266" y="48" text-anchor="start" direction="rtl" ${F} font-size="${area.length > 18 ? 13 : 15}" font-weight="700" fill="${INK}">${esc(area)}</text></svg>`;
  const dark = v === 'dark';
  const bg = dark ? GREEN : '#FFFFFF', ink = dark ? '#FFFFFF' : INK, acc = dark ? BRASS_L : BRASS, sub = dark ? '#B9C2D0' : MUTED, line = dark ? '#2C4262' : INK;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="220" viewBox="0 0 180 220" role="img" aria-label="${label}"><rect x="1" y="1" width="178" height="218" fill="${bg}" stroke="${line}" stroke-width="2"/><rect x="62" y="22" width="56" height="3" fill="${acc}"/><text x="90" y="52" text-anchor="middle" direction="rtl" ${F} font-size="14" font-weight="600" fill="${acc}">נבחרי השנה</text><text x="90" y="106" text-anchor="middle" ${F} font-size="52" font-weight="700" fill="${ink}">${year}</text><text x="90" y="138" text-anchor="middle" direction="rtl" ${F} font-size="${area.length > 14 ? 14 : 17}" font-weight="700" fill="${ink}">${esc(area)}</text><text x="90" y="160" text-anchor="middle" direction="rtl" ${F} font-size="12" fill="${sub}">${esc(tier)}</text><rect x="16" y="176" width="148" height="1" fill="${line}"/><text x="90" y="202" text-anchor="middle" direction="rtl" ${F} font-size="13" font-weight="700" fill="${ink}">${esc(BRAND.name)} · מאומת</text></svg>`;
}

function certificate(p: Props) {
  const W = 1123, H = 794, cx = W / 2;
  const name = lines(p.firm, 34); const fs = name.length > 1 || p.firm.length > 26 ? 40 : 50;
  const nameSvg = name.map((l, i) => `<text x="${cx}" y="${name.length > 1 ? 352 + i * 54 : 372}" text-anchor="middle" direction="rtl" ${F} font-size="${fs}" font-weight="700" fill="${INK}">${esc(l)}</text>`).join('');
  const y0 = name.length > 1 ? 470 : 448;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`תעודה: ${p.firm} נבחר לרשימת נבחרי השנה ${p.year}`)}">`
    + `<rect width="${W}" height="${H}" fill="#FBFAF6"/>`
    + `<rect x="28" y="28" width="${W - 56}" height="${H - 56}" fill="none" stroke="${GREEN}" stroke-width="3"/>`
    + `<rect x="40" y="40" width="${W - 80}" height="${H - 80}" fill="none" stroke="${BRASS}" stroke-width="1"/>`
    + `<text x="${cx}" y="112" text-anchor="middle" direction="rtl" ${F} font-size="18" font-weight="600" letter-spacing="2" fill="${BRASS}">${esc(BRAND.name)}</text>`
    + `<rect x="${cx - 40}" y="128" width="80" height="2" fill="${BRASS}"/>`
    + `<text x="${cx}" y="196" text-anchor="middle" direction="rtl" ${F} font-size="46" font-weight="700" fill="${GREEN}">נבחרי השנה ${p.year}</text>`
    + `<text x="${cx}" y="262" text-anchor="middle" direction="rtl" ${F} font-size="20" fill="${MUTED}">התעודה ניתנת ל</text>`
    + nameSvg
    + `<text x="${cx}" y="${y0}" text-anchor="middle" direction="rtl" ${F} font-size="24" font-weight="600" fill="${INK}">${esc(`בתחום ${p.area} · ${p.tier}`)}</text>`
    + `<text x="${cx}" y="${y0 + 56}" text-anchor="middle" direction="rtl" ${F} font-size="17" fill="${MUTED}">המשרד נבחר לפי שיטת דירוג שמפורסמת במלואה באתר, על סמך חוות דעת מאומתות של לקוחות ונתונים נוספים.</text>`
    + `<text x="${cx}" y="${y0 + 84}" text-anchor="middle" direction="rtl" ${F} font-size="17" fill="${MUTED}">הבחירה אינה תלויה בתשלום.</text>`
    // emblem
    + `<circle cx="${cx}" cy="${H - 150}" r="40" fill="${GREEN}"/><circle cx="${cx}" cy="${H - 150}" r="33" fill="none" stroke="${BRASS_L}" stroke-width="1.5"/>`
    + `<text x="${cx}" y="${H - 143}" text-anchor="middle" ${F} font-size="21" font-weight="700" fill="#FFFFFF">${p.year}</text>`
    + `<text x="${W - 96}" y="${H - 140}" text-anchor="start" direction="rtl" ${F} font-size="15" fill="${INK}">${esc(p.date ? 'פורסם בתאריך ' + p.date : '')}</text>`
    + `<text x="96" y="${H - 140}" text-anchor="end" direction="rtl" ${F} font-size="15" fill="${INK}">${esc(BRAND.name)} · מאומת</text>`
    + `<text x="${cx}" y="${H - 78}" text-anchor="middle" direction="rtl" ${F} font-size="13" fill="${MUTED}">לאימות התעודה:</text>`
    + `<text x="${cx}" y="${H - 58}" text-anchor="middle" direction="ltr" unicode-bidi="embed" ${F} font-size="${shortUrl(p.verify).length > 90 ? 11 : 13}" fill="${GREEN}">${esc(shortUrl(p.verify))}</text>`
    + `</svg>`;
}

function post(p: Props) {
  const S = 1080, cx = S / 2;
  const name = lines(p.firm, 24); const fs = name.length > 1 || p.firm.length > 20 ? 58 : 70;
  const nameSvg = name.map((l, i) => `<text x="${cx}" y="${name.length > 1 ? 560 + i * 74 : 590}" text-anchor="middle" direction="rtl" ${F} font-size="${fs}" font-weight="700" fill="#FFFFFF">${esc(l)}</text>`).join('');
  const y0 = name.length > 1 ? 740 : 700;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}" role="img" aria-label="${esc(`${p.firm} נבחר לרשימת נבחרי השנה ${p.year}`)}">`
    + `<rect width="${S}" height="${S}" fill="${GREEN}"/>`
    + `<rect x="44" y="44" width="${S - 88}" height="${S - 88}" fill="none" stroke="${BRASS_L}" stroke-width="2"/>`
    + `<text x="${cx}" y="190" text-anchor="middle" direction="rtl" ${F} font-size="34" font-weight="600" letter-spacing="2" fill="${BRASS_L}">נבחרי השנה</text>`
    + `<text x="${cx}" y="360" text-anchor="middle" ${F} font-size="170" font-weight="700" fill="#FFFFFF">${p.year}</text>`
    + `<rect x="${cx - 60}" y="410" width="120" height="3" fill="${BRASS_L}"/>`
    + nameSvg
    + `<text x="${cx}" y="${y0}" text-anchor="middle" direction="rtl" ${F} font-size="38" font-weight="600" fill="#DCE7E2">${esc(p.area)}</text>`
    + `<text x="${cx}" y="${y0 + 52}" text-anchor="middle" direction="rtl" ${F} font-size="30" fill="#B9C2D0">${esc(p.tier)}</text>`
    + `<text x="${cx}" y="${S - 110}" text-anchor="middle" direction="rtl" ${F} font-size="30" font-weight="700" fill="#FFFFFF">${esc(BRAND.name)} · מאומת</text>`
    + `</svg>`;
}

// the verification address in readable form (Hebrew letters, no "https://")
const shortUrl = (u: string) => { try { return decodeURI(u).replace(/^https?:\/\//, ''); } catch { return u.replace(/^https?:\/\//, ''); } };
const he = (iso: string | null) => (iso && /^\d{4}-\d{2}-\d{2}/.test(iso) ? `${iso.slice(8, 10)}.${iso.slice(5, 7)}.${iso.slice(0, 4)}` : '');
const VARIANTS = ['dark', 'light', 'strip', 'certificate', 'post'];

export async function getStaticPaths() {
  const L = await layer3(); const fs = await firms(); const out: any[] = [];
  for (const c of L.cycles) for (const v of VARIANTS) out.push({ params: { year: String(c.year), name: `sample-${v}` },
    props: { v, year: c.year, area: 'מקרקעין ונדל״ן', tier: 'דרגה ראשונה · כל הארץ', firm: 'שם המשרד לדוגמה', verify: abs(P.rankVerify(c.year, 'שם-המשרד')), date: he(c.publishOn) } });
  const pub = new Map(L.cycles.filter((c) => c.phase === 'published').map((c) => [c.year, c]));
  const seen = new Set<string>();
  for (const e of L.entries.filter((x) => pub.has(x.year))) {
    const f = fs.find((x) => x.id === e.firm); if (!f) continue;
    const k = e.year + f.slug; if (seen.has(k)) continue; seen.add(k);
    const mine = L.entries.filter((x) => x.year === e.year && x.firm === e.firm);
    if (!mine.some((x) => x.kit)) continue; // files only after the kit was bought
    const best = [...mine].sort((a, b) => a.tier - b.tier)[0];
    const area = areas().find((a) => a.slug === best.area)?.name || '';
    const props = { year: e.year, area: mine.length > 1 ? `${area} ועוד ${mine.length - 1}` : area, tier: `דרגה ${best.tier === 1 ? 'ראשונה' : 'שנייה'}`,
      firm: f.name, verify: abs(P.rankVerify(e.year, f.slug)), date: he(pub.get(e.year)!.publishOn) };
    for (const v of VARIANTS) out.push({ params: { year: String(e.year), name: `${f.slug}-${v}` }, props: { v, ...props } });
  }
  return out;
}
export const GET: APIRoute = ({ props }) => {
  const p = props as Props;
  const body = p.v === 'certificate' ? certificate(p) : p.v === 'post' ? post(p) : seal(p.v, p.year, p.area, p.tier);
  return new Response(body, { headers: { 'content-type': 'image/svg+xml; charset=utf-8' } });
};
