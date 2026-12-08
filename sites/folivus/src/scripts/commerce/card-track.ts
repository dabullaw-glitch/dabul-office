// Privacy-safe counters for firm cards in lists (home, area, city, search, court pages): a click on a card's phone,
// website or WhatsApp link adds one to that firm's daily totals. Nothing about the visitor is sent or stored.
import { DB } from '../../config/brand';
if (!(window as any).__folCardTrack) {
  (window as any).__folCardTrack = 1;
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    const card = a?.closest<HTMLElement>('[data-fol-card]');
    if (!a || !card) return;
    const h = a.getAttribute('href') || '';
    const ev = h.startsWith('tel:') ? 'phone' : /wa\.me|whatsapp/.test(h) ? 'whatsapp' : a.target === '_blank' && /^https?:/.test(h) && !h.includes(location.host) ? 'website' : '';
    if (!ev) return;
    const body = JSON.stringify({ p_slug: card.dataset.folCard, p_event: ev });
    fetch(`${DB.url}/rest/v1/rpc/fol_track`, { method: 'POST', keepalive: true, headers: { apikey: DB.key, 'content-type': 'application/json' }, body }).catch(() => null);
  });
}
