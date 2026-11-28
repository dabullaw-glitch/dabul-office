// about-keep.js (28.11.2026): About page sketch that keeps the existing page as it is and changes only:
// 1) the debts section and the debts card are hidden, 2) a short education / licenses / recognition list is added
// in the page's own heading style, 3) the office entrance photo is shown next to it. Test browser only.
(function () {
  window.__shots = [{ sel: '#content', name: 'whole' }, { sel: '#abk', name: 'new', pad: 260 }];
  if (window.__mode !== 'after') return;
  const U = 'https://dabullaw.co.il/';
  const debt = document.querySelector('.elementor-element-347ff4b6');
  if (!debt) return;
  const css = `<style>
  #abk{direction:rtl;font-family:"Noto Local",sans-serif;color:#141414;padding:70px 30px 80px;background:#fff}#abk *{box-sizing:border-box;font-family:inherit}
  #abk .in{max-width:1140px;margin:0 auto}
  #abk .hd{display:flex;align-items:center;justify-content:center;gap:34px}#abk .hd:before,#abk .hd:after{content:"";width:90px;height:1px;background:#d6b25e}
  #abk h2{margin:0;font-size:34px;font-weight:700;line-height:1.25;text-align:center}
  #abk .g{display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:56px;align-items:start;margin-top:46px}
  #abk .cols{display:grid;grid-template-columns:1fr 1fr;gap:34px}
  #abk h3{margin:0 0 6px;font-size:19px;font-weight:700;color:#a88a4c}
  #abk ul{list-style:none;margin:0;padding:0}
  #abk li{position:relative;padding:11px 26px 11px 0;border-bottom:1px solid #eee8da;font-size:16px;line-height:1.6;color:#141414}
  #abk li:before{content:"";position:absolute;right:2px;top:19px;width:10px;height:6px;border-left:2px solid #c9a24f;border-bottom:2px solid #c9a24f;transform:rotate(-45deg)}
  #abk li span{display:block;font-size:14.5px;color:#6a6f76}
  #abk .more{display:inline-block;margin-top:18px;color:#a88a4c!important;font-weight:700;text-decoration:none!important;font-size:15.5px}
  #abk figure{margin:0}#abk figure img{display:block;width:100%;height:470px;object-fit:cover;border-radius:10px}
  #abk figcaption{margin-top:10px;font-size:14.5px;color:#6a6f76;text-align:center}
  @media (max-width:767px){#abk{padding:50px 18px 56px}#abk .hd{gap:14px}#abk .hd:before,#abk .hd:after{width:34px}#abk h2{font-size:25px}
    #abk .g,#abk .cols{grid-template-columns:minmax(0,1fr);gap:26px}#abk .g{margin-top:30px}#abk figure img{height:320px}}
  </style>`;
  const html = css + `<section id="abk"><div class="in"><div class="hd"><h2>השכלה, רישיונות והכרה מקצועית</h2></div>
  <div class="g"><div><div class="cols"><div><h3>השכלה ורישיונות</h3><ul>
    <li>תואר ראשון במשפטים<span>המכללה האקדמית נתניה</span></li>
    <li>רישיון עריכת דין<span>לשכת עורכי הדין, משנת 2021, מספר רישיון 90037</span></li>
    <li>הסמכה לעריכת ייפוי כוח מתמשך<span>האפוטרופוס הכללי, משרד המשפטים</span></li>
    <li>קורס התחדשות עירונית, 48 שעות אקדמיות<span>הקריה האקדמית אונו</span></li>
    <li>השתלמות במיסוי מקרקעין<span>המדרשה, האקדמיה הארצית לעורכי דין</span></li></ul></div>
  <div><h3>הכרה ותפקידים</h3><ul>
    <li>נבחר לדירוג LB10 2026 של לובאז<span>בין המשרדים המובילים בישראל במקרקעין, ובליקויי בנייה ונזקי רכוש</span></li>
    <li>ממונה מטעם בית המשפט<span>לרישום בתים משותפים</span></li>
    <li>חבר בחמש ועדות של לשכת עורכי הדין, מחוז מרכז<span>קניין ומקרקעין, התחדשות עירונית, ועדת הקשר נתניה, הוצאה לפועל, חדלות פירעון</span></li>
    <li>הופעות בתקשורת<span>ערוץ 13, ישראל היום, וואלה נדל״ן, ביזפורטל</span></li></ul></div></div>
    <a class="more" href="${U}%d7%aa%d7%a2%d7%95%d7%93%d7%95%d7%aa-%d7%95%d7%94%d7%a1%d7%9e%d7%9b%d7%95%d7%aa-%d7%a2%d7%95%d7%b4%d7%93-%d7%99%d7%a7%d7%99%d7%a8-%d7%93%d7%91%d7%95%d7%9c/">לכל התעודות וההסמכות ←</a></div>
  <figure><img src="${U}wp-content/uploads/2026/11/dabul-office-entrance-raziel1.webp" alt="הכניסה למשרד עו״ד יקיר דבול, רזיאל 1 נתניה"><figcaption>הכניסה למשרד, רזיאל 1, נתניה. מול בית המשפט.</figcaption></figure></div></div></section>`;
  debt.insertAdjacentHTML('beforebegin', html);
  debt.style.setProperty('display', 'none', 'important');
  // the debts card in "משרד עו״ד יקיר דבול"
  for (const h of document.querySelectorAll('#content h3, #content h4, #content .elementor-heading-title')) {
    if (/חדלות פירעון והוצאה/.test(h.textContent)) { const c = h.closest('.e-con.e-child') || h.closest('.e-con'); if (c && !c.classList.contains('e-parent')) c.style.setProperty('display', 'none', 'important'); }
  }
})();
