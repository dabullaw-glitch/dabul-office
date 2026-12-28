// Backgammon rules and play. Loaded by the page (rules) and as a Web Worker (choosing moves).
// Every player counts the points from his own side: 1..24, 25 = bar, 0 = borne off. Point p of one is point 25-p of the other.
(function (G) {
  'use strict';
  var START = [0, 0, 0, 0, 0, 0, 5, 0, 3, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0];
  function home(m) { for (var i = 7; i < 26; i++) if (m[i]) return false; return true; }
  // single steps with one die. m = mine, o = other. returns [from,to] pairs (to 0 = off)
  function steps(m, o, d) {
    var L = [], t; if (m[25]) { t = 25 - d; if (o[25 - t] < 2) L.push([25, t]); return L; }
    var h = home(m), top = 0; if (h) for (var i = 6; i; i--) if (m[i]) { top = i; break; }
    for (var f = 24; f; f--) { if (!m[f]) continue; t = f - d; if (t > 0) { if (o[25 - t] < 2) L.push([f, t]); } else if (h && (t === 0 || f === top)) L.push([f, 0]); }
    return L;
  }
  function apply(m, o, f, t) { m[f]--; m[t]++; if (t && o[25 - t] === 1) { o[25 - t] = 0; o[25]++; return true; } return false; }
  function uni(dice) { return dice.length > 1 && dice[0] === dice[1] ? [dice[0]] : dice.length > 1 && dice[0] < dice[1] ? [dice[1], dice[0]] : dice; }
  function without(dice, d) { var r = dice.slice(); r.splice(r.indexOf(d), 1); return r; }
  // how many of the dice can be played at most
  function most(m, o, dice) {
    if (!dice.length) return 0; var best = 0, U = uni(dice);
    for (var i = 0; i < U.length; i++) { var S = steps(m, o, U[i]), rest = without(dice, U[i]); for (var j = 0; j < S.length; j++) { var m2 = m.slice(), o2 = o.slice(); apply(m2, o2, S[j][0], S[j][1]); var n = 1 + most(m2, o2, rest); if (n > best) best = n; if (best === dice.length) return best; } }
    return best;
  }
  // legal steps now, given the dice that are left. [[from,to,die]...]. As many dice as possible must be used, and the larger one when only one can be
  function legal(m, o, dice) {
    var mx = most(m, o, dice), out = [], U = uni(dice); if (!mx) return out;
    for (var i = 0; i < U.length; i++) { var S = steps(m, o, U[i]), rest = without(dice, U[i]), any = false;
      for (var j = 0; j < S.length; j++) { var m2 = m.slice(), o2 = o.slice(); apply(m2, o2, S[j][0], S[j][1]); if (1 + most(m2, o2, rest) === mx) { out.push([S[j][0], S[j][1], U[i]]); any = true; } }
      if (mx === 1 && dice.length === 2 && U.length === 2 && any && i === 0) break; }
    return out;
  }
  // all different results of a whole turn: [{m,o,s:[steps]}]
  function turns(m, o, d1, d2) {
    var seen = {}, out = [], best = 0;
    function add(m, o, s) { if (s.length < best) return; if (s.length > best) { best = s.length; out = []; seen = {}; } var k = String.fromCharCode.apply(null, m) + String.fromCharCode.apply(null, o); if (seen[k]) return; seen[k] = 1; out.push({ m: m, o: o, s: s }); }
    function rec(m, o, dice, s, maxF) {
      if (!dice.length) return add(m, o, s); var S = steps(m, o, dice[0]), any = false;
      for (var j = 0; j < S.length; j++) { if (S[j][0] > maxF) continue; any = true; var m2 = m.slice(), o2 = o.slice(); apply(m2, o2, S[j][0], S[j][1]); rec(m2, o2, dice.slice(1), s.concat([[S[j][0], S[j][1], dice[0]]]), d1 === d2 ? S[j][0] : 99); }
      if (!any) add(m, o, s);
    }
    if (d1 === d2) rec(m, o, [d1, d1, d1, d1], [], 99); else { var a = Math.max(d1, d2), b = Math.min(d1, d2); rec(m, o, [a, b], [], 99); rec(m, o, [b, a], [], 99); if (best === 1) { var big = out.filter(function (x) { return x.s[0][2] === a; }); if (big.length) out = big; } }
    return out;
  }
  function pips(m) { var s = 0; for (var i = 1; i < 26; i++) s += i * m[i]; return s; }
  // 1 plain win, 2 gammon (mars), 3 backgammon (turkish mars). l = the arrays of the loser
  function worth(l) { if (l[0]) return 1; if (l[25]) return 3; for (var i = 19; i < 25; i++) if (l[i]) return 3; return 2; }

  // ---------- judgement: a small network that learned only from games against itself (tools outside the site) ----------
  var NI = 200, NH = 40, W1 = null, W2 = null, H = new Float32Array(NH + 1), O = new Float32Array(3), idx = new Int16Array(NI), val = new Float32Array(NI), nx = 0;
  function side(m, b) { for (var i = 1; i < 25; i++) { var n = m[i]; if (!n) continue; var k = b + (i - 1) * 4; if (n === 1) { idx[nx] = k; val[nx++] = 1; } else { idx[nx] = k + 1; val[nx++] = 1; if (n > 2) { idx[nx] = k + 2; val[nx++] = 1; if (n > 3) { idx[nx] = k + 3; val[nx++] = (n - 3) / 2; } } } } if (m[25]) { idx[nx] = b + 96; val[nx++] = m[25] / 2; } if (m[0]) { idx[nx] = b + 97; val[nx++] = m[0] / 15; } idx[nx] = b + 98; val[nx++] = pips(m) / 167; }
  function feed(m, o) { nx = 0; side(m, 0); side(o, 99); var a = 25, b = 25, i; for (i = 25; i; i--) if (m[i]) { a = i; break; } for (i = 25; i; i--) if (o[i]) { b = i; break; } if (a + b > 25) { idx[nx] = 198; val[nx++] = 1; } idx[nx] = 199; val[nx++] = 1; }
  function sig(x) { return 1 / (1 + Math.exp(-x)); }
  function run(m, o) { // the side of m is about to roll. O = [win, win gammon, lose gammon]
    feed(m, o); var h, i, k, s; for (h = 0; h < NH; h++) H[h] = 0; for (i = 0; i < nx; i++) { k = idx[i] * NH; s = val[i]; for (h = 0; h < NH; h++) H[h] += W1[k + h] * s; } for (h = 0; h < NH; h++) H[h] = sig(H[h]); H[NH] = 1;
    for (k = 0; k < 3; k++) { s = 0; for (h = 0; h <= NH; h++) s += W2[k * (NH + 1) + h] * H[h]; O[k] = sig(s); } return O;
  }
  function eq(m, o) { if (m[0] === 15) return o[0] ? 1 : 2; if (o[0] === 15) return m[0] ? -1 : -2; run(m, o); return 2 * O[0] - 1 + O[1] - O[2]; }
  function load(b64) { var s = atob(b64), n = s.length >> 1, q = new Int16Array(n), i; for (i = 0; i < n; i++) q[i] = s.charCodeAt(2 * i) | s.charCodeAt(2 * i + 1) << 8; W1 = new Float32Array(NI * NH); W2 = new Float32Array(3 * (NH + 1)); for (i = 0; i < W1.length; i++) W1[i] = q[i] / 1024; for (i = 0; i < W2.length; i++) W2[i] = q[W1.length + i] / 1024; }
  // value for the side that just moved, after the other side rolls and answers as well as it can. deep = look one more turn ahead
  function reply(m, o, deep) {
    if (m[0] === 15) return o[0] ? 1 : 2; var sum = 0;
    for (var a = 1; a < 7; a++) for (var b = a; b < 7; b++) { var T = turns(o, m, a, b), i; for (i = 0; i < T.length; i++) T[i].v = -eq(T[i].o, T[i].m); if (deep) { T.sort(function (x, y) { return y.v - x.v; }); T = T.slice(0, 2); for (i = 0; i < T.length; i++) T[i].v = reply(T[i].m, T[i].o, false); } var best = -9; for (i = 0; i < T.length; i++) if (T[i].v > best) best = T[i].v; sum += best * (a === b ? 1 : 2); }
    return -sum / 36;
  }
  /* level 1 easy: moves almost by feeling. 2 medium: sees the board, often imprecise. 3 hard: steady judgement. 4 very hard: also counts all answers of the other side */
  function choose(m, o, d1, d2, level, deep) {
    var T = turns(m, o, d1, d2), i, noise = [0, .75, .22, .03, 0][level]; if (T.length < 2) return T[0];
    for (i = 0; i < T.length; i++) T[i].v = -eq(T[i].o, T[i].m) + (noise ? (Math.random() + Math.random() - 1) * noise * 1.6 : 0);
    T.sort(function (a, b) { return b.v - a.v; });
    if (level === 4) { T = T.filter(function (t, i) { return i < 7 && t.v > T[0].v - .25; }); if (T.length > 1) { for (i = 0; i < T.length; i++) T[i].v = reply(T[i].m, T[i].o, false); T.sort(function (a, b) { return b.v - a.v; }); if (deep) { T = T.filter(function (t, i) { return i < 3 && t.v > T[0].v - .08; }); if (T.length > 1) { for (i = 0; i < T.length; i++) T[i].v = reply(T[i].m, T[i].o, true); T.sort(function (a, b) { return b.v - a.v; }); } } } }
    return T[0];
  }
  G.Gammon = { START: START, steps: steps, apply: apply, most: most, legal: legal, turns: turns, pips: pips, worth: worth, home: home, choose: choose, eq: eq, run: run, load: load, net: { NI: NI, NH: NH, H: H, O: O, idx: idx, val: val, n: function () { return nx; }, set: function (a, b) { W1 = a; W2 = b; } } };
  if (typeof document === 'undefined' && typeof importScripts === 'function') { importScripts('board-bg-net.js'); G.onmessage = function (e) { var d = e.data, r = choose(d.m, d.o, d.d1, d.d2, d.level, true); G.postMessage({ id: d.id, r: { s: r.s } }); }; }
})(typeof self !== 'undefined' ? self : globalThis);
