/*
 * dabul: one-time cache clear (29.11.2026)
 * Clears the saved (cached) copy of the testimonials page and the case stories page once,
 * so every visitor gets the new versions (40 reviews; cases by topic). Does nothing after the first run.
 */
add_action('init', function () {
	if (get_option('dabul_purged_20261129') === 'a') return;
	update_option('dabul_purged_20261129', 'a', false);
	if (function_exists('rocket_clean_post')) rocket_clean_post(62);
	if (function_exists('rocket_clean_files')) rocket_clean_files(array(home_url('/%d7%94%d7%9e%d7%9c%d7%a6%d7%95%d7%aa/'), home_url('/category/%d7%a1%d7%99%d7%a4%d7%95%d7%a8%d7%99-%d7%9e%d7%a7%d7%a8%d7%94/')));
}, 99);
