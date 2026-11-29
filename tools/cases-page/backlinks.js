// backlinks.js (29.11.2026): builds media/widgets/case-backlinks-snippet.php.
// On every page that a case links to, adds a short "סיפורי מקרה בנושא" box at the end of the content,
// with up to 3 cases that point to it (links back to the case on the cases page). Preview only: ?dblprev=caselinks.
const fs = require('fs');
const path = require('path');
const { U, L, C } = require('./cases-data.js');
const IMG = require('./images.js');
const PAGE = U + 'category/%d7%a1%d7%99%d7%a4%d7%95%d7%a8%d7%99-%d7%9e%d7%a7%d7%a8%d7%94/';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const map = {};
C.forEach((x, i) => {
  const key = decodeURIComponent(L[x.link][0]).replace(/^\/+|\/+$/g, '');
  (map[key] = map[key] || []).push({ r: !!x.r, t: x.t, tag: x.tag, img: IMG(x), h: x.r ? U + x.full : PAGE + '#case-' + (i + 1) });
});
const boxes = {};
for (const [k, list] of Object.entries(map)) {
  const pick = list.filter((c) => c.r).concat(list.filter((c) => !c.r)).slice(0, 3);
  const one = pick.length === 1 ? ' one' : '';
  boxes[k] = `<aside class="dcbl${one}" dir="rtl"><div class="hd"><h2>סיפורי מקרה בנושא</h2></div><div class="gr n${pick.length}">` +
    pick.map((c) => `<a class="cc" href="${esc(c.h)}"><span class="im"><img src="${esc(c.img)}" alt="" loading="lazy" width="768" height="420"></span><span class="bd"><span class="tp"><span class="tg">${esc(c.tag)}</span><span class="kd">${c.r ? 'מקרה מהמשרד' : 'מקרה להמחשה'}</span></span><span class="tt">${esc(c.t)}</span><span class="go">לקריאת המקרה ←</span></span></a>`).join('') +
    `</div><div class="ft"><a href="${PAGE}">לכל סיפורי המקרה, לפי נושאים ←</a></div></aside>`;
}
const css = '<style>.dcbl{margin:56px 0 16px;font-family:"Noto Local",sans-serif;color:#141414}.dcbl *{box-sizing:border-box}.dcbl .hd{display:flex;align-items:center;justify-content:center;gap:26px;margin-bottom:28px}.dcbl .hd:before,.dcbl .hd:after{content:"";width:70px;height:1px;background:#d6b25e}.dcbl h2{margin:0;font-size:28px;font-weight:700;line-height:1.3;text-align:center;color:#141414}.dcbl .gr{display:grid;gap:22px}.dcbl .gr.n2{grid-template-columns:repeat(2,minmax(0,1fr))}.dcbl .gr.n3{grid-template-columns:repeat(3,minmax(0,1fr))}.dcbl .cc{min-width:0;display:flex;flex-direction:column;background:#fff;border-top:4px solid #d6b25e;border-radius:14px;overflow:hidden;box-shadow:0 4px 20px rgba(20,20,40,.07);text-decoration:none!important;color:#141414!important;transition:box-shadow .25s,transform .25s}.dcbl .cc:hover{box-shadow:0 10px 30px rgba(20,20,40,.12);transform:translateY(-2px)}.dcbl .im{display:block;aspect-ratio:16/8.4;background:#efe9dc;overflow:hidden}.dcbl .im img{display:block;width:100%;height:100%;object-fit:cover;margin:0!important}.dcbl .bd{display:flex;flex-direction:column;gap:10px;padding:18px 22px 20px;flex:1}.dcbl .tp{display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px}.dcbl .tg{background:#f3ecdb;color:#6b5420;border-radius:20px;padding:4px 12px;font-size:13.5px;font-weight:700;white-space:nowrap}.dcbl .kd{font-size:13.5px;color:#7a7f86}.dcbl .tt{font-size:18px;font-weight:700;line-height:1.5}.dcbl .go{margin-top:auto;padding-top:4px;font-size:15px;font-weight:700;color:#a88a4c}.dcbl.one .cc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr)}.dcbl.one .im{aspect-ratio:auto;height:100%;min-height:200px}.dcbl.one .bd{padding:26px 30px;justify-content:center}.dcbl.one .tt{font-size:21px}.dcbl .ft{text-align:center;margin-top:24px}.dcbl .ft a{display:inline-flex;align-items:center;justify-content:center;background:#e7cd96;color:#141414!important;border-radius:6px;padding:13px 28px;font-size:16px;font-weight:600;text-decoration:none!important}@media (max-width:767px){.dcbl{margin-top:40px}.dcbl .hd{gap:12px;margin-bottom:20px}.dcbl .hd:before,.dcbl .hd:after{width:30px}.dcbl h2{font-size:23px}.dcbl .gr.n2,.dcbl .gr.n3{grid-template-columns:minmax(0,1fr)}.dcbl.one .cc{grid-template-columns:minmax(0,1fr)}.dcbl.one .im{aspect-ratio:16/8.4;min-height:0;height:auto}.dcbl.one .bd{padding:18px 20px 20px}.dcbl.one .tt{font-size:18px}.dcbl .ft a{width:100%}}</style>';
const json = JSON.stringify(boxes);
if (json.includes('DBLCBL')) throw new Error('marker clash');
const php = `/*
 * dabul: "סיפורי מקרה בנושא" boxes (29.11.2026). PREVIEW ONLY: works only with ?dblprev=caselinks.
 * Adds, at the end of the content of each page a case links to, a short box with up to 3 cases on that topic.
 * Built by tools/cases-page/backlinks.js from cases-data.js. ${Object.keys(boxes).length} pages.
 */
if (!function_exists('dabul_cbl_boxes')) { function dabul_cbl_boxes() {
	static $b = null;
	if ($b === null) $b = json_decode(<<<'DBLCBL'
${json}
DBLCBL, true);
	return is_array($b) ? $b : array();
} }
add_filter('the_content', function ($c) {
	static $done = false;
	if ($done || is_admin() || !is_singular() || !in_the_loop() || !is_main_query()) return $c;
	$q = isset($_SERVER['QUERY_STRING']) ? $_SERVER['QUERY_STRING'] : '';
	if (strpos($q, 'dblprev=caselinks') === false) return $c;
	$p = trim(rawurldecode((string) parse_url(isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '', PHP_URL_PATH)), '/');
	$b = dabul_cbl_boxes();
	if (!isset($b[$p])) return $c;
	$done = true;
	if (!defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
	return $c . '${css.replace(/'/g, "\\'")}' . $b[$p];
}, 30);
`;
fs.writeFileSync(path.join(__dirname, '../../media/widgets/case-backlinks-snippet.php'), php);
console.log('pages', Object.keys(boxes).length, Object.entries(map).map(([k, v]) => v.length + ' ' + k).slice(0, 50).join('\n'));
