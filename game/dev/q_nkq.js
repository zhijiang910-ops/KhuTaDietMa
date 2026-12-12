/* Q "Ngự Kiếm Quyết" VFX V1.3 Polish (preset ABAA) — bản chính thức (12/12 hợp nhất), nạp luôn. DEV: ?qn=3|5 chỉ để thử nhiều kiếm; ?qn=0 dùng Q cũ (Du Long) để đối chiếu gameplay.
 * DEV: qn = số kiếm (1, 3, 5). Hình ảnh theo studio V1.3 (vòng Bát Quái Cổ Đồng, tụ khí, vệt, va chạm); sát thương dùng công thức Q hiện có (qcP(80)*lv*pw mỗi kiếm, mỗi quái 1 lần trên đường ĐI; đường thu hồi không sát thương).
 * KHÁC Q hiện tại (cần chủ game duyệt riêng): không còn xoáy giữ 1,6 s và Q2 thuấn di; kiếm bay ra - xuyên - thu hồi trong ~1,5 s. */
(function () {
  'use strict';
  var m = /[?&]qn=([0135])(&|$)/.exec(location.search), BASE = 'assets_v2/q_nkq/', V = '?v=1212q';
  var S = { on: !(m && m[1] === '0'), N: m ? +m[1] || 1 : 1, ok: false, IM: {}, cur: null, imp: [] };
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
  /* biến hình kiếm: 1 kiếm giữa; 3/5 kiếm song song (khoảng 30 px nguồn), phóng so le 80 ms, trung tâm trước */
  function build(n) { var off = n === 1 ? [0] : n === 3 ? [0, -1, 1] : [0, -1, 1, -2, 2], r = []; for (var i = 0; i < off.length; i++) r.push({ slot: off[i], i: i, yOff: off[i] * 30, xOff: -Math.abs(off[i]) * 22, delay: i * 80, hit: new Set() }); return r; }
  var ARC = { '0': { s: -1, amp: 76, ext: 56 }, '-1': { s: -1, amp: 116, ext: 78 }, '1': { s: 1, amp: 84, ext: 68 }, '-2': { s: -1, amp: 152, ext: 98 }, '2': { s: 1, amp: 124, ext: 90 } };
  var OUT = 235, OVER = 65, RET = 410, MAXD = 445;
  S.cast = function (tg, l, sk) {
    var e = E(), P = e.P, G = e.G, rs = window.HM318 ? window.HM318.RS : 0.6154;
    var a = e.angTo(tg); if (Math.abs(Math.cos(a)) > 0.15) P.facing = Math.cos(a) >= 0 ? 1 : -1; var f = P.facing >= 0 ? 1 : -1;
    P.avAnim = 'attack'; e.swing(a, 1); P.av = P.avTotal = 0.24; e.sfx('sword_wave', 0.45, 0.1);
    var k = e.lv(l) * e.pw(), dmg = e.qcP(80) * k, sw = build(S.N), ux = Math.cos(a), uy = Math.sin(a), vx = -uy, vy = ux;
    var st = { t0: G.t, a: a, f: f, sw: sw, ux: ux, uy: uy, vx: vx, vy: vy, rs: rs, hit: [] };
    S.cur = st; P._nkq = { t0: G.t, f: f }; P._qHide = G.t + (SEQ.launch + (S.N - 1) * 80 + OUT + OVER + RET + 60) / 1000;
    /* gốc đường bay: tay (210,114) nguồn, cao h0 trên mặt đất; đường bay mặt đất theo hướng ngắm */
    st.ox = P.x + ux * 81 * rs; st.oy = P.y + uy * 81 * rs; st.h0 = 121 * rs;
    sw.forEach(function (s) {
      /* sát thương: chỉ chặng ĐI 0..235 ms, mỗi quái 1 lần; thời điểm = khi mũi kiếm tới quái (đảo hàm easing) */
      var tl = (SEQ.launch + s.delay) / 1000;
      var cx = st.ox + vx * s.yOff * rs + ux * s.xOff * rs, cy = st.oy + vy * s.yOff * rs + uy * s.xOff * rs;
      e.later(tl, function () {
        if (P.deadAt || G.state !== 'play') return;
        for (var i = 0; i < G.enemies.length; i++) {
          var q = G.enemies[i]; if (q.dead) continue;
          var dx = q.x - cx, dy = q.y - cy, al = dx * ux + dy * uy, pe = Math.abs(dx * vx + dy * vy);
          var tip = al - 51 * rs; if (tip < -10 || tip > MAXD * rs + 12 || pe > (q.r || 16) + 18 * rs) continue;
          var uF = clamp(tip / (MAXD * rs), 0, 1), u = 1 - Math.pow(1 - uF, 1 / 2.35), tt = Math.max(0, u * OUT / 1000);
          (function (q) { e.later(tt, function () { if (q.dead || s.hit.has(q)) return; s.hit.add(q); e.hit(q, dmg, e.H({ kb: 20, nofx: 1, noflash: 1 }), q.x, q.y); S.imp.push({ x: q.x, y: q.y - Math.min(36, (q.r || 16) * 1.1), a: a, t: G.t, s: s.i * 13 + (q.x | 0) }); }); })(q);
        }
      }, 'h');
    });
    e.fx({ k: 'nkq', T: (SEQ.launch + (S.N - 1) * 80 + OUT + OVER + RET) / 1000 + 0.12 });
    return true;
  };
  function swd(c, x, y, rot, rs, al, flip) { var H = window.HM318; if (H && H.swDraw) H.swDraw(c, x, y, rot, rs, al, flip); }
  S.draw = function (c, f) {
    var st = S.cur; if (!st || !S.ok) return; var e = E(), G = e.G, P = e.P, rs = st.rs, t = (G.t - st.t0) * 1000, fa = st.f, i, k;
    var tpos = function (px, py) { return [P.x + (px - 129) * rs * fa, P.y + (py - 235) * rs]; };
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium';
    /* 1. vòng triệu hồi Bát Quái Cổ Đồng tại ổ tay (226,114) */
    var R = L.ring, sw0 = st.sw, stag = (sw0.length - 1) * 80, ringLife = SEQ.launch + stag - R.delay + 55 + 220, tR = t - R.delay;
    if (S.IM.ring && tR >= 0 && tR <= ringLife) {
      var a = la(tR, { fi: R.fi, fo: 220, op: R.op }, ringLife), pop = tR < R.fi ? lerp(0.42, 1, eo(tR / R.fi)) : (tR > ringLife - 220 ? lerp(1, 1.08, eo((tR - (ringLife - 220)) / 220)) : 1);
      var W = 148 * rs * R.sx * pop, Hh = 148 * rs * R.sy * pop, p = tpos(R.sock[0], R.sock[1]), gp = clamp((t - SEQ.gather) / (SEQ.launch - SEQ.gather), 0, 1);
      var glow = (t >= SEQ.gather && t <= SEQ.launch + stag + 40) ? (0.12 + 0.22 * Math.sin(gp * Math.PI * 0.85)) * a : 0;
      c.save(); c.translate(p[0], p[1]); c.scale(0.68, 1); c.rotate((tR / 1000) * R.rotS * Math.PI / 180); c.globalAlpha = a; c.drawImage(S.IM.ring, -W * .5, -Hh * .5, W, Hh);
      if (glow > 0.01) { c.globalCompositeOperation = 'screen'; c.globalAlpha = glow; c.drawImage(S.IM.ring, -W * .5, -Hh * .5, W, Hh); } c.restore();
    }
    /* 2. kiếm: tụ khí → phóng xuyên → vượt → thu hồi vòng cung */
    var rot0 = st.a, flipV = Math.cos(st.a) < -0.01;
    for (i = 0; i < sw0.length; i++) {
      var s = sw0[i], tG = L.gather.delay + s.delay * 0.4, tL = SEQ.launch + s.delay, tF = t - tL;
      if (t >= tG && t < tL) {
        var uG = clamp((t - tG) / Math.max(1, tL - tG), 0, 1), us = uG * uG * (3 - 2 * uG), pb = uG > 0.76 ? Math.sin(((uG - 0.76) / 0.24) * Math.PI) * -7.5 : 0;
        var sx = lerp(176 + s.xOff, 206 + s.xOff, us) + pb, sy = 114 + s.yOff, pp = tpos(sx, sy);
        if (S.IM.gather) { var a2 = la(t - tG, { fi: L.gather.fi, fo: L.gather.fo, op: L.gather.op }, L.gather.life) * (i === 0 ? 1 : (sw0.length >= 5 ? .5 : .62)), gW = 132 * rs * L.gather.sx * lerp(1.16, .8, us), gH = 132 * rs * L.gather.sy * lerp(1.16, .8, us), g2 = tpos(sx + 10, sy);
          c.save(); c.translate(g2[0], g2[1]); c.rotate((t / 1000) * L.gather.rotS * Math.PI / 180); c.globalAlpha = a2; c.drawImage(S.IM.gather, -gW * .5, -gH * .5, gW, gH); c.restore(); }
        swd(c, pp[0], pp[1], 0, rs, clamp(uG * 1.85, 0, 1), fa < 0);
      } else if (tF >= 0 && tF <= OUT + OVER + RET) {
        var arc = ARC[String(s.slot)] || ARC['0'], px, py, ang, al = 1, wA = 0, wW = 0, wH = 0, multiA = i === 0 ? .94 : (sw0.length >= 5 ? .48 : .6), thin = sw0.length >= 5 ? .64 : (sw0.length >= 3 ? .76 : 1);
        var bx = st.ox + st.vx * s.yOff * rs + st.ux * s.xOff * rs, by = st.oy + st.vy * s.yOff * rs + st.uy * s.xOff * rs;
        if (tF <= OUT) {
          var uF = clamp(tF / OUT, 0, 1), uf = 1 - Math.pow(1 - uF, 2.35), d = uf * MAXD * rs, hh = lerp(st.h0, 40, uf);
          px = bx + st.ux * d; py = by + st.uy * d - hh; ang = st.a; var vf = lerp(.72, 1.06, Math.sin(clamp(uF * 1.4, 0, 1) * Math.PI * .5));
          wA = clamp(tF / L.wake.fi, 0, 1) * L.wake.op * multiA; wW = 224 * rs * L.wake.sx * vf; wH = 100 * rs * L.wake.sy * thin;
        } else if (tF <= OUT + OVER) {
          var uO = clamp((tF - OUT) / OVER, 0, 1), d2 = MAXD * rs + arc.ext * rs * (1 - Math.pow(1 - uO, 1.8));
          px = bx + st.ux * d2; py = by + st.uy * d2 - 40 + arc.s * uO * uO * 8 * rs; ang = st.a + arc.s * uO * uO * 16 * Math.PI / 180;
          wA = L.wake.op * lerp(.86, .56, uO) * multiA; wW = 196 * rs * L.wake.sx * lerp(.95, .72, uO); wH = 92 * rs * L.wake.sy * thin;
        } else {
          var uR = clamp((tF - OUT - OVER) / RET, 0, 1), usm = uR * uR * (3 - 2 * uR), usl = 1 - Math.pow(1 - uR, 2.35), uE = .35 * usm + .65 * usl;
          var d0 = MAXD * rs + arc.ext * rs, x0 = bx + st.ux * d0, y0 = by + st.uy * d0 - 40 + arc.s * 8 * rs, bk = tpos(92 + (s.slot > 0 ? 4 : s.slot < 0 ? -4 : 0), 89 + s.slot * 7);
          var x1 = x0 + st.ux * 78 * rs, y1 = y0 + arc.s * arc.amp * .94 * rs, x2 = (x0 + bk[0]) / 2, y2 = Math.min(y0, bk[1]) + arc.s * arc.amp * 1.14 * rs * .6, om = 1 - uE;
          px = om * om * om * x0 + 3 * om * om * uE * x1 + 3 * om * uE * uE * x2 + uE * uE * uE * bk[0]; py = om * om * om * y0 + 3 * om * om * uE * y1 + 3 * om * uE * uE * y2 + uE * uE * uE * bk[1];
          var dvx = 3 * om * om * (x1 - x0) + 6 * om * uE * (x2 - x1) + 3 * uE * uE * (bk[0] - x2), dvy = 3 * om * om * (y1 - y0) + 6 * om * uE * (y2 - y1) + 3 * uE * uE * (bk[1] - y2);
          ang = Math.atan2(dvy, dvx); if (i === 0 && uR > 0.84) { var u5 = (uR - 0.84) / 0.16, tgt = fa >= 0 ? -50 * Math.PI / 180 : (180 + 50) * Math.PI / 180, df = ((tgt - ang + 3 * Math.PI) % (2 * Math.PI)) - Math.PI; ang += df * eo(u5); }
          al = i === 0 ? 1 : (uR > .78 ? clamp((1 - uR) / .22, 0, 1) : .92); wA = L.wake.op * .5 * Math.sin(uR * Math.PI) * (i === 0 ? .95 : (sw0.length >= 5 ? .42 : .55)); wW = 178 * rs * L.wake.sx * lerp(.84, .44, uR); wH = 78 * rs * L.wake.sy * thin;
        }
        var wk = wakeImg(); if (wk && wA > 0.01) { c.save(); c.translate(px, py); c.rotate(ang); if (Math.cos(ang) < -0.01) c.scale(1, -1); c.globalAlpha = wA; c.drawImage(wk, -wW * .84, -wH * L.wake.py, wW, wH); c.restore(); }
        swd(c, px, py, ang, rs, al, false);
      }
    }
    /* 3. va chạm xuyên (m4) + tia lửa mảnh tại mũi kiếm */
    for (k = S.imp.length - 1; k >= 0; k--) {
      var im = S.imp[k], age = (G.t - im.t) * 1000; if (age > L.imp.life + L.imp.fo) { S.imp.splice(k, 1); continue; }
      if (!S.IM.impact) continue; var life = L.imp.life, a4 = la(age, { fi: L.imp.fi, fo: L.imp.fo, op: L.imp.op }, life + L.imp.fo), u4 = clamp(age / life, 0, 1), sp = lerp(.84, 1.06, eo(u4)), iW = 148 * rs * L.imp.sx * sp, iH = 142 * rs * L.imp.sy * sp;
      c.save(); c.translate(im.x, im.y); c.rotate(im.a); if (Math.cos(im.a) < -0.01) c.scale(1, -1); c.globalAlpha = a4; c.drawImage(S.IM.impact, -iW * L.imp.px, -iH * L.imp.py, iW, iH);
      var cols = ['#EDE6D2', '#6E9E8F', '#DF5A34', '#EDE6D2', '#C6A15B', '#6E9E8F'], offs = [-13, -6, 2, 11, -2, 7], lens = [24, 30, 28, 22, 20, 17], spd = [1.12, 1.32, 1.26, 1.08, 1.42, 1.22], lf = [115, 135, 125, 110, 100, 105];
      c.lineCap = 'round'; for (var j = 0; j < 6; j++) { if (age < lf[j]) { var us2 = age / lf[j], sr = offs[j] * Math.PI / 180, d1 = (6 + eo(us2) * 34 * spd[j]) * rs, ln = lens[j] * (1 - us2 * .65) * rs; c.globalAlpha = (1 - us2) * .9; c.strokeStyle = cols[j]; c.lineWidth = Math.max(1.1, 1.9 * rs * (1 - us2 * .45)); c.beginPath(); c.moveTo(Math.cos(sr) * d1, Math.sin(sr) * d1); c.lineTo(Math.cos(sr) * (d1 + ln), Math.sin(sr) * (d1 + ln)); c.stroke(); } }
      c.restore();
    }
    c.restore();
  };
})();
