// Government offices shown on city pages ("משרדים ממשלתיים קרובים").
// Execution offices: the Enforcement and Collection Authority's annual report for 2025 (gov.il), checked against the
// offices' own pages on gov.il (6.12.2026). Land registry: the gov.il service branches pages (6.12.2026). An office
// with no confirmed current address has address: null and the page links to the official list instead.
// lat/lng are the city's centre (used only to pick the nearest offices, never shown as a map pin).
export type Office = { kind: 'execution' | 'land'; name: string; city: string; address: string | null; lat: number; lng: number; branch?: boolean };

export const OFFICE_SOURCES = {
  execution: {
    list: 'https://www.gov.il/he/government-service-branches/?officeId=c673e628-43e7-40e5-9610-19b2ffabce3b',
    report: 'https://www.gov.il/BlobFolder/generalpage/freedom_information_act/he/annual-reports-publications_info-freedom-eca-report-2025.pdf',
    phone: '*35592',
  },
  land: {
    list: 'https://www.gov.il/he/government-service-branches/?officeId=7f339ddd-6295-4025-8991-2c5a3ea2a76f',
    phone: '*8653',
  },
};

const X = (city: string, address: string | null, lat: number, lng: number): Office => ({ kind: 'execution', name: 'לשכת ההוצאה לפועל ' + city, city, address, lat, lng });
const L = (city: string, address: string | null, lat: number, lng: number, branch = false): Office => ({ kind: 'land', name: (branch ? 'שלוחת רישום מקרקעין ' : 'לשכת רישום מקרקעין ') + city, city, address, lat, lng, branch });

export const OFFICES: Office[] = [
  X('קריית שמונה', 'תל חי 100, קריית שמונה', 33.21, 35.57),
  X('צפת', 'העלייה ב׳ 4, מרכז צליל, צפת', 32.965, 35.496),
  X('טבריה', 'יוחנן בן זכאי 16, טבריה', 32.79, 35.53),
  X('נצרת', 'מעלה יצחק 14', 32.70, 35.32),
  X('עכו', 'שלום הגליל 1, עכו', 32.927, 35.083),
  X('קריות', 'דרך עכו 194, קריית ביאליק, קומה 4', 32.83, 35.09),
  X('חיפה', 'העצמאות 86, חיפה', 32.80, 35.0),
  X('חדרה', 'הנשיא 2, חדרה', 32.44, 34.92),
  X('עפולה', 'ירושלים 4, עפולה', 32.61, 35.29),
  X('בית שאן', 'רחוב שאול המלך, בית שאן', 32.497, 35.497),
  X('נתניה', 'שדרות בן צבי 18, קריית הממשלה, נתניה', 32.32, 34.86),
  X('כפר סבא', 'דרך השרון 12, מרכז שרונה, כפר סבא', 32.18, 34.91),
  X('פתח תקווה', 'הסיבים 18, פתח תקווה', 32.09, 34.89),
  X('ראשון לציון', 'דוד סחרוב 22, ראשון לציון', 31.96, 34.8),
  X('רחובות', 'אופנהיימר 10, רחובות', 31.89, 34.81),
  X('רמלה', 'דוד המלך 4, רמלה', 31.93, 34.87),
  X('תל אביב', 'המסגר 6, תל אביב יפו', 32.08, 34.78),
  X('ירושלים', 'הסדנא 19, תלפיות, ירושלים', 31.77, 35.21),
  X('אשדוד', 'צה״ל 4, קניון סי מול, קומה 9, אשדוד', 31.8, 34.65),
  X('אשקלון', 'כצנלסון 9, אשקלון', 31.67, 34.57),
  X('באר שבע', 'יצחק נפחא 25, מתחם G, באר שבע', 31.25, 34.79),
  X('דימונה', 'שדרות יגאל אלון פינת המעפילים, דימונה', 31.07, 35.03),
  X('אילת', 'סמטת עין החתול 3, אילת', 29.56, 34.95),

  L('תל אביב', 'שדרות מנחם בגין 125, קריית הממשלה, קומה 7, תל אביב יפו', 32.08, 34.78),
  L('ירושלים', 'בן יהודה 34, מגדל העיר, קומה 1, ירושלים', 31.78, 35.215),
  L('רחובות', 'אופנהיימר 10, פארק תמר, קומה 5, רחובות', 31.89, 34.81),
  L('אשדוד', 'הבנים 14, קניון סי מול, קומה 9, אשדוד', 31.8, 34.65, true),
  L('חולון', 'הסדן 8, קומה 3, חולון', 32.01, 34.78),
  L('נתניה', 'שדרות בן צבי 18, קריית הממשלה, קומה 4, נתניה', 32.32, 34.86),
  L('פתח תקווה', 'ההסתדרות 26, קומה 5, פתח תקווה', 32.09, 34.89),
  L('עכו', 'שלום הגליל 1, עכו', 32.927, 35.083, true),
  L('חיפה', null, 32.80, 35.0),
  L('באר שבע', null, 31.25, 34.79),
  L('נצרת', null, 32.70, 35.32),
  L('חדרה', null, 32.44, 34.92, true),
  L('ראשון לציון', null, 31.96, 34.8),
];

/** fax of each land registry office, copied from the office's own page on gov.il (21.12.2026). Only offices whose official
 *  page shows a fax are listed. Execution offices are not listed: their official pages show no fax. Keyed by city. */
export const LAND_FAX_CHECKED = '21.12.2026';
export const LAND_FAX: Record<string, string> = {
  'תל אביב': '02-6467827',
  'ירושלים': '02-6467815',
  'רחובות': '02-6467835',
  'אשדוד': '073-3929060',
  'חולון': '02-6467830',
  'נתניה': '02-6467988',
  'פתח תקווה': '02-6467833',
  'עכו': '02-6467432',
  'חיפה': '02-6467975',
  'באר שבע': '073-3922251 / 073-3922242',
  'נצרת': '02-6467819',
  'חדרה': '02-6467975',
};
export const officeFax = (o: Office) => (o.kind === 'land' ? LAND_FAX[o.city] || '' : '');

export const km = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
export const nearest = <T extends { lat: number; lng: number }>(from: { lat: number; lng: number }, list: T[], n: number) =>
  list.map((x) => ({ x, d: km(from, x) })).sort((a, b) => a.d - b.d).slice(0, n);

/** page slug for an office (10.12.2026: every execution and land registry office has its own page) */
export const officeSlug = (o: Office) => o.name.replace(/[׳״'"]/g, '').trim().replace(/\s+/g, '-');
export const officeBySlug = (slug: string) => OFFICES.find((o) => officeSlug(o) === slug);
