// Monthly subscriptions and article packs (22.12.2026): the tab in the firm area and the screen in the admin panel.
// Built only when the switch is on (src/data/plans.json monthly.enabled); every rule is decided by the server (fol-billing).
import { apiBilling, esc, ils, heDate, $, say, errText } from './api';

const ST: Record<string, string> = { active: 'פעיל', past_due: 'ממתין לתשלום', paused: 'מושהה', cancelled: 'הסתיים' };
const CH: Record<string, string> = { paid: 'שולם', failed: 'לא עבר', started: 'בטיפול', unknown: 'בבדיקה' };
const b = (a: string, t: string, main = false) => `<button type="button" class="btn ${main ? 'btn-pine' : 'btn-line'} btn-sm" ${a}>${t}</button>`;
const table = (h: string[], r: string[][]) => `<div class="cm-table"><table><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map((x) => `<tr>${x.map((y) => `<td>${y}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

// ---------- the firm area ----------
export async function billingPane(box: HTMLElement, firms: any[], TG: any) {
  const d = await apiBilling('billing');
  for (const x of firms) {
    const el = box.querySelector<HTMLElement>(`[data-firm="${x.firm.id}"]`), pane = el?.querySelector<HTMLElement>('[data-pane="billing"]'); if (!el || !pane) continue;
    const msg = $('[data-fmsg]', el);
    if (d.status !== 200) { pane.innerHTML = `<p>${esc(errText(d))}</p>`; continue; }
    const subs = d.subs.filter((s: any) => s.firm === x.firm.id), cr = d.credits.filter((c: any) => c.firm === x.firm.id);
    // a place paid by the month has no yearly renewal link, and its date is the end of the paid month
    subs.forEach((s: any) => (s.places || []).forEach((p: string) => { const a = el.querySelector<HTMLAnchorElement>(`a[href*="renew=${p}."]`); if (!a) return; const tr = a.closest('tr'); if (tr && s.state !== 'cancelled') { tr.cells[2].textContent = heDate(s.period_end); a.replaceWith('תשלום חודשי'); } else a.remove(); }));
    const main = el.querySelector<HTMLElement>('[data-bill]'); if (main) main.innerHTML = mainBlock(subs);
    pane.innerHTML = (subs.length ? subs.map(subCard).join('') : '<p>אין כרגע מנוי חודשי.</p>') + `<h3 class="mt2">מאמרים</h3>` + (cr.length ? cr.map((c: any) => credit(c, TG)).join('') : '<p>אין חבילת מאמרים.</p>');
    const again = () => billingPane(box, [x], TG);
    const act = async (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-act]'); if (!t || t.disabled) return;
      const card = t.closest<HTMLElement>('[data-sub]'), a = t.dataset.act!, id = card?.dataset.sub, s = subs.find((y: any) => y.id === id);
      if (a === 'year_info') {
        const r = await apiBilling('sub_year_info', { sub: id }); if (r.status !== 200) return say(msg, errText(r), 'bad');
        $('[data-year]', card!).innerHTML = `<div class="cm-slot"><p>המחיר לשנה: <b>${ils(r.net)}</b> לפני מע״מ, <b>${ils(r.total)}</b> כולל מע״מ${r.off ? ` (אחרי הנחה של ${ils(r.off)})` : ''}. התשלום בסוף החודש ששולם, ב־${esc(heDate(r.on))}.</p><label class="chk"><input type="checkbox" data-yok /><span data-ytext></span></label><p>${b('data-act="year"', 'אישור המעבר', true)}</p></div>`;
        $('[data-ytext]', card!).textContent = r.consent_text; return;
      }
      const body: any = { sub: id };
      if (a === 'year') { body.consent = ($('[data-yok]', card!) as HTMLInputElement).checked; body.consent_text = $('[data-ytext]', card!).textContent; if (!body.consent) return say(msg, 'צריך לסמן את האישור.', 'bad'); }
      if (a === 'redeem') {
        const f = t.closest<HTMLElement>('[data-credit]')!, v = (k: string) => ($(`[data-c="${k}"]`, f) as HTMLInputElement | null)?.value || '';
        t.disabled = true; const r = await apiBilling('credit_redeem', { firm: x.firm.id, credit: f.dataset.credit, title: v('title'), area: v('area'), body_md: v('body'), points: v('points') }); t.disabled = false;
        if (r.status !== 200) return say(msg, r.issues ? r.issues.join(' ') : errText(r), 'bad');
        await again(); return say(msg, 'המאמר התקבל. נבדוק אותו ונעדכן אתכם במייל.', 'ok');
      }
      t.disabled = true; const r = await apiBilling('sub_' + a, body); t.disabled = false;
      if (r.status !== 200) return say(msg, errText(r), 'bad');
      if (a === 'pay') { location.href = r.url; return; }
      await again();
      say(msg, a === 'cancel' ? (r.now ? 'הביטול נכנס לתוקף, לא תחויבו יותר. הקידום ירד מהאתר, והכרטיס הבסיסי נשאר. שלחנו אישור במייל.' : `${stopped({ ...s, period_end: r.ends_at }, r.in_flight)} שלחנו אישור במייל.`) : a === 'resume' ? 'המנוי ממשיך כרגיל.' : a === 'card' ? 'הבקשה התקבלה. נשלח אליכם מייל מאובטח להזנת הכרטיס החדש.' : a === 'year' ? 'המעבר לתשלום שנתי נקבע. שלחנו אישור במייל.' : 'נשמר. ממשיכים בתשלום חודשי.', 'ok');
    };
    pane.onclick = act; if (main) main.onclick = act;
  }
}
// what the cancel means, the same words after the click and on every later visit
const stopped = (s: any, flight: boolean) => flight ? `הביטול נכנס לתוקף. חיוב אחד יצא לדרך לפני הביטול ואולי יושלם, ואחריו לא תחויבו יותר. אם הוא יושלם, המקום נשאר עד ${heDate(s.period_end)}.`
  : `הביטול נכנס לתוקף, לא תחויבו יותר. המקום נשאר עד ${heDate(s.period_end)}.`;
const flying = (s: any) => ['started', 'unknown'].includes(s.charges?.[0]?.status);
const stopLine = (s: any) => (flying(s) ? stopped(s.charges[0], true) : stopped(s, false));
const CANCEL = 'ביטול החיוב החודשי', RESUME = 'התחרטתי, להמשיך את המנוי';
// the first block of the area: what is paid every month, and the button that stops it
function mainBlock(subs: any[]): string {
  const on = subs.filter((s) => s.state !== 'cancelled'); if (!on.length) return '';
  return `<div class="cm-slot" style="margin:0 0 var(--sp-16)"><h3 style="margin-top:0">התשלום החודשי</h3>${on.map((s, i) => `<div data-sub="${esc(s.id)}"${i ? ' style="border-top:1px solid var(--line);padding-top:var(--sp-12);margin-top:var(--sp-12)"' : ''}><p class="mb0"><strong>${esc(s.name)}</strong> <span class="small muted">${s.items.map(esc).join(' · ')}</span></p>
    ${s.cancelling ? `<p class="msg show ok" role="status">${esc(stopLine(s))}</p>` : `<p>${esc(lineOf(s))}</p>`}
    <div class="flex mt1" style="flex-wrap:wrap;gap:var(--sp-8)">${s.can_pay ? b('data-act="pay"', 'תשלום עכשיו', true) : ''}${s.cancelling ? (s.state === 'active' ? b('data-act="resume"', RESUME) : '') : b('data-act="cancel"', CANCEL)}</div>
    ${s.cancelling ? '' : `<p class="xs muted mt1 mb0">${s.state === 'active' ? `בלי דמי ביטול. הביטול נכנס לתוקף מיד, והמקום נשאר עד ${esc(heDate(s.period_end))}.` : 'בלי דמי ביטול. הביטול נכנס לתוקף מיד, והקידום יורד מהאתר.'}</p>`}</div>`).join('')}</div>`;
}
function lineOf(s: any): string {
  return s.state === 'cancelled' ? (s.ended_reason === 'moved_to_yearly' ? `עבר לתשלום שנתי, בתוקף עד ${heDate(s.period_end)}.` : 'המנוי הסתיים.')
    : s.cancelling ? stopLine(s)
    : s.state === 'paused' ? 'הקידום מושהה כי התשלום לא הוסדר. אפשר לחדש בתשלום, אם המקום עדיין פנוי.'
    : s.state === 'past_due' ? (s.card ? `החיוב לא עבר. המקום נשמר עד ${heDate(s.hold_until)}. ננסה שוב בימים הקרובים, ואפשר לשלם עכשיו.` : `הגיע מועד התשלום החודשי. שלחנו קישור לתשלום במייל, ואפשר לשלם גם כאן. המקום נשמר עד ${heDate(s.hold_until)}.`)
    : s.next_cycle === 'year' ? `ב־${heDate(s.next_at)} עוברים לתשלום שנתי: ${ils(s.next?.total)} כולל מע״מ.`
    : `התשלום הבא: ${heDate(s.next_at)}, ${ils(s.next?.total)} כולל מע״מ${s.discount_left > 0 ? ` (עוד ${s.discount_left} תשלומים עם הנחה)` : ''}. ${s.card ? 'הכרטיס השמור יחויב אוטומטית.' : 'ביום הזה נשלח לכם קישור לתשלום במייל.'}`;
}
function subCard(s: any): string {
  const live = s.state === 'active' && !s.cancelling, line = esc(lineOf(s));
  return `<div class="cm-slot" data-sub="${esc(s.id)}"><strong>${esc(s.name)}</strong> <span class="xs muted">${esc(s.cancelling ? 'בוטל, פעיל עד סוף החודש' : ST[s.state] || '')}</span><p class="small">${s.items.map(esc).join(' · ')}</p><p>${line}</p>
    ${s.card_asked ? '<p class="small muted">ביקשתם לשמור כרטיס חדש. מחכים שתמלאו אותו בקישור שנשלח במייל.</p>' : ''}
    <div class="flex" style="flex-wrap:wrap;gap:var(--sp-8)">${s.can_pay && s.state !== 'cancelled' ? b('data-act="pay"', 'תשלום עכשיו', true) : ''}${live && s.next_cycle !== 'year' ? b('data-act="year_info"', 'מעבר לתשלום שנתי') : ''}${s.next_cycle === 'year' && live ? b('data-act="year_undo"', 'להישאר בתשלום חודשי') : ''}${['active', 'past_due'].includes(s.state) && !s.cancelling ? b('data-act="card"', s.card ? 'החלפת כרטיס' : 'שמירת כרטיס לחיוב אוטומטי') : ''}${s.cancelling && s.state === 'active' ? b('data-act="resume"', RESUME) : ''}${s.state !== 'cancelled' && !s.cancelling ? b('data-act="cancel"', CANCEL) : ''}</div><div data-year></div>
    ${s.charges.length ? `<details class="mt1"><summary class="small">התשלומים</summary>${table(['תקופה', 'סכום', 'מצב'], s.charges.map((c: any) => [`${esc(heDate(c.period_start))} עד ${esc(heDate(c.period_end))}`, esc(ils(c.total_ils)), esc(CH[c.status] || '')]))}</details>` : ''}</div>`;
}
function credit(c: any, TG: any): string {
  const head = `<strong>נשארו ${c.left} מתוך ${c.total}</strong> <span class="xs muted">${c.write ? 'צוות האתר כותב' : 'המשרד שולח טקסט'}</span>`;
  if (!c.left) return `<div class="cm-slot">${head}</div>`;
  return `<div class="cm-slot" data-credit="${esc(c.id)}">${head}<details class="mt1"><summary>שליחת מאמר</summary><div class="stack gp12 mt1">
    <div class="field"><label>${c.write ? 'נושא המאמר' : 'כותרת המאמר'}</label><input data-c="title" maxlength="140" /></div>
    <div class="field"><label>תחום</label><select data-c="area"><option value="">בחרו תחום</option>${TG.areas.map((a: any) => `<option value="${esc(a.slug)}">${esc(a.name)}</option>`).join('')}</select></div>
    ${c.write ? '<div class="field"><label>נקודות שחשוב לכם שיופיעו (לא חובה)</label><textarea data-c="points" maxlength="1500" rows="4"></textarea></div>' : '<div class="field"><label>הטקסט (לפחות 300 תווים, שורה ריקה בין פסקאות)</label><textarea data-c="body" maxlength="30000" rows="12"></textarea></div>'}
    <p class="xs muted">המאמר עובר בדיקה לפני הפרסום ומסומן "תוכן ממומן". בלי לשון הפלגה ובלי הבטחת תוצאות.</p><p>${b('data-act="redeem"', 'שליחה', true)}</p></div></details></div>`;
}

// ---------- the admin screen ----------
type Ask = { ask: (t: string, ok?: string, danger?: boolean) => Promise<boolean>; text: (t: string, d?: string, o?: boolean) => Promise<string | null> };
export async function billingAdmin(view: HTMLElement, top: HTMLElement, call: (p: Promise<any>) => Promise<any>, q: Ask, bind: (h: (t: HTMLElement) => Promise<void>) => void): Promise<void> {
  const A = (op: string, x: any = {}) => call(apiBilling('admin', { op, ...x }));
  const r = await A('list'); if (r.status !== 200) { view.innerHTML = ''; say(top, errText(r), 'bad'); return; }
  const T = r.totals, kv = (t: string, v: any, s = '') => `<div>${t}<b>${v}</b>${s ? `<span class="xs muted">${s}</span>` : ''}</div>`, by = new Map(r.subs.map((s: any) => [s.id, s]));
  const open = r.charges.filter((c: any) => ['unknown', 'started'].includes(c.status)), t0 = (x: any) => (x.is_test ? ' <span class="xs muted">(בדיקה)</span>' : '');
  view.innerHTML = `${r.enabled ? '' : '<p class="cm-test">התשלום החודשי כבוי בשרת: אין הזמנות חדשות ואין חיובים.</p>'}
    <div class="cm-kv">${kv('מנויים פעילים', T.active, T.cancelling ? `${T.cancelling} מהם בוטלו ויסתיימו בסוף החודש` : '')}${kv('הכנסה חודשית צפויה', ils(T.month_net), 'לפני מע״מ')}${kv('נגבה החודש', ils(T.paid_month), `${T.paid_count} חיובים, כולל מע״מ`)}${kv('חיוב לא עבר', T.past_due)}${kv('מושהים', T.paused)}${kv('לבדיקה', T.check)}</div>
    ${open.length ? `<h2 class="mt2">חיובים לבדיקה</h2><p class="small">מחפשים במורנינג חשבונית עם הסימון "חיוב" והמספר. אם היא קיימת, הכסף נכנס.</p>${table(['משרד', 'סכום', 'תאריך', 'סימון', ''], open.map((c: any) => [esc((by.get(c.subscription_id) as any)?.firm || ''), esc(ils(c.total_ils)), esc(heDate(c.started_at)), `<span dir="ltr" class="xs">${esc(c.id)}</span>`, `${b(`data-yes="${esc(c.id)}"`, 'שולם')} ${b(`data-no="${esc(c.id)}"`, 'לא שולם')}`]))}` : ''}
    <h2 class="mt2">מנויים</h2>${r.subs.length ? table(['משרד', 'חבילה', 'לחודש', 'מצב', 'החיוב הבא', 'כרטיס', ''], r.subs.map((s: any) => [esc(s.firm) + t0(s), esc(s.plan), esc(ils(s.net_ils)) + (s.discount_left > 0 ? ` <span class="xs muted">(${esc(s.discount_percent)}% הנחה, עוד ${esc(s.discount_left)})</span>` : ''), esc(s.cancel_at_period_end && s.status === 'active' ? `בוטל, עד ${heDate(s.period_end)}` : ST[s.status] || s.status),
      s.next_charge_at && !s.cancel_at_period_end ? esc(heDate(s.next_charge_at)) + (s.next_cycle === 'year' ? ' (שנתי)' : '') : '', s.card_request_at ? 'ביקשו להחליף' : s.card ? 'שמור' : 'אין', s.status === 'cancelled' ? '' : `${s.cancel_at_period_end ? '' : b(`data-end="${esc(s.id)}"`, 'ביטול בסוף החודש')} ${b(`data-stop="${esc(s.id)}"`, 'הפסקה מיידית')}`])) : '<p>אין עדיין מנויים.</p>'}
    <h2 class="mt2">חבילות מאמרים</h2>${r.credits.length ? table(['תאריך', 'משרד', 'נוצלו', 'כתיבה'], r.credits.map((c: any) => [esc(heDate(c.created_at)), esc(c.firm) + t0(c), `${c.used} מתוך ${c.total}`, c.write_by_us ? 'שלנו' : 'של המשרד'])) : '<p>אין עדיין חבילות.</p>'}
    <h2 class="mt2">החיובים האחרונים</h2>${r.charges.length ? table(['תאריך', 'משרד', 'חודש', 'סכום', 'מצב', 'ניסיונות'], r.charges.slice(0, 100).map((c: any) => [esc(heDate(c.started_at)), esc((by.get(c.subscription_id) as any)?.firm || '') + t0(c), c.cycle === 'year' ? 'שנתי' : esc(c.period_no), esc(ils(c.total_ils)), esc(CH[c.status] || c.status) + (c.error_code ? ` <span class="xs muted">(${esc(c.error_code)})</span>` : ''), esc(c.attempts)])) : '<p>אין עדיין חיובים.</p>'}`;
  bind(async (t) => {
    const x = t.dataset; let res: any = null;
    if (x.yes) { if (!(await q.ask('הכסף נכנס במורנינג? המנוי יתקדם לחודש הבא.', 'כן, שולם'))) return; res = await A('settle', { id: x.yes, paid: true }); }
    else if (x.no) { if (!(await q.ask('בדקת שאין חשבונית במורנינג? ננסה לחייב שוב מחר.', 'לא שולם'))) return; res = await A('settle', { id: x.no, paid: false }); }
    else if (x.end) { if (!(await q.ask('לבטל את המנוי בסוף החודש ששולם? המקום נשאר עד אז.', 'ביטול'))) return; res = await A('cancel_end', { id: x.end }); }
    else if (x.stop) { const w = await q.text('למה מפסיקים? המקום יורד מיד. החזר כסף עושים במורנינג.', '', true); if (w === null) return; res = await A('stop', { id: x.stop, reason: w }); }
    else return;
    if (res.status === 200) await billingAdmin(view, top, call, q, bind);
    say(top, res.status === 200 ? 'בוצע.' : errText(res), res.status === 200 ? 'ok' : 'bad');
  });
}
