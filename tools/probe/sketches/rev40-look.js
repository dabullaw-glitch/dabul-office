// rev40-look.js: pictures of the testimonials wall (before = as loaded, after = after pressing "עוד ביקורות" once).
window.__shots = [{ sel: '.dbw', name: 'wall' }];
if (window.__mode === 'after') { var b = document.querySelector('.dbw-more40'); if (b) b.click(); }
