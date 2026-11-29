/*
 * dabul: one-time text fixes after the site-wide scan (approved by Yakir 29.11.2026: "תטפל ותתקן את זה").
 * Admin-only route POST /wp-json/dabul/v1/textfix-20261129 (dry=1 shows what would change, without saving).
 * 1. The word "מומחה" describing Yakir (bar advertising rules), in 5 places: meta descriptions of posts 3008, 2661, 3093,
 *    a table header in post 3093, a question in post 1366 (content or Elementor data), and the Yoast description of
 *    category "מידע משפטי" (id 1). The legal sense ("חוות דעת מומחה", "מומחה בדק בית") is not touched.
 * 2. The old firm name "דבול ושות׳" in three tag names (757, 818, 839). Only the names change; the addresses (slugs) stay.
 * Only these exact strings are replaced. Deactivate after use.
 */
add_action('rest_api_init', function () {
	register_rest_route('dabul/v1', '/textfix-20261129', array(
		'methods' => 'POST',
		'permission_callback' => function () { return current_user_can('manage_options'); },
		'callback' => function ($req) {
			$dry = (bool) $req->get_param('dry');
			$log = array();
			$rep = function ($s, $pairs) { foreach ($pairs as $a => $b) $s = str_replace($a, $b, $s); return $s; };
			$esc = function ($s) { return trim(json_encode($s), '"'); }; // the \u escaped form used inside JSON strings
			// meta descriptions
			$md = array(
				3008 => array('מחפשים מומחה בדיני מקרקעין?' => 'מחפשים עורך דין לדיני מקרקעין?'),
				2661 => array('וקבל ייעוץ מעורך דין מומחה שיעזור לך להצליח במינימום סיכון' => 'וקבל ייעוץ מעורך דין מקרקעין שיעזור לך לצמצם סיכונים'),
				3093 => array('המדריך לחוזי מכר דירות בנתניה, מומחה נדל"ן מקומי.' => 'המדריך לחוזי מכר דירות בנתניה, מעורך דין מקרקעין מקומי.'),
			);
			foreach ($md as $pid => $pairs) {
				$old = (string) get_post_meta($pid, '_yoast_wpseo_metadesc', true);
				$new = $rep($old, $pairs);
				$log[] = array('post' => $pid, 'field' => 'metadesc', 'changed' => $new !== $old);
				if (!$dry && $new !== $old) update_post_meta($pid, '_yoast_wpseo_metadesc', wp_slash($new));
			}
			// post text and Elementor data
			$tx = array(
				3093 => array('חוזה משרד דבול (מומחה נתניה)' => 'חוזה עם עורך דין שמכיר את נתניה'),
				1366 => array('כיצד ליווי משפטי צמוד של עורך דין מומחה יכול' => 'כיצד ליווי משפטי צמוד של עורך דין יכול'),
			);
			foreach ($tx as $pid => $pairs) {
				$p = get_post($pid);
				if ($p) {
					$new = $rep($p->post_content, $pairs);
					$log[] = array('post' => $pid, 'field' => 'content', 'changed' => $new !== $p->post_content);
					if (!$dry && $new !== $p->post_content) wp_update_post(wp_slash(array('ID' => $pid, 'post_content' => $new)));
				}
				foreach (get_post_meta($pid) as $k => $vals) {
					if (!is_string($vals[0]) || is_serialized($vals[0])) continue;
					$v = $vals[0];
					$pe = array(); foreach ($pairs as $a => $b) { $pe[$a] = $b; $pe[$esc($a)] = $esc($b); }
					$nv = $rep($v, $pe);
					if ($nv !== $v) {
						$log[] = array('post' => $pid, 'field' => 'meta ' . $k, 'changed' => true);
						if (!$dry) update_post_meta($pid, $k, wp_slash($nv));
					}
				}
				if (!$dry && class_exists('\Elementor\Plugin')) { try { \Elementor\Plugin::$instance->files_manager->clear_cache(); } catch (\Throwable $e) {} }
				if (!$dry && function_exists('rocket_clean_post')) rocket_clean_post($pid);
			}
			foreach (array_keys($md) as $pid) if (!$dry && function_exists('rocket_clean_post')) rocket_clean_post($pid);
			// category "מידע משפטי" (Yoast term description)
			$tm = get_option('wpseo_taxonomy_meta');
			if (is_array($tm) && isset($tm['category'][1]['wpseo_desc'])) {
				$old = (string) $tm['category'][1]['wpseo_desc'];
				$new = str_replace('מבית עורך דין מקרקעין מומחה.', 'מבית עו״ד יקיר דבול, עורך דין מקרקעין בנתניה.', $old);
				$log[] = array('term' => 1, 'field' => 'yoast desc', 'changed' => $new !== $old, 'now' => $new);
				if (!$dry && $new !== $old) { $tm['category'][1]['wpseo_desc'] = $new; update_option('wpseo_taxonomy_meta', $tm); }
			} else $log[] = array('term' => 1, 'field' => 'yoast desc', 'found' => false);
			// tags with the old firm name: names only
			foreach (array(757 => 'יקיר דבול - משרד עורכי דין', 818 => 'עו״ד יקיר דבול - משרד עורכי דין', 839 => 'משרד עורכי דין מקרקעין יקיר דבול') as $tid => $name) {
				$t = get_term($tid, 'post_tag');
				if (!$t || is_wp_error($t)) { $log[] = array('tag' => $tid, 'found' => false); continue; }
				$ok = true;
				if (!$dry && $t->name !== $name) { $r = wp_update_term($tid, 'post_tag', array('name' => $name, 'slug' => $t->slug)); $ok = !is_wp_error($r); if (!$ok) $log[] = array('tag' => $tid, 'error' => $r->get_error_message()); }
				$log[] = array('tag' => $tid, 'from' => $t->name, 'to' => $name, 'ok' => $ok);
			}
			if (!$dry && function_exists('rocket_clean_domain')) rocket_clean_domain();
			return array('dry' => $dry, 'log' => $log);
		},
	));
});
