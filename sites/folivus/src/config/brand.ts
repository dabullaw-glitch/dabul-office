// THE ONE PLACE for the brand (renamed 7.12.2026 to "מפת הדין"). The live address still comes from launch.json / SITE_URL;
// domainLabel is only the printed address on seals and covers (lawmap.co.il, not bought yet).
export const BRAND = {
  name: 'מפת הדין',           // shown in the logo, titles, footer, schema
  nameLatin: 'LawMap',        // latin name for schema alternateName and llms.txt
  domainLabel: 'lawmap.co.il', // printed on seals and covers
  tagline: 'מדריך עורכי הדין והמידע המשפטי בישראל',
  short: 'מדריך עורכי דין לפי תחום ועיר, מדריכים משפטיים בשפה פשוטה, מחשבונים ומחוללי מסמכים.',
  description:
    'מאגר משרדי עורכי דין לפי תחום ועיר, חוות דעת מאומתות של לקוחות, מדריכים משפטיים עם מקורות ותאריך עדכון, מחשבונים ומחוללי מסמכים לשימוש הציבור.',
  // public contact address on legal pages, the contact page and the schema (owner decision 7.12.2026)
  email: 'info@lawmap.co.il',
  // public phone of the operator (the law office), used on legal pages and the contact page
  phone: '09-8613413',
  // accessibility coordinator named in the accessibility statement (reg. 35)
  a11yName: 'עו״ד יקיר דבול',
  // The operator and seller (issues the invoices). Owner decision 7.12.2026: the law office operates the site and
  // sells; this is disclosed openly in the footer, About (מי מפעיל את האתר), terms 9.1 and 10, and llms.txt.
  legalName: 'יקיר דבול - משרד עורכי דין',
  legalAddress: 'רח׳ רזיאל 1, נתניה',
  foundingYear: 2026,
  // logo colors live in the CSS; the mark is drawn in components/Logo.astro
};

// Site address comes from the build (SITE_URL + BASE in astro.config.mjs), never from here.
export const PREVIEW = process.env.PREVIEW !== '0';

// Site switches. show_google_ratings: shows the Google rating and review count on firm cards and profiles (with
// "דירוג מגוגל" attribution). OFF by default: no Google API calls or billing until the owner approves the cost.
// Turn on with FOL_SHOW_GOOGLE=1 in the build once the fields are filled.
export const SETTINGS = {
  show_google_ratings: process.env.FOL_SHOW_GOOGLE === '1',
};

// Supabase (shared project). Public key only; tables are protected by row level security and writes go through
// the database function fol_submit. FORMS_LIVE stays false until the fol_ migration is applied and approved.
// Google rating on firm pages (owner decision 9.12.2026). Google's terms let us store only the place ID; the rating is
// read live from Google in the visitor's browser and shown with Google's attribution, never stored. This is a browser key:
// public by design, restricted in Google Cloud (project lawmap-ratings) to https://lawmap.co.il/* and to Places API (New),
// with a daily cap of 30 rating reads (inside Google's free monthly allowance), so it cannot cost money.
export const PLACES_KEY = 'AIzaSyBOFoqAzGxwMLjWaTPVMywqzdD25JrhoTM';

export const DB = {
  url: 'https://mgjmnvpnovkewvqevjmz.supabase.co',
  key: 'sb_publishable_VlbYeA-oSqVs28QSWXtwJA_VoMt8p6j',
  formsLive: process.env.FOL_FORMS === '1',
};
