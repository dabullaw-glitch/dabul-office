// hero-sketch.mjs (28.11.2026): pictures of parts of a live page as it is, and with a sketch put in only inside this
// test browser (nothing on the site changes). Usage: node hero-sketch.mjs <url> <name> [sketch.js]
// The sketch runs twice: with window.__mode = 'before' (it only lists what to photograph in window.__shots =
// [{sel, name}]) and with 'after' (it also adds the sketch). window.__open(), if set, shows an "after click" state.
import { chromium, devices } from 'playwright';
import fs from 'fs';
const [url, name, sk] = process.argv.slice(2);
const code = sk ? fs.readFileSync(sk, 'utf8') : '';
fs.mkdirSync('out', { recursive: true });
const b = await chromium.launch();
const rep = {};
for (const [dev, opts] of [['desk', { viewport: { width: 1440, height: 900 } }], ['mob', { ...devices['iPhone 13'] }]]) {
  for (const tag of code ? ['before', 'after'] : ['before']) {
    const ctx = await b.newContext({ ...opts, locale: 'he-IL' });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', (e) => errs.push(String(e.message || e).slice(0, 200)));
    try { await p.goto(url, { waitUntil: 'load', timeout: 60000 }); } catch (e) { errs.push('goto ' + e.message); }
    await p.waitForTimeout(1500);
    await p.mouse.move(200, 300).catch(() => {}); await p.mouse.move(210, 320).catch(() => {});
    await p.evaluate(() => { try { window.dispatchEvent(new Event('touchstart')); document.dispatchEvent(new Event('touchstart')); document.documentElement.classList.add('dbl-cv-off'); } catch (e) {} });
    await p.waitForTimeout(2500);
    await p.addStyleTag({ content: '.elementor-popup-modal,#cmplz-cookiebanner-container,.cky-consent-container,[class*="cookie-notice"]{display:none!important}' }).catch(() => {});
    // scroll through once so lazy pictures and entrance animations run
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 700) { await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(120); }
    await p.evaluate((m) => { window.__mode = m; }, tag);
    if (code) await p.evaluate(code).catch((e) => errs.push('sketch ' + e.message));
    await p.waitForTimeout(2500);
    const shots = await p.evaluate(() => window.__shots || []);
    const got = {};
    for (const s of shots) {
      const r = await p.evaluate((sel) => { const e = [...document.querySelectorAll(sel)].find((x) => x.offsetHeight > 0); if (!e) return null; e.scrollIntoView({ block: 'start' }); const q = e.getBoundingClientRect(); return { y: Math.round(q.top + scrollY), h: Math.round(q.height) }; }, s.sel);
      if (!r) { got[s.name] = null; continue; }
      await p.waitForTimeout(1200);
      // floating buttons of the site (call, chat, accessibility, rating badge) would cover the sketch: hide them for the picture
      await p.evaluate(() => { for (const e of document.querySelectorAll('body *')) { const cs = getComputedStyle(e); if ((cs.position === 'fixed' || cs.position === 'sticky') && !e.closest('#dvxm,#content section,#content .e-con')) e.style.setProperty('visibility', 'hidden', 'important'); } });
      await p.waitForTimeout(400);
      const vw = p.viewportSize().width;
      await p.screenshot({ path: `out/${name}-${s.name}-${dev}-${tag}.png`, fullPage: true, clip: { x: 0, y: Math.max(0, r.y - (s.pad || 0)), width: vw, height: Math.min(r.h + 2 * (s.pad || 0), 6000) } });
      got[s.name] = r;
    }
    if (tag === 'after' && await p.evaluate(() => typeof window.__open === 'function')) {
      await p.evaluate(() => window.scrollTo(0, 0)); await p.evaluate(() => window.__open()); await p.waitForTimeout(3500);
      await p.screenshot({ path: `out/${name}-open-${dev}.png` });
    }
    rep[`${dev}-${tag}`] = { errs, got };
    await ctx.close();
  }
}
fs.writeFileSync(`out/${name}.json`, JSON.stringify(rep, null, 1));
await b.close();
