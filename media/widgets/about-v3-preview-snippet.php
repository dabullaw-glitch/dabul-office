/* dabul: About page (992), new version for Yakir to review (28.11.2026). PREVIEW ONLY: shown only with ?dblprev=about3,
   nobody else sees it. Real estate focus first, the intro video, a slot for his personal story, education and recognition,
   simpler "who I accompany" and office, the debt section hidden. Nothing in Elementor is changed.
   Source: media/widgets/about-v3-preview-snippet.php. To remove: deactivate this snippet. */
if (!function_exists('dabul_abv3_block')) { function dabul_abv3_block($html, $cls) {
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
if (!function_exists('dabul_abv3_html')) { function dabul_abv3_html() {
	return <<<'DBLABV3'
<style>
  .abx{direction:rtl;font-family:"Noto Local",sans-serif;color:#141414;padding:80px 30px}
  .abx *{box-sizing:border-box;font-family:inherit}
  .abx .in{max-width:1180px;margin:0 auto}
  .abx h2{font-size:40px;font-weight:700;margin:0;line-height:1.2}
  .abx .sub{font-size:19px;color:#a88a4c;margin-top:8px}
  .abx .dvr{width:120px;height:2px;background:#d6b25e;margin:20px 0 0}
  .abx .hdc{text-align:center}.abx .hdc .dv{position:relative;width:200px;height:1px;background:#a8a8a8;margin:22px auto 0}.abx .hdc .dv:after{content:"";position:absolute;left:50%;top:-1px;width:44px;height:3px;margin-left:-22px;background:#d6b25e}
  .abx p{font-size:18px;line-height:1.85;color:#54595f;margin:0 0 16px}
  .abx .btn{display:inline-flex;align-items:center;gap:8px;background:#e7cd96;color:#141414!important;border-radius:6px;padding:13px 26px;font-size:16.5px;font-weight:600;text-decoration:none!important}
  .abx .btn2{display:inline-flex;align-items:center;gap:8px;border:1.5px solid #d6b25e;color:#141414!important;border-radius:6px;padding:12px 24px;font-size:16px;font-weight:600;text-decoration:none!important;background:#fff;direction:ltr}
  /* top */
  #ab-top{background:#fff;padding-top:70px}
  #ab-top .g{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:70px;align-items:center}
  #ab-top h1{font-size:50px;font-weight:700;margin:0;line-height:1.15}
  #ab-top .lead{font-size:21px;line-height:1.75;color:#141414;margin-top:22px}
  #ab-top .acts{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}
  #ab-top .vid{position:relative;border-radius:14px;overflow:hidden;aspect-ratio:9/14;background:#141414;cursor:pointer;box-shadow:0 20px 44px rgba(20,20,40,.16)}
  #ab-top .vid img{width:100%;height:100%;object-fit:cover;object-position:50% 25%;display:block}
  #ab-top .vid .bar{position:absolute;left:0;right:0;bottom:0;padding:60px 20px 18px;background:linear-gradient(180deg,rgba(20,20,22,0),rgba(20,20,22,.9));display:flex;align-items:center;gap:12px;color:#fff;font-size:17px;font-weight:700}
  #ab-top .vid .bar i{flex:0 0 46px;height:46px;border-radius:50%;background:#e7cd96;display:flex;align-items:center;justify-content:center}#ab-top .vid .bar i svg{width:17px;height:17px;margin-left:3px;fill:#141414}
  #ab-top .vid .bar small{display:block;font-size:13px;font-weight:500;color:#e7cd96}
  #ab-top .story{margin-top:64px;padding-top:44px;border-top:1px solid #ece7da;display:grid;grid-template-columns:260px minmax(0,1fr);gap:50px}
  #ab-top .story h2{font-size:30px}
  #ab-top .draft{border:1.5px dashed #c9b27a;background:#fdfbf5;border-radius:8px;padding:20px 22px;color:#7a6a45;font-size:16.5px;line-height:1.8}
  #ab-top .draft b{display:block;color:#141414;margin-bottom:6px}
  /* credentials */
  #ab-cred{background:#f8f8fd}
  #ab-cred .cols{display:grid;grid-template-columns:1fr 1fr;gap:60px;margin-top:40px}
  #ab-cred h3{font-size:22px;font-weight:700;margin:0 0 8px}
  #ab-cred ul{list-style:none;margin:0;padding:0}
  #ab-cred li{padding:15px 0;border-bottom:1px solid #e6e1d4;font-size:17px;line-height:1.6;color:#141414}
  #ab-cred li span{display:block;font-size:15px;color:#6a6f76;margin-top:2px}
  #ab-cred .nums{display:grid;grid-template-columns:repeat(4,1fr);margin-top:50px;background:#141414;border-radius:10px;overflow:hidden}
  #ab-cred .nums div{padding:22px 10px;text-align:center;color:#cfccc6;font-size:14.5px}#ab-cred .nums div+div{border-right:1px solid rgba(255,255,255,.12)}
  #ab-cred .nums b{display:block;font-size:30px;color:#d6b25e;margin-bottom:4px;direction:ltr}
  #ab-cred .press{margin-top:34px;text-align:center;color:#6a6f76;font-size:15.5px}#ab-cred .press b{color:#141414;font-weight:700}
  /* who */
  #ab-who{background:#fff}
  #ab-who .g{display:grid;grid-template-columns:380px minmax(0,1fr);gap:70px;align-items:start;margin-top:10px}
  #ab-who .rows{border-top:1px solid #e6e1d4}
  #ab-who .row{display:grid;grid-template-columns:230px minmax(0,1fr);gap:24px;padding:20px 0;border-bottom:1px solid #e6e1d4}
  #ab-who .row b{font-size:18.5px;font-weight:700}
  #ab-who .row span{font-size:16px;line-height:1.75;color:#54595f}
  #ab-who .pq{margin-top:26px;padding:16px 20px;border-right:3px solid #d6b25e;background:#faf7ef;font-size:18px;font-weight:600;line-height:1.6}
  #ab-who .rev{margin-top:34px}
  #ab-who .rev .t{display:flex;align-items:center;gap:10px;font-size:15px;color:#6a6f76}#ab-who .rev .t b{font-size:26px;color:#141414}#ab-who .rev .t i{font-style:normal;color:#f4b400;letter-spacing:2px}
  #ab-who blockquote{margin:16px 0 0;font-size:16.5px;line-height:1.8;color:#141414}
  #ab-who cite{display:block;font-style:normal;font-size:14px;color:#a88a4c;margin-top:6px}
  /* office */
  #ab-office{background:#f8f8fd}
  #ab-office .g{display:grid;grid-template-columns:minmax(0,1fr) 480px;gap:60px;align-items:stretch;margin-top:10px}
  #ab-office dl{margin:26px 0 0;border-top:1px solid #e6e1d4}
  #ab-office dl div{display:grid;grid-template-columns:150px minmax(0,1fr);gap:16px;padding:15px 0;border-bottom:1px solid #e6e1d4;font-size:16.5px;line-height:1.6}
  #ab-office dt{font-weight:700;color:#141414}#ab-office dd{margin:0;color:#54595f}
  #ab-office .acts{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}
  #ab-office .ph{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:10px;min-height:420px}
  #ab-office .ph figure{margin:0;position:relative;border-radius:8px;overflow:hidden;background:#ddd}
  #ab-office .ph figure:first-child{grid-row:1 / span 2}
  #ab-office .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  #ab-office .ph figcaption{position:absolute;right:0;left:0;bottom:0;padding:24px 12px 9px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.6));color:#fff;font-size:13.5px;font-weight:600}
  #ab-office .prof{margin-top:28px;font-size:15px;color:#6a6f76;line-height:2}
  #ab-office .prof a{color:#a88a4c!important;font-weight:700;text-decoration:underline;text-underline-offset:4px;margin-left:12px}
  @media (max-width:767px){.abx{padding:52px 20px}.abx h2{font-size:30px}#ab-top{padding-top:40px}#ab-top h1{font-size:36px}#ab-top .lead{font-size:18px}
    #ab-top .g,#ab-top .story,#ab-cred .cols,#ab-who .g,#ab-office .g{grid-template-columns:1fr;gap:28px}#ab-top .vid{aspect-ratio:4/5}
    #ab-top .acts .btn,#ab-top .acts .btn2,#ab-office .acts a{width:100%;justify-content:center}
    #ab-cred .nums{grid-template-columns:1fr 1fr}#ab-cred .nums div:nth-child(3){border-right:0}#ab-cred .nums div:nth-child(n+3){border-top:1px solid rgba(255,255,255,.12)}
    #ab-who .row{grid-template-columns:1fr;gap:4px}#ab-office dl div{grid-template-columns:110px minmax(0,1fr)}#ab-office .ph{min-height:300px}}
  
  [data-id="47a3db77"],[data-id="7320ea86"],[data-id="1de93681"],.elementor-element-347ff4b6{display:none!important}
  #ab-prevbar{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#C5A25A;color:#141414;font:700 15px/1.4 "Noto Local",Arial,sans-serif;text-align:center;padding:9px 12px;direction:rtl}
  #ab-vm{position:fixed;inset:0;z-index:100000;background:rgba(14,14,16,.88);display:flex;align-items:center;justify-content:center;padding:24px}
  #ab-vm video{width:min(420px,92vw);max-height:86vh;aspect-ratio:9/16;border-radius:12px;border:1.5px solid #d6b25e;background:#000}
  #ab-vm button{position:absolute;top:18px;left:18px;width:44px;height:44px;border-radius:50%;border:1.5px solid #d6b25e;background:#141414;color:#fff;font-size:22px;cursor:pointer}</style>
  <section class="abx" id="ab-top"><div class="in"><div class="g"><div>
    <h1>יקיר דבול, עורך דין מקרקעין</h1><div class="dvr"></div>
    <p class="lead">אני מלווה קונים, מוכרים ובעלי דירות בעסקאות נדל״ן ובפרויקטים של פינוי בינוי ותמ״א 38, מהבדיקה הראשונה ועד רישום הזכויות בטאבו. בכל שנה אני מלווה יותר מ־100 עסקאות מקרקעין בנתניה ובשרון, באופן אישי.</p>
    <p>המשרד ברזיאל 1 בנתניה, מול בית המשפט. נפגשים במשרד, אצלכם בבית או בזום, ואפשר לחתום מרחוק.</p>
    <div class="acts"><a class="btn" href="https://dabullaw.co.il/%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/">לתיאום שיחת ייעוץ ←</a><a class="btn2" href="tel:098613413">09-8613413</a></div></div>
    <div class="vid" id="ab-vid" role="button" tabindex="0" aria-label="צפו בסרטון ההיכרות"><img src="https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video-poster.webp" alt="סרטון היכרות עם עו״ד יקיר דבול"><div class="bar"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></i><div>צפו בסרטון ההיכרות<small>דקה אחת</small></div></div></div></div>
    <div class="story"><div><h2>למה אני עושה את זה</h2><div class="dvr"></div></div>
    <div class="draft"><b>כאן ייכנס סיפור אישי קצר, בגוף ראשון ובמילים שלך (בערך 150 מילים).</b>למשל: למה בחרת בנדל״ן, מקרה אחד שזכור לך ושינה את הדרך שבה אתה עובד, ומה חשוב לך שלקוח ירגיש ביום החתימה. אכתוב טיוטה רק אחרי שתספר לי, כדי שלא יהיה כאן משהו שלא קרה.</div></div></div></section>
  <section class="abx" id="ab-cred"><div class="in"><div class="hdc"><h2>השכלה, רישיונות והכרה מקצועית</h2><div class="dv"></div></div>
    <div class="cols"><div><h3>השכלה ורישיונות</h3><ul>
      <li>תואר ראשון במשפטים (LL.B.)<span>המכללה האקדמית נתניה</span></li>
      <li>רישיון עריכת דין<span>לשכת עורכי הדין בישראל, משנת 2021, מספר רישיון 90037</span></li>
      <li>הסמכה לעריכת ייפוי כוח מתמשך<span>משרד המשפטים, האפוטרופוס הכללי</span></li>
      <li>קורס התחדשות עירונית, 48 שעות אקדמיות<span>הקריה האקדמית אונו</span></li>
      <li>השתלמות במיסוי מקרקעין<span>המדרשה, האקדמיה הארצית לעורכי דין</span></li></ul></div>
    <div><h3>הכרה ותפקידים</h3><ul>
      <li>נבחר לדירוג LB10 2026 של לובאז<span>בין המשרדים המובילים בישראל במקרקעין, ובליקויי בנייה ונזקי רכוש</span></li>
      <li>ממונה מטעם בית המשפט<span>לרישום בתים משותפים</span></li>
      <li>חבר ב־5 ועדות בלשכת עורכי הדין, מחוז מרכז<span>קניין ומקרקעין, התחדשות עירונית, ועדת הקשר נתניה, הוצאה לפועל, חדלות פירעון</span></li>
      <li>הופעות בתקשורת<span>ערוץ 13, ישראל היום, וואלה נדל״ן, ביזפורטל</span></li></ul></div></div>
    <div class="nums"><div><b>+100</b>עסקאות מקרקעין בשנה</div><div><b>5.0 ★</b>137 ביקורות בגוגל</div><div><b>5</b>ועדות בלשכה</div><div><b>LB10</b>דירוג 2026, מקרקעין</div></div></div></section>
  <section class="abx" id="ab-who"><div class="in"><div class="g"><div><h2>את מי אני מלווה</h2><div class="dvr"></div>
    <p style="margin-top:20px">כל לקוח מקבל ליווי ישיר שלי, מהפגישה הראשונה ועד הסוף.</p>
    <div class="pq">בפינוי בינוי ובתמ״א 38 אני מייצג את בעלי הדירות מול היזם.</div>
    <div class="rev"><div class="t"><b>5.0</b><i>★★★★★</i>137 ביקורות בגוגל</div>
      <blockquote>”יקיר פישט לנו את הכל, תרגם את המושגים המשפטיים המסובכים לשפה יומיומית וליווה אותנו צעד אחר צעד עד לחתימה.“</blockquote><cite>Ido Ben haim, ביקורת בגוגל</cite></div></div>
    <div class="rows">
      <div class="row"><b>קונים ומוכרים של דירות ובתים</b><span>ליווי ברכישה ובמכירה, רישום זכויות בטאבו, מס שבח ומס רכישה, העברת דירה במשפחה.</span></div>
      <div class="row"><b>קונים מקבלן</b><span>בדיקת חוזה הקבלן לפני חתימה, איחור במסירה, ליקויי בנייה ונזקי רכוש.</span></div>
      <div class="row"><b>בעלי דירות בהתחדשות עירונית</b><span>פינוי בינוי ותמ״א 38, ייצוג נציגות הדיירים מול היזם.</span></div>
      <div class="row"><b>משקיעים, בעלי קרקע ושותפים</b><span>עסקאות קומבינציה, פירוק שיתוף במקרקעין, ליווי משקיעים והקמת חברה.</span></div>
      <div class="row"><b>משפחות שמתכננות קדימה</b><span>צוואות וירושות, ייפוי כוח מתמשך.</span></div></div></div></div></section>
  <section class="abx" id="ab-office"><div class="in"><div class="g"><div><h2>המשרד בנתניה</h2><div class="dvr"></div>
    <dl><div><dt>כתובת</dt><dd>רזיאל 1, נתניה, קומת הכניסה. מול בית המשפט ומול סניף הדואר המרכזי.</dd></div>
      <div><dt>נגישות וחניה</dt><dd>כניסה בלי מדרגות, וחניה בשפע באזור.</dd></div>
      <div><dt>איפה נפגשים</dt><dd>במשרד, אצלכם בבית או בזום. אפשר לחתום על רוב המסמכים מרחוק.</dd></div>
      <div><dt>שעות פעילות</dt><dd>ראשון עד חמישי, 9:00 עד 18:00. שישי ושבת סגור.</dd></div></dl>
    <div class="acts"><a class="btn" href="tel:098613413">התקשרו: 09-8613413</a><a class="btn2" style="direction:rtl" href="https://dabullaw.co.il/%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/">השאירו פרטים</a></div>
    <div class="prof">פרופילים ברשת: <a href="https://www.lawreviews.co.il/provider/dabul-yakir" target="_blank" rel="noopener">LawReviews</a><a href="https://www.din.co.il/lawyers/14701/65412/" target="_blank" rel="noopener">דין</a><a href="https://www.mishpatist.co.il/%D7%A2%D7%95%D7%A8%D7%9A-%D7%93%D7%99%D7%9F/98961/%D7%99%D7%A7%D7%99%D7%A8-%D7%93%D7%91%D7%95%D7%9C" target="_blank" rel="noopener">משפטיסט</a><a href="https://www.psakdin.co.il/Lawyers/4892" target="_blank" rel="noopener">פסק דין</a><a href="https://www.linkedin.com/in/yakir-dabul-a122022a0" target="_blank" rel="noopener">לינקדאין</a></div></div>
    <div class="ph"><figure><img src="https://dabullaw.co.il/wp-content/uploads/2026/11/dabul-office-entrance-raziel1.webp" alt=""><figcaption>הכניסה למשרד, רזיאל 1</figcaption></figure>
      <figure><img src="https://dabullaw.co.il/wp-content/uploads/2026/11/office-signing-day-20261126.jpg" alt=""><figcaption>יום חתימה במשרד</figcaption></figure>
      <figure><img src="https://dabullaw.co.il/wp-content/uploads/2026/10/netanya-court-opposite-office.jpg" alt=""><figcaption>בית המשפט, מול המשרד</figcaption></figure></div></div></div></section><div id="ab-prevbar">תצוגה מקדימה בלבד: רק מי שיש לו את הקישור הזה רואה את הגרסה הזו. העמוד באתר לא השתנה.</div><script>(function(){var v=document.getElementById('ab-vid');if(!v)return;function op(){var m=document.createElement('div');m.id='ab-vm';m.innerHTML='<video src="https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video.mp4" poster="https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video-poster.webp" controls autoplay playsinline></video><button type="button" aria-label="סגירה">×</button>';document.body.appendChild(m);m.addEventListener('click',function(e){if(e.target===m||e.target.tagName==='BUTTON'){m.remove();}});}v.addEventListener('click',op);v.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();op();}});})();</script>
DBLABV3;
} }
add_action('template_redirect', function () {
	if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST) || !is_page(992)) return;
	$q = isset($_SERVER['QUERY_STRING']) ? $_SERVER['QUERY_STRING'] : '';
	if (strpos($q, 'dblprev=about3') === false) return;
	if (!defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
	ob_start(function ($html) {
		if (!is_string($html) || stripos($html, '<html') === false || strpos($html, 'id="ab-top"') !== false) return $html;
		$b = dabul_abv3_block($html, '6f7001b9');
		if (!$b) return $html;
		$html = substr($html, 0, $b[0]) . dabul_abv3_html() . substr($html, $b[1]);
		return str_replace('<head>', '<head><meta name="robots" content="noindex,nofollow">', $html);
	});
}, 9);
