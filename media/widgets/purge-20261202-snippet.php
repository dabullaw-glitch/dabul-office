/*
 * dabul: one-time cache clear (02.12.2026)
 * Clears the saved (cached) copy of the About page (992) once, so Google and visitors get the fixed
 * intro-video date (uploadDate with time and time zone). Does nothing after the first run.
 */
add_action('init', function () {
	if (get_option('dabul_purged_20261202') === 'a') return;
	update_option('dabul_purged_20261202', 'a', false);
	if (function_exists('rocket_clean_post')) rocket_clean_post(992);
}, 99);
