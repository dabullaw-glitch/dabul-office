// The site's wording rules in one place (19.12.2026). Used by scripts/check.mjs (fails the build when built pages break
// a rule) and by src/lib/data.ts (cleans firm data copied from outside before it reaches a page, so one firm's text can
// no longer stop the whole site: Yakir approved 19.12.2026 "כן").
export const RULES = [
  [/[–—]/, 'en/em dash'],
  [new RegExp(`(^|[^\\u0590-\\u05FF])הכי(?=[^\\u0590-\\u05FF]|$)`), '"הכי"'],
  [/הטוב ביותר|הטובים ביותר/, '"הטוב ביותר"'],
  [/מומח/, '"מומחה"'],
  [/עורכי דין מומלצים|עורך דין מומלץ/, 'paid slots called recommended'],
  // 17.12.2026: was /דבול|dabul|יקיר|yakir/i, which also caught other lawyers whose first name is Yakir (e.g. a Beer Sheva firm)
  [/דבול|dabul/i, 'law office / owner mention'],
  [/folivus\.com/i, 'hardcoded domain (domain comes from launch.json / SITE_URL)'],
];

// what the rules ignore: hosting addresses, and the mentions of the owner that he allowed
export function scrub(text) {
  return String(text)
    // the preview copy lives under the repo's GitHub Pages address; that is hosting, not content
    .replace(/https?:\/\/dabullaw-glitch\.github\.io/g, '').replace(/\/dabul-office\//g, '/')
    // the owner's own firm is listed like any other firm (owner's decision, 6.12.2026): its card data is allowed;
    // any other mention (articles, guides, site texts) still fails the build
    .replace(/יקיר דבול - משרד עורכי דין/g, '')
    // the accessibility coordinator, named in the accessibility statement (owner decision 7.12.2026)
    .replace(/עו״ד יקיר דבול/g, '').replace(/yakir-dabul-law/g, '').replace(/https?:\/\/(www\.)?dabullaw\.co\.il\/?/g, '').replace(/dabullaw\.co\.il/g, '')
    .replace(/<span>יקיר<\/span><i><\/i><span>דבול<\/span>/g, '').replace(/"m":\["יקיר","דבול"\]/g, '')
    // another lawyer whose family name is "בן יקיר" (e.g. עו"ד טלי בן יקיר, Raanana) is a different firm, not the owner
    .replace(/בן[ -]יקיר/g, '').replace(/ben-yakir/gi, '');
}

/** the first rule a text breaks (after scrub), or null */
export function broken(text) {
  const t = scrub(text);
  for (const [re, name] of RULES) if (re.test(t)) return name;
  return null;
}
