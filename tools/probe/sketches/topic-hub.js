// topic-hub.js (29.11.2026): sketch for "כל המאמרים בנושא" on the main contractor guide, plus
// "עוד מאמרים בנושא" (same topic only) at the end of the article. Test browser only, nothing is saved.
(function () {
  window.__shots = [{ sel: '#dbl-hub', name: 'hub', pad: 220 }, { sel: '#dbl-rel', name: 'related', pad: 160 }, { sel: '#content', name: 'whole' }];
  if (window.__mode !== 'after') return;
  const U = 'https://dabullaw.co.il/';
  const groups = [
    ['לפני החתימה', [
      ['בדיקת חוזה מכר קבלן: 15 סעיפי מלכודת שחייבים לזהות לפני שחותמים', '%d7%91%d7%93%d7%99%d7%a7%d7%aa-%d7%97%d7%95%d7%96%d7%94-%d7%9e%d7%9b%d7%a8-%d7%a7%d7%91%d7%9c%d7%9f-%d7%a1%d7%a2%d7%99%d7%a4%d7%99-%d7%9e%d7%9c%d7%9b%d7%95%d7%93%d7%aa/'],
      ['חוק המכר דירות 2026', '%d7%97%d7%95%d7%a7-%d7%94%d7%9e%d7%9b%d7%a8-%d7%93%d7%99%d7%a8%d7%95%d7%aa-2026/'],
      ['המהפכה של תיקון 9 לחוק המכר', '%d7%94%d7%9e%d7%94%d7%a4%d7%9b%d7%94-%d7%a9%d7%9c-%d7%aa%d7%99%d7%a7%d7%95%d7%9f-9-%d7%9c%d7%97%d7%95%d7%a7-%d7%94%d7%9e%d7%9b%d7%a8/'],
      ['ערבות חוק מכר מול ערבות אוטונומית', 'sale-law-guarantee-vs-autonomous-guarantee/'],
      ['המדריך לחישוב שטח דירה מקבלן', '%d7%94%d7%9e%d7%93%d7%a8%d7%99%d7%9a-%d7%9c%d7%97%d7%99%d7%a9%d7%95%d7%91-%d7%a9%d7%98%d7%97-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/'],
      ['שכר טרחת עורך דין הקבלן: כמה מותר לגבות מכם על רישום הדירה', 'contractor-lawyer-fee-cap/'],
    ]],
    ['מחיר מטרה, מחיר למשתכן ומימון', [
      ['זכיתם בהגרלת מחיר מטרה: מה בודקים מהזכייה ועד החתימה מול הקבלן', 'target-price-lottery-winners-guide/'],
      ['מחיר למשתכן / דירה בהנחה: מגבלות מכירה, השכרה ומיסוי', 'price-for-occupant-resale-guide/'],
      ['הלוואת קבלן: המדריך המלא', '%d7%94%d7%9c%d7%95%d7%95%d7%90%d7%aa-%d7%a7%d7%91%d7%9c%d7%9f-%d7%94%d7%9e%d7%93%d7%a8%d7%99%d7%9a-%d7%94%d7%9e%d7%9c%d7%90/'],
    ]],
    ['תשלומים בזמן הבנייה', [
      ['פנקס שוברים בדירה מקבלן: מה זה ולמה לא משלמים בלעדיו', 'voucher-book-new-apartment-guide/'],
      ['מדד תשומות הבניה 2026: המדריך המלא לרוכשי דירות', '%d7%9e%d7%93%d7%93-%d7%aa%d7%a9%d7%95%d7%9e%d7%95%d7%aa-%d7%94%d7%91%d7%a0%d7%99%d7%94/'],
      ['מחשבון הצמדה למדד תשומות הבנייה', 'calculators/construction-index-linkage/'],
    ]],
    ['איחור במסירה', [
      ['איחור במסירת דירה מקבלן', '%d7%90%d7%99%d7%97%d7%95%d7%a8-%d7%91%d7%9e%d7%a1%d7%99%d7%a8%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/'],
      ['סימנים לקבלן שמאחר', '%d7%a1%d7%99%d7%9e%d7%a0%d7%99%d7%9d-%d7%9c%d7%a7%d7%91%d7%9c%d7%9f-%d7%a9%d7%9e%d7%90%d7%97%d7%a8/'],
      ['היזם איחר במסירה ודורש ריבית והצמדה?', 'developer-delay-interest-linkage-do-not-pay-guide/'],
      ['מכתב התראה לקבלן על איחור במסירת דירה', 'calculators/contractor-delay-letter/'],
    ]],
    ['מסירה ואחריה', [
      ['קבלת מפתח דירה מקבלן', '%d7%a7%d7%91%d7%9c%d7%aa-%d7%9e%d7%a4%d7%aa%d7%97-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/'],
      ['תעודת גמר מול טופס 4: ההבדל וההשלכות המשפטיות', 'completion-certificate-vs-form-4-legal-guide/'],
      ['בדק בית דירה מקבלן', '%d7%91%d7%93%d7%a7-%d7%91%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/'],
      ['ליקויי בנייה בדירה מקבלן', '%d7%9c%d7%99%d7%a7%d7%95%d7%99%d7%99-%d7%91%d7%a0%d7%99%d7%99%d7%94-%d7%91%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/'],
      ['מכירת דירה לפני טופס 4', '%d7%9e%d7%9b%d7%99%d7%a8%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9c%d7%a4%d7%a0%d7%99-%d7%98%d7%95%d7%a4%d7%a1-4/'],
    ]],
    ['כשרוצים לצאת מהעסקה', [
      ['ביטול הסכם לקניית דירה מקבלן', '%d7%91%d7%99%d7%98%d7%95%d7%9c-%d7%94%d7%a1%d7%9b%d7%9d-%d7%9c%d7%a7%d7%a0%d7%99%d7%99%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/'],
    ]],
  ];
  const n = groups.reduce((s, g) => s + g[1].length, 0);
  const rel = [
    ['איחור במסירת דירה מקבלן', '%d7%90%d7%99%d7%97%d7%95%d7%a8-%d7%91%d7%9e%d7%a1%d7%99%d7%a8%d7%aa-%d7%93%d7%99%d7%a8%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/', '2026/04/681918f0-eb39-4348-bf70-08801107881b-768x419.jpeg'],
    ['בדיקת חוזה מכר קבלן: 15 סעיפי מלכודת שחייבים לזהות לפני שחותמים', '%d7%91%d7%93%d7%99%d7%a7%d7%aa-%d7%97%d7%95%d7%96%d7%94-%d7%9e%d7%9b%d7%a8-%d7%a7%d7%91%d7%9c%d7%9f-%d7%a1%d7%a2%d7%99%d7%a4%d7%99-%d7%9e%d7%9c%d7%9b%d7%95%d7%93%d7%aa/', '2026/04/a15e4f73-99e1-41cf-af8f-776220b25aea-768x429.jpeg'],
    ['פנקס שוברים בדירה מקבלן: מה זה ולמה לא משלמים בלעדיו', 'voucher-book-new-apartment-guide/', '2026/10/voucher-book-new-apartment-guide-cover-768x403.png'],
  ];
  const css = `<style>
  #dbl-hub,#dbl-rel{direction:rtl;font-family:"Noto Local",sans-serif;color:#141414}#dbl-hub *,#dbl-rel *{box-sizing:border-box;font-family:inherit}
  #dbl-hub{margin:48px 0 10px;padding-top:34px;border-top:1px solid #ece7da}
  #dbl-hub h2{margin:0;font-size:28px;font-weight:700;line-height:1.3}
  #dbl-hub .sub{margin:8px 0 0;font-size:16.5px;line-height:1.7;color:#54595f}
  #dbl-hub .cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 44px;margin-top:22px}
  #dbl-hub h3{margin:16px 0 4px;font-size:17px;font-weight:700;color:#a88a4c}
  #dbl-hub ul{list-style:none;margin:0;padding:0}
  #dbl-hub li{border-bottom:1px solid #f0ebdf}
  #dbl-hub li a{display:block;padding:9px 0;font-size:16px;line-height:1.5;color:#141414!important;text-decoration:none!important}
  #dbl-hub li a:after{content:" ←";color:#d6b25e}
  #dbl-hub li a:hover{color:#a88a4c!important}
  #dbl-rel{max-width:1140px;margin:30px auto 50px;padding:0 20px}
  #dbl-rel .hd{display:flex;align-items:center;justify-content:center;gap:30px;margin-bottom:28px}#dbl-rel .hd:before,#dbl-rel .hd:after{content:"";width:80px;height:1px;background:#d6b25e}
  #dbl-rel h2{margin:0;font-size:28px;font-weight:700;text-align:center}
  #dbl-rel .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
  #dbl-rel a.c{display:block;background:#fff;border-radius:12px;padding:10px;box-shadow:0 4px 18px rgba(20,20,40,.07);text-decoration:none!important}
  #dbl-rel a.c img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px}
  #dbl-rel a.c b{display:block;padding:14px 8px 8px;font-size:17.5px;line-height:1.45;color:#141414}
  #dbl-rel a.c span{display:block;padding:0 8px 8px;font-size:14.5px;color:#a88a4c;font-weight:600}
  #dbl-rel .all{text-align:center;margin-top:22px}#dbl-rel .all a{color:#a88a4c!important;font-weight:700;text-decoration:none!important}
  @media (max-width:767px){#dbl-hub .cols,#dbl-rel .g{grid-template-columns:minmax(0,1fr)}#dbl-hub h2,#dbl-rel h2{font-size:23px}#dbl-rel .hd{gap:12px}#dbl-rel .hd:before,#dbl-rel .hd:after{width:30px}}
  </style>`;
  const half = Math.ceil(groups.length / 2);
  const col = (gs) => `<div>${gs.map((g) => `<h3>${g[0]}</h3><ul>${g[1].map((a) => `<li><a href="${U}${a[1]}">${a[0]}</a></li>`).join('')}</ul>`).join('')}</div>`;
  const hub = `<section id="dbl-hub"><h2>כל המאמרים בנושא קנייה מקבלן</h2><p class="sub">${n} מאמרים וכלים, לפי השלב בעסקה. כל קישור פותח מדריך מלא על נושא אחד.</p>
    <div class="cols">${col(groups.slice(0, half))}${col(groups.slice(half))}</div></section>`;
  const related = `<section id="dbl-rel"><div class="hd"><h2>עוד מאמרים בנושא קנייה מקבלן</h2></div><div class="g">${rel.map((r) => `<a class="c" href="${U}${r[1]}"><img src="${U}wp-content/uploads/${r[2]}" alt=""><b>${r[0]}</b><span>לקריאה ←</span></a>`).join('')}</div>
    <div class="all"><a href="${U}%d7%a7%d7%a0%d7%99%d7%94-%d7%9e%d7%a7%d7%91%d7%9c%d7%9f/">לכל המאמרים בנושא קנייה מקבלן ←</a></div></section>`;
  const pc = document.querySelector('.elementor-widget-theme-post-content');
  if (!pc) return;
  const inner = pc.querySelector('.elementor-widget-container') || pc;
  inner.insertAdjacentHTML('beforeend', css + hub);
  // the current "recent posts" block after the article: a loop grid / carousel / archive-posts after the content
  const all = [...document.querySelectorAll('#content .elementor-widget-loop-grid, #content .elementor-widget-loop-carousel, #content .elementor-widget-archive-posts, #content .elementor-widget-posts')];
  const after = all.filter((w) => pc.compareDocumentPosition(w) & Node.DOCUMENT_POSITION_FOLLOWING);
  const target = after[0];
  if (target) {
    const box = target.closest('.e-con.e-parent') || target;
    box.insertAdjacentHTML('beforebegin', related);
    box.style.setProperty('display', 'none', 'important');
  } else {
    (pc.closest('.e-con.e-parent') || pc).insertAdjacentHTML('afterend', related);
  }
})();
