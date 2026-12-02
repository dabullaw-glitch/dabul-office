/* dabul: improvements to the "עורך דין מכירת דירה" page (page 3916), Yakir approved 2.12.2026.
   1. "לקוחות מספרים" was empty (the Trustindex widget never opened on this page): it now shows the office reviews
      carousel, the same one as on the home page.
   2. "עודכן לאחרונה" date under the author line, from the page's real last update.
   3. The description Google shows now starts with "עורך דין מכירת דירה" (set once in Yoast).
   The 4 new questions were added in Elementor (backup kept in _dabul_textbak). To undo: deactivate this snippet. */

add_filter('do_shortcode_tag', function ($out, $tag) {
	if (is_page(3916) && stripos($tag, 'trustindex') === 0 && function_exists('dabul_reviews_html')) return dabul_reviews_html();
	return $out;
}, 11, 2);

add_filter('elementor/widget/render_content', function ($content, $widget) {
	if (!is_page(3916) || $widget->get_id() !== '042f4d7') return $content;
	$d = get_the_modified_date('j בF Y', 3916);
	if (!$d) return $content;
	return $content . '<p class="dbl-upd" style="margin:4px 0 0;font-size:14px;color:#6b7280">עודכן לאחרונה: <time datetime="' . esc_attr(get_the_modified_date('c', 3916)) . '">' . esc_html($d) . '</time></p>';
}, 10, 2);

$dabul_sell_desc = 'עורך דין מכירת דירה: בדיקת הרישום ותכנון מס שבח לפני הפרסום, היטל השבחה, חוזה שמגן על התמורה, סילוק משכנתא ורישום בטאבו.';
// Yoast keeps its own copy of the description; these make sure Google and social previews get the new one
add_filter('wpseo_metadesc', function ($d) use ($dabul_sell_desc) { return is_page(3916) ? $dabul_sell_desc : $d; }, 99);
add_filter('wpseo_opengraph_desc', function ($d) use ($dabul_sell_desc) { return is_page(3916) ? $dabul_sell_desc : $d; }, 99);

add_action('init', function () use ($dabul_sell_desc) {
	if (get_option('dabul_sell_20261202') === '1') return;
	update_option('dabul_sell_20261202', '1', false);
	update_post_meta(3916, '_yoast_wpseo_metadesc', $dabul_sell_desc);
	// the page really changed today (4 new questions): its update date moves (direct, so the page content is not re-filtered)
	global $wpdb;
	$wpdb->update($wpdb->posts, array('post_modified' => current_time('mysql'), 'post_modified_gmt' => current_time('mysql', 1)), array('ID' => 3916));
	clean_post_cache(3916);
	if (function_exists('rocket_clean_post')) rocket_clean_post(3916);
}, 99);
