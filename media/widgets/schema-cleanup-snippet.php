/*
 * dabul: structured data cleanup (approved by Yakir 29.11.2026, after the site-wide scan)
 * Front end only, nothing visible changes. Works on the finished page, on the JSON-LD blocks only:
 * 1. Articles whose text carries its own JSON-LD block (the SEO article template): that inner block repeated the article
 *    ("Article", without image or date) and added a second breadcrumb trail ("BreadcrumbList"). Both are already in the
 *    main Yoast block, complete. They are removed from the inner block only; its questions (FAQPage), steps (HowTo) and
 *    glossary (DefinedTermSet) stay as they are. Removed only when the main block has its own Article / breadcrumb.
 * 2. A page with two FAQPage blocks keeps the first one only (the one in the page head, with the questions the page shows).
 * 3. Inside any FAQPage, a question that appears twice is kept once.
 * A block that does not parse is left untouched. To undo: deactivate this snippet.
 */
if (!function_exists('dabul_sc_types')) { function dabul_sc_types($n) {
	if (!is_array($n) || !isset($n['@type'])) return array();
	return is_array($n['@type']) ? $n['@type'] : array($n['@type']);
} }
if (!function_exists('dabul_sc_clean')) { function dabul_sc_clean($html) {
	if (!preg_match_all('#<script([^>]*)type="application/ld\+json"([^>]*)>(.*?)</script>#s', $html, $m, PREG_OFFSET_CAPTURE)) return $html;
	$main = array('Article' => false, 'BreadcrumbList' => false);
	foreach ($m[0] as $i => $all) {
		if (strpos($m[1][$i][0] . $m[2][$i][0], 'yoast-schema-graph') === false) continue;
		$j = json_decode($m[3][$i][0], true);
		$g = is_array($j) && isset($j['@graph']) ? $j['@graph'] : array($j);
		foreach ($g as $n) foreach (dabul_sc_types($n) as $t) {
			if (in_array($t, array('Article', 'BlogPosting', 'NewsArticle'), true) && empty($n['url'])) $main['Article'] = true;
			if (in_array($t, array('Article', 'BlogPosting'), true)) $main['Article'] = true;
			if ($t === 'BreadcrumbList') $main['BreadcrumbList'] = true;
		}
	}
	$seenFaq = false;
	$out = $html; $shift = 0;
	foreach ($m[0] as $i => $all) {
		$attrs = $m[1][$i][0] . $m[2][$i][0];
		$raw = $m[3][$i][0];
		if (stripos($raw, 'FAQPage') === false && strpos($attrs, 'yoast-schema-graph') !== false) continue;
		$j = json_decode($raw, true);
		if (!is_array($j)) continue;
		$isYoast = strpos($attrs, 'yoast-schema-graph') !== false;
		$hasGraph = isset($j['@graph']) && is_array($j['@graph']);
		$nodes = $hasGraph ? $j['@graph'] : array($j);
		$keep = array(); $changed = false;
		foreach ($nodes as $n) {
			$t = dabul_sc_types($n);
			if (!$isYoast && $main['Article'] && array_intersect($t, array('Article', 'BlogPosting'))) { $changed = true; continue; }
			if (!$isYoast && $main['BreadcrumbList'] && in_array('BreadcrumbList', $t, true)) { $changed = true; continue; }
			if (in_array('FAQPage', $t, true)) {
				if ($seenFaq) { $changed = true; continue; }
				$seenFaq = true;
				if (isset($n['mainEntity']) && is_array($n['mainEntity'])) {
					$names = array(); $qs = array();
					foreach ($n['mainEntity'] as $q) { $k = is_array($q) && isset($q['name']) ? trim(preg_replace('/\s+/u', ' ', str_replace(array('–', '—'), '-', (string) $q['name']))) : null; if ($k !== null && isset($names[$k])) { $changed = true; continue; } if ($k !== null) $names[$k] = 1; $qs[] = $q; }
					$n['mainEntity'] = $qs;
				}
			}
			$keep[] = $n;
		}
		if (!$changed) continue;
		if (!$keep) $new = '';
		else {
			if ($hasGraph) { $j['@graph'] = array_values($keep); $data = $j; }
			else { $data = $keep[0]; }
			$new = '<script' . $m[1][$i][0] . 'type="application/ld+json"' . $m[2][$i][0] . '>' . wp_json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . '</script>';
		}
		$pos = $all[1] + $shift;
		$out = substr($out, 0, $pos) . $new . substr($out, $pos + strlen($all[0]));
		$shift += strlen($new) - strlen($all[0]);
	}
	return $out;
} }
add_action('template_redirect', function () {
	if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST) || is_feed()) return;
	ob_start(function ($html) {
		if (!is_string($html) || stripos($html, '<html') === false || stripos($html, 'application/ld+json') === false) return $html;
		return dabul_sc_clean($html);
	});
}, 1);
