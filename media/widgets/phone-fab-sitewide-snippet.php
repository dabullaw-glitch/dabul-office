/* dabul: round phone button on every Hebrew page on phones (Yakir approved 30.11.2026: "מאשר" / "כן").
   Same round button as the home page (snippet 122): on phones the bottom bar (התקשרו עכשיו / תיאום ייעוץ, #dbl-cbar)
   is hidden and one round phone button sits at the bottom right. Computers do not change.
   Not on the home page (snippet 122 already does it) and not on the English (7006) and French (6999) pages,
   which keep their own buttons. To undo: deactivate this snippet. */
function dabul_fab_on() {
	if (is_admin() || is_front_page() || is_page(array(7006, 6999))) return false;
	return true;
}
add_action('wp_head', function () {
	if (!dabul_fab_on()) return;
	echo '<style id="dbl-pfab-all">#dbl-pfab{display:none}@media (max-width:767px){#dbl-cbar{display:none!important}'
		. '#dbl-pfab{display:flex;position:fixed;right:18px;bottom:22px;width:60px;height:60px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#22325a,#0f1a33 72%);border:2px solid #C5A25A;box-shadow:0 0 0 6px rgba(197,162,90,.18),0 10px 26px rgba(0,0,0,.5);align-items:center;justify-content:center;z-index:99990}'
		. '#dbl-pfab svg{display:block}}</style>' . "\n";
}, 99);
add_action('wp_footer', function () {
	if (!dabul_fab_on()) return;
	echo '<a id="dbl-pfab" href="tel:098613413" aria-label="התקשרו למשרד 09-8613413"><svg width="28" height="28" viewBox="2.65 1.35 19 19" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3.5 5.5a2 2 0 0 1 2-2z"/><path d="M14.5 3.2a6.5 6.5 0 0 1 6.3 6.3"/><path d="M14.3 6.4a3.4 3.4 0 0 1 3.3 3.3"/></svg></a>' . "\n";
}, 99);
// once: WP Rocket's saved pages are renewed so the button (and the image descriptions of snippet 148) show everywhere
add_action('init', function () {
	if (get_option('dabul_fab_purged') === '20261130' || !function_exists('rocket_clean_domain')) return;
	update_option('dabul_fab_purged', '20261130', false);
	rocket_clean_domain();
}, 99);
