/*
 * dabul: one-time cache clear (02.12.2026, b)
 * Clears the cached copies of the category archives (with their pages), the calculators and the video pages once,
 * so the new dateModified shows to crawlers. Does nothing after the first run.
 */
add_action('init', function () {
	if (get_option('dabul_purged_20261202b') === 'a') return;
	update_option('dabul_purged_20261202b', 'a', false);
	if (!function_exists('rocket_clean_files')) return;
	$u = array(home_url('/calculators/'), home_url('/סרטונים/'));
	foreach (get_categories(array('hide_empty' => false)) as $c) $u[] = get_category_link($c->term_id);
	rocket_clean_files($u);
}, 99);
