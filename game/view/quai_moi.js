/* Quái vẽ mới cho Remake 2.0. Chỉ thay HÌNH theo loại quái có sẵn, không đổi máu, tốc độ, đòn đánh. Tắt để so: ?quaicu=1.
 * Đóng gói: cong_cu/claude/phuc_ma/dong_goi_quai.py. f: [x,y,rộng,cao,lệch neo x,lệch neo y] (px ảnh, neo = chân); ảnh gốc quay mặt sang PHẢI. */
(function () {
  'use strict';
  var S = window.QM = { on: !/[?&]quaicu=1(&|$)/.test(location.search) }, V = '?v=3012a';
  var D = {
    /* Vại Ma thay hình Ma Trơi: lao tới, há miệng phồng lửa rồi vỡ tung */
    hoa: { src: 'vai_ma', cao: 84, f: [[0,0,101,108,-45,-108],[103,0,100,108,-44,-107],[205,0,110,111,-48,-112],[317,0,104,112,-47,-110],[423,0,109,110,-49,-110],[534,0,104,111,-46,-110],[640,0,118,111,-48,-110],[760,0,108,111,-46,-110],[870,0,104,112,-46,-110],[0,114,116,112,-56,-111],[118,114,128,114,-62,-116],[248,114,116,62,-54,-60]],
      dung: [0, 1], di: [2, 3, 4, 5], danh: [6, 7], dau: 9, vo: [10, 11], nhip: 105, bong: 26 }
  };
  S.load = function (types, pend) {
    if (S.on) types.forEach(function (t) { var d = D[t]; if (!d || d.img) return; var i = d.img = new Image(); if (pend) pend.add(i);
      i.onload = function () { d.ok = true; if (pend) pend.delete(i); }; i.onerror = function () { d.fail = true; if (pend) pend.delete(i); }; i.src = 'assets_v2/quai/' + d.src + '.webp' + V; });
  };
  function get(t) { var d = S.on && D[t]; if (!d || d.fail) return null; if (!d.img) S.load([t]); return d.ok ? d : null; }
  /* bản đúng cỡ màn hình, nướng sẵn để nét và nhẹ */
  var bk = {}, nb = 0;
  function nuong(d, i, s, w) {
    var k = d.src + i + '|' + s.toFixed(3) + (w ? 'w' : ''), b = bk[k]; if (b) return b;
    var r = d.f[i], g; b = document.createElement('canvas'); b.width = Math.max(1, Math.round(r[2] * s)); b.height = Math.max(1, Math.round(r[3] * s)); g = b.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(d.img, r[0], r[1], r[2], r[3], 0, 0, b.width, b.height); if (w) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, b.width, b.height); }
    if (++nb > 90) { bk = {}; nb = 1; } return bk[k] = b;
  }
  function ve(c, d, i, k, w) { var m = c.getTransform(), dev = Math.hypot(m.a, m.b) || 1, r = d.f[i], b = nuong(d, i, k * dev, w); c.drawImage(b, r[4] * k, r[5] * k, r[2] * k, r[3] * k); }
  S.top = function (e) { var d = get(e.type); return d ? e.y - d.cao : null; };
  /* gọi khi khung vẽ đã dời về chân quái và đã lật theo hướng */
  S.draw = function (c, e, F, G) {
    var d = get(e.type); if (!d) return false;
    var k = d.cao / 108 * (e.trSc || 1), t = (G.t + (e.ph || 0)) * 1000, i, x = e._qx, y = e._qy, sx = 1, sy = 1;
    if (e._qt !== G.t) { if (x != null && G.t - e._qt < 0.2) e._qv = Math.hypot(e.x - x, e.y - y) / Math.max(1e-3, G.t - e._qt); e._qx = e.x; e._qy = e.y; e._qt = G.t; }
    if (e.st === 'fuse' || e.st === 'wind') { i = d.danh[e.st === 'fuse' && e.stT < 0.18 ? 1 : 0]; sx = 1 + 0.05 * Math.sin(G.t * 46); sy = 2 - sx; }
    else if (e.stun > 0 || F) i = d.dau;
    else if ((e._qv || 0) > 12) i = d.di[Math.floor(t / d.nhip) % d.di.length];
    else i = d.dung[Math.floor(t / 300) % 2];
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; c.scale(sx, sy); ve(c, d, i, k); if (F) { c.globalAlpha *= 0.4; ve(c, d, i, k, 1); } c.restore(); return true;
  };
  S.corpse = function (c, q) {
    var d = get(q.type); if (!d) return false; var u = q.t, i = u < 0.2 ? d.vo[0] : d.vo[1], k = d.cao / 108;
    c.save(); c.translate(q.x, q.y); c.scale(q.f < 0 ? -1 : 1, 1); if (i === d.vo[0]) { var z = 0.9 + 0.35 * Math.min(1, u / 0.2); c.scale(z, z); } if (u > 1.1) c.globalAlpha *= Math.max(0, (1.8 - u) / 0.7);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; ve(c, d, i, k); c.restore(); return true;
  };
})();
