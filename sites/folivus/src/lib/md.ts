// Markdown to HTML for guides, articles and court pages, with:
// - internal link placeholders from the writers: [[area:slug]], [[tool:slug]], [[article:slug]], [[court:slug]], [[page:key]]
//   (a site page from routes.ts, e.g. [[page:costs|כמה עולה עורך דין]]), optional |text
// - readable Hebrew ids on H2/H3 for the table of contents (from the heading text, unique per page)
// - external links open in a new tab with rel="noopener"; tables wrapped for horizontal scroll on phones
import { Marked } from 'marked';
import { areas, tools, articles, courts } from './data';
import { P, u, SEG } from '../config/routes';

export type Toc = { id: string; text: string; level: number }[];

/** HTML entities back to characters (marked escapes quotes in headings; the table of contents prints plain text) */
export const decode = (s: string) => String(s || '')
  .replace(/&#(\d+);/g, (_m, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_m, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

/** a readable anchor id from Hebrew text: words joined with hyphens, no punctuation (used for headings and glossary terms) */
export const anchor = (s: string) => decode(String(s || '').replace(/<[^>]+>/g, ''))
  .replace(/[\u05BE]/g, ' ').replace(/[^\u05D0-\u05EAa-zA-Z0-9\s-]/g, ' ').trim().split(/[\s-]+/).filter(Boolean).join('-').slice(0, 60).replace(/-+$/, '');
/** unique ids within one page: a repeated id gets -2, -3 ... */
export const uniqueIds = () => { const seen = new Map<string, number>(); return (base: string, fallback: string) => {
  const b = base || fallback; const k = (seen.get(b) || 0) + 1; seen.set(b, k); return k === 1 ? b : `${b}-${k}`;
}; };

/** anchors for the glossary terms (the same list on the glossary page, in its schema and in the site search) */
export const termIds = (terms: string[]) => { const uid = uniqueIds(); return terms.map((t, i) => uid(anchor(t), 't' + i)); };

/** drop one "## <title>" section (up to the next H2, a horizontal rule, or the end), e.g. the body's own FAQ when the
 *  front matter has faq and the page prints it as its own block */
export function dropSection(src: string, title: RegExp) {
  const lines = String(src || '').split('\n'); const out: string[] = []; let skip = false;
  for (const l of lines) {
    if (/^##\s/.test(l)) skip = title.test(l.replace(/^##\s+/, '').trim());
    else if (skip && /^(-{3,}|\*{3,}|_{3,})\s*$/.test(l)) skip = false;
    if (!skip) out.push(l);
  }
  return out.join('\n');
}

function resolve(kind: string, slug: string): { href: string; text: string } | null {
  if (kind === 'area') { const a = areas().find((x) => x.slug === slug || x.he === slug); return a ? { href: u(P.area(a.he)), text: a.title } : null; }
  if (kind === 'tool' && slug === 'find-lawyer') return { href: u(P.page('search')), text: 'חיפוש עורך דין לפי תחום ועיר' };
  if (kind === 'tool') { const t = tools().find((x) => x.slug === slug || x.he === slug); return t ? { href: u(P.tool(t.he)), text: t.name } : null; }
  if (kind === 'article') { const t = articles().find((x) => x.slug === slug || x.he === slug); return t ? { href: u(P.article(t.he)), text: t.title } : null; }
  if (kind === 'page') return (SEG as any)[slug] ? { href: u(P.page(slug as any)), text: '' } : null;
  if (kind === 'court') { const t = courts().find((x) => x.slug === slug || x.he === slug); return t ? { href: u(P.court(t.he)), text: t.name } : null; }
  return null;
}

export function placeholders(src: string) {
  return src.replace(/\[\[(area|tool|article|court|page):([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_m, k, s, text) => {
    const r = resolve(k, String(s).trim());
    const label = (text || r?.text || '').trim();
    return r ? `[${label}](${r.href})` : label; // unknown target: keep the words, drop the link
  });
}

// A short text with [[...]] placeholders (FAQ answers): `html` has the links, `text` is plain words (for JSON-LD).
export function inlineText(src: string): { html: string; text: string } {
  const md = placeholders(String(src || ''));
  const esc = (x: string) => x.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
  const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  const text = md.replace(LINK, '$1');
  let html = '', last = 0;
  for (const m of md.matchAll(LINK)) { html += esc(md.slice(last, m.index)) + `<a href="${esc(m[2])}">${esc(m[1])}</a>`; last = m.index! + m[0].length; }
  return { html: html + esc(md.slice(last)), text };
}

const SAFE_HREF = /^(https?:\/\/|\/|#|\.{0,2}\/|mailto:|tel:)|^[^:]*$/i;
const attr = (s: string) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

export function render(src: string, opts: { dropH1?: boolean } = {}) {
  const toc: Toc = [];
  let n = 0, tables = 0;
  const uid = uniqueIds();
  const m = new Marked({ gfm: true, breaks: false });
  m.use({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        if (depth === 1 && opts.dropH1 !== false) return '';
        const lvl = Math.max(2, depth);
        const plain = decode(text.replace(/<[^>]+>/g, ''));
        const id = uid(anchor(plain), 's' + ++n);
        if (lvl <= 3) toc.push({ id, text: plain, level: lvl });
        return `<h${lvl} id="${id}">${text}</h${lvl}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        // only web, site-relative, anchor, mail and phone addresses become links (never javascript: or data:)
        if (!SAFE_HREF.test(String(href || '').trim())) return text;
        const ext = /^https?:\/\//.test(href);
        return `<a href="${attr(href)}"${title ? ` title="${attr(title)}"` : ''}${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
      },
      // images (11.12.2026, admin panel uploads): only files from the site's own public storage, never another host
      image({ href, title, text }) {
        const h = String(href || '').trim();
        if (!/^https:\/\/[a-z0-9]+\.supabase\.co\/storage\/v1\/object\/public\/fol-public\/media\/[\w\-/.]+\.(png|jpe?g|webp)$/i.test(h)) return attr(text || '');
        return `<figure class="md-img"><img src="${attr(h)}" alt="${attr(text || '')}" loading="lazy" decoding="async" />${title ? `<figcaption>${attr(title)}</figcaption>` : ''}</figure>`;
      },
      // raw HTML inside the markdown is printed as text, never as markup (texts come from writers, automations and the
      // database; none of them needs HTML, and this keeps a bad row from putting a script on a page)
      html({ text }) { return attr(text); },
      table(token) {
        const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join('');
        const rows = token.rows.map((r) => '<tr>' + r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join('') + '</tr>').join('');
        const cap = token.header.map((c) => c.text).filter(Boolean).slice(0, 2).join(', ');
        return `<div class="tbl" role="region" aria-label="${'טבלה ' + ++tables + (cap ? ': ' + cap.replace(/["<>&]/g, '') : '')}" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      },
    },
  });
  const html = m.parse(placeholders(src || '')) as string;
  return { html, toc };
}

export const words = (s: string) => String(s || '').split(/\s+/).filter(Boolean).length;
export const readMinutes = (s: string) => Math.max(1, Math.round(words(s) / 200));

/** Glossary links (12.12.2026): the first time a glossary term that has its own page appears in running text, it links
 *  to that page. Only text outside links, headings, code, tables' heads and figures is touched; at most `max` links per
 *  page; a Hebrew prefix letter (ו, ה, ב, ל, מ, ש, כ) before the term is allowed. */
export function linkTerms(html: string, terms: { term: string; href: string; cls?: string }[], max = 8, self = ''): string {
  // 15.12.2026: also links to other pages of the site (areas, tools, guides; cls 'il'); one link per page address, never to the page itself
  const seenHref = new Set<string>([self].filter(Boolean));
  const list = terms.filter((t) => t.term.trim().length >= 3 && t.href !== self).sort((a, b) => b.term.length - a.term.length || (a.cls === 'ra' ? -1 : 0) - (b.cls === 'ra' ? -1 : 0))
    .filter((t, i, l) => l.findIndex((x) => x.term === t.term) === i);
  if (!list.length) return html;
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const used = new Set<string>(); let n = 0; let skip = 0;
  const SKIP = /^<(a|h[1-6]|code|pre|th|figcaption|script|style|button)\b/i, END = /^<\/(a|h[1-6]|code|pre|th|figcaption|script|style|button)>/i;
  return html.split(/(<[^>]+>)/g).map((part) => {
    if (part.startsWith('<')) { if (SKIP.test(part) && !part.endsWith('/>')) skip++; else if (END.test(part)) skip = Math.max(0, skip - 1); return part; }
    if (skip || n >= max || !part.trim()) return part;
    let out = part;
    for (const t of list) {
      if (n >= max || used.has(t.term) || seenHref.has(t.href)) continue;
      const re = new RegExp(`(^|[^\\u05D0-\\u05EAA-Za-z0-9])([והבלמשכ]{0,2})(${esc(t.term)})(?=$|[^\\u05D0-\\u05EAA-Za-z0-9])`);
      const m = out.match(re);
      if (!m || m.index == null) continue;
      // never inside a link we just added
      const before = out.slice(0, m.index);
      if ((before.match(/<a /g) || []).length > (before.match(/<\/a>/g) || []).length) continue;
      const at = m.index + m[1].length + m[2].length;
      out = out.slice(0, at) + `<a class="${t.cls || 'gl'}" href="${t.href}">${m[3]}</a>` + out.slice(at + m[3].length);
      used.add(t.term); seenHref.add(t.href); n++;
    }
    return out;
  }).join('');
}
