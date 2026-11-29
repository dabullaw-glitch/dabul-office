/*
 * dabul: Reviews 40 preview (29.11.2026)
 * Preview only. Changes nothing unless the address has ?dblprev=rev40 on the testimonials page (62).
 * Shows 40 Google reviews with their text (the featured one above + 39 in the grid). The first 9 in the grid show,
 * and every press on "עוד ביקורות" opens 9 more until all are shown. All 40 texts are in the page HTML from the start,
 * so Google and AI engines read them, and they are also added to the page's structured data.
 * Reviews: real Google reviews of the office, read with the read-only function gbpreviews; text exactly as written.
 */
if (!function_exists('dabul_rev40_data')) { function dabul_rev40_data() {
	$json = <<<'DBLREV40'
__REVIEWS_JSON__
DBLREV40;
	$d = json_decode($json, true);
	return is_array($d) ? $d : array();
} }
if (!function_exists('dabul_rev40_grid')) { function dabul_rev40_grid($items) {
	$months = array('', 'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר');
	$colors = array('#1f3b6e', '#7a5c1e', '#2f6b55', '#3d5a80', '#8a4b2a', '#6b2f4f', '#5b3d7a', '#4a4e69', '#2b6777');
	$star = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L1.3 7.8l6.1-.7z"/></svg>';
	$stars = '<span class="dbw-st" role="img" aria-label="5 כוכבים מתוך 5">' . str_repeat($star, 5) . '</span>';
	$g = '<svg class="dbw-g" viewBox="0 0 48 48" role="img" aria-label="Google"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
	$h = '';
	foreach ($items as $i => $r) {
		$name = (string) $r['n'];
		$ini = function_exists('mb_substr') ? mb_strtoupper(mb_substr(trim($name), 0, 1)) : substr($name, 0, 1);
		$p = explode('-', (string) $r['d']);
		$when = (isset($p[1]) ? $months[intval($p[1])] . ' ' : '') . $p[0];
		$text = nl2br(esc_html((string) $r['t']));
		$h .= '<article class="dbw-rc' . ($i >= 9 ? ' dbw-x6' : '') . '"><header><span class="dbw-av" style="background:' . $colors[$i % count($colors)] . '" aria-hidden="true">' . esc_html($ini) . '</span><div><b>' . esc_html($name) . '</b><small>' . esc_html($when) . '</small></div>' . $g . '</header>' . $stars . '<p>' . $text . '</p><footer>ביקורת בגוגל</footer></article>';
	}
	return $h;
} }
add_action('template_redirect', function () {
	if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST) || !is_page(62)) return;
	$q = isset($_SERVER['QUERY_STRING']) ? $_SERVER['QUERY_STRING'] : '';
	if (strpos($q, 'dblprev=rev40') === false) return;
	if (!defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
	ob_start(function ($html) {
		if (!is_string($html) || stripos($html, '<html') === false || strpos($html, 'id="dbw-more40"') !== false) return $html;
		$items = dabul_rev40_data();
		if (count($items) < 10) return $html;
		$gs = strpos($html, '<div class="dbw-grid">');
		$ms = $gs === false ? false : strpos($html, '<div class="dbw-more">', $gs);
		$me = $ms === false ? false : strpos($html, '</div>', $ms);
		if ($gs === false || $ms === false || $me === false) return $html;
		$left = count($items) - 9;
		$grid = '<div class="dbw-grid" id="dbw-grid40">' . dabul_rev40_grid($items) . '</div>'
			. '<div class="dbw-more" id="dbw-more40"><button type="button" class="dbw-more40">עוד ביקורות <span>(' . $left . ')</span></button></div>'
			. '<style>.dbw-more40{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:50px;padding:0 30px;border-radius:999px;font-weight:800;font-size:16px;background:#fff;color:#101a33;border:1px solid #d9cba6;cursor:pointer;font-family:inherit}.dbw-more40:hover{border-color:#101a33}.dbw-more40 span{color:#a88a4c;font-weight:700}#dbw-more40[hidden]{display:none}</style>'
			. '<script>(function(){var b=document.querySelector(".dbw-more40");if(!b)return;b.addEventListener("click",function(){var h=document.querySelectorAll("#dbw-grid40 .dbw-rc.dbw-x6");for(var i=0;i<h.length&&i<9;i++)h[i].classList.remove("dbw-x6");var r=document.querySelectorAll("#dbw-grid40 .dbw-rc.dbw-x6").length;if(!r){document.getElementById("dbw-more40").hidden=true;}else{b.querySelector("span").textContent="("+r+")";}});})();</script>'
			. '<div id="dbw-prev" style="position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#141414;color:#e7cd96;text-align:center;font:600 15px/1.4 \'Noto Local\',sans-serif;padding:10px 14px;direction:rtl">תצוגה מקדימה בלבד. העמוד הרגיל באתר לא השתנה.</div>';
		$html = substr($html, 0, $gs) . $grid . substr($html, $me + 6);
		// the old "show all" checkbox is not needed any more
		$html = str_replace('<input type="checkbox" id="dbw-tg" class="dbw-tg" aria-label="הצגת עוד ביקורות">', '', $html);
		// structured data: the 40 reviews in the office's LegalService entry
		$html = preg_replace_callback('#<script type="application/ld\+json">(\{"@context":"https://schema.org","@type":"LegalService","@id":"https://dabullaw.co.il/\#legalservice".*?)</script>#s', function ($m) use ($items) {
			$ld = json_decode($m[1], true);
			if (!is_array($ld)) return $m[0];
			$rv = array();
			foreach ($items as $r) $rv[] = array('@type' => 'Review', 'author' => array('@type' => 'Person', 'name' => (string) $r['n']), 'datePublished' => (string) $r['d'], 'reviewBody' => (string) $r['t'], 'reviewRating' => array('@type' => 'Rating', 'ratingValue' => 5, 'bestRating' => 5, 'worstRating' => 1), 'publisher' => array('@type' => 'Organization', 'name' => 'Google'));
			$ld['review'] = $rv;
			return '<script type="application/ld+json">' . wp_json_encode($ld, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . '</script>';
		}, $html, 1);
		return preg_replace('#<head([^>]*)>#i', '<head$1><meta name="robots" content="noindex,nofollow">', $html, 1);
	});
}, 9);
