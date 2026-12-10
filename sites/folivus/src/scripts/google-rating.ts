// Live Google rating on a firm page (see PLACES_KEY in config/brand.ts). Only the place ID is stored on our side; the
// rating and count are fetched from Google when the visitor reaches the header, shown with Google attribution and a
// link to the reviews on Google, and never saved. Robots do not trigger it (each read counts against a daily cap).
// Any failure (cap reached, no rating) simply leaves the slot hidden.
import { PLACES_KEY } from '../config/brand';
// 10.12.2026: a page can hold two slots (header, and the reviews section); one fetch fills both.
const els = [...document.querySelectorAll<HTMLElement>('[data-gplace]')];
const el = els[0];
const bot = /bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent) || (navigator as any).webdriver;
if (el && PLACES_KEY && !bot && el.parentElement) {
  const io = new IntersectionObserver(async (entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    try {
      const id = el.dataset.gplace || '';
      if (!/^[A-Za-z0-9_-]{10,300}$/.test(id)) return;
      const r = await fetch(`https://places.googleapis.com/v1/places/${id}?languageCode=he`, {
        headers: { 'X-Goog-Api-Key': PLACES_KEY, 'X-Goog-FieldMask': document.querySelector('[data-ghours]') ? 'rating,userRatingCount,googleMapsUri,regularOpeningHours' : 'rating,userRatingCount,googleMapsUri' },
      });
      if (!r.ok) return;
      const p = await r.json();
      // 10.12.2026: opening hours from the same read (same price tier, no extra call), shown live and never stored
      const hb = document.querySelector<HTMLElement>('[data-ghours]');
      const days: unknown = p.regularOpeningHours?.weekdayDescriptions;
      if (hb && Array.isArray(days) && days.length === 7) {
        const order = [6, 0, 1, 2, 3, 4, 5]; // Google lists Monday first; Israeli week starts on Sunday
        const tb = document.createElement('table'); tb.className = 'hours';
        for (const i of order) {
          const [d, ...rest] = String(days[i]).split(':');
          const tr = tb.insertRow(); tr.insertCell().textContent = d.trim(); tr.insertCell().textContent = rest.join(':').replace(/[\u2013\u2014]/g, '-').replace(/[\u2009\u202f]/g, ' ').trim();
        }
        const cap = document.createElement('p'); cap.className = 'cap';
        cap.append('השעות לפי ', Object.assign(document.createElement('span'), { lang: 'en', dir: 'ltr', textContent: 'Google Maps' }), '. כדאי לוודא בטלפון לפני שמגיעים.');
        hb.replaceChildren(tb, cap); hb.hidden = false;
      }
      const rating = Number(p.rating), count = Number(p.userRatingCount) || 0;
      if (!(rating > 0) || !count) return;
      const uri = typeof p.googleMapsUri === 'string' && /^https:\/\/(maps\.google\.com|www\.google\.com|maps\.app\.goo\.gl)\//.test(p.googleMapsUri) ? p.googleMapsUri : `https://www.google.com/maps/place/?q=place_id:${id}`;
      const a = document.createElement('a');
      a.href = uri; a.target = '_blank'; a.rel = 'noopener nofollow'; a.className = 'lnk';
      a.textContent = `★ ${rating.toFixed(1)} · ${count.toLocaleString('he-IL')} ביקורות`;
      const src = document.createElement('span');
      src.className = 'g-attr'; src.lang = 'en'; src.dir = 'ltr'; src.textContent = 'Google Maps';
      for (const slot of els) {
        const link = a.cloneNode(true) as HTMLAnchorElement;
        if (slot !== el) link.textContent = `${count.toLocaleString('he-IL')} ביקורות, דירוג ★ ${rating.toFixed(1)}`;
        slot.replaceChildren(document.createTextNode(slot.dataset.gplaceLabel || 'דירוג ב'), src.cloneNode(true), document.createTextNode(': '), link);
        slot.hidden = false;
      }
    } catch { /* leave hidden */ }
  });
  els.forEach((x) => x.parentElement && io.observe(x.parentElement));
}
export {};
