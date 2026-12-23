// URL map. Hebrew slugs (like the search queries people type). All page paths are built here, so a section can be
// renamed in one line. Paths are relative to the site base and always end with "/".
export const SEG = {
  areas: 'תחומים',              // /תחומים/  all practice areas
  cityLawyers: 'עורכי-דין',     // /עורכי-דין/<city>/  all lawyers in a city
  cities: 'ערים',               // /ערים/  all cities
  firm: 'משרד',                 // /משרד/<slug>/
  search: 'חיפוש',
  articles: 'מאמרים',
  authors: 'כותבים',
  tools: 'כלים',
  courts: 'בתי-משפט',
  offices: 'לשכות-הוצאה-לפועל-וטאבו', // /לשכות-הוצאה-לפועל-וטאבו/<office>/ (10.12.2026)
  join: 'הצטרפות-משרדים',
  addFirm: 'הוספת-משרד',        // free form for a firm that is not on the site yet (14.12.2026, split from the join page)
  providers: 'פרסום-לנותני-שירות', // businesses that are not law firms (12.12.2026)
  claim: 'ניהול-פרופיל',
  removal: 'בקשת-הסרה',
  editorial: 'מדיניות-עריכה',
  method: 'שיטת-הדירוג',
  terms: 'תנאי-שימוש',
  privacy: 'מדיניות-פרטיות',
  a11y: 'הצהרת-נגישות',
  cookies: 'מדיניות-עוגיות',
  contact: 'צור-קשר',
  sitemapPage: 'מפת-האתר',       // HTML site map for people (14.12.2026), linked from the footer
  about: 'אודות',
  // commerce and operations (noindex; the server function fol-api builds links to these same paths)
  order: 'הזמנה',               // checkout: package, places, firm details, payment
  portal: 'אזור-משרדים',        // firm sign-in, profile editing, renewals, reviews
  review: 'כתיבת-חוות-דעת',     // verified review form
  admin: 'ניהול-האתר',          // admin dashboard (admin role only)
  sponsored: 'תוכן-ממומן',      // sponsored articles (always labelled)
  // layer 3 (6.12.2026): forums, legal news, the yearly ranking and its kit, mail opt-out
  forum: 'שאלו-עורך-דין',        // /שאלו-עורך-דין/ all forums, /<area>/ one forum, /שאלה/<slug>/ one question
  news: 'חדשות',                // /חדשות/ legal news from official sources, /חדשות/<slug>/
  ranking: 'נבחרי-השנה',         // /נבחרי-השנה/ lists, /<year>/ערכה/ kit, /<year>/אימות/<firm>/ verification
  optout: 'הסרה-מדיוור',         // stop ranking notices (signed link)
  glossary: 'מילון-משפטי',        // short definitions of legal terms
  costs: 'כמה-עולה-עורך-דין',     // how lawyers' fees are set, by area, with official limits where the law sets them
  videos: 'סרטונים',               // /סרטונים/ all videos, /סרטונים/<situation>/ one video (16.12.2026)
  lawPrompts: 'ספריית-בקשות-לעורכי-דין',
  lawGuides: 'סדנאות-לעורכי-דין', // guides for lawyers (23.12.2026)
  life: 'מה-קורה-אצלכם',          // guides by life event; /<situation>/ a hub page per situation (13.12.2026)
  legalAid: 'לשכות-הסיוע-המשפטי',
  region: 'עורכי-דין-באזור',      // /עורכי-דין-באזור/<region>/ all firms of one region (13.12.2026)
  feeTariff: 'מחירון-שכר-טרחת-עורכי-דין', // the Bar's recommended minimum fee tariff with a calculator (13.12.2026)  // the Ministry of Justice legal aid offices (13.12.2026)
  numbers: 'עורכי-דין-במספרים',
  report2026: 'מפת-הדין-2026-במספרים', // the yearly report with fixed numbers (10.12.2026)
  dbHub: 'מאגרי-מידע',            // 20.12.2026 owner: official public registers (companies, amutot, brokers, appraisers, notaries)
  dbShell: 'תבנית-מאגר',          // noindex frame that functions/[[path]].js fills for the register pages (not linked, not in the sitemap)
  firmsAz: 'משרדים-לפי-א-ב',        // every firm, A to Z by Hebrew letter (one plain link per firm, for visitors and crawlers)    // the directory in numbers, rebuilt with every build
} as const;

const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
const j = (...p: string[]) => p.filter(Boolean).join('/') + '/';

/** path without base, e.g. "עורך-דין-מקרקעין/תל-אביב-יפו/" ("" for home) */
export const P = {
  home: () => '',
  page: (k: keyof typeof SEG) => j(SEG[k]),
  area: (heSlug: string) => j(heSlug),
  areaCity: (heSlug: string, citySlug: string) => j(heSlug, citySlug),
  city: (citySlug: string) => j(SEG.cityLawyers, citySlug),
  firm: (slug: string) => j(SEG.firm, slug),
  article: (slug: string) => j(SEG.articles, slug),
  author: (slug: string) => j(SEG.authors, slug),
  tool: (slug: string) => j(SEG.tools, slug),
  court: (slug: string) => j(SEG.courts, slug),
  office: (slug: string) => j(SEG.offices, slug),
  forum: (areaHe: string) => j(SEG.forum, areaHe),
  topic: (slug: string) => j(SEG.forum, 'שאלה', slug),
  newsItem: (slug: string) => j(SEG.news, slug),
  sponsoredItem: (slug: string) => j(SEG.sponsored, slug),
  term: (slug: string) => j(SEG.glossary, slug),
  lawGuide: (slug: string) => j(SEG.lawGuides, slug),
  life: (slug: string) => j(SEG.life, slug),
  video: (slug: string) => j(SEG.videos, slug),
  region: (r: string) => j(SEG.region, r),
  lang: (heSlug: string) => j(heSlug),
  foreign: (slug: string) => j(slug),
  langCity: (heSlug: string, citySlug: string) => j(heSlug, citySlug),
  rankYear: (year: number) => j(SEG.ranking, String(year)),
  rankKit: (year: number) => j(SEG.ranking, String(year), 'ערכה'),
  rankVerify: (year: number, firm: string) => j(SEG.ranking, String(year), 'אימות', firm),
};

/** link for href attributes (base + path, Hebrew kept readable; browsers encode it) */
export const u = (path: string) => BASE + path;
/** absolute, percent-encoded URL for canonical, sitemaps, JSON-LD, RSS */
export const abs = (path: string) => (/^https:\/\//.test(path) ? path : new URL(encodeURI(BASE + path), import.meta.env.SITE).href);
