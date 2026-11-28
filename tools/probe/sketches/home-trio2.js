// Sketch v2 (28.11.2026): same as the site's existing look (headings, black and gold, white cards with a gold side line).
// Runs only in the test browser on the live homepage. Nothing on the site changes.
(function () {
  window.__shots = [
    { sel: '#dbl-about', name: 'about' },
    { sel: '.elementor-element-050e911', name: 'process' },
    { sel: '#dbl-cases', name: 'cases' },
  ];
  if (window.__mode !== 'after') return;
  const VID = 'https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video.mp4';
  const POSTER = 'https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video-poster.webp';
  const css = `
  /* 1. about photo: keeps the quote and the stats, adds the play button and the label */
  #dbl-about .ph.dvx{cursor:pointer}
  #dbl-about .ph.dvx:before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse 55% 40% at 50% 47%,rgba(20,20,22,.28),rgba(20,20,22,0) 70%)}
  #dbl-about .ph.dvx .cap{z-index:2}
  .dvx .vp{position:absolute;z-index:3;left:50%;top:47%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:14px}
  .dvx .pl{position:relative;width:96px;height:96px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(20,20,22,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:2px solid #e7cd96;box-shadow:0 0 0 8px rgba(231,205,150,.14),0 18px 40px rgba(0,0,0,.45);transition:transform .25s}
  .dvx:hover .pl{transform:scale(1.06)}
  .dvx .pl:before{content:"";position:absolute;inset:-18px;border-radius:50%;border:1px solid rgba(231,205,150,.4);animation:dvxp 2.6s ease-out infinite}
  @keyframes dvxp{0%{transform:scale(.82);opacity:.9}100%{transform:scale(1.3);opacity:0}}
  .dvx .pl svg{width:36px;height:36px;margin-left:5px;fill:#e7cd96}
  .dvx .lbl{display:inline-flex;align-items:center;gap:10px;white-space:nowrap;padding:10px 20px;border-radius:40px;background:rgba(20,20,22,.72);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(231,205,150,.45);color:#fff;font-size:18px;font-weight:600;box-shadow:0 10px 24px rgba(0,0,0,.35)}
  .dvx .lbl small{font-size:13.5px;color:#e7cd96;font-weight:600;padding-right:10px;border-right:1px solid rgba(231,205,150,.4)}
  #dvxm{position:fixed;inset:0;z-index:999999;background:rgba(14,14,16,.88);display:flex;align-items:center;justify-content:center;padding:24px}
  #dvxm .bx{position:relative;width:min(420px,92vw);aspect-ratio:9/16;max-height:86vh;border-radius:14px;overflow:hidden;border:1.5px solid #d6b25e;box-shadow:0 30px 80px rgba(0,0,0,.6);background:#000}
  #dvxm video{width:100%;height:100%;object-fit:cover;display:block}
  @media (max-width:767px){.dvx .vp{top:50%}.dvx .pl{width:82px;height:82px}.dvx .pl svg{width:30px;height:30px}.dvx .lbl{font-size:16px;padding:9px 16px}}

  /* 2. process: the text column on the right stays as it is; only the steps are upgraded */
  .elementor-element-f8327e0{display:none!important}
  #dbl-stp{direction:rtl;font-family:"Noto Local",sans-serif;background:#f8f8fd;padding:44px 46px 40px;position:relative;box-sizing:border-box}
  #dbl-stp *{box-sizing:border-box;font-family:inherit}
  #dbl-stp ol{list-style:none;margin:0;padding:0;position:relative}
  #dbl-stp ol:before{content:"";position:absolute;right:27px;top:30px;bottom:30px;width:2px;background:linear-gradient(180deg,#f0d9a0,#c9a14f)}
  #dbl-stp li{position:relative;display:grid;grid-template-columns:56px minmax(0,1fr);gap:22px;margin:0 0 18px}
  #dbl-stp li:last-child{margin:0}
  #dbl-stp .nb{position:relative;z-index:1;width:56px;height:56px;border-radius:50%;background:#141414;color:#d6b25e;border:2px solid #d6b25e;box-shadow:0 0 0 6px #f8f8fd;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;margin-top:14px}
  #dbl-stp .cd{position:relative;background:#fff;border:1px solid #ece7da;border-radius:10px;padding:20px 24px 20px 20px;box-shadow:0 10px 28px rgba(20,20,40,.06);overflow:hidden;display:flex;gap:16px;align-items:flex-start}
  #dbl-stp .cd:before{content:"";position:absolute;right:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,#f0d9a0,#c9a14f)}
  #dbl-stp .ic{flex:0 0 46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#f0d9a0,#c49a4a);color:#141008;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(201,161,79,.35)}
  #dbl-stp .ic svg{width:22px;height:22px}
  #dbl-stp h3{margin:0 0 6px;font-size:20px;font-weight:700;color:#141414;line-height:1.35}
  #dbl-stp p{margin:0;font-size:15.5px;line-height:1.75;color:#54595f}
  #dbl-stp li.fin .cd{background:#141414;border-color:#141414}
  #dbl-stp li.fin h3{color:#fff}#dbl-stp li.fin p{color:#cfccc6}
  #dbl-stp li.fin .nb{background:linear-gradient(135deg,#f0d9a0,#c49a4a);color:#141414;border-color:#e7cd96}
  @media (max-width:767px){#dbl-stp{padding:30px 16px 30px;width:100%}
    #dbl-stp ol:before{right:21px}#dbl-stp li{grid-template-columns:44px minmax(0,1fr);gap:12px;margin-bottom:14px}
    #dbl-stp .nb{width:44px;height:44px;font-size:19px;margin-top:12px;box-shadow:0 0 0 5px #f8f8fd}
    #dbl-stp .cd{flex-direction:column;gap:10px;padding:16px 18px 16px 14px}#dbl-stp .ic{flex-basis:auto;width:40px;height:40px}#dbl-stp .ic svg{width:19px;height:19px}
    #dbl-stp h3{font-size:18.5px}#dbl-stp p{font-size:15px}}

  /* 3. case stories: a new section in the same look as "הכירו את יקיר דבול" */
  #dbl-cases{direction:rtl;font-family:"Noto Local",sans-serif;color:#141414;padding:84px 30px 90px;background:radial-gradient(90% 70% at 85% 10%,#ffffff 0,#f6f6fb 60%,#f1f1f7 100%)}
  #dbl-cases *{box-sizing:border-box;font-family:inherit}
  #dbl-cases .hd{text-align:center;margin-bottom:50px}
  #dbl-cases h2{font-size:46px;font-weight:700;margin:0;line-height:1.15;color:#141414}
  #dbl-cases .sub{font-size:20px;color:#a88a4c;margin-top:10px;letter-spacing:.02em}
  #dbl-cases .dv{position:relative;width:200px;height:1px;background:#a8a8a8;margin:24px auto 0}
  #dbl-cases .dv:after{content:"";position:absolute;left:50%;top:-1px;width:44px;height:3px;margin-left:-22px;background:#d6b25e}
  #dbl-cases .ld{max-width:760px;margin:22px auto 0;font-size:18px;line-height:1.8;color:#54595f}
  #dbl-cases .gr{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
  .dcs{position:relative;display:flex;flex-direction:column;background:#fff;border:1px solid #ece7da;border-radius:10px;padding:26px 30px 22px 26px;box-shadow:0 10px 28px rgba(20,20,40,.06);overflow:hidden;transition:transform .2s,box-shadow .2s}
  .dcs:before{content:"";position:absolute;right:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,#f0d9a0,#c9a14f)}
  .dcs:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(20,20,40,.1)}
  .dcs .tp{display:flex;align-items:center;gap:14px}
  .dcs .ic{flex:0 0 46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#f0d9a0,#c49a4a);color:#141008;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(201,161,79,.35)}
  .dcs .ic svg{width:22px;height:22px}
  .dcs .tg{font-size:15px;font-weight:700;color:#a88a4c}
  .dcs h3{margin:16px 0 0;font-size:22px;font-weight:700;line-height:1.35;color:#141414}
  .dcs p{margin:10px 0 0;font-size:16px;line-height:1.8;color:#54595f}
  .dcs .rs{margin-top:16px;display:flex;gap:16px;align-items:center;background:#141414;color:#fff;border-radius:10px;padding:14px 18px}
  .dcs .rs b{flex:0 0 auto;font-size:26px;font-weight:800;color:#d6b25e;line-height:1;white-space:nowrap}
  .dcs .rs span{font-size:15px;line-height:1.6;color:#e9e6df;border-right:1px solid rgba(231,205,150,.35);padding-right:16px}
  .dcs .go{margin-top:auto;padding-top:16px;color:#a88a4c!important;font-weight:700;font-size:16px;text-decoration:underline!important;text-decoration-color:#d6b25e!important;text-underline-offset:5px;align-self:flex-start}
  #dbl-cases .ft{text-align:center;margin-top:40px}
  #dbl-cases .btn{display:inline-flex;align-items:center;gap:8px;background:#e7cd96;color:#141414!important;border-radius:6px;padding:14px 30px;font-size:16.5px;font-weight:600;text-decoration:none!important;box-shadow:0 8px 20px rgba(201,161,79,.3)}
  #dbl-cases .nt{margin:18px auto 0;font-size:13.5px;color:#8a8d93;max-width:760px}
  #dbl-cases .bar{display:none}
  @media (max-width:767px){#dbl-cases{padding:54px 0 56px}#dbl-cases .hd{padding:0 20px;margin-bottom:28px}#dbl-cases h2{font-size:32px}#dbl-cases .sub{font-size:17px}#dbl-cases .ld{font-size:16.5px}
    #dbl-cases .gr{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;padding:4px 20px 14px;scrollbar-width:none}#dbl-cases .gr::-webkit-scrollbar{display:none}
    .dcs{flex:0 0 86%;scroll-snap-align:center;padding:20px 20px 18px 16px}.dcs h3{font-size:19px}.dcs p{font-size:15px}.dcs .rs{flex-direction:column;align-items:flex-start;gap:8px}.dcs .rs span{border:0;padding:0}
    #dbl-cases .bar{display:flex;justify-content:center;gap:8px;margin-top:6px}#dbl-cases .bar i{width:8px;height:8px;border-radius:8px;background:#ddd6c4}#dbl-cases .bar i.on{width:24px;background:#d6b25e}
    #dbl-cases .ft{padding:0 20px;margin-top:24px}#dbl-cases .btn{width:100%;justify-content:center}#dbl-cases .nt{padding:0 20px}}
  `;
  const oldW = (() => { const o = document.querySelector('.elementor-element-f8327e0'); return o ? o.getBoundingClientRect().width : 0; })();
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // 1) video on the about photo
  const ph = document.querySelector('#dbl-about .phw .ph');
  if (ph) {
    ph.classList.add('dvx'); ph.setAttribute('role', 'button'); ph.setAttribute('aria-label', 'צפו בסרטון ההיכרות עם עו״ד יקיר דבול');
    ph.insertAdjacentHTML('beforeend', '<div class="vp"><span class="pl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><span class="lbl">צפו בסרטון ההיכרות<small>דקה אחת</small></span></div>');
    window.__open = () => { document.body.insertAdjacentHTML('beforeend', `<div id="dvxm"><div class="bx"><video src="${VID}" poster="${POSTER}" playsinline muted preload="metadata"></video></div></div>`); document.querySelector('#dvxm video').currentTime = 6; };
  }

  // 2) the steps, with the site's own texts
  const old = document.querySelector('.elementor-element-f8327e0');
  const I = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const steps = [
    ['בדיקות מקדימות', 'אבחון מעמיק של מצב הזכויות בנכס (טאבו/רמ"י) ואימות זהות הצדדים. בדיקת חבויות צד ג\' – עיקולים, שעבודים והערות אזהרה. ניתוח תיק בניין, בדיקת היתרים, סיכוני מיסוי (שבח/רכישה) וייעוץ מסחרי.', I('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>')],
    ['הסכם מכר ומשא ומתן', 'ניהול משא ומתן יסודי על תנאי העסקה. ניסוח הסכם מקיף המבטא את ההסכמות המסחריות. בניית לוח תשלומים מותאם לתזרים וקישורו לאבני דרך משפטיות. הטמעת מנגנוני הגנה ובטוחות (כספי נאמנות).', I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>')],
    ['הוצאת העסקה לפועל', 'בניית תוכנית עבודה מפורטת לביצוע. טיפול בדיווחי העסקה לרשויות מיסוי מקרקעין ואישורי עירייה. קבלת מכתבי כוונות עדכניים מהבנק וסילוק מבוקר של חובות ושיעבודים קודמים. ניהול כספי פקדון מיסים בנאמנות.', I('<path d="M4 7h16M4 12h16M4 17h10"/><path d="M17 15l2 2 3-4"/>')],
    ['ניהול העסקה עד להשלמתה', 'ליווי שוטף וזמינות מלאה מול הלקוח וגורמים נלווים (יועצי משכנתאות). הגשת כל האישורים הנדרשים (מסים, עירייה) ללשכת רישום המקרקעין. הבטחת רישום הזכויות על שם הלקוח. סגירת תיק ומשלוח נסח טאבו עדכני.', I('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>')],
  ];
  if (old) {
    const w = oldW;
    const box = document.createElement('div'); box.id = 'dbl-stp';
    if (innerWidth > 767) box.style.cssText = `flex:0 0 ${Math.round(w)}px;width:${Math.round(w)}px`;
    box.innerHTML = '<ol>' + steps.map((s, i) => `<li class="${i === 3 ? 'fin' : ''}"><div class="nb">${i + 1}</div><div class="cd"><span class="ic">${s[2]}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></div></li>`).join('') + '</ol>';
    old.after(box);
  }

  // 3) case stories, after the process section
  const ci = {
    k: I('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'), s: I('<path d="M12 3v18M7 8h7.5a3 3 0 0 1 0 6H9.5a3 3 0 0 0 0 6H17"/>'),
    t: I('<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>'), f: I('<path d="M12 21s-7-4.5-7-11a7 7 0 0 1 14 0c0 6.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  };
  const cases = [
    ['רכישה מקבלן', ci.s, 'דרישת תשלום של 240,000 ₪ אחרי החתימה', 'זוג חתם לבד על חוזה קבלן. אחרי זמן הגיעה דרישה לריבית פיגורים ולהצמדה למדד תשומות הבנייה, על סכומים שלא ידעו עליהם.', '200,000 ₪', 'ריבית הפיגורים נמחקה, וההצמדה חושבה מחדש לפי חוק המכר. במקום 240,000 ₪ שולמו כ־40,000 ₪.', 'https://dabullaw.co.il/%d7%a7%d7%a0%d7%99%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f-%d7%9c%d7%9c%d7%90-%d7%a2%d7%95%d7%b4%d7%93/'],
    ['מכירת דירה', ci.k, 'חובות של הקבלן נרשמו על הדירה של הלקוחות', 'לפני מכירה, בנסח הטאבו התגלו עיקולי מס על הדירה בגלל חובות של החברה הקבלנית שבנתה אותה. הלקוחות היו בטוחים שהעסקה אבודה.', 'הוסרו', 'הערת האזהרה שלהם נרשמה לפני העיקולים. על בסיס זה העיקולים הוסרו מהדירה, והמכירה אושרה.', 'https://dabullaw.co.il/%d7%97%d7%95%d7%91%d7%95%d7%aa-%d7%94%d7%a7%d7%91%d7%9c%d7%9f-%d7%90%d7%99%d7%99%d7%9e%d7%95-%d7%9c%d7%91%d7%98%d7%9c-%d7%9e%d7%9b%d7%99%d7%a8%d7%94/'],
    ['מיסוי מקרקעין', ci.t, 'שאלה אחת בפגישה הראשונה שינתה את המס', 'בפגישה הראשונה הכרנו את המשפחה, וזיהינו זכאות להקלה במס רכישה שלא מופיעה במחשבונים באינטרנט.', '47,863 ₪', 'אחרי טיפול מול ביטוח לאומי ובית המשפט, ההקלה אושרה והמס ירד ב־47,863 ₪.', 'https://dabullaw.co.il/%d7%97%d7%99%d7%a1%d7%9b%d7%95%d7%9f-%d7%91%d7%9e%d7%a1-%d7%a8%d7%9b%d7%99%d7%a9%d7%94/'],
    ['ירושה ורישום', ci.f, 'נחלה של שלוש חלקות עברה לבן הממשיך', 'בן ממשיך ויורש בנחלה במושב בשרון. ההערכה המקובלת הייתה חודשיים עד שלושה מול רמ״י, רשם הירושה והטאבו.', '40 יום', 'כל הגופים טופלו במקביל. ההעברה אושרה ברמ״י, והנחלה נרשמה בטאבו על שמו תוך 40 יום.', 'https://dabullaw.co.il/%d7%94%d7%a2%d7%91%d7%a8%d7%aa-%d7%96%d7%9b%d7%95%d7%99%d7%95%d7%aa-%d7%91%d7%a0%d7%97%d7%9c%d7%94/'],
  ];
  const CAT = 'https://dabullaw.co.il/category/%d7%a1%d7%99%d7%a4%d7%95%d7%a8%d7%99-%d7%9e%d7%a7%d7%a8%d7%94/';
  const html = `<section id="dbl-cases" aria-labelledby="dcs-h"><div class="hd"><h2 id="dcs-h">סיפורי מקרה</h2><div class="sub">מהתיקים במשרד</div><div class="dv"></div><p class="ld">מקרים אמיתיים שטיפלתי בהם, בקיצור. הסיפור המלא של כל מקרה נמצא בעמוד סיפורי המקרה.</p></div>
    <div class="gr">${cases.map((c) => `<article class="dcs"><div class="tp"><span class="ic">${c[1]}</span><span class="tg">${c[0]}</span></div><h3>${c[2]}</h3><p>${c[3]}</p><div class="rs"><b>${c[4]}</b><span>${c[5]}</span></div><a class="go" href="${c[6]}">לסיפור המלא ←</a></article>`).join('')}</div>
    <div class="bar"><i class="on"></i><i></i><i></i><i></i></div>
    <div class="ft"><a class="btn" href="${CAT}">לכל סיפורי המקרה ←</a><p class="nt">כל מקרה נבחן לפי הנסיבות שלו, ותוצאה במקרה אחד אינה מבטיחה תוצאה דומה במקרה אחר.</p></div></section>`;
  const sec = document.querySelector('.elementor-element-050e911');
  if (sec) sec.insertAdjacentHTML('afterend', html);
})();
