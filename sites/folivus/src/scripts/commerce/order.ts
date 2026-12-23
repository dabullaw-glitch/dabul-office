// Checkout page logic. The server (fol-api) recomputes prices, limits and availability; this page only collects choices.
import { api, apiBilling, rest, rpc, testMode, salesWhatsapp, session, esc, ils, heDate, noEnd, $, $$, say, errText } from './api';

type Plan = { id: string; name: string; kind: string; unit: string; unit_price: number | null; limits: any; period_months: number; sort: number };
const root = $('#order');
// ---- monthly payment and article packs: only when the build switch is on (src/data/plans.json monthly.enabled) ----
declare const __MONTHLY__: boolean;
let cycle: 'month' | 'year' = 'month';
const isPack = (p: any) => /^articles-/.test(p?.id || '');
const perMonth = (p: any) => cycle === 'month' && Number(p?.price_month) > 0 && !renew;
const viaBilling = () => !renew && !!plan && (isPack(plan) || perMonth(plan));
const COPY: Record<string, { title: string; text: string }> = {
  local: { title: 'חבילה מקומית', text: 'מקום מודגש בראש עמוד של תחום אחד בעיר אחת. כולל פרופיל מורחב ונתונים חודשיים.' },
  regional: { title: 'חבילה אזורית', text: 'עד 3 צירופים של תחום ועיר, בראש כל עמוד. כולל פרופיל מורחב ונתונים חודשיים.' },
  national: { title: 'חבילה ארצית', text: 'תחום אחד בעמוד הארצי של התחום ובבלוק המשרדים בעמוד הבית. כולל פרופיל מורחב.' },
  'card-upgrade': { title: 'שדרוג כרטיס', text: 'פרופיל מורחב: תיאור, לוגו, תמונות, סרטון ווואטסאפ, בלי מיקום בראש הרשימה. בעמוד המשרד לא מוצגים משרדים אחרים.' },
  'court-page': { title: 'חסות על עמוד בית משפט', text: 'המשרד מוצג בעמוד של בית משפט אחד, עד 3 משרדים בעמוד, מוצג באופן בולט בעמוד הכלי.' },
  'service-provider': { title: 'נותני שירות בעמודי בתי משפט', text: 'לשמאים, חוקרים, מתורגמנים ונותני שירות לעורכי דין. עד 4 בעמוד, מוצג באופן בולט בעמוד הכלי.' },
  'tool-sponsor': { title: 'חסות על כלי', text: 'משרד אחד לכל מחשבון או מחולל מסמכים, מוצג באופן בולט בעמוד הכלי.' },
  'sponsored-article': { title: 'כתבה ממומנת', text: 'כתבה מקצועית בשם המשרד או העסק. אתם מאשרים את הטיוטה לפני הפרסום, והיא מסומנת "תוכן ממומן". פתוח גם לנותני שירות שאינם עורכי דין.' },
  'forum-moderator': { title: 'מנהל פורום', text: 'המשרד מוצג כמנהל של פורום אחד לשנה: שם ולוגו בראש הפורום, תשובות מסומנות "מנהל הפורום", ומייל על כל שאלה חדשה. משרד אחד בכל פורום.' },
  'rank-digital': { title: 'ערכת נבחרים דיגיטלית', text: 'למשרד שנבחר: חותם לאתר בשלוש גרסאות עם עמוד אימות, תעודה להדפסה, קובץ לדפוס, תמונה ונוסח מוכן לרשתות.' },
  'rank-full': { title: 'ערכת נבחרים מלאה', text: 'כל מה שבערכה הדיגיטלית, וגם כתבת פרופיל מסומנת "תוכן ממומן" ופרופיל מורחב לשנה.' },
};
const CATS = ['שמאי מקרקעין', 'שמאי רכב', 'חוקר פרטי', 'מתורגמן', 'מגשר', 'רואה חשבון', 'מודד', 'מסירת כתבי בי-דין', 'הקלטה ותמלול', 'גרפולוג', 'אחר'];
const kindOf = (p: Plan) => (p.limits && p.limits.card ? 'card' : p.kind);

let plans: Plan[] = [], T: any = { areas: [], cities: [], courts: [], tools: [], forums: [] }, test = true, plan: Plan | null = null, renew = '', myFirms: any[] = [], quote: any = null;
// a personal link from a card update mail (#offer=...): the server checks it and fills in the firm; it only preselects
let offer = '', offerPlan = '', offerFirm = '';
const opt = (list: any[], ph = 'בחרו') => `<option value="">${ph}</option>` + list.map((x) => `<option value="${esc(x.slug)}">${esc(x.name)}</option>`).join('');

const STEP_NAMES = ['מוצר', 'מקומות', 'פרטים', 'סיכום ותשלום'];
let cur = 1;
function go(n: number) {
  cur = n;
  $$('[data-step]', root).forEach((s) => s.classList.toggle('cm-hidden', Number(s.dataset.step) !== n));
  $$('[data-steps] li').forEach((li) => { const k = Number(li.dataset.s); li.dataset.on = String(k <= n); if (k === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
  const lbl = $('[data-step-label]'); if (lbl) lbl.textContent = `שלב ${n} מתוך 4 · ${STEP_NAMES[n - 1]}`;
  const nb = $('[data-sbar-next]'); if (nb) nb.textContent = n === 4 ? ($('[data-pay]', root) as HTMLButtonElement).textContent || 'לתשלום' : n === 3 ? 'לסיכום' : 'המשך';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
// live summary (aside on desktop, folded box and bottom bar on phones). Numbers only from the server quote.
function summary(q: any) {
  if (__MONTHLY__ && plan && viaBilling()) return summaryM(q);
  const c = plan ? (COPY[plan.id] || { title: plan.name }) : null;
  const html = !plan ? '<div><span class="cap">בחרו מוצר כדי לראות מחיר.</span></div>'
    : !q ? `<div><span class="stack"><span style="font-weight:600">${esc(c!.title)}</span><span class="cap">${esc(priceText(plan))}</span></span></div><div><span class="cap">הסכום הסופי יחושב אחרי בחירת המקומות.</span></div>`
    : `<div><span class="stack"><span style="font-weight:600">${esc(c!.title)}</span><span class="cap">${q.months ? q.months + ' חודשים' : 'שנה מיום התשלום'}</span></span><b>${ils(q.net)}</b></div>${q.discount ? `<div><span>הנחה (קוד ${esc(q.discount.code)})</span><b>${ils(-q.discount.off)}</b></div>` : ''}<div><span>סכום לפני מע״מ</span><b>${ils(q.net)}</b></div><div><span>מע״מ</span><b>${ils(q.vat)}</b></div><div class="tot"><span>סך הכול</span><b data-qtotal>${ils(q.total)}</b></div>${Number(q.max_installments) > 1 ? `<div style="border-top:0;padding-top:0"><span class="cap">אפשר לשלם עד ${q.max_installments} תשלומים</span></div>` : ''}`;
  $$('[data-sum]').forEach((el) => (el.innerHTML = html));
  $$('[data-total]').forEach((el) => (el.textContent = q ? ils(q.total) : plan ? 'לפי הבחירה' : 'אין עדיין'));
  const sc = $('[data-scope]'); if (sc) sc.textContent = plan ? (COPY[plan.id]?.text || '') : '';
}
// the same live summary for a monthly plan or a pack
function summaryM(q: any) {
  const m = !isPack(plan), t = COPY[plan!.id]?.title || plan!.name;
  const html = !q ? `<div><span class="stack"><span style="font-weight:600">${esc(t)}</span><span class="cap">${esc(priceText(plan!))}</span></span></div><div><span class="cap">הסכום הסופי יחושב אחרי בחירת המקומות.</span></div>`
    : `<div><span class="stack"><span style="font-weight:600">${esc(t)}</span><span class="cap">${m ? 'חודש, מתחדש עד שמבטלים' : 'תשלום אחד'}</span></span><b>${ils(q.net)}</b></div>${q.discount ? `<div><span>הנחה (קוד ${esc(q.discount.code)})</span><b>${ils(-q.discount.off)}</b></div>` : ''}<div><span>סכום לפני מע״מ</span><b>${ils(q.net)}</b></div><div><span>מע״מ</span><b>${ils(q.vat)}</b></div><div class="tot"><span>${m ? 'סך הכול היום' : 'סך הכול'}</span><b data-qtotal>${ils(q.total)}</b></div>${m ? `<div style="border-top:0;padding-top:0"><span class="cap">${q.later ? `${q.discount.charges > 1 ? `כך ב־${q.discount.charges} התשלומים הראשונים. ` : ''}אחר כך ${ils(q.later.total)} בחודש. ` : ''}מבטלים בכל חודש, בלי דמי ביטול.</span></div>` : ''}`;
  $$('[data-sum]').forEach((el) => (el.innerHTML = html));
  $$('[data-total]').forEach((el) => (el.textContent = q ? ils(q.total) : 'לפי הבחירה'));
  const sc = $('[data-scope]'); if (sc) sc.textContent = COPY[plan!.id]?.text || '';
}
let qt: number | undefined;
function requote() {
  clearTimeout(qt);
  qt = window.setTimeout(async () => {
    if (!plan || renew) return;
    const k = kindOf(plan); if (k !== 'card' && k !== 'article' && step2()) { quote = null; summary(null); return; }
    const q = __MONTHLY__ && viaBilling() ? await apiBilling('quote', { ...body(), price_only: true }) : await api('quote', { ...body(), price_only: true }, true); // the details are not filled in yet
    quote = q.status === 200 ? q : null; summary(quote);
  }, 250);
}

async function load() {
  const [p, t, tm, wa] = await Promise.all([
    rest(__MONTHLY__ ? 'fol_plans?select=id,name,kind,unit,unit_price,price_month,limits,period_months,sort&active=eq.true&order=sort' : 'fol_plans?select=id,name,kind,unit,unit_price,limits,period_months,sort&active=eq.true&order=sort'),
    fetch(root.dataset.targets!).then((r) => r.json()).catch(() => null), testMode(), salesWhatsapp(),
  ]);
  plans = (p || []).filter((x: Plan) => x.kind !== 'free'); if (t) T = t; test = tm;
  if (__MONTHLY__) setupMonthly();
  $('[data-test]', root).classList.toggle('cm-hidden', !test);
  ($('[data-terms-link]', root) as HTMLAnchorElement).href = root.dataset.terms!;
  ($('[data-method-link]', root) as HTMLAnchorElement).href = root.dataset.method!;
  ($('[data-pay]', root) as HTMLButtonElement).textContent = test ? 'רכישת בדיקה (בלי חיוב)' : 'למעבר לתשלום מאובטח';
  if (wa) $('[data-wa]', root).innerHTML = `שאלה לפני שקונים? <a href="https://wa.me/${wa}" target="_blank" rel="noopener">כתבו לנו בוואטסאפ</a>.`;
  ($('#f-city') as HTMLSelectElement).innerHTML = opt(T.cities, 'בחרו עיר');
  ($('#f-areas') as HTMLSelectElement).innerHTML = T.areas.map((a: any) => `<option value="${esc(a.slug)}">${esc(a.name)}</option>`).join('');
  ($('#a-cat') as HTMLSelectElement).innerHTML = '<option value="">בחרו</option>' + CATS.map((c) => `<option>${c}</option>`).join('');
  if (session()) { const me = await api('me', {}, true); if (me.status === 200) myFirms = me.firms.map((x: any) => x.firm); }
  renderProducts();
  const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1));
  if (q.get('paid')) return poll(q.get('paid')!);
  if (__MONTHLY__) { const k = h.get('pay') || (q.get('failed') ? keep() : ''); if (k) return startPay(k, !!q.get('failed')); }
  if (q.get('failed')) say($('[data-top]', root), 'התשלום לא הושלם. אפשר לנסות שוב.', 'bad');
  if (h.get('renew')) return startRenew(h.get('renew')!);
  if (h.get('offer')) return startOffer(h.get('offer')!);
  if (__MONTHLY__) { if (q.get('cycle') === 'year') setCycle('year'); if (q.get('plan') === 'sponsored-article') { const a1 = plans.find((x) => x.id === 'articles-1'); if (a1) { await pick(a1); prefill(q); return; } } }
  if (q.get('plan')) { const pp = plans.find((x) => x.id === q.get('plan')); if (pp) { await pick(pp, q.get('target') || ''); prefill(q); } }
}
// what the visitor already chose on the pricing page (22.12.2026): city, who writes the article, firm name. Only fills the
// fields: values are taken from the page's own lists or as plain text, the visitor can change them and the server checks all.
function prefill(q: URLSearchParams) {
  const city = q.get('city') || '', name = (q.get('firm_name') || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 120);
  if (T.cities.some((c: any) => c.slug === city)) {
    ($('#f-city') as HTMLSelectElement).value = city;
    const c = root.querySelector<HTMLSelectElement>('[data-city]'); if (c) { c.value = city; c.dispatchEvent(new Event('change', { bubbles: true })); }
  }
  if (q.get('write') === '1') { const w = root.querySelector<HTMLInputElement>('input[name="o-write"][value="1"]'); if (w) { w.checked = true; w.dispatchEvent(new Event('change', { bubbles: true })); } }
  if (name) ($('#f-name') as HTMLInputElement).value = name;
  // from the firm area (23.12.2026): the card, and places as area:city. Only values of the page's own lists are used; when
  // everything is chosen the visitor goes straight to the details, and can go back and change it.
  const mine = myFirms.find((f) => f.slug === q.get('firm')); if (!mine || !plan) return;
  const L = (q.get('slots') || '').split(',').map((x) => x.split(':')).filter(([a]) => T.areas.some((t: any) => t.slug === a)).slice(0, Number(plan.limits?.slots) || 1), k = kindOf(plan);
  if (k === 'listing') L.forEach(([a, c], i) => { if (i) $('[data-add]', root)?.click(); const w = $$('.cm-row', root)[i]; if (!w) return; (w.querySelector('[data-area]') as HTMLSelectElement).value = a; const cs = w.querySelector<HTMLSelectElement>('[data-city]'); if (cs && T.cities.some((t: any) => t.slug === c)) cs.value = c; });
  if ((k === 'listing' && L.length) || k === 'card') { requote(); if (!step2()) { prepareStep3(); const s = $('#f-mine') as HTMLSelectElement | null; if (s) { s.value = mine.slug; s.dispatchEvent(new Event('change')); } go(3); } }
}

// packs come from the build data (their rows in the database are hidden from the public list); the server decides the price
function setupMonthly() {
  const D = JSON.parse(root.dataset.monthly || '{}');
  (D.packs || []).forEach((k: any, i: number) => {
    plans.push({ id: k.id, name: k.name, kind: 'article', unit: 'item', unit_price: k.price, limits: { credits: k.count, write: D.write_price }, period_months: 12, sort: 61 + i } as Plan);
    COPY[k.id] = { title: k.name, text: `${k.count === 1 ? 'מאמר אחד' : k.count + ' מאמרים'} בשם המשרד, בתשלום חד פעמי. מממשים באזור המשרדים בקצב שנוח לכם. כל מאמר עובר בדיקה ומסומן "תוכן ממומן".` };
  });
  COPY['articles-1'].text += ' פתוח גם לעסק שאינו משרד עורכי דין.';
  plans = plans.filter((p) => p.id !== 'sponsored-article'); // the old single article is replaced by the packs
  COPY['forum-moderator'].text = COPY['forum-moderator'].text.replace('של פורום אחד לשנה', 'של פורום אחד');
  plans.sort((a, b) => a.sort - b.sort);
  $$('[data-cycle]', root).forEach((b) => b.addEventListener('click', () => setCycle(b.dataset.cycle === 'year' ? 'year' : 'month')));
}
function setCycle(c: 'month' | 'year') {
  cycle = c; quote = null; $$('[data-cycle]', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cycle === c)));
  renderProducts(); if (plan) $$('[data-plan]', root).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.plan === plan!.id)));
  summary(null); if (plan) requote();
}
function packStep() {
  const w = Number(plan!.limits?.write) || 0, n = Number(plan!.limits?.credits) || 1;
  const who = n > 1 ? '' : `<div class="field"><label for="o-who">מי מפרסם</label><select id="o-who" data-who><option value="firm">משרד עורכי דין</option><option value="business" ${new URLSearchParams(location.search).get('who') === 'business' ? 'selected' : ''}>עסק או נותן שירות שאינו משרד עורכי דין</option></select></div>`;
  return `${who}<fieldset class="stack gp8" style="border:0;padding:0"><legend class="lbl">מי כותב</legend><label class="chk"><input type="radio" name="o-write" value="0" checked /><span>שולחים טקסט מוכן</span></label><label class="chk"><input type="radio" name="o-write" value="1" /><span>צוות האתר כותב, בתוספת ${ils(w)} למאמר לפני מע״מ. מקבלים טיוטה לאישור.</span></label></fieldset>
    <p class="small muted" data-pk-firm>התשלום פותח ${n === 1 ? 'מאמר אחד' : n + ' מאמרים'} באזור המשרדים. בוחרים נושא ושולחים כל מאמר מתי שנוח.</p>
    <div data-pk-biz class="stack gp12 cm-hidden"><div class="field"><label for="o-topic">כותרת או נושא המאמר</label><input id="o-topic" data-topic maxlength="120" /></div><div class="field"><label for="o-barea">תחום</label><select id="o-barea" data-barea>${opt(T.areas, 'בחרו תחום')}</select></div>
      <div class="field" data-pk-own><label for="o-body">הטקסט (לפחות 300 תווים)</label><textarea id="o-body" data-body maxlength="30000" rows="10"></textarea></div><div class="field cm-hidden" data-pk-pts><label for="o-points">נקודות שחשוב לכם שיופיעו (לא חובה)</label><textarea id="o-points" data-points maxlength="1500"></textarea></div></div>`;
}
const isBiz = () => plan?.id === 'articles-1' && ($('[data-who]', root) as HTMLSelectElement | null)?.value === 'business';
const byTeam = () => !!root.querySelector('input[name="o-write"][value="1"]:checked');
function packShow() {
  const biz = isBiz(); $('[data-pk-biz]', root)?.classList.toggle('cm-hidden', !biz); $('[data-pk-firm]', root)?.classList.toggle('cm-hidden', biz);
  $('[data-pk-own]', root)?.classList.toggle('cm-hidden', byTeam()); $('[data-pk-pts]', root)?.classList.toggle('cm-hidden', !byTeam());
}
function priceText(p: Plan) {
  if (__MONTHLY__ && perMonth(p)) return `${ils((p as any).price_month)} לחודש + מע"מ`;
  if (__MONTHLY__ && isPack(p)) return `${ils(p.unit_price)} + מע"מ`;
  if (!(Number(p.unit_price) > 0)) return 'המחיר ייקבע בקרוב';
  return `${ils(p.unit_price)} ${p.unit === 'month' ? 'לחודש' : p.unit === 'item' ? 'למאמר' : 'לשנה'} + מע"מ`;
}
function renderProducts() {
  const box = $('[data-products]', root);
  const card = (p: Plan) => {
    const c = COPY[p.id] || { title: p.name, text: '' };
    const off = !(Number(p.unit_price) > 0);
    const unit = p.unit === 'month' ? 'לחודש' : p.unit === 'item' ? 'למאמר' : 'לשנה';
    if (__MONTHLY__ && (perMonth(p) || isPack(p))) return `<button type="button" class="cm-product" role="radio" aria-checked="false" data-plan="${esc(p.id)}"><span class="rdot" aria-hidden="true"></span><strong>${esc(c.title)}</strong><span class="cm-d">${esc(c.text)}</span><span class="cm-price"><span>${esc(ils(isPack(p) ? p.unit_price : (p as any).price_month))}</span><small>${isPack(p) ? 'חד פעמי' : 'לחודש'}, לפני מע״מ</small></span></button>`;
    return `<button type="button" class="cm-product" role="radio" aria-checked="false" data-plan="${esc(p.id)}" ${off ? 'disabled' : ''}><span class="rdot" aria-hidden="true"></span><strong>${esc(c.title)}</strong><span class="cm-d">${esc(c.text)}</span><span class="cm-price">${off ? '<small>המחיר ייקבע בקרוב</small>' : `<span>${esc(ils(p.unit_price))}</span><small>${unit}, לפני מע״מ</small>`}</span></button>`;
  };
  const pk = plans.filter((p) => p.kind === 'listing' || kindOf(p) === 'card'), ad = plans.filter((p) => !pk.includes(p));
  box.innerHTML = plans.length ? `<p class="cm-group">חבילות</p>${pk.map(card).join('')}${ad.length ? `<p class="cm-group">תוספות ומודעות</p>${ad.map(card).join('')}` : ''}` : '<p class="muted">המוצרים לא זמינים כרגע.</p>';
  $$('[data-plan]', box).forEach((b) => b.addEventListener('click', () => select(plans.find((x) => x.id === b.dataset.plan)!)));
}

async function pick(p: Plan, target = '') { await select(p, target); go(2); }
async function select(p: Plan, target = '') {
  plan = p; renew = ''; quote = null;
  if (offer && p.id !== offerPlan) { offer = ''; offerFirm = ''; say($('[data-top]', root), 'בחרתם חבילה אחרת מזו שבקישור, אז ממשיכים בהזמנה רגילה.', 'info'); }
  $$('[data-plan]', root).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.plan === p.id)));
  summary(null);
  const k = kindOf(p); const slots = $('[data-slots]', root);
  $('[data-step2-title]', root).textContent = k === 'listing' ? 'באיזה תחום ועיר להופיע' : k === 'article' ? 'על מה הכתבה' : k === 'card' ? 'שדרוג כרטיס' : k === 'forum' ? 'איזה פורום לנהל' : k === 'rank' ? 'ערכת נבחרי השנה' : 'באיזה עמוד להופיע';
  if (k === 'listing') {
    const max = Number(p.limits?.slots) || 1, nat = p.limits?.scope === 'nationwide';
    slots.innerHTML = `<p class="small muted">${nat ? 'בוחרים תחום אחד. המשרד יוצג בראש העמוד הארצי של התחום ובבלוק המשרדים בעמוד הבית.' : max > 1 ? `אפשר לבחור עד ${max} צירופים של תחום ועיר.` : 'בוחרים תחום אחד ועיר אחת.'}</p><div data-rows></div>${max > 1 ? '<button type="button" class="btn btn-s" data-add style="align-self:flex-start">הוספת צירוף</button>' : ''}`;
    const rows = $('[data-rows]', slots);
    const addRow = () => {
      if ($$('.cm-row', rows).length >= max) return;
      const d = document.createElement('fieldset'); d.className = 'cm-row'; const n = $$('.cm-row', rows).length + 1; const id = 'sl' + n + '-' + Date.now();
      d.innerHTML = `<legend class="sr">צירוף ${n}</legend><div class="field"><label for="${id}a">תחום</label><select id="${id}a" data-area>${opt(T.areas, 'בחרו תחום')}</select></div>${nat ? '' : `<div class="field"><label for="${id}c">עיר</label><select id="${id}c" data-city>${opt(T.cities, 'בחרו עיר')}</select></div>`}${max > 1 ? `<button type="button" class="btn btn-s" data-del aria-label="הסרת צירוף ${n}">הסרה</button>` : ''}`;
      rows.appendChild(d); d.querySelector('[data-del]')?.addEventListener('click', () => { if ($$('.cm-row', rows).length > 1) { d.remove(); requote(); } });
      d.querySelectorAll('select').forEach((el) => el.addEventListener('change', requote));
    };
    addRow(); slots.querySelector('[data-add]')?.addEventListener('click', addRow);
  } else if (k === 'court' || k === 'provider' || k === 'tool') {
    const list = k === 'tool' ? T.tools : T.courts; const cap = k === 'court' ? 3 : k === 'provider' ? 4 : 1;
    const inv = (await rpc('fol_inventory', { p_kind: k })) || {};
    slots.innerHTML = `<div class="field"><label for="o-target">${k === 'tool' ? 'הכלי' : 'בית המשפט'}</label><select id="o-target" data-target><option value="">בחרו</option>${list.map((x: any) => { const used = Number(inv[x.slug] || 0), free = cap - used; return `<option value="${esc(x.slug)}" ${free <= 0 ? 'disabled' : ''}>${esc(x.name)} (${free <= 0 ? 'תפוס' : `פנוי: ${free} מתוך ${cap}`})</option>`; }).join('')}</select></div>`
      + (k === 'provider' ? `<div class="field"><label for="o-months">לכמה חודשים</label><select id="o-months" data-months>${(p.limits?.months || [1, 3, 6, 12]).map((m: number) => `<option value="${m}">${m === 1 ? 'חודש אחד' : m + ' חודשים'} (${ils(Number(p.unit_price) * m)} + מע"מ)</option>`).join('')}</select></div>` : '')
      + `<p class="cm-avail">המקומות מתעדכנים בזמן אמת. מקום נשמר רק אחרי התשלום.</p>`;
    if (target) (slots.querySelector('[data-target]') as HTMLSelectElement).value = target;
  } else if (k === 'forum') {
    const inv = (await rpc('fol_inventory', { p_kind: 'forum' })) || {};
    slots.innerHTML = `<div class="field"><label for="o-target">הפורום</label><select id="o-target" data-target><option value="">בחרו</option>${(T.forums || []).map((x: any) => { const used = Number(inv[x.slug] || 0); return `<option value="${esc(x.slug)}" ${used >= 1 ? 'disabled' : ''}>${esc(x.name)} (${used >= 1 ? 'תפוס' : 'פנוי'})</option>`; }).join('')}</select></div><p class="cm-avail">משרד אחד בכל פורום. המקום נשמר רק אחרי התשלום.</p>`;
    if (target) (slots.querySelector('[data-target]') as HTMLSelectElement).value = target;
  } else if (k === 'rank') {
    const y = Number(target) || new Date().getFullYear();
    slots.innerHTML = `<input type="hidden" data-target value="${esc(String(y))}" /><p>הערכה היא למשרד שנבחר לרשימת נבחרי השנה ${esc(String(y))}. הקנייה נעשית מאזור המשרדים, בחשבון של בעלי הפרופיל. התשלום לא משפיע על הבחירה ועל המיקום.</p>`;
  } else if (__MONTHLY__ && isPack(p)) {
    $('[data-step2-title]', root).textContent = 'מי כותב את המאמרים'; slots.innerHTML = packStep(); packShow(); slots.querySelectorAll('select,input').forEach((el) => el.addEventListener('change', packShow));
  } else if (k === 'article') {
    slots.innerHTML = `<div class="field"><label for="o-topic">נושא הכתבה</label><input id="o-topic" data-topic maxlength="120" /></div><div class="field"><label for="o-barea">תחום</label><select id="o-barea" data-barea>${opt(T.areas, 'בחרו תחום')}</select></div><div class="field"><label for="o-points">נקודות שחשוב לכם שיופיעו (לא חובה)</label><textarea id="o-points" data-points maxlength="1500"></textarea></div><div class="field"><label for="o-aud">למי המאמר מיועד (לא חובה)</label><input id="o-aud" data-aud maxlength="200" /></div><div class="field"><label for="o-who">מי מפרסם</label><select id="o-who" data-who><option value="firm">משרד עורכי דין</option><option value="business">עסק או נותן שירות שאינו משרד עורכי דין</option></select></div><p class="small muted">צוות התוכן כותב טיוטה, אתם מקבלים קישור לאישור, ורק אחרי האישור הכתבה עולה עם התווית "תוכן ממומן".</p>`;
    if (new URLSearchParams(location.search).get('who') === 'business') (slots.querySelector('[data-who]') as HTMLSelectElement).value = 'business';
  } else {
    slots.innerHTML = `<p>השדרוג פותח את הפרופיל המורחב של המשרד לשנה. אחרי התשלום נכנסים לאזור המשרדים ומעדכנים תיאור, לוגו, תמונות וסרטון. בכרטיס המורחב לא מוצגים משרדים אחרים. הפרופיל עובר בדיקה אוטומטית לפני הפרסום.</p>`;
  }
  if (__MONTHLY__ && k === 'card') slots.innerHTML = slots.innerHTML.replace('המורחב של המשרד לשנה', 'המורחב של המשרד');
  slots.querySelectorAll('select,input,textarea').forEach((el) => el.addEventListener('change', requote));
  requote();
}

function step2(): string {
  if (__MONTHLY__ && isPack(plan)) {
    if (!isBiz()) return '';
    if (($('[data-topic]', root) as HTMLInputElement).value.trim().length < 5) return 'נא לכתוב את נושא המאמר.'; if (!($('[data-barea]', root) as HTMLSelectElement).value) return 'נא לבחור תחום.';
    return !byTeam() && ($('[data-body]', root) as HTMLTextAreaElement).value.trim().length < 300 ? 'הטקסט קצר מדי (לפחות 300 תווים).' : '';
  }
  const k = kindOf(plan!);
  if (k === 'listing') {
    const rows = $$('.cm-row', root).map((r) => ({ area: (r.querySelector('[data-area]') as HTMLSelectElement).value, city: (r.querySelector('[data-city]') as HTMLSelectElement | null)?.value || null }));
    if (rows.some((r) => !r.area || (plan!.limits?.scope !== 'nationwide' && !r.city))) return 'נא לבחור תחום ועיר בכל שורה.';
  } else if (['court', 'provider', 'tool', 'forum'].includes(k)) { if (!($('[data-target]', root) as HTMLSelectElement).value) return k === 'forum' ? 'נא לבחור פורום.' : 'נא לבחור עמוד.'; }
  else if (k === 'article') { if (($('[data-topic]', root) as HTMLInputElement).value.trim().length < 5) return 'נא לכתוב את נושא המאמר.'; if (!($('[data-barea]', root) as HTMLSelectElement).value) return 'נא לבחור תחום.'; }
  return '';
}
function prepareStep3() {
  const k = kindOf(plan!);
  const choice = $('[data-firm-choice]', root), fresh = $('[data-firm-new]', root);
  const adv = k === 'article' && ($('[data-who]', root) as HTMLSelectElement | null)?.value === 'business';
  if (__MONTHLY__) monthlyFields();
  $('[data-ad]', root).classList.toggle('cm-hidden', !(k === 'provider' || adv));
  if (k === 'provider' || adv) { choice.innerHTML = ''; fresh.classList.add('cm-hidden'); return; }
  if (offer) { choice.innerHTML = `<p>ההזמנה היא עבור <strong>${esc(offerFirm)}</strong>, לפי הקישור האישי מהמייל. פרטי הכרטיס לא משתנים בהזמנה.</p>`; fresh.classList.add('cm-hidden'); return; }
  if (k === 'rank' && !myFirms.length) { choice.innerHTML = `<p>הערכה נקנית בחשבון של בעלי הפרופיל. <a href="${esc(root.dataset.portal!)}">היכנסו לאזור המשרדים</a> או <a href="${esc(root.dataset.claim!)}">אשרו בעלות על הפרופיל</a>, וחזרו לכאן.</p>`; fresh.classList.add('cm-hidden'); return; }
  // a card of its own for a branch in another city (23.12.2026): paid, only from the area of the office that is already listed
  if (BRANCH()) {
    const f0 = myFirms.find((f) => !f.branch_of) || myFirms[0];
    fresh.classList.toggle('cm-hidden', !f0);
    if (!f0) { choice.innerHTML = `<p>כרטיס נוסף לסניף פותחים מתוך החשבון של המשרד. קודם <a href="${esc(root.dataset.portal!)}">נכנסים לאזור המשרדים</a>, ואז חוזרים לכאן.</p>`; return; }
    choice.innerHTML = `<p><strong>כרטיס נוסף לסניף של ${esc(f0.name)}</strong></p><p class="small muted">ממלאים את העיר ואת הכתובת של הסניף. הכרטיס יופיע ברשימות של העיר הזאת, כל עוד השדרוג או החבילה פעילים.</p>`;
    $('label[for="f-addr"]', root).textContent = 'כתובת הסניף'; $('label[for="f-city"]', root).textContent = 'עיר הסניף';
    if (!val('f-name')) { const set = (id: string, v: string) => { ($('#' + id) as HTMLInputElement).value = v || ''; }; set('f-name', f0.name); set('f-web', f0.website); set('f-phone', f0.phone); [...($('#f-areas') as HTMLSelectElement).options].forEach((o) => { o.selected = (f0.areas || []).includes(o.value); }); }
    return;
  }
  if (myFirms.length) {
    choice.innerHTML = `<div class="field"><label for="f-mine">עבור איזה משרד</label><select id="f-mine">${myFirms.map((f) => `<option value="${esc(f.slug)}">${esc(f.name)}</option>`).join('')}<option value="">משרד חדש שעוד לא באתר</option></select></div>`;
    const sync = () => fresh.classList.toggle('cm-hidden', !!($('#f-mine') as HTMLSelectElement).value);
    $('#f-mine').addEventListener('change', sync); sync();
  } else {
    choice.innerHTML = `<p class="small muted">המשרד כבר מופיע באתר? <a href="${esc(root.dataset.claim!)}">מאשרים בעלות</a> ואז קונים מאזור המשרדים. אחרת ממלאים כאן את פרטי המשרד.</p>`;
    fresh.classList.toggle('cm-hidden', k === 'card');
    if (k === 'card') choice.innerHTML = `<p>שדרוג כרטיס הוא למשרד שכבר מופיע באתר. <a href="${esc(root.dataset.portal!)}">היכנסו לאזור המשרדים</a> או <a href="${esc(root.dataset.claim!)}">אשרו בעלות על הפרופיל</a>, וחזרו לכאן.</p>`;
  }
}
// what the last step shows for a monthly plan: the consent box instead of the installments and the yearly renewal
function monthlyFields() {
  const m = viaBilling(); $('[data-inst-wrap]', root).classList.toggle('cm-hidden', m); $('[data-rec]', root).classList.toggle('cm-hidden', !(m && !isPack(plan)));
}
function bodyM(b: any) {
  if (isPack(plan)) {
    b.write = byTeam(); if (isBiz()) { b.brief = { topic: ($('[data-topic]', root) as HTMLInputElement).value, area: ($('[data-barea]', root) as HTMLSelectElement).value, points: ($('[data-points]', root) as HTMLTextAreaElement).value }; b.body_md = ($('[data-body]', root) as HTMLTextAreaElement).value; }
  } else b.cycle = 'month';
  if (quote?.consent_text) { b.recurring_consent = ($('#o-rec') as HTMLInputElement).checked; b.consent_text = quote.consent_text; }
  return b;
}
const BRANCH = () => new URLSearchParams(location.search).get('branch') === '1' && ['listing', 'card'].includes(kindOf(plan!));
const val = (id: string) => (($('#' + id) as HTMLInputElement | null)?.value || '').trim();
function body(): any {
  const k = kindOf(plan!); const b: any = { plan: plan!.id, contact: { name: val('c-name'), email: val('c-mail'), phone: val('c-phone') } };
  const discount = val('o-disc') || undefined;
  if (renew) return { renew, contact: b.contact, discount, installments: Number(val('o-inst')) || 1, auto_renew: ($('#o-auto') as HTMLInputElement).checked, auto_renew_consent: ($('#o-auto-ok') as HTMLInputElement).checked };
  if (k === 'listing') b.slots = $$('.cm-row', root).map((r) => ({ area: (r.querySelector('[data-area]') as HTMLSelectElement).value, city: (r.querySelector('[data-city]') as HTMLSelectElement | null)?.value || null }));
  if (['court', 'provider', 'tool', 'forum', 'rank'].includes(k)) b.target = ($('[data-target]', root) as HTMLSelectElement).value;
  const adv = k === 'article' && ($('[data-who]', root) as HTMLSelectElement | null)?.value === 'business';
  if (adv) b.advertiser = { name: val('a-name'), category: val('a-cat'), phone: val('a-phone'), website: val('a-web'), text: val('a-text') };
  if (k === 'provider') { b.months = Number(($('[data-months]', root) as HTMLSelectElement).value); b.advertiser = { name: val('a-name'), category: val('a-cat'), phone: val('a-phone'), website: val('a-web'), text: val('a-text') }; }
  if (__MONTHLY__ ? k === 'article' && !isPack(plan) : k === 'article') b.brief = { topic: ($('[data-topic]', root) as HTMLInputElement).value, area: ($('[data-barea]', root) as HTMLSelectElement).value, points: ($('[data-points]', root) as HTMLTextAreaElement).value, audience: ($('[data-aud]', root) as HTMLInputElement).value };
  const mine = ($('#f-mine') as HTMLSelectElement | null)?.value;
  if (offer && k !== 'provider' && !adv) b.offer = offer;
  else if (k !== 'provider' && !adv) { if (mine) b.firm_slug = mine; else b.firm = { name: val('f-name'), city: val('f-city'), address: val('f-addr'), website: val('f-web'), phone: val('f-phone') || val('c-phone'), areas: [...($('#f-areas') as HTMLSelectElement).selectedOptions].map((o) => o.value).slice(0, 10), ...(BRANCH() ? { branch: true } : {}) }; }
  b.installments = Number(val('o-inst')) || 1; b.discount = discount;
  b.auto_renew = ($('#o-auto') as HTMLInputElement).checked; b.auto_renew_consent = ($('#o-auto-ok') as HTMLInputElement).checked;
  if (__MONTHLY__ && viaBilling()) return bodyM(b);
  return b;
}
// the office is already on the site (same phone or website): said before the payment, with the way to go on
function listed(m: HTMLElement, slug: string) {
  m.className = 'msg show bad'; const to = root.dataset.claim! + '?firm=' + encodeURIComponent(slug);
  m.innerHTML = `המשרד הזה כבר מופיע באתר, לפי הטלפון או כתובת האתר. קודם מאשרים שהכרטיס שלכם, בלי תשלום: <a class="lnk" href="${esc(to)}">לאישור הבעלות</a>. אחרי האישור נכנסים לאזור המשרדים ומזמינים משם. כבר אישרתם? <a class="lnk" href="${esc(root.dataset.portal!)}">לאזור המשרדים</a>.`;
}
async function toSummary() {
  const m = $('[data-msg3]', root);
  say(m, 'בודקים מחיר וזמינות...', 'info');
  const q = __MONTHLY__ && viaBilling() ? await apiBilling('quote', body()) : await api('quote', body(), true);
  if (q.status !== 200) return q.slug && !/^branch_/.test(q.error) ? listed(m, q.slug) : say(m, errText(q), 'bad');
  if (q.exists) return listed(m, q.exists);
  quote = q; m.className = 'msg';
  const k = kindOf(plan!), c = COPY[plan!.id] || { title: plan!.name };
  summary(q);
  if (__MONTHLY__ && viaBilling()) return summaryStepM(q, c.title);
  $('[data-summary]', root).innerHTML = `<table class="cm-sum"><caption class="sr">סיכום ההזמנה</caption><tr><td>מוצר</td><td>${esc(c.title)}</td></tr>${q.months ? `<tr><td>תקופה</td><td>${q.months} חודשים</td></tr>` : `<tr><td>תקופה</td><td>שנה מיום התשלום</td></tr>`}${discRows(q)}<tr><td>לפני מע״מ</td><td>${ils(q.net)}</td></tr><tr><td>מע״מ</td><td>${ils(q.vat)}</td></tr><tr class="total"><td>סך הכול</td><td>${ils(q.total)}</td></tr></table>`;
  discMsg(q);
  const inst = $('#o-inst') as HTMLSelectElement; const max = Math.max(1, Number(q.max_installments) || 1);
  inst.innerHTML = Array.from({ length: max }, (_, i) => `<option value="${i + 1}">${i === 0 ? 'תשלום אחד' : `${i + 1} תשלומים (${ils(q.total / (i + 1))} לחודש)`}</option>`).join('');
  $('[data-auto]', root).classList.toggle('cm-hidden', !['court', 'tool', 'provider', 'card', 'forum'].includes(k));
  go(4);
}
function summaryStepM(q: any, title: string) {
  const m = !isPack(plan), chosen = byTeam();
  $('[data-summary]', root).innerHTML = `<table class="cm-sum"><caption class="sr">סיכום ההזמנה</caption><tr><td>מוצר</td><td>${esc(title)}</td></tr><tr><td>${m ? 'תקופה' : 'כתיבה'}</td><td>${m ? 'חודש, מתחדש בכל חודש עד שמבטלים' : chosen ? 'צוות האתר כותב' : 'שולחים טקסט מוכן'}</td></tr>${discRows(q)}<tr><td>לפני מע״מ</td><td>${ils(q.net)}</td></tr><tr><td>מע״מ</td><td>${ils(q.vat)}</td></tr><tr class="total"><td>${m ? 'סך הכול היום' : 'סך הכול'}</td><td>${ils(q.total)}</td></tr>${q.later ? `<tr><td>${q.discount?.charges > 1 ? `אחרי ${q.discount.charges} תשלומים` : 'מהתשלום השני'}</td><td>${ils(q.later.total)} בחודש</td></tr>` : ''}</table>`;
  discMsg(q); $('[data-auto]', root).classList.add('cm-hidden'); monthlyFields();
  if (m) { $('[data-rec-text]', root).textContent = q.consent_text; ($('#o-rec') as HTMLInputElement).checked = false; }
  ($('[data-pay]', root) as HTMLButtonElement).textContent = 'למעבר לתשלום מאובטח';
  go(4);
}
// discount code: the server checks it and computes the price; the page only shows the result before paying
const DISC_ERR: Record<string, string> = { discount: 'הקוד לא נמצא או לא פעיל.', discount_expired: 'תוקף הקוד הסתיים.', discount_not_started: 'הקוד עוד לא בתוקף.', discount_plan: 'הקוד לא חל על המוצר הזה.', discount_used_up: 'הקוד כבר נוצל עד הסוף.', discount_too_big: 'אי אפשר להשתמש בקוד הזה במוצר הזה.' };
function discRows(q: any) { return q.discount ? `<tr><td>מחיר לפני הנחה</td><td>${ils(q.discount.list_net)}</td></tr><tr><td>הנחה (קוד ${esc(q.discount.code)})</td><td>${ils(-q.discount.off)}</td></tr>` : ''; }
function discMsg(q: any) {
  const m = $('[data-disc-msg]', root); if (!m) return;
  m.textContent = q.discount ? `הקוד הוחל: הנחה של ${ils(q.discount.off)} לפני מע״מ.` : q.discount_error ? `${DISC_ERR[q.discount_error] || 'הקוד לא תקף.'} המחיר מוצג בלי הנחה.` : '';
}
async function pay() {
  const m = $('[data-msg4]', root); const btn = $('[data-pay]', root) as HTMLButtonElement;
  if (!($('#o-terms') as HTMLInputElement).checked) return say(m, 'צריך לאשר את תנאי השימוש.', 'bad');
  if (($('#o-auto') as HTMLInputElement).checked && !($('#o-auto-ok') as HTMLInputElement).checked) return say(m, 'לחידוש אוטומטי צריך לסמן גם את תיבת האישור. אפשר גם להוריד את הסימון ולחדש בקישור.', 'bad');
  if (val('o-disc') && quote && quote.discount_error) return say(m, 'קוד ההנחה לא תקף. מוחקים אותו או מתקנים, ולוחצים "החלת הקוד".', 'bad');
  if (__MONTHLY__ && viaBilling()) {
    if (quote?.consent_text && !($('#o-rec') as HTMLInputElement).checked) return say(m, errText({ error: 'consent' }), 'bad');
    btn.disabled = true; say(m, 'פותחים דף תשלום...', 'info');
    const x = await apiBilling('checkout', body()); btn.disabled = false;
    if (x.error === 'consent_changed') { await toSummary(); return say(m, errText(x), 'bad'); }
    if (x.status !== 200 || !x.url) return x.slug && !/^branch_/.test(x.error) ? listed(m, x.slug) : say(m, errText(x), 'bad');
    location.href = x.url; return;
  }
  btn.disabled = true; say(m, test ? 'מבצעים רכישת בדיקה...' : 'פותחים דף תשלום...', 'info');
  const r = await api(test ? 'checkout_test' : 'checkout', body(), true);
  btn.disabled = false;
  if (r.status !== 200) return r.slug && !/^branch_/.test(r.error) ? listed(m, r.slug) : say(m, errText(r), 'bad');
  if (r.url) { location.href = r.url; return; }
  done(r.result?.ends_at, true);
}
// who can go into the firm area now (the server decides): a buyer who cannot is told why, and gets no button that leads nowhere
const ACCESS: Record<string, string> = {
  wait: 'הכרטיס של המשרד כבר היה באתר, ולכן לפני שפותחים לכם את הניהול שלו אנחנו מאשרים ביד שהוא שלכם. מה שקניתם פעיל כבר עכשיו. אחרי האישור יגיע מייל עם כניסה לאזור המשרדים.',
  other: 'הכרטיס של המשרד כבר מנוהל ממייל אחר, ולכן הניהול באזור המשרדים נעשה משם. מה שקניתם פעיל. אם גם אתם צריכים גישה, כתבו לנו.',
  none: 'לא הצלחנו לפתוח כניסה לאזור המשרדים עם המייל הזה. מה שקניתם פעיל. שלחנו מייל עם הסבר איך פותחים כניסה.',
  noarea: 'אין צורך בחשבון באתר. לשינוי, חידוש או שאלה אפשר להשיב למייל שקיבלתם.',
};
function done(endsAt: string | null, isTest: boolean, access = '') {
  const why = ACCESS[access] || 'נכנסים לאזור המשרדים עם המייל שכתבתם בהזמנה. בכל כניסה נשלח אליו קוד.';
  $$('[data-step]', root).forEach((s) => s.classList.add('cm-hidden')); $$('[data-steps] li').forEach((li) => (li.dataset.on = 'true'));
  const sb = $('[data-sbar]'); if (sb) sb.hidden = true;
  const d = $('[data-done]', root); d.classList.remove('cm-hidden');
  d.innerHTML = `<h2 class="h3" style="font:var(--serif-w) var(--fs-24)/1.3 var(--serif)">ההזמנה הופעלה</h2><p>${isTest ? 'זו הייתה רכישת בדיקה, בלי חיוב. ' : 'התשלום התקבל. '}הכול הופעל אוטומטית${endsAt && !noEnd(endsAt) ? ` עד ${esc(heDate(endsAt))}` : ''}. שלחנו מייל עם הפרטים${isTest ? ' (במצב בדיקה המייל נשמר בתיבת היוצא של מנהל האתר)' : ' והקבלה'}.</p><p>${why}</p>${ACCESS[access] ? '' : `<p><a class="btn btn-p btn-lg" href="${esc(root.dataset.portal!)}">לאזור המשרדים</a></p>`}`;
}
// ---------- the direct link of one month (#pay=..., from the monthly mail, no sign-in): what is paid, for whom, and one button.
// The key is signed by the server and works for that month only. It is kept for this tab, for "try again" after a refused card.
const keep = (k?: string) => { try { if (k === undefined) return sessionStorage.getItem('lm-pay') || ''; if (k) sessionStorage.setItem('lm-pay', k); else sessionStorage.removeItem('lm-pay'); } catch { /* no storage: the mail link still works */ } return ''; };
async function startPay(key: string, failed = false) {
  history.replaceState(null, '', location.pathname); // the link stays out of the address bar and history
  $$('[data-step]', root).forEach((s) => s.classList.add('cm-hidden')); document.querySelectorAll<HTMLElement>('[data-steps],[data-step-label],[data-sumd],[data-sbar],[data-wa],aside.show-lg').forEach((e) => e.classList.add('cm-hidden'));
  const top = $('[data-top]', root), d = $('[data-done]', root); say(top, 'טוענים את פרטי התשלום...', 'info');
  const r = await apiBilling('pay_link', { key }); if (r.status !== 200) { keep(''); return say(top, errText(r), r.error === 'pay_done' ? 'ok' : 'bad'); }
  keep(key); if (failed) say(top, 'התשלום לא הושלם. אפשר לנסות שוב.', 'bad'); else top.className = 'msg';
  d.classList.remove('cm-hidden');
  d.innerHTML = `<h2 class="h3" style="font:var(--serif-w) var(--fs-24)/1.3 var(--serif)">${r.cycle === 'year' ? 'תשלום לשנה' : 'תשלום חודשי'}</h2><table class="cm-sum"><caption class="sr">פרטי התשלום</caption><tr><td>משרד</td><td>${esc(r.firm)}</td></tr><tr><td>מוצר</td><td>${esc(r.product)}</td></tr>${r.items.map((x: string) => `<tr><td>מיקום</td><td>${esc(x)}</td></tr>`).join('')}<tr><td>${r.cycle === 'year' ? 'שנה מ' : 'חודש מ'}</td><td>${esc(heDate(r.from))}</td></tr><tr><td>לפני מע״מ</td><td>${ils(r.net)}</td></tr><tr><td>מע״מ</td><td>${ils(r.vat)}</td></tr><tr class="total"><td>סך הכול</td><td>${ils(r.total)}</td></tr></table>
    <p><button type="button" class="btn btn-p btn-lg" data-paynow>למעבר לתשלום מאובטח</button></p><div class="msg" data-pmsg role="status"></div><p class="cap">הקישור מתאים לתשלום הזה בלבד. חשבונית מס קבלה נשלחת במייל. את המנוי מבטלים <a class="lnk" href="${esc(root.dataset.portal!)}">באזור המשרדים</a>, בלחיצה אחת ובלי דמי ביטול.</p>`;
  $('[data-paynow]', d).addEventListener('click', async (e) => {
    const b = e.currentTarget as HTMLButtonElement, m = $('[data-pmsg]', d); b.disabled = true; say(m, 'פותחים דף תשלום...', 'info');
    const x = await apiBilling('pay_link', { key, open: true }); b.disabled = false; if (x.status !== 200 || !x.url) return say(m, errText(x), 'bad'); location.href = x.url;
  });
}
async function poll(order: string) {
  $$('[data-step]', root).forEach((s) => s.classList.add('cm-hidden'));
  const top = $('[data-top]', root); say(top, 'מחכים לאישור התשלום...', 'info');
  for (let i = 0; i < 30; i++) {
    const o = await api('order_status', { order });
    if (o.status === 200 && o.state === 'paid') { top.className = 'msg'; if (__MONTHLY__ && keep()) { keep(''); return say(top, `התשלום התקבל. המנוי בתוקף עד ${heDate(o.ends_at)}. חשבונית מס קבלה נשלחת במייל.`, 'ok'); } return done(o.ends_at, !!o.test, o.access || (/^(service-provider|sponsored-article)$/.test(o.plan) ? 'noarea' : '')); }
    if (o.status === 200 && o.state === 'review') return say(top, 'התשלום התקבל ועובר בדיקה קצרה אצלנו. נעדכן אתכם במייל.', 'info');
    await new Promise((res) => setTimeout(res, 3000));
  }
  say(top, 'התשלום עוד לא אושר. אם חויבתם, הכול יופעל אוטומטית תוך כמה דקות ותקבלו מייל.', 'info');
}
async function startOffer(raw: string) {
  history.replaceState(null, '', location.pathname + location.search); // the link stays out of the address bar and history
  const r = await api('offer_info', { offer: raw });
  if (r.status !== 200) return say($('[data-top]', root), errText(r), 'bad');
  const p = plans.find((x) => x.id === r.plan); if (!p) return say($('[data-top]', root), 'החבילה מהקישור לא זמינה כרגע. אפשר לבחור חבילה אחרת.', 'bad');
  await select(p); offer = raw; offerPlan = r.plan; offerFirm = r.firm;
  // the firm's own area and city, as a starting point that can be changed
  const rows = $('[data-rows]', root);
  (r.slots || []).forEach((s: any, i: number) => {
    if (i > 0) ($('[data-add]', root) as HTMLButtonElement | null)?.click();
    const row = $$('.cm-row', rows)[i]; if (!row) return;
    const a = row.querySelector('[data-area]') as HTMLSelectElement | null, c = row.querySelector('[data-city]') as HTMLSelectElement | null;
    if (a) a.value = s.area || ''; if (c && s.city) c.value = s.city;
  });
  say($('[data-top]', root), `הזמנה עבור ${r.firm}: חבילה ${r.plan_name}, ${r.price}. אפשר לשנות את התחום והעיר לפני התשלום.`, 'info');
  requote(); go(2);
}
async function startRenew(raw: string) {
  const r = await api('renew_info', { renew: raw });
  if (r.status !== 200) return say($('[data-top]', root), errText(r), 'bad');
  renew = raw; plan = plans.find((x) => x.id === r.plan) || ({ id: r.plan, name: r.name, kind: '', unit: 'year', unit_price: null, limits: {}, period_months: 12, sort: 0 } as Plan);
  say($('[data-top]', root), `חידוש: ${r.name}, ${r.item}${r.firm ? `, ${r.firm}` : ''}. התקופה הנוכחית ${r.status === 'expired' ? 'הסתיימה' : 'מסתיימת'} ב ${heDate(r.ends_at)}.`, 'info');
  if (r.contact) { ($('#c-name') as HTMLInputElement).value = r.contact.name || ''; ($('#c-mail') as HTMLInputElement).value = r.contact.email || ''; ($('#c-phone') as HTMLInputElement).value = r.contact.phone || ''; }
  $('[data-step="1"]', root).classList.add('cm-hidden');
  $('[data-firm-choice]', root).innerHTML = ''; $('[data-firm-new]', root).classList.add('cm-hidden'); $('[data-ad]', root).classList.add('cm-hidden');
  go(3);
}

root.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t.closest('[data-next="2"]')) { if (!plan) return say($('[data-msg1]', root), 'נא לבחור מוצר.', 'bad'); go(2); return; }
  if (t.matches('[data-back]')) { const cur = Number(t.closest('[data-step]')!.getAttribute('data-step')); go(renew && cur <= 3 ? 3 : Math.max(1, cur - 1)); }
  if (t.matches('[data-next="3"]')) { const err = step2(); if (err) return say($('[data-msg2]', root), err, 'bad'); prepareStep3(); go(3); }
  if (t.matches('[data-next="4"]')) toSummary();
  if (t.matches('[data-pay]')) pay();
  if (t.matches('[data-disc]')) toSummary();
});
$('[data-sbar-next]')?.addEventListener('click', () => {
  const b = $(cur === 1 ? '[data-next="2"]' : cur === 2 ? '[data-next="3"]' : cur === 3 ? '[data-next="4"]' : '[data-pay]', root) as HTMLButtonElement;
  b?.click();
});
load();
