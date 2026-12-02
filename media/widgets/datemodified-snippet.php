/*
 * dabul: date modified for AI crawlers (02.12.2026, approved by Yakir)
 * Adds dateModified to the page schema where it is missing:
 *  - category / tag archives: the newest change among the posts listed there, or the newest post on the site
 *    (the "latest articles" block on every archive), whichever is later; also og:updated_time.
 *  - single pages (calculators, video pages ...): the page's own last modified time.
 * Nothing visible changes on the site.
 */
function dabul_dm_archive_ts() {
	static $ts = null;
	if ($ts !== null) return $ts;
	$ts = 0;
	$term = get_queried_object();
	if ($term && !empty($term->taxonomy)) {
		$q = get_posts(array('post_type' => 'post', 'post_status' => 'publish', 'numberposts' => 1, 'orderby' => 'modified', 'order' => 'DESC', 'fields' => 'ids', 'suppress_filters' => true,
			'tax_query' => array(array('taxonomy' => $term->taxonomy, 'field' => 'term_id', 'terms' => $term->term_id, 'include_children' => true))));
		if ($q) $ts = (int) get_post_modified_time('U', true, $q[0]);
	}
	$l = get_posts(array('post_type' => 'post', 'post_status' => 'publish', 'numberposts' => 1, 'orderby' => 'date', 'order' => 'DESC', 'fields' => 'ids', 'suppress_filters' => true));
	if ($l) $ts = max($ts, (int) get_post_time('U', true, $l[0]));
	return $ts;
}
add_filter('wpseo_schema_webpage', function ($d) {
	if (!is_array($d) || !empty($d['dateModified'])) return $d;
	if (is_category() || is_tag() || is_tax()) {
		$ts = dabul_dm_archive_ts();
		if ($ts) $d['dateModified'] = gmdate('c', $ts);
	} elseif (is_singular()) {
		$id = get_queried_object_id();
		if ($id) { $m = get_post_modified_time('c', true, $id); if ($m) $d['dateModified'] = $m; }
	}
	return $d;
}, 99);
add_action('wp_head', function () {
	if (!(is_category() || is_tag() || is_tax())) return;
	$ts = dabul_dm_archive_ts();
	if ($ts) echo '<meta property="og:updated_time" content="' . esc_attr(gmdate('c', $ts)) . '" />' . "\n";
}, 30);
