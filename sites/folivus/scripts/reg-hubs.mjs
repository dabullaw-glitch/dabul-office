// 21.12.2026: register pages without Cloudflare Functions (owner: free only, nothing may touch the office site or system).
// Runs after scripts/registers.mjs in the production build: node scripts/reg-hubs.mjs dist
//  1. /_tpl-reg/ : the page frame that every register sub-page is served from (rewrite in _redirects); public/reg/app.js
//     fills it in the browser. Unlike /תבנית-מאגר/ it is indexable and has no canonical of its own, because search engines
//     read the page as the address that was asked for (the script sets the canonical, title and description).
//  2. /_hub/<register>/ : the opening page of each register as real HTML, built here with the same code (app.js in Node).
//  3. the rewrite rules, appended to dist/_redirects.
// A register without data files gets no hub and no rules, so its addresses show the normal "not found" page.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { setLoader, REG, hub, render } from '../public/reg/app.js';

const OUT = process.argv[2] || 'dist';
const SITE = 'https://lawmap.co.il';
// ?v= changes with the file, so browsers and search engines never keep running an old copy (24.12.2026)
const VER = createHash('sha256').update(fs.readFileSync(new URL('../public/reg/app.js', import.meta.url))).digest('hex').slice(0, 10);
const SCRIPT = `<script type="module" src="/reg/app.js?v=${VER}"></script>`;
const shellFile = path.join(OUT, 'תבנית-מאגר', 'index.html');
if (!fs.existsSync(shellFile)) { console.log('reg-hubs: no shell page, nothing done'); process.exit(0); }
const shell = fs.readFileSync(shellFile, 'utf8');
setLoader(async (file) => {
  const f = path.join(OUT, '_reg', file);
  if (!fs.existsSync(f)) return new Response(null, { status: 404 });
  return new Response(fs.readFileSync(f));
});
const withScript = (h) => h.replace('</body>', SCRIPT + '</body>');

// 1. the frame
let tpl = shell
  .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, '')
  .replace(/<meta name="robots" content="[^"]*"/, '<meta name="robots" content="index, follow"')
  .replace(/<title>[\s\S]*?<\/title>/, '<title>מאגרי מידע | מפת הדין</title>');
fs.mkdirSync(path.join(OUT, '_tpl-reg'), { recursive: true });
fs.writeFileSync(path.join(OUT, '_tpl-reg', 'index.html'), withScript(tpl));

// 2 + 3
const rules = [];
let done = 0;
for (const [seg, R] of Object.entries(REG)) {
  if (!fs.existsSync(path.join(OUT, '_reg', R.k, 'meta.json'))) { console.log('reg-hubs: no data for', R.k); continue; }
  try {
    const page = await hub(null, '', R, seg, new URL(SITE + '/' + encodeURIComponent(seg) + '/'));
    const dir = path.join(OUT, '_hub', seg);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), withScript(render(shell, page)));
    rules.push(`/${seg} /_hub/${seg}/ 200`, `/${seg}/ /_hub/${seg}/ 200`, `/${seg}/* /_tpl-reg/ 200`);
    done++;
  } catch (e) { console.log('reg-hubs: hub failed for', R.k, e.message); }
}
if (rules.length) {
  const f = path.join(OUT, '_redirects');
  const old = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  fs.writeFileSync(f, (old && !old.endsWith('\n') ? old + '\n' : old) + '# register pages (scripts/reg-hubs.mjs)\n' + rules.join('\n') + '\n');
}
console.log(`reg-hubs: ${done} hubs, ${rules.length} rules`);
