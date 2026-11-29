// backlinks.js (29.11.2026): builds media/widgets/case-backlinks-snippet.php.
// On every page that a case links to, adds a short "סיפורי מקרה בנושא" box at the end of the content,
// with up to 3 cases that point to it (links back to the case on the cases page). Preview only: ?dblprev=caselinks.
const fs = require('fs');
const path = require('path');
const { U, L, C } = require('./cases-data.js');
const PAGE = U + 'category/%d7%a1%d7%99%d7%a4%d7%95%d7%a8%d7%99-%d7%9e%d7%a7%d7%a8%d7%94/';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const map = {};
C.forEach((x, i) => {
  const key = decodeURIComponent(L[x.link][0]).replace(/^\/+|\/+$/g, '');
  (map[key] = map[key] || []).push({ r: !!x.r, t: x.t, tag: x.tag, h: x.r ? U + x.full : PAGE + '#case-' + (i + 1) });
});
const boxes = {};
for (const [k, list] of Object.entries(map)) {
  const pick = list.filter((c) => c.r).concat(list.filter((c) => !c.r)).slice(0, 3);
  boxes[k] = '<aside class="dcbl" dir="rtl"><h2>סיפורי מקרה בנושא</h2><ul>' + pick.map((c) => `<li><a href="${esc(c.h)}"><span>${esc(c.tag)}</span>${esc(c.t)}</a></li>`).join('') +
    `</ul><a class="all" href="${PAGE}">לכל סיפורי המקרה, לפי נושאים ←</a></aside>`;
}
const css = '<style>.dcbl{margin:40px 0 10px;padding:26px 28px 22px;background:#faf7ef;border-right:4px solid #d6b25e;border-radius:8px;font-family:"Noto Local",sans-serif}.dcbl h2{margin:0 0 12px;font-size:22px;font-weight:700;color:#141414}.dcbl ul{list-style:none;margin:0;padding:0}.dcbl li{border-bottom:1px solid #ece4cf}.dcbl li a{display:block;padding:11px 0;color:#141414;text-decoration:none;font-size:16.5px;font-weight:600;line-height:1.5}.dcbl li a:hover{color:#a88a4c}.dcbl li span{display:inline-block;margin-left:10px;font-size:13.5px;font-weight:700;color:#8a6d2c}.dcbl .all{display:inline-block;margin-top:14px;color:#8a6d2c;font-weight:700;text-decoration:none}</style>';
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
