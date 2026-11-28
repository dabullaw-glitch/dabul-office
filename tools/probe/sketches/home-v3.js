// Sketch v3 (28.11.2026), simpler and closer to the existing site. Test browser only; nothing on the site changes.
// 1) top section: a round play button that mirrors the LB10 medal on the other side of the photo.
// 2) about photo: option B (button under the quote). 3) process steps: plain numbered list, no cards or icons.
// 4) case stories: three plain cards.
(function () {
  window.__shots = [
    { sel: '.elementor-element-9056c3a, .dbl-ph', name: 'top' },
    { sel: '.elementor-element-050e911', name: 'process' },
    { sel: '#dbl-cases', name: 'cases' },
  ];
  if (window.__mode !== 'after') return;
  const VID = 'https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video.mp4';
  const POSTER = 'https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video-poster.webp';
  const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const oldW = (() => { const o = document.querySelector('.elementor-element-f8327e0'); return o ? o.getBoundingClientRect().width : 0; })();
  const css = `
  .dbl-vplay{position:absolute;z-index:9;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;direction:rtl;font-family:"Noto Local",Arial,sans-serif}
  .dbl-vplay .c{width:104px;height:104px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#2a2a2a,#0d0d0d 70%);border:4px solid #C5A25A;box-shadow:0 0 0 2px #E7CD96 inset,0 16px 34px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center}
  .dbl-vplay .c svg{width:38px;height:38px;margin-left:6px;fill:#E7CD96}
  .dbl-vplay b{font-size:15px;font-weight:700;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.6);white-space:nowrap}
  .dbl-vplay small{font-size:12.5px;color:#E7CD96;margin-top:-6px}
  #dbl-ph2 .dbl-vplay{left:30px;bottom:26px}
  #dbl-ph2 .dbl-vplay .c{width:70px;height:70px;border-width:3px}#dbl-ph2 .dbl-vplay .c svg{width:26px;height:26px;margin-left:4px}
  #dbl-ph2 .dbl-vplay b{font-size:12.5px}#dbl-ph2 .dbl-vplay small{display:none}
  /* about photo, option B */
  .dvb{display:inline-flex;align-items:center;gap:10px;margin-top:16px;background:#e7cd96;color:#141414;border-radius:6px;padding:9px 18px 9px 9px;font-size:16px;font-weight:700;white-space:nowrap;cursor:pointer}
  .dvb i{width:32px;height:32px;border-radius:50%;background:#141414;display:flex;align-items:center;justify-content:center}.dvb i svg{width:13px;height:13px;margin-left:2px;fill:#e7cd96}
  .dvb small{font-weight:600;font-size:13px;color:#3d3218;border-right:1px solid rgba(20,20,20,.3);padding-right:10px}
  /* process steps */
  .elementor-element-f8327e0{display:none!important}
  #dbl-stp{direction:rtl;font-family:"Noto Local",sans-serif;background:#f8f8fd;padding:54px 56px;box-sizing:border-box}
  #dbl-stp ol{list-style:none;margin:0;padding:0}
  #dbl-stp li{position:relative;display:grid;grid-template-columns:52px minmax(0,1fr);gap:26px;padding-bottom:34px}
  #dbl-stp li:last-child{padding-bottom:0}
  #dbl-stp li:not(:last-child):after{content:"";position:absolute;right:25px;top:60px;bottom:6px;width:2px;background:#d6b25e}
  #dbl-stp .n{width:52px;height:52px;border-radius:50%;background:#141414;color:#d6b25e;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700}
  #dbl-stp h3{margin:10px 0 8px;font-size:22px;font-weight:700;color:#141414;line-height:1.3}
  #dbl-stp p{margin:0;font-size:16.5px;line-height:1.85;color:#54595f;max-width:640px}
  @media (max-width:767px){#dbl-stp{padding:36px 20px;width:100%}#dbl-stp li{grid-template-columns:44px minmax(0,1fr);gap:16px;padding-bottom:28px}
    #dbl-stp li:not(:last-child):after{right:21px;top:52px}#dbl-stp .n{width:44px;height:44px;font-size:19px}#dbl-stp h3{font-size:20px;margin-top:7px}#dbl-stp p{font-size:16px}}
  /* case stories */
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
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // 1) top section play button
  const medal = document.querySelector('.dbl-dsk2-medal');
  const img = document.querySelector('img.wp-image-4838');
  if (medal && img && innerWidth > 1024) {
    const m = medal.getBoundingClientRect(), p = img.getBoundingClientRect();
    const cx = p.left + p.width / 2, mx = m.left + m.width / 2, my = m.top + m.height / 2 + scrollY;
    const el = document.createElement('div'); el.className = 'dbl-vplay';
    el.innerHTML = `<span class="c">${play}</span><b>צפו בסרטון ההיכרות</b><small>דקה אחת</small>`;
    document.body.appendChild(el);
    const r = el.getBoundingClientRect();
    el.style.left = Math.round(2 * cx - mx - r.width / 2) + 'px'; el.style.top = Math.round(my - 150) + 'px';
  }
  const ph2 = document.querySelector('#dbl-ph2 .ph');
  if (ph2) ph2.insertAdjacentHTML('beforeend', `<div class="dbl-vplay"><span class="c">${play}</span><b>סרטון היכרות</b></div>`);

  // 2) about photo, option B
  const cap = document.querySelector('#dbl-about .phw .ph .cap');
  if (cap) cap.insertAdjacentHTML('beforeend', `<span class="dvb"><i>${play}</i>צפו בסרטון ההיכרות<small>דקה אחת</small></span>`);

  // 3) steps
  const steps = [
    ['בדיקות מקדימות', 'אבחון מעמיק של מצב הזכויות בנכס (טאבו/רמ"י) ואימות זהות הצדדים. בדיקת חבויות צד ג\' – עיקולים, שעבודים והערות אזהרה. ניתוח תיק בניין, בדיקת היתרים, סיכוני מיסוי (שבח/רכישה) וייעוץ מסחרי.'],
    ['הסכם מכר ומשא ומתן', 'ניהול משא ומתן יסודי על תנאי העסקה. ניסוח הסכם מקיף המבטא את ההסכמות המסחריות. בניית לוח תשלומים מותאם לתזרים וקישורו לאבני דרך משפטיות. הטמעת מנגנוני הגנה ובטוחות (כספי נאמנות).'],
    ['הוצאת העסקה לפועל', 'בניית תוכנית עבודה מפורטת לביצוע. טיפול בדיווחי העסקה לרשויות מיסוי מקרקעין ואישורי עירייה. קבלת מכתבי כוונות עדכניים מהבנק וסילוק מבוקר של חובות ושיעבודים קודמים. ניהול כספי פקדון מיסים בנאמנות.'],
    ['ניהול העסקה עד להשלמתה', 'ליווי שוטף וזמינות מלאה מול הלקוח וגורמים נלווים (יועצי משכנתאות). הגשת כל האישורים הנדרשים (מסים, עירייה) ללשכת רישום המקרקעין. הבטחת רישום הזכויות על שם הלקוח. סגירת תיק ומשלוח נסח טאבו עדכני.'],
  ];
  const old = document.querySelector('.elementor-element-f8327e0');
  if (old) {
    const box = document.createElement('div'); box.id = 'dbl-stp';
    if (innerWidth > 767) box.style.cssText = `flex:0 0 ${Math.round(oldW)}px;width:${Math.round(oldW)}px`;
    box.innerHTML = '<ol>' + steps.map((s, i) => `<li><span class="n">${i + 1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('') + '</ol>';
    old.after(box);
  }

  // 4) case stories
  const cases = [
    ['רכישה מקבלן', 'דרישה של 240,000 ₪ אחרי החתימה', 'זוג חתם לבד על חוזה קבלן. אחרי זמן הגיעה דרישה לריבית פיגורים ולהצמדה למדד תשומות הבנייה, על סכומים שלא ידעו עליהם.', 'ריבית הפיגורים נמחקה, וההצמדה חושבה מחדש לפי חוק המכר. במקום 240,000 ₪ שולמו כ־40,000 ₪.', 'https://dabullaw.co.il/%d7%a7%d7%a0%d7%99%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f-%d7%9c%d7%9c%d7%90-%d7%a2%d7%95%d7%b4%d7%93/'],
    ['מכירת דירה', 'חובות של הקבלן נרשמו על הדירה', 'לפני מכירה, בנסח הטאבו התגלו עיקולי מס על הדירה בגלל חובות של החברה הקבלנית שבנתה אותה. הלקוחות היו בטוחים שהעסקה אבודה.', 'הערת האזהרה שלהם נרשמה לפני העיקולים. על בסיס זה העיקולים הוסרו, והמכירה אושרה.', 'https://dabullaw.co.il/%d7%97%d7%95%d7%91%d7%95%d7%aa-%d7%94%d7%a7%d7%91%d7%9c%d7%9f-%d7%90%d7%99%d7%99%d7%9e%d7%95-%d7%9c%d7%91%d7%98%d7%9c-%d7%9e%d7%9b%d7%99%d7%a8%d7%94/'],
    ['מיסוי מקרקעין', 'שאלה אחת בפגישה הראשונה שינתה את המס', 'בפגישה הראשונה הכרנו את המשפחה, וזיהינו זכאות להקלה במס רכישה שלא מופיעה במחשבונים באינטרנט.', 'אחרי טיפול מול ביטוח לאומי ובית המשפט, ההקלה אושרה והמס ירד ב־47,863 ₪.', 'https://dabullaw.co.il/%d7%97%d7%99%d7%a1%d7%9b%d7%95%d7%9f-%d7%91%d7%9e%d7%a1-%d7%a8%d7%9b%d7%99%d7%a9%d7%94/'],
  ];
  const CAT = 'https://dabullaw.co.il/category/%d7%a1%d7%99%d7%a4%d7%95%d7%a8%d7%99-%d7%9e%d7%a7%d7%a8%d7%94/';
  const html = `<section id="dbl-cases"><div class="hd"><h2>סיפורי מקרה</h2><div class="sub">מהתיקים במשרד</div><div class="dv"></div></div>
    <div class="gr">${cases.map((c) => `<article class="dcs"><span class="tg">${c[0]}</span><h3>${c[1]}</h3><p>${c[2]}</p><div class="rs"><b>התוצאה:</b> ${c[3]}</div><a class="go" href="${c[4]}">לסיפור המלא ←</a></article>`).join('')}</div>
    <div class="ft"><a class="btn" href="${CAT}">לכל סיפורי המקרה ←</a><p class="nt">כל מקרה נבחן לפי הנסיבות שלו, ותוצאה במקרה אחד אינה מבטיחה תוצאה דומה במקרה אחר.</p></div></section>`;
  const sec = document.querySelector('.elementor-element-050e911'); if (sec) sec.insertAdjacentHTML('afterend', html);
})();
