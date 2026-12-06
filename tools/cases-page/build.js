// build.js (29.11.2026): builds the "סיפורי מקרה" page HTML (cases3) from cases-data.js + extra.js,
// and writes the preview snippet media/widgets/cases-v3-preview-snippet.php (only with ?dblprev=cases3).
const fs = require('fs');
const path = require('path');
const { U, L, S, C } = require('./cases-data.js');
const X = require('./extra.js');
const IMG = require('./images.js');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const CONTACT = U + '%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/';
const link = (k) => `<a class="sv" href="${U}${L[k][0]}">${esc(L[k][1])} ←</a>`;
const cid = (x) => 'case-' + (C.indexOf(x) + 1);
const card = (x) => `<article class="cc${x.r ? ' real' : ''}" id="${cid(x)}">
  <a class="im" href="${x.r ? U + x.full : U + L[x.link][0]}" tabindex="-1" aria-hidden="true"><img src="${IMG(x)}" alt="${esc(x.t).replace(/"/g, '&quot;')}" loading="lazy" width="768" height="420"></a>
  <div class="tp"><span class="tg">${esc(x.tag)}</span><span class="kd">${x.r ? 'מקרה מהמשרד' : 'מקרה להמחשה, לצורך למידה והבנה'}</span></div>
  <h3>${x.r ? `<a href="${U}${x.full}">${esc(x.t)}</a>` : esc(x.t)}</h3>
  ${x.p.map((t) => `<p>${esc(t)}</p>`).join('')}
  ${!x.r && X[x.t] ? `<p>${esc(X[x.t])}</p>` : ''}
  ${x.les ? `<p class="ls"><b>הלקח:</b> ${esc(x.les)}</p>` : ''}
  <div class="lk">${x.r ? `<a class="go" href="${U}${x.full}">לסיפור המלא ←</a>` : ''}${link(x.link)}</div>
  <div class="ask"><b>נתקלתם במצב דומה?</b> <a href="${CONTACT}">צרו איתנו קשר.</a></div>
</article>`;
const band = `<div class="band"><div><b>נתקלתם במצב דומה?</b><span>ספרו לנו מה קרה, ונבדוק איתכם מה האפשרויות. אפשר להיפגש במשרד בנתניה, בבית או בזום.</span></div><a href="${CONTACT}">לתיאום שיחת ייעוץ ←</a></div>`;
const secs = S.map(([k, name, sub], i) => {
  const list = C.filter((x) => x.s === k);
  return `<section class="sec" id="${k}" data-s="${k}"><div class="hd"><h2>${esc(name)}</h2><div class="sub">${esc(sub)} · ${list.length} מקרים</div><div class="dv"></div></div>
  <div class="gr">${list.map(card).join('')}</div></section>${i === 2 ? band : ''}`;
}).join('');
const tabs = [['all', 'הכל', C.length], ...S.map(([k, n]) => [k, n, C.filter((x) => x.s === k).length])]
  .map(([k, n, c], i) => `<a href="#${k === 'all' ? 'cases' : k}" data-f="${k}" aria-current="${i === 0}">${esc(n)}<i>${c}</i></a>`).join('');
const css = `<style>
.e-con:has(#dcs3){padding-top:0!important}
#dcs3{width:100%;max-width:100%;min-width:0;flex:1 1 100%;direction:rtl;font-family:"Noto Local",sans-serif;color:#141414;padding:0 24px 30px}#dcs3 *{box-sizing:border-box;font-family:inherit}
#dcs3 .wrap{max-width:1240px;margin:0 auto}
#dcs3 .bar{position:relative;z-index:2;margin-top:-34px;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(20,20,40,.08);padding:26px 34px 0}
#dcs3 .intro{text-align:center;font-size:17.5px;line-height:1.8;color:#54595f;margin:0 auto 18px;max-width:860px}
#dcs3 .intro b{color:#141414}
#dcs3 .fl{display:flex;justify-content:center;flex-wrap:wrap;gap:0 30px;border-top:1px solid #efe9dc}
#dcs3 .fl a{display:inline-block;text-decoration:none!important;background:none;border:0;padding:16px 2px 14px;font-size:16.5px;font-weight:600;color:#54595f;cursor:pointer;border-bottom:3px solid transparent;white-space:nowrap}
#dcs3 .fl a i{font-style:normal;font-size:13px;color:#a88a4c;margin-right:6px}
#dcs3 .fl a:hover{color:#141414}
#dcs3 .fl a[aria-current=true]{color:#141414;border-bottom-color:#d6b25e}
#dcs3 .sec{padding-top:64px;scroll-margin-top:90px}
#dcs3 .hd{text-align:center}
#dcs3 h2{margin:0;font-size:38px;font-weight:700;line-height:1.2}
#dcs3 .sub{margin-top:8px;font-size:17px;color:#a88a4c}
#dcs3 .dv{position:relative;width:200px;height:1px;background:#a8a8a8;margin:20px auto 0}#dcs3 .dv:after{content:"";position:absolute;left:50%;top:-1px;width:44px;height:3px;margin-left:-22px;background:#d6b25e}
#dcs3 .gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px;margin-top:38px}
#dcs3 .cc{min-width:0;display:flex;flex-direction:column;background:#fff;border-top:4px solid #d6b25e;border-radius:14px;padding:28px 30px 22px;overflow:hidden;box-shadow:0 4px 20px rgba(20,20,40,.06)}
#dcs3 .im{display:block;margin:-28px -30px 20px;border-radius:12px 12px 0 0;overflow:hidden;aspect-ratio:16/8.4;background:#efe9dc}#dcs3 .im img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .4s}#dcs3 .cc:hover .im img{transform:scale(1.03)}
#dcs3 .tp{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
#dcs3 .tg{background:#f3ecdb;color:#6b5420;border-radius:20px;padding:5px 14px;font-size:14px;font-weight:700}
#dcs3 .kd{font-size:13px;color:#8a8d93}
#dcs3 .real .kd{color:#a88a4c;font-weight:700}
#dcs3 h3{margin:16px 0 4px;font-size:23px;font-weight:700;line-height:1.4}#dcs3 h3 a{color:#141414!important;text-decoration:none!important}
#dcs3 .cc p{margin:12px 0 0;font-size:16.5px;line-height:1.85;color:#54595f}
#dcs3 .cc p.ls{color:#141414;background:#faf7ef;border-right:3px solid #d6b25e;padding:12px 14px;border-radius:2px}
#dcs3 .lk{margin-top:auto;padding-top:18px;display:flex;flex-direction:column;gap:8px}
#dcs3 .go{align-self:flex-start;background:#e7cd96;color:#141414!important;border-radius:6px;padding:9px 18px;font-weight:700;font-size:15px;text-decoration:none!important}
#dcs3 .sv{color:#8a6d2f!important;font-weight:700;font-size:15.5px;text-decoration:none!important}
#dcs3 .sv:hover{text-decoration:underline!important}
#dcs3 .ask{margin-top:16px;padding-top:14px;border-top:1px solid #efe9dc;font-size:15.5px}
#dcs3 .ask a{color:#8a6d2f!important;font-weight:700;text-decoration:none!important}
#dcs3 .band{margin-top:64px;background:#141414;border-radius:14px;padding:32px 44px;display:flex;align-items:center;justify-content:space-between;gap:24px;color:#fff}
#dcs3 .band b{display:block;font-size:27px;color:#e7cd96}#dcs3 .band span{display:block;margin-top:6px;font-size:16.5px;line-height:1.6;color:#cfccc6}
#dcs3 .band a{flex:0 0 auto;background:#e7cd96;color:#141414!important;border-radius:6px;padding:14px 30px;font-size:16.5px;font-weight:600;text-decoration:none!important}
#dcs3 .end{margin-top:70px;background:#fff;border:1px solid #ece7da;border-radius:14px;padding:40px 44px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:30px;align-items:center}
#dcs3 .end h2{font-size:32px}#dcs3 .end p{margin:10px 0 0;font-size:17px;line-height:1.8;color:#54595f}
#dcs3 .end .acts{display:flex;flex-direction:column;gap:10px;min-width:250px}
#dcs3 .end .b1{background:#e7cd96;color:#141414!important;border-radius:6px;padding:14px 26px;font-size:16.5px;font-weight:600;text-decoration:none!important;text-align:center}
#dcs3 .end .b2{border:1.5px solid #d6b25e;color:#141414!important;border-radius:6px;padding:12px 26px;font-size:16.5px;font-weight:600;text-decoration:none!important;text-align:center;direction:ltr}
#dcs3 .nt{text-align:center;font-size:13.5px;line-height:1.7;color:#8a8d93;margin:30px auto 0;max-width:900px}
@media (max-width:767px){#dcs3{padding:0 4px 20px}#dcs3 .bar{margin-top:-24px;padding:18px 14px 0}#dcs3 .intro{font-size:15.5px}
 #dcs3 .fl{justify-content:flex-start;flex-wrap:nowrap;overflow-x:auto;gap:22px;scrollbar-width:none}#dcs3 .fl::-webkit-scrollbar{display:none}#dcs3 .fl a{display:inline-block;text-decoration:none!important;font-size:15.5px}
 #dcs3 .sec{padding-top:46px}#dcs3 h2{font-size:28px}#dcs3 .sub{font-size:15.5px}
 #dcs3 .gr{grid-template-columns:minmax(0,1fr);gap:18px;margin:26px -6px 0}#dcs3 .cc{padding:20px 16px 16px}#dcs3 .im{margin:-20px -16px 14px}#dcs3 h3{font-size:20px}#dcs3 .cc p{font-size:15.5px}
 #dcs3 .band{flex-direction:column;align-items:stretch;text-align:center;padding:26px 20px;margin-top:46px}#dcs3 .band a{text-align:center}
 #dcs3 .end{grid-template-columns:minmax(0,1fr);padding:28px 20px;margin-top:50px;text-align:center}#dcs3 .end h2{font-size:26px}#dcs3 .end .acts{min-width:0}}
</style>`;
const PAGE = U + 'category/%d7%a1%d7%99%d7%a4%d7%95%d7%a8%d7%99-%d7%9e%d7%a7%d7%a8%d7%94/';
const ld = { '@context': 'https://schema.org', '@type': 'ItemList', '@id': PAGE + '#cases', name: 'סיפורי מקרה בנדל״ן: מצבים נפוצים בעסקאות מקרקעין', description: 'מקרים שמסבירים מצבים שחוזרים בעסקאות נדל״ן, מסודרים לפי נושאים: קניית דירה, מכירת דירה, קנייה מקבלן, מיסוי מקרקעין, ירושה ופירוק שיתוף, התחדשות עירונית, שכירות, וחובות והוצאה לפועל.', numberOfItems: C.length,
  itemListElement: C.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: x.r ? U + x.full : PAGE + '#case-' + (i + 1), name: x.t, item: { '@type': 'Article', headline: x.t, about: S.find((z) => z[0] === x.s)[1], keywords: x.tag, inLanguage: 'he', author: { '@type': 'Person', name: 'עו״ד יקיר דבול', url: U + '%d7%90%d7%95%d7%93%d7%95%d7%aa-%d7%94%d7%9e%d7%a9%d7%a8%d7%93/' }, image: IMG(x), url: x.r ? U + x.full : PAGE + '#case-' + (i + 1) } })) };
const ldTag = '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>';
const html = ldTag + css + `<div id="dcs3"><div class="wrap" id="cases">
<div class="bar"><p class="intro">כאן תמצאו מקרים שמסבירים מצבים שחוזרים בעסקאות נדל״ן: מה קרה, מה בודקים, ומה כדאי לדעת לפני שחותמים. המקרים מסודרים לפי נושאים.</p>
<nav class="fl" aria-label="נושאים">${tabs}</nav></div>
${secs}
<div class="end"><div><h2>רוצים שנבדוק את המקרה שלכם?</h2><p>ספרו לנו בכמה מילים מה קורה. עו״ד יקיר דבול חוזר לפניות בדרך כלל באותו יום, ואפשר להיפגש במשרד ברחוב רזיאל 1 בנתניה, בבית או בזום.</p></div>
<div class="acts"><a class="b1" href="${CONTACT}">לתיאום שיחת ייעוץ ←</a><a class="b2" href="tel:098613413">09-8613413</a></div></div>
</div></div>`;
const js = `<script>(function(){var B=document.querySelectorAll('#dcs3 .fl a'),S=document.querySelectorAll('#dcs3 .sec'),N=document.querySelector('#dcs3 .band');
function show(f){for(var j=0;j<B.length;j++)B[j].setAttribute('aria-current',B[j].getAttribute('data-f')===f?'true':'false');for(var k=0;k<S.length;k++)S[k].hidden=f!=='all'&&S[k].getAttribute('data-s')!==f;if(N)N.hidden=f!=='all';}
for(var i=0;i<B.length;i++){B[i].addEventListener('click',function(e){e.preventDefault();var f=this.getAttribute('data-f');show(f);try{history.replaceState(null,'',f==='all'?location.pathname+location.search:'#'+f);}catch(x){}var t=document.getElementById(f==='all'?'cases':f);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});}
var h=(location.hash||'').slice(1);if(h&&document.getElementById(h)&&document.querySelector('#dcs3 .sec#'+h)){show(h);}else if(/^case-\d+$/.test(h)){show('all');}})();</script>`;
const prevbar = '<div id="dcs3-prev" style="position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#141414;color:#e7cd96;text-align:center;font:600 15px/1.4 \'Noto Local\',sans-serif;padding:10px 14px;direction:rtl">תצוגה מקדימה בלבד. העמוד הרגיל באתר לא השתנה.</div>';
const page = html + prevbar + js;
if (page.includes('DBLCS3')) throw new Error('marker clash');
fs.writeFileSync(path.join(__dirname, 'cases3.html'), page);
const php = `/*
 * dabul: Case stories v4 preview (29.11.2026)
 * Preview only. Changes nothing unless the address has ?dblprev=cases3 on the case stories category (id 119).
 * Replaces the posts grid (Elementor loop widget aaa0b77) with the v4 page: cases by topic. noindex, not cached.
 * Built by tools/cases-page/build.js from cases-data.js and extra.js.
 */
if (!function_exists('dabul_cs3_block')) { function dabul_cs3_block($html, $cls) {
	$start = strpos($html, '<div class="elementor-element elementor-element-' . $cls . ' ');
	if ($start === false) return null;
	$depth = 0; $pos = $start; $len = strlen($html);
	while ($pos < $len && preg_match('#<(/?)div\\b[^>]*>#i', $html, $m, PREG_OFFSET_CAPTURE, $pos)) {
		$depth += $m[1][0] === '/' ? -1 : 1;
		$pos = $m[0][1] + strlen($m[0][0]);
		if ($depth === 0) return array($start, $pos);
	}
	return null;
} }
if (!function_exists('dabul_cs3_html')) { function dabul_cs3_html() {
	return <<<'DBLCS3'
${page}
DBLCS3;
} }
add_action('template_redirect', function () {
	if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST) || !is_category(119)) return;
	$q = isset($_SERVER['QUERY_STRING']) ? $_SERVER['QUERY_STRING'] : '';
	if (strpos($q, 'dblprev=cases3') === false) return;
	if (!defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
	ob_start(function ($html) {
		if (!is_string($html) || stripos($html, '<html') === false || strpos($html, 'id="dcs3"') !== false) return $html;
		$b = dabul_cs3_block($html, 'aaa0b77');
		if (!$b) return $html;
		$html = substr($html, 0, $b[0]) . dabul_cs3_html() . substr($html, $b[1]);
		return preg_replace('#<head([^>]*)>#i', '<head$1><meta name="robots" content="noindex,nofollow">', $html, 1);
	});
}, 9);
`;
fs.writeFileSync(path.join(__dirname, '../../media/widgets/cases-v3-preview-snippet.php'), php);

// LIVE version (approved by Yakir 29.11.2026): same page, for every visitor of the category's first page. No preview bar, no noindex.
const live = html + js;
const phpLive = `/*
 * dabul: Case stories page, live (approved 29.11.2026)
 * On the case stories category (id 119), first page only: replaces the posts grid (Elementor loop widget aaa0b77)
 * with the cases page sorted by topic, plus ItemList structured data. Everything else on the page stays as is.
 * Built by tools/cases-page/build.js. To undo: deactivate this snippet.
 */
if (!function_exists('dabul_csl_block')) { function dabul_csl_block($html, $cls) {
	$start = strpos($html, '<div class="elementor-element elementor-element-' . $cls . ' ');
	if ($start === false) return null;
	$depth = 0; $pos = $start; $len = strlen($html);
	while ($pos < $len && preg_match('#<(/?)div\\b[^>]*>#i', $html, $m, PREG_OFFSET_CAPTURE, $pos)) {
		$depth += $m[1][0] === '/' ? -1 : 1;
		$pos = $m[0][1] + strlen($m[0][0]);
		if ($depth === 0) return array($start, $pos);
	}
	return null;
} }
if (!function_exists('dabul_csl_html')) { function dabul_csl_html() {
	return <<<'DBLCSL'
${live}
DBLCSL;
} }
add_action('template_redirect', function () {
	if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST) || !is_category(119) || is_paged()) return;
	ob_start(function ($html) {
		if (!is_string($html) || stripos($html, '<html') === false || strpos($html, 'id="dcs3"') !== false) return $html;
		$b = dabul_csl_block($html, 'aaa0b77');
		if (!$b) return $html;
		return substr($html, 0, $b[0]) . dabul_csl_html() . substr($html, $b[1]);
	});
}, 8);
`;
if (live.includes('DBLCSL')) throw new Error('marker clash');
fs.writeFileSync(path.join(__dirname, '../../media/widgets/cases-live-snippet.php'), phpLive);
console.log('cards', C.length, 'html bytes', Buffer.byteLength(page));
