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
        headers: { 'X-Goog-Api-Key': PLACES_KEY, 'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri' },
      });
      if (!r.ok) return;
      const p = await r.json();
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
