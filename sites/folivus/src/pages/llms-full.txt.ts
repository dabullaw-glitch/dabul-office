// llms-full.txt: the full text of the published guides and articles, the glossary and the key facts about the site,
// in plain Markdown, for AI assistants that read a whole site at once (GEO). Only published (non-draft) content is
// included in a live build, the same as the pages themselves. Links are absolute.
import { BRAND } from '../config/brand';
import { abs, P } from '../config/routes';
import { areas, articles, tools, courts, isoDate, glossary } from '../lib/data';

// writers' link placeholders ([[area:slug|text]] and friends) become absolute Markdown links
function links(src: string) {
  return src.replace(/\[\[(area|tool|article|court):([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_m, k: string, s: string, text?: string) => {
    s = s.trim();
    const hit = k === 'area' ? areas().find((x) => x.slug === s || x.he === s) : k === 'tool' ? tools().find((x) => x.slug === s || x.he === s)
      : k === 'article' ? articles().find((x) => x.slug === s || x.he === s) : courts().find((x) => x.slug === s || x.he === s);
    if (!hit) return (text || '').trim();
    const path = k === 'area' ? P.area((hit as any).he) : k === 'tool' ? P.tool((hit as any).he) : k === 'article' ? P.article((hit as any).he) : P.court((hit as any).he);
    const label = (text || (hit as any).title || (hit as any).name || '').trim();
    return `[${label}](${abs(path)})`;
  });
}
// the page's own H1 is printed above, so a leading "# " line in the source is dropped; other headings move down one level
const body = (md: string) => links(md).replace(/^\s*#\s.*\n/, '').replace(/^(#{1,5})\s/gm, '#$1 ').trim();
const srcList = (s: { title: string; url: string }[]) => (s.length ? '\n\nמקורות:\n' + s.map((x) => `- [${x.title}](${x.url})`).join('\n') : '');
// the FAQ is printed once: skip the list when the text already has its own FAQ section
const hasFaq = (md: string) => /^#{1,4}\s*שאלות נפוצות/m.test(md);
const faqList = (f: { q: string; a: string }[], md = '') => (f.length && !hasFaq(md) ? '\n\n### שאלות נפוצות\n' + f.map((x) => `**${x.q}**\n${x.a}`).join('\n\n') : '');

export async function GET() {
  const G = await glossary();
  const parts: string[] = [];
  parts.push(`# ${BRAND.name} (${BRAND.nameLatin}): הטקסט המלא

> ${BRAND.description}

${BRAND.name} הוא מדריך של משרדי עורכי דין בישראל ואתר מידע משפטי בשפה פשוטה. האתר מופעל בידי ${BRAND.legalName}, שהציון והדירוג של המשרד שלו נקבעים לפי אותה שיטה כמו של כל משרד, ובדף הבית ובעמודי נתניה הוא מוצג במקום בולט מחוץ לדירוג. האתר אינו נותן ייעוץ משפטי. המידע כללי, ובכל מדריך יש מקורות רשמיים ותאריך עדכון. כשמצטטים, נא לציין "${BRAND.name}" ולקשר לעמוד המקור.
מפת האתר המקוצרת: ${abs('llms.txt')}`);

  for (const a of areas()) {
    if (!a.guide) continue;
    parts.push(`## ${a.guide.seoTitle || a.title}
כתובת: ${abs(P.area(a.he))}${a.guide.updated ? `\nעודכן: ${isoDate(a.guide.updated)}` : ''}

${body(a.guide.body)}${faqList(a.guide.faq, a.guide.body)}${srcList(a.guide.sources)}`);
  }
  for (const a of articles()) {
    parts.push(`## ${a.title}
כתובת: ${abs(P.article(a.he))}${a.updated || a.published ? `\nעודכן: ${isoDate(a.updated || a.published)}` : ''}

${a.description}

${body(a.body)}${faqList(a.faq, a.body)}${srcList(a.sources)}`);
  }
  parts.push(`## מילון משפטי
כתובת: ${abs(P.page('glossary'))}

${G.map((g) => { const a = areas().find((x) => x.slug === g.area); return `**${g.term}**: ${g.def}${g.page ? ` (הסבר מלא: ${abs(P.term(g.slug))})` : ''}${a ? ` (${a.title}: ${abs(P.area(a.he))})` : ''}`; }).join('\n\n')}`);
  parts.push(`## מחשבונים ומחוללי מסמכים
${tools().map((t) => `- [${t.name}](${abs(P.tool(t.he))}): ${t.description.replace(/\s+/g, ' ').trim()}`).join('\n')}`);

  return new Response(parts.join('\n\n---\n\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
