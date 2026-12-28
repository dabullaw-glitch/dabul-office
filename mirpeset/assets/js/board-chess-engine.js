// Chess rules and search. The same file is loaded by the page (rules) and as a Web Worker (search).
// Board: 0x88. White pieces 1..6 (pawn knight bishop rook queen king), black pieces 9..14.
(function (G) {
  'use strict';
  var P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, BL = 8;
  var KN = [-33, -31, -18, -14, 14, 18, 31, 33], KI = [-17, -16, -15, -1, 1, 15, 16, 17], BI = [-17, -15, 15, 17], RO = [-16, -1, 1, 16];
  // squares: 0 = a8, 7 = h8, 112 = a1, 119 = h1
  function sqName(s) { return 'abcdefgh'[s & 7] + (8 - (s >> 4)); }
  function nameSq(n) { return 'abcdefgh'.indexOf(n[0]) + (8 - n[1]) * 16; }

  // random numbers for position keys (fixed seed)
  var seed = 20261228;
  function rnd32() { seed = Math.imul(seed ^ seed >>> 15, 2246822519) + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 13, 3266489917); return (t ^ t >>> 16) >>> 0; }
  var ZL = [], ZH = [], i, j;
  for (i = 0; i < 16; i++) { ZL.push(new Uint32Array(128)); ZH.push(new Uint32Array(128)); for (j = 0; j < 128; j++) { ZL[i][j] = rnd32(); ZH[i][j] = rnd32(); } }
  var ZC = new Uint32Array(32), ZE = new Uint32Array(256), ZT = [rnd32(), rnd32()];
  for (i = 0; i < 32; i++) ZC[i] = rnd32(); for (i = 0; i < 256; i++) ZE[i] = rnd32();

  // castling rights lost when a square is touched
  var CR = new Uint8Array(128).fill(15); CR[112] = 13; CR[119] = 14; CR[116] = 12; CR[0] = 7; CR[7] = 11; CR[4] = 3;
  // move: from | to<<7 | promo<<14 | flag<<18 | captured<<22   flag: 1 double, 2 en passant, 3 castle
  var MF = function (m) { return m & 127; }, MT = function (m) { return m >> 7 & 127; }, MP = function (m) { return m >> 14 & 7; }, MFL = function (m) { return m >> 18 & 3; }, MC = function (m) { return m >> 22 & 15; };

  function Pos(fen) {
    this.b = new Uint8Array(128); this.turn = 0; this.cr = 0; this.ep = 0; this.half = 0; this.full = 1; this.k = [0, 0]; this.kl = 0; this.kh = 0; this.hist = []; this.mg = 0; this.eg = 0; this.ph = 0;
    this.load(fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  }
  Pos.prototype.load = function (fen) {
    var f = fen.split(' '), s = 0, i; this.b.fill(0); this.hist = [];
    for (i = 0; i < f[0].length; i++) { var c = f[0][i]; if (c === '/') s += 8; else if (c >= '1' && c <= '8') s += +c; else { var t = 'pnbrqk'.indexOf(c.toLowerCase()) + 1, p = c === c.toLowerCase() ? t + BL : t; this.b[s] = p; if (t === K) this.k[p >> 3] = s; s++; } }
    this.turn = f[1] === 'b' ? 1 : 0; this.cr = 0; for (i = 0; i < f[2].length; i++) { var x = 'KQkq'.indexOf(f[2][i]); if (x >= 0) this.cr |= 1 << x; }
    this.ep = f[3] && f[3] !== '-' ? nameSq(f[3]) : 0; this.half = +(f[4] || 0); this.full = +(f[5] || 1); this.rekey(); return this;
  };
  Pos.prototype.rekey = function () {
    this.kl = this.kh = 0; this.mg = this.eg = this.ph = 0;
    for (var s = 0; s < 128; s++) if (!(s & 0x88) && this.b[s]) { var p = this.b[s]; this.kl ^= ZL[p][s]; this.kh ^= ZH[p][s]; this.mg += MG[p][s]; this.eg += EG[p][s]; this.ph += PH[p]; }
    this.kl ^= ZC[this.cr] ^ ZE[this.ep]; this.kh ^= ZC[this.cr + 16] ^ ZE[this.ep + 128]; if (this.turn) { this.kl ^= ZT[0]; this.kh ^= ZT[1]; } this.kl >>>= 0; this.kh >>>= 0;
  };
  Pos.prototype.fen = function () {
    var s = '', r, c; for (r = 0; r < 8; r++) { var e = 0; for (c = 0; c < 8; c++) { var p = this.b[r * 16 + c]; if (!p) e++; else { if (e) s += e; e = 0; var t = 'pnbrqk'[(p & 7) - 1]; s += p & 8 ? t : t.toUpperCase(); } } if (e) s += e; if (r < 7) s += '/'; }
    var cr = ''; for (r = 0; r < 4; r++) if (this.cr >> r & 1) cr += 'KQkq'[r];
    return s + ' ' + (this.turn ? 'b' : 'w') + ' ' + (cr || '-') + ' ' + (this.ep ? sqName(this.ep) : '-') + ' ' + this.half + ' ' + this.full;
  };
  Pos.prototype.attacked = function (s, by) { // is square s attacked by colour by
    var b = this.b, o = by << 3, i, t, d;
    if (by) { t = s - 17; if (!(t & 0x88) && b[t] === P + BL) return true; t = s - 15; if (!(t & 0x88) && b[t] === P + BL) return true; }
    else { t = s + 17; if (!(t & 0x88) && b[t] === P) return true; t = s + 15; if (!(t & 0x88) && b[t] === P) return true; }
    for (i = 0; i < 8; i++) { t = s + KN[i]; if (!(t & 0x88) && b[t] === N + o) return true; t = s + KI[i]; if (!(t & 0x88) && b[t] === K + o) return true; }
    for (i = 0; i < 4; i++) { d = BI[i]; t = s + d; while (!(t & 0x88)) { if (b[t]) { if (b[t] === B + o || b[t] === Q + o) return true; break; } t += d; } d = RO[i]; t = s + d; while (!(t & 0x88)) { if (b[t]) { if (b[t] === R + o || b[t] === Q + o) return true; break; } t += d; } }
    return false;
  };
  Pos.prototype.inCheck = function () { return this.attacked(this.k[this.turn], this.turn ^ 1); };
  Pos.prototype.gen = function (caps) { // pseudo legal moves
    var b = this.b, me = this.turn, o = me << 3, L = [], s, i, t, d, c, p;
    for (s = 0; s < 120; s++) {
      if (s & 0x88) { s += 7; continue; } p = b[s]; if (!p || (p >> 3) !== me) continue; p &= 7;
      if (p === P) {
        d = me ? 16 : -16; var last = me ? 7 : 0; t = s + d;
        if (!b[t]) { if (t >> 4 === last) { L.push(s | t << 7 | Q << 14); if (!caps) L.push(s | t << 7 | N << 14, s | t << 7 | R << 14, s | t << 7 | B << 14); } else if (!caps) { L.push(s | t << 7); if (s >> 4 === (me ? 1 : 6) && !b[t + d]) L.push(s | t + d << 7 | 1 << 18); } }
        for (i = -1; i < 2; i += 2) { t = s + d + i; if (t & 0x88) continue; c = b[t]; if (c && (c >> 3) !== me) { if (t >> 4 === last) { L.push(s | t << 7 | Q << 14 | c << 22, s | t << 7 | N << 14 | c << 22); if (!caps) L.push(s | t << 7 | R << 14 | c << 22, s | t << 7 | B << 14 | c << 22); } else L.push(s | t << 7 | c << 22); } else if (this.ep && t === this.ep) L.push(s | t << 7 | 2 << 18 | (P + (o ^ 8)) << 22); }
      } else if (p === N || p === K) {
        var D = p === N ? KN : KI; for (i = 0; i < 8; i++) { t = s + D[i]; if (t & 0x88) continue; c = b[t]; if (c) { if ((c >> 3) !== me) L.push(s | t << 7 | c << 22); } else if (!caps) L.push(s | t << 7); }
        if (p === K && !caps) { var e = this.cr >> (me * 2);
          if (e & 1 && !b[s + 1] && !b[s + 2] && b[s + 3] === R + o && !this.attacked(s, me ^ 1) && !this.attacked(s + 1, me ^ 1)) L.push(s | s + 2 << 7 | 3 << 18);
          if (e & 2 && !b[s - 1] && !b[s - 2] && !b[s - 3] && b[s - 4] === R + o && !this.attacked(s, me ^ 1) && !this.attacked(s - 1, me ^ 1)) L.push(s | s - 2 << 7 | 3 << 18); }
      } else for (var k = 0; k < 2; k++) { if (k ? p === B : p === R) continue; var S = k ? RO : BI; for (i = 0; i < 4; i++) { d = S[i]; t = s + d; while (!(t & 0x88)) { c = b[t]; if (c) { if ((c >> 3) !== me) L.push(s | t << 7 | c << 22); break; } if (!caps) L.push(s | t << 7); t += d; } } }
    }
    return L;
  };
  Pos.prototype.put = function (p, s) { this.b[s] = p; this.kl ^= ZL[p][s]; this.kh ^= ZH[p][s]; this.mg += MG[p][s]; this.eg += EG[p][s]; this.ph += PH[p]; };
  Pos.prototype.take = function (p, s) { this.b[s] = 0; this.kl ^= ZL[p][s]; this.kh ^= ZH[p][s]; this.mg -= MG[p][s]; this.eg -= EG[p][s]; this.ph -= PH[p]; };
  // plays a pseudo legal move, returns false (and takes it back) when the own king stays in check
  Pos.prototype.make = function (m) {
    var f = MF(m), t = MT(m), pr = MP(m), fl = MFL(m), c = MC(m), me = this.turn, p = this.b[f];
    this.hist.push([m, this.cr, this.ep, this.half, this.kl >>> 0, this.kh >>> 0]);
    this.kl ^= ZC[this.cr] ^ ZE[this.ep]; this.kh ^= ZC[this.cr + 16] ^ ZE[this.ep + 128];
    if (c) this.take(c, fl === 2 ? (me ? t - 16 : t + 16) : t);
    this.take(p, f); this.put(pr ? pr + (me << 3) : p, t); if ((p & 7) === K) this.k[me] = t;
    if (fl === 3) { var rf = t > f ? t + 1 : t - 2, rt = t > f ? t - 1 : t + 1; this.take(R + (me << 3), rf); this.put(R + (me << 3), rt); }
    this.cr &= CR[f] & CR[t]; this.ep = 0;
    if (fl === 1) { var e = me ? t - 16 : t + 16, ep = P + ((me ^ 1) << 3); if ((!(t + 1 & 0x88) && this.b[t + 1] === ep) || (!(t - 1 & 0x88) && this.b[t - 1] === ep)) this.ep = e; }
    this.half = c || (p & 7) === P ? 0 : this.half + 1; if (me) this.full++; this.turn ^= 1;
    this.kl ^= ZC[this.cr] ^ ZE[this.ep] ^ ZT[0]; this.kh ^= ZC[this.cr + 16] ^ ZE[this.ep + 128] ^ ZT[1];
    if (this.attacked(this.k[me], me ^ 1)) { this.unmake(); return false; } return true;
  };
  Pos.prototype.unmake = function () {
    var h = this.hist.pop(), m = h[0], f = MF(m), t = MT(m), fl = MFL(m), c = MC(m); this.turn ^= 1; var me = this.turn, p = this.b[t]; if (me) this.full--;
    this.take(p, t); this.put(MP(m) ? P + (me << 3) : p, f); if ((p & 7) === K) this.k[me] = f;
    if (c) this.put(c, fl === 2 ? (me ? t - 16 : t + 16) : t);
    if (fl === 3) { var rf = t > f ? t + 1 : t - 2, rt = t > f ? t - 1 : t + 1; this.take(R + (me << 3), rt); this.put(R + (me << 3), rf); }
    this.cr = h[1]; this.ep = h[2]; this.half = h[3]; this.kl = h[4]; this.kh = h[5];
  };
  Pos.prototype.nul = function () { this.hist.push([0, this.cr, this.ep, this.half, this.kl >>> 0, this.kh >>> 0]); this.kl ^= ZE[this.ep] ^ ZE[0] ^ ZT[0]; this.kh ^= ZE[this.ep + 128] ^ ZE[128] ^ ZT[1]; this.ep = 0; this.half++; this.turn ^= 1; };
  Pos.prototype.unnul = function () { var h = this.hist.pop(); this.turn ^= 1; this.ep = h[2]; this.half = h[3]; this.kl = h[4]; this.kh = h[5]; };
  Pos.prototype.legal = function () { var L = this.gen(), o = []; for (var i = 0; i < L.length; i++) if (this.make(L[i])) { this.unmake(); o.push(L[i]); } return o; };
  Pos.prototype.reps = function () { var n = 1, l = this.kl >>> 0, h = this.kh >>> 0, H = this.hist; for (var i = H.length - 2, k = 2; i >= 0 && k <= this.half; i -= 2, k += 2) if (H[i][4] === l && H[i][5] === h) n++; return n; };
  // neither side can ever give mate: bare kings, one minor piece, or only bishops on squares of one colour
  Pos.prototype.dead = function () { var mi = 0, kn = 0, col = [0, 0]; for (var s = 0; s < 120; s++) { if (s & 0x88) { s += 7; continue; } var p = this.b[s] & 7; if (!p || p === K) continue; if (p === P || p === R || p === Q) return false; mi++; if (p === N) kn++; else col[(s >> 4) + s & 1]++; } return mi <= 1 || (!kn && (!col[0] || !col[1])); };
  // '' while the game goes on, or: mate, stalemate, repetition, fifty, dead
  Pos.prototype.over = function () { if (!this.legal().length) return this.inCheck() ? 'mate' : 'stalemate'; if (this.dead()) return 'dead'; if (this.half >= 100) return 'fifty'; if (this.reps() >= 3) return 'repetition'; return ''; };
  function perft(p, d) { if (!d) return 1; var L = p.gen(), n = 0; for (var i = 0; i < L.length; i++) if (p.make(L[i])) { n += perft(p, d - 1); p.unmake(); } return n; }
  var uci = function (m) { return sqName(MF(m)) + sqName(MT(m)) + (MP(m) ? 'pnbrq'[MP(m) - 1] : ''); };
  Pos.prototype.find = function (u) { var L = this.legal(); for (var i = 0; i < L.length; i++) if (uci(L[i]) === u) return L[i]; return 0; };
  // text of a move without the piece letter: {p: piece kind, t: 'xe4+', castle}
  Pos.prototype.san = function (m) {
    var p = this.b[MF(m)] & 7, s = '', L, i, f = MF(m), t = MT(m);
    if (MFL(m) === 3) s = t > f ? 'O-O' : 'O-O-O';
    else { if (p === P) { if (MC(m)) s = sqName(f)[0]; } else { L = this.legal().filter(function (x) { return MT(x) === t && MF(x) !== f && (this.b[MF(x)] & 7) === p; }, this); if (L.length) { var sf = L.some(function (x) { return (MF(x) & 7) === (f & 7); }), sr = L.some(function (x) { return MF(x) >> 4 === f >> 4; }); if (!sf) s = sqName(f)[0]; else if (!sr) s = sqName(f)[1]; else s = sqName(f); } }
      if (MC(m)) s += 'x'; s += sqName(t); if (MP(m)) s += '='; }
    this.make(m); var c = this.inCheck(), e = !this.legal().length; this.unmake(); return { p: MFL(m) === 3 ? 0 : p, t: s, pr: MP(m), c: c ? (e ? '#' : '+') : '' };
  };

  // ---------- evaluation tables, made from simple rules of thumb ----------
  var VM = [0, 88, 325, 338, 480, 965, 0], VE = [0, 108, 300, 325, 530, 960, 0], PV = [0, 1, 1, 1, 2, 4, 0], PH = new Uint8Array(16), MG = [], EG = [];
  for (i = 0; i < 16; i++) { MG.push(new Int16Array(128)); EG.push(new Int16Array(128)); var kk = i & 7; PH[i] = kk < 7 ? PV[kk] || 0 : 0; if (kk === 1) PH[i] = 0; }
  (function () {
    var ctr = [0, 1, 2, 3, 3, 2, 1, 0];
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) { // r counts from own back rank
      var d = ctr[r] + ctr[c], m = [0, 0, 0, 0, 0, 0, 0], e = [0, 0, 0, 0, 0, 0, 0], mid = ctr[c];
      m[P] = r === 0 || r === 7 ? 0 : [0, 0, 2, 8, 16, 32, 60][r] + (r >= 2 && r <= 4 ? [-6, -4, 6, 16][mid] : 0) + (r === 1 ? [2, 6, 0, -14][mid] : 0); if (r === 2 && (c === 5 || c === 2)) m[P] -= 2;
      e[P] = r === 0 || r === 7 ? 0 : [0, 0, 6, 16, 34, 62, 100][r] - mid * 2;
      m[N] = d * 9 - 34 + (r >= 3 && r <= 5 ? 8 : 0) - (r === 0 ? 12 : 0); e[N] = d * 8 - 30;
      m[B] = d * 4 - 12 - (r === 0 ? 10 : 0) + ((r === 1 && (c === 1 || c === 6)) ? 14 : 0); e[B] = d * 4 - 12;
      m[R] = (r === 6 ? 18 : 0) + (r === 0 ? [-4, 0, 4, 8][mid] : 0); e[R] = r === 6 ? 14 : r > 3 ? 6 : 0;
      m[Q] = d * 2 - 6 - (r > 1 && r < 5 ? 4 : 0); e[Q] = d * 6 - 18;
      m[K] = r === 0 ? [22, 34, 8, -8][mid] + (c === 6 ? 8 : 0) : r === 1 ? [4, 2, -18, -26][mid] : -40 - r * 8; e[K] = d * 11 - 36;
      for (var k = 1; k < 7; k++) { var w = (7 - r) * 16 + c, b = r * 16 + c; MG[k][w] = VM[k] + m[k]; EG[k][w] = VE[k] + e[k]; MG[k + 8][b] = -(VM[k] + m[k]); EG[k + 8][b] = -(VE[k] + e[k]); }
    }
  })();
  var PASS = [0, 6, 12, 24, 44, 78, 130, 0], pf = [new Uint8Array(10), new Uint8Array(10)], pmin = [new Uint8Array(10), new Uint8Array(10)], sq = new Uint8Array(32);
  Pos.prototype.eval = function (simple) {
    var b = this.b, ph = Math.min(24, this.ph), mg = this.mg, eg = this.eg, s, n = 0, i, p, c, t, d, x;
    if (simple) { x = (mg * ph + eg * (24 - ph)) / 24 | 0; return this.turn ? -x : x; }
    pf[0].fill(0); pf[1].fill(0); pmin[0].fill(9); pmin[1].fill(9); // own rank of the rear pawn on each file
    for (s = 0; s < 120; s++) { if (s & 0x88) { s += 7; continue; } p = b[s]; if (!p) continue; sq[n++] = s; if ((p & 7) === P) { c = p >> 3; i = (s & 7) + 1; pf[c][i]++; var rr = c ? s >> 4 : 7 - (s >> 4); if (rr < pmin[c][i]) pmin[c][i] = rr; } }
    var bp = [0, 0];
    for (var a = 0; a < n; a++) {
      s = sq[a]; p = b[s]; c = p >> 3; var sg = c ? -1 : 1, f = (s & 7) + 1, r = c ? s >> 4 : 7 - (s >> 4), o = c ^ 1; p &= 7;
      if (p === P) {
        if (pf[c][f] > 1) { mg -= sg * 7; eg -= sg * 12; } if (!pf[c][f - 1] && !pf[c][f + 1]) { mg -= sg * 10; eg -= sg * 12; }
        // passed: no enemy pawn in front on three files
        var ok = true; for (i = f - 1; i <= f + 1; i++) if (pf[o][i]) { for (t = r + 1; t < 7; t++) { x = (c ? t : 7 - t) * 16 + i - 1; if (!(x & 0x88) && b[x] === P + (o << 3)) { ok = false; break; } } if (!ok) break; }
        if (ok) { mg += sg * (PASS[r] >> 1); var free = !b[s + (c ? 16 : -16)]; eg += sg * (PASS[r] + (free ? r * 4 : 0)); }
      } else if (p === N) { t = 0; for (i = 0; i < 8; i++) { x = s + KN[i]; if (!(x & 0x88) && (!b[x] || (b[x] >> 3) !== c)) t++; } mg += sg * (t - 4) * 4; eg += sg * (t - 4) * 4; }
      else if (p === B || p === R || p === Q) {
        t = 0; if (p !== R) for (i = 0; i < 4; i++) { d = BI[i]; x = s + d; while (!(x & 0x88)) { t++; if (b[x]) break; x += d; } } if (p !== B) for (i = 0; i < 4; i++) { d = RO[i]; x = s + d; while (!(x & 0x88)) { t++; if (b[x]) break; x += d; } }
        if (p === B) { bp[c]++; mg += sg * (t - 6) * 5; eg += sg * (t - 6) * 5; } else if (p === R) { mg += sg * (t - 7) * 2; eg += sg * (t - 7) * 4; if (!pf[c][f]) { mg += sg * (pf[o][f] ? 12 : 24); eg += sg * 8; } } else { mg += sg * (t - 13); eg += sg * (t - 13) * 2; }
      } else { // king shelter
        x = 0; if (r < 2) for (i = f - 1; i <= f + 1; i++) if (i > 0 && i < 9) { if (!pf[c][i]) x -= 18; else if (pmin[c][i] > 2) x -= 9; if (!pf[o][i]) x -= 8; } mg += sg * x;
      }
    }
    if (bp[0] > 1) { mg += 28; eg += 42; } if (bp[1] > 1) { mg -= 28; eg -= 42; }
    // help to give mate when far ahead: push the lone king to the edge
    x = (mg * ph + eg * (24 - ph)) / 24;
    if (ph < 9 && Math.abs(eg) > 350) { var w = eg > 0 ? 0 : 1, lk = this.k[w ^ 1], wk = this.k[w], cd = Math.max(3 - (lk >> 4), (lk >> 4) - 4) + Math.max(3 - (lk & 7), (lk & 7) - 4), kd = Math.abs((lk >> 4) - (wk >> 4)) + Math.abs((lk & 7) - (wk & 7)); x += (w ? -1 : 1) * (cd * 12 + (14 - kd) * 6); }
    x |= 0; return (this.turn ? -x : x) + 8;
  };

  // ---------- search ----------
  var TS = 1 << 18, tk, tk2, tm, tv, td, stop, nodes, t0, tl, nl, kil, hh, simpleEval, INF = 30000, MATE = 29000;
  function mem() { if (!tk) { tk = new Uint32Array(TS); tk2 = new Uint32Array(TS); tm = new Int32Array(TS); tv = new Int16Array(TS); td = new Int8Array(TS * 2); } }
  function clock() { if ((nodes & 1023) === 0 && (Date.now() - t0 > tl)) stop = true; if (nl && nodes > nl) stop = true; }
  function order(p, L, hm, ply) {
    var n = L.length, sc = new Int32Array(n), k = kil[ply] || [0, 0], i;
    for (i = 0; i < n; i++) { var m = L[i], c = MC(m); sc[i] = m === hm ? 1e8 : c ? 1e6 + (c & 7) * 100 - (p.b[MF(m)] & 7) + (MP(m) ? 900 : 0) : MP(m) === Q ? 9e5 : m === k[0] ? 8e5 : m === k[1] ? 7e5 : hh[(p.b[MF(m)] << 7) + MT(m)]; }
    return sc;
  }
  function pick(L, sc, i) { var b = i; for (var j = i + 1; j < L.length; j++) if (sc[j] > sc[b]) b = j; if (b !== i) { var t = L[i]; L[i] = L[b]; L[b] = t; t = sc[i]; sc[i] = sc[b]; sc[b] = t; } return L[i]; }
  function qs(p, a, b, ply) {
    nodes++; clock(); if (stop) return 0; var chk = ply < 40 && p.inCheck(), best = -INF, e;
    if (!chk) { e = p.eval(simpleEval); if (e >= b) return e; if (e > a) a = e; best = e; } if (ply > 60) return p.eval(true);
    var L = p.gen(!chk), sc = order(p, L, 0, 63), any = false;
    for (var i = 0; i < L.length; i++) { var m = pick(L, sc, i); if (!chk && !MP(m) && e + VM[MC(m) & 7] + 160 < a) continue; if (!p.make(m)) continue; any = true; var v = -qs(p, -b, -a, ply + 1); p.unmake(); if (stop) return 0; if (v > best) { best = v; if (v > a) a = v; if (a >= b) break; } }
    if (chk && !any) return -MATE + ply; return best;
  }
  function ab(p, d, a, b, ply, nn) {
    if (ply && (p.half >= 100 || p.reps() >= 2)) return 0; var chk = p.inCheck(); if (chk && ply < 40) d++; if (d <= 0) return qs(p, a, b, ply);
    nodes++; clock(); if (stop) return 0; var i0 = p.kl & TS - 1, hm = 0, pv = b - a > 1, v;
    if (tk[i0] === p.kl >>> 0 && tk2[i0] === p.kh >>> 0) { hm = tm[i0]; if (ply && !pv && td[i0 * 2] >= d) { v = tv[i0]; if (v > MATE - 200) v -= ply; else if (v < -MATE + 200) v += ply; var fl = td[i0 * 2 + 1]; if (fl === 0 || (fl === 1 && v >= b) || (fl === 2 && v <= a)) return v; } }
    var ev = chk ? 0 : p.eval(simpleEval);
    if (!pv && !chk && nn && ply) { if (d <= 3 && ev - 110 * d >= b && Math.abs(b) < MATE - 200) return ev; if (d >= 3 && p.ph > 3 && ev >= b) { p.nul(); v = -ab(p, d - 3 - (d > 6 ? 1 : 0), -b, -b + 1, ply + 1, false); p.unnul(); if (stop) return 0; if (v >= b) return b; } }
    var L = p.gen(), sc = order(p, L, hm, ply), best = -INF, bm = 0, n = 0, a0 = a;
    for (var i = 0; i < L.length; i++) {
      var m = pick(L, sc, i), q = !MC(m) && !MP(m); if (d <= 2 && !pv && !chk && q && n > 3 && ev + 130 * d < a && Math.abs(a) < MATE - 200) continue; if (!p.make(m)) continue; n++;
      if (n === 1) v = -ab(p, d - 1, -b, -a, ply + 1, true);
      else { var rd = 0; if (d >= 3 && n > 3 && q && !chk) rd = 1 + (n > 10 ? 1 : 0) + (d > 6 ? 1 : 0); v = -ab(p, d - 1 - rd, -a - 1, -a, ply + 1, true); if (v > a && rd) v = -ab(p, d - 1, -a - 1, -a, ply + 1, true); if (v > a && v < b) v = -ab(p, d - 1, -b, -a, ply + 1, true); }
      p.unmake(); if (stop) return 0;
      if (v > best) { best = v; bm = m; if (v > a) { a = v; if (a >= b) { if (q) { var k = kil[ply] || (kil[ply] = [0, 0]); if (k[0] !== m) { k[1] = k[0]; k[0] = m; } var hi = (p.b[MF(m)] << 7) + MT(m); hh[hi] = Math.min(6e5, hh[hi] + d * d); } break; } } }
    }
    if (!n) return chk ? -MATE + ply : 0;
    tk[i0] = p.kl; tk2[i0] = p.kh; tm[i0] = bm; tv[i0] = best > MATE - 200 ? best + ply : best < -MATE + 200 ? best - ply : best; td[i0 * 2] = Math.min(d, 100); td[i0 * 2 + 1] = best >= b ? 1 : best <= a0 ? 2 : 0; return best;
  }
  // scores for every root move at a fixed depth
  function scoreAll(p, L, d) { return L.map(function (m) { p.make(m); var v = p.reps() >= 2 || p.half >= 100 ? 0 : -ab(p, d - 1, -INF, INF, 1, true); p.unmake(); return { m: m, v: v }; }).sort(function (a, b) { return b.v - a.v; }); }
  // a few well known first moves, so that games start in different ways
  var BOOK = ['e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7', 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3 d7d6', 'e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4 g8f6 b1c3 f8b4', 'e2e4 e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4 d2d4 d6d5', 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6', 'e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5', 'e2e4 c7c5 b1c3 b8c6 g2g3 g7g6 f1g2 f8g7 d2d3 d7d6', 'e2e4 e7e6 d2d4 d7d5 b1c3 g8f6 c1g5 f8e7 e4e5 f6d7', 'e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6', 'e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 e4g3 f5g6', 'e2e4 d7d5 e4d5 d8d5 b1c3 d5a5 d2d4 g8f6 g1f3 c7c6', 'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8', 'd2d4 d7d5 c2c4 c7c6 g1f3 g8f6 b1c3 d5c4 a2a4 c8f5', 'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4 e2e3 e8g8 f1d3 d7d5', 'd2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8', 'd2d4 g8f6 g1f3 e7e6 c1f4 d7d5 e2e3 c7c5 c2c3 b8c6', 'c2c4 e7e5 b1c3 g8f6 g1f3 b8c6 g2g3 d7d5 c4d5 f6d5', 'g1f3 d7d5 g2g3 g8f6 f1g2 e7e6 e1g1 f8e7 d2d3 e8g8'].map(function (s) { return s.split(' '); });
  function book(line) { if (line.length > 9) return null; var c = {}; BOOK.forEach(function (b) { for (var i = 0; i < line.length; i++) if (b[i] !== line[i]) return; if (b[line.length]) c[b[line.length]] = 1; }); var k = Object.keys(c); return k.length ? k[Math.floor(Math.random() * k.length)] : null; }
  /* level 1..4
     1 easy: looks at its own move only and often picks a so so move
     2 medium: sees two moves ahead with captures, sometimes imprecise
     3 hard: four moves ahead, full judgement, tiny variety
     4 very hard: thinks as deep as the time allows, opening book */
  function think(fen, line, level, ms, nodeLimit) {
    mem(); var p = new Pos(); if (line && line.length) for (var i = 0; i < line.length; i++) p.make(p.find(line[i])); else if (fen) p.load(fen);
    var L = p.legal(); if (!L.length) return null; if (level >= 3 && !fen) { var bk = book(line || []); if (bk && p.find(bk)) return { m: bk, v: 0, d: 0, n: 0, book: 1 }; }
    stop = false; nodes = 0; t0 = Date.now(); nl = nodeLimit || 0; kil = []; if (!hh) hh = new Int32Array(2048); hh.fill(0); simpleEval = level < 3; tk.fill(0);
    var S, x, r;
    if (level === 1) { tl = 1500; S = scoreAll(p, L, 1); r = Math.random(); if (S[0].v > MATE - 5 && r < .6) x = S[0]; else { S = S.map(function (s) { return { m: s.m, v: s.v + (Math.random() - .5) * 260 }; }).sort(function (a, b) { return b.v - a.v; }); x = S[r < .3 ? Math.floor(Math.random() * Math.min(6, S.length)) : 0]; } return { m: uci(x.m), v: x.v, d: 1, n: nodes }; }
    if (level === 2) { tl = 2500; S = scoreAll(p, L, 2); if (S[0].v < MATE - 50) S = S.map(function (s) { return { m: s.m, v: s.v + (Math.random() - .5) * 90 }; }).sort(function (a, b) { return b.v - a.v; }); return { m: uci(S[0].m), v: S[0].v, d: 2, n: nodes }; }
    tl = level === 3 ? 2500 : (ms || 1500); var max = level === 3 ? 4 : 40, best = L[0], bv = 0, dd = 0;
    if (L.length === 1) return { m: uci(L[0]), v: 0, d: 0, n: 0 };
    for (var d = 1; d <= max; d++) {
      var a = d > 4 ? bv - 40 : -INF, b = d > 4 ? bv + 40 : INF, v = ab(p, d, a, b, 0, false); if (!stop && (v <= a || v >= b)) v = ab(p, d, -INF, INF, 0, false); if (stop) break;
      var i0 = p.kl & TS - 1; if (tk[i0] === p.kl >>> 0) best = tm[i0]; bv = v; dd = d; if (Math.abs(v) > MATE - 200 && d > MATE - Math.abs(v)) break; if (Date.now() - t0 > tl * .55) break;
    }
    if (level === 3 && Math.abs(bv) < 5000 && p.full < 12) { stop = false; nl = 0; S = scoreAll(p, L, 2); var near = S.filter(function (s) { return s.v >= S[0].v - 12 && s.m !== best; }); if (near.length && Math.random() < .2) best = near[Math.floor(Math.random() * near.length)].m; }
    return { m: uci(best), v: bv, d: dd, n: nodes };
  }
  G.Chess = { Pos: Pos, perft: perft, uci: uci, sqName: sqName, nameSq: nameSq, from: MF, to: MT, promo: MP, flag: MFL, cap: MC, think: think, BOOK: BOOK };
  if (typeof document === 'undefined' && typeof importScripts === 'function') G.onmessage = function (e) { var d = e.data, r = think(d.fen, d.line, d.level, d.ms); G.postMessage({ id: d.id, r: r }); };
})(typeof self !== 'undefined' ? self : globalThis);
