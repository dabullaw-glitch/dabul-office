/*
 * dabul: About page, LIVE (approved by Yakir 29.11.2026, from the v6 preview)
 * On the About page (992), for every visitor.
 * v6: longer "למה אני עושה את זה" (love of the work, investor himself, legal and economic together),
 * Google reviews and office signing photos running in a strip, and "פרופילים ברשת" (social networks and directory profiles).
 * Keeps the existing page and adds: "נעים להכיר" (text, intro video, numbers, education and recognition),
 * "למה אני עושה את זה", "כך נראה ליווי אצלי" (6 steps), "התחומים שאני מלווה", and "איפה נפגשים" (the office).
 * Hides the debts section (347ff4b6) and evens out the spacing between the page's sections.
 * Structured data: Yakir's Person gets sameAs (profiles), credentials, forum memberships, areas, the intro video;
 * the page itself is marked as AboutPage and ProfilePage about him.
 */
if (!function_exists('dabul_ab5_block')) { function dabul_ab5_block($html, $cls) {
	$start = strpos($html, '<div class="elementor-element elementor-element-' . $cls . ' ');
	if ($start === false) return null;
	$depth = 0; $pos = $start; $len = strlen($html);
	while ($pos < $len && preg_match('#<(/?)div\b[^>]*>#i', $html, $m, PREG_OFFSET_CAPTURE, $pos)) {
		$depth += $m[1][0] === '/' ? -1 : 1;
		$pos = $m[0][1] + strlen($m[0][0]);
		if ($depth === 0) return array($start, $pos);
	}
	return null;
} }
if (!function_exists('dabul_ab5_parts')) { function dabul_ab5_parts() {
	$U = 'https://dabullaw.co.il/';
	$W = $U . 'wp-content/uploads/';
	$css = <<<'DBLAB5CSS'
<style>
.elementor-element-347ff4b6{display:none!important}
[data-elementor-type="wp-page"] > .e-con.e-parent:where(:not(.elementor-element-6f7001b9):not(.elementor-element-67d89495):not(.elementor-element-1799e852)){--padding-top:0px!important;--padding-bottom:0px!important;--margin-top:0px!important;--margin-bottom:0px!important;padding-top:0!important;padding-bottom:0!important;margin-top:0!important;margin-bottom:0!important}
[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-15d85bf2,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-4aa61d2f,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-319019a,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-bf2b359,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-7e0ef26f,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-348c8a7{padding-top:64px!important}
[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-74a40ff4,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-6c8b5669,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-4469bb7f,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-4a4e49ac,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-ad37eae{padding-top:14px!important}
[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-5a1f0f6c,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-68bb7cdc{padding-top:22px!important}
[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-630de9da,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-3e66540c{padding-top:56px!important}
[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-ad37eae{padding-bottom:64px!important}
@media (max-width:767px){[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-15d85bf2,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-4aa61d2f,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-319019a,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-bf2b359,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-7e0ef26f,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-348c8a7{padding-top:44px!important}[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-630de9da,[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-3e66540c{padding-top:40px!important}[data-elementor-type="wp-page"] > .e-con.e-parent.elementor-element-ad37eae{padding-bottom:44px!important}}
[data-elementor-type="wp-page"] .elementor-widget-spacer{display:none!important}
.a5{direction:rtl;font-family:"Noto Local",sans-serif;color:#141414;padding:64px 30px}.a5 *{box-sizing:border-box;font-family:inherit}
.a5 .in{max-width:1180px;margin:0 auto}
.a5 .hd{display:flex;align-items:center;justify-content:center;gap:34px;margin-bottom:44px}.a5 .hd:before,.a5 .hd:after{content:"";width:90px;height:1px;background:#d6b25e}
.a5 h2{margin:0;font-size:36px;font-weight:700;line-height:1.25;text-align:center}
.a5 .ey{display:block;text-align:center;font-size:16px;font-weight:700;color:#a88a4c;margin-bottom:8px}
.a5 p{margin:0 0 16px;font-size:17.5px;line-height:1.9;color:#54595f}
.a5 b{color:#141414}
.a5 .btn{display:inline-flex;align-items:center;justify-content:center;background:#e7cd96;color:#141414!important;border-radius:6px;padding:14px 28px;font-size:16.5px;font-weight:600;text-decoration:none!important}
.a5 .btn2{display:inline-flex;align-items:center;justify-content:center;border:1.5px solid #d6b25e;color:#141414!important;border-radius:6px;padding:13px 26px;font-size:16.5px;font-weight:600;text-decoration:none!important}
/* meet */
#a5-meet{background:#fff}
#a5-meet .g{display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:64px;align-items:start}
#a5-meet .ld{font-size:21px;line-height:1.75;color:#141414;font-weight:600}
#a5-meet .sig{margin-top:4px;font-size:20px;font-weight:700;color:#a88a4c}#a5-meet .sig span{display:block;font-size:15px;font-weight:400;color:#6a6f76}
#a5-meet .facts{display:flex;margin-top:28px;border-top:1px solid #ece7da;border-bottom:1px solid #ece7da}
#a5-meet .facts div{flex:1;padding:18px 12px;text-align:center}#a5-meet .facts div+div{border-right:1px solid #ece7da}
#a5-meet .facts b{display:block;font-size:26px;line-height:1.2}#a5-meet .facts span{display:block;margin-top:6px;font-size:14px;line-height:1.45;color:#6a6f76}
#a5-meet .vid{position:sticky;top:110px}
#a5-meet .vbox{position:relative;width:100%;aspect-ratio:9/16;border-radius:12px;overflow:hidden;background:#141414;box-shadow:0 18px 40px rgba(20,20,40,.14)}
#a5-meet .vbox video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
#a5-meet .a5v{position:absolute;inset:0;display:block;width:100%;height:100%;padding:0;border:0;cursor:pointer;background:#000}
#a5-meet .a5v img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .3s}#a5-meet .a5v:hover img{transform:scale(1.03)}
#a5-meet .a5v span{position:absolute;left:50%;top:50%;width:68px;height:48px;margin:-24px 0 0 -34px;border-radius:14px;background:rgba(20,20,20,.78);transition:background .2s}
#a5-meet .a5v:hover span,#a5-meet .a5v:focus span{background:#e00}
#a5-meet .a5v span:before{content:"";position:absolute;left:27px;top:14px;border-style:solid;border-width:10px 0 10px 17px;border-color:transparent transparent transparent #fff}
#a5-meet .vid small{display:block;text-align:center;margin-top:10px;font-size:14.5px;color:#6a6f76}
#a5-meet .cred{margin-top:34px}
#a5-meet .cred h3{margin:0 0 6px;font-size:20px;font-weight:700}
#a5-meet ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:0 30px}
#a5-meet li{position:relative;padding:11px 24px 11px 0;border-bottom:1px solid #eee8da;font-size:16px;line-height:1.6}
#a5-meet li:before{content:"";position:absolute;right:2px;top:19px;width:10px;height:6px;border-left:2px solid #c9a24f;border-bottom:2px solid #c9a24f;transform:rotate(-45deg)}
#a5-meet li span{display:block;font-size:14px;color:#6a6f76}
#a5-meet .acts{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
/* why */
#a5-why{background:#f8f8fd}
#a5-why .g{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:48px;align-items:start}
#a5-why .ld{font-size:20px;line-height:1.75;color:#141414;font-weight:700}
#a5-why .two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
#a5-why .two>div{background:#fff;border-top:4px solid #d6b25e;border-radius:12px;padding:20px 20px 16px;box-shadow:0 4px 18px rgba(20,20,40,.05)}
#a5-why h3{margin:0 0 10px;font-size:18px;font-weight:700}
#a5-why ul{list-style:none;margin:0;padding:0}#a5-why li{position:relative;padding:7px 18px 7px 0;font-size:15.5px;line-height:1.55;color:#54595f;border-bottom:1px solid #f0ebe0}#a5-why li:last-child{border-bottom:0}
#a5-why li:before{content:"";position:absolute;right:2px;top:15px;width:7px;height:7px;border-radius:50%;background:#d6b25e}
#a5-why .box{margin-top:16px;background:#fff;border-right:4px solid #d6b25e;padding:22px 26px;font-size:19px;line-height:1.75;font-weight:700;color:#141414;border-radius:4px}
/* how */
#a5-how{background:#f8f8fd}
#a5-how .sub{text-align:center;margin:-30px 0 40px;font-size:17px;color:#6a6f76}
#a5-how .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
#a5-how .st{background:#fff;border-top:4px solid #d6b25e;border-radius:12px;padding:26px 26px 24px;box-shadow:0 4px 18px rgba(20,20,40,.05)}
#a5-how .st i{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#141414;color:#e7cd96;font-style:normal;font-weight:700;font-size:18px}
#a5-how .st h3{margin:16px 0 8px;font-size:20px;font-weight:700}
#a5-how .st p{margin:0;font-size:16px;line-height:1.8}
/* areas */
#a5-areas{background:#fff}
#a5-areas .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 18px;max-width:1000px;margin:0 auto}
#a5-areas .gr a{display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid #e8e2d4;border-radius:8px;padding:14px 18px;font-size:16.5px;font-weight:600;line-height:1.45;color:#141414!important;text-decoration:none!important;background:#fff;transition:border-color .2s,box-shadow .2s}
#a5-areas .gr a i{font-style:normal;color:#c9a24f;font-weight:700;transition:transform .2s}
#a5-areas .gr a:hover{border-color:#d6b25e;box-shadow:0 6px 18px rgba(20,20,40,.07)}#a5-areas .gr a:hover i{transform:translateX(-4px)}
/* reviews + photos strip */
#a5-rev{background:#fff;padding-left:0;padding-right:0;overflow:hidden}
#a5-rev .in{padding:0 30px}
#a5-rev .sub{text-align:center;margin:-28px 0 30px;font-size:17px;color:#54595f}#a5-rev .sub b{color:#141414;font-size:20px}
#a5-rev .st{font-style:normal;color:#f5b301;letter-spacing:1px}
#a5-rev .mq{overflow:hidden;direction:ltr;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
#a5-rev .tr{display:flex;width:max-content;gap:18px;animation:a5mq 60s linear infinite}
#a5-rev .mq-rv .tr{animation-duration:110s;animation-direction:reverse}
#a5-rev .mq:hover .tr{animation-play-state:paused}
@keyframes a5mq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
#a5-rev .ph{margin:0;height:250px;border-radius:12px;overflow:hidden;flex:none;background:#efe9dc}
#a5-rev .ph img{height:100%;width:auto;display:block}
#a5-rev .mq-rv{margin-top:22px;padding:6px 0 14px}
#a5-rev .rv{direction:rtl;margin:0;flex:none;width:340px;background:#fff;border:1px solid #ece7da;border-top:4px solid #d6b25e;border-radius:12px;padding:18px 20px 14px;box-shadow:0 4px 16px rgba(20,20,40,.05);display:flex;flex-direction:column}
#a5-rev .rh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px}#a5-rev .rh b{font-size:16px}
#a5-rev blockquote{margin:0;font-size:15px;line-height:1.75;color:#54595f}
#a5-rev figcaption{margin-top:auto;padding-top:10px;font-size:13px;color:#9a9fab}
#a5-rev .acts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:30px}
@media (prefers-reduced-motion:reduce){#a5-rev .tr{animation:none}#a5-rev .mq{overflow-x:auto}}
/* profiles */
#a5-prof{background:#f8f8fd}
#a5-prof h3{margin:26px 0 12px;font-size:18px;font-weight:700}
#a5-prof .pg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
#a5-prof .pc{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid #e8e2d4;border-radius:10px;padding:14px 16px;text-decoration:none!important;color:#141414!important;transition:border-color .2s,box-shadow .2s}
#a5-prof .pc:hover{border-color:#d6b25e;box-shadow:0 6px 18px rgba(20,20,40,.07)}
#a5-prof .pc svg{width:22px;height:22px;flex:none;color:#a88a4c}
#a5-prof .pc span{min-width:0}#a5-prof .pc b{display:block;font-size:16px}#a5-prof .pc small{display:block;font-size:13.5px;color:#6a6f76;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:1024px){#a5-why .g{grid-template-columns:minmax(0,1fr);gap:28px}#a5-prof .pg{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:767px){#a5-why .two{grid-template-columns:minmax(0,1fr)}#a5-rev .in{padding:0 18px}#a5-rev .ph{height:190px}#a5-rev .rv{width:280px}#a5-prof .pg{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#a5-prof .pc{padding:12px}#a5-rev .acts a{width:100%}}
/* office */
#a5-office{background:#141414;color:#fff}
#a5-office .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:56px;align-items:center}
#a5-office .ey{text-align:right;color:#d6b25e}
#a5-office h2{text-align:right;color:#e7cd96;font-size:40px}
#a5-office dl{margin:26px 0 0}
#a5-office dl div{display:grid;grid-template-columns:52px minmax(0,1fr);gap:16px;padding:16px 0;border-bottom:1px solid rgba(255,255,255,.12);align-items:center}
#a5-office dt{width:52px;height:52px;border-radius:50%;border:1.5px solid #d6b25e;display:flex;align-items:center;justify-content:center;color:#d6b25e}
#a5-office dt svg{width:24px;height:24px}
#a5-office dd{margin:0;font-size:15.5px;line-height:1.6;color:#cfccc6}#a5-office dd b{display:block;color:#fff;font-size:17px}
#a5-office .acts{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
#a5-office .btn2{color:#fff!important}
#a5-office .ph{display:grid;grid-template-columns:1fr 1fr;gap:14px}
#a5-office figure{margin:0;position:relative;border-radius:12px;overflow:hidden;aspect-ratio:1/1;background:#222}
#a5-office figure img{width:100%;height:100%;object-fit:cover;display:block}
#a5-office figcaption{position:absolute;bottom:0;left:0;right:0;padding:40px 14px 12px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.75));font-size:15px;font-weight:700;font-style:italic}
@media (max-width:1024px){#a5-meet .g{grid-template-columns:minmax(0,1fr) 320px;gap:40px}#a5-how .gr,#a5-areas .gr{grid-template-columns:repeat(2,minmax(0,1fr))}#a5-office .g{grid-template-columns:minmax(0,1fr)}}
@media (max-width:767px){.a5{padding:44px 18px}.a5 .hd{gap:14px;margin-bottom:30px}.a5 .hd:before,.a5 .hd:after{width:34px}.a5 h2{font-size:26px}.a5 p{font-size:16.5px}
 #a5-meet .g{grid-template-columns:minmax(0,1fr);gap:30px}#a5-meet .vid{position:static;order:-1;max-width:330px;margin:0 auto;width:100%}
 #a5-meet .facts{flex-wrap:wrap}#a5-meet .facts div{flex:1 1 50%}#a5-meet .facts div:nth-child(3){border-right:0}#a5-meet .facts div:nth-child(n+3){border-top:1px solid #ece7da}
 #a5-meet ul{grid-template-columns:minmax(0,1fr)}#a5-meet .acts a,#a5-office .acts a{width:100%}
 #a5-how .gr,#a5-areas .gr{grid-template-columns:minmax(0,1fr)}#a5-how .sub{margin-top:-14px}
 #a5-office h2{font-size:30px}#a5-office .ph{gap:10px}}
</style>
DBLAB5CSS;
	$meet = '<section class="a5" id="a5-meet"><div class="in"><div class="hd"><h2>נעים להכיר, עו״ד יקיר דבול</h2></div><div class="g"><div>'
		. '<p class="ld">אני עורך דין משנת 2021, ומלווה אנשים בעסקאות נדל״ן ובהליכים שקשורים לבית שלהם.</p>'
		. '<p>המשרד שלי נמצא ברחוב רזיאל 1 בנתניה, מול בית המשפט. אני עוסק בעיקר בדיני מקרקעין: <b>קנייה ומכירה של דירות, קנייה מקבלן, התחדשות עירונית, מיסוי מקרקעין, ירושות ורישום זכויות</b>. בכל שנה אני מלווה יותר ממאה עסקאות נדל״ן ברחבי השרון.</p>'
		. '<p>מי שעובד איתי מדבר איתי ישירות, מהפגישה הראשונה ועד הרישום בטאבו. אפשר להיפגש במשרד, בבית או בזום, ובדרך כלל אני חוזר לפניות באותו יום.</p>'
		. '<p>מעבר לעבודה במשרד, אני ממונה מטעם בית המשפט לרישום בתים משותפים, חבר בחמש ועדות של לשכת עורכי הדין במחוז מרכז, ומרצה על נדל״ן והתחדשות עירונית בפורומים שונים.</p>'
		. '<div class="sig">עו״ד יקיר דבול<span>יקיר דבול, משרד עורכי דין</span></div>'
		. '<div class="facts"><div><b>2021</b><span>שנת קבלת רישיון עריכת הדין</span></div><div><b>100+</b><span>עסקאות נדל״ן בשנה</span></div><div><b>5</b><span>ועדות בלשכת עורכי הדין</span></div><div><b>LB10</b><span>דירוג 2026 של המשרדים המובילים במקרקעין</span></div></div>'
		. '<div class="cred"><h3>השכלה, הסמכות והכרה</h3><ul>'
		. '<li>תואר ראשון במשפטים<span>המכללה האקדמית נתניה</span></li>'
		. '<li>רישיון עריכת דין<span>לשכת עורכי הדין, משנת 2021</span></li>'
		. '<li>מורשה לעריכת ייפוי כוח מתמשך<span>מטעם משרד המשפטים</span></li>'
		. '<li>קורס התחדשות עירונית, 48 שעות אקדמיות<span>הקריה האקדמית אונו</span></li>'
		. '<li>השתלמות במיסוי מקרקעין<span>המדרשה, האקדמיה הארצית לעורכי דין</span></li>'
		. '<li>חבר בפורום קניין ומקרקעין ובפורום התחדשות עירונית<span>לשכת עורכי הדין</span></li>'
		. '<li>ממונה מטעם בית המשפט<span>לרישום בתים משותפים</span></li>'
		. '<li>נבחר לדירוג LB10 2026<span>בין המשרדים המובילים בישראל במקרקעין, ובליקויי בנייה ונזקי רכוש</span></li>'
		. '<li>מרצה על נדל״ן והתחדשות עירונית<span>בפורומים שונים</span></li>'
		. '<li>הופעות בתקשורת<span>ערוץ 13, ישראל היום, וואלה נדל״ן, ביזפורטל</span></li>'
		. '</ul></div>'
		. '<div class="acts"><a class="btn" href="' . $U . '%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/">לתיאום שיחה ←</a><a class="btn2" href="' . $U . '%d7%aa%d7%a2%d7%95%d7%93%d7%95%d7%aa-%d7%95%d7%94%d7%a1%d7%9e%d7%9b%d7%95%d7%aa-%d7%a2%d7%95%d7%b4%d7%93-%d7%99%d7%a7%d7%99%d7%a8-%d7%93%d7%91%d7%95%d7%9c/">לתעודות ולהסמכות ←</a></div>'
		. '</div><div class="vid"><div class="vbox"><button type="button" class="a5v" data-src="' . $W . '2026/11/yakir-dabul-intro-video.mp4" aria-label="צפייה בסרטון ההיכרות"><img src="' . $W . '2026/11/yakir-dabul-intro-video-poster.webp" alt="עו״ד יקיר דבול, סרטון היכרות" loading="lazy" width="720" height="1280"><span aria-hidden="true"></span></button></div><small>סרטון היכרות קצר</small></div></div></div></section>'
		. '<section class="a5" id="a5-why"><div class="in"><div class="hd"><h2>למה אני עושה את זה</h2></div><div class="g"><div class="tx">'
		. '<p class="ld">אני אוהב את המקצוע הזה. בשבילי עריכת דין בנדל״ן היא לא רק עבודה, היא תחום שאני חי גם מחוץ למשרד.</p>'
		. '<p>החיבור שלי לנדל״ן הוא גם אישי: אני משקיע בנדל״ן בעצמי. אני מכיר את העסקה גם מהצד של מי שקונה, מממן, מחכה למסירה ומחשב כמה זה באמת עולה לו. אני יודע איך מרגישים רגע לפני שחותמים על סכום כזה, ואני מביא את הניסיון הזה לכל תיק.</p>'
		. '<p>בגלל זה חשוב לי לבדוק כל עסקה משני הכיוונים, המשפטי והכלכלי. חוזה יכול להיות תקין לגמרי ועדיין להיות עסקה לא טובה, ועסקה טובה יכולה להיתקע בגלל סעיף אחד שלא נבדק. אני מסתכל על התמונה כולה ואומר לכם גם מה זה אומר בכסף.</p>'
		. '<p>עסקת נדל״ן היא בדרך כלל ההחלטה הכלכלית הגדולה של המשפחה, ולא פעם גם הרגשית. ראיתי מה קורה כשבודקים מאוחר מדי: חניה שבכלל רשומה על דירה אחרת, חריגת בנייה שהמוכר קרא לה "עניין קטן", יזם שמדווח שמתקדמים ולא מגיש כלום. את רוב הבעיות האלה אפשר לגלות מראש, כשיודעים איפה לחפש.</p>'
		. '<p>ומה שמחזיק אותי בתחום הוא הרגע שבו לקוחות מקבלים מפתח, או רואים את השם שלהם רשום בטאבו, ויודעים שהכל נעשה נכון.</p>'
		. '</div><div class="side"><div class="two"><div><h3>הצד המשפטי</h3><ul><li>נסח טאבו, תשריט ורישום הזכויות</li><li>היתרים וחריגות בנייה</li><li>חוזה, בטוחות ולוח תשלומים שמגן עליכם</li><li>הערת אזהרה ורישום עד הסוף</li></ul></div>'
		. '<div><h3>הצד הכלכלי</h3><ul><li>מס רכישה, מס שבח ופטורים</li><li>היטל השבחה וחובות על הנכס</li><li>תיאום מול המשכנתא ומועדי התשלום</li><li>כמה העסקה עולה לכם בפועל</li></ul></div></div>'
		. '<div class="box">המטרה שלי פשוטה: שתחתמו כשאתם יודעים בדיוק מה אתם קונים, ממי ובאילו תנאים, ושתהיו רגועים עד שהזכויות רשומות על שמכם.</div></div></div></div></section>';
	$steps = array(
		array('שיחה ראשונה, בגובה העיניים', 'מספרים לי מה העסקה או מה הבעיה. אני אומר לכם מה צריך לבדוק, איפה הסיכונים ומה כדאי לעשות עכשיו. לפעמים העצה היא לא לחתום.'),
		array('בודקים לפני שמתחייבים', 'בקניית דירה אני עובד לפי רשימת בדיקות קבועה: נסח טאבו מול התשריט, תיק הבניין בעירייה, חובות, שעבודים, היטלים ומס. בעיה שמתגלה לפני החתימה היא נושא למשא ומתן. אחרי החתימה היא כבר שלכם.'),
		array('משא ומתן וחוזה שמגן עליכם', 'אני מנהל את המשא ומתן מול הצד השני ומנסח חוזה עם לוח תשלומים, בטוחות, מועדים, ומה קורה אם משהו משתבש.'),
		array('אנשי מקצוע לצידי', 'כשצריך, אני מצרף שמאי מקרקעין, מהנדס, אדריכל או בודק בית שאני עובד איתם. כך ההחלטה מתקבלת על סמך תמונה מלאה.'),
		array('פשוט ונגיש', 'חתימה מרחוק בקישור, פגישה בזום כשזה חוסך לכם נסיעה, וזמינות בטלפון ובוואטסאפ. אני מחפש איך כן אפשר לעשות את זה, לא למה אי אפשר.'),
		array('עד הרישום בטאבו', 'אני מלווה את התיק אישית, מהבדיקות המקדימות דרך החתימה והדיווח לרשות המסים ועד שהזכויות רשומות בטאבו.'),
	);
	$how = '<section class="a5" id="a5-how"><div class="in"><span class="ey">איך אני עובד</span><div class="hd"><h2>כך נראה ליווי אצלי</h2></div><p class="sub">שישה דברים שתקבלו בכל תיק, קטן או גדול</p><div class="gr">';
	foreach ($steps as $i => $s) $how .= '<div class="st"><i>' . ($i + 1) . '</i><h3>' . $s[0] . '</h3><p>' . $s[1] . '</p></div>';
	$how .= '</div></div></section>';
	$areas = array(
		array('קנייה ומכירה של דירות ובתים פרטיים', '%d7%a2%d7%95%d7%a8%d7%9a-%d7%93%d7%99%d7%9f-%d7%9e%d7%a7%d7%a8%d7%a7%d7%a2%d7%99%d7%9f-%d7%91%d7%a0%d7%aa%d7%a0%d7%99%d7%94/'),
		array('קנייה ומכירה של נדל״ן מסחרי ומשרדים', 'commercial-vs-residential-real-estate-investment-guide/'),
		array('רכישת דירה מקבלן', '%d7%a7%d7%a0%d7%99%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/'),
		array('ייצוג דיירים בהתחדשות עירונית', '%d7%94%d7%aa%d7%97%d7%93%d7%a9%d7%95%d7%aa-%d7%a2%d7%99%d7%a8%d7%95%d7%a0%d7%99%d7%aa/'),
		array('ליווי משקיעי נדל״ן', '%d7%90%d7%99%d7%aa%d7%95%d7%a8-%d7%94%d7%96%d7%93%d7%9e%d7%a0%d7%95%d7%99%d7%95%d7%aa-%d7%a0%d7%93%d7%9c%d7%9f-%d7%9c%d7%9e%d7%a9%d7%a7%d7%99%d7%a2%d7%99%d7%9d/'),
		array('ליקויי בנייה', '%d7%9c%d7%99%d7%a7%d7%95%d7%99%d7%99-%d7%91%d7%a0%d7%99%d7%99%d7%94-%d7%91%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/'),
		array('איחור במסירת דירה מקבלן', '%d7%90%d7%99%d7%97%d7%95%d7%a8-%d7%91%d7%9e%d7%a1%d7%99%d7%a8%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/'),
		array('ליווי ברכישת קרקע', 'calculators/land-purchase-checklist/'),
		array('פירוק שיתוף במקרקעין', '%d7%9e%d7%9b%d7%99%d7%a8%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%91%d7%9b%d7%99%d7%a0%d7%95%d7%a1-%d7%a0%d7%9b%d7%a1%d7%99%d7%9d-%d7%a4%d7%99%d7%a8%d7%95%d7%a7-%d7%a9%d7%99%d7%aa%d7%95%d7%a3/'),
		array('פרויקטים של פינוי בינוי ותמ״א 38', '%d7%99%d7%99%d7%a6%d7%95%d7%92-%d7%93%d7%99%d7%99%d7%a8%d7%99%d7%9d-%d7%91%d7%a4%d7%a8%d7%95%d7%99%d7%a7%d7%98-%d7%aa%d7%9e%d7%b4%d7%90-38/'),
		array('עסקאות קומבינציה', '%d7%a2%d7%a1%d7%a7%d7%aa-%d7%a7%d7%95%d7%9e%d7%91%d7%99%d7%a0%d7%a6%d7%99%d7%94-%d7%90%d7%99%d7%9a-%d7%9c%d7%94%d7%a4%d7%95%d7%9a-%d7%9e%d7%92%d7%a8%d7%a9-%d7%99%d7%a9%d7%9f-%d7%9c%d7%91%d7%a0%d7%99/'),
		array('תביעות לפינוי מושכר', '%d7%aa%d7%91%d7%99%d7%a2%d7%94-%d7%9c%d7%a4%d7%99%d7%a0%d7%95%d7%99-%d7%9e%d7%95%d7%a9%d7%9b%d7%a8/'),
		array('עסקאות מתנה והעברה ללא תמורה', '%D7%94%D7%A2%D7%91%D7%A8%D7%94-%D7%9C%D7%9C%D7%90-%D7%AA%D7%9E%D7%95%D7%A8%D7%94-%D7%A2%D7%A1%D7%A7%D7%AA-%D7%9E%D7%AA%D7%A0%D7%94-%D7%91%D7%9E%D7%A9%D7%A4%D7%97%D7%94-%D7%94%D7%9E%D7%93%D7%A8/'),
		array('העברה אגב גירושין', 'misui-mekarkein-giroshin-dira/'),
		array('ליווי בארגון קבוצות רכישה', 'misui-kvutzot-rechisha/'),
	);
	$ar = '<section class="a5" id="a5-areas"><div class="in"><div class="hd"><h2>התחומים שאני מלווה</h2></div><div class="gr">';
	foreach ($areas as $a) $ar .= '<a href="' . $U . $a[1] . '">' . $a[0] . '<i aria-hidden="true">←</i></a>';
	$ar .= '</div></div></section>';
	$rev = '<section class="a5" id="a5-rev"><div class="in"><span class="ey">לקוחות מספרים</span><div class="hd"><h2>מה כותבים עלינו בגוגל</h2></div>'
		. '<p class="sub"><b>5.0</b> <i class="st">★★★★★</i> · 137 ביקורות בגוגל, וימי חתימה במשרד</p></div>'
		. '<div class="mq mq-ph" aria-label="תמונות מימי חתימה במשרד"><div class="tr"><figure class="ph"><img src="' . $W . '2026/05/Media-1-20A63BE0-A957-492B-A856-D9A2B4A8395C-768x576.webp" alt="יום חתימה במשרד" loading="lazy"></figure><figure class="ph"><img src="' . $W . '2026/11/office-signing-day-20261126-768x1024.jpg" alt="יום חתימה במשרד, נובמבר 2026" loading="lazy"></figure><figure class="ph"><img src="' . $W . '2026/05/Media-2-648D13FE-A64F-4051-8FAF-1F0B3BFDB894-768x576.webp" alt="חתימה על עסקה במשרד" loading="lazy"></figure><figure class="ph"><img src="' . $W . '2026/11/office-signing-day-20261113-768x1024.jpg" alt="יום חתימה במשרד" loading="lazy"></figure><figure class="ph"><img src="' . $W . '2026/05/Media-4-7E4F3D49-B72A-4698-964E-C1427CE22EF7-768x576.webp" alt="לקוחות במשרד אחרי חתימה" loading="lazy"></figure><figure class="ph"><img src="' . $W . '2026/05/Media-1-20A63BE0-A957-492B-A856-D9A2B4A8395C-768x576.webp" aria-hidden="true" alt="יום חתימה במשרד" loading="lazy"></figure><figure class="ph"><img src="' . $W . '2026/11/office-signing-day-20261126-768x1024.jpg" aria-hidden="true" alt="יום חתימה במשרד, נובמבר 2026" loading="lazy"></figure><figure class="ph"><img src="' . $W . '2026/05/Media-2-648D13FE-A64F-4051-8FAF-1F0B3BFDB894-768x576.webp" aria-hidden="true" alt="חתימה על עסקה במשרד" loading="lazy"></figure><figure class="ph"><img src="' . $W . '2026/11/office-signing-day-20261113-768x1024.jpg" aria-hidden="true" alt="יום חתימה במשרד" loading="lazy"></figure><figure class="ph"><img src="' . $W . '2026/05/Media-4-7E4F3D49-B72A-4698-964E-C1427CE22EF7-768x576.webp" aria-hidden="true" alt="לקוחות במשרד אחרי חתימה" loading="lazy"></figure></div></div>'
		. '<div class="mq mq-rv"><div class="tr"><figure class="rv"><div class="rh"><b>נועם לוי</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>פעם שנייה שאנחנו עושים עסקה דרך המשרד ואין ספק שנחזור גם בעתיד. הכל תמיד מתנהל בצורה כל כך חלקה ומסודרת, בלי לחץ ובלי כאבי ראש של בירוקרטיה. הוא פשוט לוקח על עצמו את כל ההתנהלות ואתה רק צריך לבוא ולקרוא לפני שחותמים. שירות פרימיום.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>Eitan Haviv</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>קנינו דירה מקבלן והבנו מהר מאוד שחייבים מישהו חזק שייצג אותנו. יקיר נכנס לעניינים ושינה את כל התמונה לטובתנו. הוא עשה לנו ממש בית ספר, הסביר לנו בדיוק איפה נמצאים המוקשים בחוזה ונלחם מול עורכי הדין של הקבלן על כל סעיף. הרגשנו שיש לנו גב חזק לכל אורך הדרך.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>נעם פרלמוטר</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>אני בן אדם מאוד חשדן כשזה מגיע לכסף ולחוזים ארוכים, אבל יקיר קנה את האמון שלי כבר בפגישה הראשונה. הוא עבר על כל המסמכים בפינצטה ולא השאיר שום אבן הפוכה. מעבר לזה, הסבלנות שלו לענות לי על אותה שאלה שלוש פעמים עד שאבין פשוט ראויה להערכה.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>Glemm Dabomb</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>מה שאהבתי במיוחד בעבודה מול עו״ד יקיר דבול זה השקיפות והזמינות. בניגוד למשרדים אחרים שבהם אתה רודף אחרי עורך הדין, יקיר מעדכן אותך בכל התפתחות בוואטסאפ או בטלפון, ונותן הרגשה שיש בעל בית שמטפל בנכס שלך. יסודי, מהיר ומקצועי מאוד.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>Viki</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>כמעט וחתמנו על חוזה עם קבלן שהיה מלא בסעיפים דרקוניים, אבל עו״ד יקיר דבול עצר אותנו בזמן. הוא נכנס לעובי הקורה, שינה סעיפים מהותיים מול עורכי הדין של החברה היזמית, ורק כשהכל היה מושלם לטובתנו – חתמנו. הוא הציל אותנו מהמון עוגמת נפש עתידית.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>ivri saunders</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>פנינו אל יקיר דבול - משרד עורכי דין כדי שייצגו אותנו במכירת הנכס שלנו. קיבלנו יחס אישי מהשנייה הראשונה, ללא סינונים וללא מתמחים באמצע. יקיר תקתק את ענייני מיסוי המקרקעין, ניהל את התהליך בשקיפות ונתן לנו ביטחון מוחלט שהעסקה בידיים טובות.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>ella shani</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>למרות שאנחנו גרים בחו&quot;ל, יקיר ניהל עבורנו את מכירת הנכס בנתניה בשלט רחוק בצורה מושלמת. הוא ללא ספק עורך דין בנתניה שאפשר לסמוך עליו בעיניים עצומות, גם מרחוק.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>Ben Halfon</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>יקיר ליווה אותנו בתהליך רכישת דירה ראשונה והיה פשוט מצוין. מהרגע הראשון הרגשנו שיש לנו על מי לסמוך. הוא בדק כל סעיף בחוזה, הסביר לנו בסבלנות על התהליך ודאג לאינטרסים שלנו. מי שמחפש עורך דין מקרקעין אמין ומקצועי – זה הכתובת.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>אמיר שאול</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>בן אדם זהב לפני שהוא עורך דין. היה לנו תהליך די מורכב עם המון תסכול מול המוכרים, ויקיר פשוט ניהל את זה בקור רוח מטורף. הוא היה זמין בשבילנו גם בשעות פחות שגרתיות ודאג להרגיע אותנו כשנכנסנו ללחץ. ממליץ בחום לכל מי שרוצה לעבור עסקת נדל&quot;ן בלי לקבל התקף לב.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>Raz Brosh</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>ליווי משפטי בעסקת מקרקעין מהרגע הראשון ועד הסגירה. בדקו זכויות, עברו סעיף-סעיף בחוזה ודאגו שלא אפול על שטויות יקרות. עבודה רצינית ושקט נפשי.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>Yahav Farbman</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>חיפשנו עורך דין לרכישת דירה שיהיה גם מקצועי וגם בן אדם, ושמחנו שמצאנו את יקיר. הוא עשה לנו סדר בכל הבירוקרטיה, טיפל בנושא המשכנתא והרישום בטאבו ביעילות. חוויית שירות נהדרת.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv"><div class="rh"><b>osher moradi</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>עו&quot;ד איכותי  ואני אומר את זה בתור יועץ משכנתא  שעבד איתו לא פעם אחת..</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>נועם לוי</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>פעם שנייה שאנחנו עושים עסקה דרך המשרד ואין ספק שנחזור גם בעתיד. הכל תמיד מתנהל בצורה כל כך חלקה ומסודרת, בלי לחץ ובלי כאבי ראש של בירוקרטיה. הוא פשוט לוקח על עצמו את כל ההתנהלות ואתה רק צריך לבוא ולקרוא לפני שחותמים. שירות פרימיום.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>Eitan Haviv</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>קנינו דירה מקבלן והבנו מהר מאוד שחייבים מישהו חזק שייצג אותנו. יקיר נכנס לעניינים ושינה את כל התמונה לטובתנו. הוא עשה לנו ממש בית ספר, הסביר לנו בדיוק איפה נמצאים המוקשים בחוזה ונלחם מול עורכי הדין של הקבלן על כל סעיף. הרגשנו שיש לנו גב חזק לכל אורך הדרך.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>נעם פרלמוטר</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>אני בן אדם מאוד חשדן כשזה מגיע לכסף ולחוזים ארוכים, אבל יקיר קנה את האמון שלי כבר בפגישה הראשונה. הוא עבר על כל המסמכים בפינצטה ולא השאיר שום אבן הפוכה. מעבר לזה, הסבלנות שלו לענות לי על אותה שאלה שלוש פעמים עד שאבין פשוט ראויה להערכה.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>Glemm Dabomb</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>מה שאהבתי במיוחד בעבודה מול עו״ד יקיר דבול זה השקיפות והזמינות. בניגוד למשרדים אחרים שבהם אתה רודף אחרי עורך הדין, יקיר מעדכן אותך בכל התפתחות בוואטסאפ או בטלפון, ונותן הרגשה שיש בעל בית שמטפל בנכס שלך. יסודי, מהיר ומקצועי מאוד.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>Viki</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>כמעט וחתמנו על חוזה עם קבלן שהיה מלא בסעיפים דרקוניים, אבל עו״ד יקיר דבול עצר אותנו בזמן. הוא נכנס לעובי הקורה, שינה סעיפים מהותיים מול עורכי הדין של החברה היזמית, ורק כשהכל היה מושלם לטובתנו – חתמנו. הוא הציל אותנו מהמון עוגמת נפש עתידית.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>ivri saunders</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>פנינו אל יקיר דבול - משרד עורכי דין כדי שייצגו אותנו במכירת הנכס שלנו. קיבלנו יחס אישי מהשנייה הראשונה, ללא סינונים וללא מתמחים באמצע. יקיר תקתק את ענייני מיסוי המקרקעין, ניהל את התהליך בשקיפות ונתן לנו ביטחון מוחלט שהעסקה בידיים טובות.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>ella shani</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>למרות שאנחנו גרים בחו&quot;ל, יקיר ניהל עבורנו את מכירת הנכס בנתניה בשלט רחוק בצורה מושלמת. הוא ללא ספק עורך דין בנתניה שאפשר לסמוך עליו בעיניים עצומות, גם מרחוק.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>Ben Halfon</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>יקיר ליווה אותנו בתהליך רכישת דירה ראשונה והיה פשוט מצוין. מהרגע הראשון הרגשנו שיש לנו על מי לסמוך. הוא בדק כל סעיף בחוזה, הסביר לנו בסבלנות על התהליך ודאג לאינטרסים שלנו. מי שמחפש עורך דין מקרקעין אמין ומקצועי – זה הכתובת.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>אמיר שאול</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>בן אדם זהב לפני שהוא עורך דין. היה לנו תהליך די מורכב עם המון תסכול מול המוכרים, ויקיר פשוט ניהל את זה בקור רוח מטורף. הוא היה זמין בשבילנו גם בשעות פחות שגרתיות ודאג להרגיע אותנו כשנכנסנו ללחץ. ממליץ בחום לכל מי שרוצה לעבור עסקת נדל&quot;ן בלי לקבל התקף לב.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>Raz Brosh</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>ליווי משפטי בעסקת מקרקעין מהרגע הראשון ועד הסגירה. בדקו זכויות, עברו סעיף-סעיף בחוזה ודאגו שלא אפול על שטויות יקרות. עבודה רצינית ושקט נפשי.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>Yahav Farbman</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>חיפשנו עורך דין לרכישת דירה שיהיה גם מקצועי וגם בן אדם, ושמחנו שמצאנו את יקיר. הוא עשה לנו סדר בכל הבירוקרטיה, טיפל בנושא המשכנתא והרישום בטאבו ביעילות. חוויית שירות נהדרת.</blockquote><figcaption>ביקורת בגוגל</figcaption></figure><figure class="rv" aria-hidden="true"><div class="rh"><b>osher moradi</b><i class="st" aria-label="5 כוכבים">★★★★★</i></div><blockquote>עו&quot;ד איכותי  ואני אומר את זה בתור יועץ משכנתא  שעבד איתו לא פעם אחת..</blockquote><figcaption>ביקורת בגוגל</figcaption></figure></div></div>'
		. '<div class="in"><div class="acts"><a class="btn" href="' . $U . '%d7%94%d7%9e%d7%9c%d7%a6%d7%95%d7%aa/">לכל הביקורות ←</a><a class="btn2" href="https://maps.app.goo.gl/BkPp4bDusPAQeiDJ8" target="_blank" rel="noopener">לביקורות שלנו בגוגל ←</a></div></div></section>';
	$prof = '<section class="a5" id="a5-prof"><div class="in"><span class="ey">פרופילים ברשת</span><div class="hd"><h2>איפה עוד אפשר למצוא אותנו</h2></div><h3>רשתות חברתיות</h3><div class="pg"><a class="pc" href="https://www.facebook.com/dabullaw" target="_blank" rel="noopener"><svg viewBox="0 0 320 512" aria-hidden="true"><path fill="currentColor" d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z"/></svg><span><b>פייסבוק</b><small>dabullaw</small></span></a><a class="pc" href="https://www.instagram.com/dabullaw" target="_blank" rel="noopener"><svg viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg><span><b>אינסטגרם</b><small>dabullaw@</small></span></a><a class="pc" href="https://www.tiktok.com/@yakir.dabul" target="_blank" rel="noopener"><svg viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/></svg><span><b>טיקטוק</b><small>yakir.dabul@</small></span></a><a class="pc" href="https://www.youtube.com/channel/UCVooMwdZfVT_xo21a-Xpdbg" target="_blank" rel="noopener"><svg viewBox="0 0 576 512" aria-hidden="true"><path fill="currentColor" d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/></svg><span><b>יוטיוב</b><small>הערוץ של המשרד</small></span></a><a class="pc" href="https://www.linkedin.com/in/yakir-dabul-a122022a0" target="_blank" rel="noopener"><svg viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg><span><b>לינקדאין</b><small>יקיר דבול</small></span></a><a class="pc" href="https://x.com/dabullaw" target="_blank" rel="noopener"><svg viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/></svg><span><b>X</b><small>dabullaw@</small></span></a><a class="pc" href="https://wa.me/972505580189" target="_blank" rel="noopener"><svg viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg><span><b>וואטסאפ</b><small>050-5580189</small></span></a></div><h3>הפודקאסט שלנו</h3><div class="pg"><a class="pc" href="https://open.spotify.com/show/1rvKqjufAVwUfrT6YQ9i97" target="_blank" rel="noopener"><svg viewBox="0 0 496 512" aria-hidden="true"><path fill="currentColor" d="M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248 248-111.1 248-248S384.9 8 248 8zm100.7 364.9c-4.2 0-6.8-1.3-10.7-3.6-62.4-37.6-135-39.2-206.7-24.5-3.9 1-9 2.6-11.9 2.6-9.7 0-15.8-7.7-15.8-15.8 0-10.3 6.1-15.2 13.6-16.8 81.9-18.1 165.6-16.5 237 26.2 6.1 3.9 9.7 7.4 9.7 16.5s-7.1 15.4-15.2 15.4zm26.9-65.6c-5.2 0-8.7-2.3-12.3-4.2-62.5-37-155.7-51.9-238.6-29.4-4.8 1.3-7.4 2.6-11.9 2.6-10.7 0-19.4-8.7-19.4-19.4s5.2-17.8 15.5-20.7c27.8-7.8 56.2-13.6 97.8-13.6 64.9 0 127.6 16.1 177 45.5 8.1 4.8 11.3 11 11.3 19.7-.1 10.8-8.5 19.5-19.4 19.5zm31-76.2c-5.2 0-8.4-1.3-12.9-3.9-71.2-42.5-198.5-52.7-280.9-29.7-3.6 1-8.1 2.6-12.9 2.6-13.2 0-23.3-10.3-23.3-23.6 0-13.6 8.4-21.3 17.4-23.9 35.2-10.3 74.6-15.2 117.5-15.2 73 0 149.5 15.2 205.4 47.8 7.8 4.5 12.9 10.7 12.9 22.6 0 13.6-11 23.3-23.2 23.3z"/></svg><span><b>ספוטיפיי</b><small>נדל״ן בגובה העיניים</small></span></a><a class="pc" href="https://podcasts.apple.com/us/podcast/id6831082040" target="_blank" rel="noopener"><svg viewBox="0 0 384 512" aria-hidden="true"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg><span><b>אפל פודקאסטים</b><small>נדל״ן בגובה העיניים</small></span></a></div><h3>פרופילים ומדריכי עורכי דין</h3><div class="pg"><a class="pc" href="https://maps.app.goo.gl/BkPp4bDusPAQeiDJ8" target="_blank" rel="noopener"><span><b>גוגל עסקים</b><small>הפרופיל והביקורות בגוגל</small></span></a><a class="pc" href="https://www.lawreviews.co.il/provider/dabul-yakir" target="_blank" rel="noopener"><span><b>LawReviews</b><small>חוות דעת של לקוחות</small></span></a><a class="pc" href="https://www.din.co.il/lawyers/14701/65412/" target="_blank" rel="noopener"><span><b>דין</b><small>din.co.il</small></span></a><a class="pc" href="https://www.mishpatist.co.il/%D7%A2%D7%95%D7%A8%D7%9A-%D7%93%D7%99%D7%9F/98961/%D7%99%D7%A7%D7%99%D7%A8-%D7%93%D7%91%D7%95%D7%9C" target="_blank" rel="noopener"><span><b>משפטיסט</b><small>mishpatist.co.il</small></span></a><a class="pc" href="https://www.psakdin.co.il/Lawyers/4892" target="_blank" rel="noopener"><span><b>פסקדין</b><small>psakdin.co.il</small></span></a><a class="pc" href="https://www.myattorney.co.il/%D7%90%D7%99%D7%A0%D7%93%D7%A7%D7%A1-%D7%A2%D7%95%D7%A8%D7%9B%D7%99-%D7%93%D7%99%D7%9F/%D7%93%D7%91%D7%95%D7%9C-%D7%99%D7%A7%D7%99%D7%A8-%D7%99%D7%A2%D7%A7%D7%91/" target="_blank" rel="noopener"><span><b>עורך הדין שלי</b><small>myattorney.co.il</small></span></a><a class="pc" href="https://www.d.co.il/80336286/38010/" target="_blank" rel="noopener"><span><b>דפי זהב</b><small>d.co.il</small></span></a><a class="pc" href="https://www.b144.co.il/b144_sip/401D0D1A4370655D4C15001447/" target="_blank" rel="noopener"><span><b>בזק 144</b><small>b144.co.il</small></span></a><a class="pc" href="https://easy.co.il/page/27397524" target="_blank" rel="noopener"><span><b>איזי</b><small>easy.co.il</small></span></a></div></div></section>';
	$ic = array(
		'pin' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
		'vid' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>',
		'park' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"/></svg>',
		'clock' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
	);
	$office = '<section class="a5" id="a5-office"><div class="in"><div class="g"><div><span class="ey">איפה נפגשים</span><h2>המשרד בנתניה</h2><dl>'
		. '<div><dt>' . $ic['pin'] . '</dt><dd><b>רזיאל 1, נתניה, קומת הכניסה</b>מול בית המשפט ומול סניף הדואר המרכזי. כניסה נגישה, בלי מדרגות.</dd></div>'
		. '<div><dt>' . $ic['vid'] . '</dt><dd><b>במשרד, אצלכם בבית או בזום</b>וחלק מהמסמכים נחתמים מרחוק.</dd></div>'
		. '<div><dt>' . $ic['park'] . '</dt><dd><b>חניה</b>חניה בשפע באזור.</dd></div>'
		. '<div><dt>' . $ic['clock'] . '</dt><dd><b>ראשון עד חמישי, 9:00-18:00</b>שישי ושבת סגור.</dd></div>'
		. '</dl><div class="acts"><a class="btn" href="tel:098613413">התקשרו: 09-8613413</a><a class="btn2" href="' . $U . '%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/">השאירו פרטים</a></div></div>'
		. '<div class="ph"><figure><img src="' . $W . '2026/11/office-signing-day-20261126.jpg" alt="יום חתימה במשרד" loading="lazy"><figcaption>יום חתימה במשרד</figcaption></figure>'
		. '<figure><img src="' . $W . '2026/11/dabul-office-entrance-raziel1.webp" alt="הכניסה למשרד, רזיאל 1 נתניה" loading="lazy"><figcaption>הכניסה למשרד, רזיאל 1</figcaption></figure>'
		. '<figure><img src="' . $W . '2026/10/netanya-court-opposite-office.jpg" alt="בית המשפט בנתניה, מול המשרד" loading="lazy"><figcaption>בית המשפט, מול המשרד</figcaption></figure>'
		. '<figure><img src="' . $W . '2026/10/yakir-dabul-about.webp" alt="עו״ד יקיר דבול" loading="lazy" style="object-position:50% 15%"><figcaption>עו״ד יקיר דבול</figcaption></figure></div></div></div></section>';
	$vjs = '<script>(function(){var b=document.querySelector("#a5-meet .a5v");if(!b)return;b.addEventListener("click",function(){var v=document.createElement("video");v.src=b.getAttribute("data-src");v.controls=true;v.autoplay=true;v.playsInline=true;v.setAttribute("playsinline","");b.parentNode.replaceChild(v,b);var p=v.play();if(p&&p.catch)p.catch(function(){});});})();</script>';
	$bar = $vjs;
	return array('top' => $css . $meet, 'how' => $how . $rev, 'areas' => $ar, 'office' => $office . $prof, 'bar' => $bar);
} }
add_action('template_redirect', function () {
	if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST) || !is_page(992)) return;
	$q = isset($_SERVER['QUERY_STRING']) ? $_SERVER['QUERY_STRING'] : '';
	ob_start(function ($html) {
		if (!is_string($html) || stripos($html, '<html') === false || strpos($html, 'id="a5-meet"') !== false) return $html;
		$P = dabul_ab5_parts();
		// insert from the bottom of the page up, so earlier positions stay valid
		foreach (array(array('67d89495', 'office', 'before'), array('3e66540c', 'areas', 'after'), array('5a1f0f6c', 'how', 'after'), array('6f7001b9', 'top', 'after')) as $x) {
			$b = dabul_ab5_block($html, $x[0]);
			if (!$b) continue;
			$at = $x[2] === 'after' ? $b[1] : $b[0];
			$html = substr($html, 0, $at) . $P[$x[1]] . substr($html, $at);
		}
		// structured data: the profiles above as sameAs of the Person (Yakir), so Google and AI engines link them to him
		$same = array('https://www.facebook.com/dabullaw', 'https://www.instagram.com/dabullaw', 'https://www.tiktok.com/@yakir.dabul', 'https://www.youtube.com/channel/UCVooMwdZfVT_xo21a-Xpdbg', 'https://www.linkedin.com/in/yakir-dabul-a122022a0', 'https://x.com/dabullaw', 'https://open.spotify.com/show/1rvKqjufAVwUfrT6YQ9i97', 'https://podcasts.apple.com/us/podcast/id6831082040', 'https://maps.app.goo.gl/BkPp4bDusPAQeiDJ8', 'https://www.lawreviews.co.il/provider/dabul-yakir', 'https://www.din.co.il/lawyers/14701/65412/', 'https://www.mishpatist.co.il/%D7%A2%D7%95%D7%A8%D7%9A-%D7%93%D7%99%D7%9F/98961/%D7%99%D7%A7%D7%99%D7%A8-%D7%93%D7%91%D7%95%D7%9C', 'https://www.psakdin.co.il/Lawyers/4892', 'https://www.myattorney.co.il/%D7%90%D7%99%D7%A0%D7%93%D7%A7%D7%A1-%D7%A2%D7%95%D7%A8%D7%9B%D7%99-%D7%93%D7%99%D7%9F/%D7%93%D7%91%D7%95%D7%9C-%D7%99%D7%A7%D7%99%D7%A8-%D7%99%D7%A2%D7%A7%D7%91/');
		$html = preg_replace_callback('#<script type="application/ld\\+json"([^>]*)>(.*?)</script>#s', function ($m) use ($same) {
			if (strpos($m[2], '#yakir-dabul') === false && strpos($m[2], '"WebPage"') === false) return $m[0];
			$ld = json_decode($m[2], true);
			if (!is_array($ld)) return $m[0];
			$hit = false;
			$walk = function (&$n) use (&$walk, &$hit, $same) {
				if (!is_array($n)) return;
				if (isset($n['@type']) && $n['@type'] === 'Person' && isset($n['@id']) && strpos($n['@id'], '#yakir-dabul') !== false) {
					$n['sameAs'] = array_values(array_unique(array_merge(isset($n['sameAs']) ? (array) $n['sameAs'] : array(), $same)));
					if (empty($n['description'])) $n['description'] = 'עורך דין מקרקעין בנתניה משנת 2021. משקיע נדל״ן בעצמו, ובודק כל עסקה גם מהצד המשפטי וגם מהצד הכלכלי. מלווה קנייה ומכירה של דירות, קנייה מקבלן, התחדשות עירונית, מיסוי מקרקעין, ירושות ורישום זכויות.';
					$mem = isset($n['memberOf']) ? (array) $n['memberOf'] : array();
					if (isset($mem['@type'])) $mem = array($mem);
					foreach (array('פורום קניין ומקרקעין, לשכת עורכי הדין', 'פורום התחדשות עירונית, לשכת עורכי הדין') as $o) $mem[] = array('@type' => 'Organization', 'name' => $o);
					$n['memberOf'] = $mem;
					$cred = isset($n['hasCredential']) ? (array) $n['hasCredential'] : array();
					if (isset($cred['@type'])) $cred = array($cred);
					$have = strtolower(wp_json_encode($cred, JSON_UNESCAPED_UNICODE));
					foreach (array(array('רישיון', 'רישיון עריכת דין', 'לשכת עורכי הדין בישראל'), array('ייפוי כוח מתמשך', 'מורשה לעריכת ייפוי כוח מתמשך', 'משרד המשפטים, האפוטרופוס הכללי'), array('התחדשות עירונית', 'קורס התחדשות עירונית, 48 שעות אקדמיות', 'הקריה האקדמית אונו'), array('מיסוי מקרקעין', 'השתלמות במיסוי מקרקעין', 'המדרשה, האקדמיה הארצית לעורכי דין')) as $c2)
						if (strpos($have, $c2[0]) === false) $cred[] = array('@type' => 'EducationalOccupationalCredential', 'name' => $c2[1], 'recognizedBy' => array('@type' => 'Organization', 'name' => $c2[2]));
					$n['hasCredential'] = $cred;
					$n['knowsAbout'] = array_values(array_unique(array_merge(isset($n['knowsAbout']) ? (array) $n['knowsAbout'] : array(), array('קנייה ומכירה של דירות', 'רכישת דירה מקבלן', 'נדל״ן מסחרי', 'ליווי משקיעי נדל״ן', 'ליקויי בנייה', 'פירוק שיתוף במקרקעין', 'עסקאות קומבינציה', 'פינוי מושכר', 'העברה ללא תמורה'))));
					$n['subjectOf'] = array_merge(isset($n['subjectOf']) ? (isset($n['subjectOf']['@type']) ? array($n['subjectOf']) : (array) $n['subjectOf']) : array(), array(array('@type' => 'VideoObject', 'name' => 'נעים להכיר, עו״ד יקיר דבול', 'description' => 'סרטון היכרות קצר עם עו״ד יקיר דבול, עורך דין מקרקעין בנתניה.', 'thumbnailUrl' => 'https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video-poster.webp', 'contentUrl' => 'https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video.mp4', 'uploadDate' => '2026-11-08T12:00:00+02:00', 'duration' => 'PT59S', 'inLanguage' => 'he')));
					$hit = true;
				}
				if (isset($n['@type']) && $n['@type'] === 'WebPage' && isset($n['@id']) && stripos(rawurldecode($n['@id']), 'אודות-המשרד') !== false) {
					$n['@type'] = array('WebPage', 'AboutPage', 'ProfilePage');
					$n['mainEntity'] = array('@id' => 'https://dabullaw.co.il/#yakir-dabul');
					$hit = true;
				}
				foreach ($n as &$c) if (is_array($c)) $walk($c);
			};
			$walk($ld);
			if (!$hit) return $m[0];
			return '<script type="application/ld+json"' . $m[1] . '>' . wp_json_encode($ld, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . '</script>';
		}, $html);
		$html = str_replace('</body>', $P['bar'] . '</body>', $html);
		return $html;
	});
}, 9);
// one time: clear the cached copy of the About page so every visitor gets the new version
add_action('init', function () {
	if (get_option('dabul_about_purged') === '20261129b') return;
	update_option('dabul_about_purged', '20261129b', false);
	if (function_exists('rocket_clean_post')) rocket_clean_post(992);
}, 99);
