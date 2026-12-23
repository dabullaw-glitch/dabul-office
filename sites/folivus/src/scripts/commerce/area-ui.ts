// The firm area as the firm sees it (23.12.2026, owner approved the sketch): a home screen of three steps, a card screen and a
// packages screen, a colour for every part. Only presentation and links: every rule and every price check stays on the server.
import { apiBilling, rest, rpc, esc, ils, heDate, $, $$, errText } from './api';
declare const __MONTHLY__: boolean;

type Go = (tab: string, sec?: string) => void;
export type Ui = { order: string; review: string; firmUrl: string; go: Go; TG: any; article: number };
const LIST_CAP = 6; // places at the top of one list, the same number as limits.listing_per_page on the server
const areaName = (ui: Ui, s: string) => ui.TG.areas.find((a: any) => a.slug === s)?.name || s;
const cityName = (ui: Ui, s: string) => ui.TG.cities.find((c: any) => c.slug === s)?.name || '';
const live = (x: any) => (x.placements || []).filter((p: any) => p.status === 'active' && new Date(p.ends_at).getTime() > Date.now());
const listing = (x: any) => live(x).filter((p: any) => p.kind === 'listing');
export const hoursOf = (x: any) => { const h = (x.draft?.status !== 'rejected' && x.draft?.data?.hours) || x.firm.extended?.hours || {}; return Object.keys(h).length ? h : null; };
export const published = (x: any) => x.reviews.filter((r: any) => r.status === 'published').length;
export const reviewLink = (ui: Ui, f: any) => new URL(ui.review || '/', location.origin).href + '?firm=' + encodeURIComponent(f.slug);
export const reviewText = (ui: Ui, f: any) => `שלום, תודה שבחרתם במשרד ${f.name}. נשמח אם תכתבו חוות דעת כנה וקצרה על השירות שקיבלתם: ${reviewLink(ui, f)}`;
export const step = (n: number, t: string, sub = '') => `<div class="fa-step"><span class="fa-n" aria-hidden="true">${n}</span><div><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}</div></div>`;
export const head = (t: string, sub: string) => `<div class="fa-head"><div class="fa-in"><h1>${esc(t)}</h1><p>${sub}</p></div></div>`;
export const band = (c: string, inner: string, attr = '') => `<section class="fa-band ${c}" ${attr}><div class="fa-in">${inner}</div></section>`;
const V = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const star = (x: number, on: boolean) => `<path d="M${x} 3l3.6 7.6 8.2 1.1-6 5.8 1.5 8.3-7.3-4-7.3 4 1.5-8.3-6-5.8 8.2-1.1z" fill="${on ? 'var(--brass-line)' : 'var(--white)'}"/>`;

// ---------- the home screen ----------
const NEED: [string, string, string, string][] = [['phone', 'טלפון', 'חסר טלפון', 'בלי טלפון לקוחות לא יכולים להתקשר'], ['address', 'כתובת', 'חסרה כתובת', 'כדי שלקוחות ידעו איפה אתם נמצאים'],
  ['areas', 'תחומים', 'חסרים תחומי עיסוק', 'לפי התחומים המשרד מופיע ברשימות'], ['hours', 'שעות', 'חסרות שעות פעילות', 'כדי שלקוחות ידעו מתי להתקשר']];
export function homeView(pane: HTMLElement, x: any, ui: Ui) {
  const f = x.firm, n = published(x), top = listing(x), open = !!f.extended_enabled;
  const has: Record<string, boolean> = { phone: !!f.phone, address: !!f.address, areas: (f.areas || []).length > 0, hours: !!hoursOf(x) };
  const miss = NEED.filter(([k]) => !has[k]), done = NEED.length - miss.length + (n > 0 ? 1 : 0), left = 5 - done;
  const s = x.stats30;
  const status = f.status === 'published' ? `הכרטיס מוצג באתר. <a href="${esc(ui.firmUrl)}" target="_blank" rel="noopener">לצפייה בכרטיס</a>` : 'הכרטיס לא מוצג כרגע באתר.';
  const mine = (sq: string, cls: string, wa: boolean) => `<div class="fa-mine ${cls}"><div class="fa-mine-t"><span class="fa-sq">${sq}</span><div><strong>${esc(f.name)}</strong><p>${esc([cityName(ui, f.city_slug), areaName(ui, (f.areas || [])[0] || '')].filter(Boolean).join(' · '))}</p></div></div><div class="fa-mine-b"><span>התקשרות</span>${wa ? '<span class="wa">וואטסאפ</span>' : ''}</div></div>`;
  const logo = f.extended?.logo ? `<img src="${esc(f.extended.logo)}" alt="" />` : 'לוגו', first = esc(String(f.name).trim().slice(0, 1));
  const other = '<div class="fa-other"><i></i><span>משרד אחר</span></div>';
  const views = open ? [['now', 'היום'], ['top', 'בראש הרשימה']] : [['now', 'היום'], ['card', 'כרטיס משודרג'], ['top', 'בראש הרשימה']];
  pane.innerHTML = `<div class="fa-head"><div class="fa-in"><h1>${esc(f.name)}</h1><p>${status}${f.branch_of ? ' זה כרטיס של סניף, והוא מוצג כל עוד יש בו שדרוג או חבילה פעילים.' : ''}</p>
      <div class="fa-prog"><span>${left ? `השלמתם ${done} מתוך 5` : 'השלמתם הכול'}</span>${left ? `<b>${left === 1 ? 'נשאר אחד' : 'נשארו ' + left}</b>` : ''}</div><div class="fa-bar" role="img" aria-label="הושלמו ${done} מתוך 5">${[0, 1, 2, 3, 4].map((i) => `<i${i < done ? ' class="on"' : ''}></i>`).join('')}</div>
      ${s ? `<div class="fa-stats"><div><b>${esc(s.views)}</b>צפיות</div><div><b>${esc(s.phone)}</b>לחיצות על הטלפון</div><div><b>${esc(s.website)}</b>לחיצות על האתר</div><div><b>${esc(s.whatsapp)}</b>וואטסאפ</div></div><p class="fa-xs">ב-30 הימים האחרונים, בלי לשמור פרטים על המבקרים.</p>` : ''}</div></div>
    ${__MONTHLY__ ? '<div class="fa-bill"><div class="fa-in" data-bill></div></div>' : ''}
    ${band('white', step(1, 'משלימים את הכרטיס') + (miss.length ? miss.map(([k, , t, why]) => `<div class="fa-miss"><div><strong>${t}</strong><p>${why}</p></div><button type="button" class="fa-btn" data-sec="${k === 'hours' ? 'hours' : k === 'areas' ? 'about' : 'contactd'}">הוספה</button></div>`).join('') : '<p class="fa-lead">כל הפרטים הבסיסיים בכרטיס מלאים.</p>')
      + (miss.length < NEED.length ? `<div class="fa-oks">${NEED.filter(([k]) => has[k]).map(([, t]) => `<span>${V}${t}</span>`).join('')}</div>` : ''))}
    ${band('sky', step(2, 'מבקשים חוות דעת') + `<p class="fa-lead">משרד עם יותר חוות דעת מאומתות מופיע גבוה יותר ברשימה.</p>
      <div class="fa-stars"><svg role="img" aria-label="${n ? `ציון ${esc(f.review_avg)} מתוך 5` : 'אין עדיין חוות דעת'}" width="170" height="30" viewBox="0 0 170 30" stroke="var(--ink-2)" stroke-width="1.8" stroke-linejoin="round">${[15, 50, 85, 120, 155].map((c, i) => star(c, n > 0 && i < Math.round(Number(f.review_avg) || 0))).join('')}</svg><strong>${n === 0 ? 'עדיין אין חוות דעת' : n === 1 ? 'חוות דעת אחת' : n + ' חוות דעת'}</strong></div>
      <div class="fa-two"><a class="fa-btn wa" target="_blank" rel="noopener" href="https://api.whatsapp.com/send?text=${encodeURIComponent(reviewText(ui, f))}">שליחה בוואטסאפ</a><button type="button" class="fa-btn light" data-copylink>העתקת קישור</button></div>
      <p class="fa-xs">אסור לבקש חוות דעת חיובית דווקא. <button type="button" class="fa-link" data-to="reviews">לכל חוות הדעת</button></p>`)}
    ${band('cream', step(3, 'בולטים יותר ברשימה') + (top.length ? `<p class="fa-lead">המשרד כבר מופיע בראש הרשימה: ${top.map((p: any) => esc(p.item)).join(' · ')}.</p><button type="button" class="fa-btn wide" data-to="plans">לחבילות ולתוספות</button>`
      : `<p class="fa-lead">לחצו וראו מה לקוח רואה ברשימה של עורכי הדין.</p><div class="fa-views n${views.length}" role="group" aria-label="בחירת תצוגה">${views.map(([k, t], i) => `<button type="button" data-v="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
      <div class="fa-list"><div data-show="top" hidden>${mine(logo, 'gold', true)}</div>${other}${other}<div data-show="now">${open ? mine(logo, '', !!f.extended?.whatsapp) : mine(first, 'plain', false)}</div><div data-show="card" hidden>${mine(logo, '', true)}</div></div>
      <p class="fa-lead" data-note></p><button type="button" class="fa-btn wide" data-to="plans" data-cta></button>`))}
    ${band('navy', '<div class="fa-help"><div><strong>משהו לא ברור?</strong><p>כתבו לנו ונחזור אליכם במייל</p></div><button type="button" class="fa-btn gold" data-to="contact">פנייה</button></div>')}`;
  const NOTE: Record<string, string[]> = { now: [open ? 'כך הכרטיס המשודרג שלכם נראה, לפי הסדר הרגיל של הרשימה.' : 'הכרטיס הבסיסי מופיע לפי הסדר הרגיל, בלי לוגו ובלי וואטסאפ.', 'לכל החבילות', ''], card: ['אותו מקום ברשימה, עם לוגו וכפתור וואטסאפ. בכרטיס עצמו גם תמונות, תיאור וסרטון.', 'לשדרוג הכרטיס', 'card-upgrade'], top: ['הכרטיס המשודרג, מעל הרשימה ובצבע בולט.', 'למקום בראש הרשימה', 'local'] };
  const show = (v: string) => { $$('[data-v]', pane).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v))); $$('[data-show]', pane).forEach((d) => (d.hidden = d.dataset.show !== v)); const c = $('[data-cta]', pane); if (!c) return; $('[data-note]', pane).textContent = NOTE[v][0]; c.textContent = NOTE[v][1]; c.dataset.plan = NOTE[v][2]; };
  show('now'); $$('[data-v]', pane).forEach((b) => b.addEventListener('click', () => show(b.dataset.v!)));
  $$('[data-sec]', pane).forEach((b) => b.addEventListener('click', () => ui.go('profile', b.dataset.sec)));
  $$('[data-to]', pane).forEach((b) => b.addEventListener('click', () => ui.go(b.dataset.to!, b.dataset.plan ? 'plan:' + b.dataset.plan : '')));
  $('[data-copylink]', pane).addEventListener('click', async (e) => { const b = e.currentTarget as HTMLElement; try { await navigator.clipboard.writeText(reviewLink(ui, f)); b.textContent = 'הועתק'; } catch { ui.go('reviews'); } });
}

// ---------- the packages screen ----------
const G = 'var(--fa-grey)', Au = 'var(--brass-line)', Nv = 'var(--ink)';
const r = (x: number, y: number, w: number, h: number, rx: number, c: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>`;
const PIC: Record<string, string> = {
  'card-upgrade': r(10, 11, 58, 44, 5, Au) + r(48, 17, 14, 14, 3, Nv) + r(17, 19, 26, 4, 2, Nv) + r(25, 26, 18, 4, 2, Nv) + r(17, 40, 45, 8, 3, 'var(--fa-green)'),
  local: r(10, 9, 58, 16, 4, Au) + r(10, 29, 58, 8, 3, G) + r(10, 40, 58, 8, 3, G) + r(10, 51, 58, 7, 3, G),
  regional: [7, 30, 53].map((x) => r(x, 10, 19, 14, 3, Au) + r(x, 28, 19, 7, 2, G) + r(x, 38, 19, 7, 2, G) + r(x, 48, 19, 7, 2, G)).join(''),
  national: `<path d="M41 5l8 3-2 11 3 7-4 13-7 22-8-20 5-10 1-11z" fill="${G}"/><path d="M41 13a8 8 0 0 1 8 8c0 6-8 14-8 14s-8-8-8-14a8 8 0 0 1 8-8z" fill="${Au}"/><circle cx="41" cy="21" r="3" fill="${Nv}"/>` };
const TXT: Record<string, [string, string]> = { 'card-upgrade': ['שדרוג כרטיס', 'לוגו, תמונות, סרטון וכפתור וואטסאפ'], local: ['מקומית', 'ראש הרשימה, תחום אחד בעיר אחת'], regional: ['אזורית', 'ראש הרשימה, עד 3 מקומות'], national: ['ארצית', 'ראש העמוד הארצי של תחום אחד, ועמוד הבית'] };
export function plansView(box: HTMLElement, x: any, ui: Ui): (plan?: string) => void {
  const f = x.firm, open = !!f.extended_enabled, top = listing(x);
  const now = top.length ? `המשרד מופיע בראש הרשימה: ${top.map((p: any) => `${esc(p.item)} (עד ${esc(heDate(p.ends_at))})`).join(' · ')}.` : open ? 'יש לכם כרטיס משודרג. אפשר להוסיף מקום בראש הרשימה.' : 'יש לכם כרטיס בסיסי ללא עלות. הוא נשאר גם בלי חבילה.';
  box.innerHTML = head('חבילות', now) + '<div data-pick></div>';
  const pick = $('[data-pick]', box); let P: any[] = [], cur = '', sel: string[] = [], free: Record<string, string> = {}, loaded = false, qn = 0; const Q = new Map<string, any>();
  const nat = () => cur === 'national', max = () => (cur === 'regional' ? 3 : 1);
  const key = (a: string) => (nat() ? a : `${a}:${f.city_slug || ''}`);
  const price = (p: any) => Number(__MONTHLY__ ? p.price_month : p.unit_price) || 0;
  const need = () => cur !== 'card-upgrade';
  const can = () => (f.areas || []).length > 0 && (nat() || !!f.city_slug);
  const href = () => `${ui.order}?plan=${encodeURIComponent(cur)}&cycle=${__MONTHLY__ ? 'month' : 'year'}&firm=${encodeURIComponent(f.slug)}${need() && sel.length && !sel.includes('other') ? '&slots=' + encodeURIComponent(sel.map((a) => `${a}:${nat() ? '' : f.city_slug}`).join(',')) : ''}`;
  async function avail() { // which places are still open, read live for the firm's own areas
    const c = nat() ? null : f.city_slug;
    await Promise.all((f.areas || []).map(async (a: string) => { const k = key(a); if (free[k] || (!nat() && !c)) return; const l = await rpc('fol_public_slots', { p_kind: 'listing', p_area: a, p_city: c }); free[k] = !Array.isArray(l) ? 'x' : l.some((s: any) => s.firm?.slug === f.slug) ? 'own' : l.length >= LIST_CAP ? 'full' : 'ok'; }));
  }
  const ST: Record<string, string> = { own: 'כבר שלכם', full: 'תפוס', ok: 'פנוי', x: '' };
  function draw() {
    const p = P.find((q) => q.id === cur); if (!p) return;
    const areas: string[] = f.areas || [];
    pick.innerHTML = band('cream', step(1, 'איך תרצו להופיע?', 'הזהב בציור הוא המשרד שלכם') + `<div class="fa-plans">${P.map((q) => `<button type="button" data-plan="${esc(q.id)}" aria-pressed="${q.id === cur}"><svg aria-hidden="true" width="78" height="66" viewBox="0 0 78 66"><rect width="78" height="66" rx="8" class="bg"/>${PIC[q.id]}</svg><span class="t"><span class="l"><strong>${TXT[q.id][0]}</strong><strong class="p">${esc(ils(price(q)))}</strong></span><span>${TXT[q.id][1]}</span></span></button>`).join('')}</div><p class="fa-xs">המחיר ${__MONTHLY__ ? 'לחודש' : 'לשנה'}, לפני מע״מ. כל חבילה כוללת כרטיס משודרג.</p>`)
      + (need() ? band('sky', step(2, nat() ? 'באיזה תחום?' : cur === 'regional' ? 'בוחרים עד 3 מקומות' : 'באיזה תחום ועיר?') + (can() ? '' : `<p class="fa-lead">${areas.length ? 'חסרה עיר בכרטיס.' : 'חסרים תחומי עיסוק בכרטיס.'} אפשר להשלים אותם, או לבחור בעמוד ההזמנה.</p>`)
        + `<div class="fa-spots">${can() ? areas.map((a) => { const s = free[key(a)] || '', on = sel.includes(a), no = s === 'own' || s === 'full'; return `<button type="button" data-spot="${esc(a)}" aria-pressed="${on}" ${no ? 'disabled' : ''}><span>${esc(areaName(ui, a))}${nat() ? '' : ', ' + esc(cityName(ui, f.city_slug))}</span><b>${on ? 'נבחר' : ST[s] || ''}</b></button>`; }).join('') : ''}<button type="button" data-spot="other" aria-pressed="${sel.includes('other')}"><span>${nat() ? 'תחום אחר' : 'עיר או תחום אחר'}</span><b>${sel.includes('other') ? 'בוחרים בעמוד הבא' : ''}</b></button></div>`) : '')
      + band('white', `<p>חבילה: ${TXT[cur][0]}${need() && sel.length && !sel.includes('other') ? ', ' + sel.map((a) => esc(areaName(ui, a))).join(', ') : ''}</p><p class="fa-price"><strong>${esc(ils(price(p)))}</strong> <span data-total>${__MONTHLY__ ? 'בחודש' : 'לשנה'}, לפני מע״מ</span></p><p class="msg" data-qmsg role="status"></p><a class="fa-btn wide" data-buy href="${esc(href())}">המשך להזמנה</a><p class="fa-xs">${__MONTHLY__ ? '<b>מבטלים בלחיצה, בלי דמי ביטול.</b> ' : ''}אין התחייבות למספר פניות, והתשלום לא משפיע על חוות הדעת ועל הדירוג.</p>`)
      + band('navy', `<h2>אפשר גם בלי חבילה</h2><div class="fa-adds"><a href="${esc(ui.order)}?plan=court-page"><strong>דף של בית משפט</strong><span>עד 3 משרדים בדף</span><b>${court ? esc(ils(court)) + (__MONTHLY__ ? ' בחודש' : ' לשנה') : 'לפרטים'}</b></a><a href="${esc(ui.order)}?plan=sponsored-article"><strong>מאמר בשם המשרד</strong><span>נשאר באתר</span><b>${ui.article ? esc(ils(ui.article)) + ' פעם אחת' : 'לפרטים'}</b></a></div>`);
    quote();
  }
  let court = 0;
  async function quote() { // the sum with VAT comes from the server, never counted here
    if (!__MONTHLY__) return; const n = ++qn, out = $('[data-total]', pick), m = $('[data-qmsg]', pick), buy = $('[data-buy]', pick) as HTMLAnchorElement;
    if (need() && (!sel.length || sel.includes('other'))) return;
    const k = cur + '|' + sel.join(','); let q = Q.get(k);
    if (!q) { q = await apiBilling('quote', { plan: cur, cycle: 'month', firm_slug: f.slug, contact: {}, ...(need() ? { slots: sel.map((a) => ({ area: a, city: nat() ? null : f.city_slug })) } : {}), price_only: true }); if (q.status && q.status !== 429) Q.set(k, q); }
    if (n !== qn) return;
    if (q.status === 200 && Number(q.total) > 0) out.textContent = `בחודש, ${ils(q.total)} כולל מע״מ`;
    else if (q.error && !['network', 'rate', 'server'].includes(q.error)) { m.className = 'msg show bad'; m.textContent = errText(q); buy.hidden = true; }
  }
  const first = () => { const a = (f.areas || []).find((y: string) => free[key(y)] === 'ok'); return can() ? (a ? [a] : []) : ['other']; };
  async function set(id: string) { cur = P.some((q) => q.id === id) ? id : P.some((q) => q.id === 'local') ? 'local' : P[0].id; sel = []; if (need()) { await avail(); sel = first(); } draw(); }
  pick.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-plan],[data-spot]'); if (!t) return;
    if (t.dataset.plan) { void set(t.dataset.plan).then(() => ($(`[data-plan="${cur}"]`, pick) as HTMLElement)?.focus()); return; }
    const a = t.dataset.spot!; sel = a === 'other' || max() === 1 ? [a] : sel.includes(a) ? sel.filter((y) => y !== a) : [...sel.filter((y) => y !== 'other'), a].slice(-max()); draw(); ($(`[data-spot="${a}"]`, pick) as HTMLElement)?.focus();
  });
  return async (plan = '') => {
    if (!loaded) {
      pick.innerHTML = band('cream', '<p>טוענים את החבילות...</p>');
      const l = await rest('fol_plans?select=id,name,kind,unit_price,price_month,limits,sort&active=eq.true&order=sort');
      if (!Array.isArray(l)) { pick.innerHTML = band('cream', `<p>לא הצלחנו לטעון את המחירים. <a href="${esc(ui.order)}">לעמוד ההזמנה</a></p>`); return; }
      court = price(l.find((q: any) => q.id === 'court-page') || {}); loaded = true;
      P = Object.keys(TXT).filter((id) => id !== 'card-upgrade' || !open).map((id) => l.find((q: any) => q.id === id)).filter((q: any) => q && price(q) > 0);
      if (!P.length) { pick.innerHTML = band('cream', `<p><a href="${esc(ui.order)}">לעמוד ההזמנה</a></p>`); return; }
    } else if (!plan) return;
    await set(plan || 'local');
  };
}

// ---------- the card screen: the shell around the form of portal.ts ----------
const ICON: [string, string][] = [['לוגו ותמונות', '<rect x="4" y="6" width="26" height="22" rx="3"/><path d="M4 24l8-8 6 6 4-4 8 7"/><circle cx="23" cy="12.5" r="2.2"/>'], ['וואטסאפ', '<path d="M5 29l2-7a12 12 0 1 1 5 5z"/><path d="M12 14h10M12 19h6"/>'], ['סרטון', '<rect x="4" y="7" width="26" height="20" rx="3"/><path d="M14 12.5v9l7.5-4.5z"/>'], ['תיאור', '<path d="M29 9H5M29 15H5M29 21H11M29 27H17"/>'], ['כמה צפו', '<path d="M5 29h24M9 29V19M17 29V8M25 29V14"/>'], ['שפות', '<circle cx="17" cy="17" r="12"/><path d="M5 17h24M17 5c4 4 5 8 5 12s-1 8-5 12c-4-4-5-8-5-12s1-8 5-12"/>']];
export const lockedBand = (kept: boolean) => `<section class="fa-band navy" data-locked><div class="fa-in"><h2>מה עוד אפשר להוסיף לכרטיס</h2><p class="fa-lead">לוגו, תמונות, תיאור, סרטון, וואטסאפ, שפות ונתוני צפיות נפתחים בשדרוג כרטיס או בחבילה.${kept ? ' מה שמילאתם בעבר נשמר אצלנו, ויחזור לכרטיס אחרי השדרוג.' : ''}</p><div class="fa-icons">${ICON.map(([t, p]) => `<span><svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>${t}</span>`).join('')}</div><button type="button" class="fa-btn gold wide" data-to="plans" data-plan="card-upgrade">לשדרוג הכרטיס</button></div></section>`;
export const PRESETS: [string, string, string, string][] = [['a', 'ראשון עד חמישי, 09:00 עד 17:00', '09:00', '17:00'], ['b', 'ראשון עד חמישי, 09:00 עד 18:00', '09:00', '18:00']];
export const presetOf = (h: any) => { if (!h) return ''; const W = ['sun', 'mon', 'tue', 'wed', 'thu']; const p = PRESETS.find(([, , a, b]) => W.every((d) => h[d] === `${a}-${b}`) && !h.fri && !h.sat); return p ? p[0] : 'c'; };
