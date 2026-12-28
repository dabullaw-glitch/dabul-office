// Four in a row: rules and search. Loaded by the page and as a Web Worker. Cell = column*6 + row, row 0 at the bottom.
(function (G) {
  'use strict';
  var LINES = [], AT = [], c, r, i; for (i = 0; i < 42; i++) AT.push([]);
  for (c = 0; c < 7; c++) for (r = 0; r < 6; r++) [[1, 0], [0, 1], [1, 1], [1, -1]].forEach(function (d) { var L = []; for (var k = 0; k < 4; k++) { var x = c + d[0] * k, y = r + d[1] * k; if (x > 6 || y > 5 || y < 0) return; L.push(x * 6 + y); } L.forEach(function (q) { AT[q].push(LINES.length); }); LINES.push(L); });
  var seed = 77, Z = [[], []]; function rn() { seed = Math.imul(seed ^ seed >>> 15, 2246822519) + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 13, 3266489917); return (t ^ t >>> 16) >>> 0; } for (i = 0; i < 84; i++) { Z[0].push(rn()); Z[1].push(rn()); }
  var V = [0, 1, 5, 18, 0];
  function State(moves) { this.h = [0, 0, 0, 0, 0, 0, 0]; this.b = new Int8Array(42).fill(-1); this.n = [new Uint8Array(69), new Uint8Array(69)]; this.t = 0; this.s = 0; this.kl = 0; this.kh = 0; this.mv = []; (moves || []).forEach(function (m) { this.play(m); }, this); }
  // drops a disc, returns true when it makes four
  State.prototype.play = function (c) { var q = c * 6 + this.h[c]++, p = this.t, a = this.n[p], o = this.n[p ^ 1], L = AT[q], w = false, d = 0; this.b[q] = p; for (var i = 0; i < L.length; i++) { var l = L[i], x = a[l]++; if (x === 3) w = true; if (!o[l]) d += V[x + 1] - V[x]; else if (!x) d += V[o[l]]; } this.s += p ? -d : d; this.mv.push(c); this.kl ^= Z[0][q + p * 42]; this.kh ^= Z[1][q + p * 42]; this.t ^= 1; return w; };
  State.prototype.undo = function () { var c = this.mv.pop(), q = c * 6 + --this.h[c]; this.t ^= 1; var p = this.t, a = this.n[p], o = this.n[p ^ 1], L = AT[q], d = 0; this.b[q] = -1; for (var i = 0; i < L.length; i++) { var l = L[i], x = --a[l]; if (!o[l]) d += V[x + 1] - V[x]; else if (!x) d += V[o[l]]; } this.s -= p ? -d : d; this.kl ^= Z[0][q + p * 42]; this.kh ^= Z[1][q + p * 42]; };
  State.prototype.line = function () { for (var i = 0; i < 69; i++) if (this.n[0][i] === 4 || this.n[1][i] === 4) return LINES[i]; return null; };
  State.prototype.lines = function () { var o = []; for (var i = 0; i < 69; i++) if (this.n[0][i] === 4 || this.n[1][i] === 4) o.push(LINES[i]); return o; };
  State.prototype.full = function () { return this.mv.length === 42; };
  var ORD = [3, 2, 4, 1, 5, 0, 6], TS = 1 << 19, kl, kh, tv, td, tm, stop, t0, tl, nodes, deep;
  // open threes that will matter later: the side to start wants them on odd rows, the other on even rows
  function parity(S) { var v = 0, i, k, L; for (i = 0; i < 69; i++) { var a = S.n[0][i], b = S.n[1][i]; if ((a === 3 && !b) || (b === 3 && !a)) { L = LINES[i]; for (k = 0; k < 4; k++) if (S.b[L[k]] < 0) { var row = L[k] % 6 + 1, col = L[k] / 6 | 0; if (S.h[col] === row - 1) continue; if (a) v += row & 1 ? 40 : 10; else v -= row & 1 ? 12 : 26; } } } return v; }
  function ab(S, d, a, b, ply) {
    if (S.mv.length === 42) return 0; if (d <= 0) { var e = S.s + (deep ? parity(S) : 0); return S.t ? -e : e; }
    if ((++nodes & 2047) === 0 && Date.now() - t0 > tl) stop = true; if (stop) return 0;
    var i0 = (S.kl ^ S.t) & TS - 1, hm = -1, i, c, v; if (kl[i0] === S.kl && kh[i0] === S.kh) { hm = tm[i0]; if (td[i0] >> 2 >= d || Math.abs(tv[i0]) > 9000) { v = tv[i0]; var f = td[i0] & 3; if (v > 9000) v -= ply; else if (v < -9000) v += ply; if (f === 0 || (f === 1 && v >= b) || (f === 2 && v <= a)) return v; } }
    var best = -1e5, bm = -1, a0 = a; for (i = -1; i < 7; i++) { c = i < 0 ? hm : ORD[i]; if (c < 0 || (i >= 0 && c === hm) || S.h[c] > 5) continue; if (S.play(c)) { S.undo(); return 10000 - ply; } v = -ab(S, d - 1, -b, -a, ply + 1); S.undo(); if (stop) return 0; if (v > best) { best = v; bm = c; if (v > a) a = v; if (a >= b) break; } }
    kl[i0] = S.kl; kh[i0] = S.kh; tm[i0] = bm; tv[i0] = best > 9000 ? best + ply : best < -9000 ? best - ply : best; td[i0] = Math.min(d, 42) << 2 | (best >= b ? 1 : best <= a0 ? 2 : 0); return best;
  }
  function all(S, d) { var o = []; for (var i = 0; i < 7; i++) { var c = ORD[i], v; if (S.h[c] > 5) continue; if (S.play(c)) v = 10000; else v = -ab(S, d - 1, -1e5, 1e5, 1); S.undo(); if (stop) return null; o.push({ c: c, v: v }); } return o.sort(function (a, b) { return b.v - a.v; }); }
  function jit(L, n) { return L.map(function (x) { return { c: x.c, v: x.v + (Math.random() - .5) * n }; }).sort(function (a, b) { return b.v - a.v; }); }
  /* 1 easy: takes a win, overlooks a lot. 2 medium: sees three discs ahead. 3 hard: seven ahead. 4 very hard: as deep as time allows, to the end when it can */
  function think(moves, level, ms) {
    var S = new State(moves), L, i; if (!kl) { kl = new Int32Array(TS); kh = new Int32Array(TS); tv = new Int16Array(TS); td = new Uint8Array(TS); tm = new Int8Array(TS); } td.fill(0); kl.fill(0); kh.fill(0); stop = false; nodes = 0; t0 = Date.now(); tl = 4000; deep = level > 2;
    if (level === 1) { L = all(S, 1); if (L[0].v < 9000 || Math.random() < .25) { L = all(S, Math.random() < .45 ? 2 : 1); L = jit(L, 34); } return { c: L[0].c, v: L[0].v, d: 1 }; }
    if (level === 2) { L = all(S, 3); L = jit(L, 16); if (Math.random() < .08 && L.length > 1 && L[1].v > -9000) return { c: L[1].c, v: L[1].v, d: 3 }; return { c: L[0].c, v: L[0].v, d: 3 }; }
    if (level === 3) { L = all(S, 7); L = jit(L, 6); return { c: L[0].c, v: L[0].v, d: 7 }; }
    if (moves.length < 2) return { c: moves.length && moves[0] === 3 ? 3 : 3, v: 0, d: 0 };
    tl = ms || 1400; var best = null, d; for (d = 6; d <= 42 - moves.length; d++) { L = all(S, d); if (!L) break; best = { c: L[0].c, v: L[0].v, d: d, L: L }; if (Math.abs(L[0].v) > 9000 || L.length === 1) break; if (Date.now() - t0 > tl * .5) break; }
    if (!best) { stop = false; tl = 5000; L = all(S, 5); best = { c: L[0].c, v: L[0].v, d: 5 }; } return best;
  }
  G.Four = { State: State, think: think, LINES: LINES, nodes: function () { return nodes; } };
  if (typeof document === 'undefined' && typeof importScripts === 'function') G.onmessage = function (e) { var d = e.data, r = think(d.moves, d.level, d.ms); G.postMessage({ id: d.id, r: { c: r.c, v: r.v, d: r.d } }); };
})(typeof self !== 'undefined' ? self : globalThis);
