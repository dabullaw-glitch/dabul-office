/* dabul: category and tag pages in the same design as the "מידע משפטי" page (Yakir approved the sketch, 2.12.2026).
   Covers every category and tag archive except "סיפורי מקרה" (id 119) and "המשרד בתקשורת" (id 50), which have their own designs.
   Same look on desktop and mobile (the hub CSS already has the mobile rules).
   Needs the "about-hub" snippet (dabul_hub_css, dabul_hub_card, dabul_ah_icon, dabul_ah_wa).
   To undo: deactivate this snippet, the old archive pages come back as they were. */

function dabul_cat_ok() {
	if (is_admin() || wp_doing_ajax() || is_feed() || (defined('REST_REQUEST') && REST_REQUEST)) return false;
	if (!(is_category() || is_tag())) return false;
	if (is_category(array(119, 50))) return false; // case stories and press keep their own designs
	return function_exists('dabul_hub_css') && function_exists('dabul_hub_card');
}

function dabul_cat_sub($term, $n) {
	$cnt = $n === 1 ? 'מאמר אחד' : $n . ' מאמרים';
	$map = array(
		1  => 'מדריכים, הסברים וכלים בנושאי מקרקעין ונדל״ן, בשפה פשוטה. %s, מתעדכנים כל שבוע.',
		10 => 'מדריכים על קנייה ומכירה של דירות, בדיקות לפני עסקה, רישום בטאבו ומיסוי מקרקעין, בשפה פשוטה. %s, מתעדכנים כל שבוע.',
		12 => 'מדריכים לבעלי דירות בפינוי בינוי ובתמ״א 38: מה בודקים לפני שחותמים, מה כולל ההסכם מול היזם ומה קורה בכל שלב. %s בשפה פשוטה.',
		11 => 'מדריכים על צוואות, ירושות, ייפוי כוח מתמשך ואפוטרופסות, ומה קורה לדירה כשהיא עוברת במשפחה. %s בשפה פשוטה.',
		13 => 'מידע על הליכי הוצאה לפועל, חדלות פירעון והסדרי חובות, בשפה פשוטה. %s.',
	);
	if (is_category() && isset($map[(int) $term->term_id])) return sprintf($map[(int) $term->term_id], $cnt);
	$d = trim(wp_strip_all_tags(term_description($term->term_id, $term->taxonomy)));
	if ($d !== '') return $d;
	if (!$n) return 'עדיין אין מאמרים בנושא הזה.';
	return 'כל המאמרים שלנו בנושא ' . $term->name . ', בשפה פשוטה. ' . $cnt . '.';
}

function dabul_cat_html() {
	global $wp_query;
	$term  = get_queried_object();
	$hub   = get_permalink((int) get_option('page_for_posts'));
	$paged = max(1, (int) get_query_var('paged'));
	$n     = (int) $wp_query->found_posts;
	$name  = $term->name;
	$out   = '<style id="dbl-hub-css">' . dabul_hub_css() . '.dbl-hub .sub{max-width:720px}</style><div class="dbl-hub dbl-cat">';
	// hero: breadcrumb, title, one line about the topic, search, topic buttons
	$under = is_tag() || (is_category() && in_array(1, array_map('intval', get_ancestors((int) $term->term_id, 'category')), true));
	$crumb = '<a href="' . esc_url(home_url('/')) . '">דף הבית</a> / ' . ($under ? '<a href="' . esc_url($hub) . '">מידע משפטי</a> / ' : '');
	if (is_category() && $term->parent && (int) $term->parent !== 1) {
		$p = get_term((int) $term->parent, 'category');
		if ($p && !is_wp_error($p)) $crumb .= '<a href="' . esc_url(get_category_link($p)) . '">' . esc_html($p->name) . '</a> / ';
	}
	if ((int) $term->term_id === 1 && is_category()) $crumb = '<a href="' . esc_url(home_url('/')) . '">דף הבית</a> / ';
	$crumb .= esc_html($name);
	$out .= '<div class="hero"><div class="in"><div class="crumb">' . $crumb . '</div>';
	$out .= '<h1>' . esc_html($name) . ($paged > 1 ? ' <small>עמוד ' . $paged . '</small>' : '') . '</h1>';
	if ($paged === 1) $out .= '<p class="sub">' . esc_html(dabul_cat_sub($term, $n)) . '</p>';
	$out .= '<form class="search" role="search" method="get" action="' . esc_url($hub) . '"><label class="screen-reader-text" for="dbl-cat-q">חיפוש במידע המשפטי</label>'
		. '<input id="dbl-cat-q" type="search" name="q" placeholder="חיפוש: מס שבח, הערת אזהרה, פינוי בינוי..."><button type="submit">חיפוש</button></form>';
	$chips = array(10, 12, 11, 119);
	$cur = is_category() ? (int) $term->term_id : 0;
	$out .= '<nav class="chips" aria-label="נושאים"><a class="chip' . ($cur === 1 ? ' on' : '') . '" href="' . esc_url($hub) . '">כל המידע המשפטי</a>';
	if ($cur !== 1 && !in_array($cur, $chips, true)) $out .= '<a class="chip on" href="' . esc_url(get_term_link($term)) . '" aria-current="true">' . esc_html($name) . '</a>';
	foreach ($chips as $id) {
		$c = get_term($id, 'category');
		if (!$c || is_wp_error($c)) continue;
		$on = ($id === $cur);
		$out .= '<a class="chip' . ($on ? ' on' : '') . '" href="' . esc_url(get_category_link($c)) . '"' . ($on ? ' aria-current="true"' : '') . '>' . esc_html($c->name) . '</a>';
	}
	$out .= '</nav><script>(function(){var n=document.querySelector(".dbl-cat .chips"),o=n&&n.querySelector(".chip.on");if(!o||n.scrollWidth<=n.clientWidth)return;var a=o.getBoundingClientRect(),b=n.getBoundingClientRect();n.scrollLeft+=(a.left+a.width/2)-(b.left+b.width/2);})();</script></div></div>';
	// article cards
	$out .= '<section class="sec"><h2>' . esc_html(((int) $term->term_id === 1 && is_category()) ? 'כל המאמרים' : 'מאמרים בנושא ' . $name) . '</h2>';
	if (have_posts()) {
		$out .= '<div class="grid">';
		$i = 0;
		while (have_posts()) { the_post(); $out .= dabul_hub_card(get_the_ID(), $i < 3 && $paged === 1); $i++; }
		$out .= '</div>';
		wp_reset_postdata();
		$links = paginate_links(array('total' => (int) $wp_query->max_num_pages, 'current' => $paged, 'mid_size' => 1, 'prev_text' => '→<span class="screen-reader-text"> הקודם</span>', 'next_text' => '←<span class="screen-reader-text"> הבא</span>'));
		if ($links) $out .= '<nav class="pager" aria-label="עמודים">' . $links . '</nav>';
	} else {
		$out .= '<div class="none">עדיין אין מאמרים בנושא הזה. אפשר <a href="' . esc_url($hub) . '">לעבור לכל המידע המשפטי</a>.</div>';
	}
	$out .= '</section>';
	$out .= '<div class="helpw"><div class="help"><div><b>יש לכם שאלה על עסקה מסוימת?</b><span>מדברים איתנו ישירות, בלי טפסים.</span></div><div class="bt"><a class="ph" href="tel:098613413">09-8613413</a><a class="wa" href="' . esc_url(dabul_ah_wa()) . '" target="_blank" rel="noopener">' . dabul_ah_icon('wa') . ' וואטסאפ</a></div></div></div>';
	return $out . '</div>';
}

add_action('template_redirect', function () {
	if (!dabul_cat_ok() || is_404()) return;
	get_header();
	echo '<main id="content" class="site-main dbl-hub-main">' . dabul_cat_html() . '</main>';
	get_footer();
	exit;
}, 50);

// one-time: clear the cached copies of the category and tag pages so visitors get the new design
add_action('init', function () {
	if (get_option('dabul_cat_purged') === '20261202' || !function_exists('rocket_clean_files')) return;
	update_option('dabul_cat_purged', '20261202');
	$terms = get_terms(array('taxonomy' => array('category', 'post_tag'), 'hide_empty' => false));
	if (is_wp_error($terms)) return;
	$urls = array();
	foreach ($terms as $t) { $l = get_term_link($t); if (!is_wp_error($l)) $urls[] = $l; }
	foreach (array_chunk($urls, 100) as $c) rocket_clean_files($c);
}, 99);
