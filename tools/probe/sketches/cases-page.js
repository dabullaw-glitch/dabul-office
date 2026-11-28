// cases-page.js (28.11.2026): sketch for the "סיפורי מקרה" category page. Runs only inside the test browser.
// Real cases keep Yakir's own titles and opening text as written (from the posts). The learning cases are new,
// marked clearly as "מקרה להמחשה". Same look as the approved home page case cards (snippet 125).
(function () {
  if (window.__mode !== 'after') { window.__shots = [{ sel: '#content', name: 'page' }]; return; }
  window.__shots = [{ sel: '#dcsp .s1', name: 'top' }, { sel: '#dcsp .s2', name: 'real' }, { sel: '#dcsp .s3', name: 'learn' }, { sel: '#dcsp .s4', name: 'end' }];
  const U = 'https://dabullaw.co.il/';
  const SRV = {
    buy: [U + 'real-estate-lawyer/', 'עורך דין נדל״ן'],
    sell: [U + 'comprehensive-guide-selling-apartment-israel-legal-tax-stages/', 'ליווי במכירת דירה'],
    renew: [U + '%d7%94%d7%aa%d7%97%d7%93%d7%a9%d7%95%d7%aa-%d7%a2%d7%99%d7%a8%d7%95%d7%a0%d7%99%d7%aa/', 'התחדשות עירונית'],
    inh: [U + '%d7%a6%d7%95%d7%95%d7%90%d7%95%d7%aa-%d7%95%d7%99%d7%a8%d7%95%d7%a9%d7%95%d7%aa/', 'צוואות וירושות'],
  };
  const real = [
    { c: 'רכישה מקבלן', k: ['חוזה קבלן', 'הבטחות בעל פה'], t: 'קניית דירה מקבלן ללא עו"ד – הטעות שכמעט עלתה 240,000 ש"ח',
      p: 'קניית דירה מקבלן היא תהליך מורכב, ורבים מתפתים לסמוך על הבטחות בעל פה של נציגי המכירות כדי לחסוך בעלויות ייעוץ משפטי. סיפור המקרה הבא ממחיש איך ניסיון לחסוך שכר טרחת עורך דין כמעט עלה לזוג רוכשים ברבע מיליון שקלים, ואיך התערבות משפטית מדויקת שלנו הפכה את הקערה על פיה.',
      l: U + '%d7%a7%d7%a0%d7%99%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f-%d7%9c%d7%9c%d7%90-%d7%a2%d7%95%d7%b4%d7%93/', s: 'buy' },
    { c: 'מכירת דירה', k: ['עיקולים', 'הערת אזהרה', 'נסח טאבו'], t: 'חובות הקבלן איימו לבטל את מכירת הדירה: כך חילצנו את הלקוחות והצלנו את העסקה',
      p: 'זוג לקוחות הגיע למשרדנו עם כוונה פשוטה למכור את הדירה שלהם ולהמשיך הלאה. אבל בדיקה שגרתית של נסח הטאבו חשפה סיוט: עיקולים והערות אזהרה בגין חובות עתק של החברה הקבלנית שמכרה להם את הדירה לפני שנים.',
      l: U + '%d7%97%d7%95%d7%91%d7%95%d7%aa-%d7%94%d7%a7%d7%91%d7%9c%d7%9f-%d7%90%d7%99%d7%99%d7%9e%d7%95-%d7%9c%d7%91%d7%98%d7%9c-%d7%9e%d7%9b%d7%99%d7%a8%d7%94/', s: 'sell' },
    { c: 'מיסוי מקרקעין', k: ['מס רכישה', 'תכנון מס'], t: 'איך חסכנו ללקוחות כ-50,000 ש"ח במס הרכישה? סיפור מקרה על רכישת פנטהאוז ומיצוי זכויות',
      p: 'רכישת דירה היא הרבה מעבר לחתימה על חוזה. היא דורשת תכנון מס חכם, הבנה של האותיות הקטנות ובעיקר – היכרות אישית עם הלקוח.',
      l: U + '%d7%97%d7%99%d7%a1%d7%9b%d7%95%d7%9f-%d7%91%d7%9e%d7%a1-%d7%a8%d7%9b%d7%99%d7%a9%d7%94/', s: 'buy' },
    { c: 'ירושה ונחלות', k: ['נחלה', 'רמ״י', 'בן ממשיך'], t: 'מיורש לרישום ב-40 יום: איך השלמנו העברת זכויות בנחלה במהירות שיא',
      p: 'ירושת נחלה והעברת זכויות בנחלה היא לרוב הליך בירוקרטי ארוך ומתיש מול רמ"י והטאבו. במקרה הזה, הוכחנו שתכנון נכון ועבודה מאומצת יכולים לקצר תהליכים של חודשים – לחודש אחד בלבד.',
      l: U + '%d7%94%d7%a2%d7%91%d7%a8%d7%aa-%d7%96%d7%9b%d7%95%d7%99%d7%95%d7%aa-%d7%91%d7%a0%d7%97%d7%9c%d7%94/', s: 'inh' },
  ];
  const learn = [
    { c: 'קניית דירה', k: ['הערת אזהרה', 'לוח תשלומים'], t: 'הקונים רצו לשלם מקדמה ביום החתימה',
      p: 'זוג קונים חתם על חוזה לדירה יד שנייה והמוכר ביקש את התשלום הראשון באותו יום. עוד לא נרשמה בטאבו הערת אזהרה לטובתם.',
      ch: 'בודקים שהערת האזהרה נרשמת מיד אחרי החתימה, ושהתשלומים בחוזה צמודים לשלבים שמגינים על הקונה.',
      r: 'הערת אזהרה מודיעה לכל מי שבודק את הנכס שיש לכם זכות בו. כדאי שתירשם מוקדם ככל האפשר.', s: 'buy' },
    { c: 'מכירת דירה', k: ['זיכרון דברים', 'תיווך'], t: 'חתמו על זיכרון דברים "רק כדי לשריין"',
      p: 'מוכר חתם אצל המתווך על דף קצר עם המחיר, מועד המסירה ופרטי הצדדים. יומיים אחר כך הגיעה הצעה טובה יותר.',
      ch: 'בודקים מה כתוב בדף. אם יש בו הפרטים העיקריים של העסקה, בית משפט עשוי לראות בו הסכם מחייב.',
      r: 'לא חותמים על שום מסמך לפני שעורך דין עבר עליו, גם אם קוראים לו "טיוטה" או "שריון".', s: 'sell' },
    { c: 'רכישה מקבלן', k: ['מדד תשומות הבנייה', 'הצמדה'], t: 'המחיר בחוזה והסכום ששולם בסוף',
      p: 'קונים חתמו על דירה מקבלן בתשלומים לאורך שלוש שנים. בכל תשלום הסכום היה גבוה יותר ממה שכתוב בחוזה.',
      ch: 'בודקים לפני החתימה את סעיף ההצמדה למדד ואת לוח התשלומים, ומחשבים מראש כמה זה יכול להוסיף.',
      r: 'המחיר בחוזה הוא נקודת ההתחלה. כדאי לדעת מראש איזה חלק ממנו צמוד למדד.', s: 'buy',
      tool: [U + 'calculators/construction-index-linkage/', 'מחשבון הצמדה למדד תשומות הבנייה'] },
    { c: 'מיסוי מקרקעין', k: ['מס רכישה', 'משפרי דיור'], t: 'קנו דירה חדשה לפני שמכרו את הישנה',
      p: 'משפחה קנתה דירה גדולה יותר ושילמה מס רכישה כמו על דירה יחידה, כי התכוונה למכור את הדירה הקודמת.',
      ch: 'בודקים את פרק הזמן שיש למכור את הדירה הקודמת, ומה קורה אם המכירה מתעכבת.',
      r: 'ההטבה של משפרי דיור תלויה בזמן. אם הדירה הקודמת לא נמכרת בזמן, ייתכן שיהיה צורך לשלם הפרש במס.', s: 'buy' },
    { c: 'ירושה ונחלות', k: ['פירוק שיתוף', 'דירה בירושה'], t: 'שלושה אחים ירשו דירה, ואחד לא רוצה למכור',
      p: 'שני אחים רצו למכור את דירת ההורים. האח השלישי גר בה ולא הסכים.',
      ch: 'בודקים אם אפשר להגיע להסכמה, למשל קנייה של החלקים של האחים. אם אין הסכמה, כל שותף יכול לבקש מבית המשפט לפרק את השיתוף.',
      r: 'עדיף לנסות קודם הסכמה. הליך בבית משפט לוקח זמן ועולה כסף לכל הצדדים.', s: 'inh' },
    { c: 'התחדשות עירונית', k: ['פינוי בינוי', 'הסכם עם יזם'], t: 'היזם אמר שכל השכנים כבר חתמו',
      p: 'בעלת דירה קיבלה הסכם פינוי בינוי ונאמר לה שהיא מהאחרונות שעוד לא חתמו.',
      ch: 'בודקים את הבטוחות בהסכם, את לוחות הזמנים, את שכר הדירה בזמן הבנייה ואת התמורה, עם עורך דין שמייצג את בעלי הדירות.',
      r: 'לחץ של זמן הוא לא סיבה לחתום. קודם מבינים מה מקבלים ומה קורה אם הפרויקט מתעכב.', s: 'renew' },
  ];
  const cats = ['הכל', 'קניית דירה', 'מכירת דירה', 'רכישה מקבלן', 'מיסוי מקרקעין', 'ירושה ונחלות', 'התחדשות עירונית'];
  const kws = [...new Set([...real, ...learn].flatMap((x) => x.k))];
  const srv = (s) => `<a class="sv" href="${SRV[s][0]}">לעמוד השירות: ${SRV[s][1]} ←</a>`;
  const card = (x, isReal) => `<article class="dcs" data-c="${x.c}" data-k="${x.k.join('|')}">
    <div class="tp"><span class="tg">${x.c}</span><span class="kd">${isReal ? 'מקרה אמיתי מהמשרד' : 'מקרה להמחשה'}</span></div>
    <h3>${x.t}</h3><div class="kw">${x.k.join(' · ')}</div><p>${x.p}</p>
    ${isReal ? '' : `<p class="ch"><b>מה בודקים:</b> ${x.ch}</p><div class="rs"><b>הלקח:</b> ${x.r}</div>`}
    <div class="lk">${isReal ? `<a class="go" href="${x.l}">לסיפור המלא ←</a>` : ''}${x.tool ? `<a class="sv" href="${x.tool[0]}">כלי חינמי: ${x.tool[1]} ←</a>` : ''}${srv(x.s)}</div></article>`;
  const css = `<style>
  #dcsp{direction:rtl;font-family:"Noto Local",sans-serif;color:#141414}#dcsp *{box-sizing:border-box;font-family:inherit}
  #dcsp section{padding:76px 30px}#dcsp .in{max-width:1240px;margin:0 auto}
  #dcsp .s1{background:#fff;padding-bottom:40px}#dcsp .s2{background:#f8f8fd}#dcsp .s3{background:#fff}#dcsp .s4{background:#f8f8fd;padding:60px 30px}
  #dcsp .hd{text-align:center}#dcsp h1,#dcsp h2{font-size:46px;font-weight:700;margin:0;line-height:1.15}#dcsp h2{font-size:38px}
  #dcsp .sub{font-size:20px;color:#a88a4c;margin-top:10px}
  #dcsp .dv{position:relative;width:200px;height:1px;background:#a8a8a8;margin:24px auto 0}#dcsp .dv:after{content:"";position:absolute;left:50%;top:-1px;width:44px;height:3px;margin-left:-22px;background:#d6b25e}
  #dcsp .lead{max-width:760px;margin:24px auto 0;text-align:center;font-size:18px;line-height:1.85;color:#54595f}
  #dcsp .fl{display:flex;justify-content:center;flex-wrap:wrap;gap:6px 30px;margin:40px auto 0;border-bottom:1px solid #e6e1d4;max-width:1000px}
  #dcsp .fl button{background:none;border:0;padding:12px 2px;font-size:17px;font-weight:600;color:#54595f;cursor:pointer;border-bottom:3px solid transparent;margin-bottom:-1px}
  #dcsp .fl button[aria-pressed=true]{color:#141414;border-bottom-color:#d6b25e}
  #dcsp .kwl{max-width:1000px;margin:18px auto 0;text-align:center;font-size:15px;line-height:2.1;color:#6a6f76}
  #dcsp .kwl b{color:#141414;margin-left:8px}#dcsp .kwl a{display:inline-block;white-space:nowrap;color:#a88a4c!important;text-decoration:none!important;margin:0 9px;font-weight:600}
  #dcsp .kwl a.on{text-decoration:underline!important;text-underline-offset:5px}
  #dcsp .note{max-width:760px;margin:18px auto 0;text-align:center;font-size:16px;line-height:1.8;color:#54595f}
  #dcsp .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:44px}#dcsp .s2 .gr{grid-template-columns:repeat(2,minmax(0,1fr))}
  .dcs{display:flex;flex-direction:column;background:#fff;border-top:3px solid #d6b25e;border-radius:4px;padding:28px 28px 24px;box-shadow:0 2px 10px rgba(20,20,40,.05)}
  #dcsp .s3 .dcs{border:1px solid #ece7da;border-top:3px solid #d6b25e;box-shadow:none}
  .dcs .tp{display:flex;justify-content:space-between;gap:10px;align-items:baseline}
  .dcs .tg{font-size:14.5px;font-weight:700;color:#a88a4c}.dcs .kd{font-size:13px;color:#8a8d93}
  .dcs h3{margin:10px 0 0;font-size:22px;font-weight:700;line-height:1.35}
  .dcs .kw{margin-top:8px;font-size:14px;color:#8a8d93}
  .dcs p{margin:12px 0 0;font-size:16px;line-height:1.85;color:#54595f}.dcs p.ch b{color:#141414}
  .dcs .rs{margin:16px 0 0;padding:14px 16px;background:#faf7ef;border-right:3px solid #d6b25e;font-size:15.5px;line-height:1.75;color:#141414}
  .dcs .lk{margin-top:auto;padding-top:18px;display:flex;flex-direction:column;gap:8px}
  .dcs .go{color:#a88a4c!important;font-weight:700;font-size:15.5px;text-decoration:none!important}
  .dcs .sv{color:#141414!important;font-size:15px;text-decoration:underline!important;text-underline-offset:4px;text-decoration-color:#d6b25e!important}
  #dcsp .ft{text-align:center}#dcsp .ft h2{font-size:32px}
  #dcsp .acts{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:24px}
  #dcsp .btn{display:inline-flex;align-items:center;background:#e7cd96;color:#141414!important;border-radius:6px;padding:14px 30px;font-size:16.5px;font-weight:600;text-decoration:none!important}
  #dcsp .btn2{display:inline-flex;align-items:center;border:1.5px solid #d6b25e;color:#141414!important;border-radius:6px;padding:13px 26px;font-size:16px;font-weight:600;text-decoration:none!important;background:#fff;direction:ltr}
  #dcsp .nt{max-width:760px;margin:22px auto 0;font-size:13.5px;line-height:1.7;color:#8a8d93}
  @media (max-width:767px){#dcsp section{padding:52px 20px}#dcsp h1{font-size:34px}#dcsp h2{font-size:28px}#dcsp .sub{font-size:17px}#dcsp .lead{font-size:16.5px}
    #dcsp .fl{justify-content:flex-start;flex-wrap:nowrap;overflow-x:auto;gap:22px;margin-top:28px;scrollbar-width:none}#dcsp .fl button{white-space:nowrap;font-size:16px}
    #dcsp .kwl{text-align:right;font-size:14.5px;white-space:nowrap;overflow-x:auto;scrollbar-width:none;line-height:1.6;padding-bottom:6px}#dcsp .gr,#dcsp .s2 .gr{grid-template-columns:1fr;gap:18px;margin-top:30px}.dcs{padding:22px 20px 20px}.dcs h3{font-size:20px}
    #dcsp .acts a{width:100%;justify-content:center}}
  </style>`;
  const html = css + `<div id="dcsp">
  <section class="s1"><div class="in"><div class="hd"><h1>סיפורי מקרה</h1><div class="sub">מקרים אמיתיים מהמשרד, ומקרים להמחשה שעוזרים להבין</div><div class="dv"></div></div>
    <p class="lead">כאן תמצאו מקרים אמיתיים שטיפלנו בהם במשרד, ולצידם מקרים להמחשה שמסבירים מצבים שחוזרים בעסקאות נדל״ן: מה קרה, מה בודקים, ומה כדאי לדעת מראש.</p>
    <div class="fl" role="group" aria-label="סינון לפי נושא">${cats.map((c, i) => `<button type="button" data-f="${c}" aria-pressed="${!i}">${c}</button>`).join('')}</div>
    <div class="kwl"><b>מילות מפתח:</b>${kws.map((k) => `<a href="#" data-kw="${k}">${k}</a>`).join('')}</div></div></section>
  <section class="s2"><div class="in"><div class="hd"><h2>מקרים אמיתיים מהמשרד</h2><div class="dv"></div></div>
    <div class="gr">${real.map((x) => card(x, true)).join('')}</div></div></section>
  <section class="s3"><div class="in"><div class="hd"><h2>מקרים להמחשה</h2><div class="sub">לצורך למידה והבנה</div><div class="dv"></div></div>
    <p class="note">המקרים בחלק הזה אינם תיקים אמיתיים. כתבנו אותם כדי להסביר מצבים שחוזרים בעסקאות נדל״ן, ומה בודקים בכל אחד מהם.</p>
    <div class="gr">${learn.map((x) => card(x, false)).join('')}</div></div></section>
  <section class="s4"><div class="in ft"><h2>נתקלתם במצב דומה?</h2>
    <div class="acts"><a class="btn" href="${U}%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/">לתיאום שיחת ייעוץ ←</a><a class="btn2" href="tel:098613413">09-8613413</a></div>
    <p class="nt">כל מקרה נבחן לפי העובדות שלו, ותוצאה בתיק אחד אינה מבטיחה תוצאה בתיק אחר. המידע בעמוד הוא מידע כללי ואינו ייעוץ משפטי.</p></div></section></div>`;
  const root = document.querySelector('#content');
  if (!root) return;
  root.innerHTML = html;
  const all = () => [...document.querySelectorAll('#dcsp .dcs')];
  document.querySelectorAll('#dcsp .fl button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#dcsp .fl button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('#dcsp .kwl a').forEach((x) => x.classList.remove('on'));
    all().forEach((c) => { c.hidden = b.dataset.f !== 'הכל' && c.dataset.c !== b.dataset.f; });
  }));
  document.querySelectorAll('#dcsp .kwl a').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); const on = !a.classList.contains('on');
    document.querySelectorAll('#dcsp .kwl a').forEach((x) => x.classList.remove('on')); if (on) a.classList.add('on');
    all().forEach((c) => { c.hidden = on && !c.dataset.k.split('|').includes(a.dataset.kw); });
  }));
})();
