/* dabul: home page, process steps as a plain numbered list + new "סיפורי מקרה" section (Yakir approved 28.11.2026).
   The steps keep the existing texts; only the look changes (the Elementor box f8327e0 stays, its inside is replaced).
   The case stories section comes right after the process section (050e911). Three real estate stories from the
   category סיפורי מקרה, each linked to its full story. Nothing in Elementor is changed.
   Preview before going live: add ?dblprev=hv3 to the address. To undo: deactivate this snippet.
   Live since 28.11.2026 (snippet 125). Source: media/widgets/home-steps-cases-snippet.php */
define('DABUL_HV3_LIVE', 1);
function dabul_hv3_on() {
	if (DABUL_HV3_LIVE) return true;
	$q = isset($_SERVER['QUERY_STRING']) ? $_SERVER['QUERY_STRING'] : '';
	return strpos($q, 'dblprev=hv3') !== false;
}
function dabul_hv3_block($html, $cls) {
	$start = strpos($html, '<div class="elementor-element elementor-element-' . $cls . ' ');
	if ($start === false) return null;
	$depth = 0; $pos = $start; $len = strlen($html); $open = null;
	while ($pos < $len && preg_match('#<(/?)div\b[^>]*>#i', $html, $m, PREG_OFFSET_CAPTURE, $pos)) {
		if ($open === null) $open = $m[0][0];
		$depth += $m[1][0] === '/' ? -1 : 1;
		$pos = $m[0][1] + strlen($m[0][0]);
		if ($depth === 0) return array($start, $pos, $open);
	}
	return null;
}
function dabul_hv3_steps() {
	return <<<'DBLHV3'
<div id="dbl-stp"><style>/* process steps */
    #dbl-stp{width:100%;direction:rtl;font-family:"Noto Local",sans-serif;background:#f8f8fd;padding:54px 56px;box-sizing:border-box}
  #dbl-stp ol{list-style:none;margin:0;padding:0}
  #dbl-stp li{position:relative;display:grid;grid-template-columns:52px minmax(0,1fr);gap:26px;padding-bottom:34px}
  #dbl-stp li:last-child{padding-bottom:0}
  #dbl-stp li:not(:last-child):after{content:"";position:absolute;right:25px;top:60px;bottom:6px;width:2px;background:#d6b25e}
  #dbl-stp .n{width:52px;height:52px;border-radius:50%;background:#141414;color:#d6b25e;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700}
  #dbl-stp h3{margin:10px 0 8px;font-size:22px;font-weight:700;color:#141414;line-height:1.3}
  #dbl-stp p{margin:0;font-size:16.5px;line-height:1.85;color:#54595f;max-width:640px}
  @media (max-width:767px){#dbl-stp{padding:36px 20px;width:100%}#dbl-stp li{grid-template-columns:44px minmax(0,1fr);gap:16px;padding-bottom:28px}
    #dbl-stp li:not(:last-child):after{right:21px;top:52px}#dbl-stp .n{width:44px;height:44px;font-size:19px}#dbl-stp h3{font-size:20px;margin-top:7px}#dbl-stp p{font-size:16px}}
  </style><ol><li><span class="n">1</span><div><h3>בדיקות מקדימות</h3><p>אבחון מעמיק של מצב הזכויות בנכס (טאבו/רמ"י) ואימות זהות הצדדים. בדיקת חבויות צד ג' – עיקולים, שעבודים והערות אזהרה. ניתוח תיק בניין, בדיקת היתרים, סיכוני מיסוי (שבח/רכישה) וייעוץ מסחרי.</p></div></li><li><span class="n">2</span><div><h3>הסכם מכר ומשא ומתן</h3><p>ניהול משא ומתן יסודי על תנאי העסקה. ניסוח הסכם מקיף המבטא את ההסכמות המסחריות. בניית לוח תשלומים מותאם לתזרים וקישורו לאבני דרך משפטיות. הטמעת מנגנוני הגנה ובטוחות (כספי נאמנות).</p></div></li><li><span class="n">3</span><div><h3>הוצאת העסקה לפועל</h3><p>בניית תוכנית עבודה מפורטת לביצוע. טיפול בדיווחי העסקה לרשויות מיסוי מקרקעין ואישורי עירייה. קבלת מכתבי כוונות עדכניים מהבנק וסילוק מבוקר של חובות ושיעבודים קודמים. ניהול כספי פקדון מיסים בנאמנות.</p></div></li><li><span class="n">4</span><div><h3>ניהול העסקה עד להשלמתה</h3><p>ליווי שוטף וזמינות מלאה מול הלקוח וגורמים נלווים (יועצי משכנתאות). הגשת כל האישורים הנדרשים (מסים, עירייה) ללשכת רישום המקרקעין. הבטחת רישום הזכויות על שם הלקוח. סגירת תיק ומשלוח נסח טאבו עדכני.</p></div></li></ol></div>
DBLHV3;
}
function dabul_hv3_cases() {
	return <<<'DBLHV3'
<section id="dbl-cases" aria-labelledby="dcs-h"><style>/* case stories */
  #dbl-cases{direction:rtl;font-family:"Noto Local",sans-serif;color:#141414;background:#f8f8fd;padding:84px 30px 90px}
  #dbl-cases *{box-sizing:border-box;font-family:inherit}
  #dbl-cases .hd{text-align:center;margin-bottom:46px}
  #dbl-cases h2{font-size:46px;font-weight:700;margin:0;line-height:1.15}
  #dbl-cases .sub{font-size:20px;color:#a88a4c;margin-top:10px}
  #dbl-cases .dv{position:relative;width:200px;height:1px;background:#a8a8a8;margin:24px auto 0}
  #dbl-cases .dv:after{content:"";position:absolute;left:50%;top:-1px;width:44px;height:3px;margin-left:-22px;background:#d6b25e}
  #dbl-cases .gr{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
  .dcs{display:flex;flex-direction:column;background:#fff;border-top:3px solid #d6b25e;border-radius:4px;padding:28px 28px 24px;box-shadow:0 2px 10px rgba(20,20,40,.05)}
  .dcs .tg{font-size:14.5px;font-weight:700;color:#a88a4c}
  .dcs h3{margin:10px 0 0;font-size:22px;font-weight:700;line-height:1.35}
  .dcs p{margin:12px 0 0;font-size:16px;line-height:1.85;color:#54595f}
  .dcs .rs{margin:18px 0 0;padding:14px 16px;background:#faf7ef;border-right:3px solid #d6b25e;font-size:15.5px;line-height:1.75;color:#141414}
  .dcs .go{margin-top:auto;padding-top:18px;color:#a88a4c!important;font-weight:700;font-size:15.5px;text-decoration:none!important}
  #dbl-cases .ft{text-align:center;margin-top:40px}
  #dbl-cases .btn{display:inline-flex;align-items:center;gap:8px;background:#e7cd96;color:#141414!important;border-radius:6px;padding:14px 30px;font-size:16.5px;font-weight:600;text-decoration:none!important}
  #dbl-cases .nt{margin:16px auto 0;font-size:13.5px;color:#8a8d93}
  @media (max-width:767px){#dbl-cases{padding:54px 20px 56px}#dbl-cases h2{font-size:32px}#dbl-cases .sub{font-size:17px}#dbl-cases .hd{margin-bottom:30px}
    #dbl-cases .gr{grid-template-columns:1fr;gap:18px}.dcs{padding:22px 20px 20px}.dcs h3{font-size:20px}#dbl-cases .btn{width:100%;justify-content:center}}
  </style><div class="hd"><h2 id="dcs-h">סיפורי מקרה</h2><div class="sub">מהתיקים במשרד</div><div class="dv"></div></div><div class="gr"><article class="dcs"><span class="tg">רכישה מקבלן</span><h3>דרישה של 240,000 ₪ אחרי החתימה</h3><p>זוג חתם לבד על חוזה קבלן. אחרי זמן הגיעה דרישה לריבית פיגורים ולהצמדה למדד תשומות הבנייה, על סכומים שלא ידעו עליהם.</p><div class="rs"><b>התוצאה:</b> ריבית הפיגורים נמחקה, וההצמדה חושבה מחדש לפי חוק המכר. במקום 240,000 ₪ שולמו כ־40,000 ₪.</div><a class="go" href="https://dabullaw.co.il/%d7%a7%d7%a0%d7%99%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f-%d7%9c%d7%9c%d7%90-%d7%a2%d7%95%d7%b4%d7%93/">לסיפור המלא ←</a></article><article class="dcs"><span class="tg">מכירת דירה</span><h3>חובות של הקבלן נרשמו על הדירה</h3><p>לפני מכירה, בנסח הטאבו התגלו עיקולי מס על הדירה בגלל חובות של החברה הקבלנית שבנתה אותה. הלקוחות היו בטוחים שהעסקה אבודה.</p><div class="rs"><b>התוצאה:</b> הערת האזהרה שלהם נרשמה לפני העיקולים. על בסיס זה העיקולים הוסרו, והמכירה אושרה.</div><a class="go" href="https://dabullaw.co.il/%d7%97%d7%95%d7%91%d7%95%d7%aa-%d7%94%d7%a7%d7%91%d7%9c%d7%9f-%d7%90%d7%99%d7%99%d7%9e%d7%95-%d7%9c%d7%91%d7%98%d7%9c-%d7%9e%d7%9b%d7%99%d7%a8%d7%94/">לסיפור המלא ←</a></article><article class="dcs"><span class="tg">מיסוי מקרקעין</span><h3>שאלה אחת בפגישה הראשונה שינתה את המס</h3><p>בפגישה הראשונה הכרנו את המשפחה, וזיהינו זכאות להקלה במס רכישה שלא מופיעה במחשבונים באינטרנט.</p><div class="rs"><b>התוצאה:</b> אחרי טיפול מול ביטוח לאומי ובית המשפט, ההקלה אושרה והמס ירד ב־47,863 ₪.</div><a class="go" href="https://dabullaw.co.il/%d7%97%d7%99%d7%a1%d7%9b%d7%95%d7%9f-%d7%91%d7%9e%d7%a1-%d7%a8%d7%9b%d7%99%d7%a9%d7%94/">לסיפור המלא ←</a></article></div><div class="ft"><a class="btn" href="https://dabullaw.co.il/category/%d7%a1%d7%99%d7%a4%d7%95%d7%a8%d7%99-%d7%9e%d7%a7%d7%a8%d7%94/">לכל סיפורי המקרה ←</a><p class="nt">כל מקרה נבחן לפי הנסיבות שלו, ותוצאה במקרה אחד אינה מבטיחה תוצאה דומה במקרה אחר.</p></div></section>
DBLHV3;
}
function dabul_hv3_swap($html) {
	if (strpos($html, 'id="dbl-cases"') !== false) return $html;
	$b = dabul_hv3_block($html, '050e911');
	if (!$b) return $html;
	$html = substr($html, 0, $b[1]) . dabul_hv3_cases() . substr($html, $b[1]);
	$s = dabul_hv3_block($html, 'f8327e0');
	if ($s) $html = substr($html, 0, $s[0]) . $s[2] . dabul_hv3_steps() . '</div>' . substr($html, $s[1]);
	return $html;
}
add_action('template_redirect', function () {
	if (!is_front_page() || !dabul_hv3_on() || is_admin() || wp_doing_ajax() || is_feed() || (defined('REST_REQUEST') && REST_REQUEST)) return;
	ob_start(function ($html) {
		if (!is_string($html) || stripos($html, '<html') === false) return $html;
		return dabul_hv3_swap($html);
	});
}, 9);
