/*
 * dabul: Case stories v2 preview (29.11.2026)
 * Preview only. Changes nothing unless the address has ?dblprev=cases2 on the case stories category (id 119).
 * Replaces the posts grid (Elementor loop widget aaa0b77) with the v2 design. noindex, not cached.
 * Source of the design: tools/probe/sketches/cases-page2.js
 */
if (!function_exists('dabul_cs2_block')) { function dabul_cs2_block($html, $cls) {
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
if (!function_exists('dabul_cs2_html')) { function dabul_cs2_html() {
	return <<<'DBLCS2'
<style>.e-con:has(#dcs2){padding-top:0!important}#dcs2-prev{position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#141414;color:#e7cd96;text-align:center;font:600 15px/1.4 "Noto Local",sans-serif;padding:10px 14px;direction:rtl}</style><style>
  #dcs2{width:100%;max-width:100%;min-width:0;flex:1 1 100%;direction:rtl;font-family:"Noto Local",sans-serif;color:#141414;padding:0 24px 80px}#dcs2 *{box-sizing:border-box;font-family:inherit}
  #dcs2 .wrap{max-width:1240px;margin:0 auto}
  #dcs2 .bar{min-width:0;position:relative;z-index:2;margin-top:-34px;background:#fff;border-radius:12px;box-shadow:0 10px 30px rgba(20,20,40,.08);padding:22px 30px 18px}
  #dcs2 .intro{text-align:center;font-size:17.5px;line-height:1.8;color:#54595f;margin:0 auto 14px;max-width:820px}
  #dcs2 .fl{display:flex;justify-content:center;flex-wrap:wrap;gap:4px 28px;border-bottom:1px solid #ece7da}
  #dcs2 .fl button{background:none;border:0;padding:12px 2px;font-size:16.5px;font-weight:600;color:#54595f;cursor:pointer;border-bottom:3px solid transparent;margin-bottom:-1px}
  #dcs2 .fl button i{font-style:normal;font-size:13px;color:#a88a4c;margin-right:5px}
  #dcs2 .fl button[aria-pressed=true]{color:#141414;border-bottom-color:#d6b25e}
  #dcs2 .kwl{text-align:center;font-size:14.5px;line-height:2.1;color:#6a6f76;margin-top:10px}
  #dcs2 .kwl b{color:#141414;margin-left:6px}#dcs2 .kwl a{display:inline-block;white-space:nowrap;color:#a88a4c!important;text-decoration:none!important;margin:0 8px;font-weight:600}
  #dcs2 .kwl a.on{text-decoration:underline!important;text-underline-offset:5px}
  #dcs2 .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin-top:40px}
  #dcs2 .cc{min-width:0;background:#fff;border-radius:12px;padding:12px;box-shadow:0 4px 18px rgba(20,20,40,.06);display:flex;flex-direction:column}
  #dcs2 .cc .im{display:block;border-radius:8px;overflow:hidden;aspect-ratio:16/9;background:#eee}#dcs2 .cc .im img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}
  #dcs2 .cc:hover .im img{transform:scale(1.04)}
  #dcs2 .bd{padding:16px 10px 8px;display:flex;flex-direction:column;flex:1}
  #dcs2 .mt{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  #dcs2 .pl{background:#f5ecd6;color:#8a6d2f;border-radius:20px;padding:3px 12px;font-size:13.5px;font-weight:700}
  #dcs2 .kd{font-size:13px;color:#8a8d93}
  #dcs2 h3{margin:12px 0 0;font-size:21px;font-weight:700;line-height:1.4}#dcs2 h3 a{color:#141414!important;text-decoration:none!important}
  #dcs2 .kw{margin-top:8px;font-size:13.5px;color:#8a8d93}#dcs2 .kw span+span:before{content:" · "}
  #dcs2 p{margin:10px 0 0;font-size:15.5px;line-height:1.8;color:#54595f}
  #dcs2 .ls{margin-top:14px;padding:12px 14px;background:#faf7ef;border-right:3px solid #d6b25e;font-size:15px;line-height:1.7}
  #dcs2 .lk{margin-top:auto;padding-top:16px;display:flex;flex-direction:column;gap:7px}
  #dcs2 .go{color:#a88a4c!important;font-weight:700;font-size:15.5px;text-decoration:none!important}
  #dcs2 .sv{color:#141414!important;font-size:14.5px;text-decoration:underline!important;text-underline-offset:4px;text-decoration-color:#d6b25e!important}
  #dcs2 .cc.big{grid-column:span 2;flex-direction:row;gap:6px}#dcs2 .cc.big .im{flex:0 0 52%;aspect-ratio:auto;min-height:330px}
  #dcs2 .cc.big .bd{padding:14px 22px 10px}#dcs2 .cc.big h3{font-size:25px}#dcs2 .cc.big p{font-size:16.5px}
  #dcs2 .cta2{grid-column:1/-1;background:#141414;border-radius:12px;padding:30px 40px;display:flex;align-items:center;justify-content:space-between;gap:20px;color:#fff}
  #dcs2 .cta2 b{display:block;font-size:26px;color:#e7cd96}#dcs2 .cta2 span{display:block;margin-top:4px;font-size:16.5px;color:#cfccc6}
  #dcs2 .cta2 a{flex:0 0 auto;background:#e7cd96;color:#141414!important;border-radius:6px;padding:14px 28px;font-size:16.5px;font-weight:600;text-decoration:none!important}
  #dcs2 .nt{text-align:center;font-size:13.5px;line-height:1.7;color:#8a8d93;margin-top:34px}
  @media (max-width:1024px){#dcs2 .grid{grid-template-columns:repeat(2,minmax(0,1fr))}#dcs2 .cc.big{grid-column:1/-1}}
  @media (max-width:767px){#dcs2{padding:0 16px 56px}#dcs2 .bar{margin-top:-24px;padding:16px 14px 12px}#dcs2 .intro{font-size:15.5px}
    #dcs2 .fl{justify-content:flex-start;flex-wrap:nowrap;overflow-x:auto;gap:20px;scrollbar-width:none}#dcs2 .fl button{white-space:nowrap;font-size:15.5px}
    #dcs2 .kwl{text-align:right;white-space:nowrap;overflow-x:auto;scrollbar-width:none;line-height:1.6;padding-bottom:4px}
    #dcs2 .grid{grid-template-columns:minmax(0,1fr);gap:20px;margin-top:26px}#dcs2 .cc.big{flex-direction:column}#dcs2 .cc.big .im{flex:none;aspect-ratio:16/9;min-height:0}
    #dcs2 .cc.big .bd{padding:16px 10px 8px}#dcs2 .cc.big h3,#dcs2 h3{font-size:19.5px}#dcs2 .cc.big p{font-size:15.5px}
    #dcs2 .cta2{flex-direction:column;align-items:stretch;text-align:center;padding:26px 20px}#dcs2 .cta2 a{text-align:center}}
  </style><div id="dcs2"><div class="wrap">
  <div class="bar"><p class="intro">מקרים מהמשרד ומקרים להמחשה מעולם הנדל״ן: מה קרה, מה בודקים, ומה כדאי לדעת לפני שחותמים.</p>
    <div class="fl" role="group" aria-label="סינון לפי נושא"><button type="button" data-f="הכל" aria-pressed="true">הכל<i>10</i></button><button type="button" data-f="קניית דירה" aria-pressed="false">קניית דירה<i>1</i></button><button type="button" data-f="מכירת דירה" aria-pressed="false">מכירת דירה<i>2</i></button><button type="button" data-f="רכישה מקבלן" aria-pressed="false">רכישה מקבלן<i>2</i></button><button type="button" data-f="מיסוי מקרקעין" aria-pressed="false">מיסוי מקרקעין<i>2</i></button><button type="button" data-f="ירושה ונחלות" aria-pressed="false">ירושה ונחלות<i>2</i></button><button type="button" data-f="התחדשות עירונית" aria-pressed="false">התחדשות עירונית<i>1</i></button></div>
    <div class="kwl"><b>מילות מפתח:</b><a href="#" data-kw="חוזה קבלן">חוזה קבלן</a><a href="#" data-kw="הבטחות בעל פה">הבטחות בעל פה</a><a href="#" data-kw="עיקולים">עיקולים</a><a href="#" data-kw="הערת אזהרה">הערת אזהרה</a><a href="#" data-kw="נסח טאבו">נסח טאבו</a><a href="#" data-kw="לוח תשלומים">לוח תשלומים</a><a href="#" data-kw="זיכרון דברים">זיכרון דברים</a><a href="#" data-kw="תיווך">תיווך</a><a href="#" data-kw="מס רכישה">מס רכישה</a><a href="#" data-kw="תכנון מס">תכנון מס</a><a href="#" data-kw="נחלה">נחלה</a><a href="#" data-kw="רמ״י">רמ״י</a><a href="#" data-kw="בן ממשיך">בן ממשיך</a><a href="#" data-kw="משפרי דיור">משפרי דיור</a><a href="#" data-kw="פירוק שיתוף">פירוק שיתוף</a><a href="#" data-kw="דירה בירושה">דירה בירושה</a><a href="#" data-kw="מדד תשומות הבנייה">מדד תשומות הבנייה</a><a href="#" data-kw="הצמדה">הצמדה</a><a href="#" data-kw="פינוי בינוי">פינוי בינוי</a><a href="#" data-kw="הסכם עם יזם">הסכם עם יזם</a></div></div>
  <div class="grid"><article class="cc big" data-c="רכישה מקבלן" data-k="חוזה קבלן|הבטחות בעל פה"><a class="im" href="https://dabullaw.co.il/%d7%a7%d7%a0%d7%99%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f-%d7%9c%d7%9c%d7%90-%d7%a2%d7%95%d7%b4%d7%93/"><img src="https://dabullaw.co.il/wp-content/uploads/2026/04/abce727d-41fe-472f-86d5-7b8d6fdfa69e-768x419.jpeg" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">רכישה מקבלן</span><span class="kd">מקרה מהמשרד</span></div>
    <h3><a href="https://dabullaw.co.il/%d7%a7%d7%a0%d7%99%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f-%d7%9c%d7%9c%d7%90-%d7%a2%d7%95%d7%b4%d7%93/">קניית דירה מקבלן ללא עו"ד – הטעות שכמעט עלתה 240,000 ש"ח</a></h3><div class="kw"><span>חוזה קבלן</span><span>הבטחות בעל פה</span></div><p>קניית דירה מקבלן היא תהליך מורכב, ורבים מתפתים לסמוך על הבטחות בעל פה של נציגי המכירות כדי לחסוך בעלויות ייעוץ משפטי. סיפור המקרה הבא ממחיש איך ניסיון לחסוך שכר טרחת עורך דין כמעט עלה לזוג רוכשים ברבע מיליון שקלים, ואיך התערבות משפטית מדויקת שלנו הפכה את הקערה על פיה.</p>
    
    <div class="lk"><a class="go" href="https://dabullaw.co.il/%d7%a7%d7%a0%d7%99%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f-%d7%9c%d7%9c%d7%90-%d7%a2%d7%95%d7%b4%d7%93/">לסיפור המלא ←</a><a class="sv" href="https://dabullaw.co.il/%d7%a7%d7%a0%d7%99%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/">לעמוד: קנייה מקבלן: המדריך המשפטי המלא ←</a></div></div></article><article class="cc" data-c="מכירת דירה" data-k="עיקולים|הערת אזהרה|נסח טאבו"><a class="im" href="https://dabullaw.co.il/%d7%97%d7%95%d7%91%d7%95%d7%aa-%d7%94%d7%a7%d7%91%d7%9c%d7%9f-%d7%90%d7%99%d7%99%d7%9e%d7%95-%d7%9c%d7%91%d7%98%d7%9c-%d7%9e%d7%9b%d7%99%d7%a8%d7%94/"><img src="https://dabullaw.co.il/wp-content/uploads/2026/05/6c583ebb-ed4b-46eb-9dcf-9ed476f9f74a-768x429.jpeg" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">מכירת דירה</span><span class="kd">מקרה מהמשרד</span></div>
    <h3><a href="https://dabullaw.co.il/%d7%97%d7%95%d7%91%d7%95%d7%aa-%d7%94%d7%a7%d7%91%d7%9c%d7%9f-%d7%90%d7%99%d7%99%d7%9e%d7%95-%d7%9c%d7%91%d7%98%d7%9c-%d7%9e%d7%9b%d7%99%d7%a8%d7%94/">חובות הקבלן איימו לבטל את מכירת הדירה: כך חילצנו את הלקוחות והצלנו את העסקה</a></h3><div class="kw"><span>עיקולים</span><span>הערת אזהרה</span><span>נסח טאבו</span></div><p>זוג לקוחות הגיע למשרדנו עם כוונה פשוטה למכור את הדירה שלהם ולהמשיך הלאה. אבל בדיקה שגרתית של נסח הטאבו חשפה סיוט: עיקולים והערות אזהרה בגין חובות עתק של החברה הקבלנית שמכרה להם את הדירה לפני שנים.</p>
    
    <div class="lk"><a class="go" href="https://dabullaw.co.il/%d7%97%d7%95%d7%91%d7%95%d7%aa-%d7%94%d7%a7%d7%91%d7%9c%d7%9f-%d7%90%d7%99%d7%99%d7%9e%d7%95-%d7%9c%d7%91%d7%98%d7%9c-%d7%9e%d7%9b%d7%99%d7%a8%d7%94/">לסיפור המלא ←</a><a class="sv" href="https://dabullaw.co.il/comprehensive-guide-selling-apartment-israel-legal-tax-stages/">לעמוד: עורך דין למכירת דירה ←</a></div></div></article><article class="cc" data-c="קניית דירה" data-k="הערת אזהרה|לוח תשלומים"><a class="im" href="https://dabullaw.co.il/%d7%94%d7%a2%d7%a8%d7%aa-%d7%90%d7%96%d7%94%d7%a8%d7%94-%d7%91%d7%98%d7%90%d7%91%d7%95/"><img src="https://dabullaw.co.il/wp-content/uploads/2026/01/unnamed-12-768x419.jpg" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">קניית דירה</span><span class="kd">מקרה להמחשה, לצורך למידה והבנה</span></div>
    <h3><a href="https://dabullaw.co.il/%d7%94%d7%a2%d7%a8%d7%aa-%d7%90%d7%96%d7%94%d7%a8%d7%94-%d7%91%d7%98%d7%90%d7%91%d7%95/">הקונים רצו לשלם מקדמה ביום החתימה</a></h3><div class="kw"><span>הערת אזהרה</span><span>לוח תשלומים</span></div><p>זוג קונים חתם על חוזה לדירה יד שנייה, והמוכר ביקש את התשלום הראשון באותו יום. עוד לא נרשמה בטאבו הערת אזהרה לטובתם. בודקים שהערת האזהרה נרשמת מיד אחרי החתימה, ושהתשלומים בחוזה צמודים לשלבים שמגינים על הקונה.</p>
    <div class="ls"><b>הלקח:</b> הערת אזהרה מודיעה לכל מי שבודק את הנכס שיש לכם זכות בו. כדאי שתירשם מוקדם ככל האפשר.</div>
    <div class="lk"><a class="sv" href="https://dabullaw.co.il/%d7%94%d7%a2%d7%a8%d7%aa-%d7%90%d7%96%d7%94%d7%a8%d7%94-%d7%91%d7%98%d7%90%d7%91%d7%95/">להרחבה: הערת אזהרה בטאבו ←</a></div></div></article><article class="cc" data-c="מכירת דירה" data-k="זיכרון דברים|תיווך"><a class="im" href="https://dabullaw.co.il/%d7%96%d7%99%d7%9b%d7%a8%d7%95%d7%9f-%d7%93%d7%91%d7%a8%d7%99%d7%9d-%d7%94%d7%9e%d7%a4%d7%99%d7%aa-%d7%94%d7%9b%d7%99-%d7%99%d7%a7%d7%a8%d7%94-%d7%a9%d7%aa%d7%97%d7%aa%d7%9e%d7%95-%d7%a2%d7%9c%d7%99/"><img src="https://dabullaw.co.il/wp-content/uploads/2025/12/unnamed-2-12-768x419.jpg" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">מכירת דירה</span><span class="kd">מקרה להמחשה, לצורך למידה והבנה</span></div>
    <h3><a href="https://dabullaw.co.il/%d7%96%d7%99%d7%9b%d7%a8%d7%95%d7%9f-%d7%93%d7%91%d7%a8%d7%99%d7%9d-%d7%94%d7%9e%d7%a4%d7%99%d7%aa-%d7%94%d7%9b%d7%99-%d7%99%d7%a7%d7%a8%d7%94-%d7%a9%d7%aa%d7%97%d7%aa%d7%9e%d7%95-%d7%a2%d7%9c%d7%99/">חתמו על זיכרון דברים "רק כדי לשריין"</a></h3><div class="kw"><span>זיכרון דברים</span><span>תיווך</span></div><p>מוכר חתם אצל המתווך על דף קצר עם המחיר, מועד המסירה ופרטי הצדדים. יומיים אחר כך הגיעה הצעה טובה יותר. אם בדף יש את הפרטים העיקריים של העסקה, בית משפט עשוי לראות בו הסכם מחייב.</p>
    <div class="ls"><b>הלקח:</b> לא חותמים על שום מסמך לפני שעורך דין עבר עליו, גם אם קוראים לו "טיוטה" או "שריון".</div>
    <div class="lk"><a class="sv" href="https://dabullaw.co.il/%d7%96%d7%99%d7%9b%d7%a8%d7%95%d7%9f-%d7%93%d7%91%d7%a8%d7%99%d7%9d-%d7%94%d7%9e%d7%a4%d7%99%d7%aa-%d7%94%d7%9b%d7%99-%d7%99%d7%a7%d7%a8%d7%94-%d7%a9%d7%aa%d7%97%d7%aa%d7%9e%d7%95-%d7%a2%d7%9c%d7%99/">להרחבה: זיכרון דברים ←</a></div></div></article><article class="cc" data-c="מיסוי מקרקעין" data-k="מס רכישה|תכנון מס"><a class="im" href="https://dabullaw.co.il/%d7%97%d7%99%d7%a1%d7%9b%d7%95%d7%9f-%d7%91%d7%9e%d7%a1-%d7%a8%d7%9b%d7%99%d7%a9%d7%94/"><img src="https://dabullaw.co.il/wp-content/uploads/2025/12/unnamed-4-2-768x419.jpg" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">מיסוי מקרקעין</span><span class="kd">מקרה מהמשרד</span></div>
    <h3><a href="https://dabullaw.co.il/%d7%97%d7%99%d7%a1%d7%9b%d7%95%d7%9f-%d7%91%d7%9e%d7%a1-%d7%a8%d7%9b%d7%99%d7%a9%d7%94/">איך חסכנו ללקוחות כ-50,000 ש"ח במס הרכישה? סיפור מקרה על רכישת פנטהאוז ומיצוי זכויות</a></h3><div class="kw"><span>מס רכישה</span><span>תכנון מס</span></div><p>רכישת דירה היא הרבה מעבר לחתימה על חוזה. היא דורשת תכנון מס חכם, הבנה של האותיות הקטנות ובעיקר – היכרות אישית עם הלקוח.</p>
    
    <div class="lk"><a class="go" href="https://dabullaw.co.il/%d7%97%d7%99%d7%a1%d7%9b%d7%95%d7%9f-%d7%91%d7%9e%d7%a1-%d7%a8%d7%9b%d7%99%d7%a9%d7%94/">לסיפור המלא ←</a><a class="sv" href="https://dabullaw.co.il/%d7%9e%d7%99%d7%a1%d7%95%d7%99-%d7%9e%d7%a7%d7%a8%d7%a7%d7%a2%d7%99%d7%9f-%d7%94%d7%9e%d7%93%d7%a8%d7%99%d7%9a-%d7%94%d7%9e%d7%9c%d7%90/">לעמוד: עורך דין מיסוי מקרקעין ←</a></div></div></article><div class="cta2"><div><b>נתקלתם במצב דומה?</b><span>ספרו לנו מה קרה, ונבדוק איתכם מה האפשרויות.</span></div><a href="https://dabullaw.co.il/%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/">לתיאום שיחת ייעוץ ←</a></div><article class="cc big" data-c="ירושה ונחלות" data-k="נחלה|רמ״י|בן ממשיך"><a class="im" href="https://dabullaw.co.il/%d7%94%d7%a2%d7%91%d7%a8%d7%aa-%d7%96%d7%9b%d7%95%d7%99%d7%95%d7%aa-%d7%91%d7%a0%d7%97%d7%9c%d7%94/"><img src="https://dabullaw.co.il/wp-content/uploads/2026/01/מיורש-לרישום-ב-40-יום-איך-השלמנו-העברת-זכויות-בנחלה-במהירות-שיא.png" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">ירושה ונחלות</span><span class="kd">מקרה מהמשרד</span></div>
    <h3><a href="https://dabullaw.co.il/%d7%94%d7%a2%d7%91%d7%a8%d7%aa-%d7%96%d7%9b%d7%95%d7%99%d7%95%d7%aa-%d7%91%d7%a0%d7%97%d7%9c%d7%94/">מיורש לרישום ב-40 יום: איך השלמנו העברת זכויות בנחלה במהירות שיא</a></h3><div class="kw"><span>נחלה</span><span>רמ״י</span><span>בן ממשיך</span></div><p>ירושת נחלה והעברת זכויות בנחלה היא לרוב הליך בירוקרטי ארוך ומתיש מול רמ"י והטאבו. במקרה הזה, הוכחנו שתכנון נכון ועבודה מאומצת יכולים לקצר תהליכים של חודשים – לחודש אחד בלבד.</p>
    
    <div class="lk"><a class="go" href="https://dabullaw.co.il/%d7%94%d7%a2%d7%91%d7%a8%d7%aa-%d7%96%d7%9b%d7%95%d7%99%d7%95%d7%aa-%d7%91%d7%a0%d7%97%d7%9c%d7%94/">לסיפור המלא ←</a><a class="sv" href="https://dabullaw.co.il/continuing-son-moshav-nachla-guide/">לעמוד: בן ממשיך ונחלה במושב ←</a></div></div></article><article class="cc" data-c="מיסוי מקרקעין" data-k="מס רכישה|משפרי דיור"><a class="im" href="https://dabullaw.co.il/%d7%94%d7%90%d7%a8%d7%9b%d7%aa-%d7%aa%d7%a7%d7%95%d7%a4%d7%94-%d7%9c%d7%9e%d7%9b%d7%99%d7%a8%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%94%d7%9e%d7%93%d7%a8%d7%99%d7%9a-%d7%94%d7%9e%d7%9c%d7%90-%d7%a2%d7%9c/"><img src="https://dabullaw.co.il/wp-content/uploads/2026/03/4789718f-c746-461c-bd74-c3b25d01260d-768x419.jpeg" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">מיסוי מקרקעין</span><span class="kd">מקרה להמחשה, לצורך למידה והבנה</span></div>
    <h3><a href="https://dabullaw.co.il/%d7%94%d7%90%d7%a8%d7%9b%d7%aa-%d7%aa%d7%a7%d7%95%d7%a4%d7%94-%d7%9c%d7%9e%d7%9b%d7%99%d7%a8%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%94%d7%9e%d7%93%d7%a8%d7%99%d7%9a-%d7%94%d7%9e%d7%9c%d7%90-%d7%a2%d7%9c/">קנו דירה חדשה לפני שמכרו את הישנה</a></h3><div class="kw"><span>מס רכישה</span><span>משפרי דיור</span></div><p>משפחה קנתה דירה גדולה יותר ושילמה מס רכישה כמו על דירה יחידה, כי התכוונה למכור את הדירה הקודמת. בודקים כמה זמן יש למכור את הדירה הקודמת, ומה קורה אם המכירה מתעכבת.</p>
    <div class="ls"><b>הלקח:</b> ההטבה של משפרי דיור תלויה בזמן. אם הדירה הקודמת לא נמכרת בזמן, ייתכן שיהיה צורך לשלם הפרש במס.</div>
    <div class="lk"><a class="sv" href="https://dabullaw.co.il/%d7%94%d7%90%d7%a8%d7%9b%d7%aa-%d7%aa%d7%a7%d7%95%d7%a4%d7%94-%d7%9c%d7%9e%d7%9b%d7%99%d7%a8%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%94%d7%9e%d7%93%d7%a8%d7%99%d7%9a-%d7%94%d7%9e%d7%9c%d7%90-%d7%a2%d7%9c/">להרחבה: מכירת הדירה הקודמת: המועדים ←</a></div></div></article><article class="cc" data-c="ירושה ונחלות" data-k="פירוק שיתוף|דירה בירושה"><a class="im" href="https://dabullaw.co.il/%d7%a4%d7%99%d7%a8%d7%95%d7%a7-%d7%a9%d7%99%d7%aa%d7%95%d7%a3-%d7%91%d7%9e%d7%a7%d7%a8%d7%a7%d7%a2%d7%99%d7%9f/"><img src="https://dabullaw.co.il/wp-content/uploads/2026/02/unnamed-2-17-768x419.jpg" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">ירושה ונחלות</span><span class="kd">מקרה להמחשה, לצורך למידה והבנה</span></div>
    <h3><a href="https://dabullaw.co.il/%d7%a4%d7%99%d7%a8%d7%95%d7%a7-%d7%a9%d7%99%d7%aa%d7%95%d7%a3-%d7%91%d7%9e%d7%a7%d7%a8%d7%a7%d7%a2%d7%99%d7%9f/">שלושה אחים ירשו דירה, ואחד לא רוצה למכור</a></h3><div class="kw"><span>פירוק שיתוף</span><span>דירה בירושה</span></div><p>שני אחים רצו למכור את דירת ההורים. האח השלישי גר בה ולא הסכים. בודקים אם אפשר להגיע להסכמה, למשל קנייה של החלקים של האחים. אם אין הסכמה, כל שותף יכול לבקש מבית המשפט לפרק את השיתוף.</p>
    <div class="ls"><b>הלקח:</b> עדיף לנסות קודם הסכמה. הליך בבית משפט לוקח זמן ועולה כסף לכל הצדדים.</div>
    <div class="lk"><a class="sv" href="https://dabullaw.co.il/%d7%a4%d7%99%d7%a8%d7%95%d7%a7-%d7%a9%d7%99%d7%aa%d7%95%d7%a3-%d7%91%d7%9e%d7%a7%d7%a8%d7%a7%d7%a2%d7%99%d7%9f/">להרחבה: פירוק שיתוף במקרקעין ←</a></div></div></article><article class="cc" data-c="רכישה מקבלן" data-k="מדד תשומות הבנייה|הצמדה"><a class="im" href="https://dabullaw.co.il/%d7%9e%d7%93%d7%93-%d7%aa%d7%a9%d7%95%d7%9e%d7%95%d7%aa-%d7%94%d7%91%d7%a0%d7%99%d7%94/"><img src="https://dabullaw.co.il/wp-content/uploads/2026/02/unnamed-3-4-768x419.jpg" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">רכישה מקבלן</span><span class="kd">מקרה להמחשה, לצורך למידה והבנה</span></div>
    <h3><a href="https://dabullaw.co.il/%d7%9e%d7%93%d7%93-%d7%aa%d7%a9%d7%95%d7%9e%d7%95%d7%aa-%d7%94%d7%91%d7%a0%d7%99%d7%94/">המחיר בחוזה והסכום ששולם בסוף</a></h3><div class="kw"><span>מדד תשומות הבנייה</span><span>הצמדה</span></div><p>קונים חתמו על דירה מקבלן בתשלומים לאורך שלוש שנים. בכל תשלום הסכום היה גבוה יותר ממה שכתוב בחוזה. בודקים לפני החתימה את סעיף ההצמדה למדד ואת לוח התשלומים, ומחשבים מראש כמה זה יכול להוסיף.</p>
    <div class="ls"><b>הלקח:</b> המחיר בחוזה הוא נקודת ההתחלה. כדאי לדעת מראש איזה חלק ממנו צמוד למדד.</div>
    <div class="lk"><a class="sv" href="https://dabullaw.co.il/%d7%9e%d7%93%d7%93-%d7%aa%d7%a9%d7%95%d7%9e%d7%95%d7%aa-%d7%94%d7%91%d7%a0%d7%99%d7%94/">להרחבה: מדד תשומות הבנייה ←</a></div></div></article><article class="cc" data-c="התחדשות עירונית" data-k="פינוי בינוי|הסכם עם יזם"><a class="im" href="https://dabullaw.co.il/%d7%91%d7%93%d7%99%d7%a7%d7%aa-%d7%97%d7%95%d7%96%d7%94-%d7%99%d7%96%d7%9d-%d7%a4%d7%99%d7%a0%d7%95%d7%99-%d7%91%d7%99%d7%a0%d7%95%d7%99/"><img src="https://dabullaw.co.il/wp-content/uploads/2026/04/ac70e702-cd2e-4649-aaa5-3e36d28b7c1b-768x429.jpeg" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">התחדשות עירונית</span><span class="kd">מקרה להמחשה, לצורך למידה והבנה</span></div>
    <h3><a href="https://dabullaw.co.il/%d7%91%d7%93%d7%99%d7%a7%d7%aa-%d7%97%d7%95%d7%96%d7%94-%d7%99%d7%96%d7%9d-%d7%a4%d7%99%d7%a0%d7%95%d7%99-%d7%91%d7%99%d7%a0%d7%95%d7%99/">היזם אמר שכל השכנים כבר חתמו</a></h3><div class="kw"><span>פינוי בינוי</span><span>הסכם עם יזם</span></div><p>בעלת דירה קיבלה הסכם פינוי בינוי ונאמר לה שהיא מהאחרונות שעוד לא חתמו. בודקים את הבטוחות בהסכם, את לוחות הזמנים, את שכר הדירה בזמן הבנייה ואת התמורה, עם עורך דין שמייצג את בעלי הדירות.</p>
    <div class="ls"><b>הלקח:</b> לחץ של זמן הוא לא סיבה לחתום. קודם מבינים מה מקבלים, ומה קורה אם הפרויקט מתעכב.</div>
    <div class="lk"><a class="sv" href="https://dabullaw.co.il/%d7%91%d7%93%d7%99%d7%a7%d7%aa-%d7%97%d7%95%d7%96%d7%94-%d7%99%d7%96%d7%9d-%d7%a4%d7%99%d7%a0%d7%95%d7%99-%d7%91%d7%99%d7%a0%d7%95%d7%99/">להרחבה: בדיקת חוזה יזם בפינוי בינוי ←</a></div></div></article></div>
  <p class="nt">כל מקרה נבחן לפי העובדות שלו, ותוצאה בתיק אחד אינה מבטיחה תוצאה בתיק אחר. מקרים שמסומנים "להמחשה" אינם תיקים אמיתיים. המידע בעמוד כללי ואינו ייעוץ משפטי.</p></div></div><div id="dcs2-prev">תצוגה מקדימה בלבד. העמוד הרגיל באתר לא השתנה.</div><script>(function(){var q=function(s){return Array.prototype.slice.call(document.querySelectorAll(s));};
var cta=document.querySelector('#dcs2 .cta2');
q('#dcs2 .fl button').forEach(function(b){b.addEventListener('click',function(){q('#dcs2 .fl button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});q('#dcs2 .kwl a').forEach(function(x){x.classList.remove('on');});q('#dcs2 .cc').forEach(function(c){c.hidden=b.getAttribute('data-f')!=='הכל'&&c.getAttribute('data-c')!==b.getAttribute('data-f');});if(cta)cta.hidden=b.getAttribute('data-f')!=='הכל';});});
q('#dcs2 .kwl a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var on=!a.classList.contains('on');q('#dcs2 .kwl a').forEach(function(x){x.classList.remove('on');});if(on)a.classList.add('on');q('#dcs2 .fl button').forEach(function(x,i){x.setAttribute('aria-pressed',i===0?'true':'false');});q('#dcs2 .cc').forEach(function(c){c.hidden=on&&c.getAttribute('data-k').split('|').indexOf(a.getAttribute('data-kw'))<0;});if(cta)cta.hidden=on;});});})();</script>
DBLCS2;
} }
add_action('template_redirect', function () {
	if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST) || !is_category(119)) return;
	$q = isset($_SERVER['QUERY_STRING']) ? $_SERVER['QUERY_STRING'] : '';
	if (strpos($q, 'dblprev=cases2') === false) return;
	if (!defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
	ob_start(function ($html) {
		if (!is_string($html) || stripos($html, '<html') === false || strpos($html, 'id="dcs2"') !== false) return $html;
		$b = dabul_cs2_block($html, 'aaa0b77');
		if (!$b) return $html;
		$html = substr($html, 0, $b[0]) . dabul_cs2_html() . substr($html, $b[1]);
		return preg_replace('#<head([^>]*)>#i', '<head$1><meta name="robots" content="noindex,nofollow">', $html, 1);
	});
}, 9);
