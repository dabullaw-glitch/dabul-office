// Build-time data. Content (guides, articles, courts, tools) comes from the content/ folder, which
// scripts/sync-content.mjs fills from the writers' folder. Firms come from Supabase (fol_firms) when FOL_DB=1 and the
// tables exist; otherwise from the sample file. Everything is read once per build and cached.
import { restAll } from './restAll';
import { sealYear } from './seal';
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { DB, BRAND, PREVIEW, SETTINGS } from '../config/brand';
// @ts-ignore plain JS module shared with scripts/check.mjs
import { broken } from '../../scripts/guard-rules.mjs';
import intros from '../data/area-intros.json';
import citiesRaw from '../data/cities.json';
import firmsSample from '../data/firms.sample.json';
import plansRaw from '../data/plans.json';
import authorsRaw from '../data/authors.json';
import GLOSS from '../data/glossary.json';
import { catName, CAT_ORDER } from './ui';

const ROOT = path.resolve('content');
// older texts (and the scheduled writer's database rows) may still carry the old working name: swap it for the brand
const read = (p: string) => fs.readFileSync(p, 'utf8').replace(/פוליבוס/g, BRAND.name).replace(/Folivus/g, BRAND.nameLatin);
const exists = (p: string) => fs.existsSync(p);
const list = (dir: string, ext: string) =>
  exists(path.join(ROOT, dir)) ? fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(ext) && !f.startsWith('_')).sort() : [];

export type Src = { title: string; url: string };
export type Faq = { q: string; a: string };

function parseMd(file: string): { fm: any; body: string } | null {
  try {
    const t = read(file).replace(/^﻿/, '');
    const m = t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!m) return { fm: {}, body: t };
    return { fm: YAML.parse(m[1]) || {}, body: m[2] };
  } catch (e) {
    console.warn('[data] skipped (bad frontmatter):', file, String(e).slice(0, 120));
    return null;
  }
}
const arr = <T = any>(x: any): T[] => (Array.isArray(x) ? x : x ? [x] : []);
const srcs = (x: any): Src[] => arr(x).filter((s: any) => s && s.url).map((s: any) => ({ title: String(s.title || s.url), url: String(s.url) }));
const faqs = (x: any): Faq[] => arr(x).filter((f: any) => f && f.q && f.a).map((f: any) => ({ q: String(f.q), a: String(f.a) }));
const day = (x: any) => (x ? new Date(x instanceof Date ? x : String(x)) : null);
const validDay = (d: Date | null) => (d && !isNaN(+d) ? d : null);
/** publish gate: draft: true, or a non-empty todo_verify list = not ready. Hidden in production, badged in the preview. */
const isDraft = (fm: any) => fm?.draft === true || fm?.status === 'draft' || (Array.isArray(fm?.todo_verify) ? fm.todo_verify.length > 0 : !!fm?.todo_verify);

/** titles and meta descriptions carry no "fresh" year ("נכון ל-2026", "(מדריך 2026)", "ב-2026"): it goes stale and the
 *  page shows its own dates. Years of laws (e.g. "החוק מ-2018") are older and stay. Body text is not touched. */
const YR = '20(?:2[4-9]|3\\d)';
export const noYear = (s: string) => String(s || '')
  .replace(new RegExp(`\\s*\\((?:מדריך\\s+)?(?:נכון ל-?\\s*)?${YR}\\)`, 'g'), '')
  .replace(new RegExp(`,?\\s*(?:נכון ל-?|בשנת |לשנת |מינואר |ב-|ל-|ב|ל)?\\s?${YR}(?![0-9])`, 'g'), '')
  .replace(/\s+([,.:;])/g, '$1').replace(/,(?=[.:;]|$)/g, '').replace(/\s{2,}/g, ' ').trim();

// ---------- areas ----------
export type Area = {
  slug: string; he: string; name: string; group: string; title: string; intro: string; description: string;
  guide?: { body: string; faq: Faq[]; sources: Src[]; updated: Date | null; reviewedBy: string; seoTitle: string; draft: boolean };
};
let _areas: Area[] | null = null;
export function areas(): Area[] {
  if (_areas) return _areas;
  const file = exists(path.join(ROOT, 'AREAS.json')) ? path.join(ROOT, 'AREAS.json') : path.resolve('src/data/AREAS.json');
  const raw: any[] = JSON.parse(read(file));
  _areas = raw.map((a) => {
    const g = exists(path.join(ROOT, 'areas', a.slug + '.md')) ? parseMd(path.join(ROOT, 'areas', a.slug + '.md')) : null;
    const name = String(a.name);
    const title = a.he_slug === 'נוטריון' ? 'נוטריון' : 'עורך דין ' + name;
    const intro = (intros as Record<string, string>)[a.slug] || '';
    return {
      slug: a.slug, he: g?.fm?.he_slug && g.fm.he_slug === a.he_slug ? g.fm.he_slug : a.he_slug, name, group: a.group, title,
      intro, description: String(g?.fm?.description || intro),
      guide: g && g.body.trim().length > 200 && (PREVIEW || !isDraft(g.fm)) ? {
        body: g.body, faq: faqs(g.fm.faq), sources: srcs(g.fm.sources), updated: validDay(day(g.fm.updated)),
        reviewedBy: String(g.fm.reviewed_by || ''), seoTitle: noYear(String(g.fm.title || '')), draft: isDraft(g.fm),
      } : undefined,
    };
  });
  return _areas;
}
export const areaBySlug = (s: string) => areas().find((a) => a.slug === s);
export const areaGroups = () => {
  const m = new Map<string, Area[]>();
  for (const a of areas()) m.set(a.group, [...(m.get(a.group) || []), a]);
  return [...m.entries()].map(([group, items]) => ({ group, items }));
};

// ---------- cities ----------
export type City = { slug: string; he: string; name: string; region: string; lat: number | null; lng: number | null };
export const cities = (): City[] => (citiesRaw as any[]).map((c) => ({ slug: c.slug, he: c.he_slug, name: c.he, region: c.region, lat: c.lat ?? null, lng: c.lng ?? null }));
/** straight line distance in km between two city centres (the index knows cities, not exact office addresses) */
export function cityKm(a?: City | null, b?: City | null): number | null {
  if (!a || !b || a.lat == null || b.lat == null || a.lng == null || b.lng == null) return null;
  const R = 6371, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}
export const cityBySlug = (s: string) => cities().find((c) => c.slug === s);
export const REGIONS = ['מרכז', 'שרון', 'ירושלים', 'צפון', 'דרום'];

// ---------- plans ----------
export type Plan = { id: string; name: string; tier: number; price_year: number | null; price_note: string; is_final: boolean; pitch: string; features: string[]; highlight?: boolean };
export const plans = (): Plan[] => plansRaw.plans as Plan[];
export const addons = () => plansRaw.addons as { id: string; name: string; text: string; price_note: string }[];

// ---------- firms ----------
export type Firm = {
  id: string; slug: string; name: string; city: string; address: string; phone: string; website: string; areas: string[];
  branches?: { address: string; city: string }[]; // up to two more addresses on the same card (23.12.2026); the firm is listed only in its main city
  hours: Record<string, string> | null; plan: string; claimed: boolean; isSample: boolean; source: string; sourceUrl: string;
  collectedAt: string; featuredAreas: string[]; featuredCities: string[]; extended: any;
  // from the commerce layer (fol_firms): exact paid slots, card upgrade, verified-review score (never affected by payment)
  featuredSlots?: { area: string; city: string | null; home?: boolean }[] | null; extendedEnabled?: boolean;
  reviewAvg?: number | null; reviewCount?: number; rankScore?: number | null; hideOthers?: boolean;
  // trust facts (6.12.2026): languages, Zoom meetings, accessible office, license year checked against the Bar register, photo
  languages?: string[]; zoom?: boolean | null; accessible?: boolean | null; licenseYear?: number | null; licenseChecked?: boolean; photo?: string;
  google: { rating: number | null; count: number | null; placeId: string; checkedAt: string }; // shown only if SETTINGS.show_google_ratings
  reviews: Review[];
};
export type Review = { rating: number; title: string; body: string; author: string; area: string; method: string; date: string; reply: string; isSample: boolean };

const SAMPLE_REVIEWS: Record<string, Review[]> = {
  'dugma-aleph-mekarkein': [
    { rating: 5, title: 'ליווי מסודר בקניית דירה', body: 'זו חוות דעת לדוגמה. כך תיראה חוות דעת מאומתת: לקוח שקיבל שירות מהמשרד מספר בכמה משפטים איך היה התהליך.', author: 'מיכל ש.', area: 'real-estate', method: 'phone_otp', date: '2026-10-02', reply: 'תודה רבה. (תגובת משרד לדוגמה)', isSample: true },
    { rating: 4, title: 'זמינות טובה, היה עיכוב קטן', body: 'גם חוות דעת לדוגמה. באתר מוצגות גם חוות דעת שאינן מושלמות, כדי שהתמונה תהיה אמינה.', author: 'יוסי ק.', area: 'urban-renewal', method: 'invite', date: '2026-09-14', reply: '', isSample: true },
  ],
  'dugma-bet-mishpacha': [
    { rating: 5, title: 'יחס אישי', body: 'חוות דעת לדוגמה לצורך הצגת העיצוב בלבד.', author: 'רונית א.', area: 'family-law', method: 'phone_otp', date: '2026-08-21', reply: '', isSample: true },
  ],
};

let _firms: Firm[] | null = null;
// firm names and addresses come from the firms' own sites and sometimes carry en/em dashes; the site uses plain hyphens
const noDash = (s: unknown) => String(s ?? '').replace(/ [\u2013\u2014] /g, ' - ').replace(/[\u2013\u2014]/g, '-');
// 19.12.2026 (Yakir approved 18.12): names copied from Google sometimes carry words the site check forbids
// (a firm called "... מומחה לדיני משפחה" stopped every build). The site shows the name without them: a descriptor that
// starts with such a word is cut off when at least two words stay, otherwise only the word itself is removed.
const cleanName = (s: unknown) => {
  const orig = noDash(s);
  let t = orig.replace(/עורכי דין מומלצים/g, 'עורכי דין').replace(/עורך דין מומלץ/g, 'עורך דין')
    .replace(/\s*הטוב(ים)? ביותר/g, '').replace(/(^|\s)הכי(?=\s|$)/g, '$1');
  if (/מומח/.test(t)) {
    const cut = t.replace(/\s*\S*מומח.*$/, '').replace(/[\s,|:-]+$/, '').trim();
    t = cut.split(/\s+/).filter(Boolean).length >= 2 ? cut : t.replace(/\S*מומח\S*/g, '');
  }
  t = t.replace(/\s{2,}/g, ' ').replace(/^[\s,|:-]+|[\s,|:-]+$/g, '').trim();
  return t || (orig.replace(/\S*מומח\S*/g, '').trim() || 'משרד עורכי דין');
};
// 19.12.2026 (Yakir approved "כן"): firm data comes from outside (Google, the firms' own sites, the firms themselves), and
// one forbidden word in one firm used to stop the whole site. Every text of a firm now gets plain hyphens, and a text
// that still breaks a site rule (scripts/guard-rules.mjs, the same rules the final check uses) is left out of that
// firm's card (the name is cleaned by cleanName). Links and ids are kept. The build log lists what was left out.
const guardFirm = (f: any) => {
  const out: string[] = [];
  const walk = (v: any, key: string): any => {
    if (typeof v === 'string') {
      if (/^https?:\/\//.test(v) || ['id', 'slug', 'placeId'].includes(key)) return v;
      const s = key === 'name' ? cleanName(v) : noDash(v);
      const why = broken(s);
      if (!why) return s;
      out.push(`${key}: ${why}`);
      return key === 'name' ? 'משרד עורכי דין' : '';
    }
    if (Array.isArray(v)) return v.map((x) => walk(x, key));
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, k)]));
    return v;
  };
  const g = walk(f, '');
  const nameWhy = broken(g.name);
  if (nameWhy) { out.push(`name: ${nameWhy}`); g.name = 'משרד עורכי דין'; }
  if (out.length) console.warn(`[data] firm ${f.slug}: left out ${out.join(', ')}`);
  return g;
};
export async function firms(): Promise<Firm[]> {
  if (_firms) return _firms;
  if (process.env.FOL_DB === '1') {
    try {
      const cols = 'id,slug,name,city_slug,address,branches,phone,website,areas,hours,source,source_url,collected_at,is_sample,claimed,plan,featured_areas,featured_cities,extended,google_rating,google_reviews_count,google_place_id,google_checked_at,extended_enabled,featured_slots,review_avg,review_count,rank_score,hide_others,languages,zoom,accessible,license_year,license_checked_at,photo_url';
      const fx = process.env.FOL_L3_FIXTURE ? JSON.parse(fs.readFileSync(process.env.FOL_L3_FIXTURE, 'utf8')).fol_firms : null; // local check only
      const r = fx ? { ok: true, status: 200, rows: fx as any[] } : await restAll(DB.url, DB.key, `fol_firms?select=${cols}&order=name`); // all pages (15.12.2026)
      if (r.ok) {
        const rows: any[] = r.rows;
        _firms = rows.map((f) => ({
          id: f.id, slug: f.slug, name: cleanName(f.name), city: f.city_slug, address: noDash(f.address), phone: f.phone || '', website: f.website || '',
          branches: (Array.isArray(f.branches) ? f.branches : []).slice(0, 2).map((b: any) => ({ address: noDash(b?.address), city: String(b?.city_slug || '') })).filter((b: any) => b.address),
          areas: f.areas || [], hours: f.hours, plan: f.plan, claimed: f.claimed, isSample: f.is_sample, source: f.source,
          sourceUrl: f.source_url || '', collectedAt: f.collected_at || '', featuredAreas: f.featured_areas || [],
          featuredCities: f.featured_cities || [], extended: cardOf(!!f.extended_enabled, f.extended), featuredSlots: f.featured_slots || null, extendedEnabled: !!f.extended_enabled,
          reviewAvg: f.review_avg === null ? null : Number(f.review_avg), reviewCount: f.review_count || 0, rankScore: f.rank_score === null ? null : Number(f.rank_score), hideOthers: !!f.hide_others,
          languages: f.languages || [], zoom: f.zoom, accessible: f.accessible, licenseYear: f.license_year, licenseChecked: !!f.license_checked_at, photo: f.photo_url || '',
          google: { rating: f.google_rating, count: f.google_reviews_count, placeId: f.google_place_id || '', checkedAt: f.google_checked_at || '' }, reviews: [],
        })).map(guardFirm);
        return _firms;
      }
      console.warn('[data] fol_firms not readable, using the sample list:', r.status);
    } catch (e) { console.warn('[data] database not reachable, using the sample list'); }
    // a live build never falls back to the sample firms: failing keeps the last good version online
    if (!PREVIEW) throw new Error('[data] fol_firms not readable in a live build: stopping instead of publishing sample firms');
  }
  _firms = sampleFirms();
  return _firms;
}
/** the sample firms (marked "לדוגמה" everywhere). Also the stand-in cards of the preview while no firm has bought a
 *  card placement yet; the real site never shows them. */
export function sampleFirms(): Firm[] {
  return (firmsSample as any[]).map((f) => ({
    id: f.slug, slug: f.slug, name: f.name, city: f.city, address: f.address, phone: f.phone, website: f.website, areas: f.areas,
    hours: f.hours, plan: f.plan, claimed: f.claimed, isSample: true, source: 'sample', sourceUrl: '', collectedAt: '2026-11-25',
    featuredAreas: f.featured_areas, featuredCities: f.featured_cities, extended: f.extended || {},
    google: { rating: f.google_rating ?? null, count: f.google_reviews_count ?? null, placeId: '', checkedAt: '' }, reviews: SAMPLE_REVIEWS[f.slug] || [],
  }));
}
/** firms with a paid card for this area (or for the home page when no area): real paid placements first; in the
 *  preview only, sample cards when there are none yet. isSample marks the stand-ins. */
export async function featuredCards(area?: string, n = 4): Promise<Firm[]> {
  const fs = await firms();
  const paid = area ? rankFor(fs, area).featured : homeFeatured(fs);
  if (paid.some((f) => !f.isSample) || !PREVIEW) return paid.slice(0, n);
  const smp = fs.some((f) => f.isSample) ? fs.filter((f) => f.isSample) : sampleFirms();
  return [...paid, ...smp.filter((f) => !paid.includes(f) && (!area || f.areas.includes(area))), ...smp.filter((f) => !paid.includes(f) && area && !f.areas.includes(area))].slice(0, n);
}
export const isPaid = (f: Firm) => f.plan !== 'free';
// 22.12.2026 (owner): a basic card never shows what an upgraded card shows. The paid fields are cut in ONE place (cardOf, where the
// firms are read), so no page, tile, list or structured data can print them, whatever the table holds. Opening hours are basic.
export const hasExtended = (f: Firm) => !!f.extendedEnabled || (f.isSample && f.plan !== 'free');
export const cardOf = (open: boolean, x: any) => (open ? x || {} : x?.hours && Object.keys(x.hours).length ? { hours: x.hours } : {});
// fair daily rotation among paid firms in the same slot (same order all day, a new order every day; nobody buys first place)
const rotDay = new Date().toISOString().slice(0, 10);
const rot = (s: string) => { let h = 2166136261; for (const ch of s + rotDay) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
// the site operator's own office is shown first, outside the ranking, on the Netanya city page and the real estate in
// Netanya page (owner 12.12.2026); its score and place in the ranking are computed like every other firm's
const OWNER_FIRST: { area?: string; city: string }[] = [{ city: 'netanya' }, { area: 'real-estate', city: 'netanya' }];
const ownerFirst = (f: Firm, area?: string, city?: string) => f.slug === 'yakir-dabul-law' && OWNER_FIRST.some((o) => o.city === city && (o.area || undefined) === (area || undefined));
const featuredHere = (f: Firm, area?: string, city?: string) => {
  if (ownerFirst(f, area, city)) return true;
  if (!isPaid(f)) return false;
  if (f.featuredSlots && f.featuredSlots.length) return f.featuredSlots.some((s) => s.area === area && (s.city || undefined) === (city || undefined));
  return !!((area && f.featuredAreas.includes(area)) || (city && f.featuredCities.includes(city)) || f.plan === 'senior');
};
// the published order (shiitat ha-dirug): 1. fit to the area (main area first), 2. rating from verified reviews
// (plus the Google rating only when SETTINGS.show_google_ratings is on), 3. distance from the chosen city. Payment is not an input.
const fit = (f: Firm, area?: string) => (!area ? 0 : f.areas[0] === area ? 2 : f.areas.includes(area) ? 1 : 0);
const score = (f: Firm) => {
  const own = f.rankScore ?? (f.reviewAvg ?? (f.reviews.length ? f.reviews.reduce((s, r) => s + r.rating, 0) / f.reviews.length : 0));
  return SETTINGS.show_google_ratings && f.google.rating != null ? Math.max(own, 0) * 0.7 + Number(f.google.rating) * 0.3 : own;
};
// 14.12.2026 (owner): after the paid places, the order is by the number of verified reviews on the site; when none
// of them has any, by the number of Google reviews (kept in fol_firms by gplaces-rating, refreshed daily in turns);
// then the old order (fit to the area, review score, distance, name) breaks ties
const siteN = (f: Firm) => f.reviewCount || f.reviews.length || 0;
const gN = (f: Firm) => Number(f.google?.count) || 0;
const dist = (f: Firm, city?: string) => { if (!city) return 0; const k = cityKm(cityBySlug(f.city), cityBySlug(city)); return k == null ? 999 : k; };
/** the firms of one area page (nationwide, or one city): those that belong to it, and the paid places bought for exactly this
 *  page (22.12.2026). A package is sold for any area and city, so a firm from Netanya that bought Haifa stands on the Haifa page,
 *  above the ranking, and never inside the ranking of a city that is not its own. */
export const paidHere = (f: Firm, area: string, city?: string) => isPaid(f) && (f.featuredSlots || []).some((s) => s.area === area && (s.city || undefined) === (city || undefined));
export const firmsAt = (all: Firm[], area: string, city?: string) => all.filter((f) => (f.areas.includes(area) && (!city || f.city === city)) || paidHere(f, area, city));
/** paid (labelled) firms for this area/city first, in daily rotation; then the rest by the published review score, then by name.
 *  The score uses verified reviews only (shiitat ha-dirug page); paying never changes it. */
export function rankFor(list: Firm[], area?: string, city?: string) {
  const feat = (f: Firm) => featuredHere(f, area, city);
  return {
    featured: list.filter(feat).sort((a, b) => rot(a.slug) - rot(b.slug)),
    rest: list.filter((f) => !feat(f)).sort((a, b) => siteN(b) - siteN(a) || gN(b) - gN(a) || fit(b, area) - fit(a, area) || score(b) - score(a) || dist(a, city) - dist(b, city) || a.name.localeCompare(b.name, 'he')),
  };
}
/** the home page block: national packages (plus the legacy sample plan), in daily rotation */
export const homeFeatured = (list: Firm[]) => list.filter((f) => (f.featuredSlots || []).some((s) => s.home) || f.plan === 'national' || f.plan === 'senior').sort((a, b) => rot(a.slug) - rot(b.slug));
/** home "משרדים מהמאגר" fill (owner decision 8.12.2026): paid home cards first (labelled), then the owner's office
 *  pinned, then real firms from the directory in a fair daily rotation, until there are n cards. Unpaid cards carry
 *  no ad label; the rotation is not a ranking. */
export const HOME_PIN = 'yakir-dabul-law';
export async function homeCards(n = 8): Promise<{ f: Firm; ad: boolean }[]> {
  const fs = await firms();
  const paid = (await featuredCards(undefined, n)).filter((f) => !f.isSample);
  const out: { f: Firm; ad: boolean }[] = paid.map((f) => ({ f, ad: true }));
  const pin = fs.find((f) => f.slug === HOME_PIN && !f.isSample);
  if (pin && !paid.includes(pin)) out.push({ f: pin, ad: isPaid(pin) });
  const pool = fs.filter((f) => !f.isSample && !out.some((o) => o.f === f) && f.phone && f.areas.length).sort((a, b) => siteN(b) - siteN(a) || gN(b) - gN(a) || rot(a.slug) - rot(b.slug)); // 14.12.2026 (owner): most verified reviews first, then daily rotation
  for (const f of pool) { if (out.length >= n) break; out.push({ f, ad: false }); }
  return out.slice(0, n);
}
export const avg = (r: Review[]) => (r.length ? Math.round((r.reduce((s, x) => s + x.rating, 0) / r.length) * 10) / 10 : 0);

// ---------- authors ----------
export type Author = { slug: string; name: string; type: 'Person' | 'Organization'; role: string; bio: string; isSample: boolean; sameAs: string[] };
export const authors = (): Author[] => authorsRaw as Author[];
export const authorFor = (x: any): Author => {
  const s = String(x || '').trim();
  return authors().find((a) => a.slug === s || a.name === s) || authors().find((a) => a.slug === 'editorial')!;
};

// ---------- articles ----------
export type Article = {
  slug: string; he: string; title: string; description: string; areas: string[]; author: Author; reviewer: Author | null;
  published: Date | null; updated: Date | null; sources: Src[]; faq: Faq[]; body: string; words: number; isSample: boolean;
  scheduled: boolean; // published date is in the future: shown only in the preview, goes live on that day's build
  draft: boolean;
};
let _articles: Article[] | null = null;
export function articles(): Article[] {
  if (_articles) return _articles;
  _articles = list('articles', '.md').map((f) => {
    const d = parseMd(path.join(ROOT, 'articles', f));
    if (!d || !d.fm.title) return null;
    const fm = d.fm;
    const slug = String(fm.slug || f.replace(/\.md$/, ''));
    if (isDraft(fm) && !PREVIEW) return null;
    const pub = validDay(day(fm.published));
    const scheduled = !!pub && +pub > Date.now();
    if (scheduled && !PREVIEW) return null;
    return {
      slug, he: String(fm.he_slug || slug), title: noYear(String(fm.title)), description: String(fm.description || ''),
      areas: arr<string>(fm.area_slugs || fm.areas), author: authorFor(fm.author), reviewer: fm.reviewed_by ? authorFor(fm.reviewed_by) : null,
      // the shown "updated" date is never earlier than "published" (an article can be scheduled after its last edit)
      published: pub, updated: ((u) => (u && pub && +u < +pub ? pub : u))(validDay(day(fm.updated || fm.published))), sources: srcs(fm.sources),
      faq: faqs(fm.faq), body: d.body, words: d.body.split(/\s+/).filter(Boolean).length, isSample: !!fm.sample, scheduled, draft: isDraft(fm),
    } as Article;
  }).filter(Boolean) as Article[];
  _articles.sort((a, b) => +(b.published || 0) - +(a.published || 0));
  return _articles;
}

// ---------- tools ----------
export type ToolInput = { id: string; label: string; type: string; options?: any[]; required?: boolean; help?: string; default?: any; min?: number; max?: number; step?: number; placeholder?: string };
export type Tool = {
  slug: string; he: string; name: string; category: string; type: 'calculator' | 'generator'; description: string; inputs: ToolInput[];
  outputs: any[]; sources: Src[]; disclaimer: string; updated: Date | null; area: string; module: string | null; intro: string; faq: Faq[];
  draft: boolean;
};
let _tools: Tool[] | null = null;
export function tools(): Tool[] {
  if (_tools) return _tools;
  _tools = list('tools', '.json').map((f) => {
    try {
      const t = JSON.parse(read(path.join(ROOT, 'tools', f)));
      const slug = String(t.slug || f.replace(/\.json$/, ''));
      if (isDraft(t) && !PREVIEW) return null;
      const js = path.join(ROOT, 'tools', slug + '.js');
      return {
        slug, he: String(t.he_slug || slug), name: String(t.name), category: catName(String(t.category || '')),
        type: t.type === 'generator' ? 'generator' : 'calculator', description: String(t.description || ''),
        inputs: arr(t.inputs), outputs: arr(t.outputs), sources: srcs(t.sources), disclaimer: String(t.disclaimer || ''),
        updated: validDay(day(t.updated)), area: String(t.area_slug || arr(t.area_slugs)[0] || ''), module: exists(js) ? slug : null,
        intro: String(t.intro || t.explanation || ''), faq: faqs(t.faq), draft: isDraft(t),
      } as Tool;
    } catch (e) { console.warn('[data] skipped tool', f, String(e).slice(0, 100)); return null; }
  }).filter(Boolean) as Tool[];
  return _tools;
}
export const toolCategories = () => {
  const m = new Map<string, Tool[]>();
  for (const t of tools()) m.set(t.category, [...(m.get(t.category) || []), t]);
  const rank = (c: string) => (CAT_ORDER.indexOf(c) + 1 || 99);
  return [...m.entries()].sort((a, b) => rank(a[0]) - rank(b[0])).map(([category, items]) => ({ category, items: items.sort((x, y) => x.name.localeCompare(y.name, 'he')) }));
};

// ---------- courts ----------
export type Court = {
  slug: string; he: string; name: string; type: string; city: string; address: string; phone: string; hours: string;
  lat: number | null; lng: number | null; sources: Src[]; updated: Date | null; body: string; faq: Faq[];
  district: string; phoneNote: string; officialPage: string; draft: boolean;
  fax: string; // the court's fax, copied from its official gov.il page (fax_checked says when); empty when not verified
  hold: boolean; // the writers flagged it 'לא לפרסם לפני בירור': never in lists, maps, sitemap or search; page only in the preview
  access: { parking: string; transport: string; notes: string }; related: string[];
};
let _courts: Court[] | null = null;
export function courts(): Court[] {
  if (_courts) return _courts.filter((c) => !c.hold);
  _courts = list('courts', '.md').map((f) => {
    const d = parseMd(path.join(ROOT, 'courts', f));
    if (!d || !d.fm.name) return null;
    const fm = d.fm;
    if (isDraft(fm) && !PREVIEW) return null;
    const hold = arr<string>(fm.todo_verify).some((t) => /^\s*לא לפרסם/.test(String(t)));
    const ac = fm.accessibility || {};
    const hours = Array.isArray(fm.hours) ? fm.hours.join(' | ') : typeof fm.hours === 'object' && fm.hours ? Object.entries(fm.hours).map(([k, v]) => `${k}: ${v}`).join(' | ') : String(fm.hours || '');
    return {
      slug: String(fm.slug || f.replace(/\.md$/, '')), he: String(fm.he_slug || fm.slug), name: String(fm.name), type: String(fm.type || ''),
      city: String(fm.city || ''), address: String(fm.address || ''), phone: String(fm.phone || ''), hours,
      lat: typeof fm.lat === 'number' ? fm.lat : null, lng: typeof fm.lng === 'number' ? fm.lng : null, sources: srcs(fm.sources),
      updated: validDay(day(fm.updated)), body: d.body, faq: faqs(fm.faq),
      district: String(fm.district || ''), phoneNote: String(fm.phone_note || ''), fax: /^0\d{1,2}-\d{7}$/.test(String(fm.fax || '')) ? String(fm.fax) : '', officialPage: String(fm.official_page || ''), draft: isDraft(fm),
      hold, access: { parking: String(ac.parking || ''), transport: String(ac.public_transport || ''), notes: String(ac.notes || '') }, related: arr<string>(fm.related_courts),
    } as Court;
  }).filter(Boolean) as Court[];
  _courts.sort((a, b) => a.name.localeCompare(b.name, 'he'));
  return _courts.filter((c) => !c.hold);
}
/** every court page to build: held pages only in the preview (noindex, never listed) */
export const courtsAll = (): Court[] => { courts(); return (_courts || []).filter((c) => !c.hold || PREVIEW); };
/** address and official page of every court (for "near this city" boxes). The address and official page were checked
 *  on gov.il by the writers; a court page itself may still wait for other details (todo_verify), so its own page is
 *  linked only when it is published (page: true). Held courts are left out. */
export type CourtPlace = { name: string; type: string; he: string; address: string; lat: number; lng: number; official: string; page: boolean };
let _places: CourtPlace[] | null = null;
export function courtPlaces(): CourtPlace[] {
  if (_places) return _places;
  _places = list('courts', '.md').map((f) => {
    const d = parseMd(path.join(ROOT, 'courts', f)); const fm = d?.fm || {};
    if (!fm.name || typeof fm.lat !== 'number' || typeof fm.lng !== 'number' || !fm.address) return null;
    if (arr<string>(fm.todo_verify).some((t) => /^\s*לא לפרסם/.test(String(t)))) return null;
    const official = String(fm.official_page || '');
    if (!/^https:\/\/([a-z0-9-]+\.)*gov\.il\//.test(official)) return null;
    return { name: String(fm.name), type: String(fm.type || '') === 'magistrates' ? 'magistrate' : String(fm.type || ''), he: String(fm.he_slug || fm.slug), address: String(fm.address),
      lat: fm.lat, lng: fm.lng, official, page: !isDraft(fm) || PREVIEW } as CourtPlace;
  }).filter(Boolean) as CourtPlace[];
  return _places;
}
export const COURT_TYPES: [string, string, string][] = [
  ['supreme', 'בית המשפט העליון', 'בית המשפט העליון'], ['district', 'בתי המשפט המחוזיים', 'בית משפט מחוזי'], ['magistrate', 'בתי משפט השלום', 'בית משפט השלום'],
  ['family', 'בתי משפט לענייני משפחה', 'בית משפט לענייני משפחה'], ['youth', 'בתי משפט לנוער', 'בית משפט לנוער'], ['labor', 'בתי הדין לעבודה', 'בית הדין לעבודה'],
  ['local-affairs', 'בתי משפט לעניינים מקומיים', 'בית משפט לעניינים מקומיים'], ['rabbinical', 'בתי הדין הרבניים', 'בית דין רבני'],
  ['traffic', 'בתי המשפט לתעבורה', 'בית משפט לתעבורה'], ['traffic-tribunal', 'בית הדין לתעבורה', 'בית דין מינהלי'],
  ['sharia', 'בתי הדין השרעיים', 'בית דין שרעי'], ['druze', 'בתי הדין הדתיים הדרוזיים', 'בית דין דתי דרוזי'],
];
export const courtType = (t: string) => COURT_TYPES.find((x) => x[0] === (t === 'magistrates' ? 'magistrate' : t));

// ---------- helpers ----------
export const fmtDate = (d: Date | null | string) => {
  const x = typeof d === 'string' ? new Date(d) : d;
  return x && !isNaN(+x) ? x.toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
};
export const isoDate = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : undefined);
export const DAYS: [string, string][] = [['sun', 'ראשון'], ['mon', 'שני'], ['tue', 'שלישי'], ['wed', 'רביעי'], ['thu', 'חמישי'], ['fri', 'שישי'], ['sat', 'שבת']];


// ---------- layer 3: forums, news, ranking (public rows only, read with the public key; RLS hides the rest) ----------
// Read at build time. The nightly build (and a build after each new question or answer batch) keeps pages current.
async function pub<T = any>(q: string): Promise<T[]> {
  if (process.env.FOL_L3_FIXTURE) { // local check of the pages without the database (never set in the real builds)
    const fx = JSON.parse(fs.readFileSync(process.env.FOL_L3_FIXTURE, 'utf8')); const t = q.split('?')[0];
    return fx[t] || [];
  }
  try {
    const r = await restAll(DB.url, DB.key, q); // all pages, not only the first 1,000 rows (15.12.2026)
    return r.ok ? r.rows : [];
  } catch { return []; }
}
export type Forum = { slug: string; area: string; name: string; intro: string; moderator: string | null; moderatorUntil: string | null; sort: number };
// editorial: a common question written and answered by the site's editors (source 'editorial'), shown as "שאלה נפוצה" and
// signed "מערכת <brand>, מידע כללי". Real questions from visitors and answers from firms have source 'member' / 'firm'.
export type Topic = { id: string; forum: string; slug: string; title: string; body: string; city: string | null; answers: number; views: number; published: string; lastAnswer: string | null; editorial: boolean; seq: number; seoTitle: string | null; seoDescription: string | null };
export type Answer = { id: string; topic: string; firm: string | null; body: string; helpful: number; published: string; editorial: boolean };
// 8.12.2026: readable news addresses: the Hebrew title words plus the stored id (n-xxxx without "n-"), so the address is
// unique and stays the same even if two titles match. The old /חדשות/n-xxxx/ addresses redirect (scripts/news-redirects.mjs).
export function newsSlug(title: string, stored: string) {
  const words = String(title || '').replace(/["'׳״?!:,.()\[\]]/g, ' ').replace(/[^\u0590-\u05FF0-9a-zA-Z\s-]/g, ' ').trim().split(/[\s-]+/).filter(Boolean).slice(0, 7);
  const id = String(stored || '').replace(/^n-/, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  return words.length ? `${words.join('-')}-${id}` : String(stored);
}
export type News = { id: string; slug: string; old: string; kind: string; title: string; summary: string; body: string; source: string; url: string; areas: string[]; published: string };
export type RankCycle = { year: number; phase: string; opens: string | null; closes: string | null; publishOn: string | null; minReviews: number; weights: Record<string, number>; tiers: Record<string, number> };
export type RankEntry = { year: number; firm: string; area: string; region: string | null; tier: number; kit?: 'digital' | 'full' | null };
let _l3: { forums: Forum[]; topics: Topic[]; answers: Answer[]; news: News[]; cycles: RankCycle[]; entries: RankEntry[] } | null = null;
export async function layer3() {
  if (_l3) return _l3;
  const [fo, tp, an, nw, cy, en] = await Promise.all([
    pub('fol_forums?select=slug,area_slug,name,intro,moderator_firm_id,moderator_until,sort&order=sort'),
    pub('fol_forum_topics?select=id,forum_slug,slug,title,body,city_slug,answers_count,views,published_at,last_answer_at,source,seo_title,seo_description&order=published_at.desc&limit=5000'),
    pub('fol_forum_answers?select=id,topic_id,firm_id,body,helpful,published_at,source&order=helpful.desc,published_at.asc&limit=20000'),
    pub('fol_news?select=id,slug,kind,title,summary,body_md,source_name,source_url,area_slugs,published_at&order=published_at.desc&limit=2000'),
    pub('fol_rank_cycles?select=year,phase,opens,closes,publish_on,min_reviews,weights,tiers&order=year.desc'),
    pub('fol_rank_entries?select=year,firm_id,area_slug,region,tier,selected,kit'),
  ]);
  const today = new Date().toISOString().slice(0, 10);
  // Editorial common questions and answers carry no date anywhere (pages, schema, sitemaps, search): their stored dates
  // were set before the site existed, so they would mislead. Their order is kept as a plain number (seq), and an
  // editorial question's "last answer" is the newest real firm answer, if there is one.
  const answers: Answer[] = an.map((a: any) => ({ id: a.id, topic: a.topic_id, firm: a.firm_id || null, body: a.body, helpful: a.helpful, published: a.source === 'editorial' ? '' : a.published_at, editorial: a.source === 'editorial' }));
  const firmDay = (id: string) => answers.filter((a) => a.topic === id && !a.editorial && a.firm && a.published).map((a) => a.published).sort().pop() || null;
  const edOrder = tp.filter((t: any) => t.source === 'editorial').map((t: any) => String(t.published_at || '')).sort();
  _l3 = {
    forums: fo.map((f: any) => ({ slug: f.slug, area: f.area_slug, name: f.name, intro: f.intro || '', moderator: f.moderator_until && f.moderator_until >= today ? f.moderator_firm_id : null, moderatorUntil: f.moderator_until, sort: f.sort })),
    topics: tp.map((t: any) => { const ed = t.source === 'editorial'; return { id: t.id, forum: t.forum_slug, slug: t.slug, title: t.title, body: t.body, city: t.city_slug, answers: t.answers_count, views: t.views, published: ed ? '' : t.published_at, lastAnswer: ed ? firmDay(t.id) : t.last_answer_at, editorial: ed, seq: ed ? edOrder.indexOf(String(t.published_at || '')) : 0, seoTitle: t.seo_title || null, seoDescription: t.seo_description || null }; }),
    answers,
    // 22.12.2026: a source address with a dash in it (psakdin) is written encoded, the same address; the raw dash failed the build check
    news: nw.map((n: any) => ({ id: n.id, slug: newsSlug(n.title, n.slug), old: n.slug, kind: n.kind, title: n.title, summary: n.summary, body: n.body_md || '', source: n.source_name, url: String(n.source_url || '').replace(/[–—]/g, encodeURIComponent), areas: n.area_slugs || [], published: n.published_at })),
    cycles: cy.map((c: any) => ({ year: c.year, phase: c.phase, opens: c.opens, closes: c.closes, publishOn: c.publish_on, minReviews: c.min_reviews, weights: c.weights || {}, tiers: c.tiers || {} })),
    entries: en.map((e: any) => ({ year: e.year, firm: e.firm_id, area: e.area_slug, region: e.region, tier: e.tier, kit: e.kit || null })),
  };
  return _l3;
}
// lawyers of a firm (7.12.2026): what the firm's owner entered in the firm area. Only published lawyers of published
// firms, and only public columns (no license number), read with the public key at build time.
export type Lawyer = { id: string; firm: string; name: string; role: string; areas: string[]; languages: string[]; photo: string | null; sort: number };
let _lawyers: Map<string, Lawyer[]> | null = null;
export async function firmLawyers(firmId: string): Promise<Lawyer[]> {
  if (!_lawyers) {
    _lawyers = new Map();
    const rows = process.env.FOL_DB === '1' || process.env.FOL_L3_FIXTURE ? await pub('fol_firm_lawyers?select=id,firm_id,full_name,role,areas,languages,photo,sort&order=sort.asc,full_name.asc&limit=20000') : [];
    for (const r of rows as any[]) { const l: Lawyer = { id: r.id, firm: r.firm_id, name: noDash(r.full_name), role: r.role, areas: r.areas || [], languages: r.languages || [], photo: r.photo || null, sort: r.sort || 0 }; _lawyers.set(l.firm, [...(_lawyers.get(l.firm) || []), l]); }
  }
  return _lawyers.get(firmId) || [];
}
// the "אתר מומלץ" seal year: next year from November, but not before this year's "נבחרי השנה" list is published
export async function sealYearNow(d = new Date()): Promise<number> {
  const l = await layer3();
  return sealYear(d, l.cycles.map((c) => ({ year: c.year, phase: c.phase })));
}
// ---------- glossary (12.12.2026): the short list in data/glossary.json plus the terms in fol_glossary (public rows only).
// A database term with the same name replaces the file's one. A term gets its own page only when it has a real
// explanation (body of at least GLOSS_MIN_BODY characters); short ones stay on the glossary page only.
export const GLOSS_MIN_BODY = 400;
export type Term = { term: string; slug: string; def: string; body: string; area: string; source: string; url: string; published: string; updated: string; page: boolean };
let _gloss: Term[] | null = null;
export async function glossary(): Promise<Term[]> {
  if (_gloss) return _gloss;
  const rows = process.env.FOL_DB === '1' || process.env.FOL_L3_FIXTURE ? await pub('fol_glossary?select=term,slug,short_def,body_md,area_slug,source_name,source_url,published_at,updated_at&order=term&limit=20000') : [];
  const db: Term[] = (rows as any[]).filter((r) => r.term && r.short_def && /^[\u05D0-\u05EAa-z0-9]+(-[\u05D0-\u05EAa-z0-9]+)*$/.test(String(r.slug || '')))
    .map((r) => { const body = noDash(String(r.body_md || '')); return { term: noDash(r.term), slug: r.slug, def: noDash(r.short_def), body, area: r.area_slug || '', source: r.source_name || '', url: /^https:\/\//.test(String(r.source_url || '')) ? r.source_url : '', published: r.published_at || '', updated: r.updated_at || '', page: body.trim().length >= GLOSS_MIN_BODY }; });
  const names = new Set(db.map((t) => t.term));
  const file: Term[] = (GLOSS as any[]).filter((g) => !names.has(g.term)).map((g) => ({ term: g.term, slug: '', def: g.def, body: '', area: g.area || '', source: '', url: '', published: '', updated: '', page: false }));
  _gloss = [...file, ...db].sort((a, b) => a.term.localeCompare(b.term, 'he'));
  return _gloss;
}

/** glossary terms that have their own page, as link targets for running text (md.ts linkTerms) */
export async function termLinks(except = ''): Promise<{ term: string; href: string }[]> {
  const { u, P } = await import('../config/routes');
  return (await glossary()).filter((t) => t.page && t.slug !== except).map((t) => ({ term: t.term, href: u(P.term(t.slug)) }));
}

// 15.12.2026 (owner: "חייב קישורים פנימיים בין המאמרים ובין התכנים ובין כל התוכן שיש באתר"): the words in running text that
// link to other pages of the site, for linkTerms(): glossary terms (cls gl), "עורך דין <תחום>" and the longer area names to
// the area page, tool names to the tool, and a guide's short title (the part before a colon) to the guide.
let _siteLinks: { term: string; href: string; cls?: string }[] | null = null;
export async function siteLinks(): Promise<{ term: string; href: string; cls?: string }[]> {
  if (_siteLinks) return _siteLinks;
  const { u, P } = await import('../config/routes');
  const out: { term: string; href: string; cls?: string }[] = [...(await termLinks())];
  for (const a of areas()) {
    const href = u(P.area(a.he));
    const t = a.he.replace(/-/g, ' ');
    out.push({ term: t, href, cls: 'il' }, { term: t.replace(/^עורך דין/, 'עורכת דין'), href, cls: 'il' }, { term: t.replace(/^עורך דין/, 'עורכי דין'), href, cls: 'il' });
    if (a.name.length >= 4) out.push({ term: a.name, href, cls: 'il' }); // the area's own name ("התחדשות עירונית", "גירושין")
  }
  for (const t of tools()) if (!t.draft && t.name.length >= 8) out.push({ term: t.name, href: u(P.tool(t.he)), cls: 'il' });
  // 20.12.2026 (owner: links between the articles, always): a guide's topic, the part of its title before a colon or a
  // comma (or the whole title when it is short), links to that guide wherever another page mentions it
  for (const g of articles()) {
    if (g.draft || g.isSample) continue;
    const short = g.title.split(/[:：,]/)[0].replace(/[?!.]+$/, '').trim();
    const w = short.split(/\s+/).length;
    if (w >= 2 && w <= 7 && short.length >= 6) out.push({ term: short, href: u(P.article(g.he)), cls: 'ra' });
  }
  return (_siteLinks = out);
}

export const NEWS_KIND: Record<string, string> = { news: 'עדכון', ruling: 'פסיקה', law: 'חקיקה', regulation: 'תקנות', procedure: 'נוהל' };

export const LANGS: Record<string, string> = { he: 'עברית', en: 'אנגלית', ru: 'רוסית', ar: 'ערבית', fr: 'צרפתית', am: 'אמהרית', es: 'ספרדית', yi: 'יידיש' };
// language pages (12.12.2026): "עורך דין דובר רוסית" and so on, built from the languages each firm states on its own site
// or in its profile. Stored either as a code (en) or as the Hebrew name the profile form uses (אנגלית); both count.
export const LANG_PAGES = ['en', 'ru', 'ar', 'fr', 'es', 'am', 'yi'].map((code) => ({ code, name: LANGS[code], he: 'עורך-דין-דובר-' + LANGS[code] }));
// pages in the language itself (12.12.2026), for people who search in English, Russian, French or Spanish
export const LANG_FOREIGN: Record<string, { slug: string; lang: string; h1: string; lead: string; note: string; byCity: string; disc: string; he: string; count: (n: number) => string }> = {
  en: { slug: 'english-speaking-lawyer-israel', lang: 'en', h1: 'English-speaking lawyers in Israel', byCity: 'By city', he: 'לגרסה בעברית',
    lead: "Law firms in Israel that say they can serve clients in English, by city. The language information comes from each firm's own website or its profile on this site. Please confirm in your first call who at the firm speaks English and in which areas of law.",
    note: 'Firm names and details below are shown in Hebrew, as published by the firms.',
    disc: 'This list is general information, not a recommendation and not legal advice. Some firms appear in a prominent place in return for payment; this does not change their rating.',
    count: (n) => (n === 1 ? '1 firm' : `${n} firms`) },
  ru: { slug: 'russian-speaking-lawyer-israel', lang: 'ru', h1: 'Русскоязычные адвокаты в Израиле', byCity: 'По городам', he: 'לגרסה בעברית',
    lead: 'Адвокатские конторы в Израиле, которые указывают, что обслуживают клиентов на русском языке, по городам. Информация о языке взята с сайта самой конторы или из её профиля на нашем сайте. Уточните при первом звонке, кто в конторе говорит по-русски и в каких областях права.',
    note: 'Названия и данные контор ниже приведены на иврите, так, как их опубликовали сами конторы.',
    disc: 'Этот список носит общий информационный характер и не является рекомендацией или юридической консультацией. Некоторые конторы показаны на заметном месте за плату; это не влияет на их рейтинг.',
    count: (n) => `контор: ${n}` },
  fr: { slug: 'french-speaking-lawyer-israel', lang: 'fr', h1: 'Avocats francophones en Israël', byCity: 'Par ville', he: 'לגרסה בעברית',
    lead: "Cabinets d'avocats en Israël qui indiquent pouvoir recevoir des clients en français, par ville. L'information sur la langue provient du site du cabinet ou de son profil sur notre site. Vérifiez lors du premier appel qui parle français au cabinet et dans quels domaines du droit.",
    note: 'Les noms et coordonnées des cabinets ci-dessous sont affichés en hébreu, tels que publiés par les cabinets.',
    disc: "Cette liste est une information générale, et non une recommandation ou un conseil juridique. Certains cabinets apparaissent à une place en vue contre paiement ; cela ne change pas leur classement.",
    count: (n) => (n === 1 ? '1 cabinet' : `${n} cabinets`) },
  es: { slug: 'spanish-speaking-lawyer-israel', lang: 'es', h1: 'Abogados de habla hispana en Israel', byCity: 'Por ciudad', he: 'לגרסה בעברית',
    lead: 'Despachos de abogados en Israel que indican que atienden a clientes en español, por ciudad. La información sobre el idioma proviene del sitio web del despacho o de su perfil en nuestro sitio. Confirme en la primera llamada quién habla español en el despacho y en qué áreas del derecho.',
    note: 'Los nombres y datos de los despachos se muestran en hebreo, tal como los publicaron los despachos.',
    disc: 'Esta lista es información general y no una recomendación ni asesoramiento legal. Algunos despachos aparecen en un lugar destacado a cambio de un pago; esto no cambia su clasificación.',
    count: (n) => (n === 1 ? '1 despacho' : `${n} despachos`) },
};
export const speaks = (f: { languages?: string[] }, code: string) => (f.languages || []).some((l) => l === code || l === LANGS[code]);
// firms selected in the latest published ranking year, and forum answers per firm (for cards and filters)
export async function trust() {
  const L = await layer3();
  const pub = L.cycles.filter((c) => c.phase === 'published').map((c) => c.year).sort((a, b) => b - a)[0];
  const ranked = new Set(L.entries.filter((e) => e.year === pub).map((e) => e.firm));
  const answers = new Map<string, number>(); L.answers.forEach((a) => { if (a.firm) answers.set(a.firm, (answers.get(a.firm) || 0) + 1); });
  return { ranked, answers, year: pub || null };
}

// ---------- sponsored articles (paid, approved by the advertiser, always labelled). Built as real pages so search
// engines can read them; links inside are regular follow links (13.12.2026). Test articles stay in the live preview page only.
export type Sponsored = { slug: string; title: string; body: string; published: string; cover?: string; firm: { slug: string | null; name: string; phone?: string; website?: string; category?: string } };
let _sp: Sponsored[] | null = null;
async function spRpc(b: { p_slug: string | null; p_test: boolean }): Promise<any[]> {
  if (process.env.FOL_L3_FIXTURE) { const fx = JSON.parse(fs.readFileSync(process.env.FOL_L3_FIXTURE, 'utf8')); const l = fx['rpc/fol_public_sponsored'] || []; return b.p_slug ? l.filter((x: any) => x.slug === b.p_slug) : l.map((x: any) => ({ ...x, body_md: null })); }
  try {
    const r = await fetch(`${DB.url}/rest/v1/rpc/fol_public_sponsored`, { method: 'POST', headers: { apikey: DB.key, Authorization: `Bearer ${DB.key}`, 'content-type': 'application/json' }, body: JSON.stringify(b) });
    const j = r.ok ? await r.json() : []; return Array.isArray(j) ? j : [];
  } catch { return []; }
}
export async function sponsoredAll(): Promise<Sponsored[]> {
  if (_sp) return _sp;
  const out: Sponsored[] = [];
  for (const a of await spRpc({ p_slug: null, p_test: false })) {
    if (!a?.slug || !/^[a-z0-9-]{2,90}$/.test(a.slug) || a.test) continue;
    const [full] = await spRpc({ p_slug: a.slug, p_test: false });
    if (!full?.body_md) continue;
    const cover = /^https:\/\/[a-z0-9]+\.supabase\.co\/storage\/v1\/object\/public\/fol-public\/media\/[\w\-/.]+\.(png|jpe?g|webp)$/i.test(String(full.cover || '')) ? String(full.cover) : undefined;
    out.push({ slug: a.slug, title: String(full.title || ''), body: String(full.body_md), published: String(full.published_at || '').slice(0, 10), cover, firm: full.firm || { slug: null, name: '' } });
  }
  return (_sp = out);
}

// ---------- the "אתר מומלץ" seal (owner, 7.12.2026): valid only for firms with a paid package (an active placement, or a
// paid kit, rank or card order within its period). fol_public_seal returns their slugs. Read once per build; on any
// error the set is empty, so no profile claims a valid seal it may not have.
let _seal: Set<string> | null = null;
export async function sealFirms(): Promise<Set<string>> {
  if (_seal) return _seal;
  let l: any[] = [];
  if (process.env.FOL_L3_FIXTURE) { const fx = JSON.parse(fs.readFileSync(process.env.FOL_L3_FIXTURE, 'utf8')); l = fx['rpc/fol_public_seal'] || []; }
  else if (process.env.FOL_DB === '1') {
    try {
      const r = await fetch(`${DB.url}/rest/v1/rpc/fol_public_seal`, { method: 'POST', headers: { apikey: DB.key, Authorization: `Bearer ${DB.key}`, 'content-type': 'application/json' }, body: JSON.stringify({ p_test: false }) });
      const j = r.ok ? await r.json() : []; l = Array.isArray(j) ? j : [];
    } catch { l = []; }
  }
  return (_seal = new Set(l.filter((x) => typeof x === 'string')));
}
