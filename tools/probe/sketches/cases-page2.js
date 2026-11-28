// cases-page2.js (28.11.2026): sketch v2 for the "סיפורי מקרה" category page. Runs only inside the test browser.
// Keeps the page's existing photo header. One grid for all cases. Each case links to the most specific page on the
// site for its topic. Learning cases carry a small "מקרה להמחשה" note (they are not real files).
(function () {
  window.__shots = [{ sel: '#content', name: 'page' }];
  if (window.__mode !== 'after') return;
  const U = 'https://dabullaw.co.il/', W = U + 'wp-content/uploads/';
  const P = {
    kablan: [U + '%d7%a7%d7%a0%d7%99%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/', 'קנייה מקבלן: המדריך המשפטי המלא'],
    sell: [U + 'comprehensive-guide-selling-apartment-israel-legal-tax-stages/', 'עורך דין למכירת דירה'],
    tax: [U + '%d7%9e%d7%99%d7%a1%d7%95%d7%99-%d7%9e%d7%a7%d7%a8%d7%a7%d7%a2%d7%99%d7%9f-%d7%94%d7%9e%d7%93%d7%a8%d7%99%d7%9a-%d7%94%d7%9e%d7%9c%d7%90/', 'עורך דין מיסוי מקרקעין'],
    nachla: [U + 'continuing-son-moshav-nachla-guide/', 'בן ממשיך ונחלה במושב'],
    caveat: [U + '%d7%94%d7%a2%d7%a8%d7%aa-%d7%90%d7%96%d7%94%d7%a8%d7%94-%d7%91%d7%98%d7%90%d7%91%d7%95/', 'הערת אזהרה בטאבו'],
    memo: [U + '%d7%96%d7%99%d7%9b%d7%a8%d7%95%d7%9f-%d7%93%d7%91%d7%a8%d7%99%d7%9d-%d7%94%d7%9e%d7%a4%d7%99%d7%aa-%d7%94%d7%9b%d7%99-%d7%99%d7%a7%d7%a8%d7%94-%d7%a9%d7%aa%d7%97%d7%aa%d7%9e%d7%95-%d7%a2%d7%9c%d7%99/', 'זיכרון דברים'],
    index: [U + '%d7%9e%d7%93%d7%93-%d7%aa%d7%a9%d7%95%d7%9e%d7%95%d7%aa-%d7%94%d7%91%d7%a0%d7%99%d7%94/', 'מדד תשומות הבנייה'],
    upg: [U + '%d7%94%d7%90%d7%a8%d7%9b%d7%aa-%d7%aa%d7%a7%d7%95%d7%a4%d7%94-%d7%9c%d7%9e%d7%9b%d7%99%d7%a8%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%94%d7%9e%d7%93%d7%a8%d7%99%d7%9a-%d7%94%d7%9e%d7%9c%d7%90-%d7%a2%d7%9c/', 'מכירת הדירה הקודמת: המועדים'],
    part: [U + '%d7%a4%d7%99%d7%a8%d7%95%d7%a7-%d7%a9%d7%99%d7%aa%d7%95%d7%a3-%d7%91%d7%9e%d7%a7%d7%a8%d7%a7%d7%a2%d7%99%d7%9f/', 'פירוק שיתוף במקרקעין'],
    renew: [U + '%d7%91%d7%93%d7%99%d7%a7%d7%aa-%d7%97%d7%95%d7%96%d7%94-%d7%99%d7%96%d7%9d-%d7%a4%d7%99%d7%a0%d7%95%d7%99-%d7%91%d7%99%d7%a0%d7%95%d7%99/', 'בדיקת חוזה יזם בפינוי בינוי'],
  };
  const C = [
    { r: 1, big: 1, c: 'רכישה מקבלן', k: ['חוזה קבלן', 'הבטחות בעל פה'], img: W + '2026/04/abce727d-41fe-472f-86d5-7b8d6fdfa69e-768x419.jpeg', t: 'קניית דירה מקבלן ללא עו"ד – הטעות שכמעט עלתה 240,000 ש"ח',
      p: 'קניית דירה מקבלן היא תהליך מורכב, ורבים מתפתים לסמוך על הבטחות בעל פה של נציגי המכירות כדי לחסוך בעלויות ייעוץ משפטי. סיפור המקרה הבא ממחיש איך ניסיון לחסוך שכר טרחת עורך דין כמעט עלה לזוג רוכשים ברבע מיליון שקלים, ואיך התערבות משפטית מדויקת שלנו הפכה את הקערה על פיה.',
      l: U + '%d7%a7%d7%a0%d7%99%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f-%d7%9c%d7%9c%d7%90-%d7%a2%d7%95%d7%b4%d7%93/', s: 'kablan' },
    { r: 1, c: 'מכירת דירה', k: ['עיקולים', 'הערת אזהרה', 'נסח טאבו'], img: W + '2026/05/6c583ebb-ed4b-46eb-9dcf-9ed476f9f74a-768x429.jpeg', t: 'חובות הקבלן איימו לבטל את מכירת הדירה: כך חילצנו את הלקוחות והצלנו את העסקה',
      p: 'זוג לקוחות הגיע למשרדנו עם כוונה פשוטה למכור את הדירה שלהם ולהמשיך הלאה. אבל בדיקה שגרתית של נסח הטאבו חשפה סיוט: עיקולים והערות אזהרה בגין חובות עתק של החברה הקבלנית שמכרה להם את הדירה לפני שנים.',
      l: U + '%d7%97%d7%95%d7%91%d7%95%d7%aa-%d7%94%d7%a7%d7%91%d7%9c%d7%9f-%d7%90%d7%99%d7%99%d7%9e%d7%95-%d7%9c%d7%91%d7%98%d7%9c-%d7%9e%d7%9b%d7%99%d7%a8%d7%94/', s: 'sell' },
    { c: 'קניית דירה', k: ['הערת אזהרה', 'לוח תשלומים'], img: W + '2026/01/unnamed-12-768x419.jpg', t: 'הקונים רצו לשלם מקדמה ביום החתימה',
      p: 'זוג קונים חתם על חוזה לדירה יד שנייה, והמוכר ביקש את התשלום הראשון באותו יום. עוד לא נרשמה בטאבו הערת אזהרה לטובתם. בודקים שהערת האזהרה נרשמת מיד אחרי החתימה, ושהתשלומים בחוזה צמודים לשלבים שמגינים על הקונה.',
      les: 'הערת אזהרה מודיעה לכל מי שבודק את הנכס שיש לכם זכות בו. כדאי שתירשם מוקדם ככל האפשר.', s: 'caveat' },
    { c: 'מכירת דירה', k: ['זיכרון דברים', 'תיווך'], img: W + '2025/12/unnamed-2-12-768x419.jpg', t: 'חתמו על זיכרון דברים "רק כדי לשריין"',
      p: 'מוכר חתם אצל המתווך על דף קצר עם המחיר, מועד המסירה ופרטי הצדדים. יומיים אחר כך הגיעה הצעה טובה יותר. אם בדף יש את הפרטים העיקריים של העסקה, בית משפט עשוי לראות בו הסכם מחייב.',
      les: 'לא חותמים על שום מסמך לפני שעורך דין עבר עליו, גם אם קוראים לו "טיוטה" או "שריון".', s: 'memo' },
    { r: 1, c: 'מיסוי מקרקעין', k: ['מס רכישה', 'תכנון מס'], img: W + '2025/12/unnamed-4-2-768x419.jpg', t: 'איך חסכנו ללקוחות כ-50,000 ש"ח במס הרכישה? סיפור מקרה על רכישת פנטהאוז ומיצוי זכויות',
      p: 'רכישת דירה היא הרבה מעבר לחתימה על חוזה. היא דורשת תכנון מס חכם, הבנה של האותיות הקטנות ובעיקר – היכרות אישית עם הלקוח.',
      l: U + '%d7%97%d7%99%d7%a1%d7%9b%d7%95%d7%9f-%d7%91%d7%9e%d7%a1-%d7%a8%d7%9b%d7%99%d7%a9%d7%94/', s: 'tax' },
    { cta: 1 },
    { r: 1, big: 1, c: 'ירושה ונחלות', k: ['נחלה', 'רמ״י', 'בן ממשיך'], img: W + '2026/01/מיורש-לרישום-ב-40-יום-איך-השלמנו-העברת-זכויות-בנחלה-במהירות-שיא.png', t: 'מיורש לרישום ב-40 יום: איך השלמנו העברת זכויות בנחלה במהירות שיא',
      p: 'ירושת נחלה והעברת זכויות בנחלה היא לרוב הליך בירוקרטי ארוך ומתיש מול רמ"י והטאבו. במקרה הזה, הוכחנו שתכנון נכון ועבודה מאומצת יכולים לקצר תהליכים של חודשים – לחודש אחד בלבד.',
      l: U + '%d7%94%d7%a2%d7%91%d7%a8%d7%aa-%d7%96%d7%9b%d7%95%d7%99%d7%95%d7%aa-%d7%91%d7%a0%d7%97%d7%9c%d7%94/', s: 'nachla' },
    { c: 'מיסוי מקרקעין', k: ['מס רכישה', 'משפרי דיור'], img: W + '2026/03/4789718f-c746-461c-bd74-c3b25d01260d-768x419.jpeg', t: 'קנו דירה חדשה לפני שמכרו את הישנה',
      p: 'משפחה קנתה דירה גדולה יותר ושילמה מס רכישה כמו על דירה יחידה, כי התכוונה למכור את הדירה הקודמת. בודקים כמה זמן יש למכור את הדירה הקודמת, ומה קורה אם המכירה מתעכבת.',
      les: 'ההטבה של משפרי דיור תלויה בזמן. אם הדירה הקודמת לא נמכרת בזמן, ייתכן שיהיה צורך לשלם הפרש במס.', s: 'upg' },
    { c: 'ירושה ונחלות', k: ['פירוק שיתוף', 'דירה בירושה'], img: W + '2026/02/unnamed-2-17-768x419.jpg', t: 'שלושה אחים ירשו דירה, ואחד לא רוצה למכור',
      p: 'שני אחים רצו למכור את דירת ההורים. האח השלישי גר בה ולא הסכים. בודקים אם אפשר להגיע להסכמה, למשל קנייה של החלקים של האחים. אם אין הסכמה, כל שותף יכול לבקש מבית המשפט לפרק את השיתוף.',
      les: 'עדיף לנסות קודם הסכמה. הליך בבית משפט לוקח זמן ועולה כסף לכל הצדדים.', s: 'part' },
    { c: 'רכישה מקבלן', k: ['מדד תשומות הבנייה', 'הצמדה'], img: W + '2026/02/unnamed-3-4-768x419.jpg', t: 'המחיר בחוזה והסכום ששולם בסוף',
      p: 'קונים חתמו על דירה מקבלן בתשלומים לאורך שלוש שנים. בכל תשלום הסכום היה גבוה יותר ממה שכתוב בחוזה. בודקים לפני החתימה את סעיף ההצמדה למדד ואת לוח התשלומים, ומחשבים מראש כמה זה יכול להוסיף.',
      les: 'המחיר בחוזה הוא נקודת ההתחלה. כדאי לדעת מראש איזה חלק ממנו צמוד למדד.', s: 'index' },
    { c: 'התחדשות עירונית', k: ['פינוי בינוי', 'הסכם עם יזם'], img: W + '2026/04/ac70e702-cd2e-4649-aaa5-3e36d28b7c1b-768x429.jpeg', t: 'היזם אמר שכל השכנים כבר חתמו',
      p: 'בעלת דירה קיבלה הסכם פינוי בינוי ונאמר לה שהיא מהאחרונות שעוד לא חתמו. בודקים את הבטוחות בהסכם, את לוחות הזמנים, את שכר הדירה בזמן הבנייה ואת התמורה, עם עורך דין שמייצג את בעלי הדירות.',
      les: 'לחץ של זמן הוא לא סיבה לחתום. קודם מבינים מה מקבלים, ומה קורה אם הפרויקט מתעכב.', s: 'renew' },
  ];
  const cases = C.filter((x) => !x.cta);
  const cats = ['הכל', 'קניית דירה', 'מכירת דירה', 'רכישה מקבלן', 'מיסוי מקרקעין', 'ירושה ונחלות', 'התחדשות עירונית'];
  const cnt = (c) => c === 'הכל' ? cases.length : cases.filter((x) => x.c === c).length;
  const kws = [...new Set(cases.flatMap((x) => x.k))];
  const card = (x) => x.cta ? `<div class="cta2"><div><b>נתקלתם במצב דומה?</b><span>ספרו לנו מה קרה, ונבדוק איתכם מה האפשרויות.</span></div><a href="${U}%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/">לתיאום שיחת ייעוץ ←</a></div>` :
    `<article class="cc${x.big ? ' big' : ''}" data-c="${x.c}" data-k="${x.k.join('|')}"><a class="im" href="${x.l || P[x.s][0]}"><img src="${x.img}" alt="" loading="lazy"></a>
    <div class="bd"><div class="mt"><span class="pl">${x.c}</span><span class="kd">${x.r ? 'מקרה מהמשרד' : 'מקרה להמחשה, לצורך למידה והבנה'}</span></div>
    <h3><a href="${x.l || P[x.s][0]}">${x.t}</a></h3><div class="kw">${x.k.map((k) => `<span>${k}</span>`).join('')}</div><p>${x.p}</p>
    ${x.les ? `<div class="ls"><b>הלקח:</b> ${x.les}</div>` : ''}
    <div class="lk">${x.r ? `<a class="go" href="${x.l}">לסיפור המלא ←</a>` : ''}<a class="sv" href="${P[x.s][0]}">${x.r ? 'לעמוד' : 'להרחבה'}: ${P[x.s][1]} ←</a></div></div></article>`;
  const css = `<style>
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
  </style>`;
  const html = css + `<div id="dcs2"><div class="wrap">
  <div class="bar"><p class="intro">מקרים מהמשרד ומקרים להמחשה מעולם הנדל״ן: מה קרה, מה בודקים, ומה כדאי לדעת לפני שחותמים.</p>
    <div class="fl" role="group" aria-label="סינון לפי נושא">${cats.map((c, i) => `<button type="button" data-f="${c}" aria-pressed="${!i}">${c}<i>${cnt(c)}</i></button>`).join('')}</div>
    <div class="kwl"><b>מילות מפתח:</b>${kws.map((k) => `<a href="#" data-kw="${k}">${k}</a>`).join('')}</div></div>
  <div class="grid">${C.map(card).join('')}</div>
  <p class="nt">כל מקרה נבחן לפי העובדות שלו, ותוצאה בתיק אחד אינה מבטיחה תוצאה בתיק אחר. מקרים שמסומנים "להמחשה" אינם תיקים אמיתיים. המידע בעמוד כללי ואינו ייעוץ משפטי.</p></div></div>`;
  const first = document.querySelector('#content .e-loop-item');
  const host = first && (first.closest('.elementor-widget') || first.parentElement);
  if (!host) return;
  const sec = host.closest('.e-con, section') || host;
  sec.style.paddingTop = '0'; sec.style.marginTop = '0';
  host.outerHTML = html;
  document.querySelectorAll('#content .elementor-pagination, #content nav.elementor-pagination').forEach((e) => e.remove());
  const all = () => [...document.querySelectorAll('#dcs2 .cc')];
  const cta = () => document.querySelector('#dcs2 .cta2');
  document.querySelectorAll('#dcs2 .fl button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#dcs2 .fl button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('#dcs2 .kwl a').forEach((x) => x.classList.remove('on'));
    all().forEach((c) => { c.hidden = b.dataset.f !== 'הכל' && c.dataset.c !== b.dataset.f; });
    cta().hidden = b.dataset.f !== 'הכל';
  }));
  document.querySelectorAll('#dcs2 .kwl a').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); const on = !a.classList.contains('on');
    document.querySelectorAll('#dcs2 .kwl a').forEach((x) => x.classList.remove('on')); if (on) a.classList.add('on');
    all().forEach((c) => { c.hidden = on && !c.dataset.k.split('|').includes(a.dataset.kw); });
    cta().hidden = on;
  }));
})();
