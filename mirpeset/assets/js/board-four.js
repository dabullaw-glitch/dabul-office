// four in a row: wooden stand, glass discs
(function () {
  'use strict';
  var F = Four, brain = BD.brain('board-four-engine.js', function (m) { return F.think(m.moves, Math.min(m.level, 3), 600); });
  var S = new F.State(), cfg = { mode: 'pc', level: 2, me: 0 }, over = false, busy = false, run = 0, hov = -1, dragX = null, drop = null, win = null, glow = 0, hintC = -1, wins = [0, 0];
  var cv = $('#bdCv'), x = cv.getContext('2d'), hit = $('#bdHit'), W = 0, H = 0, D = 1, q = 60, ox = 0, oy = 0, back = null, front = null, disc = [], woods = null;
  var NAME = ['אדום', 'צהוב'];
  function layout() { q = Math.floor(Math.min(W / 7.75, H / 7.75)); ox = Math.round((W - q * 7) / 2); oy = Math.round((H - q * 7.75) / 2 + q * 1.08); }
  function cx(c) { return ox + (c + .5) * q; } function cy(r) { return oy + (5 - r + .5) * q; }
  // one glass disc with an inner ring and light passing through it
  function glass(col) {
    var R = q * .43, s = BD.cv(q * D, q * D), g = s.getContext('2d'); g.scale(D, D); g.translate(q / 2, q / 2); var C = col ? ['#ffe58a', '#f3b21c', '#a86404', '#fff6cf', '#7a4300'] : ['#ff7a62', '#c81f1b', '#5e0709', '#ffd0c0', '#3c0305'], l;
    l = g.createRadialGradient(-R * .1, -R * .1, R * .1, 0, 0, R); l.addColorStop(0, C[1]); l.addColorStop(.62, C[1]); l.addColorStop(1, C[2]); g.fillStyle = l; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
    l = g.createRadialGradient(R * .3, R * .42, 0, R * .3, R * .42, R * .95); l.addColorStop(0, C[0]); l.addColorStop(1, 'rgba(255,120,60,0)'); g.globalAlpha = .75; g.fillStyle = l; g.beginPath(); g.arc(0, 0, R * .96, 0, 7); g.fill(); g.globalAlpha = 1;
    g.strokeStyle = C[4]; g.globalAlpha = .55; g.lineWidth = R * .07; g.beginPath(); g.arc(0, 0, R * .66, 0, 7); g.stroke(); g.globalAlpha = .7; g.strokeStyle = C[3]; g.lineWidth = R * .045; g.beginPath(); g.arc(0, R * .035, R * .68, .5, 2.7); g.stroke(); g.beginPath(); g.arc(0, 0, R * .93, 3.5, 5.3); g.stroke(); g.globalAlpha = 1;
    l = g.createLinearGradient(0, -R, 0, 0); l.addColorStop(0, 'rgba(255,255,255,.85)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.beginPath(); g.ellipse(-R * .18, -R * .5, R * .5, R * .27, -.35, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(-R * .44, -R * .56, R * .07, 0, 7); g.fill(); return s; }
  function holes(p) { for (var c = 0; c < 7; c++) for (var r = 0; r < 6; r++) { p.moveTo(cx(c) + q * .4, cy(r)); p.arc(cx(c), cy(r), q * .4, 0, 7); } return p; }
  function paint() {
    if (!woods || !W) return; layout(); var pad = q * .3, X = ox - pad, Y = oy - pad * .5, w = q * 7 + pad * 2, h = q * 6 + pad * 1.3, g, l, i, c, r;
    // dark hollow behind the discs
    back = BD.cv(W * D, H * D); g = back.getContext('2d'); g.scale(D, D); g.save(); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = q * .7; g.shadowOffsetY = q * .25; g.fillStyle = '#120a06'; g.fill(BD.rect(X, Y, w, h, q * .14)); g.restore(); l = g.createLinearGradient(0, Y, 0, Y + h); l.addColorStop(0, '#0d0705'); l.addColorStop(1, '#2a170d'); g.fillStyle = l; g.fill(BD.rect(X, Y, w, h, q * .14));
    // feet
    [X - q * .16, X + w - q * .34].forEach(function (fx) { var p = BD.rect(fx, Y - q * .1, q * .5, h + q * .42, q * .1); BD.wood(g, woods.walnut, p, .6, fx, 0); l = g.createLinearGradient(fx, 0, fx + q * .5, 0); l.addColorStop(0, 'rgba(255,220,170,.28)'); l.addColorStop(.35, 'rgba(0,0,0,0)'); l.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = l; g.fill(p); });
    // front plate with holes
    front = BD.cv(W * D, H * D); g = front.getContext('2d'); g.scale(D, D); var pl = BD.rect(X, Y, w, h, q * .14); BD.wood(g, woods.mahogany, pl, .8, X, Y); l = g.createLinearGradient(X, Y, X + w * .7, Y + h); l.addColorStop(0, 'rgba(255,196,140,.3)'); l.addColorStop(.45, 'rgba(60,10,0,.05)'); l.addColorStop(1, 'rgba(10,0,0,.5)'); g.fillStyle = l; g.fill(pl);
    g.lineWidth = Math.max(1, q * .03); g.strokeStyle = '#c9994a'; g.stroke(BD.rect(X + q * .12, Y + q * .12, w - q * .24, h - q * .24, q * .08)); g.strokeStyle = 'rgba(255,220,170,.35)'; g.lineWidth = 1; g.stroke(BD.rect(X + .5, Y + .5, w - 1, h - 1, q * .14));
    for (c = 0; c < 7; c++) for (r = 0; r < 6; r++) { var a = cx(c), b = cy(r), R = q * .4; l = g.createLinearGradient(a - R, b - R, a + R, b + R); l.addColorStop(0, 'rgba(20,4,0,.95)'); l.addColorStop(.5, 'rgba(90,30,12,.5)'); l.addColorStop(1, 'rgba(255,205,150,.75)'); g.strokeStyle = l; g.lineWidth = q * .085; g.beginPath(); g.arc(a, b, R + q * .03, 0, 7); g.stroke(); }
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fill(holes(new Path2D())); g.globalCompositeOperation = 'source-over';
    // shadow of the plate on the discs
    for (c = 0; c < 7; c++) for (r = 0; r < 6; r++) { a = cx(c); b = cy(r); g.save(); var cl = new Path2D(); cl.arc(a, b, q * .402, 0, 7); g.clip(cl); g.strokeStyle = 'rgba(0,0,0,.62)'; g.lineWidth = q * .11; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = q * .09 * D; g.beginPath(); g.arc(a + q * .045, b + q * .06, q * .46, 0, 7); g.stroke(); g.restore(); }
    disc = [glass(0), glass(1)]; labels();
  }
  function put(p, px, py, k) { if (disc[p]) x.drawImage(disc[p], px - q / 2, py - q / 2, q, q); }
  function draw() {
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); if (!back) return; x.drawImage(back, 0, 0); x.setTransform(D, 0, 0, D, 0, 0); var c, r;
    var show = BD.playing && !over && !busy && human(); if (show && (hov >= 0 || dragX !== null)) { var tx = dragX !== null ? Math.max(cx(0), Math.min(cx(6), dragX)) : cx(hov); put(S.t, tx, oy - q * .62); }
    if (show && hov >= 0 && S.h[hov] < 6) { x.globalAlpha = .3; put(S.t, cx(hov), cy(S.h[hov])); x.globalAlpha = 1; }
    for (c = 0; c < 7; c++) for (r = 0; r < 6; r++) { var v = S.b[c * 6 + r]; if (v >= 0) put(v, cx(c), cy(r)); } if (drop) put(drop.p, cx(drop.c), drop.y);
    x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(front, 0, 0); x.setTransform(D, 0, 0, D, 0, 0);
    if (S.mv.length && !win && !drop) { c = S.mv[S.mv.length - 1]; x.strokeStyle = 'rgba(255,236,190,.8)'; x.lineWidth = Math.max(1.5, q * .03); x.beginPath(); x.arc(cx(c), cy(S.h[c] - 1), q * .41, 0, 7); x.stroke(); }
    if (hintC >= 0) { x.fillStyle = '#ffd986'; x.strokeStyle = 'rgba(50,20,0,.8)'; var ax = cx(hintC), ay = oy - q * .3; x.beginPath(); x.moveTo(ax - q * .24, ay - q * .36); x.lineTo(ax + q * .24, ay - q * .36); x.lineTo(ax, ay); x.closePath(); x.fill(); x.stroke(); }
    if (win) win.forEach(function (L) { L.forEach(function (z) { x.strokeStyle = 'rgba(255,240,190,' + (.55 + .45 * Math.sin(glow * 5)) + ')'; x.lineWidth = q * .07; x.shadowColor = '#ffd56a'; x.shadowBlur = q * .35 * D; x.beginPath(); x.arc(cx(z / 6 | 0), cy(z % 6), q * .4, 0, 7); x.stroke(); }); var a = L[0], b = L[3], k = Math.min(1, glow * 1.8); x.strokeStyle = 'rgba(255,244,205,.95)'; x.lineWidth = q * .085; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx(a / 6 | 0), cy(a % 6)); x.lineTo(cx(a / 6 | 0) + (cx(b / 6 | 0) - cx(a / 6 | 0)) * k, cy(a % 6) + (cy(b % 6) - cy(a % 6)) * k); x.stroke(); x.shadowBlur = 0; });
  }
  BD.draw = draw; BD.live = function (dt) { if (!win || !BD.playing) return false; glow += dt / 1000; return glow < 6 && !BD.reduced; };
  BD.fit(cv, function (w, h, d) { W = w; H = h; D = d; layout(); paint(); labels(); }); BD.woods().then(function (w) { woods = w; paint(); BD.dirty(); });
  var keys = BD.keys(hit, 7, function (c) { if (human() && !busy && !over) play(c); });
  hit.addEventListener('keydown', function (e) { var i = keys.indexOf(document.activeElement), d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (i < 0 || !d) return; e.preventDefault(); if (keys[i + d]) { keys[i + d].focus(); hov = i + d; BD.dirty(); } });
  function labels() { if (!keys) return; keys.forEach(function (b, c) { var L = []; for (var r = 0; r < S.h[c]; r++) L.push(NAME[S.b[c * 6 + r]]); b.setAttribute('aria-label', 'טור ' + (c + 1) + ' משמאל, ' + (L.length ? 'מלמטה: ' + L.join(', ') : 'ריק') + (L.length > 5 ? ', מלא' : '')); b.style.cssText = 'left:' + (ox + c * q) + 'px;top:' + (oy - q) + 'px;width:' + q + 'px;height:' + q * 7.1 + 'px'; }); }
  function human() { return BD.playing && (cfg.mode === 'two' || S.t === cfg.me); }
  function save() { BD.set('save', over || !S.mv.length ? null : { mv: S.mv, cfg: cfg, wins: wins }); }
  function ui() {
    var top = cfg.mode === 'pc' ? cfg.me ^ 1 : 1; [top, top ^ 1].forEach(function (p, i) { BD.plate(i, { name: cfg.mode === 'pc' ? (i ? 'אני' : 'המחשב, ' + BD.lvName(cfg.level)) : 'שחקן ' + (p + 1), sub: 'דסקיות ב' + (p ? 'צהוב' : 'אדום'), num: String(wins[p]), on: !over && S.t === p, think: false }); });
    if (!over) BD.say(cfg.mode === 'pc' ? (S.t === cfg.me ? 'התור שלך, בוחרים טור' : 'המחשב חושב') : 'התור של ה' + NAME[S.t]); $('#undo').disabled = !S.mv.length || (cfg.mode === 'pc' && S.mv.length < 2 && cfg.me === 1); $('#hint').disabled = over; }
  function play(c) {
    if (S.h[c] > 5) { BD.say('הטור הזה מלא'); BD.play('bad'); return; } var me = run, row = S.h[c], p = S.t, y0 = oy - q * .62, y1 = cy(row), d = y1 - y0; busy = true; hintC = -1; hov = -1; drop = { p: p, c: c, y: y0 };
    var T = Math.sqrt(2 * d / (q * 62)) * 1000, bn = [.3, .13, .05], ph = [[0, T, d]], t = T; bn.forEach(function (b) { var h = d * b * .55, tt = 2 * Math.sqrt(2 * h / (q * 62)) * 1000; ph.push([t, tt, h]); t += tt; }); var hitN = 0; BD.play('soft');
    return BD.tween(t, function (k) { var z = k * t, i = 0; while (i < 3 && z > ph[i][0] + ph[i][1]) i++; var u = Math.min(1, (z - ph[i][0]) / ph[i][1]); drop.y = i ? y1 - ph[i][2] * 4 * u * (1 - u) : y0 + d * u * u; if (i > hitN) { hitN = i; BD.play('glass', [0, 1, .5, .25][i]); if (navigator.vibrate && i === 1 && matchMedia('(pointer:coarse)').matches) try { navigator.vibrate(12); } catch (e) {} } }, BD.ease.lin).then(function () {
      if (me !== run) return; drop = null; var w = S.play(c); labels(); busy = false; if (w) { win = S.lines(); glow = 0; over = true; } else if (S.full()) over = true; save(); ui(); BD.dirty(); if (over) return finish(w ? p : -1); think(); }); }
  function think() { if (cfg.mode !== 'pc' || S.t === cfg.me || over) return; var me = run, t0 = Date.now(); busy = true; BD.plate(0, { think: true }); brain.ask({ moves: S.mv.slice(), level: cfg.level, ms: 1300 }).then(function (r) { return BD.sleep(Math.max(0, 520 - (Date.now() - t0))).then(function () { return r; }); }).then(function (r) { if (me === run) play(r.c); }); }
  function finish(p) {
    var t, s, pc = cfg.mode === 'pc'; if (p >= 0) wins[p]++; ui(); if (p < 0) { t = 'תיקו'; s = 'הלוח התמלא ואין ארבע ברצף.'; if (pc) BD.tally(cfg.level, 2); BD.play('check'); } else if (pc) { var me = p === cfg.me; t = me ? 'ארבע בשורה' : 'המחשב ניצח'; s = me ? 'ניצחת את המחשב ברמה ' + BD.lvName(cfg.level) + '.' : 'אפשר לבטל מהלך ולנסות אחרת, או להתחיל מחדש.'; BD.tally(cfg.level, me ? 0 : 1); BD.play(me ? 'win' : 'lose', 1, .15); if (me) BD.rain(); } else { t = 'ה' + NAME[p] + ' ניצח'; s = 'ארבע ברצף אחרי ' + S.mv.length + ' דסקיות.'; BD.play('win', 1, .15); BD.rain(); }
    BD.say(t); var me2 = run; BD.sleep(1700).then(function () { if (me2 === run) BD.end(t, s, function () { cfg.me ^= 1; start(cfg, true); }); }); }
  function reset() { run++; brain.drop(); busy = false; over = false; win = null; drop = null; hov = -1; hintC = -1; dragX = null; }
  function start(o, again) { reset(); if (!again) wins = [0, 0]; else if (cfg.mode === 'pc') wins.reverse(); cfg = { mode: o.mode, level: o.level, me: again ? o.me : o.side === '1' ? 1 : 0 }; if (cfg.mode === 'two') cfg.me = 0; S = new F.State(); labels(); ui(); BD.dirty(); think(); }
  function resume() { reset(); var s = BD.get('save', null); if (!s) return start(BD.st); cfg = s.cfg; wins = s.wins || [0, 0]; S = new F.State(s.mv); labels(); ui(); BD.dirty(); think(); }
  function col(px) { var c = Math.floor((px - ox) / q); return c < -.3 || c > 6 ? -1 : Math.max(0, Math.min(6, c)); }
  BD.pointer(hit, { down: function (px) { if (!human() || busy || over) return; hov = col(px); dragX = null; BD.dirty(); }, move: function (px) { if (!human() || busy || over) return; dragX = px; hov = Math.max(0, Math.min(6, Math.floor((px - ox) / q))); BD.dirty(); }, up: function (px, py) { dragX = null; if (px < -900 || !human() || busy || over) { hov = -1; BD.dirty(); return; } var c = Math.max(-1, Math.min(7, Math.floor((px - ox) / q))); if (c < 0 || c > 6) { if (Math.abs(px - W / 2) > q * 4.2) { hov = -1; BD.dirty(); return; } c = Math.max(0, Math.min(6, c)); } hov = c; play(c); }, hover: function (px, py) { var c = px < -900 ? -1 : col(px); if (c !== hov) { hov = c; BD.dirty(); } } });
  $('#undo').onclick = function () { if (!S.mv.length) return; $('#bdEnd').hidden = true; if (win) wins[S.t ^ 1] = Math.max(0, wins[S.t ^ 1] - 1); reset(); S.undo(); if (cfg.mode === 'pc' && S.t !== cfg.me && S.mv.length) S.undo(); BD.play('soft'); labels(); save(); ui(); BD.dirty(); think(); };
  $('#hint').onclick = function () { if (!human() || busy || over) return; var me = run; busy = true; BD.say('בודק מה כדאי'); brain.ask({ moves: S.mv.slice(), level: 4, ms: 800 }).then(function (r) { if (me !== run) return; busy = false; hintC = r.c; BD.say('רמז: טור ' + (r.c + 1) + ' משמאל'); BD.dirty(); }); };
  BD.onleave = function () { save(); reset(); }; BD.record = BD.tallyText;
  BD.onmenu = function () { if (!S.mv.length) { S = new F.State([3, 3, 2, 4, 4, 2, 5, 3, 3, 1, 2]); } }; 
  BD.setup([{ k: 'mode', t: 'מי משחק', d: 'pc', v: [['pc', 'נגד המחשב'], ['two', 'שניים כאן']] }, { k: 'level', t: 'רמה', d: 2, v: BD.LV, when: function (s) { return s.mode === 'pc'; }, note: function (s) { return s.mode === 'pc' ? ['', 'מתאים להתחלה, המחשב מפספס הרבה.', 'חוסם איומים פשוטים ורואה שלושה מהלכים.', 'רואה שבעה מהלכים קדימה ובונה מלכודות.', 'בודק עמוק ככל שהזמן מאפשר.'][s.level] : ''; } }, { k: 'side', t: 'מי מתחיל', d: '0', v: [['0', 'אני'], ['1', 'המחשב']], when: function (s) { return s.mode === 'pc'; } }], start, resume, function () { return !!BD.get('save', null); });
  window.__g = { state: function () { return { mv: S.mv.slice(), over: over, busy: busy, turn: S.t, me: cfg.me, win: !!win, wins: wins }; }, xy: function (c) { return [cx(c), cy(2)]; } };
})();
