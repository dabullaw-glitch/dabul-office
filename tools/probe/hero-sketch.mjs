// hero-sketch.mjs (28.11.2026): pictures of the top of a live page as it is, and with a sketch put in only inside this
// browser (nothing on the site changes). Usage: node hero-sketch.mjs <url> <name> [sketch.js]
// sketch.js runs in the page and may define window.__open() to show an "after click" state.
import { chromium, devices } from 'playwright';
import fs from 'fs';
const [url, name, sk] = process.argv.slice(2);
const code = sk ? fs.readFileSync(sk, 'utf8') : '';
fs.mkdirSync('out', { recursive: true });
const b = await chromium.launch();
const rep = {};
for (const [dev, opts, hh] of [['desk', { viewport: { width: 1440, height: 900 } }, 900], ['laptop', { viewport: { width: 1280, height: 760 } }, 760], ['mob', { ...devices['iPhone 13'] }, 1500]]) {
  for (const tag of code ? ['before', 'after'] : ['before']) {
    const ctx = await b.newContext({ ...opts, locale: 'he-IL' });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', (e) => errs.push(String(e.message || e).slice(0, 200)));
    try { await p.goto(url, { waitUntil: 'load', timeout: 60000 }); } catch (e) { errs.push('goto ' + e.message); }
    await p.waitForTimeout(1500);
    await p.mouse.move(200, 300).catch(() => {}); await p.mouse.move(210, 320).catch(() => {});
    await p.evaluate(() => { try { window.dispatchEvent(new Event('touchstart')); document.dispatchEvent(new Event('touchstart')); } catch (e) {} });
    await p.waitForTimeout(3000);
    await p.addStyleTag({ content: '.elementor-popup-modal,#cmplz-cookiebanner-container,.cky-consent-container,[class*="cookie"]{display:none!important}' }).catch(() => {});
    if (tag === 'after') { await p.evaluate(code).catch((e) => errs.push('sketch ' + e.message)); await p.waitForTimeout(2500); }
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(600);
    if (dev === 'mob') await p.screenshot({ path: `out/${name}-${dev}-${tag}.png`, clip: { x: 0, y: 0, width: 390, height: hh }, fullPage: true });
    else await p.screenshot({ path: `out/${name}-${dev}-${tag}.png` });
    if (tag === 'after') {
      const has = await p.evaluate(() => typeof window.__open === 'function');
      if (has) { await p.evaluate(() => window.__open()); await p.waitForTimeout(2500); await p.screenshot({ path: `out/${name}-${dev}-open.png` }); }
    }
    rep[`${dev}-${tag}`] = { errs, rects: await p.evaluate(() => Object.fromEntries(['#dbl-dsk2', '.elementor-element-9056c3a', '.dbl-ph', '#dbl-ph2', '#dbl-ph2 .ph', '#dbl-ph2 .s', '#dbl-dsk2 .b', '#dbl-dsk2 .s', '#dbl-dsk2 .loc', '#dbl-vid', 'header', '.elementor-element-94c4b61', '.elementor-element-6bb6c07'].map((s) => { const e = document.querySelector(s); if (!e) return [s, null]; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return [s, { x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height), disp: cs.display, bg: cs.backgroundImage.slice(0, 160) }]; }))) };
    await ctx.close();
  }
}
fs.writeFileSync(`out/${name}.json`, JSON.stringify(rep, null, 1));
await b.close();
