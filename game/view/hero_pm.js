/* Phục Ma (phái quyền, nam): vẽ nhân vật bằng sprite sheet v8. Chỉ ĐỌC trạng thái trận, không đổi hitbox, tốc độ, sát thương, nhịp đánh.
 * Tắt để so với bản cũ: ?pm8=0. Neo chân tại (P.x,P.y). Sheet: nguon/phuc_ma_v8, đóng gói: cong_cu/claude/phuc_ma/dong_goi.py */
(function () {
  'use strict';
  var D = window.PM8_DATA, RS = 120 / 203;/* cao 203 px nguồn -> 120 px trong thế giới, bằng Huyền Mặc */
  var S = { on: !/[?&]pm8=0(&|$)/.test(location.search) && !!D, ok: false, fail: false, img: null, cur: 0, clip: 'idle', i: 0, RS: RS };
  window.PM8 = S;
  var SINK = 3;/* hạ người để đế giày nằm trên mặt bóng, không đứng ở mép trên */
  var st = { k: '', t0: 0, av: 0, hurt: 0, hitT0: -9, mov: false, movT0: -9, brk: 0, brkT0: -9, atk: null, G: null, face: 0 }, bk = {}, nb = 0;
  /* mốc bắt đầu từng khung (ms). Dáng duỗi hết rơi đúng lúc game gây sát thương: A 82, B 77, C 163 ms */
  var TL = {
    attack: { an: 'punch_left', D: 190, m: [[1, 0], [2, 40], [3, 75], [4, 200], [5, 255], [6, 320], [-1, 390]] },
    attack2: { an: 'punch_right', D: 180, m: [[0, 0], [1, 22], [2, 68], [3, 215], [4, 285], [-1, 370]] },
    attack3: { an: 'kick', D: 340, m: [[0, 0], [1, 95], [2, 145], [3, 320], [4, 395], [-1, 480]] }
  };
  S.load = function (pend) {
    if (S.img || !S.on) return; var i = S.img = new Image(), end = function () { if (pend) pend.delete(i); };
    if (pend) pend.add(i); i.onload = function () { S.ok = true; end(); }; i.onerror = function () { S.fail = true; end(); };
    i.src = 'assets_v2/phuc_ma/atlas.webp?v=3012pm14';
  };
  /* khung nướng sẵn đúng cỡ màn hình: thân + viền sáng mảnh để không chìm vào nền tối */
  function bake(n, s, kind) {
    var key = n + '|' + s.toFixed(3) + (kind || ''), b = bk[key]; if (b) return b;
    var r = D.f[n], w = Math.max(2, Math.round(r[2] * s)), h = Math.max(2, Math.round(r[3] * s)), a = document.createElement('canvas'), g;
    a.width = w + 4; a.height = h + 4; g = a.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(S.img, r[0], r[1], r[2], r[3], 2, 2, w, h);
    if (kind === 'w') { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, a.width, a.height); }
    else {
      var e = document.createElement('canvas'), q; e.width = a.width; e.height = a.height; q = e.getContext('2d');
      q.drawImage(a, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#d9b98a'; q.fillRect(0, 0, e.width, e.height);
      g.globalCompositeOperation = 'destination-over'; g.globalAlpha = 0.5; var o = s > 1 ? 2 : 1;
      g.drawImage(e, o, 0); g.drawImage(e, -o, 0); g.drawImage(e, 0, -o); g.drawImage(e, 0, o);
    }
    if (++nb > 150) { bk = {}; nb = 1; } return bk[key] = a;
  }
  /* chỗ đế giày chạm đất của từng khung: [x giữa, y đáy, nửa bề rộng] theo px nguồn, tính từ neo chân */
  var ft = {};
  function feet(n) {
    if (ft[n]) return ft[n]; var r = D.f[n], a = document.createElement('canvas'), g, d, lo = [], mx = 0, x, y, out = [], q = null;
    a.width = r[2]; a.height = r[3]; g = a.getContext('2d'); g.drawImage(S.img, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); d = g.getImageData(0, 0, r[2], r[3]).data;
    for (x = 0; x < r[2]; x++) { for (y = r[3] - 1; y >= 0 && d[(y * r[2] + x) * 4 + 3] < 128; y--); lo[x] = y; if (y > mx) mx = y; }
    for (x = 0; x <= r[2]; x++) {
      if (x < r[2] && lo[x] >= mx - 16) { if (!q) q = { a: x, y: 0 }; q.b = x; q.y = Math.max(q.y, lo[x]); }
      else if (q) { if (q.b - q.a >= 7) out.push([(q.a + q.b) / 2 + r[4], q.y + r[5], (q.b - q.a) / 2]); q = null; }
    }
    return ft[n] = out;
  }
  function byMs(an, ms, loop) {
    var a = D.an[an], T = 0, i; for (i = 0; i < a.ms.length; i++) T += a.ms[i]; ms = loop ? ms % T : Math.min(ms, T - 1);
    for (i = 0; i < a.ms.length; i++) { if (ms < a.ms[i]) return i; ms -= a.ms[i]; } return a.ms.length - 1;
  }
  function set(an, i) { S.clip = an; S.i = i; return D.an[an].f[i]; }
  function atkFrame(ms) {
    var L = TL[st.atk.a], k = st.atk.k, r = null; for (var i = 0; i < L.m.length; i++) if (ms >= L.m[i][1] * k) r = L.m[i][0];
    return r < 0 || r == null ? null : set(L.an, r);
  }
  /* chọn khung cho nhân vật trong trận */
  function pick(an, P, G, fi) {
    if (st.G !== G) { st.G = G; st.atk = null; st.face = 0; st.hitT0 = st.movT0 = st.brkT0 = -9; st.av = st.hurt = st.brk = 0; st.mov = false; }
    var t = G.t, pose = P.attackPose, n;
    if (P.deadAt) return set('death', byMs('death', performance.now() - P.deadAt));
    if (P._xp) { st.atk = null; n = t - P._xp.t0; return n < 0.1 ? set('punch_right', 0) : n < 0.42 ? set('slam', 0) : n < 0.8 ? set('slam', 1) : n < 0.9 ? set('punch_right', 3) : set('punch_right', 4); }/* lấy đà, bước chân trước lên giơ tay, đè chưởng xuống trước lúc bàn tay lớn chạm đất (0,48 s) */
    if (P.av > st.av + 1e-6) {/* vừa bắt đầu một đòn */
      var kick = pose === 'tc_risingkick_c2' || pose === 'tc_sidekick_c1', a = kick ? 'attack3' : /^attack/.test(an) ? an : P.avAnim && TL[P.avAnim] ? P.avAnim : 'attack';
      st.atk = { t0: t, a: a, k: Math.max(0.6, Math.min(2.2, (P.avTotal || 0.2) * 1000 / TL[a].D)) };
    }
    st.av = P.av > 0 ? P.av : 0;
    if (P.hurt > st.hurt + 1e-6 && !st.atk && t - st.hitT0 > 0.4) st.hitT0 = t;/* đang ra đòn mà bị đánh: giữ đòn, chỉ chớp sáng */ st.hurt = P.hurt > 0 ? P.hurt : 0;
    if (P.moving && !st.mov) st.movT0 = t; st.mov = !!P.moving;
    if (P.brakeT > st.brk + 1e-6) st.brkT0 = t; st.brk = P.brakeT > 0 ? P.brakeT : 0;
    if (P.dashT > 0) { st.atk = null; return set('run', 0); }
    if (st.atk) {/* đang chạy thì cắt phần thu tay, chuyển sang chạy ngay khi hết đòn */
      if (P.moving && !(P.av > 0) || an === 'run') { if (t - st.atk.t0 > 0.02) st.atk = null; }
      if (st.atk && (n = atkFrame((t - st.atk.t0) * 1000)) != null) return n; st.atk = null;
    }
    if (P.moving) return t - st.movT0 < 0.1 ? set('run_start', t - st.movT0 < 0.05 ? 1 : 2) : set('run', Math.floor((P.runPh || 0) / 24) % D.an.run.f.length);
    if (t - st.hitT0 < 0.42) return set('hit', byMs('hit', (t - st.hitT0) * 1000));
    if (t - st.brkT0 < 0.29) return set('run_stop', byMs('run_stop', (t - st.brkT0) * 1000));
    return set('idle', byMs('idle', t * 1000, true));
  }
  /* hướng mặt: dừng chạy thì giữ hướng vừa chạy (P.facing của game chỉ đổi khi ra đòn, dùng thẳng sẽ quay ngoắt lúc phanh) */
  function faceOf(an, P, f) {
    var g = f < 0 ? -1 : 1, c;
    if (P.deadAt) return st.face || g; if (P._xp) return st.face = g;
    if (P.dashT > 0) { c = Math.cos(P.dashAng || 0); if (Math.abs(c) > 0.15) st.face = c < 0 ? -1 : 1; }
    else if (st.atk) { if (!st.atk.f) st.atk.f = st.face && P.atkT > 0 && Math.abs(Math.cos(P.atkAng || 0)) <= 0.15 ? st.face : g; st.face = st.atk.f; }
    else if (P.moving) st.face = g;
    return st.face || (st.face = g);
  }
  /* nắm tay của khung đang vẽ, tính theo px thế giới từ chân (cho ánh sáng, hiệu ứng) */
  S.fist = function () { var r = D && D.f[S.cur]; return r && r.length > 6 ? [r[6] * RS, r[7] * RS] : null; };
  S.active = function (HERO, P) { return S.on && !S.fail && !!HERO && HERO.id === 'hero_nam_qy' && !(P && P.form === 'god'); };
  /* main: vẽ nhân vật trong trận; ngoài ra là sảnh, ảnh đại diện, tàn ảnh. Trả false để game dùng cách vẽ cũ. */
  S.draw = function (c, main, an, fi, x, y, f, sc, alpha, hurt, HERO, P, G) {
    if (!S.active(HERO, main ? P : null)) return false; if (!S.ok) { S.load(); return true; }
    var n = main && P && G ? (S.cur = pick(an, P, G, fi)) : an === 'idle' || !G ? D.an.idle.f[byMs('idle', performance.now(), true)] : S.cur;
    if (main && P && G) { f = faceOf(an, P, f); if (P.deadAt) { alpha = 1; hurt = false; } }/* gục: thời gian trận đứng lại nên chớp bất tử bị kẹt, vẽ đặc */
    var r = D.f[n], m = c.getTransform(), dev = Math.hypot(m.a, m.b) || 1, rs = RS * sc / (HERO.SC || 1), s = rs * dev, ga = c.globalAlpha, b;
    if (main && P) y += (P._xLift || 0) + SINK;
    c.save();
    if (main && P) {/* bóng đổ ôm hai bàn chân, luôn nằm dưới đất dù người nhấc lên */
      var lie = S.clip === 'death' && S.i > 2, F = feet(n), dir = f < 0 ? -1 : 1, up = -(P._xLift || 0), k = up > 0 ? Math.max(0.35, 1 - up / 90) : 1;
      var E = function (x, y, a, b, o) { c.fillStyle = 'rgba(0,0,0,' + o * k + ')'; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 6.2832); c.fill(); };
      E(P.x + (lie ? -18 * dir : 0), P.y, lie ? 52 : 34, lie ? 9 : 8, 0.34);/* bóng loang của thân */
      if (!lie) {
        for (var q = 0; q < F.length; q++) { var fx = P.x + F[q][0] * rs * dir, fy = P.y + SINK + F[q][1] * rs, w = F[q][2] * rs; E(fx, fy - 1, w + 4, 4, 0.4); E(fx, fy - 0.6, w + 1.5, 2.4, 0.65); }/* bóng tiếp xúc sát đế */
      }
    }
    if (alpha != null) c.globalAlpha = ga * alpha;
    c.translate(x, y); c.scale(f < 0 ? -1 : 1, 1); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    b = bake(n, s); c.drawImage(b, r[4] * rs - 2 / dev, r[5] * rs - 2 / dev, b.width / dev, b.height / dev);
    if (hurt) { c.globalAlpha *= 0.28; b = bake(n, s, 'w'); c.drawImage(b, r[4] * rs - 2 / dev, r[5] * rs - 2 / dev, b.width / dev, b.height / dev); }
    c.restore(); return true;
  };
})();
