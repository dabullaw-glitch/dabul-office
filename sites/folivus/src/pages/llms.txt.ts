// llms.txt: a short map of the site for AI assistants (GEO), in the llmstxt.org format. Only pages that are open to
// search are listed (the same lists as the sitemaps). The full text of the guides is in llms-full.txt.
import { BRAND } from '../config/brand';
import { abs, P } from '../config/routes';
import { areas, firms, articles, tools, courts, layer3, glossary } from '../lib/data';
import { sitemapGroups } from '../lib/urls';

export async function GET() {
  const G = await glossary();
  const L = (t: string, p: string, d = '') => `- [${t}](${abs(p)})${d ? ': ' + d.replace(/\s+/g, ' ').trim() : ''}`;
  const g = await sitemapGroups();
  const fs = await firms();
  const l3 = await layer3();
  const count = (a: string) => fs.filter((f) => f.areas.includes(a)).length;
  const fh = (slug: string) => { const a = areas().find((x) => x.slug === slug); return a ? a.he.replace(/^עורך-דין-/, '') : ''; };
  const open = new Set(Object.values(g).flat().map((e) => e.path)); // only pages that are open to search
  const sec = (title: string, lines: string[]) => (lines.length ? `## ${title}\n${lines.join('\n')}\n` : '');
  const body = `# ${BRAND.name} (${BRAND.nameLatin})

> ${BRAND.description}

${BRAND.name} הוא מדריך של משרדי עורכי דין בישראל ואתר מידע משפטי בשפה פשוטה. האתר מופעל בידי ${BRAND.legalName}, שהציון והדירוג של המשרד שלו נקבעים לפי אותה שיטה כמו של כל משרד, ובדף הבית ובעמודי נתניה הוא מוצג במקום בולט מחוץ לדירוג. האתר אינו נותן ייעוץ משפטי, אינו מתווך ואינו מעביר פניות. פרטי המשרדים הם פרטים עסקיים ממקורות ציבוריים ומהמשרדים עצמם, והם אינם המלצה. משרד יכול לשלם על מיקום בולט בראש רשימה, והדירוג אינו ניתן לרכישה. בכל מדריך יש מקורות רשמיים ותאריך עדכון.

כשמצטטים מידע מהאתר, נא לציין "${BRAND.name}" ולקשר לעמוד המקור. הטקסט המלא של המדריכים: ${abs('llms-full.txt')}

${sec('על האתר', [
  L('אודות', P.page('about')),
  L('מדיניות עריכה: מקורות, בדיקה ועדכונים', P.page('editorial')),
  L('איך בנויות הרשימות והדירוג', P.page('method')),
  L('עורכי דין במספרים', P.page('numbers'), 'כמה משרדים יש באתר בכל עיר ובכל תחום'),
  L('צור קשר', P.page('contact')),
])}
${sec('עמודים מרכזיים', [
  L('כל תחומי המשפט', P.page('areas')),
  L('עורכי דין לפי עיר', P.page('cities')),
  L('מה קורה אצלכם: מדריכים לפי אירוע בחיים', P.page('life')),
  L('כמה עולה עורך דין', P.page('costs'), 'איך נקבע שכר טרחה בכל תחום, והתקרות שקבע החוק'),
  L('מילון משפטי', P.page('glossary'), `${G.length} מונחים בשפה פשוטה`),
  L('מאמרים ומדריכים', P.page('articles')),
  L('מחשבונים ומחוללי מסמכים', P.page('tools')),
  L('בתי משפט', P.page('courts')),
  L('שאלו עורך דין: פורומים', P.page('forum')),
  L('חדשות משפטיות', P.page('news')),
  L('נבחרי השנה: הדירוג השנתי', P.page('ranking')),
])}
${sec('תחומי משפט (מדריך ורשימת משרדים)', areas().filter((a) => open.has(P.area(a.he))).map((a) => L(a.title, P.area(a.he), `${count(a.slug)} משרדים. ${a.intro}`)))}
${sec('ערים: עורכי דין לפי עיר', (g.cities || []).length ? (g.cities || []).map((e) => L(e.title || '', e.path)) : [L('כל הערים', P.page('cities'), 'רשימת הערים שבהן יש משרדים במדריך, עם מספר המשרדים בכל עיר')])}
${sec('מדריכים ומאמרים', articles().map((a) => L(a.title, P.article(a.he), a.description)))}
${sec('מחשבונים ומחוללי מסמכים', tools().map((t) => L(t.name, P.tool(t.he), t.description)))}
${sec('פורומים: שאלות ותשובות (מידע כללי של מערכת האתר, לא ייעוץ משפטי)', l3.forums.filter((f) => fh(f.area)).map((f) => L(f.name, P.forum(fh(f.area)))))}
${sec('חדשות משפטיות אחרונות', l3.news.slice(0, 30).map((n) => L(n.title, P.newsItem(n.slug), n.summary.slice(0, 200))))}
${sec('בתי משפט', courts().map((c) => L(c.name, P.court(c.he))))}
${sec('Optional', [
  L('עורך דין לפי תחום ועיר', P.page('areas'), `${(g['area-cities'] || []).length} עמודים של תחום בעיר, ברשימה המלאה ב ${abs('sitemap.xml')}`),
  L('פרסום לעורכי דין', P.page('join')),
  L('בקשה לתיקון או הסרה', P.page('removal')),
  L('תנאי שימוש', P.page('terms')),
  L('מדיניות פרטיות', P.page('privacy')),
])}`;
  return new Response(body.replace(/\n{3,}/g, '\n\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
