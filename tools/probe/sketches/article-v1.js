// Sketch (28.11.2026) inside the article "היזם איחר במסירה ודורש ריבית והצמדה?": a topic map with a planned new article,
// the contractor's common arguments with answers, an evidence list, and "how it looks in my office".
// Sample texts only, to be written and checked before publishing. Test browser only; nothing on the site changes.
(function () {
  window.__shots = [{ sel: '#ar-hub', name: 'hub', pad: 30 }, { sel: '#ar-args', name: 'args', pad: 30 }, { sel: '#ar-ev', name: 'evidence', pad: 30 }, { sel: '#ar-office', name: 'office', pad: 30 }];
  if (window.__mode !== 'after') return;
  const css = `
  .arx{direction:rtl;font-family:"Noto Local",sans-serif;color:#141414;margin:34px 0;box-sizing:border-box}
  .arx *{box-sizing:border-box;font-family:inherit}
  .arx h2{font-size:28px;font-weight:700;margin:0 0 6px;line-height:1.3}
  .arx .lead{font-size:17px;line-height:1.8;color:#54595f;margin:0 0 18px}
  #ar-hub{border:1px solid #ece7da;border-radius:8px;background:#fff;padding:22px 24px}
  #ar-hub .k{font-size:14px;font-weight:700;color:#a88a4c;margin-bottom:10px}
  #ar-hub ol{margin:0;padding:0;list-style:none;counter-reset:a}
  #ar-hub li{counter-increment:a;display:flex;gap:12px;align-items:baseline;padding:10px 0;border-top:1px solid #f0ece2;font-size:16.5px}
  #ar-hub li:first-child{border-top:0}
  #ar-hub li:before{content:counter(a);flex:0 0 26px;height:26px;border-radius:50%;border:1.5px solid #d6b25e;color:#a88a4c;font-size:13px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
  #ar-hub a{color:#141414!important;text-decoration:underline;text-decoration-color:#d6b25e;text-underline-offset:5px}
  #ar-hub li.me a{text-decoration:none;font-weight:700}
  #ar-hub em{font-style:normal;font-size:12.5px;font-weight:700;color:#141414;background:#e7cd96;border-radius:4px;padding:2px 8px;margin-right:6px}
  #ar-hub small{color:#8a8d93;font-size:13.5px;margin-right:6px}
  #ar-args .it{display:grid;grid-template-columns:1fr 1fr;border:1px solid #ece7da;border-radius:8px;overflow:hidden;margin-bottom:12px;background:#fff}
  #ar-args .q,#ar-args .a{padding:16px 20px;font-size:16px;line-height:1.75}
  #ar-args .q{background:#f6f6f8;color:#3a3d42}
  #ar-args .q b,#ar-args .a b{display:block;font-size:13.5px;letter-spacing:.3px;margin-bottom:4px}
  #ar-args .q b{color:#8a8d93}#ar-args .a b{color:#a88a4c}
  #ar-args .a{border-right:3px solid #d6b25e;color:#141414}
  #ar-ev{background:#faf7ef;border-right:3px solid #d6b25e;border-radius:4px;padding:22px 24px}
  #ar-ev ul{list-style:none;margin:0;padding:0}
  #ar-ev li{position:relative;padding:9px 30px 9px 0;font-size:16.5px;line-height:1.7;border-top:1px solid #efe7d4}
  #ar-ev li:first-child{border-top:0}
  #ar-ev li:before{content:"";position:absolute;right:2px;top:15px;width:14px;height:14px;border:1.5px solid #a88a4c;border-radius:3px}
  #ar-ev .tip{margin-top:14px;font-size:15px;color:#54595f}
  #ar-office{background:#141414;color:#fff;border-radius:10px;padding:30px 30px 28px}
  #ar-office h2{color:#fff}#ar-office .lead{color:#cfccc6}
  #ar-office ol{list-style:none;margin:6px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
  #ar-office li{border-top:2px solid #d6b25e;padding-top:14px}
  #ar-office li b{display:block;color:#d6b25e;font-size:14px;margin-bottom:4px}
  #ar-office li strong{display:block;font-size:17px;margin-bottom:6px}
  #ar-office li span{font-size:14.5px;line-height:1.7;color:#cfccc6}
  #ar-office .acts{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px}
  #ar-office .btn{display:inline-flex;align-items:center;gap:8px;background:#e7cd96;color:#141414!important;border-radius:6px;padding:12px 24px;font-size:16px;font-weight:600;text-decoration:none!important}
  #ar-office .btn2{display:inline-flex;align-items:center;border:1.5px solid #d6b25e;color:#fff!important;border-radius:6px;padding:11px 22px;font-size:16px;font-weight:600;text-decoration:none!important;direction:ltr}
  .arx .smp{display:inline-block;font-size:12px;color:#8a8d93;border:1px dashed #c9c4b6;border-radius:4px;padding:2px 8px;margin-bottom:12px}
  #ar-office .smp{color:#cfccc6;border-color:#555}
  @media (max-width:767px){.arx h2{font-size:23px}#ar-args .it{grid-template-columns:1fr}#ar-args .a{border-right:0;border-top:3px solid #d6b25e}#ar-office ol{grid-template-columns:1fr 1fr}#ar-office{padding:24px 20px}#ar-office .acts a{width:100%;justify-content:center}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const hs = [...document.querySelectorAll('h2')];
  const find = (t) => hs.find((h) => h.textContent.includes(t));
  const blockOf = (h) => { let e = h; while (e.parentElement && !(e.parentElement.classList.contains('elementor-widget-container') || e.parentElement.classList.contains('elementor-widget-theme-post-content') || e.parentElement.tagName === 'ARTICLE')) e = e.parentElement; return e; };
  const ins = (h, html, where) => { if (!h) return; const t = document.createElement('div'); t.innerHTML = html; h.insertAdjacentElement(where, t.firstElementChild); };
  const hub = `<nav class="arx" id="ar-hub" aria-label="איחור במסירת דירה מקבלן"><div class="k">איחור במסירת דירה מקבלן: כל המדריכים</div><ol>
    <li><a href="#">כמה פיצוי מגיע על איחור במסירה, ואיך מחשבים</a><em>חדש</em></li>
    <li><a href="#">איך מוכיחים דמי שכירות של דירה דומה</a><em>חדש</em></li>
    <li class="me"><a href="#">היזם איחר במסירה ודורש ריבית והצמדה?</a><small>(אתם כאן)</small></li>
    <li><a href="#">ערבות חוק מכר מול ערבות אוטונומית</a></li>
    <li><a href="#">תעודת גמר מול טופס 4</a></li></ol></nav>`;
  const args = `<section class="arx" id="ar-args"><span class="smp">טקסט לדוגמה, ייכתב וייבדק לפני פרסום</span><h2>מה הקבלן יטען, ומה עונים</h2><p class="lead">אלה הטענות שחוזרות כמעט בכל תיק של איחור במסירה. טוב להכיר אותן מראש.</p>
    <div class="it"><div class="q"><b>הקבלן אומר</b>״הדירות במודעות שהבאתם גדולות ומושקעות יותר.״</div><div class="a"><b>מה עונים</b>משווים לדירה דומה בגודל ובמיקום. מביאים כמה מודעות מאותה שכונה ובאותו גודל, ולא רק את היקרה ביותר.</div></div>
    <div class="it"><div class="q"><b>הקבלן אומר</b>״האיחור נגרם מסיבות שלא היו בשליטתנו.״</div><div class="a"><b>מה עונים</b>החוק מאפשר טענה כזו רק בתנאים מסוימים, והקבלן צריך להוכיח אותם. בודקים מה בדיוק קרה ומתי הודיעו לכם.</div></div>
    <div class="it"><div class="q"><b>הקבלן אומר</b>״חתמתם בחוזה על ויתור.״</div><div class="a"><b>מה עונים</b>ההגנות של חוק המכר על הקונה לא נעלמות בגלל סעיף בחוזה. בודקים את הנוסח המדויק.</div></div>
    <div class="it"><div class="q"><b>הקבלן אומר</b>״בלי חוות דעת של שמאי לא נשלם.״</div><div class="a"><b>מה עונים</b>אפשר להוכיח גם במודעות ובחוזי שכירות. שמאי שווה את העלות בעיקר כשהפער גדול.</div></div></section>`;
  const ev = `<section class="arx" id="ar-ev"><span class="smp">טקסט לדוגמה</span><h2>מה לאסוף כבר עכשיו</h2><ul>
    <li>מודעות להשכרה של דירות דומות באותה שכונה, עם תאריך (צילום מסך)</li>
    <li>חוזי שכירות של דירות דומות בבניין או ברחוב, אם אפשר להשיג</li>
    <li>התשריט והמפרט של הדירה שקניתם: גודל, חדרים, חניה, מחסן</li>
    <li>כל ההתכתבות עם הקבלן על מועד המסירה</li>
    <li>קבלות על שכר דירה ששילמתם בזמן האיחור</li></ul><p class="tip">כדאי לשמור מודעות כבר מהחודש הראשון של האיחור. אחרי שנה קשה לשחזר מה היה המחיר.</p></section>`;
  const office = `<section class="arx" id="ar-office"><span class="smp">טקסט לדוגמה</span><h2>איך זה נראה אצלי במשרד</h2><p class="lead">ככה אני מטפל בתיק של איחור במסירה, מהשיחה הראשונה.</p><ol>
    <li><b>1</b><strong>שיחה ובדיקת החוזה</strong><span>מועד המסירה בחוזה, סעיפי האיחור, ומה הקבלן כבר כתב לכם.</span></li>
    <li><b>2</b><strong>חישוב הפיצוי</strong><span>טבלה לפי חודשים, עם המודעות והראיות שאספתם.</span></li>
    <li><b>3</b><strong>דרישה מהקבלן</strong><span>מכתב מסודר, ולפי הצורך קיזוז מהתשלום הבא.</span></li>
    <li><b>4</b><strong>אם צריך, תביעה</strong><span>בתביעה קטנה או בהליך רגיל, לפי הסכום.</span></li></ol>
    <div class="acts"><a class="btn" href="#">לתיאום שיחת ייעוץ ←</a><a class="btn2" href="tel:098613413">09-8613413</a></div></section>`;
  const kp = find('עיקרי הדברים'); const how = find('איך פועלים'); const comp = find('הפיצוי שמגיע'); const next = find('מה הצעד הבא');
  ins(kp && blockOf(kp), hub, 'beforebegin');
  ins(how && blockOf(how), args, 'beforebegin');
  ins(how && blockOf(how), ev, 'beforebegin');
  ins(next && blockOf(next), office, 'beforebegin');
  if (!document.getElementById('ar-hub')) { const a = document.querySelector('h1'); if (a) a.insertAdjacentHTML('afterend', hub); }
})();
