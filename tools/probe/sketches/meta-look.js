// meta-look.js (29.11.2026): shows a page's title, date and main image address in a box, and photographs it with the headline.
(function () {
  var g = function (s) { var e = document.querySelector(s); return e ? (e.getAttribute('content') || e.textContent || '') : ''; };
  var d = document.createElement('pre');
  d.id = 'dblmeta';
  d.style.cssText = 'position:relative;z-index:99999;background:#fff;color:#000;font:16px/1.5 monospace;white-space:pre-wrap;direction:ltr;padding:16px;border:3px solid red;margin:0';
  d.textContent = ['og:title: ' + g('meta[property="og:title"]'), 'title: ' + document.title, 'h1: ' + g('h1'), 'description: ' + g('meta[property="og:description"]'), 'published: ' + g('meta[property="article:published_time"]') + ' ' + g('time'), 'author: ' + g('meta[name="author"]'), 'image: ' + g('meta[property="og:image"]')].join('\n');
  document.body.insertBefore(d, document.body.firstChild);
  window.__shots = [{ sel: '#dblmeta', name: 'meta' }, { sel: 'h1', name: 'h1', pad: 400 }];
})();
