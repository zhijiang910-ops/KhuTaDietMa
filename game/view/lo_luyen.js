/* 02/01/2027 LÒ LUYỆN ĐAN / LÒ RÈN: lửa trong chính hình lò cháy động (uốn từng dải ngang), tàn lửa bay lên; luyện xong thì lửa bùng cao.
 * Chỉ chạy khi canvas đang hiện trong bảng, 30 khung/giây; Giảm hiệu ứng: đứng yên. Hình tách: cong_cu/claude/lo_luyen_tach.py */
(function () {
'use strict';
var D = 'assets/ui/hud/', IM = {}, SP = [], raf = 0, last = 0, bungT = -9, t0 = 0;
function im(f) { var i = IM[f]; if (!i) { i = IM[f] = new Image(); i.onload = function () { start(); }; i.src = D + f + '?v=0201'; } return i.complete && i.naturalWidth ? i : null; }
/* vẽ một lớp lửa: chia dải 3px, càng lên cao càng lượn; chân lửa đứng yên */
function lua(c, g, x, y, w, h, t, a, pha, lat, bien) {
  /* dải cắt đúng hàng điểm ảnh (toạ độ nguyên), không chồng mép nhau: không ra sọc ngang */
  if (a <= 0.01) return; var Y0 = Math.round(y), Y1 = Math.round(y + h), B = 2, yy, u, dx, sy, sh; c.globalAlpha = a; c.save(); if (lat) { c.translate(x * 2 + w, 0); c.scale(-1, 1); }
  for (yy = Y0; yy < Y1; yy += B) {
    sh = Math.min(B, Y1 - yy); u = 1 - (yy - Y0) / (Y1 - Y0); sy = (1 - u) * g.height; dx = (Math.sin(u * 7 - t * 5.2 + pha) * 0.6 + Math.sin(u * 13 - t * 8.7 + pha * 2.1) * 0.4) * u * u * w * bien;
    c.drawImage(g, 0, sy, g.width, Math.max(0.5, Math.min(g.height - sy, sh / h * g.height)), x + dx, yy, w, sh);
  }
  c.restore();
}
var MAU = { dan: ['#7af5c8', '#a98bff'], ren: ['#6ef0e6', '#ff5f8a'] };
function tan(c, k, s, ox, oy, dt, bung) {
  var n = bung > 0 ? 26 : 7, p, i; while (SP.length < n && Math.random() < (bung > 0 ? 0.9 : 0.25)) SP.push({ x: 256 + (Math.random() - 0.5) * (k === 'dan' ? 150 : 110), y: k === 'dan' ? 175 : 40, vx: (Math.random() - 0.5) * 26, vy: -(50 + Math.random() * 70) * (1 + bung), t: 0, T: 0.7 + Math.random() * 0.9, m: MAU[k][Math.random() * 2 | 0], r: 0.7 + Math.random() * 1.1 });
  c.lineCap = 'round';
  for (i = SP.length; i--;) { p = SP[i]; p.t += dt; if (p.t > p.T) { SP.splice(i, 1); continue; } p.vx += Math.sin(p.t * 9 + p.r * 20) * 90 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    c.globalAlpha = Math.sin(Math.PI * p.t / p.T); c.strokeStyle = p.m; c.lineWidth = p.r * 1.5 * s; c.beginPath(); c.moveTo(ox + p.x * s, oy + p.y * s); c.lineTo(ox + (p.x - p.vx * 0.05) * s, oy + (p.y - p.vy * 0.05) * s); c.stroke(); }
}
function ve(cv, t, dt) {
  var k = cv.dataset.lo, r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * d), H = Math.round(r.height * d); if (W < 8 || H < 8) return;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  var c = cv.getContext('2d'), b = Math.max(0, 1 - (t - bungT) / 1.3), bung = b * b, dinh = k === 'dan' ? 10 : -95, day = 490, s = Math.min(H / (day - dinh), W / 420), ox = W / 2 - 256 * s, oy = H - day * s - Math.max(0, H - (day - dinh) * s) * 0.42, l = im('lo_dan_lua.webp'), than, m, nh = 0.5 + 0.5 * Math.sin(t * 3.1) * Math.sin(t * 7.3);
  c.clearRect(0, 0, W, H); c.imageSmoothingQuality = 'high';
  /* bóng lò dưới đất */
  c.save(); c.translate(W / 2, oy + (k === 'dan' ? 470 : 462) * s); c.scale(1, 0.16); var gr = c.createRadialGradient(0, 0, 0, 0, 0, 190 * s); gr.addColorStop(0, 'rgba(0,0,0,.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(-190 * s, -190 * s, 380 * s, 380 * s); c.restore();
  if (k === 'dan') {
    than = im('lo_dan_than.webp'); if (!than || !l) return;
    c.globalAlpha = 1; c.drawImage(than, ox, oy, 512 * s, 512 * s);
    var h = 170 * (1.02 + 0.08 * nh + 0.75 * bung), w = 220 * (1 + 0.12 * bung), y = 207 - h; c.globalCompositeOperation = 'lighter';
    lua(c, l, ox + (260 - w / 2) * s, oy + (y + h * 0.14) * s, w * s, h * 0.86 * s, t * 0.8, 0.5, 2.4, 1, 0.09); lua(c, l, ox + (260 - w / 2) * s, oy + y * s, w * s, h * s, t, 0.95, 0, 0, 0.075);
    c.globalCompositeOperation = 'source-over';
  } else {
    than = im('ui_forge_furnace.webp'); m = im('lo_ren_lua.webp'); if (!than || !m || !l) return;
    var h2 = 128 * (1.02 + 0.1 * nh + 0.8 * bung), w2 = 190 * (1 + 0.15 * bung); c.globalCompositeOperation = 'lighter';
    lua(c, l, ox + (246 - w2 / 2) * s, oy + (44 - h2 * 0.8) * s, w2 * s, h2 * 0.8 * s, t * 0.8, 0.55, 2.4, 1, 0.1); lua(c, l, ox + (246 - w2 / 2) * s, oy + (44 - h2) * s, w2 * s, h2 * s, t, 0.95, 0, 0, 0.085);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.drawImage(than, ox, oy, 512 * s, 512 * s);
    c.globalCompositeOperation = 'lighter'; lua(c, m, ox + 224 * s, oy + (146 - 6 * nh) * s, 236 * s, (230 + 6 * nh) * s, t * 1.15, 0.38 + 0.3 * nh + 0.4 * bung, 1.1, 0, 0.035); c.globalCompositeOperation = 'source-over';
  }
  c.globalCompositeOperation = 'lighter'; tan(c, k, s, ox, oy, dt, bung); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
function tick(now) {
  raf = 0; var L = document.querySelectorAll('canvas.loHoa'); if (!L.length) { SP.length = 0; return; }
  if (!document.hidden && now - last >= 31) { var dt = Math.min(0.06, (now - last) / 1000), i; last = now; t0 += dt; for (i = 0; i < L.length; i++) if (L[i].offsetParent) ve(L[i], t0, dt); }
  if (!api.tinh()) raf = requestAnimationFrame(tick);
}
function start() { if (!raf) raf = requestAnimationFrame(tick); }
var api = window.LOHOA = { tinh: function () { return false; }, chay: start, bung: function () { bungT = t0; start(); } };
})();
