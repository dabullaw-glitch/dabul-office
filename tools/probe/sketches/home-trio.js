// Sketch only (28.11.2026): runs in the test browser on the live homepage. Nothing on the site changes.
// 1) "הכירו את יקיר דבול": the photo becomes the intro video card. 2) New "how the process works" timeline.
// 3) New case stories section (real-estate stories from the category סיפורי מקרה).
(function () {
  window.__shots = [
    { sel: '#dbl-about', name: 'about', pad: 0 },
    { sel: '#dbl-proc, .elementor-element-050e911', name: 'process', pad: 0 },
    { sel: '#dbl-cases', name: 'cases', pad: 0 },
  ];
  if (window.__mode !== 'after') return;
  const VID = 'https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video.mp4';
  const POSTER = 'https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video-poster.webp';
  const css = `
  /* ---------- 1. intro video on the about photo ---------- */
  #dbl-about .ph.dvx{position:relative;cursor:pointer;isolation:isolate;overflow:hidden}
  #dbl-about .ph.dvx img{transition:transform .8s cubic-bezier(.2,.7,.2,1)}
  #dbl-about .ph.dvx:hover img{transform:scale(1.035)}
  #dbl-about .ph.dvx .cap{display:none!important}
  #dbl-about .ph.dvx:before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;
    background:linear-gradient(180deg,rgba(10,18,38,.05) 0%,rgba(10,18,38,0) 30%,rgba(10,18,38,.38) 62%,rgba(8,13,30,.92) 100%),
               radial-gradient(ellipse 60% 45% at 50% 48%,rgba(10,18,38,.25),rgba(10,18,38,0) 70%)}
  #dbl-about .ph.dvx:after{content:"";position:absolute;inset:12px;z-index:2;pointer-events:none;border:1px solid rgba(231,205,150,.38);border-radius:inherit}
  .dvx .pl{position:absolute;z-index:3;left:50%;top:60%;transform:translate(-50%,-50%);width:112px;height:112px;border-radius:50%;
    display:flex;align-items:center;justify-content:center;background:rgba(10,18,38,.42);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);
    border:2px solid #E7CD96;box-shadow:0 0 0 10px rgba(231,205,150,.12),0 22px 50px rgba(0,0,0,.45)}
  .dvx .pl:before{content:"";position:absolute;inset:-22px;border-radius:50%;border:1px solid rgba(231,205,150,.35);animation:dvxp 2.6s ease-out infinite}
  .dvx .pl svg{width:40px;height:40px;margin-left:6px;fill:#F0DCA6;filter:drop-shadow(0 2px 6px rgba(0,0,0,.4))}
  @keyframes dvxp{0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.35);opacity:0}}
  .dvx .lb{position:absolute;z-index:3;right:22px;left:22px;bottom:22px;display:flex;align-items:center;justify-content:space-between;gap:12px;direction:rtl;
    padding:14px 18px 14px 14px;border-radius:16px;background:rgba(10,18,38,.62);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(231,205,150,.35)}
  .dvx .lb b{display:block;color:#fff;font-size:21px;font-weight:800;line-height:1.2}
  .dvx .lb small{display:block;color:#E7CD96;font-size:14px;font-weight:600;margin-top:3px;letter-spacing:.2px}
  .dvx .lb i{flex:0 0 auto;font-style:normal;font-size:13px;font-weight:800;color:#141414;background:linear-gradient(180deg,#F0DCA6,#C5A25A);padding:7px 12px;border-radius:30px;direction:rtl}
  .dvx .q{position:absolute;z-index:3;right:24px;top:22px;color:#E7CD96;font-size:15px;font-weight:700;letter-spacing:.3px;display:flex;gap:8px;align-items:center;text-shadow:0 2px 8px rgba(0,0,0,.5)}
  .dvx .q:before{content:"";width:22px;height:1.5px;background:#E7CD96}
  #dvxm{position:fixed;inset:0;z-index:999999;background:rgba(6,10,22,.86);display:flex;align-items:center;justify-content:center;padding:24px}
  #dvxm .bx{position:relative;width:min(420px,92vw);aspect-ratio:9/16;max-height:86vh;border-radius:18px;overflow:hidden;border:1.5px solid rgba(231,205,150,.6);box-shadow:0 30px 80px rgba(0,0,0,.6);background:#000}
  #dvxm video{width:100%;height:100%;object-fit:cover;display:block}
  #dvxm .x{position:absolute;top:-52px;left:0;width:42px;height:42px;border-radius:50%;border:1.5px solid #E7CD96;color:#fff;background:rgba(10,18,38,.6);font-size:22px;display:flex;align-items:center;justify-content:center}
  @media (max-width:767px){.dvx .pl{width:92px;height:92px}.dvx .pl svg{width:34px;height:34px}.dvx .lb b{font-size:18px}.dvx .lb small{font-size:13px}.dvx .lb{right:14px;left:14px;bottom:14px}#dvxm .x{top:auto;bottom:-56px;left:50%;transform:translateX(-50%)}}

  /* ---------- 2. process timeline ---------- */
  .elementor-element-050e911{display:none!important}
  #dbl-proc{direction:rtl;font-family:"Noto Local",Arial,sans-serif;position:relative;overflow:hidden;padding:110px 24px 80px;color:#1B2236;
    background:radial-gradient(ellipse 50% 40% at 90% 0%,rgba(197,162,90,.13),rgba(197,162,90,0) 70%),radial-gradient(ellipse 45% 35% at 0% 100%,rgba(15,26,51,.07),rgba(15,26,51,0) 70%),linear-gradient(180deg,#FBF9F4,#F4EFE5)}
  #dbl-proc *{box-sizing:border-box}
  #dbl-proc .in{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:400px minmax(0,1fr);gap:72px;align-items:start}
  #dbl-proc .intro{position:sticky;top:120px}
  .dpe{display:inline-flex;align-items:center;gap:10px;color:#9A7A35;font-size:15px;font-weight:800;letter-spacing:.6px}
  .dpe:before{content:"";width:34px;height:2px;background:linear-gradient(90deg,#C5A25A,#E7CD96)}
  #dbl-proc h2{margin:16px 0 0;font-size:50px;line-height:1.1;font-weight:800;color:#0F1A33;letter-spacing:-.5px}
  #dbl-proc h2 em{font-style:normal;background:linear-gradient(180deg,#D9B86E,#A8873F);-webkit-background-clip:text;background-clip:text;color:transparent}
  #dbl-proc .ld{margin:20px 0 0;font-size:18px;line-height:1.75;color:#4A5165}
  #dbl-proc .end{margin-top:28px;display:flex;gap:14px;align-items:center;padding:16px 18px;border-radius:16px;background:#0F1A33;color:#fff;box-shadow:0 18px 40px rgba(15,26,51,.22)}
  #dbl-proc .end i{flex:0 0 46px;height:46px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#F0DCA6,#C5A25A)}
  #dbl-proc .end b{display:block;font-size:16px}#dbl-proc .end span{display:block;font-size:14px;color:rgba(255,255,255,.72);margin-top:2px}
  #dbl-proc .cta{display:flex;gap:12px;margin-top:26px;flex-wrap:wrap}
  .dpb{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:56px;padding:0 24px;border-radius:12px;font-size:18px;font-weight:800;text-decoration:none!important}
  .dpb.g{background:linear-gradient(180deg,#E7CD96,#C5A25A);color:#141414!important;box-shadow:0 12px 26px rgba(197,162,90,.32)}
  .dpb.o{border:1.5px solid #0F1A33;color:#0F1A33!important;direction:ltr;background:#fff}
  #dbl-proc .more{display:inline-flex;margin-top:18px;color:#8C6F33!important;font-weight:800;font-size:16px;text-decoration:underline;text-underline-offset:6px}
  #dbl-proc ol{list-style:none;margin:0;padding:0;position:relative}
  #dbl-proc ol:before{content:"";position:absolute;right:37px;top:40px;bottom:120px;width:2px;background:linear-gradient(180deg,#C5A25A,rgba(197,162,90,.25))}
  #dbl-proc li{position:relative;display:grid;grid-template-columns:76px minmax(0,1fr);gap:26px;margin:0 0 26px}#dbl-proc li:last-child{margin-bottom:0}
  #dbl-proc .nb{position:relative;z-index:1;width:76px;height:76px;border-radius:50%;display:flex;align-items:center;justify-content:center;
    background:radial-gradient(circle at 35% 30%,#243660,#0F1A33 72%);border:2px solid #C5A25A;box-shadow:0 0 0 7px #F7F3EA,0 0 0 8px rgba(197,162,90,.35),0 14px 30px rgba(15,26,51,.25);
    color:#F0DCA6;font-size:30px;font-weight:800}
  #dbl-proc .cd{background:#fff;border-radius:20px;padding:26px 30px 24px;border:1px solid rgba(197,162,90,.28);box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 18px 44px rgba(15,26,51,.08);position:relative}
  #dbl-proc .cd:before{content:"";position:absolute;right:-9px;top:28px;width:16px;height:16px;background:#fff;border-right:1px solid rgba(197,162,90,.28);border-top:1px solid rgba(197,162,90,.28);transform:rotate(45deg)}
  #dbl-proc .st{display:flex;align-items:center;justify-content:space-between;gap:12px}
  #dbl-proc .st small{color:#9A7A35;font-size:13.5px;font-weight:800;letter-spacing:.5px}
  #dbl-proc .ic{width:44px;height:44px;border-radius:12px;background:#F7F1E3;display:flex;align-items:center;justify-content:center;color:#A8873F}
  #dbl-proc .ic svg{width:24px;height:24px}
  #dbl-proc h3{margin:4px 0 0;font-size:25px;line-height:1.25;font-weight:800;color:#0F1A33}
  #dbl-proc p.d{margin:10px 0 0;font-size:16.5px;line-height:1.75;color:#4A5165}
  #dbl-proc .ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
  #dbl-proc .ch span{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;font-weight:700;color:#6E5622;background:#F7F1E3;border:1px solid rgba(197,162,90,.3);padding:6px 12px;border-radius:30px}
  #dbl-proc .ch span:before{content:"";width:6px;height:6px;border-radius:50%;background:#C5A25A}
  #dbl-proc li.fin .nb{background:radial-gradient(circle at 35% 30%,#F3DFA8,#C5A25A 75%);color:#0F1A33;border-color:#E7CD96}
  #dbl-proc li.fin .cd{background:linear-gradient(135deg,#0F1A33,#1B2B52);border-color:rgba(231,205,150,.45)}
  #dbl-proc li.fin .cd:before{background:#0F1A33;border-color:rgba(231,205,150,.45)}
  #dbl-proc li.fin h3{color:#fff}#dbl-proc li.fin p.d{color:rgba(255,255,255,.8)}#dbl-proc li.fin .st small{color:#E7CD96}
  #dbl-proc li.fin .ic{background:rgba(231,205,150,.14);color:#E7CD96}
  #dbl-proc li.fin .ch span{background:rgba(231,205,150,.12);color:#F0DCA6;border-color:rgba(231,205,150,.35)}
  @media (max-width:1024px){#dbl-proc{padding:64px 18px 70px}#dbl-proc .in{grid-template-columns:1fr;gap:34px}#dbl-proc .intro{position:static;text-align:center}
    #dbl-proc h2{font-size:34px}#dbl-proc h2 em{display:block}#dbl-proc .ld{font-size:16.5px}.dpe{justify-content:center}
    #dbl-proc ol:before{right:23px;top:30px;bottom:90px}#dbl-proc li{grid-template-columns:48px minmax(0,1fr);gap:14px;margin-bottom:18px}
    #dbl-proc .nb{width:48px;height:48px;font-size:21px;box-shadow:0 0 0 5px #F7F3EA,0 0 0 6px rgba(197,162,90,.35),0 10px 20px rgba(15,26,51,.2)}
    #dbl-proc .cd{padding:18px 18px 16px;border-radius:16px}#dbl-proc .cd:before{top:16px;right:-8px;width:14px;height:14px}
    #dbl-proc h3{font-size:20px}#dbl-proc p.d{font-size:15.5px;line-height:1.7}#dbl-proc .ic{width:38px;height:38px}
    #dbl-proc .ch span{font-size:12.5px;padding:5px 10px}
    #dbl-proc .end,#dbl-proc .cta,#dbl-proc .more{display:none}
    #dbl-proc .mcta{display:flex!important}}
  #dbl-proc .mcta{display:none;flex-direction:column;gap:12px;margin-top:8px}
  #dbl-proc .mcta .dpb{width:100%;height:58px}
  #dbl-proc .mcta .more2{text-align:center;color:#8C6F33!important;font-weight:800;text-decoration:underline;text-underline-offset:6px;margin-top:4px}

  /* ---------- 3. case stories ---------- */
  #dbl-cases{direction:rtl;font-family:"Noto Local",Arial,sans-serif;position:relative;overflow:hidden;padding:110px 24px 110px;color:#fff;
    background:radial-gradient(ellipse 55% 45% at 100% 0%,rgba(197,162,90,.18),rgba(197,162,90,0) 70%),radial-gradient(ellipse 45% 40% at 0% 100%,rgba(66,92,160,.25),rgba(66,92,160,0) 70%),linear-gradient(180deg,#0E1830,#0A1226)}
  #dbl-cases:before{content:"";position:absolute;inset:0;opacity:.07;pointer-events:none;
    background-image:linear-gradient(rgba(231,205,150,1) 1px,transparent 1px),linear-gradient(90deg,rgba(231,205,150,1) 1px,transparent 1px);background-size:64px 64px;
    -webkit-mask-image:radial-gradient(ellipse 70% 60% at 50% 30%,#000,transparent 75%);mask-image:radial-gradient(ellipse 70% 60% at 50% 30%,#000,transparent 75%)}
  #dbl-cases *{box-sizing:border-box}
  #dbl-cases .in{position:relative;max-width:1240px;margin:0 auto}
  #dbl-cases .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:30px}
  #dbl-cases .dpe{color:#E7CD96}
  #dbl-cases h2{margin:14px 0 0;font-size:50px;line-height:1.1;font-weight:800;letter-spacing:-.5px;color:#fff}
  #dbl-cases h2 em{font-style:normal;background:linear-gradient(180deg,#F0DCA6,#C5A25A);-webkit-background-clip:text;background-clip:text;color:transparent}
  #dbl-cases .sub{margin:14px 0 0;font-size:18px;line-height:1.7;color:rgba(255,255,255,.75);max-width:640px}
  #dbl-cases .all{flex:0 0 auto;display:inline-flex;align-items:center;gap:10px;height:52px;padding:0 22px;border-radius:12px;border:1.5px solid rgba(231,205,150,.7);color:#fff!important;text-decoration:none!important;font-weight:800;font-size:17px}
  #dbl-cases .gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:46px}
  .dcs{position:relative;display:flex;flex-direction:column;background:#fff;color:#1B2236;border-radius:22px;padding:30px 32px 26px;box-shadow:0 26px 60px rgba(0,0,0,.35);overflow:hidden}
  .dcs:before{content:"";position:absolute;top:0;right:0;left:0;height:5px;background:linear-gradient(90deg,#A8873F,#F0DCA6 50%,#A8873F)}
  .dcs .tp{display:flex;align-items:center;justify-content:space-between;gap:12px}
  .dcs .tg{display:inline-flex;font-size:14px;font-weight:800;color:#6E5622;background:#F7F1E3;border:1px solid rgba(197,162,90,.35);padding:6px 14px;border-radius:30px}
  .dcs .yr{font-size:13px;color:#8A8FA0;font-weight:600}
  .dcs .bg{margin-top:20px;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
  .dcs .bg b{font-size:44px;line-height:1;font-weight:800;color:#0F1A33;letter-spacing:-.5px;direction:rtl}
  .dcs .bg span{font-size:15px;font-weight:700;color:#9A7A35}
  .dcs h3{margin:14px 0 0;font-size:23px;line-height:1.3;font-weight:800;color:#0F1A33}
  .dcs p{margin:10px 0 0;font-size:16px;line-height:1.75;color:#4A5165}
  .dcs .rs{margin-top:18px;padding:14px 18px;border-radius:14px;background:#F8F4EA;border-right:4px solid #C5A25A;font-size:15.5px;line-height:1.7;color:#2A3146}
  .dcs .rs b{color:#0F1A33}
  .dcs .go{margin-top:auto;padding-top:18px;display:inline-flex;align-items:center;gap:8px;color:#8C6F33!important;font-weight:800;font-size:16px;text-decoration:none!important}
  .dcs .go:after{content:"←";transition:transform .2s}.dcs:hover .go:after{transform:translateX(-4px)}
  #dbl-cases .nt{margin:28px 0 0;font-size:13.5px;color:rgba(255,255,255,.55);text-align:center}
  #dbl-cases .dots{display:none}
  @media (max-width:1024px){#dbl-cases{padding:64px 0 60px}#dbl-cases .in{padding:0}#dbl-cases .hd{display:block;text-align:center;padding:0 20px}
    #dbl-cases .dpe{justify-content:center}#dbl-cases h2{font-size:34px}#dbl-cases h2 em{display:block}#dbl-cases .sub{font-size:16px;margin-inline:auto}#dbl-cases .all{display:none}
    #dbl-cases .gr{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;padding:6px 20px 10px;margin-top:30px;scrollbar-width:none}
    #dbl-cases .gr::-webkit-scrollbar{display:none}
    .dcs{flex:0 0 84%;scroll-snap-align:center;padding:22px 20px 20px;border-radius:18px}
    .dcs .bg b{font-size:34px}.dcs h3{font-size:19.5px}.dcs p{font-size:15px}.dcs .rs{font-size:14.5px;padding:12px 14px}
    #dbl-cases .dots{display:flex;justify-content:center;gap:8px;margin-top:16px}
    #dbl-cases .dots i{width:8px;height:8px;border-radius:8px;background:rgba(231,205,150,.35)}#dbl-cases .dots i.on{width:26px;background:#E7CD96}
    #dbl-cases .mall{display:flex!important;margin:22px 20px 0}#dbl-cases .nt{padding:0 20px}}
  #dbl-cases .mall{display:none;align-items:center;justify-content:center;height:56px;border-radius:12px;background:linear-gradient(180deg,#E7CD96,#C5A25A);color:#141414!important;font-weight:800;font-size:18px;text-decoration:none!important}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // 1) video card on the about photo
  const ph = document.querySelector('#dbl-about .phw .ph');
  if (ph) {
    ph.classList.add('dvx'); ph.setAttribute('role', 'button'); ph.setAttribute('aria-label', 'צפו בסרטון ההיכרות עם עו״ד יקיר דבול');
    ph.insertAdjacentHTML('beforeend', '<div class="q">הדרך שלנו, ההצלחה שלכם</div><span class="pl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><div class="lb"><div><b>צפו בסרטון ההיכרות</b><small>עו״ד יקיר דבול, עורך דין מקרקעין</small></div><i>דקה אחת</i></div>');
    window.__open = () => { document.body.insertAdjacentHTML('beforeend', `<div id="dvxm"><div class="bx"><video src="${VID}" poster="${POSTER}" playsinline muted preload="metadata"></video><button class="x" aria-label="סגירה">×</button></div></div>`); const v = document.querySelector('#dvxm video'); v.currentTime = 6; };
  }

  // 2) process timeline
  const proc = document.querySelector('.elementor-element-050e911');
  const ico = {
    s: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/><path d="M8.5 11h5M11 8.5v5"/></svg>',
    c: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
    e: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/><path d="M17 15l2 2 3-4"/></svg>',
    k: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  };
  const steps = [
    ['בדיקות מקדימות', 'בודק את הזכויות בנכס בטאבו או ברמ״י ואת זהות הצדדים. מחפש עיקולים, שעבודים והערות אזהרה, עובר על תיק הבניין וההיתרים, ומחשב מראש את המס הצפוי.', ['נסח טאבו', 'תיק בניין והיתרים', 'תכנון מס שבח ורכישה'], ico.s],
    ['משא ומתן והסכם מכר', 'מנהל את המשא ומתן על תנאי העסקה ומנסח הסכם שמשקף את מה שסוכם. לוח התשלומים נבנה לפי התזרים שלכם וקשור לשלבים משפטיים, עם בטוחות וכספי נאמנות.', ['לוח תשלומים', 'בטוחות', 'כספי נאמנות'], ico.c],
    ['ביצוע העסקה', 'מדווח על העסקה לרשות המסים ומטפל באישורי העירייה. דואג למכתבי כוונות מהבנק, לסילוק מסודר של חובות ושעבודים קודמים, ומחזיק את כספי המס בנאמנות.', ['דיווח למיסוי מקרקעין', 'אישורי עירייה', 'מכתב כוונות מהבנק'], ico.e],
    ['עד הרישום על שמכם', 'ליווי שוטף מולכם ומול יועץ המשכנתא. מגיש את כל האישורים ללשכת רישום המקרקעין, רושם את הזכויות על שמכם, ושולח לכם נסח טאבו עדכני כשהתיק נסגר.', ['רישום בטאבו', 'נסח עדכני על שמכם'], ico.k],
  ];
  const li = steps.map((s, i) => `<li class="${i === 3 ? 'fin' : ''}"><div class="nb">${i + 1}</div><div class="cd"><div class="st"><div><small>שלב ${i + 1} מתוך 4</small><h3>${s[0]}</h3></div><span class="ic">${s[3]}</span></div><p class="d">${s[1]}</p><div class="ch">${s[2].map((c) => `<span>${c}</span>`).join('')}</div></div></li>`).join('');
  const tel = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
  const procHTML = `<section id="dbl-proc" aria-labelledby="dpr-h"><div class="in"><div class="intro"><span class="dpe">תהליך ליווי עו״ד מקרקעין ונדל״ן</span>
    <h2 id="dpr-h">ככה נראית עסקה <em>שמלווה אצלי</em></h2>
    <p class="ld">ארבעה שלבים, מהבדיקה הראשונה ועד נסח טאבו על שמכם. בכל שלב אתם יודעים מה נבדק, מה נחתם ומה הצעד הבא.</p>
    <div class="end"><i>${ico.k.replace('stroke="currentColor"', 'stroke="#0F1A33"')}</i><div><b>בסוף התהליך</b><span>הזכויות רשומות על שמכם, ונסח טאבו עדכני אצלכם</span></div></div>
    <div class="cta"><a class="dpb g" href="https://dabullaw.co.il/%d7%a6%d7%a8%d7%95-%d7%a7%d7%a9%d7%a8/">לתיאום שיחת ייעוץ ←</a><a class="dpb o" href="tel:098613413">${tel} 09-8613413</a></div>
    <a class="more" href="https://dabullaw.co.il/%d7%94%d7%9e%d7%93%d7%a8%d7%99%d7%9a-%d7%94%d7%9e%d7%9c%d7%90-%d7%9c%d7%a2%d7%a1%d7%a7%d7%aa-%d7%9e%d7%a7%d7%a8%d7%a7%d7%a2%d7%99%d7%9f/">למדריך המלא לעסקת מקרקעין</a></div>
    <div><ol>${li}</ol><div class="mcta"><a class="dpb g" href="#">לתיאום שיחת ייעוץ ←</a><a class="dpb o" href="tel:098613413">${tel} 09-8613413</a><a class="more2" href="#">למדריך המלא לעסקת מקרקעין</a></div></div></div></section>`;
  if (proc) proc.insertAdjacentHTML('beforebegin', procHTML);

  // 3) case stories (real-estate stories from the category; texts shortened from the full stories)
  const cases = [
    ['רכישה מקבלן', '2026', '200,000 ₪', 'נחסכו ללקוחות', 'דרישת תשלום של 240,000 ₪ אחרי החתימה', 'זוג חתם לבד על חוזה קבלן. אחרי זמן הגיעה דרישה לריבית פיגורים ולהצמדה למדד תשומות הבנייה, על סכומים שלא ידעו עליהם.', 'ריבית הפיגורים נמחקה, וההצמדה חושבה מחדש לפי חוק המכר. במקום 240,000 ₪ שולמו כ־40,000 ₪.', 'https://dabullaw.co.il/%d7%a7%d7%a0%d7%99%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f-%d7%9c%d7%9c%d7%90-%d7%a2%d7%95%d7%b4%d7%93/'],
    ['מכירת דירה', '2026', 'העיקולים הוסרו', 'והמכירה יצאה לדרך', 'חובות של הקבלן נרשמו על הדירה של הלקוחות', 'לפני מכירה, בנסח הטאבו התגלו עיקולי מס על הדירה בגלל חובות של החברה הקבלנית שבנתה אותה. הלקוחות היו בטוחים שהעסקה אבודה.', 'הערת האזהרה שלהם נרשמה לפני העיקולים. על בסיס זה העיקולים הוסרו מהדירה, והעסקה אושרה.', 'https://dabullaw.co.il/%d7%97%d7%95%d7%91%d7%95%d7%aa-%d7%94%d7%a7%d7%91%d7%9c%d7%9f-%d7%90%d7%99%d7%99%d7%9e%d7%95-%d7%9c%d7%91%d7%98%d7%9c-%d7%9e%d7%9b%d7%99%d7%a8%d7%94/'],
    ['מיסוי מקרקעין', '2025', '47,863 ₪', 'פחות במס רכישה', 'שאלה אחת בפגישה הראשונה שינתה את המס', 'בפגישה הראשונה הכרנו את המשפחה, וזיהינו זכאות להקלה במס רכישה שלא מופיעה במחשבונים באינטרנט.', 'אחרי טיפול מול ביטוח לאומי ובית המשפט, ההקלה אושרה והמס ירד ב־47,863 ₪.', 'https://dabullaw.co.il/%d7%97%d7%99%d7%a1%d7%9b%d7%95%d7%9f-%d7%91%d7%9e%d7%a1-%d7%a8%d7%9b%d7%99%d7%a9%d7%94/'],
    ['ירושה ורישום', '2026', '40 יום', 'מההגשה ועד הרישום', 'נחלה של שלוש חלקות עברה לבן הממשיך', 'בן ממשיך ויורש בנחלה במושב בשרון. ההערכה המקובלת הייתה חודשיים עד שלושה מול רמ״י, רשם הירושה והטאבו.', 'כל הגופים טופלו במקביל. ההעברה אושרה ברמ״י, והנחלה נרשמה בטאבו על שמו תוך 40 יום.', 'https://dabullaw.co.il/%d7%94%d7%a2%d7%91%d7%a8%d7%aa-%d7%96%d7%9b%d7%95%d7%99%d7%95%d7%aa-%d7%91%d7%a0%d7%97%d7%9c%d7%94/'],
  ];
  const cards = cases.map((c) => `<article class="dcs"><div class="tp"><span class="tg">${c[0]}</span><span class="yr">${c[1]}</span></div><div class="bg"><b>${c[2]}</b><span>${c[3]}</span></div><h3>${c[4]}</h3><p>${c[5]}</p><div class="rs"><b>התוצאה:</b> ${c[6]}</div><a class="go" href="${c[7]}">לסיפור המלא</a></article>`).join('');
  const CAT = 'https://dabullaw.co.il/category/%d7%a1%d7%99%d7%a4%d7%95%d7%a8%d7%99-%d7%9e%d7%a7%d7%a8%d7%94/';
  const casesHTML = `<section id="dbl-cases" aria-labelledby="dcs-h"><div class="in"><div class="hd"><div><span class="dpe">סיפורי מקרה</span><h2 id="dcs-h">מהתיקים במשרד: <em>מה קרה, ומה עשינו</em></h2><p class="sub">מקרים אמיתיים מהמשרד, בקיצור. את הסיפור המלא של כל מקרה תמצאו בעמוד סיפורי המקרה.</p></div><a class="all" href="${CAT}">לכל סיפורי המקרה ←</a></div>
    <div class="gr">${cards}</div><div class="dots"><i class="on"></i><i></i><i></i><i></i></div><a class="mall" href="${CAT}">לכל סיפורי המקרה ←</a>
    <p class="nt">כל מקרה נבחן לפי הנסיבות שלו, ותוצאה במקרה אחד אינה מבטיחה תוצאה דומה במקרה אחר.</p></div></section>`;
  const anchor = document.getElementById('dbl-proc');
  if (anchor) anchor.insertAdjacentHTML('afterend', casesHTML);
})();
