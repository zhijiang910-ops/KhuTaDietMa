/* Phục Ma (phái quyền, nam): vẽ nhân vật bằng sprite sheet v8. Chỉ ĐỌC trạng thái trận, không đổi hitbox, tốc độ, sát thương, nhịp đánh.
 * Tắt để so với bản cũ: ?pm8=0. Neo chân tại (P.x,P.y). Khung đeo găng + hiệu ứng đấm A, B: nguon/phuc_ma_v8/bo_gang, đóng gói: cong_cu/claude/phuc_ma/dong_goi_gang.py */
(function () {
  'use strict';
  var D = window.PM8_DATA, RS = 120 / 203;/* cao 203 px nguồn -> 120 px trong thế giới, bằng Huyền Mặc */
  var S = { on: !/[?&]pm8=0(&|$)/.test(location.search) && !!D, ok: false, fail: false, img: null, cur: 0, clip: 'idle', i: 0, RS: RS };
  window.PM8 = S;
  var SINK = 3;/* hạ người để đế giày nằm trên mặt bóng, không đứng ở mép trên */
  var st = { k: '', t0: 0, av: 0, hurt: 0, hitT0: -9, mov: false, movT0: -9, brk: 0, brkT0: -9, atk: null, G: null, face: 0 }, bk = {}, nb = 0;
  /* mốc bắt đầu từng khung (ms). Dáng duỗi hết hiện trước lúc game gây sát thương (A 82, B 77, C 163 ms) một khung */
  var TL = {
    attack: { an: 'punch_left', D: 190, m: [[0, 0], [1, 60], [0, 235], [-1, 310]] },
    attack2: { an: 'punch_right', D: 180, m: [[0, 0], [1, 55], [0, 245], [-1, 320]] },
    attack3: { an: 'kick', D: 340, m: [[0, 0], [1, 125], [2, 335], [-1, 430]] }
  };
  /* hình đứng nhẹ (một khung) cho sảnh và màn tạo nhân vật, không phải đợi cả tấm */
  S.dung = function (cb) { var i = S.dimg = new Image(), tr = 0; i.onload = function () { S.dok = true; cb && cb(); cb = null; }; i.onerror = function () { tr++; setTimeout(function () { i.src = 'assets_v2/phuc_ma/dung.webp?r=' + tr; }, Math.min(5000, 500 * tr)); }; i.src = 'assets_v2/phuc_ma/dung.webp'; };
  S.load = function (pend) {
    if (S.img || !S.on) return; var i = S.img = new Image(), end = function () { if (pend) pend.delete(i); };
    if (pend) pend.add(i); i.onload = function () { S.ok = true; end(); }; var tr = 0; i.onerror = function () { tr++; setTimeout(function () { i.src = 'assets_v2/phuc_ma/atlas.webp?v=0101e&r=' + tr; }, Math.min(5000, 500 * tr)); };/* mạng chập chờn: thử lại 3 lần rồi mới dùng hình cũ */ S.t0 = Date.now();
    i.src = 'assets_v2/phuc_ma/atlas.webp?v=0101e';
  };
  /* 01/01/2027 hiệu ứng đòn tách riêng: tải ngầm ở sảnh, hoặc ngay khi vào trận */
  S.loadVfx = function (pend) {
    if (S.vimg || !S.on) return;
    var v = S.vimg = new Image(), vend = function () { if (pend) pend.delete(v); }; if (pend) pend.add(v);
    v.onload = function () { S.vok = true; vend(); }; v.onerror = vend; v.src = 'assets_v2/phuc_ma/vfx_trung.webp?v=3112za';
    var w = S.ximg = new Image(), wend = function () { if (pend) pend.delete(w); }; if (pend) pend.add(w); w.onload = function () { S.xok = true; wend(); }; w.onerror = wend; w.src = 'assets_v2/phuc_ma/vfx_x.webp?v=0201net2';
    var g = S.gimg = new Image(), gend = function () { if (pend) pend.delete(g); }; if (pend) pend.add(g); g.onload = function () { S.gok = true; gend(); }; g.onerror = gend; g.src = 'assets_v2/phuc_ma/vfx_x_ho.webp?v=0201net2';
    var lc = S.lcimg = new Image(), lce = function () { if (pend) pend.delete(lc); }; if (pend) pend.add(lc); lc.onload = function () { S.lcok = true; lce(); }; lc.onerror = lce; lc.src = 'assets_v2/phuc_ma/vfx_x_luatay.webp?v=0201';
    var tr = S.trimg = new Image(), tre = function () { if (pend) pend.delete(tr); }; if (pend) pend.add(tr); tr.onload = function () { S.trok = true; tre(); }; tr.onerror = tre; tr.src = 'assets_v2/phuc_ma/vfx_x_taytran.webp?v=0201';
    var dt = S.dtimg = new Image(), dte = function () { if (pend) pend.delete(dt); }; if (pend) pend.add(dt); dt.onload = function () { S.dtok = true; dte(); }; dt.onerror = dte; dt.src = 'assets_v2/phuc_ma/vfx_x_dat.webp?v=0201';
    var vg = S.vgimg = new Image(), vge = function () { if (pend) pend.delete(vg); }; if (pend) pend.add(vg); vg.onload = function () { S.vgok = true; vge(); }; vg.onerror = vge; vg.src = 'assets_v2/phuc_ma/vfx_x_vong.webp?v=0201net';
    var kh = S.khimg = new Image(), khe = function () { if (pend) pend.delete(kh); }; if (pend) pend.add(kh); kh.onload = function () { S.khok = true; khe(); }; kh.onerror = khe; kh.src = 'assets_v2/phuc_ma/vfx_x_khoi.webp?v=2';
    var h2 = S.hoimg = new Image(), h2e = function () { if (pend) pend.delete(h2); }; if (pend) pend.add(h2); h2.onload = function () { S.hoiok = true; h2e(); }; h2.onerror = h2e; h2.src = 'assets_v2/phuc_ma/vfx_x_hoi.webp?v=1';
    var h = S.himg = new Image(), hend = function () { if (pend) pend.delete(h); }; if (pend) pend.add(h); h.onload = function () { S.hok = true; hend(); }; h.onerror = hend; h.src = 'assets_v2/phuc_ma/vfx_q.webp?v=0201net';
    var u = S.cimg = new Image(), uend = function () { if (pend) pend.delete(u); }; if (pend) pend.add(u); u.onload = function () { S.cok = true; uend(); }; u.onerror = uend; u.src = 'assets_v2/phuc_ma/vfx_c.webp?v=1';
    var m1 = S.mimg = new Image(), md = function () { if (pend) pend.delete(m1); }; if (pend) pend.add(m1); m1.onload = function () { S.mok = true; md(); }; m1.onerror = md; m1.src = 'assets_v2/phuc_ma/vfx_f_ho.webp?v=4';
    var x1 = S.dximg = new Image(), xe = function () { if (pend) pend.delete(x1); }; if (pend) pend.add(x1); x1.onload = function () { S.dxok = true; xe(); }; x1.onerror = xe; x1.src = 'assets_v2/phuc_ma/vfx_f_duoi.webp?v=2';
    var a1 = S.aimg = new Image(), ae = function () { if (pend) pend.delete(a1); }; if (pend) pend.add(a1); a1.onload = function () { S.aok = true; ae(); }; a1.onerror = ae; a1.src = 'assets_v2/phuc_ma/vfx_abc_don.webp?v=2';
    var v1 = S.nimg = new Image(), ve1 = function () { if (pend) pend.delete(v1); }; if (pend) pend.add(v1); v1.onload = function () { S.nok = true; ve1(); }; v1.onerror = ve1; v1.src = 'assets_v2/phuc_ma/vfx_v.webp?v=1';
    var b1 = S.bimg = new Image(), be = function () { if (pend) pend.delete(b1); }; if (pend) pend.add(b1); b1.onload = function () { S.bok = true; be(); }; b1.onerror = be; b1.src = 'assets_v2/phuc_ma/vfx_hat.webp?v=3';
    var l1 = S.limg = new Image(), le = function () { if (pend) pend.delete(l1); }; if (pend) pend.add(l1); l1.onload = function () { S.lok = true; le(); }; l1.onerror = le; l1.src = 'assets_v2/phuc_ma/vfx_luot_ho.webp?v=2';
    var dl1 = S.vlimg = new Image(), dle = function () { if (pend) pend.delete(dl1); }; if (pend) pend.add(dl1); dl1.onload = function () { S.vlok = true; dle(); }; dl1.onerror = dle; dl1.src = 'assets_v2/phuc_ma/vfx_dap_lua.webp?v=2';
    var lp1 = S.lpimg = new Image(), lpe = function () { if (pend) pend.delete(lp1); }; if (pend) pend.add(lp1); lp1.onload = function () { S.lpok = true; lpe(); }; lp1.onerror = lpe; lp1.src = 'assets_v2/phuc_ma/vfx_luot_phu.webp?v=2';
    var y1 = S.yimg = new Image(), ye = function () { if (pend) pend.delete(y1); }; if (pend) pend.add(y1); y1.onload = function () { S.yok = true; ye(); }; y1.onerror = ye; y1.src = 'assets_v2/phuc_ma/vfx_vuot.webp?v=1';
    var hg = S.hgimg = new Image(), hge = function () { if (pend) pend.delete(hg); }; if (pend) pend.add(hg); hg.onload = function () { S.hgok = true; hge(); }; hg.onerror = hge; hg.src = 'assets_v2/phuc_ma/vfx_ho_hong.webp?v=1';
    var m3 = S.kimg = new Image(), mk = function () { if (pend) pend.delete(m3); }; if (pend) pend.add(m3); m3.onload = function () { S.kok = true; mk(); }; m3.onerror = mk; m3.src = 'assets_v2/phuc_ma/vfx_f_quyen.webp?v=2';
    var gc1 = S.gcimg = new Image(), gce = function () { if (pend) pend.delete(gc1); }; if (pend) pend.add(gc1); gc1.onload = function () { S.gcok = true; gce(); }; gc1.onerror = gce; gc1.src = 'assets_v2/phuc_ma/vfx_giam_chau.webp?v=1';
    var e1 = S.eyimg = new Image(), ee = function () { if (pend) pend.delete(e1); }; if (pend) pend.add(e1); e1.onload = function () { S.eyok = true; ee(); }; e1.onerror = ee; e1.src = 'assets_v2/phuc_ma/vfx_chau_mat.webp?v=1';
    var w1 = S.liimg = new Image(), we = function () { if (pend) pend.delete(w1); }; if (pend) pend.add(w1); w1.onload = function () { S.liok = true; we(); }; w1.onerror = we; w1.src = 'assets_v2/phuc_ma/vfx_mat_liec.webp?v=1';
    var z1 = S.zimg = new Image(), zend = function () { if (pend) pend.delete(z1); }; if (pend) pend.add(z1); z1.onload = function () { S.zok = true; zend(); }; z1.onerror = zend; z1.src = 'assets_v2/phuc_ma/vfx_c_dat.webp?v=2';
  };
  /* khung nướng sẵn đúng cỡ màn hình: thân + viền sáng mảnh để không chìm vào nền tối */
  function bake(n, s, kind) {
    var key = n + '|' + s.toFixed(3) + (kind || ''), b = bk[key]; if (b) return b;
    var r = D.f[n], w = Math.max(2, Math.round(r[2] * s)), h = Math.max(2, Math.round(r[3] * s)), a = document.createElement('canvas'), g;
    a.width = w + 4; a.height = h + 4; g = a.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    if (S.ok) g.drawImage(S.img, r[0], r[1], r[2], r[3], 2, 2, w, h); else g.drawImage(S.dimg, 2, 2, w, h);
    if (kind === 'w') { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, a.width, a.height); }
    else {
      var e = document.createElement('canvas'), q; e.width = a.width; e.height = a.height; q = e.getContext('2d');
      q.drawImage(a, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#d9b98a'; q.fillRect(0, 0, e.width, e.height);
      g.globalCompositeOperation = 'destination-over'; g.globalAlpha = 0.5; var o = s > 1 ? 2 : 1;
      g.drawImage(e, o, 0); g.drawImage(e, -o, 0); g.drawImage(e, 0, -o); g.drawImage(e, 0, o);
    }
    if (++nb > 150) { bk = {}; nb = 1; } return bk[key] = a;
  }
  /* 01/01 THỞ: một hình gốc duy nhất. Đầu, tóc, vai, hai tay hạ xuống rồi nâng lên NGUYÊN KHỐI theo số điểm ảnh nguyên của màn hình (không co giãn, không nhòe),
   * chỉ khoảng bụng tới vạt áo nén lại vài điểm ảnh, hai chân đứng yên. Thay 9 khung bóp méo cũ làm tóc to nhỏ. */
  function tho(n, s, kind, k) {
    if (!k) return bake(n, s, kind); var key = n + '|' + s.toFixed(3) + (kind || '') + 't' + k, b = bk[key]; if (b) return b;
    var o = bake(n, s, kind), w = o.width, h = o.height, y1 = Math.round(h * 0.56), y2 = Math.round(h * 0.84), a = document.createElement('canvas'), g; a.width = w; a.height = h; g = a.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(o, 0, 0, w, y1, 0, k, w, y1); g.drawImage(o, 0, y1, w, y2 - y1, 0, y1 + k, w, y2 - y1 - k); g.drawImage(o, 0, y2, w, h - y2, 0, y2, w, h - y2);
    if (++nb > 150) { bk = {}; nb = 1; } return bk[key] = a;
  }
  function nhipTho(t, s) { return Math.round((0.5 - 0.5 * Math.cos(t * 2.3)) * 2.6 * s); }
  /* V: viền sáng vàng ôm sát dáng đang đứng, 2 lớp (rộng mờ, sát rõ), nướng sẵn theo khung */
  function vien(n, s, kt) {
    var key = n + '|' + s.toFixed(3) + 'v' + (kt || ''), b = bk[key]; if (b) return b; var w0 = tho(n, s, 'w', kt), p = Math.max(2, Math.round(3.2 * s / RS * 0.59)), a = document.createElement('canvas'), e = document.createElement('canvas'), g, q, i, k; a.width = e.width = w0.width + 2 * p; a.height = e.height = w0.height + 2 * p; q = e.getContext('2d'); q.drawImage(w0, p, p); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#ffb02e'; q.fillRect(0, 0, e.width, e.height); g = a.getContext('2d');
    for (k = 2; k; k--) { g.globalAlpha = k === 2 ? 0.05 : 0.5; var o = k === 2 ? p : p * 0.45; for (i = 0; i < 12; i++) g.drawImage(e, Math.cos(i * 0.5236) * o, Math.sin(i * 0.5236) * o); }
    a._p = p; if (++nb > 150) { bk = {}; nb = 1; } return bk[key] = a;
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
  var XT = [0, 0.30, 0.48, 0.60, 9, 9], XE = 0.80, XW = 344;
  /* quái đứng sát: dời hình (tay + hố) ra xa người tối đa 62 px để không che nhân vật; vùng sát thương giữ nguyên */
  S.palmDx = function (HERO, P, x) { if (!S.xok || !S.active(HERO, P)) return 0; var d = x - P.x; return Math.max(0, Math.min(62, 150 - Math.abs(d))) * (Math.abs(d) < 8 ? (P.facing < 0 ? -1 : 1) : d < 0 ? -1 : 1); };
  /* lửa đỏ, lửa xanh bốc hơi nhẹ từ kẽ ngón và mép vết tay suốt lúc đất còn cháy. Mờ, mảnh, lệch nhịp; vết nguội thì thấp dần rồi tắt. HO: chỗ bốc (px từ điểm chạm) */
  /* hố nét mới vẽ theo đúng bàn tay: KH = [phóng, dời x, dời y] đưa ô 627x470 về px game quanh điểm chạm. Thân hố 169x128 phủ đúng vùng trúng và vùng cháy PMX 176x120: đổi hố hoặc PMX thì phải khớp lại. TT: mốc bàn chưởng cháy rụi */
  var KH = [0.62, -192, -135], TT = [0.80, 1.25, 2.65, 2.80];
  var HO = [[-124, 1], [81, 66], [-68, 70], [127, 11], [10, 94], [-6, -24], [56, -58]], HT0 = 1.15, HT1 = 4.5;
  function bocHoi(c, t, x, y, it) {
    if (!S.hoiok || t < HT0) return; var g0 = c.globalAlpha, i, n, u, q, f, h, k, a, sx, R = function (m, j) { var v = Math.sin(m * 12.9898 + j * 78.233) * 43758.5453; return v - Math.floor(v); };
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium';
    for (i = 0; i < HO.length; i++) {
      if (it && i % 2) continue; q = (t - HT0) / 1.05 - i * 0.37; if (q < 0) continue; n = Math.floor(q); u = q - n; if (HT0 + (n + i * 0.37) * 1.05 > HT1 - 0.75) continue;/* sắp nguội thì không bốc lưỡi mới */
      f = u < 0.16 ? 0 : u < 0.5 ? 1 : u < 0.78 ? 2 : 3; h = [0, 0.16, 0.5, 0.78, 1]; h = (u - h[f]) / (h[f + 1] - h[f]);
      k = 0.4 * (0.8 + 0.4 * R(n, i)) * (1 - 0.35 * Math.max(0, (t - 2.2) / 2.3)); a = 0.85 * Math.min(1, u / 0.06) * (u > 0.88 ? (1 - u) / 0.12 : 1); sx = R(n, i + 9) < 0.5 ? -1 : 1;
      var row = (n + i) % 3 === 1 ? 230 : 0, ve = function (j, al) { if (al > 0.02) { c.globalAlpha = g0 * a * al; c.drawImage(S.hoimg, j * 90, row, 90, 230, -45 * k, -220 * k, 90 * k, 230 * k); } };
      c.save(); c.translate(x + HO[i][0] + 12 * (R(n, i + 5) - 0.5), y + HO[i][1] - (f === 2 ? 5 * h : f === 3 ? 5 + 9 * h : 0)); c.scale(sx, 1); ve(f, h > 0.7 && f < 3 ? 1 - (h - 0.7) / 0.3 : 1); if (h > 0.7 && f < 3) ve(f + 1, (h - 0.7) / 0.3); c.restore();
    }
    c.restore();
  }
  /* chính bàn chưởng vàng cháy rụi (cùng chỗ, cùng cỡ với khung cuối của bàn chưởng): khung 0 vàng -> 5 cháy đen -> rã từng mảng từ đầu ngón lên -> 15 tàn lửa. Nằm trên hố nên rã tới đâu lộ hố tới đó */
  var TM = [3, 3, 4, 4, 4, 4, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8];/* 16 nấc cháy rụi -> ô của vfx_x.webp (3x3 ô 512: 0-3 giáng, 4 than, 5-7 vỡ dần, 8 mảnh vụn) */
  function tayThan(c, t, x, y) {
    if (!S.xok || t < TT[0] || t >= TT[3]) return; var g0 = c.globalAlpha, q = t < TT[1] ? 5 * (t - TT[0]) / (TT[1] - TT[0]) : Math.min(15, 5 + 10 * (t - TT[1]) / (TT[2] - TT[1])), j = Math.floor(q), u = q - j, v = t > TT[2] ? (TT[3] - t) / (TT[3] - TT[2]) : 1;
    var ve = function (i, a) { if (a > 0.01) { c.globalAlpha = g0 * a; i = TM[i]; if (i === 3 && S.trok) { tayTran(c, 1, 1); return; } c.drawImage(S.ximg, i % 3 * 512, (i / 3 | 0) * 512, 512, 512, -XW * 0.5, -XW * 0.62, XW, XW); } };
    c.save(); c.translate(x, y); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; luaTay(c, t); ve(j, v); if (u > 0 && j < 15 && TM[j + 1] !== TM[j]) ve(j + 1, u * v * 0.9); c.restore();
  }
  /* khói nhẹ bốc từ hố, chỉ khi bàn tay đã rụi gần hết và hố nguội dần */
  function khoi(c, t, x, y) {
    if (!S.khok || t < 1.9 || t > 4.95) return; var g0 = c.globalAlpha, i, q, n, u, f, h, p, K = Math.min(1, (t - 1.9) / 0.5) * Math.min(1, (4.95 - t) / 0.6), k = 0.8;
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium';
    for (i = 0; i < 5; i++) {
      q = (t - 1.9) / 2.1 - i * 0.17; if (q < 0) continue; n = Math.floor(q); u = q - n; p = HO[(i * 2 + n * 3) % HO.length]; f = Math.min(2, Math.floor(u * 3)); h = u * 3 - f;
      var row = (i + n) % 2 * 256, ve = function (j, al) { if (al > 0.01) { c.globalAlpha = g0 * al * K * 0.95 * Math.min(1, u / 0.12) * Math.min(1, (1 - u) / 0.2); c.drawImage(S.khimg, j * 192, row, 192, 256, -97 * k, -232 * k, 192 * k, 256 * k); } };
      c.save(); c.translate(x + p[0] * 0.9, y + p[1] - 14 * u); if (i % 2) c.scale(-1, 1); ve(f, 1 - h); ve(f + 1, h); c.restore();
    }
    c.restore();
  }
  /* người đứng trước bàn tay, không bao giờ bị che */
  function nguoiTruoc(c) { var q = S.last; if (q) { c.save(); c.setTransform(q.m); c.globalAlpha = q.a; c.imageSmoothingEnabled = true; c.drawImage(q.b, q.x, q.y, q.w, q.h); c.restore(); } }
  /* 02/01 X THEO LỚP: bàn tay là một hình đứng yên (vfx_x_taytran: 0 thường, 1 chữ cháy sáng), lửa 9 khung (vfx_x_luatay, cùng toạ độ ô với bàn tay) chạy phía sau:
   * 0-2 đang rơi (nhạt, đậm, đuôi sao băng), 3 chạm đất tóe ngang, 4 bùng to nhất, 5 ngả ra, 6-7 liếm qua lại, 8 tàn */
  var LT = [[0.02, 0], [0.17, 1], [0.32, 2], [0.48, 3], [0.55, 4], [0.67, 5], [0.80, 6], [0.93, 7], [1.06, 6], [1.19, 7], [1.32, 8]], LE = 1.55;
  function luaTay(c, t) {
    if (!S.lcok || t < LT[0][0] || t >= LE) return; var j = 0, g0 = c.globalAlpha, M = 0.045, u, k = 1;
    while (j < LT.length - 1 && t >= LT[j + 1][0]) j++;
    var ve = function (i, a) { if (a > 0.01) { i = LT[i][1]; c.globalAlpha = g0 * a; c.drawImage(S.lcimg, i % 3 * 512, (i / 3 | 0) * 512, 512, 512, -XW * 0.5 * k, 132 - (132 + XW * 0.62) * k, XW * k, XW * k); } };/* phồng quanh chân bàn tay */
    if (t >= 0.48 && t < 0.80) k = 1 + 0.16 * Math.sin(Math.PI * (t - 0.48) / 0.32);
    u = (t - LT[j][0]) / M; var e = t > LT[10][0] ? Math.min(1, (LE - t) / 0.16) : 1;
    /* khung chạm đất bật ra ngay, không trộn */if (j && j !== 3 && u < 1) { ve(j - 1, Math.min(1, 2 - 2 * u)); ve(j, Math.min(1, 2 * u)); } else ve(j, j ? e : Math.min(1, u * 0.6)); c.globalAlpha = g0;
  }
  function tayTran(c, i, a) { var g0 = c.globalAlpha; c.globalAlpha = g0 * a; c.drawImage(S.trimg, i * 512, 0, 512, 512, -XW * 0.5, -XW * 0.62, XW, XW); c.globalAlpha = g0; }
  /* chấn đất 6 khung, vẽ dưới chân quái; lòng vành (ô 627x418, tâm 313,230) ôm đúng mép hố PMX 176x120 */
  var DD = [0.48, 0.53, 0.60, 0.74, 0.88, 1.04, 1.30];
  function chanDat(c, t, x, y) {
    if (!S.dtok || t < DD[0] || t >= DD[6]) return; var j = 0, u, k = 1.06, a = t > 1.14 ? (DD[6] - t) / 0.16 : 1; while (j < 5 && t >= DD[j + 1]) j++;
    var ve = function (i, al) { c.globalAlpha = al; c.drawImage(S.dtimg, i % 2 * 627, (i / 2 | 0) * 418, 627, 418, -313, -230, 627, 418); };
    c.save(); c.translate(x, y + 2); c.scale(k, k * 1.12); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; u = (t - DD[j]) / 0.05;
    if (j > 2 && u < 1) { ve(j - 1, Math.min(1, 2 - 2 * u)); ve(j, Math.min(1, 2 * u)); } else ve(j, a); c.restore();
  }
  S.palm = function (c, HERO, P, t, x, y, it) {
    if (!S.xok || !S.active(HERO, P)) return false; if (t >= XE) { tayThan(c, t, x, y); if (t < TT[1]) nguoiTruoc(c); bocHoi(c, t, x, y, it); if (!it) khoi(c, t, x, y); } if (t < 0.02 || t >= XE) return true;
    var j = 0, up = 0, k = 1, a = 1, u; while (j < 5 && t >= XT[j + 1]) j++;
    /* hạ xuống chậm, đè nặng dần (0,36 giây) rồi sập nhanh (0,12 giây) */if (t < 0.36) { u = (t - 0.02) / 0.34; a = Math.min(1, u / 0.4); up = 112 + 58 * (1 - u) * (1 - u); k = 0.76 + 0.10 * u; }
    else if (t < 0.48) { u = (t - 0.36) / 0.12; u = u * u; up = 112 * (1 - u); k = 0.86 + 0.22 * u; }
    else if (t < 0.60) { u = (t - 0.48) / 0.12; k = 1.08 - 0.08 * u; }
    
    c.save(); c.translate(x, y - up); c.scale(k, k); c.globalAlpha *= a; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    luaTay(c, t); if (S.trok) { tayTran(c, 0, 1); if (t > 0.28) tayTran(c, 1, Math.min(1, (t - 0.28) / 0.18)); } else c.drawImage(S.ximg, j % 3 * 512, (j / 3 | 0) * 512, 512, 512, -XW * 0.5, -XW * 0.62, XW, XW); c.restore();
    if (t > 0.3) nguoiTruoc(c);
    return true;
  };
  /* hố bàn tay lún dưới đất: 4 khung nguội dần, có ngay từ lúc chạm (nằm dưới bàn tay), chuyển mượt sang nhau. Trả false nếu ảnh chưa có để dùng hố cũ */
  var GT = [0.48, 2.0, 3.4], GE = 4.9;
  S.scar = function (c, HERO, P, t, x, y) {
    if (!S.gok || !S.xok || !S.active(HERO, P)) return false; if (t < GT[0] || t >= GE) return true;
    var j = 0, a = t > GE - 0.5 ? (GE - t) / 0.5 : 1, u, z = KH[0] * (0.9 + 0.1 * Math.min(1, (t - GT[0]) / 0.09)); while (j < 2 && t >= GT[j + 1]) j++;
    var ve = function (i, al) { c.globalAlpha = al; c.drawImage(S.gimg, i * 627, 0, 627, 470, KH[1] / KH[0], KH[2] / KH[0], 627, 470); };
    c.save(); c.translate(x, y); c.scale(z, z); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    u = j < 2 ? Math.max(0, (t - GT[j]) / (GT[j + 1] - GT[j]) * 1.6 - 0.6) : 0; if (j === 1) u = Math.max(0, Math.min(1, u + 0.16 * Math.sin(t * 9) * (1 - u)));/* than còn cháy: sáng tối phập phồng */ ve(j, a); if (u > 0) ve(j + 1, a * u); c.restore(); chanDat(c, t, x, y); return true;
  };
  /* X: vòng lửa hiện dưới đất chỗ bàn tay sắp giáng (thay trận sao cũ). Trả false nếu ảnh chưa có */
  S.vongX = function (c, HERO, P, t, x, y) {
    if (!S.vgok || !S.active(HERO, P)) return false; var u = Math.min(1, t / 0.30), e = 1 - Math.pow(1 - u, 3), w = 440 * (0.45 + 0.55 * e), a = Math.min(1, t / 0.07) * (t > 0.40 ? Math.max(0, (0.48 - t) / 0.08) : 1);/* 440: tim vòng = mép hố (PMX 176x120) */
    c.save(); c.translate(x + 12, y + 2); c.scale(1, 0.68); c.rotate(t * 5.5); c.globalAlpha *= a; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(S.vgimg, -w / 2, -w / 2, w, w); c.restore(); return true;
  };
  S.vx = [];
  S.vfx = function (HERO, P) { return !!S.vok && S.active(HERO, P); };
  /* tia trúng đòn đặt giữa thân quái; trả false nếu không phải Phục Ma nam để game dùng tia cũ */
  S.hit = function (HERO, P, G, x, y, f, sc) { if (!S.vfx(HERO, P)) return false; if (st.atk && st.atk.a === 'attack3') return true;/* đòn đá: hổ đã có chùm nổ ở miệng */ S.vx.push({ G: G, a: 'hit', t0: G.t, x: x, y: y, d: f < 0 ? -1 : 1, sc: sc || 1 }); return true; };
  function vdraw(c, G, k) {
    for (var i = S.vx.length; i--;) {
      var e = S.vx[i], ms = (G.t - e.t0) * 1000, T = VT[e.a], j = 0, r;
      if (e.G !== G || ms < 0 || ms >= T[2]) { S.vx.splice(i, 1); continue; }
      if (e.P) { e.x += e.P.x - e.px; e.y += e.P.y - e.py; e.px = e.P.x; e.py = e.P.y; }/* đấm lúc đang chạy: gió bám theo nắm đấm */
      if (e.a !== 'hit') { if (!S.aok) continue;/* A, B, C: khung 1 gió lúc vươn, 2 chạm, 3 tan. Gốc ở mặt trước nắm đấm / đế chân */
        if (!k) continue; var h9 = e.a === 'attack' ? 0 : e.a === 'attack2' ? 1 : 2, o = ms < 30 ? 0 : ms < 135 ? 1 : 2, g = o === 2 ? (ms - 135) / 95 : 0, h = [0.2, 0.18, 0.15][h9], tx = h9 === 2 ? 14 : 3;/* C: vòng lửa nằm trước đế chân */ if (g >= 1) continue;
        if (o === 1) h *= 0.8 + 0.2 * Math.min(1, (ms - 30) / 35);
        c.save(); c.translate(e.x + e.d * (tx + 5 * g), e.y + (h9 === 2 ? 10 : 0)); c.scale(e.d, 1); c.globalAlpha *= 1 - g * g; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
        c.drawImage(S.aimg, o * 380, h9 * 310, 380, 310, -265 * h, -158 * h, 380 * h, 310 * h); c.restore();
        var z9 = S.last; if (h9 === 2 && z9 && z9.G === G) {/* chân nằm TRÊN lửa: vẽ lại người trong đúng khoảng vòng lửa */ c.save(); c.beginPath(); c.rect(e.x - 60, e.y - 34, 120, 68); c.clip(); c.setTransform(z9.m); c.globalAlpha = z9.a; c.imageSmoothingEnabled = true; c.drawImage(z9.b, z9.x, z9.y, z9.w, z9.h); c.restore(); }
        continue; }
      while (j < T[1].length - 1 && ms >= T[1][j + 1]) j++;
      r = k ? D.v[D.vd[j]] : 0; if (!r) continue;/* nổ trúng đòn: chỉ lớp trước */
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
    var g0 = c.globalAlpha; c.save(); c.translate(z.x, z.y); c.scale(z.f * z.R * 0.006, z.R * 0.006);/* vết nứt chạm đúng mép vùng trúng z.R */ c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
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
  /* C2 giẫm nát châu: lúc nhấc chân các hạt quanh người hút xuống dưới bàn chân (S.lienChau), dồn thành một hạt lớn nứt sẵn; chân dậm xuống thì hạt vỡ, mảnh văng ra tới đúng mép vùng trúng rồi rơi xuống đất, mờ dần.
     vfx_giam_chau.webp: hàng 1 hạt nứt, hàng 2 hạt vỡ (3 mức, ô 240), hàng 3 mảnh rời (ô 96). DM = lúc chân chạm đất, phải bằng PMCH.dam trong index.html. truoc=0 vẽ dưới người và quái, 1 vẽ trên */
  function ng(a, b, c) { var v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return v - Math.floor(v); }
  var DM = 0.2, GX = 28, MANH = [0, 1, 2, 0, 1, 3, 0, 4];
  S.hatLon = function (c, x, y, muc, hang, k, al) { if (!S.gcok || al <= 0) return; c.save(); c.globalAlpha *= Math.min(1, al); c.drawImage(S.gcimg, muc * 240, hang * 240, 240, 240, x - 120 * k, y - 120 * k, 240 * k, 240 * k); c.restore(); };
  S.noChau = function (c, z, truoc) {
    if (!S.gcok || !(z.N > 0) || z.t > 0.95) return; var t = z.t, g0 = c.globalAlpha, i, vo = t - z.vo, muc = Math.max(0, z.m - 1), cx = GX * z.f, n = [8, 12, 16, 22][z.m];
    c.save(); c.translate(z.x, z.y); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (!truoc) {/* hạt bẹp dưới bàn chân rồi vỡ */
      if (t < 0.045) S.hatLon(c, cx, -9, muc, 0, 0.36, 1); else if (t < 0.26) { i = (t - 0.045) / 0.215; S.hatLon(c, cx, -14, muc, 1, 0.36 + 0.26 * Math.sqrt(i), 1 - i * i); }
    }
    if (t > 0.03) for (i = 0; i < n; i++) {
      var a = i * 2.39996 + 0.7, sn = Math.sin(a); if (sn >= 0 !== !!truoc) continue;
      var rr = i % 3 === 2 ? 0.55 + 0.25 * ng(i, 1, 5) : 0.84 + 0.14 * ng(i, 1, 6), T = z.bung * (0.85 + 0.5 * ng(i, 2, 7)), u = Math.min(1, (t - 0.03) / T), e = 1 - Math.pow(1 - u, 1.7), cao = (26 + 46 * ng(i, 3, 8)) * 4 * u * (1 - u), k = (0.14 + 0.1 * ng(i, 4, 9)) * (1 + 0.1 * sn), tan = Math.max(0, t - 0.45) / 0.45; if (tan >= 1) continue;
      var x = cx * (1 - e) + Math.cos(a) * z.R * rr * e, y = sn * z.R * z.dep * rr * e; c.globalAlpha = g0 * (1 - tan * tan);
      c.save(); c.translate(x, y - cao - 5); c.rotate(a * 3 + (i % 2 ? 1 : -1) * 9 * e); c.drawImage(S.gcimg, MANH[i % 8] * 96, 480, 96, 96, -48 * 2 * k, -48 * 2 * k, 192 * k, 192 * k); c.restore();
    }
    c.globalAlpha = g0;
    if (z.m === 3 && S.cok && vo > 0 && vo < 0.22) {/* mốc 108: một đợt lửa bùng (khung vòng lửa của tấm C) đúng mép vòng lúc mảnh văng tới nơi */
      var q = vo / 0.22, g = 0.93 + 0.09 * Math.sqrt(q), kx = z.R / 228 * g, ky = z.R * z.dep / 123 * g; c.globalCompositeOperation = 'lighter'; c.globalAlpha = g0 * 0.95 * (1 - q * q); c.beginPath(); c.rect(-400, truoc ? 0 : -300, 800, 300); c.clip(); c.drawImage(S.cimg, 512, 690, 512, 310, -256 * kx, -155 * ky, 512 * kx, 310 * ky); }
    c.restore();
  };
  /* V dồn sát thương: Châu Mắt Kim Cang treo trên đầu suốt thời gian tăng sát thương. Khung 1-4 lửa lặp (mắt vẽ đè bằng vfx_mat_liec), 5 khép mắt lúc sắp hết, 6 vỡ khi hết. vfx_chau_mat.webp 3x2 ô 180 */
  S.chauLon = function (c, rs, G, P) {
    var q = P._nm; if (!q || !q.don || !S.eyok || P.deadAt) return; var t = G.t - q.t0 - 0.3, con = q.u - G.t; if (t < 0 || con <= -0.32) return;
    var m = rs / RS, h = Math.min(1, t / 0.22), v = -con / 0.32, no = con <= 0, w = 52 * m * (h < 1 ? 0.3 + 0.95 * h * (2 - h) - 0.25 * h * h : 1) * (no ? 1 + 0.35 * v : 1), y = (-147 + 2.5 * Math.sin(G.t * 2.6)) * m, i = no ? 5 : con < 0.45 ? 4 : Math.floor(G.t * 9) % 4;
    var hg = P._hh != null ? G.t - P._hh : 9, mo = hg < 0 || hg > 0.66 ? 1 : hg < 0.06 ? 1 - hg / 0.06 : hg > 0.54 ? (hg - 0.54) / 0.12 : 0; if (mo <= 0) return;/* lúc Hổ Hống gầm thì mắt nhường chỗ, không đè lên mặt hổ */
    c.save(); c.globalAlpha *= mo; if (no) c.globalAlpha *= 1 - v * v; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.translate(0, y); if (c.getTransform().a < 0) c.scale(-1, 1);/* người quay trái thì mắt không lật theo */ c.rotate(0.05 * Math.sin(G.t * 1.7));
    c.drawImage(S.eyimg, i % 3 * 180, (i / 3 | 0) * 180, 180, 180, -w / 2, -w / 2, w, w);
    if (i < 4 && S.liok) {/* mắt liếc: nhìn theo quái gần nhất, không có quái thì đảo qua đảo lại; vừa mở thì nheo dữ, thỉnh thoảng chớp. Vẽ đè lên khung lửa, cùng tâm */
      var e, g = null, dm = 460 * 460, dt = Math.max(0, Math.min(0.1, G.t - (S.gzT || 0))), v2, ch = (G.t - q.t0) % 2.7, k2; for (k2 = 0; k2 < G.enemies.length; k2++) { e = G.enemies[k2]; if (e.dead) continue; v2 = (e.x - P.x) * (e.x - P.x) + (e.y - P.y) * (e.y - P.y); if (v2 < dm) { dm = v2; g = e; } }
      var toi = g ? Math.max(-1, Math.min(1, (g.x - P.x) / 95)) : Math.max(-1, Math.min(1, 1.7 * Math.sin((G.t - q.t0) * 2.1))); if (S.gzQ !== q) { S.gzQ = q; S.gz = 0; } S.gzT = G.t; S.gz += (toi - S.gz) * (1 - Math.exp(-dt * 11));
      k2 = t < 0.4 || ch > 2.58 ? 5 : S.gz < -0.72 ? 0 : S.gz < -0.22 ? 1 : S.gz <= 0.22 ? 2 : S.gz <= 0.72 ? 3 : 4; c.drawImage(S.liimg, k2 % 3 * 180, (k2 / 3 | 0) * 180, 180, 180, -w / 2, -w / 2, w, w);
    }
    c.restore();
  };
  /* chuỗi hạt còn đeo ở cổ tay lúc lấy đà: truoc=0 nửa vòng sau cánh tay, 1 nửa vòng trước */
  function deo(c, rs, truoc) { if (!S.hok || S.clip !== 'nem' || S.i) return; var w = 62 * rs; c.save(); c.translate(-50 * rs, -110 * rs); c.rotate(-0.12); c.drawImage(S.himg, 0, truoc ? 192 : 0, 384, 192, -w / 2, truoc ? 0 : -w / 2, w, w / 2); c.restore(); }
  /* Phục Hổ Trảo: 3 khung rạch, cào hết cỡ, đứt đoạn tan. vfx_vuot.webp 3 ô 300 */
  S.vuot = function (c, f) {
    if (!S.yok) return; var t = f.t, i = t < 0.035 ? 0 : t < 0.14 ? 1 : 2, k = i < 2 ? 0 : (t - 0.14) / (f.T - 0.14), co = f.co * (i === 1 ? 0.94 + 0.1 * Math.min(1, (t - 0.035) / 0.05) : i ? 1.04 : 1);
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.translate(f.x, f.y); c.scale(f.d || 1, 1); c.globalAlpha *= 1 - k * k; c.drawImage(S.yimg, i * 300, 0, 300, 300, 4 * k - co / 2, 6 * k - co / 2, co, co); c.restore();
  };
  /* Lướt thường (V không bật): gót chân sau đạp xuống nổ lửa, người bắn đi kéo vệt lửa sát đất, vệt vỡ ra rồi tàn. Vẽ dưới người */
  S.gio = function (c, G, P) {
    var b = P && P._bo; if (!b || b.ho || !S.vlok || P.deadAt) return; var t = G.t - b.t0, T = 0.17, d = Math.cos(b.a) < 0 ? -1 : 1; if (t < 0 || t > 0.56) return;
    var g = d < 0 ? Math.atan2(Math.sin(b.a), -Math.cos(b.a)) : b.a, L = Math.hypot((b.x1 != null ? b.x1 : P.x) - b.x, (b.y1 != null ? b.y1 : P.y) - b.y), GOT = 0, K = 0.3, ga = c.globalAlpha;
    var o = function (f, sx, sw, x, w, h, al) { if (al <= 0) return; c.globalAlpha = ga * Math.min(1, al); c.drawImage(S.vlimg, f % 2 * 720 + sx, (f >> 1) * 200, sw, 200, x, -184 * h, w, 200 * h); };
    c.save(); c.translate(b.x - (Math.abs(Math.cos(b.a)) > 0.15 ? 50 * d : 0), b.y + SINK); c.scale(d, 1);/* gót chân sau luôn cách tâm người 50 px, lướt hướng nào cũng vậy */ if (Math.abs(g) < 0.75) c.transform(Math.cos(g), Math.sin(g), 0, 1, 0, 0); else c.rotate(g);/* gần ngang: vệt nằm chéo mà ngọn lửa vẫn dựng đứng */
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (t < 0.13) { var k = K * (0.75 + 0.3 * Math.min(1, t / 0.04)); o(0, 0, 720, GOT - 528 * k, 720 * k, k, t < 0.06 ? 1 : 1 - (t - 0.06) / 0.07); }/* mũi nổ đặt đúng gót */
    var x0 = GOT - 34, w = L + 40;
    if (t > 0.025 && t < T + 0.1) o(1, 4, 692, x0, w, K * (t < T ? 1 : 1 - 2.5 * (t - T)), Math.min(1, (t - 0.025) / 0.03) * (t < T + 0.03 ? 1 : 1 - (t - T - 0.03) / 0.07));
    if (t > T + 0.03 && t < T + 0.24) o(2, 60, 610, x0, w, K * 1.05, Math.min(1, (t - T - 0.03) / 0.05) * (t < T + 0.13 ? 1 : 1 - (t - T - 0.13) / 0.11));
    if (t > T + 0.14) o(3, 60, 610, x0, w, K * 1.1, Math.min(1, (t - T - 0.14) / 0.06) * (1 - Math.max(0, t - T - 0.24) / 0.15));
    c.restore();
  };
  /* phụ họa cho Lướt hổ, vfx_luot_phu.webp 3x2 ô 320, vẽ dưới hổ và người: tàn ảnh hổ trên đường lướt (hàng 1), lửa đạp đất ở chỗ xuất phát (hàng 2) */
  S.luotPhu = function (c, G, P) {
    var b = P._bo; if (!b || !b.ho || !S.lpok || P.deadAt) return; var t = G.t - b.t0, g0 = c.globalAlpha, i, u, d = b.d || 1; if (t < 0 || t > 0.4) return;
    var o = function (n, x, y, k, neoX, neoY, al, lat, xoay) { if (al <= 0) return; c.save(); c.globalAlpha = g0 * Math.min(1, al); c.translate(x, y); c.scale(lat, 1); if (xoay) { c.translate(0, -36); c.rotate(xoay); c.translate(0, 36); } c.drawImage(S.lpimg, n % 3 * 320, (n / 3 | 0) * 320, 320, 320, -neoX * k, -neoY * k, 418 * k, 418 * k); c.restore(); };
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
      if (t < 0.07) o(3, b.x, b.y + SINK, 0.3, 102, 300, 1, -d); else if (t < 0.15) o(4, b.x - 14 * d, b.y + SINK, 0.27, 200, 330, 1, -d); else if (t < 0.32) o(5, b.x - 14 * d, b.y + SINK, 0.28, 204, 320, 1 - (t - 0.15) / 0.17, -d);
      var L = 0.17 * 780, ng = Math.max(-0.61, Math.min(0.61, Math.atan2(Math.sin(b.a), Math.abs(Math.cos(b.a)))));
      for (i = 0; i < 2; i++) { u = t - (i ? 0.115 : 0.055); if (u < 0 || u > 0.21) continue; var q = i ? 0.55 : 0.18; o(u < 0.07 ? 0 : u < 0.14 ? 1 : 2, b.x + Math.cos(b.a) * L * q, b.y + Math.sin(b.a) * L * q + SINK, 0.5, 215, 285, (i ? 0.75 : 0.6) * (1 - u / 0.3), d, ng); }
    c.restore();
  };
  /* Lướt Phục Ma Bộ: người hóa mãnh hổ lửa phóng đi, hổ tan, lửa cuộn thành cụm đứng rồi tách hai bên cho người bước ra. vfx_luot_ho.webp 3x2 ô 384.
     AN = lúc người hiện ra. Tung chiêu trong lúc ẩn thì hiện ngay. Số TẠM */
  var LB = { AN: 0.27, M: [0, 0.03, 0.105, 0.17, 0.222], DAT: [384, 388, 385, 383, 392], K: 0.4 };
  S.an = function (HERO, P, G) {
    var b = P && P._bo, t = b && G ? G.t - b.t0 : 9; if (!(t >= 0 && t < LB.AN) || !b.ho || b.ra != null || !S.lok || P.deadAt || !S.active(HERO, P) || !S.ok) return false;
    var m = function (q) { return q && q.t0 > b.t0; }; return !(P.av > 0 || P.hurt > 0 && t > 0.17 || m(P._nem) || m(P._pc) || m(P._nm) || m(P._xp));
  };
  S.hoLuot = function (c, G, P, an) {
    var b = P._bo; if (!b || !b.ho || !S.lok || P.deadAt) return; var t = G.t - b.t0, d = b.d, i, k = LB.K, g0 = c.globalAlpha; if (t < 0 || t > 0.6) return;
    if (!d) d = b.d = Math.abs(Math.cos(b.a)) > 0.15 ? (Math.cos(b.a) < 0 ? -1 : 1) : st.face || 1;
    var ng = Math.max(-0.61, Math.min(0.61, Math.atan2(Math.sin(b.a), Math.abs(Math.cos(b.a)))));/* hổ chỉ ngẩng, cúi tối đa 35 độ */
    c.save(); c.translate(P.x, P.y + SINK); c.scale(d, 1); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    var o = function (n, al, xoay) { if (al <= 0) return; var w = 512 * k; c.save(); c.globalAlpha = g0 * Math.min(1, al); if (xoay) { c.translate(0, -36); c.rotate(ng * xoay); c.translate(0, 36); } c.drawImage(S.limg, n % 3 * 384, (n / 3 | 0) * 384, 384, 384, -256 * k + (n ? 0 : 8), -LB.DAT[n] * k, w, w); c.restore(); };
    if (an) {
      for (i = 4; i && t < LB.M[i];) i--;
      if (i === 4) { var h = (t - LB.M[4]) / 0.034; o(3, 0.8 * (1 - h), 0.4); o(4, 0.45 + h, 0); } else o(i, 1, i === 3 ? 0.7 : i ? 1 : 0);
    } else {
      if (b.ra == null) b.ra = G.t; var u = (G.t - b.ra) / 0.2;/* hai cánh lửa trôi ra hai bên người rồi tắt */
      if (u < 1) { c.globalAlpha = g0 * (1 - u * u); var x = 4 + 30 * Math.sqrt(u), y = -392 * k, q = 512 * k, m = q / 384; c.drawImage(S.limg, 768, 384, 184, 384, -184 * m - x, y, 184 * m, q); c.drawImage(S.limg, 952, 384, 200, 384, x, y, 200 * m, q); }
    }
    c.restore();
  };
  S.front = function (c, G) { if (S.vx.length && S.vok) vdraw(c, G, 1); };/* lớp trước vẽ sau mọi quái (index.html gọi trước drawFx) để quái đứng sát không che */
  /* F Liên Hoàn Phục Ma Quyền: a lấy đà, b nhịp mỗi cú, n số cú; f khung từng cú (số âm: mượn cú đấm vươn của đòn thường) */
  var LH = S.LH = { a: 0.09, b: 0.082, n: 10, e: 1.58, f: [1, 4, 2, 1, 4, 3, 1, 2, 4, 2] };
  /* F: bão nắm đấm theo từng cú, rồi cú móc kéo cột lửa lên. Vẽ trên quái, sau đó vẽ lại người lên trên cùng nên không bao giờ che nhân vật */
  /* một quyền = 3 khung vẽ (bật ra, chạm, tan), gốc lửa dính đúng đầu găng của khung đang đấm. Xen kẽ đấm thẳng (hàng 1) và đấm vòng (hàng 2, lật trên dưới cho đỡ lặp) */
  var KQ = [0, 0.01, 0.14, 0.14, 0.14, 0.14], KN = [0, 0.008, 0.02, 0.036, 0.08, 0.165], QT = 0.165;
  /* một cú đấm: lửa kéo dọc cánh tay về nắm đấm, nén trước mặt găng, nổ gai, tan. (x,y) = mặt trước nắm đấm, ng = góc cánh tay, M = mốc 5 khung, lat = lật trên dưới cho đỡ lặp */
  function dam(c, u, x, y, d, ng, k, M, lat, cat) {/* cat: ánh lửa phủ nhẹ lên cẳng tay, găng luôn để trống cho thấy rõ nắm đấm */
    var n = 0; if (u < 0 || u >= M[5]) return; while (n < 4 && u >= M[n + 1]) n++; if (M[n + 1] === M[n]) n++;
    var h = (u - M[n]) / (M[n + 1] - M[n]); var nhe = M[2] === M[5], toi = n < 2 ? (nhe && n ? 16 * h : 0) : n === 2 ? 5 * h : n === 3 ? 5 + 9 * h : 10 + 8 * h, ky = 1; if (n === 3) { k *= 0.86 + 0.2 * Math.sqrt(h); ky = 0.84; }/* lực lao tới trước, chùm gai dẹt lại theo hướng đấm */
    c.save(); c.translate(x, y); c.scale(d, 1); c.rotate(ng); if (cat) { c.beginPath(); c.rect(-44, -200, 23, 400); c.clip(); c.globalAlpha *= 0.42; } c.translate(toi, 0); c.scale(1, lat * ky); if (n === 4) c.globalAlpha *= 1 - h * h; else if (nhe && n === 1) c.globalAlpha *= 1 - Math.pow(Math.max(0, (h - 0.35) / 0.65), 1.5);/* cú nhẹ: chỉ lửa cháy dọc tay lao tới rồi tắt, không cung sáng (khác đòn B) */
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(S.kimg, n % 3 * 440, (n / 3 | 0) * 340, 440, 340, -292 * k, -172 * k, 440 * k, 340 * k); c.restore();
  }
  function quyen(c, i, u, x, y, d, cat) {
    var f = LH.f[i], A = f === -1 ? D.an.punch_left.f[1] : f === -2 ? D.an.punch_right.f[1] : D.an.lien.f[f], r = D.f[A], hx = (r[6] || 74) * RS, hy = (r[7] || -112) * RS;
    if (S.kok) {/* nhịp nhẹ, nhẹ, NẶNG: cú nhẹ chỉ nén rồi tan, cú thứ 3, 6 nổ gai, cú cuối nổ to nhất */
      var het = i === LH.n - 1, nang = het || i === 2 || i === 5, gt = Math.max(-0.22, Math.min(0.26, Math.atan2(hy + 70, hx - 4) * 0.6));
      dam(c, u, x + d * (hx + 1), y + hy, d, gt, het ? 0.54 : nang ? 0.43 : [0.4, 0.43, 0, 0.41, 0.45, 0, 0.42, 0.4, 0.44][i], nang ? KN : KQ, i % 2 ? -1 : 1, cat); return;
    }
  }
  /* cú cuối: tụ lửa ở nắm tay kéo sau (T tới T+0,26), rồi hổ quyền: chớp ở nắm đấm, hổ bật ra, gầm, thân rã, tan thành lưỡi lửa và hạt châu, thưa dần, tàn lửa (khung 3-9 của tấm, 0-2 là lúc gồng) */
  var HT = [0, 0.05, 0.13, 0.44, 0.82, 1.04, 1.24, 1.45], HK = 0.64, TU = 0.26;
  /* hổ đã phóng thì sống riêng, người lướt đi hay ra chiêu khác nó vẫn bay. Đòn đánh gần: bật khỏi nắm đấm rồi gầm sát tay, không lao xa. HX, HV phải khớp PMF.lao, PMF.laoV (game/index.html) */
  var HX = 80, HV = 8, HY = 3;/* HY: hạ cho miệng hổ ngang nắm đấm */
  function hoBay(c, G, P) {
    var o = S.ho, u, i = 0, k, h, g0 = c.globalAlpha, DX = 0; if (!o || o.G !== G) return; u = G.t - o.t0; if (u < 0 || u >= HT[7] || !S.mok) { S.ho = null; return; } while (u >= HT[i + 1]) i++; h = (u - HT[i]) / (HT[i + 1] - HT[i]);
    k = HK * (i === 1 ? 0.86 + 0.14 * h : i === 2 ? 1 + 0.07 * Math.max(0, 1 - h / 0.25) + 0.01 * Math.sin(u * 50) : 1);
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.translate(o.x + o.d * (DX = u > 0.05 ? HX * (1 - Math.exp(-(u - 0.05) * HV)) : 0), o.y + (i ? HY : 0)); c.scale(o.d, 1);
    var ve = function (j, al) { if (al > 0.01) { j += 3; c.globalAlpha = g0 * al; c.drawImage(S.mimg, j % 4 * 400, (j / 4 | 0) * 250, 400, 250, -220 * k, -150 * k, 400 * k, 250 * k); } };
    var tr = i < 2 ? 0 : Math.max(0, (h - 0.5) / 0.5);/* tan chậm, khung sau hiện dần chồng lên khung trước */
    ve(i, i === 6 ? 1 - h : 1 - tr * tr); if (i >= 2 && i < 6) ve(i + 1, tr);
    /* đuôi lửa xoắn đỏ xanh, ngắn: mũi bám nắm đấm, miệng loe ôm gáy hổ. Hai khung chạy luân phiên cho xoáy, rồi đứt tại chỗ */
    if (S.dxok && u > 0.05 && u < 0.98) {
      var L = 40 + DX, kx = L / 335, ky = 0.5 * Math.min(1, 0.55 + DX / HX * 0.6), dv = function (j, al) { if (al > 0.01) { c.globalAlpha = g0 * al; c.drawImage(S.dximg, j * 360, 0, 360, 260, -DX - 10 - 16 * kx, -HY - 130 * ky, 360 * kx, 260 * ky); } }, w = 0.5 - 0.5 * Math.cos((u - 0.13) * 22), ta = Math.max(0, Math.min(1, (u - 0.56) / 0.14)), hi = Math.min(1, (u - 0.05) / 0.03);
      if (u < 0.13) dv(1, hi); else { dv(1, 1 - ta * ta); if (ta < 1) dv(2, w * (1 - ta)); dv(3, ta * Math.min(1, (0.98 - u) / 0.24)); }
    }
    c.restore(); var z = S.last; if (z && u < 0.5) { c.save(); c.setTransform(z.m); c.globalAlpha = z.a; c.imageSmoothingEnabled = true; c.drawImage(z.b, z.x, z.y, z.w, z.h); c.restore(); }/* người nằm trước lửa */
  }
  S.lienVe = function (c, G, P, HERO, tren) {/* tren: lượt vẽ trên lớp số sát thương, chỉ dành cho hổ (hoBay) */
    var q = P && P._pc; if (tren) { if (P && S.active(HERO, P)) hoBay(c, G, P); return; } if (!S.kok || !q || !q.lien || q.huy || P.deadAt || !S.active(HERO, P)) return; var n = G.t - q.t0 - LH.a, T = LH.b * LH.n, d = q.f, i, k, u, v7, x = P.x, y = P.y + SINK, W, a;
    if (n >= T + TU && n < T + TU + 0.12 && !q.ho && S.clip === 'vansuc' && S.i > 1) { q.ho = 1; v7 = D.f[S.cur]; S.ho = { G: G, t0: q.t0 + LH.a + T + TU, d: d, x: x + d * v7[6] * RS, y: y + v7[7] * RS }; }
    if (S.ho && S.ho.G === G && n < T + TU + 0.1 && q.ho && S.clip === 'vansuc') { v7 = D.f[S.cur]; if (v7.length > 6) { S.ho.x = x + d * v7[6] * RS; S.ho.y = y + v7[7] * RS; } }/* còn đang lao người thì dính nắm đấm */
    if (n < 0 || n > T + TU) return; c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (n < T + 0.2) { if (P.dashT > 0) { c.restore(); return; }/* mỗi cú đấm một quyền: phóng từ nắm tay, hết tầm thì mờ, cú sau nối vào ở độ cao khác */
      for (i = 0; i < LH.n; i++) { u = n - i * LH.b; if (u < 0 || u >= QT || q.bo >> i & 1) continue;/* bo: nhịp đang chạy áp sát, không đấm nên không có lửa */ quyen(c, i, u, x, y, d); }
    }
    if (n >= T && n < T + TU && S.mok) {/* gồng: lửa xoáy vào MỘT nắm tay sẽ đấm, ba cỡ lớn dần */
      u = (n - T) / TU; v7 = D.f[S.cur]; i = u < 0.3 ? 0 : u < 0.62 ? 1 : 2; c.translate(x + d * (v7.length > 6 ? v7[6] : -60) * RS, y + (v7.length > 6 ? v7[7] : -58) * RS); c.scale(d, 1); c.rotate(u * 2.4); k = 0.5 * (1 + 0.05 * Math.sin(n * 60)); c.drawImage(S.mimg, i * 400, 0, 400, 250, -200 * k, -150 * k, 400 * k, 250 * k);
    }
    c.restore(); var h = S.last; if (h) { c.save(); c.setTransform(h.m); c.globalAlpha = h.a; c.imageSmoothingEnabled = true; c.drawImage(h.b, h.x, h.y, h.w, h.h); c.restore(); }
    if (!(P.dashT > 0)) { i = Math.floor(n / LH.b); if (i >= 0 && i < LH.n && !(q.bo >> i & 1)) quyen(c, i, n - i * LH.b, x, y, d, 1); }/* lửa nằm sau người nên cánh tay và găng hiện trọn, chỉ hắt sáng lên cẳng tay */
  };
  function q0(q, P) { return q.dam ? (P.moving ? DM + 0.24 : DM + 0.36) : 0.23 + q.T + (P.moving ? 0.04 : 0.15); }
  /* V Kim Cang Nộ Mục: hai găng đập vào nhau (0,21 s) bật chớp, hai cánh lửa bung, mặt Kim Cang hiện trên đầu gầm, rồi vòng lửa xoay quanh người suốt 6 giây để biết còn buff; 1,5 giây cuối chớp tắt báo sắp hết.
   * truoc=0: lửa, vẽ SAU người nên không che nhân vật; 1: dải ngọc vòng trước hông */
  var NT = [0.2, 0.26];
  S.noMuc = function (c, rs, G, P, truoc) {
    var q = P._nm; if (!q || P.deadAt) return; var t = G.t - q.t0, con = q.u - G.t, m = rs / RS, k; if (t < NT[0] || con <= -0.3) return;
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (t < NT[1]) { if (truoc && S.nok) { k = 0.625 * m * (0.8 + 0.3 * (t - NT[0]) / 0.06); c.translate(0, -52 * m); c.drawImage(S.nimg, 0, 0, 334, 334, -169.4 * k, -187.8 * k, 334 * k, 334 * k); } c.restore(); return; }/* chớp giữa hai găng nằm trước người */
    c.restore();
  };
  /* Phục Hổ Hống: đầu hổ lửa SAU lưng, trên đầu người: tụ, há miệng gầm, rã thành lửa bay lên. vfx_ho_hong.webp ô 384, hàng 0 */
  var HGW = 122, HGY = -135;/* miệng hổ nằm trên đỉnh tóc, đỉnh đầu hổ dưới thanh tiến độ ở iPhone ngang */
  S.hong = function (c, rs, G, P) {
    var t = P._hh != null ? G.t - P._hh : 9; if (!S.hgok || t < 0 || t > 0.66 || P.deadAt) return; var m = rs / RS, g0 = c.globalAlpha;
    var O = function (i, a, k, dy) { if (a <= 0) return; var w = HGW * k * m; c.globalAlpha = g0 * Math.min(1, a) * 0.95; c.drawImage(S.hgimg, i * 384, 0, 384, 384, -w / 2, (HGY + dy) * m - w / 2, w, w); };
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (t < 0.13) O(0, Math.min(1, t / 0.05) * Math.min(1, (0.13 - t) / 0.03), 0.92 + 1.2 * t, 0);
    if (t > 0.10 && t < 0.42) { var b = Math.min(1, (t - 0.10) / 0.08); O(1, Math.min(1, (t - 0.10) / 0.03) * Math.min(1, (0.42 - t) / 0.08), 0.8 + 0.3 * b - 0.06 * Math.min(1, Math.max(0, t - 0.18) / 0.2), t < 0.34 ? Math.sin(t * 95) * 1.2 : 0); }
    if (t > 0.34) { var u = (t - 0.34) / 0.32; O(2, Math.min(1, u / 0.25) * (1 - u * u), 1.04 + 0.14 * u, -16 * u); }
    c.restore();
  };
  /* Vòng chấn của Hống, dưới đất: mép lửa lan liền mạch từ 0,35R tới R trong 0,24 s rồi tắt. NM = nửa bề ngang mép lửa của từng khung (px ô 384), nên mép luôn trùng vùng trúng R x 0,55R */
  var NM = [108, 175, 171];
  S.vongHong = function (c, f) {
    if (!S.hgok) return; var t = f.t, e = 1 - Math.pow(1 - Math.min(1, t / 0.24), 3), r = f.R * (0.35 + 0.65 * e) * (1 + 0.05 * Math.max(0, t - 0.24) / 0.22);
    var O = function (i, a) { if (a <= 0) return; var w = 384 * r / NM[i]; c.globalAlpha = a; c.drawImage(S.hgimg, i * 384, 384, 384, 384, f.x - w / 2, f.y - w * 0.488, w, w); };
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; O(0, Math.min(1, t / 0.03) * Math.min(1, (0.09 - t) / 0.03)); O(1, Math.min(1, (t - 0.05) / 0.03) * Math.min(1, (0.27 - t) / 0.08)); O(2, Math.min(1, (t - 0.19) / 0.06) * Math.min(1, (f.T - t) / 0.18)); c.restore();
  };
  /* Nội tại Bách Bát Liên Châu: hạt châu lớn lơ lửng quay quanh người, cứ 6 điểm là một bước: 6-36 hiện lần lượt 6 hạt, 42-72 lần lượt từng hạt sáng nhẹ, 78-108 lần lượt từng hạt bốc lửa. Hạt vừa lên mức thì phồng chớp một cái.
   * truoc=0: nửa sau, vẽ dưới người; 1: nửa trước */
  var hao = null, hN = 0, hT = -9;
  function muc3(N) { return Math.max(0, (N >= 18 ? 3 : N >= 12 ? 2 : N >= 6 ? 1 : 0) - 1); }
  S.lienChau = function (c, rs, G, P, truoc) {
    var n = P.chau || 0, N = Math.floor(n / 6 + 0.001), i, a, sn, z, w, x0, y0, muc, bat, m = rs / RS, q = G.t * 2.2; if (N !== hN) { hT = N > hN ? G.t : -9; hN = N; } if (!S.bok || N < 1 || P.deadAt) return;
    if (!hao) { hao = document.createElement('canvas'); hao.width = hao.height = 48; var g = hao.getContext('2d'), r = g.createRadialGradient(24, 24, 2, 24, 24, 24); r.addColorStop(0, 'rgba(255,200,90,1)'); r.addColorStop(0.45, 'rgba(255,125,35,.42)'); r.addColorStop(1, 'rgba(255,80,10,0)'); g.fillStyle = r; g.fillRect(0, 0, 48, 48); }
    var g0 = c.globalAlpha, day = P.chauDay ? Math.max(0, 1 - (G.t - P.chauDay) / 0.45) : 0; c.save(); c.translate(0, -50 * m); c.scale(m, m); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    var pc = P._pc, hv = 0, hx9 = 0, hy9 = 0, t9 = pc && pc.lien && !pc.huy ? G.t - pc.t0 - LH.a - LH.b * LH.n : -1, v9 = D.f[S.cur];/* F vận sức: châu xoáy nhanh rồi hút vào nắm đấm, đấm xong bung trở ra */
    if (t9 > 0 && t9 < TU + 0.5) { hv = t9 < TU ? Math.pow(t9 / TU, 2.2) : t9 < TU + 0.12 ? 1 : 1 - (t9 - TU - 0.12) / 0.38; q += t9 < TU ? t9 * t9 * 26 : TU * TU * 26; if (v9.length > 6) { hx9 = v9[6] * RS; hy9 = v9[7] * RS + 50; } }
    if (t9 >= TU && t9 < TU + 0.12) { c.restore(); return; }
    var t8 = pc && pc.dam && S.gcok ? G.t - pc.t0 : -1; if (t8 >= 0 && t8 < DM + 0.02) {/* C2: châu xoáy nhanh rồi hút xuống dưới bàn chân, dồn thành một hạt lớn */
      hv = Math.min(1, Math.pow(t8 / (DM * 0.72), 1.8)); q += t8 * t8 * 60; hx9 = GX / m; hy9 = 50 - 12 / m;
      if (!truoc && t8 > DM * 0.45) S.hatLon(c, hx9, hy9 + 3, muc3(N), 0, (0.12 + 0.24 * Math.min(1, (t8 - DM * 0.45) / (DM * 0.4))) / m, 1); if (hv >= 1) { c.restore(); return; } }
    for (i = 0; i < Math.min(6, N); i++) {
      a = q + i * 1.0472; sn = Math.sin(a); if (sn >= 0 !== !!truoc) continue; muc = Math.min(2, Math.floor((N - 1 - i) / 6)); bat = (N - 1) % 6 === i && G.t - hT < 0.3 && G.t >= hT ? 1 - (G.t - hT) / 0.3 : 0;
      z = (1 + 0.16 * sn) * (1 + 0.35 * bat); x0 = Math.cos(a) * 56 * (1 + 0.25 * day); y0 = sn * 17 + 5 * Math.sin(G.t * 2.4 + i * 2.1); if (hv) { x0 += (hx9 - x0) * hv; y0 += (hy9 - y0) * hv; z *= 1 - 0.45 * hv; }
      if (muc || bat) { w = (muc === 2 ? 26 : 19) * z; c.globalCompositeOperation = 'lighter'; c.globalAlpha = g0 * (muc === 2 ? 0.5 + 0.12 * Math.sin(G.t * 9 + i) : 0.32); c.drawImage(hao, x0 - w / 2, y0 - w / 2, w, w); c.globalCompositeOperation = 'source-over'; }
      w = 0.19 * z * (1 + 0.2 * day); c.globalAlpha = g0; var fr = muc < 2 ? muc : 2 + Math.floor(G.t * 11 + i * 1.7) % 4; c.drawImage(S.bimg, fr * 108, 0, 108, 124, x0 - 54 * w, y0 - 74 * w, 108 * w, 124 * w);/* mỗi hạt lệch nhịp lửa */
    }
    c.restore();
  };
  /* chọn khung cho nhân vật trong trận */
  var XD = [[0, 'vansuc', 0], [0.09, 'slam', 0], [0.2, 'slam', 1], [0.39, 'slam', 2], [0.47, 'bay', 3], [0.84, 'dam', 1], [0.95, 'dam', 2]];
  function pick(an, P, G, fi) {
    S.hop = 0;
    if (st.G !== G) { st.G = G; S.vx = S.vx.filter(function (e) { return e.G === G; }); st.atk = null; st.face = 0; st.hitT0 = st.movT0 = st.brkT0 = -9; st.av = st.hurt = st.brk = 0; st.mov = false; }
    var t = G.t, pose = P.attackPose, n, i;
    if (P.deadAt) return set('death', byMs('death', performance.now() - P.deadAt));
    if (P._xp) { st.atk = null; n = t - P._xp.t0; S.vx = []; for (i = 0; i < XD.length - 1 && n >= XD[i + 1][0];) i++; P._xLift = 0;/* không nhấc người bằng code (chủ game: sượng), muốn nhún thì phải có khung nhón chân */ return set(XD[i][1], XD[i][2]); }
    /* X: khuỵu lấy đà, bật vung tay gọi chưởng, bổ tay, chống tay xuống đất đúng lúc chưởng chạm (0,48 s), ghì, đứng dậy */
    n = P._nem ? t - P._nem.t0 : 9; if (n >= 0 && n < (P.moving ? 0.3 : 0.42) && !(P.dashT > 0)) { st.atk = null; st.av = P.av > 0 ? P.av : 0; st.mov = !!P.moving; st.movT0 = -9; st.hurt = P.hurt; st.face = P._nem.f; return set('nem', n < 0.13 ? 0 : n < 0.3 ? 1 : 2); }/* Q: lấy đà, ném, thu */
    n = P._nm ? t - P._nm.t0 : 9; if (n < (P.moving ? 0.42 : 0.62) && !(P.dashT > 0)) { st.atk = null; st.av = P.av > 0 ? P.av : 0; st.mov = !!P.moving; st.movT0 = -9; st.hurt = P.hurt; st.face = P.facing < 0 ? -1 : 1; return set('dapgang', n < 0.14 ? 0 : n < 0.2 ? 1 : n < 0.44 ? 2 : 3); }/* V: dang tay, chụm, đập găng gầm, gồng */
    n = P._hh != null ? t - P._hh : 9; if (n >= 0 && n < 0.34 && !P.moving && !(P.av > 0) && !(P.dashT > 0)) { st.atk = null; st.av = 0; st.mov = false; st.hurt = P.hurt; return set('dapgang', n < 0.24 ? 2 : 3); }/* Phục Hổ Hống: gầm (mượn dáng của V); đang đánh hay đang chạy thì không chen */
    var q = P._pc; n = q ? t - q.t0 : 9;/* C: bật nhảy, bay đá, đáp · nhịp 2: nhấc chân, dậm, dậy */
    if (q && q.lien && n >= 0 && (n < LH.e && !(P.moving && t > (P._gRoot || 0)) || n < LH.e + 0.45 && !(P.av > 0) && !P.moving) && !(P.dashT > 0) && !q.huy) {/* F: loạt đấm rồi móc ngược */
      st.atk = null; st.av = P.av > 0 ? P.av : 0; st.mov = !!P.moving; st.movT0 = -9; st.hurt = P.hurt; st.face = q.f; var j = Math.floor((n - LH.a) / LH.b);
      if (n < LH.a) return set('lien', 0); if (j < LH.n) { if (q.bt != null && t - q.bt < 0.08) { S.lk = -1; return set('run', Math.floor((q.cd || 0) / 24) % D.an.run.f.length); }/* đang chạy áp sát */ S.lk = j; var F0 = LH.f[j]; return F0 < 0 ? set(F0 === -1 ? 'punch_left' : 'punch_right', 1) : set('lien', F0); }
      n -= LH.a + LH.b * LH.n; S.lk = n < TU ? -1 : 99; return set('vansuc', n < 0.08 ? 0 : n < TU ? 1 : n < TU + 0.18 ? 2 : 3);/* thu quyền, kéo tay dồn lực (bỏ dáng tóc dựng: chủ game chê như đại chiêu), tung đấm, giữ đòn */
    } else S.lk = -1;
    if (q && !q.lien && n >= 0 && n < q0(q, P) && !(P.dashT > 0)) { st.atk = null; st.av = P.av > 0 ? P.av : 0; st.mov = !!P.moving; st.movT0 = -9; st.hurt = P.hurt; st.face = q.f; return q.dam ? set('dam', n < DM ? 0 : n < DM + 0.24 ? 1 : 2) : set('bay', n < 0.07 ? 0 : n < 0.16 + q.T ? 1 : n < 0.23 + q.T ? 2 : 3); }
    if (P.av > st.av + 1e-6) {/* vừa bắt đầu một đòn */
      var kick = pose === 'tc_risingkick_c2' || pose === 'tc_sidekick_c1', a = kick ? 'attack3' : /^attack/.test(an) ? an : P.avAnim && TL[P.avAnim] ? P.avAnim : 'attack';
      st.atk = { t0: t, a: a, k: Math.max(0.6, Math.min(2.2, (P.avTotal || 0.2) * 1000 / TL[a].D)) };
    }
    st.av = P.av > 0 ? P.av : 0;
    if (P.hurt > st.hurt + 1e-6 && !st.atk && t - st.hitT0 > 0.4) st.hitT0 = t;/* đang ra đòn mà bị đánh: giữ đòn, chỉ chớp sáng */ st.hurt = P.hurt > 0 ? P.hurt : 0;
    if (P.moving && !st.mov) st.movT0 = t; st.mov = !!P.moving;
    if (P.brakeT > st.brk + 1e-6) st.brkT0 = t; st.brk = P.brakeT > 0 ? P.brakeT : 0;
    if (P.dashT > 0) { st.atk = null; if (P._bo && P._bo.ho && S.lok) return set('idle', 0);/* đang là hổ (S.hoLuot) */ st.lu = t; return set('luot', P.dashT > 0.13 ? 0 : P.dashT > 0.07 ? 1 : 2); }/* Lướt thường: nhún, bật, sải */
    if (st.lu != null && t - st.lu < 0.13 && t >= st.lu && !P.moving && !st.atk) return set('luot', 3);/* lướt xong đứng lại: phanh chân */
    if (st.atk) {/* đang chạy thì cắt phần thu tay, chuyển sang chạy ngay khi hết đòn */
      if (P.moving && !(P.av > 0) || an === 'run') { if (t - st.atk.t0 > 0.02) st.atk = null; }
      if (st.atk && (n = atkFrame((t - st.atk.t0) * 1000)) != null) {/* vừa chạy vừa đấm A, B: chân vẫn chạy đủ nhịp, chỉ đổi tay */
        if (st.atk.a === 'attack3' && (st.atk.nhay || P.moving && !(t < (P._gRoot || 0)) && t - st.atk.t0 < 0.05)) {/* đá C lúc đang chạy: nhảy đá (dáng của Phi Cước), chân rời đất nên không trượt; đáp xuống đúng nhịp chạy */
          st.atk.nhay = 1; n = (t - st.atk.t0) * 1000 / st.atk.k; if (n < 335) { if (n < 62) return set('run', Math.floor((P.runPh || 0) / 24) % 6); S.hop = 15 * Math.sin(Math.PI * (n - 50) / 290); return set('bay', n < 118 ? 0 : n < 290 ? 1 : 2); }
          st.atk = null; return P.moving ? set('run', Math.floor((P.runPh || 0) / 24) % D.an.run.f.length) : set('bay', 3); }
        if (P.moving && !(t < (P._gRoot || 0)) && st.atk.a !== 'attack3' && D.an.cdx) { var cd = S.i === 1 ? (st.atk.a === 'attack2' && D.an.cdg ? 'cdg' : 'cdx') : 'run'; var nh = Math.floor((P.runPh || 0) / 24) % 6; if (cd !== 'run' && Math.cos(P.moveAng || 0) * (st.atk.f || (P.facing < 0 ? -1 : 1)) < -0.2) nh = 5 - nh;/* đấm ngược hướng chạy: chân bước lùi */ return set(cd, nh); }
        return n; } st.atk = null;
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
  S.reach = function (HERO, P) { return S.ok && (!!st.atk || P.dashT > 0 && !!P._bo && !!P._bo.ho) && !P.deadAt && S.active(HERO, P) ? 22 : 0; };
  /* nắm tay của khung đang vẽ, tính theo px thế giới từ chân (cho ánh sáng, hiệu ứng) */
  S.fist = function () { var r = D && D.f[S.cur]; return r && r.length > 6 ? [r[6] * RS, r[7] * RS] : null; };
  S.active = function (HERO, P) { return S.on && !!HERO && /^hero_/.test(HERO.id || '') && !(P && P.form === 'god'); };
  /* main: vẽ nhân vật trong trận; ngoài ra là sảnh, ảnh đại diện, tàn ảnh. Trả false để game dùng cách vẽ cũ. */
  S.draw = function (c, main, an, fi, x, y, f, sc, alpha, hurt, HERO, P, G) {
    if (!S.active(HERO, main ? P : null)) return false; if (!S.ok) { S.load(); if (!S.dok || (main && P && G)) return true; }/* chưa tải xong thì chưa vẽ; không bao giờ vẽ tạm nhân vật khác */
    var n = main && P && G ? (S.cur = pick(an, P, G, fi)) : an === 'idle' || !G ? D.an.idle.f[byMs('idle', performance.now(), true)] : S.cur;
    if (main && P && G) { f = faceOf(an, P, f); if (P.deadAt) { alpha = 1; hurt = false; } }/* gục: thời gian trận đứng lại nên chớp bất tử bị kẹt, vẽ đặc */
    var r = D.f[n], m = c.getTransform(), dev = Math.hypot(m.a, m.b) || 1, rs = RS * sc / (HERO.SC || 1), s = rs * dev, ga = c.globalAlpha, b;
    if (main && P) y += (P._xLift || 0) - (G ? S.hop || 0 : 0) + SINK;
    if (main && P && G && st.atk && S.vok && !st.atk.v && VT[st.atk.a] && r.length > 6) { st.atk.v = 1; S.vx.push({ G: G, a: st.atk.a, t0: G.t, x: x + r[6] * rs * (f < 0 ? -1 : 1), y: y + r[7] * rs, d: f < 0 ? -1 : 1, P: P, px: P.x, py: P.y }); }
    if (main && P && G && P._bo && S.an(HERO, P, G)) {/* đang là hổ: chỉ vẽ bóng và hổ, không vẽ người, chuỗi hạt hay mắt */
      c.save(); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(P.x, P.y, 46, 8, 0, 0, 6.2832); c.fill(); c.restore(); S.last = null; S.luotPhu(c, G, P); S.hoLuot(c, G, P, true); return true;
    }
    if (main && P && G && P._bo) { S.luotPhu(c, G, P); S.gio(c, G, P); }
    c.save();
    if (main && P) {/* bóng đổ ôm hai bàn chân, luôn nằm dưới đất dù người nhấc lên */
      var lie = S.clip === 'death' && S.i > 0, F = feet(n), dir = f < 0 ? -1 : 1, up = -(P._xLift || 0) + (G ? S.hop || 0 : 0), k = up > 0 ? Math.max(0.35, 1 - up / 90) : 1; if (G && P._pc && P._pc.dam && G.t - P._pc.t0 > DM - 0.01 && G.t - P._pc.t0 < 0.9) k *= 0.2;/* đứng giữa lửa: bóng đen làm ám xanh */
      var E = function (x, y, a, b, o) { c.fillStyle = 'rgba(0,0,0,' + o * k + ')'; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 6.2832); c.fill(); };
      E(P.x + (lie ? -18 * dir : 0), P.y, lie ? 52 : 34, lie ? 9 : 8, 0.34);/* bóng loang của thân */
      if (!lie) {
        for (var q = 0; q < F.length; q++) { var fx = P.x + F[q][0] * rs * dir, fy = P.y + SINK + F[q][1] * rs, w = F[q][2] * rs; E(fx, fy - 1, w + 4, 4, 0.4); E(fx, fy - 0.6, w + 1.5, 2.4, 0.65); }/* bóng tiếp xúc sát đế */
      }
    }
    if (alpha != null) c.globalAlpha = ga * alpha;
    if (main && G && S.vok) { c.save(); if (S.base) c.setTransform(S.base); vdraw(c, G, 0); c.restore(); }/* lớp sau dùng hệ tọa độ chưa nghiêng theo dáng, nếu không sẽ lệch lớp trước thành hình kép */
    c.translate(x, y); c.scale(f < 0 ? -1 : 1, 1); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    var kt = n === D.an.idle.f[0] && (!main || !G || S.clip === 'idle') ? nhipTho(main && G ? G.t : performance.now() / 1000, s) : 0;
    b = tho(n, s, '', kt); if (main && P && G) S.last = { G: G, t: G.t, m: c.getTransform(), a: c.globalAlpha, b: b, x: r[4] * rs - 2 / dev, y: r[5] * rs - 2 / dev, w: b.width / dev, h: b.height / dev };
    if (main) { deo(c, rs, 0); if (P && G) { S.hong(c, rs, G, P); S.noMuc(c, rs, G, P, 0); S.lienChau(c, rs, G, P, 0); } if (P && G) luong(c, rs, 0, G, P); }
    if (main && P && G && P._nm && P._nm.u > G.t && G.t - P._nm.t0 > 0.24) {/* V đang bật: viền sáng thở nhẹ, còn 1,2 giây thì chớp */ var vc = P._nm.u - G.t, vb = vien(n, s, kt), va = c.globalAlpha; c.globalAlpha = va * Math.min(1, (G.t - P._nm.t0 - 0.24) / 0.15) * Math.min(1, vc / 0.2) * (vc < 1.2 ? 0.6 + 0.3 * Math.cos((1.2 - vc) * 21) : 0.7 + 0.08 * Math.sin(G.t * 4)); c.drawImage(vb, r[4] * rs - (2 + vb._p) / dev, r[5] * rs - (2 + vb._p) / dev, vb.width / dev, vb.height / dev); c.globalAlpha = va; }
    c.drawImage(b, r[4] * rs - 2 / dev, r[5] * rs - 2 / dev, b.width / dev, b.height / dev);
    if (main) { deo(c, rs, 1); if (P && G) { luong(c, rs, 1, G, P); S.lienChau(c, rs, G, P, 1); S.noMuc(c, rs, G, P, 1); S.chauLon(c, rs, G, P); } }
    if (hurt) { c.globalAlpha *= 0.28; b = tho(n, s, 'w', kt); c.drawImage(b, r[4] * rs - 2 / dev, r[5] * rs - 2 / dev, b.width / dev, b.height / dev); }
    c.restore(); if (main && P && G && P._bo) { S.hoLuot(c, G, P, false); } return true;
  };
})();
