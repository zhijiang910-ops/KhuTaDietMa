/* Phục Ma (phái quyền, nam): vẽ nhân vật bằng sprite sheet v8. Chỉ ĐỌC trạng thái trận, không đổi hitbox, tốc độ, sát thương, nhịp đánh.
 * Tắt để so với bản cũ: ?pm8=0. Neo chân tại (P.x,P.y). Khung đeo găng + hiệu ứng đấm A, B: nguon/phuc_ma_v8/bo_gang, đóng gói: cong_cu/claude/phuc_ma/dong_goi_gang.py */
(function () {
  'use strict';
  var D = window.PM8_DATA, RS = 120 / 203;/* cao 203 px nguồn -> 120 px trong thế giới, bằng Huyền Mặc */
  var S = { on: !/[?&]pm8=0(&|$)/.test(location.search) && !!D, ok: false, fail: false, img: null, cur: 0, clip: 'idle', i: 0, RS: RS };
  window.PM8 = S;
  /* ?vfxcu=1: xem đòn A, B, C bằng hình hiệu ứng bản cũ để so. Mặc định dùng bản mới */
  var CU = /[?&]vfxcu=1(&|$)/.test(location.search) && D && D.cu; if (CU) { D.v = CU.v; D.va = CU.va; D.vb = CU.vb; D.vc = CU.vc; }
  var SINK = 3;/* hạ người để đế giày nằm trên mặt bóng, không đứng ở mép trên */
  var st = { k: '', t0: 0, av: 0, hurt: 0, hitT0: -9, mov: false, movT0: -9, brk: 0, brkT0: -9, atk: null, G: null, face: 0 }, bk = {}, nb = 0;
  /* mốc bắt đầu từng khung (ms). Dáng duỗi hết hiện trước lúc game gây sát thương (A 82, B 77, C 163 ms) một khung */
  var TL = {
    attack: { an: 'punch_left', D: 190, m: [[0, 0], [1, 60], [0, 235], [-1, 310]] },
    attack2: { an: 'punch_right', D: 180, m: [[0, 0], [1, 55], [0, 245], [-1, 320]] },
    attack3: { an: 'kick', D: 340, m: [[0, 0], [1, 125], [2, 335], [-1, 430]] }
  };
  S.load = function (pend) {
    if (S.img || !S.on) return; var i = S.img = new Image(), end = function () { if (pend) pend.delete(i); };
    if (pend) pend.add(i); i.onload = function () { S.ok = true; end(); }; var tr = 0; i.onerror = function () { if (tr++ < 3) setTimeout(function () { i.src = 'assets_v2/phuc_ma/atlas.webp?v=3112pq2&r=' + tr; }, 500 * tr); else { S.fail = true; end(); } };/* mạng chập chờn: thử lại 3 lần rồi mới dùng hình cũ */ S.t0 = Date.now();
    i.src = 'assets_v2/phuc_ma/atlas.webp?v=3112pq2';
    var v = S.vimg = new Image(), vend = function () { if (pend) pend.delete(v); }; if (pend) pend.add(v);
    v.onload = function () { S.vok = true; vend(); }; v.onerror = vend; v.src = 'assets_v2/phuc_ma/vfx_abc' + (CU ? '_cu' : '') + '.webp?v=3112pm1';
    var w = S.ximg = new Image(), wend = function () { if (pend) pend.delete(w); }; if (pend) pend.add(w); w.onload = function () { S.xok = true; wend(); }; w.onerror = wend; w.src = 'assets_v2/phuc_ma/vfx_x.webp?v=3112pm1';
    var g = S.gimg = new Image(), gend = function () { if (pend) pend.delete(g); }; if (pend) pend.add(g); g.onload = function () { S.gok = true; gend(); }; g.onerror = gend; g.src = 'assets_v2/phuc_ma/vfx_x_dat.webp?v=3112pm1';
    var h = S.himg = new Image(), hend = function () { if (pend) pend.delete(h); }; if (pend) pend.add(h); h.onload = function () { S.hok = true; hend(); }; h.onerror = hend; h.src = 'assets_v2/phuc_ma/vfx_q.webp?v=2';
    var u = S.cimg = new Image(), uend = function () { if (pend) pend.delete(u); }; if (pend) pend.add(u); u.onload = function () { S.cok = true; uend(); }; u.onerror = uend; u.src = 'assets_v2/phuc_ma/vfx_c.webp?v=1';
    var m1 = S.mimg = new Image(), md = function () { if (pend) pend.delete(m1); }; if (pend) pend.add(m1); m1.onload = function () { S.mok = true; md(); }; m1.onerror = md; m1.src = 'assets_v2/phuc_ma/vfx_f_moc.webp?v=4';
    var m2 = S.gimg = new Image(), mh = function () { if (pend) pend.delete(m2); }; if (pend) pend.add(m2); m2.onload = function () { S.gok = true; mh(); }; m2.onerror = mh; m2.src = 'assets_v2/phuc_ma/vfx_f_ho.webp?v=1';
    var m3 = S.kimg = new Image(), mk = function () { if (pend) pend.delete(m3); }; if (pend) pend.add(m3); m3.onload = function () { S.kok = true; mk(); }; m3.onerror = mk; m3.src = 'assets_v2/phuc_ma/vfx_f_quyen.webp?v=2';
    var f1 = S.fimg = new Image(), fend = function () { if (pend) pend.delete(f1); }; if (pend) pend.add(f1); f1.onload = function () { S.fok = true; fend(); }; f1.onerror = fend; f1.src = 'assets_v2/phuc_ma/vfx_f.webp?v=11';
    var z1 = S.zimg = new Image(), zend = function () { if (pend) pend.delete(z1); }; if (pend) pend.add(z1); z1.onload = function () { S.zok = true; zend(); }; z1.onerror = zend; z1.src = 'assets_v2/phuc_ma/vfx_c_dat.webp?v=2';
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
  /* hiệu ứng đấm A (hai vòng ôm tay), B (đấm lửa), đá C (hổ lửa): gắn vào đầu nắm đấm, mũi bàn chân lúc duỗi hết, đứng yên tại đó rồi tan. Lớp 0 sau người, lớp 1 trước người */
  var VT = { attack: ['va', [0, 8, 18, 95, 160, 215], 270], attack2: ['vb', [0, 8, 18, 115, 180, 232], 285], attack3: ['vc', [0, 10, 26, 145, 205, 262], 315, 19], hit: ['vd', [0, 8, 18, 85, 140, 182], 210] };
  /* chưởng trời X: bàn tay hiện trên cao (0,14 s), giáng xuống chạm đất đúng lúc game gây sát thương (0,48 s), đè, vỡ tàn lửa. Neo giữa lòng bàn tay vào điểm chạm.
   * Trả false khi không phải Phục Ma nam hoặc ảnh chưa tải để game vẽ bàn tay cũ. */
  var XT = [0, 0.32, 0.48, 0.60, 0.80, 0.93], XE = 1.08, XW = 275;
  /* quái đứng sát: dời hình (tay + hố) ra xa người tối đa 62 px để không che nhân vật; vùng sát thương giữ nguyên */
  S.palmDx = function (HERO, P, x) { if (!S.xok || CU || !S.active(HERO, P)) return 0; var d = x - P.x; return Math.max(0, Math.min(62, 150 - Math.abs(d))) * (Math.abs(d) < 8 ? (P.facing < 0 ? -1 : 1) : d < 0 ? -1 : 1); };
  S.palm = function (c, HERO, P, t, x, y) {
    if (!S.xok || CU || !S.active(HERO, P)) return false; if (t < 0.14 || t >= XE) return true;
    var j = 0, up = 0, k = 1, a = 1, u; while (j < 5 && t >= XT[j + 1]) j++;
    if (t < 0.32) { u = (t - 0.14) / 0.18; a = u; up = 128 + 26 * (1 - u); k = 0.80 + 0.05 * u; }
    else if (t < 0.48) { u = (t - 0.32) / 0.16; u = u * u; up = 128 * (1 - u); k = 0.85 + 0.23 * u; }
    else if (t < 0.60) { u = (t - 0.48) / 0.12; k = 1.08 - 0.08 * u; }
    if (t > XE - 0.12) a = (XE - t) / 0.12;
    c.save(); c.translate(x, y - up); c.scale(k, k); c.globalAlpha *= a; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(S.ximg, j % 3 * 512, (j / 3 | 0) * 512, 512, 512, -XW * 0.5, -XW * 0.62, XW, XW); c.restore();
    var q = S.last; if (q && t > 0.3) { c.save(); c.setTransform(q.m); c.globalAlpha = q.a; c.imageSmoothingEnabled = true; c.drawImage(q.b, q.x, q.y, q.w, q.h); c.restore(); }/* người đứng trước bàn tay, không bao giờ bị che */
    return true;
  };
  /* vết tay hổ cháy dưới đất: 4 khung nguội dần, chuyển mượt sang nhau; đầu ngón giữa trùng đầu ngón bàn tay. Trả false nếu ảnh chưa có để dùng hố cũ */
  var GT = [0.48, 0.62, 2.3, 4.3], GE = 4.9;
  S.scar = function (c, HERO, P, t, x, y) {
    if (!S.gok || !S.xok || CU || !S.active(HERO, P)) return false; if (t < GT[0] || t >= GE) return true;
    var j = 0, k = 0.55 * 768 / 640, a = t > GE - 0.5 ? (GE - t) / 0.5 : 1, u, z = 0.9 + 0.1 * Math.min(1, (t - GT[0]) / 0.09); while (j < 3 && t >= GT[j + 1]) j++;
    var ve = function (i, al) { c.globalAlpha = al; c.drawImage(S.gimg, i % 2 * 640, (i >> 1) * 427, 640, 427, -321 * k, -321 * k, 640 * k, 427 * k); };
    c.save(); c.translate(x, y + 88 * 0.98); c.scale(z, z); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium';
    u = j < 3 ? Math.max(0, (t - GT[j]) / (GT[j + 1] - GT[j]) * 1.6 - 0.6) : 0; if (j === 1 || j === 2) u = Math.max(0, Math.min(1, u + 0.16 * Math.sin(t * 9) * (j === 2 ? 1 - u : 1)));/* than còn cháy: sáng tối phập phồng */ ve(j, a); if (u > 0) ve(j + 1, a * u); c.restore(); return true;
  };
  S.vx = [];
  S.vfx = function (HERO, P) { return !!S.vok && S.active(HERO, P); };
  /* tia trúng đòn đặt giữa thân quái; trả false nếu không phải Phục Ma nam để game dùng tia cũ */
  S.hit = function (HERO, P, G, x, y, f, sc) { if (CU || !S.vfx(HERO, P)) return false; if (st.atk && st.atk.a === 'attack3') return true;/* đòn đá: hổ đã có chùm nổ ở miệng */ S.vx.push({ G: G, a: 'hit', t0: G.t, x: x, y: y, d: f < 0 ? -1 : 1, sc: sc || 1 }); return true; };
  function vdraw(c, G, k) {
    for (var i = S.vx.length; i--;) {
      var e = S.vx[i], ms = (G.t - e.t0) * 1000, T = VT[e.a], j = 0, r;
      if (e.G !== G || ms < 0 || ms >= T[2]) { S.vx.splice(i, 1); continue; }
      if (S.fok && !CU && (e.a === 'attack' || e.a === 'attack2')) {/* A, B: quyền nhỏ bật khỏi găng, cùng hình với chiêu F nhưng ngắn (tầm 80 px). A thẳng, B vòng */
        if (k) { var o = ms < 25 ? 0 : ms < 125 ? 1 : 2, h = 0.205 * (o === 1 ? 1.08 - 0.08 * Math.min(1, (ms - 25) / 40) : 1); if (ms >= 225) continue;
          c.save(); c.translate(e.x - 4 * e.d, e.y); c.scale(e.d, 1); c.globalAlpha *= 0.94 * (o === 2 ? 1 - (ms - 125) / 100 : 1); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
          c.drawImage(S.fimg, o * 512, e.a === 'attack' ? 0 : 512, 512, 512, -50 * h, -256 * h, 512 * h, 512 * h); c.restore(); } continue; }
      if (S.fok && !CU && e.a === 'attack3' && !k && ms < 260) {/* C: hai dải xanh ngọc mảnh trôi sau đuôi hổ */
        c.save(); c.translate(e.x + 19 * e.d * Math.min(1, ms / 170), e.y); c.scale(e.d, 1); c.globalAlpha *= 0.85 * Math.min(1, ms / 40) * Math.min(1, (260 - ms) / 110);
        c.drawImage(S.fimg, 1116, 808, 170, 42, -78 - ms * 0.05, 16, 74, 18); c.rotate(0.12); c.scale(1, -1); c.drawImage(S.fimg, 1116, 808, 170, 42, -62 - ms * 0.05, 14, 60, 15); c.restore(); }
      while (j < T[1].length - 1 && ms >= T[1][j + 1]) j++;
      r = D.v[D[T[0]][j][k]]; if (!r) continue;
      var s = RS / D.vk, q = T[2] - ms, z = e.sc || 1, u; c.save();
      if (T[3]) { u = ms < 30 ? ms / 30 : 1; z *= ms < 30 ? 0.72 + 0.44 * u * (2 - u) : 1 + 0.16 * Math.pow(Math.max(0, 1 - (ms - 30) / 110), 2); }/* đòn đá: hổ phóng từ bàn chân ra, phồng 16% đúng lúc trúng rồi co về */
      c.translate(e.x + (T[3] ? T[3] * e.d * (1 - Math.pow(1 - Math.min(1, ms / 170), 3)) : 0), e.y); c.scale(e.d * z, z); if (q < 45) c.globalAlpha *= q / 45;
      c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; c.drawImage(S.vimg, r[0], r[1], r[2], r[3], r[4] * s, r[5] * s, r[2] * s, r[3] * s); c.restore();
    }
  }
  /* Q Phục Ma Niệm Châu: vòng tràng hạt. Khung 1-4 xoáy, 5-6 đứt dây. truoc=0 vẽ nửa sau (dưới quái), 1 vẽ nửa trước (đè quái) nên quái nằm lọt trong vòng */
  S.hat = function (c, z, x, y, truoc) {
    if (!S.hok) return; var t = z.t, W = 212, i, k = z.co ? z.co(t) : 1, g = Math.min(1, Math.max(0, (k - 0.46) / 0.45)), a = 1 - g * (truoc ? 0.2 : 0.38),/* nhỏ thì rõ như chuỗi hạt trên cổ tay, to ra mới nhạt */ v = t - z.vo;
    if (v < 0) i = Math.floor(t * 22) % 4; else {/* đứt dây rồi nổ: chớp, vòng lửa bung, hạt và tàn lửa tản */ i = v < 0.07 ? 6 : v < 0.18 ? 7 : 8; a = v < 0.18 ? 1 : 0.95 * Math.max(0, 1 - Math.max(0, v - 0.26) / 0.18); }
    var w = W * k; y -= 20 + 32 * (1 - Math.min(1, t / (z.bay || 0.34)));/* rời cổ tay rồi hạ xuống */ if (!truoc) { c.save(); c.globalAlpha *= 0.26 * a; c.fillStyle = '#000'; c.beginPath(); c.ellipse(x, y + 10 + 14 * k, w * 0.38, w * 0.15, 0, 0, 6.3); c.fill(); c.restore(); }
    c.save(); c.globalAlpha *= a; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(S.himg, i % 3 * 384, (i / 3 | 0) * 384 + (truoc ? 192 : 0), 384, 192, x - w / 2, truoc ? y : y - w / 2, w, w / 2); c.restore();
  };
  /* C phi cước: luồng lửa ôm bàn chân lúc bay (đuôi sau người, mũi khí trước bàn chân) */
  function luong(c, rs, truoc, G, P) {
    if (!S.cok || S.clip !== 'bay' || S.i !== 1 || !P._pc || G.t - P._pc.t0 > 0.09 + P._pc.T) return; var i = Math.floor(G.t * 24) % 3, k = 0.72 * rs, x = truoc ? 392 : 0, r = D.f[S.cur];
    c.save(); c.translate((r[6] + 14) * rs, (r[7] - 2) * rs); c.rotate(P._pc.ng || 0); c.drawImage(S.cimg, i * 512 + x, 0, 512 - x, 240, (x - 465) * k, -120 * k, (512 - x) * k, 240 * k); c.restore();
  }
  /* C cú đá trúng: chớp, vòng khí bung, tàn */
  S.daNo = function (c, z) {
    if (!S.cok) return; var t = z.t, i = t < 0.05 ? 0 : t < 0.17 ? 1 : 2, k = 0.36 * (i === 1 ? 0.92 + 0.08 * Math.min(1, (t - 0.05) / 0.06) : 1);
    c.save(); c.translate(z.x, z.y); c.scale(z.f * k, k); if (i === 2) c.globalAlpha *= Math.max(0, 1 - Math.max(0, t - 0.2) / 0.13); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(S.cimg, i * 512, 240, 512, 450, -195, -225, 512, 450); c.restore();
  };
  /* C dậm chân: vòng lửa dưới đất hút vào tâm rồi vết nứt nguội dần */
  var DT = [0, 0.07, 0.16, 0.25, 0.35, 0.46], DK = [0.9, 0.98, 0.9, 0.74, 0.9, 0.9];
  S.damDat = function (c, z) {
    if (!S.cok) return; var t = z.t, i = 0, k = 0.92; while (i < 5 && t >= DT[i + 1]) i++;
    var u = i < 5 ? (t - DT[i]) / (DT[i + 1] - DT[i]) : 1, n = DK[Math.min(5, i + 1)]; k *= i > 0 && i < 4 ? DK[i] + (Math.min(DK[i], n) - DK[i]) * u : DK[i];
    var g0 = c.globalAlpha; c.save(); c.translate(z.x, z.y); c.scale(z.f, 1); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (S.zok) {/* đất cháy nứt nằm dưới lửa, còn lại lâu hơn lửa */ var b = 0.55 + 0.35 * Math.min(1, t / 0.1); c.globalAlpha = g0 * Math.min(1, t / 0.06) * Math.max(0, 1 - Math.max(0, t - 1.5) / 0.9); c.drawImage(S.zimg, -256 * b, -155 * b, 512 * b, 310 * b); }
    c.globalCompositeOperation = 'lighter'; var L = t < 0.46 ? 1 : Math.max(0, 1 - (t - 0.46) / 0.7);
    if (L > 0) { c.save(); c.scale(1, 0.56); c.globalAlpha = g0 * 0.34 * L; var q = c.createRadialGradient(0, 0, 10, 0, 0, 250); q.addColorStop(0, '#ff9a3c'); q.addColorStop(0.45, 'rgba(210,92,24,.55)'); q.addColorStop(1, 'rgba(120,40,8,0)'); c.fillStyle = q; c.beginPath(); c.arc(0, 0, 250, 0, 6.3); c.fill(); c.restore(); }/* lửa hắt sáng xuống đất */
    var ve = function (im, i, k, ky, dy, a) { c.globalAlpha = g0 * a; c.drawImage(im, i % 3 * 512, i < 3 ? 690 : 1000, 512, 310, -256 * k, -155 * k * ky + dy, 512 * k, 310 * k * ky); };
    ve(S.cimg, 5, 0.9, 1, 0, (t < 0.46 ? 1 : 0.9) * Math.max(0, 1 - Math.max(0, t - 0.7) / 0.7));/* vết nứt cháy suốt, trùng khít rãnh đen bên dưới */
    if (i === 0 || i === 4) ve(S.cimg, i, 0.6, 1, 0, 0.75);
    else if (i < 4) {/* vòng xoáy: nhỏ, dẹt sát đất, có vệt sém đen ngay dưới lửa */
      if (!S.sem) { var m = S.sem = document.createElement('canvas'), g; m.width = 1536; m.height = 1310; g = m.getContext('2d'); g.drawImage(S.cimg, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#160a05'; g.fillRect(0, 0, 1536, 1310); }
      k *= 0.8; c.globalCompositeOperation = 'source-over'; ve(S.sem, i, k * 1.03, 0.86, 3, 0.75); c.globalCompositeOperation = 'lighter'; ve(S.cimg, i, k, 0.86, 0, 0.6);
    }
    c.restore();
  };
  /* chuỗi hạt còn đeo ở cổ tay lúc lấy đà: truoc=0 nửa vòng sau cánh tay, 1 nửa vòng trước */
  function deo(c, rs, truoc) { if (!S.hok || S.clip !== 'nem' || S.i) return; var w = 62 * rs; c.save(); c.translate(-50 * rs, -110 * rs); c.rotate(-0.12); c.drawImage(S.himg, 0, truoc ? 192 : 0, 384, 192, -w / 2, truoc ? 0 : -w / 2, w, w / 2); c.restore(); }
  S.front = function (c, G) { if (S.vx.length && S.vok) vdraw(c, G, 1); };/* lớp trước vẽ sau mọi quái (index.html gọi trước drawFx) để quái đứng sát không che */
  /* F Liên Hoàn Phục Ma Quyền: a lấy đà, b nhịp mỗi cú, n số cú; f khung từng cú (số âm: mượn cú đấm vươn của đòn thường) */
  var LH = S.LH = { a: 0.09, b: 0.082, n: 10, e: 1.43, f: [1, 4, 1, 2, -2, 3, 1, -1, 1, 2] };
  /* F: bão nắm đấm theo từng cú, rồi cú móc kéo cột lửa lên. Vẽ trên quái, sau đó vẽ lại người lên trên cùng nên không bao giờ che nhân vật */
var LC = [4, -34, 28, -14, 36, -38, 16, -28, 34, 0];/* mỗi quyền xòe một góc, luôn từ găng ra */
  /* một quyền = 3 khung vẽ (bật ra, chạm, tan), gốc lửa dính đúng đầu găng của khung đang đấm. Xen kẽ đấm thẳng (hàng 1) và đấm vòng (hàng 2, lật trên dưới cho đỡ lặp) */
  var QCU = /[?&]fcu=1/.test(location.search), KQ = [0, 0.01, 0.024, 0.072, 0.072, 0.145], KN = [0, 0.008, 0.02, 0.036, 0.084, 0.165], QT = 0.165;/* ?fcu=1: xem lại bản nắm đấm lửa cũ */
  /* một cú đấm: lửa kéo dọc cánh tay về nắm đấm, nén trước mặt găng, nổ gai, tan. (x,y) = mặt trước nắm đấm, ng = góc cánh tay, M = mốc 5 khung, lat = lật trên dưới cho đỡ lặp */
  function dam(c, u, x, y, d, ng, k, M, lat, cat) {/* cat: chỉ phần từ cẳng tay ra trước */
    var n = 0; if (u < 0 || u >= M[5]) return; while (n < 4 && u >= M[n + 1]) n++; if (M[n + 1] === M[n]) n++;
    var h = (u - M[n]) / (M[n + 1] - M[n]); var toi = n < 2 ? 0 : n === 2 ? 5 * h : n === 3 ? 5 + 9 * h : 10 + 8 * h, ky = 1; if (n === 3) { k *= 0.86 + 0.2 * Math.sqrt(h); ky = 0.84; }/* lực lao tới trước, chùm gai dẹt lại theo hướng đấm */
    c.save(); c.translate(x, y); c.scale(d, 1); c.rotate(ng); if (cat) { c.beginPath(); c.rect(-27, -200, 400, 400); c.clip(); } c.translate(toi, 0); c.scale(1, lat * ky); if (n === 4) c.globalAlpha *= 1 - h * h;
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(S.kimg, n % 3 * 440, (n / 3 | 0) * 340, 440, 340, -292 * k, -172 * k, 440 * k, 340 * k); c.restore();
  }
  function quyen(c, i, u, x, y, d, cat) {
    var f = LH.f[i], A = f === -1 ? D.an.punch_left.f[1] : f === -2 ? D.an.punch_right.f[1] : D.an.lien.f[f], r = D.f[A], hx = (r[6] || 74) * RS, hy = (r[7] || -112) * RS;
    if (S.kok && !QCU) {/* nhịp nhẹ, nhẹ, NẶNG: cú nhẹ chỉ nén rồi tan, cú thứ 3, 6 nổ gai, cú cuối nổ to nhất */
      var het = i === LH.n - 1, nang = het || i === 2 || i === 5, gt = Math.max(-0.22, Math.min(0.26, Math.atan2(hy + 70, hx - 4) * 0.6));
      dam(c, u, x + d * (hx + 1), y + hy, d, gt, het ? 0.54 : nang ? 0.43 : [0.33, 0.36, 0, 0.34, 0.38, 0, 0.35, 0.33, 0.37][i], nang ? KN : KQ, i % 2 ? -1 : 1, cat); return;
    }
    var vong = i % 3 === 2, lat = i % 2 ? -1 : 1, j = u < 0.028 ? 0 : u < 0.092 ? 1 : 2, g = Math.max(0, (u - 0.092) / 0.078), k = (vong ? 0.27 : 0.31) * (92 - hx > 0 ? 1 + (92 - hx) / 150 : 1) * (i === LH.n - 1 ? 1.15 : 1);
    if (j === 1) k *= 1.07 - 0.07 * Math.min(1, (u - 0.028) / 0.03);
    c.save(); c.translate(x + d * (hx - 5), y + hy); c.scale(d, 1); c.rotate((LC[i] + (hy + 66) * 0.2) / 150); if (vong) c.scale(1, lat); c.globalAlpha *= 0.94 * (1 - g);
    c.drawImage(S.fimg, j * 512, vong ? 512 : 0, 512, 512, -50 * k, -256 * k, 512 * k, 512 * k); c.restore();
  }
  /* cú móc = 12 khung vẽ: 0-2 vệt lửa do nắm tay kéo lên (vfx_f_moc, MN = đầu ngọn từng ô, dính nắm tay), 3-6 hổ mọc và gầm, 7-11 tan chậm từ đầu xuống đuôi (vfx_f_ho, thân đi qua nắm tay ở GX,GY) */
  var MN = [[124, 292], [245, 268], [365, 114]], GX = 204, GY = 154;
  var MT = [0, 0.03, 0.06, 0.095, 0.13, 0.17, 0.3, 0.43, 0.58, 0.75, 0.95, 1.16, 1.36];
  S.lienVe = function (c, G, P, HERO, tren) {/* tren: lượt vẽ trên lớp số sát thương, chỉ dành cho mãnh hổ */
    var q = P && P._pc; if (!S.fok || !q || !q.lien || q.huy || P.deadAt || !S.active(HERO, P)) return; var n = G.t - q.t0 - LH.a, T = LH.b * LH.n, d = q.f, i, k, u, x = P.x, y = P.y + SINK, W, a;
    if (n < 0 || n > T + 1.42 || (tren ? n < T : n > T + 0.2)) return; c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (n < T + (tren ? 0 : 0.2)) { if (P.dashT > 0) { c.restore(); return; }/* mỗi cú đấm một quyền: phóng từ nắm tay, hết tầm thì mờ, cú sau nối vào ở độ cao khác */
      for (i = 0; i < LH.n; i++) { u = n - i * LH.b; if (u < 0 || u >= QT) continue; quyen(c, i, u, x, y, d); }
    }
    if (tren) {/* cú móc, 9 khung vẽ: vệt lửa kéo lên theo chữ J, mọc đầu hổ đúng lúc trúng đòn (T + 0,17), gầm, rồi tan từ đầu xuống đuôi */
      u = n - T - 0.05; if (u < 0 || u >= MT[12] || !S.mok || !S.gok) { c.restore(); return; } i = 0; while (u >= MT[i + 1]) i++;
      if (u < 0.37 || !q.mx) {/* gốc lửa dính nắm tay: từ hông theo tay lên quá đầu, giữ ở găng tới hết dáng móc; thu tay rồi thì hổ tan tại chỗ */
        var v7 = D.f[S.cur]; if (S.clip === 'moc' && v7.length > 6) { q.mx = x + d * v7[6] * RS; q.my = y + (v7[7] - 26) * RS + (P._xLift || 0); } else if (!q.mx) { q.mx = x + d * 40; q.my = y - 50; } }
      var g0 = c.globalAlpha, h9 = (u - MT[i]) / (MT[i + 1] - MT[i]);
      c.translate(q.mx, q.my); c.scale(d, 1);
      if (i < 3) {/* vệt lửa: đầu ngọn nằm đúng nắm tay */ c.rotate(-0.42); c.globalAlpha = g0 * 0.94; c.drawImage(S.mimg, i * 418, 0, 418, 418, -MN[i][0] * 0.46, -MN[i][1] * 0.46, 418 * 0.46, 418 * 0.46); }
      else {
        k = 0.46; if (i === 5) k *= 1 + 0.06 * Math.max(0, 1 - (u - MT[5]) / 0.07);/* gầm: nảy nhẹ rồi về cỡ */
        var ve = function (j, al) { if (al > 0.01) { c.globalAlpha = g0 * 0.94 * al; c.drawImage(S.gimg, j % 3 * 418, (j / 3 | 0) * 418, 418, 418, -GX * k, -GY * k, 418 * k, 418 * k); } };
        var tr = i >= 6 ? Math.max(0, (h9 - 0.55) / 0.45) : 0;/* đoạn tan: khung sau hiện dần lên khung trước cho mượt */
        ve(i - 3, i === 11 ? 1 - h9 : 1 - tr * tr); if (i >= 6 && i < 11) ve(i - 2, tr);
      } }
    c.restore(); var h = S.last; if (h) { c.save(); c.setTransform(h.m); c.globalAlpha = h.a; c.imageSmoothingEnabled = true; c.drawImage(h.b, h.x, h.y, h.w, h.h); c.restore(); }
    if (!tren && S.kok && !QCU && !(P.dashT > 0)) { i = Math.floor(n / LH.b); if (i >= 0 && i < LH.n) quyen(c, i, n - i * LH.b, x, y, d, 1); }/* đuôi lửa nằm sau người, từ cẳng tay ra trước thì bọc ngoài tay */
  };
  function q0(q, P) { return q.dam ? (P.moving ? 0.38 : 0.5) : 0.23 + q.T + (P.moving ? 0.04 : 0.15); }
  /* chọn khung cho nhân vật trong trận */
  function pick(an, P, G, fi) {
    if (st.G !== G) { st.G = G; S.vx = S.vx.filter(function (e) { return e.G === G; }); st.atk = null; st.face = 0; st.hitT0 = st.movT0 = st.brkT0 = -9; st.av = st.hurt = st.brk = 0; st.mov = false; }
    var t = G.t, pose = P.attackPose, n;
    if (P.deadAt) return set('death', byMs('death', performance.now() - P.deadAt));
    if (P._xp) { st.atk = null; n = t - P._xp.t0; S.vx = []; return n < 0.42 ? set('slam', 0) : n < 0.85 ? set('slam', 1) : set('idle', 3); }/* giơ tay, đè chưởng xuống trước lúc bàn tay lớn chạm đất (0,48 s) */
    n = P._nem ? t - P._nem.t0 : 9; if (n >= 0 && n < (P.moving ? 0.3 : 0.42) && !(P.dashT > 0)) { st.atk = null; st.av = P.av > 0 ? P.av : 0; st.mov = !!P.moving; st.movT0 = -9; st.hurt = P.hurt; st.face = P._nem.f; return set('nem', n < 0.13 ? 0 : n < 0.3 ? 1 : 2); }/* Q: lấy đà, ném, thu */
    var q = P._pc; n = q ? t - q.t0 : 9;/* C: bật nhảy, bay đá, đáp · nhịp 2: nhấc chân, dậm, dậy */
    if (q && q.lien && n >= 0 && n < LH.e && !(P.dashT > 0) && !q.huy) {/* F: loạt đấm rồi móc ngược */
      st.atk = null; st.av = P.av > 0 ? P.av : 0; st.mov = !!P.moving; st.movT0 = -9; st.hurt = P.hurt; st.face = q.f; var j = Math.floor((n - LH.a) / LH.b);
      if (n < LH.a) return set('lien', 0); if (j < LH.n) { S.lk = j; var F0 = LH.f[j]; return F0 < 0 ? set(F0 === -1 ? 'punch_left' : 'punch_right', 1) : set('lien', F0); }
      n -= LH.a + LH.b * LH.n; S.lk = n < 0.17 ? -1 : 99; return set('moc', n < 0.045 ? 0 : n < 0.115 ? 1 : n < 0.145 ? 2 : n < 0.17 ? 3 : n < 0.42 ? 4 : 5);/* 6 dáng móc: chùng gối, thấp nhất, đạp chân, vọt, đỉnh, đáp */
    } else S.lk = -1;
    if (q && !q.lien && n >= 0 && n < q0(q, P) && !(P.dashT > 0)) { st.atk = null; st.av = P.av > 0 ? P.av : 0; st.mov = !!P.moving; st.movT0 = -9; st.hurt = P.hurt; st.face = q.f; return q.dam ? set('dam', n < 0.09 ? 0 : n < 0.14 ? 1 : n < 0.38 ? 2 : 3) : set('bay', n < 0.07 ? 0 : n < 0.16 + q.T ? 1 : n < 0.23 + q.T ? 2 : 3); }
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
    if (P.moving) return set('run', Math.floor((P.runPh || 0) / 24) % D.an.run.f.length);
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
  /* đang ra đòn: vẽ người sau quái đứng cùng hàng để nắm đấm, bàn chân nằm trước thân quái */
  S.reach = function (HERO, P) { return S.ok && !!st.atk && !P.deadAt && S.active(HERO, P) ? 22 : 0; };
  /* nắm tay của khung đang vẽ, tính theo px thế giới từ chân (cho ánh sáng, hiệu ứng) */
  S.fist = function () { var r = D && D.f[S.cur]; return r && r.length > 6 ? [r[6] * RS, r[7] * RS] : null; };
  S.active = function (HERO, P) { return S.on && !S.fail && !!HERO && HERO.id === 'hero_nam_qy' && !(P && P.form === 'god'); };
  /* main: vẽ nhân vật trong trận; ngoài ra là sảnh, ảnh đại diện, tàn ảnh. Trả false để game dùng cách vẽ cũ. */
  S.draw = function (c, main, an, fi, x, y, f, sc, alpha, hurt, HERO, P, G) {
    if (!S.active(HERO, main ? P : null)) return false; if (!S.ok) { S.load(); return Date.now() - S.t0 < 2500; }/* quá 2,5 giây chưa có ảnh thì tạm vẽ hình cũ, không để nhân vật tàng hình */
    var n = main && P && G ? (S.cur = pick(an, P, G, fi)) : an === 'idle' || !G ? D.an.idle.f[byMs('idle', performance.now(), true)] : S.cur;
    if (main && P && G) { f = faceOf(an, P, f); if (P.deadAt) { alpha = 1; hurt = false; } }/* gục: thời gian trận đứng lại nên chớp bất tử bị kẹt, vẽ đặc */
    var r = D.f[n], m = c.getTransform(), dev = Math.hypot(m.a, m.b) || 1, rs = RS * sc / (HERO.SC || 1), s = rs * dev, ga = c.globalAlpha, b;
    if (main && P) y += (P._xLift || 0) + SINK;
    if (main && P && G && st.atk && S.vok && !st.atk.v && VT[st.atk.a] && r.length > 6) { st.atk.v = 1; S.vx.push({ G: G, a: st.atk.a, t0: G.t, x: x + r[6] * rs * (f < 0 ? -1 : 1), y: y + r[7] * rs, d: f < 0 ? -1 : 1 }); }
    c.save();
    if (main && P) {/* bóng đổ ôm hai bàn chân, luôn nằm dưới đất dù người nhấc lên */
      var lie = S.clip === 'death' && S.i > 0, F = feet(n), dir = f < 0 ? -1 : 1, up = -(P._xLift || 0), k = up > 0 ? Math.max(0.35, 1 - up / 90) : 1; if (G && P._pc && P._pc.dam && G.t - P._pc.t0 > 0.13 && G.t - P._pc.t0 < 0.9) k *= 0.2;/* đứng giữa lửa: bóng đen làm ám xanh */
      var E = function (x, y, a, b, o) { c.fillStyle = 'rgba(0,0,0,' + o * k + ')'; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 6.2832); c.fill(); };
      E(P.x + (lie ? -18 * dir : 0), P.y, lie ? 52 : 34, lie ? 9 : 8, 0.34);/* bóng loang của thân */
      if (!lie) {
        for (var q = 0; q < F.length; q++) { var fx = P.x + F[q][0] * rs * dir, fy = P.y + SINK + F[q][1] * rs, w = F[q][2] * rs; E(fx, fy - 1, w + 4, 4, 0.4); E(fx, fy - 0.6, w + 1.5, 2.4, 0.65); }/* bóng tiếp xúc sát đế */
      }
    }
    if (alpha != null) c.globalAlpha = ga * alpha;
    if (main && G && S.vok) { c.save(); if (S.base) c.setTransform(S.base); vdraw(c, G, 0); c.restore(); }/* lớp sau dùng hệ tọa độ chưa nghiêng theo dáng, nếu không sẽ lệch lớp trước thành hình kép */
    c.translate(x, y); c.scale(f < 0 ? -1 : 1, 1); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    b = bake(n, s); if (main && P && G) S.last = { G: G, t: G.t, m: c.getTransform(), a: c.globalAlpha, b: b, x: r[4] * rs - 2 / dev, y: r[5] * rs - 2 / dev, w: b.width / dev, h: b.height / dev };
    if (main) { deo(c, rs, 0); if (P && G) luong(c, rs, 0, G, P); }
    c.drawImage(b, r[4] * rs - 2 / dev, r[5] * rs - 2 / dev, b.width / dev, b.height / dev);
    if (main) { deo(c, rs, 1); if (P && G) luong(c, rs, 1, G, P); }
    if (hurt) { c.globalAlpha *= 0.28; b = bake(n, s, 'w'); c.drawImage(b, r[4] * rs - 2 / dev, r[5] * rs - 2 / dev, b.width / dev, b.height / dev); }
    c.restore(); return true;
  };
})();
