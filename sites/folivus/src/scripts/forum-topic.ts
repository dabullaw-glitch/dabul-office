// A question page: "helpful" votes, and the answer box for signed-in owners of a claimed firm.
import { api, api3, session, $, $$, say, errText, esc } from './commerce/api';
const root = $('#topic');
if (root) {
  $$('[data-vote]', root).forEach((b) => b.addEventListener('click', async () => {
    const r = await api3('forum_vote', { answer: b.dataset.vote }); if (r.status === 200 && typeof r.helpful === 'number') { $('span', b).textContent = String(r.helpful); b.setAttribute('disabled', ''); }
  }));
  (async () => {
    if (!session()) return;
    const me = await api('me', {}, true); if (me.status !== 200) return;
    const mine = (me.firms || []).map((x: any) => x.firm).filter((f: any) => f && f.claimed && f.status === 'published');
    if (!mine.length) return;
    const box = $('[data-answer-box]', root); box.classList.remove('cm-hidden'); $('[data-lawyer-hint]', root).classList.add('cm-hidden');
    ($('#a-firm', box) as HTMLSelectElement).innerHTML = mine.map((f: any) => `<option value="${esc(f.id)}">${esc(f.name)}</option>`).join('');
    const top = $('[data-top]', box);
    $('[data-answer]', box).addEventListener('click', async () => {
      say(top, 'שולח...', 'info');
      const r = await api3('forum_answer', { topic: root.dataset.topic, firm: ($('#a-firm', box) as HTMLSelectElement).value, body: ($('#a-body', box) as HTMLTextAreaElement).value }, true);
      if (r.status !== 200) return say(top, errText(r) + (r.issues ? ' ' + r.issues.join(' ') : ''), 'bad');
      say(top, 'התשובה פורסמה ותופיע בעמוד בעדכון הקרוב של האתר.', 'ok'); ($('#a-body', box) as HTMLTextAreaElement).value = '';
    });
  })();
}
