// hfq-look.js (29.11.2026): the new home page questions section; after mode opens the first question.
window.__shots = [{ sel: '#hfq', name: 'faq' }];
if (window.__mode === 'after') { var d = document.querySelector('#hfq details'); if (d) d.open = true; }
