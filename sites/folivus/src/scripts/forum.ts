// Ask a question: send -> code by email -> published (or held for a person if it has contact details).
import { api3, $, say, errText } from './commerce/api';
const root = $('#ask'); if (root) {
  const top = $('[data-top]', root);
  const tl = $('[data-terms-link]', root) as HTMLAnchorElement | null; if (tl) tl.href = root.dataset.terms || '#';
  let id = '';
  $('[data-send]', root).addEventListener('click', async () => {
    const v = (s: string) => ($(s, root) as HTMLInputElement).value.trim();
    if (v('#q-title').length < 8) return say(top, 'נא לכתוב כותרת לשאלה.', 'bad');
    if (v('#q-body').length < 20) return say(top, 'נא לפרט את השאלה בכמה משפטים.', 'bad');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('#q-mail'))) return say(top, 'נא לכתוב כתובת מייל תקינה, כדי שנשלח אליה קוד.', 'bad');
    if (!($('#q-ok', root) as HTMLInputElement).checked) return say(top, errText({ error: 'consent' }), 'bad');
    say(top, 'שולח...', 'info');
    const r = await api3('forum_ask', { forum: root.dataset.forum, title: v('#q-title'), body: v('#q-body'), city: v('#q-city'), email: v('#q-mail'), website_hp: v('#q-hp'), consent: true, notify: ($('#q-notify', root) as HTMLInputElement).checked });
    if (r.status !== 200) return say(top, errText(r), 'bad');
    id = r.id; $('[data-form]', root).classList.add('cm-hidden'); $('[data-verify]', root).classList.remove('cm-hidden'); say(top, 'שלחנו קוד למייל.', 'ok');
    ($('#q-code', root) as HTMLInputElement).focus();
  });
  $('[data-check]', root).addEventListener('click', async () => {
    const r = await api3('forum_verify', { id, code: ($('#q-code', root) as HTMLInputElement).value.trim() });
    if (r.status !== 200) return say(top, errText(r), 'bad');
    $('[data-verify]', root).classList.add('cm-hidden');
    say(top, r.status === 200 && r.state === 'published' ? 'השאלה אושרה ופורסמה. היא תופיע ברשימה בעדכון הקרוב של האתר, ועורכי דין יוכלו לענות.' : 'השאלה אושרה ותיבדק לפני פרסום, כי יש בה פרטים שצריך לבדוק (למשל טלפון או קישור).', 'ok');
  });
}
