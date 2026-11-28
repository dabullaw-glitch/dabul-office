// Small, safe markdown to HTML (escapes all HTML first). Used for articles and lessons, on the server and in the browser.
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Links written with the preview folder (/dabul-office/teamofone/...) are pointed at the site's real base, so the same
// article text works on the preview and on the launch domain.
const BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';
const fix = (h) => (h.startsWith('/dabul-office/teamofone/') ? BASE + h.slice('/dabul-office/teamofone/'.length) : h);
function inline(t) {
  return t
    .replace(/`([^`]+)`/g, '<code dir="ltr">$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*|\.{1,2}\/[^\s)]*|#[^\s)]*)\)/g, (m, a, h) => `<a href="${fix(h)}"${/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${a}</a>`);
}
export function md(src) {
  const lines = esc(src || '').replace(/\r/g, '').split('\n');
  let out = '', list = null, para = [], table = null, code = null;
  const flushP = () => { if (para.length) { out += '<p>' + inline(para.join(' ')) + '</p>'; para = []; } };
  const flushL = () => { if (list) { out += `</${list}>`; list = null; } };
  const flushT = () => { if (table) { out += '<div class="tbl"><table><thead><tr>' + table[0].map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' + table.slice(1).map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>'; table = null; } };
  for (const raw of lines) {
    const l = raw.trim();
    // fenced code (commands to copy): kept as typed, left to right
    if (code) { if (/^```/.test(l)) { out += '<pre class="code" dir="ltr"><code>' + code.join('\n') + '</code></pre>'; code = null; } else code.push(raw); continue; }
    if (/^```/.test(l)) { flushP(); flushL(); flushT(); code = []; continue; }
    // a lesson screenshot from the private bucket: ![caption](too:assets/...). The lesson page signs it for members.
    let im;
    if ((im = l.match(/^!\[([^\]]*)\]\(too:(assets\/[\w\/.\-]+\.(?:webp|png|jpg))\)$/))) { flushP(); flushL(); flushT(); out += `<figure class="shot"><img data-too="${im[2]}" alt="${im[1]}" loading="lazy"><figcaption>${inline(im[1])}</figcaption></figure>`; continue; }
    if (/^\|.*\|$/.test(l)) { flushP(); flushL(); const cells = l.slice(1, -1).split('|').map((c) => c.trim()); if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue; (table = table || []).push(cells); continue; } else flushT();
    if (!l) { flushP(); flushL(); continue; }
    let m;
    if ((m = l.match(/^(#{2,4})\s+(.*)$/))) { flushP(); flushL(); const n = m[1].length; out += `<h${n}>${inline(m[2])}</h${n}>`; continue; }
    if ((m = l.match(/^&gt;\s?(.*)$/))) { flushP(); flushL(); out += `<blockquote>${inline(m[1])}</blockquote>`; continue; }
    if ((m = l.match(/^[-*]\s+(.*)$/))) { flushP(); if (list !== 'ul') { flushL(); out += '<ul>'; list = 'ul'; } out += `<li>${inline(m[1])}</li>`; continue; }
    if ((m = l.match(/^\d+[.)]\s+(.*)$/))) { flushP(); if (list !== 'ol') { flushL(); out += '<ol>'; list = 'ol'; } out += `<li>${inline(m[1])}</li>`; continue; }
    flushL(); para.push(l);
  }
  if (code) out += '<pre class="code" dir="ltr"><code>' + code.join('\n') + '</code></pre>';
  flushP(); flushL(); flushT();
  return out;
}
export const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
