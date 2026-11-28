// Sketch (28.11.2026): three ways to add the intro video to the photo in "הכירו את יקיר דבול" without hiding the photo.
// A: a small pill in the top corner. B: a button inside the bottom caption, under the quote. C: a small video card
// (picture in picture) on the edge of the photo. Test browser only; nothing on the site changes.
(function () {
  window.__shots = [{ sel: '#dbl-about', name: 'A' }, { sel: '#vo-b', name: 'B' }, { sel: '#vo-c', name: 'C' }];
  if (window.__mode !== 'after') return;
  const POSTER = 'https://dabullaw.co.il/wp-content/uploads/2026/11/yakir-dabul-intro-video-poster.webp';
  const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const css = `
  .vo .ph{cursor:pointer}
  /* A: top corner pill */
  .vo-a{position:absolute;z-index:4;top:18px;left:18px;display:inline-flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;border-radius:40px;direction:rtl;
    background:rgba(20,20,22,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(231,205,150,.5);color:#fff;font-size:15px;font-weight:600;white-space:nowrap;box-shadow:0 8px 20px rgba(0,0,0,.3)}
  .vo-a i{order:2;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#f0d9a0,#c49a4a);box-shadow:0 0 0 4px rgba(231,205,150,.2)}
  .vo-a i svg{width:16px;height:16px;margin-left:2px;fill:#141008}
  .vo-a small{color:#e7cd96;font-size:12.5px;margin-right:2px}
  /* B: button in the caption */
  .vo-b-btn{display:inline-flex;align-items:center;gap:10px;margin-top:16px;background:#e7cd96;color:#141414;border-radius:6px;padding:9px 18px 9px 9px;font-size:16px;font-weight:700;box-shadow:0 8px 20px rgba(201,161,79,.3);white-space:nowrap}
  .vo-b-btn i{width:32px;height:32px;border-radius:50%;background:#141414;display:flex;align-items:center;justify-content:center}
  .vo-b-btn i svg{width:13px;height:13px;margin-left:2px;fill:#e7cd96}
  .vo-b-btn small{font-weight:600;font-size:13px;color:#5b4a26;border-right:1px solid rgba(20,20,20,.25);padding-right:10px}
  /* C: picture in picture */
  #vo-c .phw{position:relative}
  .vo-c{position:absolute;z-index:6;left:-26px;bottom:120px;width:132px;cursor:pointer;direction:rtl;text-align:center}
  .vo-c .fr{position:relative;width:132px;height:200px;border-radius:12px;overflow:hidden;border:2px solid #d6b25e;box-shadow:0 18px 36px rgba(0,0,0,.35);background:#000}
  .vo-c .fr img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block}
  .vo-c .fr:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))}
  .vo-c .pb{position:absolute;z-index:2;left:50%;top:50%;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;background:rgba(20,20,22,.55);border:2px solid #e7cd96;display:flex;align-items:center;justify-content:center}
  .vo-c .pb svg{width:18px;height:18px;margin-left:3px;fill:#e7cd96}
  .vo-c b{display:block;margin-top:8px;font-size:14px;font-weight:700;color:#141414;line-height:1.3}
  .vo-c small{display:block;font-size:12.5px;color:#a88a4c}
  @media (max-width:767px){
    .vo-a{top:auto;bottom:178px;left:14px;font-size:14px}.vo-a i{width:34px;height:34px}
    .vo-b-btn{font-size:15px;margin-top:14px}
    .vo-c{left:14px;bottom:auto;top:110px;width:96px}.vo-c .fr{width:96px;height:150px;border-radius:10px}.vo-c .pb{width:38px;height:38px}.vo-c .pb svg{width:15px;height:15px}
    .vo-c b{color:#fff;font-size:12.5px;text-shadow:0 1px 4px rgba(0,0,0,.7)}.vo-c small{color:#e7cd96;text-shadow:0 1px 4px rgba(0,0,0,.7)}}
  .vo-tag{display:block;text-align:center;font:700 15px/1 "Noto Local",sans-serif;color:#fff;background:#141414;padding:10px;letter-spacing:.5px}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const base = document.getElementById('dbl-about'); if (!base) return;
  const b = base.cloneNode(true); b.id = 'vo-b'; const c = base.cloneNode(true); c.id = 'vo-c';
  base.after(b); b.after(c);
  [base, b, c].forEach((s) => s.classList.add('vo'));
  // A
  base.querySelector('.phw .ph').insertAdjacentHTML('beforeend', `<span class="vo-a"><i>${play}</i>צפו בסרטון ההיכרות<small>· דקה</small></span>`);
  // B
  b.querySelector('.phw .ph .cap').insertAdjacentHTML('beforeend', `<span class="vo-b-btn"><i>${play}</i>צפו בסרטון ההיכרות<small>דקה אחת</small></span>`);
  // C
  const pc = innerWidth > 767 ? c.querySelector('.phw') : c.querySelector('.phw .ph');
  pc.insertAdjacentHTML('beforeend', `<div class="vo-c"><div class="fr"><img src="${POSTER}" alt=""><span class="pb">${play}</span></div><b>סרטון היכרות</b><small>דקה אחת</small></div>`);
  // labels between the options, only for the sketch
  base.insertAdjacentHTML('afterbegin', '<span class="vo-tag">אפשרות א</span>');
  b.insertAdjacentHTML('afterbegin', '<span class="vo-tag">אפשרות ב</span>');
  c.insertAdjacentHTML('afterbegin', '<span class="vo-tag">אפשרות ג</span>');
})();
