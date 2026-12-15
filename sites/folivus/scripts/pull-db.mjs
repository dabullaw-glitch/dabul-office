// Before the build: articles written by the scheduled writer live in Supabase (fol_articles; row security returns published rows only, so no status filter is needed or allowed,
// read with the public key; row security hides drafts). Each becomes content/articles/db-<slug>.md so the rest of
// the site treats it like any other article. Runs only when FOL_DB=1. Never fails the build: on any error the site
// is built with the articles it already has.
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

if (process.env.FOL_DB !== '1') process.exit(0);
const URL_ = 'https://mgjmnvpnovkewvqevjmz.supabase.co';
const KEY = 'sb_publishable_VlbYeA-oSqVs28QSWXtwJA_VoMt8p6j'; // the public key, same as src/config/brand.ts
const DIR = path.resolve('content/articles');

// a readable Hebrew address from the title: Hebrew letters and digits only, joined with hyphens
const heSlug = (t) => String(t).replace(/["'׳״?!:,.()]/g, ' ').replace(/[^֐-׿0-9a-zA-Z\s-]/g, ' ')
  .trim().split(/[\s-]+/).filter(Boolean).slice(0, 9).join('-');

try {
  const q = 'fol_articles?select=slug,title,description,area_slug,author_slug,body_md,sources,faq,published_at,updated_at&order=published_at.desc,slug';
  // all pages of 1,000 (the database answers at most 1,000 rows per request), 15.12.2026
  const rows = [];
  for (let off = 0; ; off += 1000) {
    const r = await fetch(`${URL_}/rest/v1/${q}&limit=1000&offset=${off}`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
    if (!r.ok) throw new Error('http ' + r.status);
    const page = await r.json(); rows.push(...page);
    if (page.length < 1000) break;
  }
  for (const f of fs.readdirSync(DIR)) if (f.startsWith('db-')) fs.unlinkSync(path.join(DIR, f)); // fresh each build
  const mine = new Set(fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')));
  let n = 0;
  for (const a of rows) {
    if (!/^[a-z0-9-]{2,90}$/.test(a.slug) || mine.has(a.slug)) continue;
    const fm = {
      slug: a.slug, he_slug: heSlug(a.title), title: a.title, description: a.description,
      area_slugs: [a.area_slug], author: a.author_slug || 'editorial',
      published: String(a.published_at).slice(0, 10), updated: String(a.updated_at || a.published_at).slice(0, 10),
      sources: Array.isArray(a.sources) ? a.sources : [], faq: Array.isArray(a.faq) ? a.faq : [],
    };
    fs.writeFileSync(path.join(DIR, `db-${a.slug}.md`), `---\n${YAML.stringify(fm)}---\n${a.body_md}\n`);
    n++;
  }
  console.log(`[pull-db] ${n} articles from the database`);
} catch (e) {
  console.warn('[pull-db] skipped:', String(e).slice(0, 160));
}
