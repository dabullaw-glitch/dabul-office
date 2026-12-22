// "פנייה אלינו" in the firm area (22.12.2026, owner): the server mails it to the site team, answers go to the firm's own mail.
import { apiBilling, esc, $, say, errText } from './api';

const TOPICS = ['חיוב', 'המקום באתר', 'פרטי הכרטיס', 'אחר']; // the server accepts only these
export function contactPane(pane: HTMLElement, firm: { id: string }, mail: string) {
  pane.innerHTML = `<h3>פנייה אלינו</h3><p class="small">יש בעיה או שאלה? כותבים כאן, ואנחנו עונים למייל שאיתו נכנסתם. אפשר גם לכתוב ישר אל <a href="mailto:${esc(mail)}" dir="ltr">${esc(mail)}</a>.</p>
    <form data-mform class="mt1" style="max-width:560px"><div class="field"><label>נושא</label><select data-m="topic"><option value="">בחרו נושא</option>${TOPICS.map((t) => `<option>${esc(t)}</option>`).join('')}</select></div>
    <div class="field mt1"><label>הפנייה (עד 2,000 תווים)</label><textarea data-m="text" maxlength="2000" rows="6"></textarea></div>
    <p class="mt1"><button type="submit" class="btn btn-pine btn-sm">שליחה</button></p><div class="msg" data-mmsg role="status"></div></form>`;
  const form = $('[data-mform]', pane) as unknown as HTMLFormElement, msg = $('[data-mmsg]', pane), topic = $<HTMLSelectElement>('[data-m="topic"]', pane), text = $<HTMLTextAreaElement>('[data-m="text"]', pane), btn = $<HTMLButtonElement>('button', form);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!topic.value) return say(msg, errText({ error: 'msg_topic' }), 'bad');
    if (text.value.trim().length < 5) return say(msg, errText({ error: 'msg_text' }), 'bad');
    btn.disabled = true; say(msg, 'שולחים...', 'info');
    const r = await apiBilling('contact', { firm: firm.id, topic: topic.value, text: text.value }); btn.disabled = false;
    if (r.status !== 200) return say(msg, errText(r), 'bad');
    topic.value = ''; text.value = ''; say(msg, 'הפנייה נשלחה. שלחנו לכם אישור במייל, ונחזור אליכם.', 'ok');
  });
}
