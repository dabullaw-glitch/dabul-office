/*
 * dabul: About v4 preview (29.11.2026)
 * Preview only. Changes nothing unless the address has ?dblprev=about4 on the About page (992).
 * Keeps the existing page as it is, adds a personal "נעים להכיר" section right after the top banner,
 * and hides the debts section (347ff4b6). noindex, not cached.
 */
if (!function_exists('dabul_ab4_block')) { function dabul_ab4_block($html, $cls) {
	$start = strpos($html, '<div class="elementor-element elementor-element-' . $cls . ' ');
	if ($start === false) return null;
	$depth = 0; $pos = $start; $len = strlen($html);
	while ($pos < $len && preg_match('#<(/?)div\b[^>]*>#i', $html, $m, PREG_OFFSET_CAPTURE, $pos)) {
		$depth += $m[1][0] === '/' ? -1 : 1;
		$pos = $m[0][1] + strlen($m[0][0]);
		if ($depth === 0) return array($start, $pos);
	}
	return null;
} }
if (!function_exists('dabul_ab4_html')) { function dabul_ab4_html() {
	return <<<'DBLAB4'
<style>
  .elementor-element-347ff4b6{display:none!important}
  #ab4{direction:rtl;font-family:"Noto Local",sans-serif;color:#141414;background:#fff;padding:84px 30px 90px}
  #ab4 *{box-sizing:border-box;font-family:inherit}
  #ab4 .in{max-width:1180px;margin:0 auto}
  #ab4 .hd{display:flex;align-items:center;justify-content:center;gap:34px;margin-bottom:54px}
  #ab4 .hd:before,#ab4 .hd:after{content:"";width:90px;height:1px;background:#d6b25e}
  #ab4 h2{margin:0;font-size:36px;font-weight:700;line-height:1.25;text-align:center}
  #ab4 .g{display:grid;grid-template-columns:minmax(0,1fr) 430px;gap:70px;align-items:center}
  #ab4 .tx p{margin:0 0 18px;font-size:18px;line-height:1.9;color:#54595f}
  #ab4 .tx p.ld{font-size:21px;line-height:1.75;color:#141414;font-weight:600}
  #ab4 .tx p b{color:#141414}
  #ab4 .sig{margin-top:6px;font-size:20px;font-weight:700;color:#a88a4c}
  #ab4 .sig span{display:block;margin-top:2px;font-size:15px;font-weight:400;color:#6a6f76}
  #ab4 .facts{display:flex;margin-top:34px;border-top:1px solid #ece7da;border-bottom:1px solid #ece7da}
  #ab4 .facts div{flex:1;padding:20px 14px;text-align:center}
  #ab4 .facts div+div{border-right:1px solid #ece7da}
  #ab4 .facts b{display:block;font-size:27px;font-weight:700;color:#141414;line-height:1.2}
  #ab4 .facts span{display:block;margin-top:6px;font-size:14.5px;line-height:1.45;color:#6a6f76}
  #ab4 .acts{display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin-top:30px}
  #ab4 .btn{display:inline-flex;align-items:center;background:#e7cd96;color:#141414!important;border-radius:6px;padding:14px 28px;font-size:16.5px;font-weight:600;text-decoration:none!important}
  #ab4 .lnk{color:#a88a4c!important;font-weight:700;font-size:16px;text-decoration:none!important}
  #ab4 .ph{position:relative}
  #ab4 .ph img{display:block;width:100%;height:560px;object-fit:cover;object-position:50% 18%;border-radius:10px}
  #ab4 .ph:before{content:"";position:absolute;top:22px;left:-22px;right:22px;bottom:-22px;border:1.5px solid #d6b25e;border-radius:10px;z-index:-1}
  #ab4 .ph{z-index:0}
  #ab4-prev{position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#141414;color:#e7cd96;text-align:center;font:600 15px/1.4 "Noto Local",sans-serif;padding:10px 14px;direction:rtl}
  @media (max-width:1024px){#ab4 .g{grid-template-columns:minmax(0,1fr) 340px;gap:44px}#ab4 .ph img{height:460px}}
  @media (max-width:767px){#ab4{padding:56px 18px 64px}#ab4 .hd{gap:14px;margin-bottom:30px}#ab4 .hd:before,#ab4 .hd:after{width:34px}#ab4 h2{font-size:26px}
    #ab4 .g{grid-template-columns:minmax(0,1fr);gap:40px}#ab4 .ph{order:-1;margin:0 0 0 18px}#ab4 .ph img{height:420px}
    #ab4 .tx p{font-size:16.5px}#ab4 .tx p.ld{font-size:18.5px}
    #ab4 .facts{flex-wrap:wrap}#ab4 .facts div{flex:1 1 50%}#ab4 .facts div:nth-child(3){border-right:0}#ab4 .facts div:nth-child(n+3){border-top:1px solid #ece7da}
    #ab4 .facts b{font-size:23px}#ab4 .btn{width:100%;justify-content:center}}
</style>
<section id="ab4"><div class="in">
  <div class="hd"><h2>נעים להכיר, עו״ד יקיר דבול</h2></div>
  <div class="g">
    <div class="tx">
      <p class="ld">אני עורך דין משנת 2021, ומלווה אנשים בעסקאות נדל״ן ובהליכים שקשורים לבית שלהם.</p>
      <p>המשרד שלי נמצא ברחוב רזיאל 1 בנתניה. אני עוסק בעיקר בדיני מקרקעין: <b>קנייה ומכירה של דירות, קנייה מקבלן, התחדשות עירונית, מיסוי מקרקעין, ירושות ורישום זכויות</b>. בכל שנה אני מלווה יותר ממאה עסקאות נדל״ן ברחבי השרון.</p>
      <p>מי שעובד איתי מדבר איתי ישירות, מהפגישה הראשונה ועד הרישום בטאבו. אפשר להיפגש במשרד, בבית או בזום, ובדרך כלל אני חוזר לפניות באותו יום.</p>
      <p>מעבר לעבודה במשרד, אני ממונה מטעם בית המשפט לרישום בתים משותפים, וחבר בחמש ועדות של לשכת עורכי הדין במחוז מרכז, ביניהן ועדת קניין ומקרקעין וועדת התחדשות עירונית.</p>
      <div class="sig">עו״ד יקיר דבול<span>יקיר דבול, משרד עורכי דין</span></div>
      <div class="facts">
        <div><b>2021</b><span>שנת קבלת רישיון עריכת הדין</span></div>
        <div><b>100+</b><span>עסקאות נדל״ן בשנה</span></div>
        <div><b>5</b><span>ועדות בלשכת עורכי הדין</span></div>
        <div><b>LB10</b><span>דירוג 2026 של המשרדים המובילים במקרקעין</span></div>
      </div>
      <div class="acts"><a class="btn" href="https://dabullaw.co.il/%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/">לתיאום שיחה ←</a><a class="lnk" href="https://dabullaw.co.il/%d7%aa%d7%a2%d7%95%d7%93%d7%95%d7%aa-%d7%95%d7%94%d7%a1%d7%9e%d7%9b%d7%95%d7%aa-%d7%a2%d7%95%d7%b4%d7%93-%d7%99%d7%a7%d7%99%d7%a8-%d7%93%d7%91%d7%95%d7%9c/">לתעודות ולהסמכות ←</a></div>
    </div>
    <div class="ph"><img src="https://dabullaw.co.il/wp-content/uploads/2026/10/yakir-dabul-about.webp" alt="עו״ד יקיר דבול, עורך דין מקרקעין בנתניה" width="841" height="1264"></div>
  </div>
</div></section>
<div id="ab4-prev">תצוגה מקדימה בלבד. העמוד הרגיל באתר לא השתנה.</div>
DBLAB4;
} }
add_action('template_redirect', function () {
	if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST) || !is_page(992)) return;
	$q = isset($_SERVER['QUERY_STRING']) ? $_SERVER['QUERY_STRING'] : '';
	if (strpos($q, 'dblprev=about4') === false) return;
	if (!defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
	ob_start(function ($html) {
		if (!is_string($html) || stripos($html, '<html') === false || strpos($html, 'id="ab4"') !== false) return $html;
		$b = dabul_ab4_block($html, '6f7001b9');
		if (!$b) return $html;
		$html = substr($html, 0, $b[1]) . dabul_ab4_html() . substr($html, $b[1]);
		return preg_replace('#<head([^>]*)>#i', '<head$1><meta name="robots" content="noindex,nofollow">', $html, 1);
	});
}, 9);
