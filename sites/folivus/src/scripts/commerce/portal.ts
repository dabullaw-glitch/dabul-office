// Firm area logic. Every change goes through fol-api with the signed-in session; the server checks ownership and rules.
import { api, rpc, session, setSession, esc, ils, heDate, $, $$, say, errText, mdLite, LANGS, DAYS } from './api';
import { autoLink } from './api';
import { billingPane } from './billing-ui';
import { contactPane } from './area-contact';
import { homeView, plansView, head, band, lockedBand, PRESETS, presetOf, hoursOf, type Ui } from './area-ui';
declare const __MONTHLY__: boolean; // build switch: src/data/plans.json monthly.enabled

const root = $('#portal');
// areas and cities that exist on the site (for the firm's basic details and its lawyers)
let TG: any = { areas: [], cities: [] };
const tgReady = fetch(root.dataset.targets!).then((r) => r.json()).then((j) => { TG = j; }).catch(() => {});
let ROLES: string[] = [];
const top = $('[data-top]', root);
const KIND: Record<string, string> = { listing: 'מיקום בראש רשימה', court: 'עמוד בית משפט', tool: 'חסות על כלי', article: 'מאמר ממומן', provider: 'מודעת נותן שירות', forum: 'ניהול פורום', rank: 'ערכת נבחרי השנה' };
const STATUS: Record<string, string> = { active: 'פעיל', expired: 'הסתיים', cancelled: 'בוטל', paid: 'שולם', pending: 'ממתין לתשלום', review: 'בבדיקה', failed: 'נכשל', published: 'פורסם', held: 'ממתין לבדיקה', brief: 'בכתיבה', awaiting_firm: 'מחכה לאישור שלכם', changes: 'בתיקון', approved: 'אושר' };

async function approveFlow(raw: string) {
  const box = $('[data-approve]', root); box.classList.remove('cm-hidden');
  const r = await api('sponsored_view', { approve: raw });
  if (r.status !== 200) { box.innerHTML = `<p>${esc(errText(r))}</p>`; return; }
  box.innerHTML = `<p class="cm-sponsor-box">טיוטת תוכן ממומן של ${esc(r.firm)}. אחרי האישור היא תתפרסם עם התווית "תוכן ממומן".</p><h2>${esc(r.title)}</h2><div class="prose">${mdLite(r.body_md || '')}</div>
    <div class="field mt2"><label for="ap-note">הערות לתיקון (אם צריך)</label><textarea id="ap-note" maxlength="1500"></textarea></div>
    <div class="flex"><button type="button" class="btn btn-pine btn-sm" data-ap="approve">מאשר/ת לפרסום</button><button type="button" class="btn btn-line btn-sm" data-ap="changes">מבקש/ת שינויים</button></div><div class="msg" data-apmsg></div>`;
  $$('[data-ap]', box).forEach((b) => b.addEventListener('click', async () => {
    const d = await api('sponsored_decide', { approve: raw, decision: b.dataset.ap, note: ($('#ap-note') as HTMLTextAreaElement).value });
    if (d.status !== 200) return say($('[data-apmsg]', box), errText(d), 'bad');
    box.innerHTML = d.state === 'published' ? `<p>תודה. התוכן פורסם. <a href="${esc(d.url)}">לצפייה</a></p>` : '<p>תודה. הבקשה לשינויים נשלחה לצוות התוכן.</p>';
    history.replaceState(null, '', location.pathname);
  }));
}

// inside the area the page goes edge to edge, and the general page title gives its place to the name of the firm
function inArea(on: boolean) { root.classList.toggle('fa-on', on); document.querySelector('.phead')?.classList.toggle('cm-hidden', on); }
const codeBox = () => { $('[data-codebox]', root).classList.remove('cm-hidden'); $('[data-havecode]', root).classList.add('cm-hidden'); };
$('[data-havecode]', root).addEventListener('click', () => { codeBox(); $('#l-code').focus(); });
function showLogin() {
  $('[data-login]', root).classList.remove('cm-hidden'); $('[data-app]', root).classList.add('cm-hidden'); inArea(false);
  ($('[data-claim-link]', root) as HTMLAnchorElement).href = root.dataset.claim!; ($('[data-order-link]', root) as HTMLAnchorElement).href = root.dataset.order!;
}
$('[data-send]', root).addEventListener('click', async () => {
  const r = await api('login', { email: ($('#l-mail') as HTMLInputElement).value });
  say($('[data-lmsg]', root), r.status === 200 ? 'אם המייל רשום אצלנו, נשלח אליו קישור כניסה וקוד. כדאי לבדוק גם בתיקיית הספאם. ביקשתם לנהל כרטיס והבקשה עוד בבדיקה? נשלח מייל שמסביר את זה.' : errText(r), r.status === 200 ? 'ok' : 'bad');
  if (r.status === 200) { codeBox(); $('#l-code').focus(); }
});
$('[data-code]', root).addEventListener('click', async () => {
  const r = await api('login_verify', { email: ($('#l-mail') as HTMLInputElement).value, code: ($('#l-code') as HTMLInputElement).value });
  if (r.status !== 200) return say($('[data-lmsg]', root), errText(r), 'bad');
  setSession(r.session); start();
});
$('[data-logout]', root).addEventListener('click', () => { setSession(null); location.reload(); });

async function start() {
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get('approve')) return approveFlow(h.get('approve')!);
  if (h.get('login')) {
    const r = await api('login_verify', { token_hash: h.get('login') });
    history.replaceState(null, '', location.pathname);
    if (r.status === 200) setSession(r.session); else say(top, errText(r), 'bad');
  }
  if (!session()) return showLogin();
  const me = await api('me', {}, true);
  if (me.status !== 200) { setSession(null); return showLogin(); }
  $('[data-login]', root).classList.add('cm-hidden'); $('[data-app]', root).classList.remove('cm-hidden'); inArea(true);
  $('[data-who]', root).textContent = `${me.email}${me.test_mode ? ' (מצב בדיקה)' : ''}`;
  if (me.admin) { const a = $('[data-admin-link]', root) as HTMLAnchorElement; a.href = root.dataset.admin!; a.classList.remove('cm-hidden'); }
  ROLES = me.lawyer_roles || []; await tgReady;
  const box = $('[data-firms]', root);
  if (!me.firms.length) { box.innerHTML = `<div class="cm-panel fa-none"><p>עוד אין משרד שמקושר למייל הזה. <a href="${esc(root.dataset.claim!)}">לאישור בעלות על פרופיל</a> או <a href="${esc(root.dataset.order!)}">להצטרפות</a>.</p></div>`; return; }
  box.innerHTML = ''; me.firms.forEach((x: any) => box.appendChild(firmPanel(x)));
  // more than one card (an office and its branches): one is shown, a list above chooses
  const pick = $('[data-pickfirm]', root); const all = [...box.children] as HTMLElement[];
  pick.innerHTML = me.firms.length > 1 ? `<label for="fa-firm">הכרטיס</label><select id="fa-firm">${me.firms.map((x: any, i: number) => `<option value="${i}">${esc(x.firm.name)}${TG.cities.find((c: any) => c.slug === x.firm.city_slug) ? ', ' + esc(TG.cities.find((c: any) => c.slug === x.firm.city_slug).name) : ''}</option>`).join('')}</select>` : '';
  const only = (i: number) => all.forEach((e, k) => (e.hidden = k !== i)); only(0);
  pick.querySelector('select')?.addEventListener('change', (e) => only(Number((e.target as HTMLSelectElement).value)));
  if (__MONTHLY__) billingPane(box, me.firms, TG);
}

function firmPanel(x: any): HTMLElement {
  const f = x.firm; const el = document.createElement('section'); el.className = 'fa'; el.dataset.firm = f.id;
  const tabs: [string, string][] = [['over', 'ראשי'], ['profile', 'הכרטיס שלי'], ['reviews', 'חוות דעת'], ['plans', 'חבילות'], ['contact', 'עזרה']];
  el.innerHTML = `<div class="fa-nav" role="tablist" aria-label="חלקי האזור">${tabs.map(([k, t], i) => `<button type="button" role="tab" id="fa-t-${k}-${esc(f.id)}" aria-controls="fa-p-${k}-${esc(f.id)}" data-tab="${k}" aria-selected="${i === 0}">${t}</button>`).join('')}</div><div class="fa-msg"><div class="msg" data-fmsg role="status"></div></div>${tabs.map(([k], i) => `<div role="tabpanel" id="fa-p-${k}-${esc(f.id)}" aria-labelledby="fa-t-${k}-${esc(f.id)}" data-view data-pane="${k}" class="${i ? 'cm-hidden' : ''}"></div>`).join('')}`;
  const msg = $('[data-fmsg]', el);
  const firmUrl = root.dataset.firmBase!.replace('__slug__', encodeURIComponent(f.slug));
  let openPlans: (p?: string) => void = () => {};
  // go to a screen, to a part of the card screen, or to a package
  const go = (tab: string, sec = '') => {
    $$('[data-tab]', el).forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === tab))); $$('[data-view]', el).forEach((p) => p.classList.toggle('cm-hidden', p.dataset.pane !== tab)); msg.className = 'msg';
    if (tab === 'plans') openPlans(sec.startsWith('plan:') ? sec.slice(5) : '');
    const to = sec && !sec.startsWith('plan:') ? el.querySelector<HTMLElement>(`[data-part="${sec}"]`) : null;
    (to || root).scrollIntoView({ block: 'start' });
  };
  const ui: Ui = { order: root.dataset.order!, review: root.dataset.review || '/', firmUrl, go, TG, article: Number(root.dataset.article) || 0 };
  $$('[data-tab]', el).forEach((b) => b.addEventListener('click', () => go(b.dataset.tab!)));
  const home = () => { const keep = $('[data-bill]', el); homeView($('[data-pane="over"]', el), x, ui); if (keep) $('[data-bill]', el)?.replaceWith(keep); };
  home();
  $('[data-pane="contact"]', el).innerHTML = head('עזרה', 'שאלה, תקלה או בקשה. עונים למייל שאיתו נכנסתם.') + band('sky', '<div data-cbox></div>');
    contactPane($('[data-cbox]', el), f, root.dataset.mail!);
  // "נבחרי השנה": where the firm stands (10.12.2026). Every firm is scanned without registering; this shows the
  // public counts the yearly scan uses (fol_rank_status), so the firm sees what is missing.
  const rk = document.createElement('div');
  rpc('fol_rank_status', { p_firm: f.id }).then((s: any) => {
    if (!s || !s.year) return;
    const an = (a: string) => TG.areas.find((t: any) => t.slug === a)?.name || a;
    const P: [string, string][] = [['claimed', 'אישור בעלות על הפרופיל'], ['site', 'אתר שעונה'], ['address', 'כתובת'], ['hours', 'שעות פעילות'], ['phone', 'טלפון']];
    const miss = P.filter(([k]) => s.profile?.[k] === false).map(([, t]) => t); // null = not checked yet, not missing
    rk.innerHTML = `<div class="fa-in"><h2>נבחרי השנה ${esc(s.year)}: איפה אתם עומדים</h2>
      <p class="small">כל משרד במאגר נבדק, בלי צורך להירשם. התנאי היחיד הוא ${esc(s.minReviews)} חוות דעת מאומתות בתחום. תיק מועמדות הוא רשות, ואפשר לצרף אותו מ־${esc(heDate(s.opens))} עד ${esc(heDate(s.closes))}. הרשימות יתפרסמו ב־${esc(heDate(s.publishOn))}.</p>
      <div class="cm-table"><table><thead><tr><th>תחום</th><th>חוות דעת מאומתות</th><th>תשובות בפורום (שנה)</th><th>מאמרים (שנה)</th></tr></thead><tbody>${(s.areas || []).map((a: any) => `<tr><td>${esc(an(a.area))}</td><td>${esc(a.reviews)} מתוך ${esc(s.minReviews)}${a.reviews >= s.minReviews ? ' (עומד בתנאי)' : ''}</td><td>${esc(a.answers)}</td><td>${esc(a.articles)}</td></tr>`).join('')}</tbody></table></div>
      <p class="small mt2">${miss.length ? `חסר בפרופיל: ${esc(miss.join(', '))}.` : 'הפרופיל מלא.'} חוות דעת מאומתות אפשר לבקש מלקוחות כאן למעלה.</p></div>`;
  }).catch(() => {});
  // profile
  const d = (x.draft && x.draft.data) || f.extended || {};
  // the firm's basic details: the saved draft if there is one, else what the site shows now
  const B = d.base || { address: f.address, branches: f.branches || [], city_slug: f.city_slug, phone: f.phone, website: f.website, areas: f.areas || [] };
  const pane = $('[data-pane="profile"]', el);
  // a basic card: the office details and the hours are open, the paid fields are closed with one line and a link (the server
  // drops them too). What was filled in while the card was open is kept, and is back in the form after the upgrade.
  const open = !!f.extended_enabled;
  {
    const H0 = d.hours && Object.keys(d.hours).length ? d.hours : null, P0 = presetOf(H0), full = !!(B.phone && B.address && B.city_slug);
    const tagOf = (ok: boolean) => `<span class="fa-tag ${ok ? '' : 'miss'}">${ok ? 'מלא' : 'חסר'}</span>`;
    const areaNames = (l: string[]) => l.map((a) => TG.areas.find((t: any) => t.slug === a)?.name || a).join(', ');
    pane.innerHTML = `${head('הכרטיס שלי', 'כל שינוי כאן ללא עלות. בסוף לוחצים על שמירה ופרסום.')}<div data-form>${x.draft && x.draft.status === 'rejected' ? `<div class="fa-band white"><div class="fa-in"><div class="msg show bad">הגרסה האחרונה לא פורסמה: ${(x.draft.issues || []).map(esc).join(' ')}</div></div></div>` : ''}
      <section class="fa-band amber" data-part="hours"><div class="fa-in"><div class="fa-h"><h2>שעות פעילות</h2><span data-htag>${tagOf(!!H0)}</span></div>
        <div class="fa-radios" role="group" aria-label="בחירת שעות">${[...PRESETS, ['c', 'שעות אחרות', '', '']].map(([k, t, a, b]) => `<button type="button" data-hp="${k}" data-a="${a}" data-z="${b}" aria-pressed="${P0 === k}"><i aria-hidden="true"></i>${t}</button>`).join('')}</div>
        <div data-hours class="fa-white" ${P0 === 'c' ? '' : 'hidden'}><div class="cm-hours">${DAYS.map(([k, n]) => { const [o, c] = String((d.hours || {})[k] || '').split('-'); const open = !!(o && c); return `<div class="cm-hrow" data-hrow="${k}"><span class="cm-hday">${n}</span><label class="check"><input type="checkbox" data-hopen ${open ? 'checked' : ''} /><span>פתוח</span></label><span class="cm-htimes" ${open ? '' : 'hidden'}><input type="time" step="900" data-hfrom value="${esc(open ? o : '09:00')}" aria-label="${n}: משעה" /><span aria-hidden="true">עד</span><input type="time" step="900" data-hto value="${esc(open ? c : '18:00')}" aria-label="${n}: עד שעה" /></span><span class="cm-hclosed xs muted" ${open ? 'hidden' : ''}>סגור</span></div>`; }).join('')}</div><button type="button" class="btn btn-line btn-sm mt1" data-hcopy>העתקת השעות של יום ראשון לימים שני עד חמישי</button></div></div></section>
      <section class="fa-band white" data-part="contactd"><div class="fa-in"><div class="fa-h"><h2>פרטים ליצירת קשר</h2>${tagOf(full)}</div>
        <div class="row2"><div class="field"><label>טלפון המשרד</label><input data-b="phone" dir="ltr" inputmode="tel" value="${esc(B.phone || '')}" /></div>
        <div class="field"><label>אתר המשרד (מתחיל ב https://)</label><input data-b="website" dir="ltr" value="${esc(B.website || '')}" /></div></div>
        <div class="row2"><div class="field"><label>כתובת המשרד</label><input data-b="address" maxlength="160" value="${esc(B.address || '')}" /></div>
        <div class="field"><label>עיר</label><select data-b="city_slug"><option value="">בחרו עיר</option>${TG.cities.map((c: any) => `<option value="${esc(c.slug)}" ${c.slug === B.city_slug ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div></div><p class="fa-xs">שם המשרד ומספר הרישיון משתנים רק דרכנו, במסך העזרה.</p></div></section>
      <section class="fa-band sky" data-part="about"><div class="fa-in"><h2>על המשרד</h2>
        <details class="fa-fold"><summary><span><strong>תחומי עיסוק</strong> <small data-areas-n></small><em data-areas-t>${esc(areaNames(B.areas || []) || 'עוד לא נבחרו')}</em></span><b>שינוי</b></summary><div class="cm-checks">${TG.areas.map((a: any) => `<label class="check"><input type="checkbox" data-area value="${esc(a.slug)}" ${(B.areas || []).includes(a.slug) ? 'checked' : ''} /><span>${esc(a.name)}</span></label>`).join('')}</div></details>
        <details class="fa-fold"><summary><span><strong>עורכי הדין במשרד</strong><em>${(x.lawyers || []).length ? (x.lawyers || []).map((l: any) => esc(l.full_name)).join(', ') : 'שם, תפקיד ותחומים'}</em></span><b>${(x.lawyers || []).length ? 'שינוי' : 'הוספה'}</b></summary><div data-pane="lawyers"></div></details>
        <details class="fa-fold"><summary><span><strong>כתובות נוספות</strong><em>${(B.branches || []).length ? (B.branches || []).map((b: any) => esc(b.address)).join(' · ') : 'עד 2, ללא עלות'}</em></span><b>${(B.branches || []).length ? 'שינוי' : 'הוספה'}</b></summary><div class="fa-br">
          ${[0, 1].map((i) => { const b = (B.branches || f.branches || [])[i] || {}; return `<div class="row2" data-br><div class="field"><label>כתובת נוספת ${i + 1}</label><input data-br-a maxlength="160" value="${esc(b.address || '')}" /></div><div class="field"><label>עיר</label><select data-br-c><option value="">בחרו עיר</option>${TG.cities.map((c: any) => `<option value="${esc(c.slug)}" ${c.slug === b.city_slug ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div></div>`; }).join('')}
          <p class="xs muted">הכתובות מוצגות בכרטיס. המשרד מופיע ברשימות של העיר הראשית. ${f.branch_of ? '' : `כדי להופיע גם ברשימות של עיר אחרת, <a href="${esc(root.dataset.order!)}?plan=card-upgrade&branch=1">פותחים כרטיס נוסף לסניף</a>, בתשלום.`}</p></div></details></div></section>
      <section class="fa-band cream" data-part="paid" ${open ? '' : 'hidden'}><div class="fa-in"><h2>לוגו, תמונות ותיאור</h2><div class="fa-white"><div class="field"><label>שורה קצרה על המשרד (עד 90 תווים)</label><input data-p="tagline" maxlength="90" value="${esc(d.tagline || '')}" /></div>
      <div class="field"><label>תיאור המשרד (40 עד 1500 תווים, בלי קישורים)</label><textarea data-p="description" maxlength="1500" rows="6">${esc(d.description || '')}</textarea></div>
      <fieldset class="field cm-fs"><legend>לוגו ותמונות</legend>
        <div class="cm-logo"><span class="cm-logo-pv" data-logo-pv>${d.logo ? `<img src="${esc(d.logo)}" alt="הלוגו של המשרד" />` : '<span class="xs muted">אין לוגו</span>'}</span>
          <div class="stack gp6"><strong>לוגו המשרד</strong><span class="xs muted">מופיע בראש עמוד המשרד ובכרטיס שלו ברשימות. PNG, JPG או WEBP, עד 500KB.</span>
          <div class="flex"><label class="btn btn-line btn-sm cm-upbtn">העלאת לוגו<input type="file" accept="image/png,image/jpeg,image/webp" data-up="logo" /></label><button type="button" class="btn btn-line btn-sm" data-logo-rm ${d.logo ? '' : 'hidden'}>הסרת הלוגו</button></div></div>
          <input type="hidden" data-p="logo" value="${esc(d.logo || '')}" /></div>
        <div class="cm-logo"><div class="stack gp6"><strong>תמונות</strong><span class="xs muted">עד 6 תמונות, עד 1.5MB כל אחת. בעמוד הן מוצגות באותו גודל עם גלילה ביניהן. כדי למחוק תמונה לוחצים על הכפתור מחיקה שמתחתיה.</span>
          <div class="flex"><label class="btn btn-line btn-sm cm-upbtn">הוספת תמונות<input type="file" accept="image/png,image/jpeg,image/webp" data-up="photo" multiple /></label></div></div></div>
        <div class="cm-photos" data-photos>${(d.photos || []).map((p: string, i: number) => `<figure class="cm-ph"><img src="${esc(p)}" alt="תמונה ${i + 1}" /><button type="button" class="cm-ph-del" data-ph="${esc(p)}" aria-label="מחיקת תמונה ${i + 1}">מחיקה</button></figure>`).join('')}</div>
      </fieldset>
      <div class="row2"><div class="field"><label>קישור לסרטון (יוטיוב או וימאו)</label><input data-p="video" dir="ltr" value="${esc(d.video || '')}" /></div>
      <div class="field"><label>וואטסאפ (מספר נייד)</label><input data-p="whatsapp" dir="ltr" value="${esc(d.whatsapp || '')}" /></div></div>
      <div class="field"><label>שנת הקמה</label><input data-p="founded" inputmode="numeric" maxlength="4" value="${esc(d.founded || '')}" /></div>
      <fieldset class="field" style="border:0;padding:0"><legend>שפות שירות</legend><div class="flex" style="flex-wrap:wrap">${LANGS.map((l) => `<label class="check"><input type="checkbox" data-lang value="${l}" ${(d.languages || []).includes(l) ? 'checked' : ''} /><span>${l}</span></label>`).join('')}</div></fieldset></div></div></section>
      <div class="cm-preview cm-hidden" data-preview></div>
      <div class="fa-save"><div class="fa-in"><p data-dirty>עוד לא שיניתם כלום</p><div><button type="button" class="fa-btn light" data-save>שמירת טיוטה</button><button type="button" class="fa-btn light" data-prev ${open ? '' : 'hidden'}>תצוגה מקדימה</button><button type="button" class="fa-btn" data-submit>שמירה ופרסום</button></div></div></div></div>
      ${open ? '' : lockedBand(!!(d.description || d.logo))}`;
    const dirty = (t = 'יש שינויים שעוד לא פורסמו') => { $('[data-dirty]', pane).textContent = t; };
    $('[data-form]', pane).addEventListener('input', (e) => { if (!(e.target as HTMLElement).closest('[data-pane="lawyers"]')) dirty(); });
    $('[data-locked] [data-to]', pane)?.addEventListener('click', () => go('plans', 'plan:card-upgrade'));
    $$('[data-hp]', pane).forEach((b) => b.addEventListener('click', () => {
      $$('[data-hp]', pane).forEach((y) => y.setAttribute('aria-pressed', String(y === b))); const own = b.dataset.hp === 'c'; $('[data-hours]', pane).hidden = !own; dirty(); if (own) return;
      $$('[data-hrow]', pane).forEach((r) => { const on = !['fri', 'sat'].includes(r.dataset.hrow!); ($('[data-hopen]', r) as HTMLInputElement).checked = on; if (on) { ($('[data-hfrom]', r) as HTMLInputElement).value = b.dataset.a!; ($('[data-hto]', r) as HTMLInputElement).value = b.dataset.z!; } hrow(r); });
    }));
    let photos: string[] = [...(d.photos || [])];
    const bv = (k: string) => ($(`[data-b="${k}"]`, pane) as HTMLInputElement).value.trim();
    const hours = () => Object.fromEntries($$('[data-hrow]', pane).filter((r) => ($('[data-hopen]', r) as HTMLInputElement).checked).map((r) => [r.dataset.hrow, `${($('[data-hfrom]', r) as HTMLInputElement).value}-${($('[data-hto]', r) as HTMLInputElement).value}`]).filter(([, v]) => /^\d\d:\d\d-\d\d:\d\d$/.test(String(v))));
    const all = () => ({
      base: { address: bv('address'), branches: $$('[data-br]', pane).map((r) => ({ address: ($('[data-br-a]', r) as HTMLInputElement).value.trim(), city_slug: ($('[data-br-c]', r) as HTMLSelectElement).value })).filter((x) => x.address || x.city_slug), city_slug: bv('city_slug'), phone: bv('phone'), website: bv('website'), areas: $$('[data-area]', pane).filter((c) => (c as HTMLInputElement).checked).map((c) => (c as HTMLInputElement).value) },
      tagline: ($('[data-p="tagline"]', pane) as HTMLInputElement).value, description: ($('[data-p="description"]', pane) as HTMLTextAreaElement).value,
      logo: ($('[data-p="logo"]', pane) as HTMLInputElement).value, photos, video: ($('[data-p="video"]', pane) as HTMLInputElement).value,
      whatsapp: ($('[data-p="whatsapp"]', pane) as HTMLInputElement).value, founded: ($('[data-p="founded"]', pane) as HTMLInputElement).value,
      languages: $$('[data-lang]', pane).filter((c) => (c as HTMLInputElement).checked).map((c) => (c as HTMLInputElement).value),
      hours: hours(),
    });
    const collect = () => { const p: any = all(); return open ? p : { base: p.base, hours: p.hours }; };
    // 14.12.2026: areas as checkboxes (up to 10) and hours as open/closed rows with from and to
    const areasN = () => { const n = $$('[data-area]', pane).filter((c) => (c as HTMLInputElement).checked).length; $('[data-areas-n]', pane).textContent = `(${n} מתוך 10)`; $('[data-areas-t]', pane).textContent = areaNames($$('[data-area]', pane).filter((c) => (c as HTMLInputElement).checked).map((c) => (c as HTMLInputElement).value)) || 'עוד לא נבחרו'; return n; };
    areasN();
    $$('[data-area]', pane).forEach((c) => c.addEventListener('change', () => { if (areasN() > 10) { (c as HTMLInputElement).checked = false; areasN(); say(msg, 'אפשר לבחור עד 10 תחומים.', 'bad'); } }));
    const hrow = (r: HTMLElement) => { const on = ($('[data-hopen]', r) as HTMLInputElement).checked; ($('.cm-htimes', r) as HTMLElement).hidden = !on; ($('.cm-hclosed', r) as HTMLElement).hidden = on; };
    $$('[data-hrow]', pane).forEach((r) => $('[data-hopen]', r).addEventListener('change', () => hrow(r)));
    $('[data-hcopy]', pane).addEventListener('click', () => {
      const src = $('[data-hrow="sun"]', pane); const on = ($('[data-hopen]', src) as HTMLInputElement).checked;
      const from = ($('[data-hfrom]', src) as HTMLInputElement).value, to = ($('[data-hto]', src) as HTMLInputElement).value;
      ['mon', 'tue', 'wed', 'thu'].forEach((k) => { const r = $(`[data-hrow="${k}"]`, pane); ($('[data-hopen]', r) as HTMLInputElement).checked = on; ($('[data-hfrom]', r) as HTMLInputElement).value = from; ($('[data-hto]', r) as HTMLInputElement).value = to; hrow(r); });
    });
    const drawPhotos = () => { $('[data-photos]', pane).innerHTML = photos.map((p, i) => `<figure class="cm-ph"><img src="${esc(p)}" alt="תמונה ${i + 1}" /><button type="button" class="cm-ph-del" data-ph="${esc(p)}" aria-label="מחיקת תמונה ${i + 1}">מחיקה</button></figure>`).join(''); };
    $('[data-photos]', pane).addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-ph]'); const p = b?.dataset.ph; if (p) { photos = photos.filter((x) => x !== p); drawPhotos(); say(msg, 'התמונה נמחקה מהרשימה. כדי שזה יופיע בעמוד צריך לשמור או לפרסם.', 'ok'); } });
    // 14.12.2026 (owner): the logo with a preview and a remove button
    const setLogo = (url: string) => {
      ($('[data-p="logo"]', pane) as HTMLInputElement).value = url;
      const pv = $('[data-logo-pv]', pane); pv.replaceChildren();
      if (url) { const im = document.createElement('img'); im.src = url; im.alt = 'הלוגו של המשרד'; pv.append(im); } else { const sp = document.createElement('span'); sp.className = 'xs muted'; sp.textContent = 'אין לוגו'; pv.append(sp); }
      ($('[data-logo-rm]', pane) as HTMLElement).hidden = !url;
    };
    $('[data-logo-rm]', pane).addEventListener('click', () => { setLogo(''); say(msg, 'הלוגו הוסר. לא לשכוח לשמור או לפרסם.', 'ok'); });
    $$('[data-up]', pane).forEach((inp) => inp.addEventListener('change', async () => {
      for (const file of [...((inp as HTMLInputElement).files || [])]) {
        if (inp.dataset.up === 'photo' && photos.length >= 6) { say(msg, 'אפשר עד 6 תמונות.', 'bad'); break; }
        const data = await new Promise<string>((res) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result)); fr.readAsDataURL(file); });
        say(msg, 'מעלים...', 'info');
        const r = await api('upload', { firm: f.id, kind: inp.dataset.up, data }, true);
        if (r.status !== 200) { say(msg, errText(r), 'bad'); continue; }
        if (inp.dataset.up === 'logo') setLogo(r.url); else { photos.push(r.url); drawPhotos(); }
        say(msg, 'הקובץ הועלה. לא לשכוח לשמור או לפרסם.', 'ok');
      }
      (inp as HTMLInputElement).value = '';
    }));
    $('[data-prev]', pane).addEventListener('click', () => {
      const p = collect(); const box = $('[data-preview]', pane); box.classList.remove('cm-hidden');
      box.innerHTML = `${p.logo ? `<img class="logo" src="${esc(p.logo)}" alt="" />` : ''}<h3>${esc(f.name)}</h3>${p.tagline ? `<p><strong>${esc(p.tagline)}</strong></p>` : ''}<p>${esc(p.description).replace(/\n/g, '<br>')}</p>${p.languages.length ? `<p class="small">שפות: ${p.languages.map(esc).join(', ')}</p>` : ''}<div class="cm-photos">${p.photos.map((x) => `<img src="${esc(x)}" alt="" />`).join('')}</div>`;
    });
    $('[data-save]', pane).addEventListener('click', async () => {
      const r = await api('profile_save', { firm: f.id, data: collect() }, true);
      if (r.status !== 200) return say(msg, errText(r), 'bad');
      say(msg, r.issues.length ? 'הטיוטה נשמרה. לפני פרסום צריך לתקן: ' + r.issues.join(' ') : 'הטיוטה נשמרה ועוברת את הבדיקות.', r.issues.length ? 'bad' : 'ok'); dirty('הטיוטה נשמרה, ועוד לא פורסמה');
    });
    // 28.12.2026 (owner): a press that got no answer yet looked like nothing happened, and one office pressed 18 times and got 18
    // mails. Now one press = one request: the button waits, and the same details are not sent again after they were published.
    let sent = x.draft?.status === 'published' ? JSON.stringify(collect()) : '';
    const SOON = 'השינוי יופיע בעמוד המשרד תוך כחצי שעה.';
    $('[data-submit]', pane).addEventListener('click', async (e) => {
      const btn = e.currentTarget as HTMLButtonElement; if (btn.disabled) return;
      const now = JSON.stringify(collect());
      if (now === sent) { say(msg, 'אין שינויים חדשים לפרסם. השינוי האחרון כבר נשמר ופורסם, והוא מופיע בעמוד המשרד תוך כחצי שעה מהשמירה.', 'ok'); dirty('הכול כבר נשמר'); return; }
      btn.disabled = true; btn.textContent = 'מפרסמים...'; dirty('שומרים את השינויים...');
      const r = await api('profile_submit', { firm: f.id, data: JSON.parse(now) }, true);
      btn.disabled = false; btn.textContent = 'שמירה ופרסום';
      if (r.status !== 200) { dirty('השינויים לא נשמרו. אפשר לנסות שוב'); return say(msg, errText(r), 'bad'); }
      say(msg, r.published ? 'השינויים נשמרו ופורסמו. ' + SOON : 'הפרופיל לא פורסם: ' + r.issues.join(' '), r.published ? 'ok' : 'bad');
      if (!r.published) dirty('השינויים עוד לא פורסמו');
      else sent = now;
      if (!r.published) return;
      // what was published is what the home screen counts now
      const c: any = JSON.parse(now); Object.assign(f, { phone: c.base.phone, address: c.base.address, city_slug: c.base.city_slug, website: c.base.website, areas: c.base.areas, branches: c.base.branches });
      if (open) f.extended = { ...(f.extended || {}), logo: c.logo, whatsapp: c.whatsapp }; x.draft = { data: c, status: 'published', issues: [] };
      $('[data-htag]', pane).innerHTML = tagOf(!!hoursOf(x)); dirty('נשמר ופורסם. ' + SOON); home(); openPlans = plansView($('[data-pickbox]', el), x, ui);
    });
  }
  lawyersPane($('[data-pane="lawyers"]', el), x, f, msg);
  const fold = (k: string, t: string, on = false) => `<details class="fa-fold line" ${on ? 'open' : ''}><summary><span><strong>${t}</strong></span><b>פתיחה</b></summary><div data-pane="${k}"></div></details>`;
  $('[data-pane="plans"]', el).innerHTML = '<div data-pickbox></div>' + band('white', `<h2>החשבון שלי</h2>${__MONTHLY__ ? fold('billing', 'תשלום חודשי ומאמרים') : ''}${fold('places', 'מיקומים וחידושים')}${fold('seal', 'חותם לאתר שלכם')}${fold('more', 'הזמנות ותוכן ממומן')}`);
  openPlans = plansView($('[data-pickbox]', el), x, ui);
  // placements
  $('[data-pane="places"]', el).innerHTML = x.placements.length ? `<div class="cm-table"><table><thead><tr><th>מה</th><th>איפה</th><th>עד</th><th>מצב</th><th>חידוש</th></tr></thead><tbody>${x.placements.map((p: any) => `<tr><td>${esc(KIND[p.kind] || p.kind)}</td><td>${esc(p.item)}</td><td>${esc(heDate(p.ends_at))}</td><td>${esc(STATUS[p.status] || p.status)}</td><td>${p.renew && p.kind !== 'article' ? `<a href="${esc(p.renew)}">לחידוש</a>` : ''}${p.auto_renew ? ` <button type="button" class="btn btn-line btn-sm" data-noauto="${esc(p.id)}">ביטול חידוש אוטומטי</button>` : ''}</td></tr>`).join('')}</tbody></table></div><p class="xs muted mt1">${__MONTHLY__ ? 'חבילות בתשלום לשנה' : 'חבילות'} מתחדשות בקישור שנשלח במייל 30, 7 ויום אחד לפני הסוף. החידוש ממשיך מתאריך הסיום, כך שלא מפסידים ימים.</p>` : `<p>אין עדיין מיקומים בתשלום. <a href="${esc(root.dataset.order!)}">לבחירת חבילה</a></p>`;
  $$('[data-noauto]', el).forEach((b) => b.addEventListener('click', async () => {
    const r = await api('auto_renew_cancel', { placement: b.dataset.noauto }, true);
    if (r.status === 200) { b.remove(); say(msg, 'החידוש האוטומטי בוטל.', 'ok'); } else say(msg, errText(r), 'bad');
  }));
  // reviews
  $('[data-pane="reviews"]', el).innerHTML = head('חוות דעת', 'לקוח מאמת את עצמו בקוד, ואחרי בדיקה חוות הדעת עולה לכרטיס.') + band('sky', '<div data-rv></div>') + '<div data-rk></div>';
  const rv = $('[data-rv]', el); $('[data-rk]', el).replaceWith(rk); rk.className = 'fa-band cream';
  const pubN = x.reviews.filter((r: any) => r.status === 'published').length;
  rv.innerHTML = `<p class="small"><strong>${pubN >= 5 ? 'יש למשרד 5 חוות דעת מאומתות ומעלה: המשרד עומד בתנאי הסף של נבחרי השנה.' : `${pubN} מתוך 5 חוות דעת מאומתות שנדרשות לבדיקה בנבחרי השנה.`}</strong></p><p><button type="button" class="btn btn-line btn-sm" data-invite>יצירת קישור הזמנה לחוות דעת</button></p><p class="small muted">שולחים את הקישור ללקוח. הוא מאמת את עצמו בקוד במייל, וחוות הדעת מסומנת "הוזמן על ידי המשרד".</p><div data-invite-out></div>
    ${x.reviews.map((r: any) => `<div class="cm-slot"><strong>${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)} ${esc(r.title || '')}</strong><p class="small">${esc(r.body)}</p><p class="xs muted">${esc(r.author_display)} · ${esc(STATUS[r.status] || r.status)}</p>${r.status === 'published' ? (r.firm_reply ? `<p class="small"><strong>תגובת המשרד:</strong> ${esc(r.firm_reply)}</p>` : `<div class="field"><textarea data-reply-text="${esc(r.id)}" maxlength="1000" placeholder="תגובה עניינית בלי פרטים מזהים"></textarea></div><button type="button" class="btn btn-line btn-sm" data-reply="${esc(r.id)}">פרסום תגובה</button>`) : ''}</div>`).join('') || '<p>אין עדיין חוות דעת.</p>'}`;
  // 12.12.2026: one permanent link per firm (the public review form). The review is still verified by email or phone,
  // so the link can sit in a signature, on a website or in a WhatsApp status; the personal invite below stays for one client
  {
    const fixed = new URL(root.dataset.review || '/', location.origin).href + '?firm=' + encodeURIComponent(f.slug);
    const msg = `שלום, תודה שבחרתם במשרד ${f.name}. נשמח אם תכתבו חוות דעת כנה וקצרה על השירות שקיבלתם: ${fixed}`;
    rv.insertAdjacentHTML('afterbegin', `<div class="cm-slot mb2"><strong>קישור קבוע לחוות דעת</strong><p class="small">אפשר לשים אותו בחתימה של המייל, באתר שלכם או בוואטסאפ. כל חוות דעת עדיין עוברת אימות לפני שהיא מתפרסמת.</p>
      <div class="cm-linkbox"><label class="xs muted" for="cm-fixed-link">הקישור</label><input id="cm-fixed-link" readonly value="${esc(fixed)}" data-fixed-link dir="ltr" />
      <div class="cm-linkbtns"><button type="button" class="btn btn-p btn-sm" data-fixed-copy>העתקת הקישור</button><a class="btn btn-line btn-sm" target="_blank" rel="noopener" href="https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}">שליחה בוואטסאפ</a></div></div>
      <p class="xs muted">אסור לבקש חוות דעת חיובית דווקא, ואסור לתת הטבה תמורת חוות דעת.</p></div>`);
    $('[data-fixed-copy]', rv).addEventListener('click', async (e) => {
      const b = e.currentTarget as HTMLButtonElement; const inp = $('[data-fixed-link]', rv) as HTMLInputElement;
      try { await navigator.clipboard.writeText(fixed); b.textContent = 'הועתק'; } catch { inp.select(); b.textContent = 'סמנו והעתיקו'; }
    });
  }
  $('[data-invite]', rv).addEventListener('click', async () => {
    const r = await api('invite_create', { firm: f.id }, true);
    if (r.status !== 200) { $('[data-invite-out]', rv).innerHTML = `<p>${esc(errText(r))}</p>`; return; }
    // 10.12.2026: a ready message to send to the client, with copy, WhatsApp and email buttons (one link per client)
    const text = `שלום, תודה שבחרתם במשרד ${f.name}. נשמח אם תכתבו חוות דעת כנה וקצרה על השירות שקיבלתם. זה לוקח כדקה. הקישור אישי ותקף 60 יום: ${r.link}`;
    $('[data-invite-out]', rv).innerHTML = `<div class="field"><label>ההודעה ללקוח (הקישור תקף 60 יום, לשימוש אחד)</label><textarea readonly rows="4" data-inv-text>${esc(text)}</textarea></div>
      <p style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-p btn-sm" data-inv-copy>העתקת ההודעה</button><a class="btn btn-line btn-sm" target="_blank" rel="noopener" href="https://api.whatsapp.com/send?text=${encodeURIComponent(text)}">שליחה בוואטסאפ</a><a class="btn btn-line btn-sm" href="mailto:?subject=${encodeURIComponent('חוות דעת על ' + f.name)}&body=${encodeURIComponent(text)}">שליחה במייל</a></p>
      <p class="xs muted">לכל לקוח יוצרים קישור חדש. אסור לבקש חוות דעת חיובית דווקא, ואסור לתת הטבה תמורת חוות דעת.</p>`;
    const ta = $('[data-inv-text]', rv) as HTMLTextAreaElement;
    $('[data-inv-copy]', rv).addEventListener('click', async (e) => {
      const b = e.currentTarget as HTMLButtonElement;
      try { await navigator.clipboard.writeText(text); b.textContent = 'הועתק'; } catch { ta.select(); b.textContent = 'סמנו והעתיקו'; }
    });
  });
  $$('[data-reply]', rv).forEach((b) => b.addEventListener('click', async () => {
    const text = ($(`[data-reply-text="${b.dataset.reply}"]`, rv) as HTMLTextAreaElement).value;
    const r = await api('reply', { review: b.dataset.reply, text }, true);
    if (r.status === 200) say(msg, 'התגובה פורסמה.', 'ok'); else say(msg, (r.issues || [errText(r)]).join(' '), 'bad');
  }));
  sealPane($('[data-pane="seal"]', el), x, f);
  // orders and sponsored
  $('[data-pane="more"]', el).innerHTML = `<h3>הזמנות</h3>${x.orders.length ? `<div class="cm-table"><table><thead><tr><th>תאריך</th><th>מוצר</th><th>סכום</th><th>מצב</th></tr></thead><tbody>${x.orders.map((o: any) => `<tr><td>${esc(heDate(o.created_at))}</td><td>${esc(o.plan_id)}</td><td>${esc(ils(o.total_ils))}</td><td>${esc(STATUS[o.status] || o.status)}${o.is_test ? ' (בדיקה)' : ''}</td></tr>`).join('')}</tbody></table></div>` : '<p>אין הזמנות.</p>'}
    <h3 class="mt2">תוכן ממומן</h3>${(x.sponsored || []).length ? x.sponsored.map((s: any) => `<p>${esc(s.title || s.brief?.topic || 'מאמר')} · ${esc(STATUS[s.status] || s.status)}</p>`).join('') : '<p>אין.</p>'}`;
  return el;
}
// lawyers of the firm (7.12.2026): name, role, areas, languages, license number (kept private, for the site's checks)
function lawyersPane(pane: HTMLElement, x: any, f: any, msg: HTMLElement) {
  let list: any[] = x.lawyers || [];
  const draw = () => {
    pane.innerHTML = `<p class="small">עורכי הדין שמופיעים כאן מוצגים בעמוד המשרד (שם, תפקיד, תחומים ושפות) בעדכון הקרוב של האתר. מספר הרישיון לא מוצג באתר.</p>
      ${list.length ? `<div class="cm-table"><table><thead><tr><th>שם</th><th>תפקיד</th><th>תחומים</th><th>שפות</th><th>מצב</th><th></th></tr></thead><tbody>${list.map((l, i) => `<tr><td>${esc(l.full_name)}</td><td>${esc(l.role)}</td><td>${esc((l.areas || []).map((a: string) => TG.areas.find((t: any) => t.slug === a)?.name || a).join(', '))}</td><td>${esc((l.languages || []).join(', '))}</td><td>${l.status === 'hidden' ? 'הוסתר על ידי מנהל האתר' : 'מוצג'}</td><td><button type="button" class="btn btn-line btn-sm" data-ledit="${i}">עריכה</button> <button type="button" class="btn btn-line btn-sm" data-ldel="${i}">הסרה</button></td></tr>`).join('')}</tbody></table></div>` : '<p>עוד לא הוספתם עורכי דין.</p>'}
      <h3 class="mt2" data-lh>הוספת עורך דין</h3><input type="hidden" data-l="id" />
      <div class="row2"><div class="field"><label>שם מלא</label><input data-l="full_name" maxlength="80" /></div><div class="field"><label>תפקיד</label><select data-l="role">${ROLES.map((r) => `<option>${esc(r)}</option>`).join('')}</select></div></div>
      <div class="row2"><div class="field"><label>מספר רישיון בלשכה (לא חובה, לא מוצג באתר)</label><input data-l="license_no" inputmode="numeric" maxlength="7" dir="ltr" /></div><div class="field"><label>מיקום ברשימה (מספר קטן קודם)</label><input data-l="sort" inputmode="numeric" maxlength="3" value="0" /></div></div>
      <div class="field"><label>תחומי עיסוק (עד 8)</label><select data-l="areas" multiple size="5">${TG.areas.map((a: any) => `<option value="${esc(a.slug)}">${esc(a.name)}</option>`).join('')}</select></div>
      <fieldset class="field" style="border:0;padding:0"><legend>שפות</legend><div class="flex" style="flex-wrap:wrap">${LANGS.map((l) => `<label class="check"><input type="checkbox" data-llang value="${l}" /><span>${l}</span></label>`).join('')}</div></fieldset>
      <button type="button" class="btn btn-pine btn-sm" data-lsave>שמירה</button>
      <p class="xs muted">כותבים שם ותפקיד בלבד, בלי תארים שאסור לפרסם ובלי לשון הפלגה. עד 50 עורכי דין למשרד.</p>`;
  };
  draw();
  const F = (k: string) => $(`[data-l="${k}"]`, pane) as HTMLInputElement;
  pane.addEventListener('click', async (e) => {
    const t = e.target as HTMLElement;
    if (t.dataset.ledit !== undefined) {
      const l = list[Number(t.dataset.ledit)]; F('id').value = l.id; F('full_name').value = l.full_name; (F('role') as any).value = l.role; F('license_no').value = l.license_no || ''; F('sort').value = String(l.sort || 0);
      [...(F('areas') as any as HTMLSelectElement).options].forEach((o) => (o.selected = (l.areas || []).includes(o.value)));
      $$('[data-llang]', pane).forEach((c) => ((c as HTMLInputElement).checked = (l.languages || []).includes((c as HTMLInputElement).value)));
      $('[data-lh]', pane).textContent = 'עריכת עורך דין'; F('full_name').focus(); return;
    }
    if (t.dataset.ldel !== undefined) {
      const l = list[Number(t.dataset.ldel)]; if (!confirm(`להסיר את ${l.full_name} מהרשימה?`)) return;
      const r = await api('lawyer_delete', { firm: f.id, id: l.id }, true); if (r.status !== 200) return say(msg, errText(r), 'bad');
      list = list.filter((y) => y.id !== l.id); draw(); say(msg, 'הוסר.', 'ok'); return;
    }
    if (t.matches('[data-lsave]')) {
      const body = { firm: f.id, id: F('id').value || undefined, full_name: F('full_name').value, role: F('role').value, license_no: F('license_no').value, sort: Number(F('sort').value) || 0,
        areas: [...(F('areas') as any as HTMLSelectElement).selectedOptions].map((o) => o.value), languages: $$('[data-llang]', pane).filter((c) => (c as HTMLInputElement).checked).map((c) => (c as HTMLInputElement).value) };
      const r = await api('lawyer_save', body, true);
      if (r.status !== 200) return say(msg, errText(r) + (r.issues ? ' ' + r.issues.join(' ') : ''), 'bad');
      const row = { ...body, id: r.id, status: r.status_ || (list.find((y) => y.id === r.id)?.status) || 'published' };
      list = body.id ? list.map((y) => (y.id === body.id ? { ...y, ...row } : y)) : [...list, row];
      draw(); say(msg, 'נשמר. השינוי יופיע בעמוד המשרד בעדכון הקרוב של האתר.', 'ok');
    }
  });
}
// "משרד מומלץ" seal (owner, 7.12.2026): only for a firm with a paid package, the same rule as fol_public_seal: an active
// placement, or a paid kit, rank or card order within its year. The code links to the firm's profile with ?seal=1;
// the profile shows "החותם בתוקף" only while the package is active.
const SEAL = JSON.parse(root.dataset.seal || '{}');
function sealPaid(x: any) {
  const now = Date.now();
  return (x.placements || []).some((p: any) => p.status === 'active' && new Date(p.ends_at).getTime() > now)
    || (x.orders || []).some((o: any) => o.status === 'paid' && /^(rank-|kit|card-upgrade$)/.test(String(o.plan_id)) && now - new Date(o.paid_at || o.created_at).getTime() < 365 * 86400e3);
}
function sealPane(pane: HTMLElement, x: any, f: any) {
  if (!SEAL.v || !sealPaid(x)) {
    pane.innerHTML = `<p>החותם "משרד מומלץ" מגיע עם החבילות בתשלום. אחרי רכישה של חבילה, כאן יופיע קוד הטמעה אישי עם הכתובת של המשרד.</p><a class="btn btn-brass btn-sm" href="${esc(root.dataset.order!)}">לבחירת חבילה</a>`;
    return;
  }
  const profile = String(SEAL.profile).replace('__slug__', encodeURIComponent(f.slug)) + '?seal=1';
  const code = (v: any) => `<a href="${profile}" target="_blank" rel="noopener" title="${SEAL.label}">\n  <img src="${v.src}" width="${v.w}" height="${v.h}"\n       alt="${SEAL.label}" loading="lazy">\n</a>\n<a href="${profile}" target="_blank" rel="noopener">לאימות החותם ב${SEAL.brand}</a>`;
  pane.innerHTML = `<p>המשרד בחבילה פעילה, ולכן אפשר להציג באתר שלכם את החותם "משרד מומלץ ${esc(String(SEAL.year))}". בוחרים גרסה, מעתיקים את הקוד ומדביקים אותו בעמוד הבית, בעמוד אודות או בפוטר. הקוד אישי: הוא מקשר לפרופיל של המשרד, ושם מופיע "החותם בתוקף לשנת ${esc(String(SEAL.year))}" כל עוד החבילה פעילה.</p>
    <div class="flex" style="flex-wrap:wrap;gap:var(--sp-12)">${SEAL.v.map((v: any, i: number) => `<label class="check" style="flex-direction:column;align-items:center;gap:var(--sp-6)"><img src="${esc(v.src)}" width="${Math.round(v.w * 0.6)}" height="${Math.round(v.h * 0.6)}" alt="${esc(v.name)}"${v.id.endsWith('light') ? ' style="background:var(--ink);padding:4px;border-radius:6px"' : ''} /><span><input type="radio" name="seal-${esc(f.id)}" value="${i}" ${i ? '' : 'checked'} /> ${esc(v.name)}</span></label>`).join('')}</div>
    <div class="field mt2"><label for="seal-code-${esc(f.id)}">קוד ההטמעה שלכם</label><textarea id="seal-code-${esc(f.id)}" readonly dir="ltr" rows="6" data-seal-code></textarea></div>
    <button type="button" class="btn btn-pine btn-sm" data-seal-copy>העתקת הקוד</button>
    <p class="xs muted mt1">אם החבילה מסתיימת, הסימון יורד מהפרופיל, ומי שלוחץ על החותם יראה שהוא אינו בתוקף. אפשר לחדש במסך החבילות, תחת "מיקומים וחידושים".</p>`;
  const ta = $('[data-seal-code]', pane) as HTMLTextAreaElement;
  const draw = () => { const r = pane.querySelector<HTMLInputElement>('input[type="radio"]:checked'); ta.value = code(SEAL.v[Number(r?.value || 0)]); };
  $$('input[type="radio"]', pane).forEach((r) => r.addEventListener('change', draw)); draw();
  const b = $('[data-seal-copy]', pane);
  b.addEventListener('click', () => { ta.select(); navigator.clipboard?.writeText(ta.value).then(() => { b.textContent = 'הועתק'; }, () => {}); });
}

start();

autoLink(document.querySelector('#portal'));
