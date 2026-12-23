// JSON-LD builders. Only real fields: nothing is filled with guesses (no fake ratings, no prices that are not final).
import { BRAND } from '../config/brand';
import { abs, P, SEG } from '../config/routes';
import type { Firm, Article, Faq, Area, City, Tool, Court, Author } from './data';
import { DAYS, isoDate, noYear } from './data';

export const orgId = () => abs('') + '#org';
export const siteId = () => abs('') + '#site';

// one entity everywhere: the Hebrew name, with the Latin name and the printed address as alternate names
const altNames = () => [...new Set([BRAND.nameLatin, (BRAND as any).domainLabel].filter(Boolean))];
export const organization = () => ({
  '@type': 'Organization', '@id': orgId(), name: BRAND.name, alternateName: altNames(), url: abs(''),
  logo: { '@type': 'ImageObject', '@id': abs('') + '#logo', url: abs('icon-512.png'), width: 512, height: 512, caption: BRAND.name },
  image: { '@id': abs('') + '#logo' },
  description: BRAND.description, foundingDate: String(BRAND.foundingYear), areaServed: { '@type': 'Country', name: 'ישראל' },
  // E-E-A-T: where the site explains how content is written and checked, and how lists and ranking are built
  publishingPrinciples: abs(P.page('editorial')), ethicsPolicy: abs(P.page('method')),
  ...(BRAND.email ? { email: BRAND.email } : {}),
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', url: abs(P.page('contact')), availableLanguage: 'he', ...(BRAND.email ? { email: BRAND.email } : {}) },
  // 15.12.2026 (owner): the hidden markup no longer names the law office as parent organization, nor its address or phone
  // 17.12.2026: the site's own official channels (the same links as the footer)
  sameAs: ['https://www.facebook.com/1516646801530619', 'https://www.youtube.com/@lawmapil'],
});


export const website = () => ({
  '@type': 'WebSite', '@id': siteId(), url: abs(''), name: BRAND.name, alternateName: altNames(), inLanguage: 'he-IL', publisher: { '@id': orgId() },
  potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: abs(P.page('search')) + '?q={search_term_string}' }, 'query-input': 'required name=search_term_string' },
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});

export const faqPage = (faq: Faq[]) => faq.length ? ({
  '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}) : null;

export const itemList = (name: string, items: { name: string; path: string }[]) => ({
  '@type': 'ItemList', name, numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.path) })),
});

const person = (a: Author) => a.type === 'Person'
  ? { '@type': 'Person', name: a.name, jobTitle: a.role, url: abs(P.author(a.slug)), ...(a.sameAs.length ? { sameAs: a.sameAs } : {}) }
  : { '@id': orgId() };

// dateModified is never earlier than datePublished (an article can be scheduled after its last edit)
const modified = (pub: Date | null, upd: Date | null) => isoDate(pub && upd && +upd < +pub ? pub : upd || pub);
export const article = (a: Article, path: string) => ({
  '@type': 'Article', '@id': abs(path) + '#article', headline: a.title, description: noYear(a.description), inLanguage: 'he-IL', mainEntityOfPage: abs(path),
  isPartOf: { '@id': siteId() },
  datePublished: isoDate(a.published), dateModified: modified(a.published, a.updated), author: person(a.author),
  ...(a.reviewer ? { reviewedBy: person(a.reviewer) } : {}), publisher: { '@id': orgId() }, wordCount: a.words,
  ...(a.sources.length ? { citation: a.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) } : {}),
  image: abs('covers/' + a.slug + '.png'), // the article's own cover (src/lib/coverlist.ts draws one per article)
});

// 17.12.2026: an information page (glossary term, life situation, court) as an Article with its real dates, so AI tools and
// search engines can read when it was written and checked. Only when a real date exists; never a made-up one.
export const infoArticle = (o: { title: string; description: string; path: string; published?: string | Date | null; modified?: string | Date | null; about?: string }) => {
  const pub = o.published ? isoDate(new Date(o.published as any)) : '';
  const mod = o.modified ? isoDate(new Date(o.modified as any)) : '';
  if (!pub && !mod) return null;
  const p = pub || mod, m = mod && mod >= p ? mod : p;
  return { '@type': 'Article', '@id': abs(o.path) + '#article', headline: o.title, description: noYear(o.description), inLanguage: 'he-IL',
    mainEntityOfPage: abs(o.path), isPartOf: { '@id': siteId() }, datePublished: p, dateModified: m, author: { '@id': orgId() }, publisher: { '@id': orgId() },
    image: abs('og/default.png'), ...(o.about ? { about: { '@type': 'Thing', name: o.about } } : {}) };
};

export const guide = (area: Area, path: string) => area.guide ? ({
  '@type': 'Article', '@id': abs(path) + '#guide', headline: area.guide.seoTitle || area.title, description: noYear(area.description), inLanguage: 'he-IL',
  mainEntityOfPage: abs(path), isPartOf: { '@id': siteId() }, image: abs('og/default.png'),
  ...(area.guide.updated ? { datePublished: isoDate(area.guide.updated), dateModified: isoDate(area.guide.updated) } : {}),
  author: { '@id': orgId() }, publisher: { '@id': orgId() },
  about: { '@type': 'Thing', name: area.name },
  ...(area.guide.sources.length ? { citation: area.guide.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) } : {}),
}) : null;

const dayMap: Record<string, string> = { sun: 'Sunday', mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday' };
export const firm = (f: Firm, path: string, cityName: string, areaNames: string[], lawyers: { name: string; role: string; areas: string[] }[] = []) => {
  const hours = f.hours ? Object.entries(f.hours).filter(([, v]) => /^\d\d:\d\d-\d\d:\d\d$/.test(v)).map(([d, v]) => ({
    '@type': 'OpeningHoursSpecification', dayOfWeek: dayMap[d], opens: v.split('-')[0], closes: v.split('-')[1] })) : [];
  const real = f.reviews.filter((r) => !r.isSample); // demo reviews never go to search engines
  return {
    // the business's own site is its url; this directory page is the page about it
    '@type': 'LegalService', '@id': abs(path) + '#firm', name: f.name, url: f.website && /^https?:\/\//.test(f.website) ? f.website : abs(path),
    ...(f.website ? { sameAs: [f.website] } : {}),
    ...(f.phone ? { telephone: f.phone } : {}),
    address: { '@type': 'PostalAddress', ...(f.address ? { streetAddress: f.address } : {}), addressLocality: cityName, addressCountry: 'IL' },
    ...(f.branches?.length ? { location: f.branches.map((b) => ({ '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: b.address, ...(b.city ? { addressLocality: b.city } : {}), addressCountry: 'IL' } })) } : {}),
    areaServed: { '@type': 'City', name: cityName },
    knowsAbout: areaNames,
    ...(hours.length ? { openingHoursSpecification: hours } : {}),
    ...(f.extended?.description ? { description: f.extended.description } : {}),
    // languages: Hebrew plus what the firm's own site states (ISO codes, as schema.org expects)
    knowsLanguage: [...new Set(['he', ...(f.languages || []), ...(Array.isArray(f.extended?.languages) ? f.extended.languages : [])].filter((x) => /^[a-z]{2}$/.test(String(x))))],
    // image: the firm's photo, else its logo, else the first photo it uploaded (14.12.2026)
    ...((() => { const im = [f.photo, f.extended?.logo, ...(Array.isArray(f.extended?.photos) ? f.extended.photos : [])].find((x) => /^https:\/\//.test(String(x || ''))); return im ? { image: im } : {}; })()),
    ...((f.zoom || f.accessible) ? { amenityFeature: [
      ...(f.zoom ? [{ '@type': 'LocationFeatureSpecification', name: 'פגישות בזום', value: true }] : []),
      ...(f.accessible ? [{ '@type': 'LocationFeatureSpecification', name: 'משרד נגיש', value: true }] : []),
    ] } : {}),
    mainEntityOfPage: abs(path),
    // lawyers the firm listed in its area (7.12.2026): a Person each, working for this firm
    ...(lawyers.length ? { employee: lawyers.slice(0, 50).map((l) => ({ '@type': 'Person', name: l.name, jobTitle: l.role, worksFor: { '@id': abs(path) + '#firm' }, ...(l.areas.length ? { knowsAbout: l.areas } : {}) })) } : {}),
    // aggregateRating only from verified reviews on this site, and only when there are any
    ...(real.length ? {
      aggregateRating: { '@type': 'AggregateRating', ratingValue: (real.reduce((s, r) => s + r.rating, 0) / real.length).toFixed(1), reviewCount: real.length, bestRating: 5, worstRating: 1 },
      review: real.slice(0, 5).map((r) => ({ '@type': 'Review', reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 }, author: { '@type': 'Person', name: r.author }, datePublished: r.date, reviewBody: r.body })),
    } : {}),
  };
};

export const howTo = (t: Tool, path: string) => ({
  '@type': 'HowTo', name: 'איך משתמשים ב' + t.name, description: t.description, inLanguage: 'he-IL', url: abs(path),
  step: [
    ...t.inputs.slice(0, 6).map((i, n) => ({ '@type': 'HowToStep', position: n + 1, name: i.label, text: i.help || 'ממלאים את השדה: ' + i.label })),
    { '@type': 'HowToStep', position: Math.min(t.inputs.length, 6) + 1, name: t.type === 'generator' ? 'הפקת המסמך' : 'קבלת התוצאה', text: t.type === 'generator' ? 'לוחצים על הפקת המסמך, בודקים את הנוסח ומעתיקים או מדפיסים.' : 'לוחצים על חישוב ומקבלים פירוט לפי מדרגות.' },
  ],
});

export const webApp = (t: Tool, path: string) => ({
  '@type': 'WebApplication', name: t.name, url: abs(path), applicationCategory: t.type === 'generator' ? 'BusinessApplication' : 'FinanceApplication', operatingSystem: 'Any',
  inLanguage: 'he-IL', offers: { '@type': 'Offer', price: '0', priceCurrency: 'ILS' }, isAccessibleForFree: true,
  ...(t.updated ? { dateModified: isoDate(t.updated) } : {}),
});

export const courthouse = (c: Court, path: string) => ({
  '@type': 'Courthouse', name: c.name, url: abs(path),
  ...(c.address ? { address: { '@type': 'PostalAddress', streetAddress: c.address, addressLocality: c.city, addressCountry: 'IL' } } : {}),
  ...(c.phone ? { telephone: c.phone } : {}),
  ...(c.fax ? { faxNumber: c.fax } : {}),
  ...(c.lat && c.lng ? { geo: { '@type': 'GeoCoordinates', latitude: c.lat, longitude: c.lng } } : {}),
});

export const collection = (name: string, path: string, description: string) => ({
  '@type': 'CollectionPage', name, url: abs(path), description, inLanguage: 'he-IL', isPartOf: { '@id': siteId() },
});

export const graph = (...nodes: any[]) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
export { SEG };

// layer 3: a forum question with lawyer answers (QAPage), a legal news item (NewsArticle)
// QAPage only when the question has at least one answer (Google's rule); each answer links to its own anchor (#a-<id>)
export const qaPage = (t: { title: string; body: string; published: string; answers: { id?: string; body: string; published: string; author: string; url: string; helpful: number }[] }, path: string) => t.answers.length ? ({
  '@type': 'QAPage', '@id': abs(path) + '#qa', url: abs(path), inLanguage: 'he-IL', isPartOf: { '@id': siteId() },
  mainEntity: { '@type': 'Question', name: t.title, text: t.body, dateCreated: t.published, answerCount: t.answers.length, author: { '@type': 'Person', name: 'גולש באתר' },
    suggestedAnswer: t.answers.map((a, i) => ({ '@type': 'Answer', text: a.body, dateCreated: a.published, upvoteCount: a.helpful, url: abs(path) + (a.id ? '#a-' + a.id : '#a' + (i + 1)), author: { '@type': 'Organization', name: a.author, url: abs(a.url) } })) },
}) : null;
export const newsArticle = (n: { title: string; summary: string; published: string; url: string }, path: string, image = 'og/default.png') => ({
  '@type': 'NewsArticle', '@id': abs(path) + '#news', headline: n.title, description: n.summary, datePublished: n.published, dateModified: n.published,
  mainEntityOfPage: abs(path), author: { '@id': orgId() }, publisher: { '@id': orgId() }, isBasedOn: n.url, inLanguage: 'he-IL', image: abs(image),
});

// 16.12.2026: one short video (on the site's YouTube channel). Real values only: the YouTube id, the upload time, the length
// of the file, a frame of the video as the image, and the video's own on-screen text as the transcript.
export const videoObject = (v: { id: string; title: string; description: string; at: string; dur: number; poster: string; og: string; path: string; transcript?: string }) => ({
  '@type': 'VideoObject', '@id': abs(v.path) + '#video', name: v.title, description: v.description,
  thumbnailUrl: [abs(v.poster), abs(v.og)], uploadDate: v.at || undefined, duration: `PT${Math.floor(v.dur / 60) ? Math.floor(v.dur / 60) + 'M' : ''}${v.dur % 60}S`,
  embedUrl: `https://www.youtube.com/embed/${v.id}`, url: abs(v.path), sameAs: `https://www.youtube.com/watch?v=${v.id}`,
  inLanguage: 'he', isFamilyFriendly: true, publisher: { '@id': orgId() }, ...(v.transcript ? { transcript: v.transcript } : {}),
});
