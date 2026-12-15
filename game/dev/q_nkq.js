/* Q "Ngự Kiếm Quyết" VFX V1.3 Polish (preset ABAA) — bản chính thức (12/12 hợp nhất), nạp luôn. DEV: ?qn=3|5 chỉ để thử nhiều kiếm; ?qn=0 dùng Q cũ (Du Long) để đối chiếu gameplay.
 * DEV: qn = số kiếm (1, 3, 5). Hình ảnh theo studio V1.3 (vòng Bát Quái Cổ Đồng, tụ khí, vệt, va chạm); sát thương dùng công thức Q hiện có (qcP(80)*lv*pw mỗi kiếm, mỗi quái 1 lần trên đường ĐI; đường thu hồi không sát thương).
 * KHÁC Q hiện tại (cần chủ game duyệt riêng): không còn xoáy giữ 1,6 s và Q2 thuấn di; kiếm bay ra - xuyên - thu hồi trong ~1,5 s. */
(function () {
  'use strict';
  var m = /[?&]qn=([0-5])(&|$)/.exec(location.search), BASE = 'assets_v2/q_nkq/', V = '?v=1512q28';
  var S = { on: !(m && m[1] === '0'), N: m ? +m[1] || 1 : 1, ok: false, IM: {}, cur: null, imp: [], dbg: null };
  /* 15/12 Q East V2.8 (Timing A 540 ms, bản duyệt của chủ game): cấu hình khóa từ maoson_q_east_v2_8_runtime_config.json (đơn vị = px runtime 120 px). */
  var Q28 = {
    frames: [90, 100, 130, 110, 110], total: 540, launch: 340, ringOpen: 190, gatherAt: 110, emerge: 67.5, ready: 235, ringFade0: 430, ringFade1: 620,
    ringC: [104, -68], ringScale: [1, 1, 1.1, 1.2, 1.3, 1.4], stagger: [0, 0, 34, 34, 28, 28], impCap: [1, 1, 0.75, 0.64, 0.52, 0.46], over: 58,
    offs: { 1: [[0, 0]], 2: [[-4, -15], [-4, 15]], 3: [[8, 0], [-6, -24], [-6, 24]], 4: [[6, -11], [6, 11], [-8, -32], [-8, 32]], 5: [[10, 0], [0, -19], [0, 19], [-10, -38], [-10, 38]] }
  };
  S.Q28 = Q28;
  S.setN = function (n) { S.N = Math.max(1, Math.min(5, n | 0 || 1)); };
  if (m && m[1] === '0') S.on = false;
  window.NKQ = S;
  var SEQ = { prep: 130, gather: 160, hand: 540, launch: 585, ringfade: 710 };
  var L = {
    ring: { sx: 0.92, sy: 1, rotS: 26, op: 0.95, px: 0.5, py: 0.5, sock: [226, 114], delay: 0, fi: 155, fo: 165 },
    gather: { sx: 0.74, sy: 0.74, rotS: -36, op: 0.92, px: 0.5, py: 0.5, delay: 160, life: 440, fi: 165, fo: 75 },
    wake: { sx: 0.86, sy: 0.66, op: 0.92, px: 0.82, py: 0.49, fi: 22, fo: 115, life: 295 },
    imp: { sx: 0.72, sy: 0.66, op: 0.98, px: 0.55, py: 0.37, life: 175, fo: 120, fi: 10 }
  };
  var need = 4;['ring', 'gather', 'wake', 'impact'].forEach(function (n) { var i = new Image(); i.onload = function () { S.IM[n] = i; if (--need === 0) S.ok = true; }; i.src = BASE + n + '.webp' + V; });
  function E() { return window.__NKQENV; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); } function lerp(a, b, t) { return a + (b - a) * t; } function eo(t) { return 1 - Math.pow(1 - clamp(t, 0, 1), 3); }
  function la(t, l, life) { life = life || l.life; if (t < 0 || t > life) return 0; var a = 1; if (l.fi > 0 && t < l.fi) a = Math.min(a, t / l.fi); if (l.fo > 0 && t > life - l.fo) a = Math.min(a, (life - t) / l.fo); return clamp(a * l.op, 0, 1); }
  var wakeC = null;
  function wakeImg() {
    if (wakeC || !S.IM.wake) return wakeC; var im = S.IM.wake, w = im.width, h = im.height, oc = document.createElement('canvas'); oc.width = w; oc.height = h; var g = oc.getContext('2d');
    g.drawImage(im, 0, 0); g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.moveTo(w * .08, h * .5); g.quadraticCurveTo(w * .44, h * .41, w * .8, h * .06); g.lineTo(w * .98, h * .34); g.lineTo(w, h * .5); g.lineTo(w * .98, h * .66); g.lineTo(w * .8, h * .94); g.quadraticCurveTo(w * .44, h * .59, w * .08, h * .5); g.closePath();
    var gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.28, 'rgba(255,255,255,.16)'); gr.addColorStop(.58, 'rgba(255,255,255,.72)'); gr.addColorStop(.85, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,.95)'); g.fillStyle = gr; g.fill(); return wakeC = oc;
  }
  /* biến hình kiếm theo cấu hình V2.8: offsets (dx tiến, dy ngang) px runtime, so le theo bảng; sword_scale luôn 1.00 */
  function build(n) {
    n = Math.max(1, Math.min(5, n | 0)); var o = Q28.offs[n], r = [], stg = Q28.stagger[n];
    for (var i = 0; i < o.length; i++) r.push({ i: i, dx: o[i][0], dy: o[i][1], delay: i * stg, hit: new Set(), n: 0 });
    return r;
  }
  /* mốc thời gian đã khóa (ms) */
  var OUT = 235, OVER = 65, RET = 410, MAXD = 445, H0 = 68;
  S.cast = function (tg, l, sk) {
    var e = E(), P = e.P, G = e.G, rs = window.HM318 ? window.HM318.RS : 0.6154;
    var a = e.angTo(tg); if (Math.abs(Math.cos(a)) > 0.15) P.facing = Math.cos(a) >= 0 ? 1 : -1; var f = P.facing >= 0 ? 1 : -1;
    P.avAnim = 'attack'; e.swing(a, 1); P.av = P.avTotal = 0.24; e.sfx('sword_wave', 0.45, 0.1);
    var k = e.lv(l) * e.pw(), dmg = e.qcP(80) * k, N = S.N, sw = build(N), ux = Math.cos(a), uy = Math.sin(a), vx = -uy, vy = ux, rr = rs / 0.6154;
    var st = { t0: G.t, a: a, f: f, sw: sw, ux: ux, uy: uy, vx: vx, vy: vy, rs: rs, rr: rr, N: N, hit: [], ev: [] };
    S.cur = st; P._nkq = { t0: G.t, f: f };
    var lastL = Q28.launch + sw[sw.length - 1].delay; P._qHide = G.t + (Q28.launch + OUT + OVER + RET) / 1000;/* kiếm chính (so le 0) về tới ổ lưng thì kiếm Idle hiện lại; kiếm phụ đã tan trước đó */
    /* gốc đường bay LOGIC (không đổi so với bản cũ: 81 px nguồn trước nhân vật), độ cao h0 */
    st.ox = P.x + ux * 81 * rs; st.oy = P.y + uy * 81 * rs; st.h0 = H0 * rr;
    st.cx = P.x + f * Q28.ringC[0] * rr; st.cy = P.y + Q28.ringC[1] * rr; /* tâm pháp trận (cố định theo tay phải, runtime) */
    sw.forEach(function (s) {
      /* vị trí xuất phát hình ảnh: tâm pháp trận + offset (dx dọc hướng ngắm, dy ngang) */
      s.lx = s.dx * rr; s.ly = s.dy * rr;
      s.bx = st.ox + vx * s.ly + ux * s.lx; s.by = st.oy + vy * s.ly + uy * s.lx; /* gốc logic (hitbox cũ) */
      s.sx = st.cx + ux * s.lx + vx * s.ly; s.sy = st.cy + uy * s.lx + vy * s.ly;/* điểm sẵn sàng trong pháp trận (mặt phẳng nhìn) */
      s.Bx = (s.sx - s.bx); s.By = s.sy - (s.by - st.h0); /* chênh lệch cần hòa dần về đường logic */
      s.Bs = (s.sx - s.bx) * ux + (s.sy + st.h0 - s.by) * uy;/* chỉ phần dọc mặt đất */
      s.tL = Q28.launch + s.delay;
      /* sát thương: chỉ chặng ĐI; tập mục tiêu và hình học trúng KHÔNG đổi, chỉ thời điểm = khi MŨI kiếm (hình ảnh) chạm quái */
      e.later(s.tL / 1000, function () {
        if (P.deadAt || G.state !== 'play') return;
        for (var i = 0; i < G.enemies.length; i++) {
          var q = G.enemies[i]; if (q.dead) continue;
          var dx = q.x - s.bx, dy = q.y - s.by, al = dx * ux + dy * uy, pe = Math.abs(dx * vx + dy * vy);
          var tip = al - 51 * rs; if (tip < -10 || tip > MAXD * rs + 12 || pe > (q.r || 16) + 18 * rs) continue;
          /* tìm uf: vị trí tâm kiếm hình ảnh dọc trục = d(uf) + Bs·(1-uf)^2 chạm tip */
          var u = 1, d, vis, j;
          for (j = 0; j <= 1000; j++) { var uf = j / 1000; d = uf * MAXD * rs; vis = d + s.Bs * (1 - uf) * (1 - uf); if (vis >= tip) { u = 1 - Math.pow(1 - uf, 1 / 2.35); u = Math.min(1, Math.max(0, u)); break; } }
          var tt = Math.max(0, (u === 1 && vis < tip ? 1 : u) * OUT / 1000);
          (function (q) { e.later(tt, function () {
            if (q.dead || s.hit.has(q)) return; s.hit.add(q); e.hit(q, dmg, e.H({ kb: 20, nofx: 1, noflash: 1 }), q.x, q.y);
            S.imp.push({ x: q.x, y: q.y - Math.min(36, (q.r || 16) * 1.1), a: a, t: G.t, s: s.i * 13 + (q.x | 0), cap: Q28.impCap[N] });
            if (S.dbg) S.dbg.push({ ev: 'impact', sw: s.i, t: Math.round((G.t - st.t0) * 1000), qx: q.x, qy: q.y, tipX: (function () { var c = flightPos(st, s, (G.t - st.t0) * 1000 - s.tL); return c[0] + st.ux * 51 * rs; })(), tipY: (function () { var c = flightPos(st, s, (G.t - st.t0) * 1000 - s.tL); return c[1]; })(), tF: Math.round((G.t - st.t0) * 1000 - s.tL), dmg: dmg });
          }); })(q);
        }
      }, 'h');
    });
    e.fx({ k: 'nkq', T: (lastL + OUT + OVER + RET) / 1000 + 0.12 });
    return true;
  };
  function swd(c, x, y, rot, rs, al, flip) { var H = window.HM318; if (H && H.swDraw) H.swDraw(c, x, y, rot, rs, al, flip); }
  function bez(p0, p1, p2, p3, u) { var o = 1 - u; return o * o * o * p0 + 3 * o * o * u * p1 + 3 * o * u * u * p2 + u * u * u * p3; }
  function dbez(p0, p1, p2, p3, u) { var o = 1 - u; return 3 * o * o * (p1 - p0) + 6 * o * u * (p2 - p1) + 3 * u * u * (p3 - p2); }
  function flightPos(st, s, tF) { var uF = clamp(tF / OUT, 0, 1), uf = 1 - Math.pow(1 - uF, 2.35), d = uf * MAXD * st.rs, bl = (1 - uf) * (1 - uf), hh = lerp(st.h0, 40, uf); return [s.bx + st.ux * d + s.Bx * bl, s.by + st.uy * d - hh + s.By * bl]; }
  var HANDOFF = 0.62;/* kiếm chính chuyển sang lớp "sau nhân vật" (hm318) từ đây; trước đó tuyệt đối không chạm thân */
  S.hand = null;/* trạng thái giao kiếm chính cho renderer nhân vật (lớp sau lưng) */
  S.draw = function (c, f) {
    var st = S.cur; S.hand = null; if (!st || !S.ok) return; var e = E(), G = e.G, P = e.P, rs = st.rs, rr = st.rr, t = (G.t - st.t0) * 1000, fa = st.f, i, k;
    if (S.dbg) st._tip = st._tip || [];
    var hm = window.HM318, rest = (hm && hm.A) ? hm.A.anims.idle[0] : null, rw = rest ? rest.wr : -52;
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium';
    var N = st.N, sw0 = st.sw, stag = sw0[sw0.length - 1].delay;
    /* 1. pháp trận Bát Quái: tâm cố định (104,-68) từ gốc chân, scale 1.00→1.40 theo số kiếm, mở 0→190 ms, giữ, mờ 430→620 ms (đẩy mờ lùi nếu kiếm cuối phóng sau 430) */
    var fade0 = Math.max(Q28.ringFade0, Q28.launch + stag + 20), fade1 = fade0 + (Q28.ringFade1 - Q28.ringFade0);
    if (S.IM.ring && t >= 0 && t <= fade1) {
      var a = t < Q28.ringOpen ? eo(t / Q28.ringOpen) : (t > fade0 ? 1 - clamp((t - fade0) / (fade1 - fade0), 0, 1) : 1) * 1, op = 0.95 * a;
      var pop = t < Q28.ringOpen ? lerp(0.42, 1, eo(t / Q28.ringOpen)) : 1, sc = Q28.ringScale[N] * pop, D = 96 * rr * sc;
      var glow = (t >= Q28.gatherAt && t <= Q28.launch + stag + 40) ? (0.12 + 0.22 * Math.sin(clamp((t - Q28.gatherAt) / (Q28.launch - Q28.gatherAt), 0, 1) * Math.PI * 0.85)) * a : 0;
      c.save(); c.translate(st.cx, st.cy); c.scale(1, 0.9); c.rotate((t / 1000) * L.ring.rotS * Math.PI / 180); c.globalAlpha = op; c.drawImage(S.IM.ring, -D * .5, -D * .5, D, D);
      if (glow > 0.01) { c.globalCompositeOperation = 'screen'; c.globalAlpha = glow; c.drawImage(S.IM.ring, -D * .5, -D * .5, D, D); } c.restore();
    }
    /* 2. tụ khí VFX (m2) tại tâm pháp trận từ 110 ms */
    if (S.IM.gather && t >= Q28.gatherAt && t <= Q28.gatherAt + L.gather.life) {
      var ga = la(t - Q28.gatherAt, { fi: L.gather.fi, fo: L.gather.fo, op: L.gather.op }, L.gather.life) * (N === 1 ? 1 : (N >= 5 ? .5 : .62)), gs = lerp(1.16, .8, clamp((t - Q28.gatherAt) / (Q28.launch - Q28.gatherAt), 0, 1)) * Q28.ringScale[N], gW = 132 * rr * L.gather.sx * gs;
      c.save(); c.translate(st.cx, st.cy); c.rotate((t / 1000) * L.gather.rotS * Math.PI / 180); c.globalAlpha = ga; c.drawImage(S.IM.gather, -gW * .5, -gW * .5, gW, gW); c.restore();
    }
    /* 3. kiếm: hiện 67.5→235 trong pháp trận → chờ → phóng đồng bộ F04 (340 ms + so le) → xuyên → vượt 58 px → thu hồi vòng cung cao qua đầu */
    for (i = 0; i < sw0.length; i++) {
      var s = sw0[i], tL = s.tL, tF = t - tL, rot0 = st.a;
      if (t >= Q28.emerge && t < tL) {
        var uE = clamp((t - Q28.emerge) / (Q28.ready - Q28.emerge), 0, 1), ue = eo(uE), pull = t > Q28.ready ? Math.sin(clamp((t - Q28.ready) / Math.max(1, tL - Q28.ready), 0, 1) * Math.PI) * -3 * rr : 0;
        var gx = s.sx + st.ux * (lerp(-10 * rr, 0, ue) + pull), gy = s.sy + st.uy * (lerp(-10 * rr, 0, ue) + pull);
        swd(c, gx, gy, rot0, rs, clamp(uE * 1.6, 0, 1), fa < 0);
        if (S.dbg) st._tip[i] = [gx + st.ux * 51 * rs, gy + st.uy * 51 * rs];
      } else if (tF >= 0 && tF <= OUT + OVER + RET) {
        var px, py, ang, al = 1, wA = 0, wW = 0, wH = 0, multiA = i === 0 ? .94 : (N >= 5 ? .48 : .6), thin = N >= 5 ? .64 : (N >= 3 ? .76 : 1), over = Q28.over * rr;
        var Hc = 40;
        if (tF <= OUT) {
          var uF = clamp(tF / OUT, 0, 1), uf = 1 - Math.pow(1 - uF, 2.35), d = uf * MAXD * rs, bl = (1 - uf) * (1 - uf), hh = lerp(st.h0, Hc, uf);
          px = s.bx + st.ux * d + s.Bx * bl; py = s.by + st.uy * d - hh + s.By * bl; ang = st.a;/* hòa dần từ điểm sẵn sàng trong pháp trận về đường logic (hitbox cũ) */
          var vf = lerp(.72, 1.06, Math.sin(clamp(uF * 1.4, 0, 1) * Math.PI * .5));
          wA = clamp(tF / L.wake.fi, 0, 1) * L.wake.op * multiA; wW = 224 * rs * L.wake.sx * vf; wH = 100 * rs * L.wake.sy * thin;
          st['_e' + i] = [px, py];
        } else if (tF <= OUT + OVER) {
          var uO = clamp((tF - OUT) / OVER, 0, 1), d2 = MAXD * rs + over * (1 - Math.pow(1 - uO, 1.8));
          px = s.bx + st.ux * d2; py = s.by + st.uy * d2 - Hc; ang = st.a;
          wA = L.wake.op * lerp(.86, .56, uO) * multiA; wW = 196 * rs * L.wake.sx * lerp(.95, .72, uO); wH = 92 * rs * L.wake.sy * thin;
          st['_e' + i] = [px, py];
        } else {
          /* thu hồi: Bezier cao qua đỉnh đầu; điểm đích bám động theo P + ổ lưng (khung idle hiện tại) */
          var uR = clamp((tF - OUT - OVER) / RET, 0, 1), usm = uR * uR * (3 - 2 * uR), usl = 1 - Math.pow(1 - uR, 2.35), uE2 = .35 * usm + .65 * usl;
          var p0 = st['_e' + i] || [s.bx + st.ux * (MAXD * rs + over), s.by + st.uy * (MAXD * rs + over) - Hc], x0 = p0[0], y0 = p0[1];
          var cur = (hm && hm.state && hm.A && hm.A.anims[hm.state.k]) ? hm.A.anims[hm.state.k][hm.state.i] : null, wp = (cur && cur.wp) ? cur.wp : (rest ? rest.wp : [89.5, 90.7]), wk = (cur && cur.wp) ? cur.wr : rw;
          var bk0 = [P.x + (wp[0] - 129) * rs * fa, P.y + (wp[1] - 235) * rs];
          var lane = i === 0 ? 0 : (i % 2 ? 1 : -1) * Math.ceil(i / 2);
          var apexY = P.y - (150 + 16 * Math.ceil(i / 2)) * rr, bk = [bk0[0] + lane * 3 * rr, bk0[1] + lane * 5 * rr];
          var x1 = x0 + st.ux * 70 * rr, y1 = Math.min(y0, apexY) - 34 * rr, x2 = P.x - fa * 30 * rr, y2 = apexY - 22 * rr;
          px = bez(x0, x1, x2, bk[0], uE2); py = bez(y0, y1, y2, bk[1], uE2);
          ang = Math.atan2(dbez(y0, y1, y2, bk[1], uE2), dbez(x0, x1, x2, bk[0], uE2));
          var tgA = (fa >= 0 ? wk : 180 - wk) * Math.PI / 180, uA = clamp((uR - 0.5) / 0.5, 0, 1), dfA = ((tgA - ang + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
          if (i === 0) {
            ang += dfA * eo(uA);
            if (uR >= HANDOFF) { var w = eo((uR - HANDOFF) / (1 - HANDOFF)); S.hand = { dx: px - P.x, dy: py - P.y, rot: ang, w: w, fa: fa }; al = 0; }
            else al = 1;
          } else al = clamp((0.56 - uR) / 0.12, 0, 1);/* kiếm phụ tan biến trên cao, trước khi tới vùng thân */
          wA = L.wake.op * .5 * Math.sin(uR * Math.PI) * (i === 0 ? .95 : (N >= 5 ? .42 : .55)) * (i === 0 ? (uR < HANDOFF ? 1 : 0) : al); wW = 178 * rs * L.wake.sx * lerp(.84, .44, uR); wH = 78 * rs * L.wake.sy * thin;
        }
        var wk2 = wakeImg(); if (wk2 && wA > 0.01) { c.save(); c.translate(px, py); c.rotate(ang); if (Math.cos(ang) < -0.01) c.scale(1, -1); c.globalAlpha = wA; c.drawImage(wk2, -wW * .84, -wH * L.wake.py, wW, wH); c.restore(); }
        if (al > 0.01) swd(c, px, py, ang, rs, al, false);
        if (S.dbg) { st._tip[i] = [px + Math.cos(ang) * 51 * rs, py + Math.sin(ang) * 51 * rs]; if (tF > OUT + OVER) S.dbg.push({ ev: 'ret', sw: i, t: Math.round(t), cx: px, cy: py, ang: ang, al: al, hand: i === 0 && al === 0 ? 1 : 0, px0: P.x, py0: P.y, f: fa, hk: hm && hm.state ? hm.state.k : null, hi: hm && hm.state ? hm.state.i : null }); }
      }
    }
    /* 4. va chạm xuyên (m4): CHỈ chặng đi; alpha giới hạn theo số kiếm chống chồng lớp */
    for (k = S.imp.length - 1; k >= 0; k--) {
      var im = S.imp[k], age = (G.t - im.t) * 1000; if (age > L.imp.life + L.imp.fo) { S.imp.splice(k, 1); continue; }
      if (!S.IM.impact) continue; var life = L.imp.life, a4 = la(age, { fi: L.imp.fi, fo: L.imp.fo, op: L.imp.op * (im.cap || 1) }, life + L.imp.fo), u4 = clamp(age / life, 0, 1), sp = lerp(.84, 1.06, eo(u4)), iW = 148 * rs * L.imp.sx * sp, iH = 142 * rs * L.imp.sy * sp;
      c.save(); c.translate(im.x, im.y); c.rotate(im.a); if (Math.cos(im.a) < -0.01) c.scale(1, -1); c.globalAlpha = a4; c.drawImage(S.IM.impact, -iW * L.imp.px, -iH * L.imp.py, iW, iH);
      var cols = ['#EDE6D2', '#6E9E8F', '#DF5A34', '#EDE6D2', '#C6A15B', '#6E9E8F'], offs = [-13, -6, 2, 11, -2, 7], lens = [24, 30, 28, 22, 20, 17], spd = [1.12, 1.32, 1.26, 1.08, 1.42, 1.22], lf = [115, 135, 125, 110, 100, 105];
      c.lineCap = 'round'; for (var j = 0; j < 6; j++) { if (age < lf[j]) { var us2 = age / lf[j], sr = offs[j] * Math.PI / 180, d1 = (6 + eo(us2) * 34 * spd[j]) * rs, ln = lens[j] * (1 - us2 * .65) * rs; c.globalAlpha = (1 - us2) * .9 * (im.cap || 1); c.strokeStyle = cols[j]; c.lineWidth = Math.max(1.1, 1.9 * rs * (1 - us2 * .45)); c.beginPath(); c.moveTo(Math.cos(sr) * d1, Math.sin(sr) * d1); c.lineTo(Math.cos(sr) * (d1 + ln), Math.sin(sr) * (d1 + ln)); c.stroke(); } }
      c.restore();
    }
    c.restore();
  };
})();
