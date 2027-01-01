/* 02/01/2027 LÒ LUYỆN ĐAN / LÒ RÈN: tranh lò liền cảnh (ChatGPT vẽ, nguon/lo_luyen) làm nền cả khung, than thở sáng, lửa liếm trên than, khói đan, tàn bay; luyện xong thì lửa bùng cao.
 * Chỉ chạy khi canvas đang hiện trong bảng, 30 khung/giây; Giảm hiệu ứng: đứng yên. */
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
/* ngọn lửa nhuộm màu than (giữ hình, đổi bảng màu theo độ sáng); dựng một lần */
var NH = {};
function nhuom(ten, bang) {
  if (NH[ten]) return NH[ten]; var g = im('lo_dan_lua.webp'); if (!g) return null; var o = document.createElement('canvas'); o.width = g.width; o.height = g.height; var c = o.getContext('2d'); c.drawImage(g, 0, 0);
  try { var D0 = c.getImageData(0, 0, o.width, o.height), d = D0.data, i, k, u, a, b; for (i = 0; i < d.length; i += 4) { u = Math.max(d[i], d[i + 1], d[i + 2]) / 255 * (bang.length - 1); k = Math.min(bang.length - 2, u | 0); u -= k; a = bang[k]; b = bang[k + 1]; d[i] = a[0] + (b[0] - a[0]) * u; d[i + 1] = a[1] + (b[1] - a[1]) * u; d[i + 2] = a[2] + (b[2] - a[2]) * u; } c.putImageData(D0, 0, 0); } catch (e) {}
  return NH[ten] = o;
}
var CAM = [[0, 0, 0], [120, 22, 4], [255, 92, 14], [255, 178, 70], [255, 240, 190]], KHOI = [[0, 0, 0], [22, 40, 42], [70, 110, 108], [150, 190, 180], [220, 240, 230]];
/* tranh: cỡ gốc, phần tranh phải giữ khi khung cắt bớt (0..1), vùng than, vệt than hắt xuống nền. Đo trên nguon/lo_luyen/LO_*_CHOT.png */
var TR = { dan: { f: 'lo_dan_canh.webp', w: 1044, h: 1507, gx: 0.5, gy: 0.62, than: [[405, 985, 222, 95], [290, 1195, 290, 90]], tan: [420, 615, 1040] },
  ren: { f: 'lo_ren_canh.webp', w: 1711, h: 919, gx: 0, gy: 0.7, than: [[235, 470, 475, 70], [400, 795, 380, 90]], tan: [280, 670, 505] } };
function tan(c, T, s, ox, oy, dt, bung) {
  var n = bung > 0 ? 30 : 8, p, i; while (SP.length < n && Math.random() < (bung > 0 ? 0.9 : 0.22)) SP.push({ x: T.tan[0] + Math.random() * (T.tan[1] - T.tan[0]), y: T.tan[2], vx: (Math.random() - 0.5) * 50, vy: -(110 + Math.random() * 170) * (1 + bung), t: 0, T: 0.8 + Math.random() * 1, r: 1.6 + Math.random() * 2 });
  c.lineCap = 'round';
  for (i = SP.length; i--;) { p = SP[i]; p.t += dt; if (p.t > p.T) { SP.splice(i, 1); continue; } p.vx += Math.sin(p.t * 9 + p.r * 20) * 190 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    c.globalAlpha = Math.sin(Math.PI * p.t / p.T); c.strokeStyle = p.t / p.T < 0.4 ? '#ffd58a' : '#ff7a2a'; c.lineWidth = Math.max(0.8, p.r * 1.5 * s); c.beginPath(); c.moveTo(ox + p.x * s, oy + p.y * s); c.lineTo(ox + (p.x - p.vx * 0.05) * s, oy + (p.y - p.vy * 0.05) * s); c.stroke(); }
}
function ve(cv, t, dt) {
  var k = cv.dataset.lo, T = TR[k], r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * d), H = Math.round(r.height * d); if (W < 8 || H < 8) return;
  var c = cv.getContext('2d'), b = Math.max(0, 1 - (t - bungT) / 1.3), bung = b * b, s = Math.max(W / T.w, H / T.h), ox = (W - T.w * s) * T.gx, oy = (H - T.h * s) * T.gy, nh = 0.5 + 0.5 * Math.sin(t * 3.1) * Math.sin(t * 7.3), g, q, i, w, h;
  if (cv.width !== W || cv.height !== H || cv._k !== k) { cv.width = W; cv.height = H; cv._k = k; var st = cv.style, ps = cv.closest('section') || cv.parentNode;
    st.background = 'url(' + D + T.f + '?v=0201) ' + (ox / d) + 'px ' + (oy / d) + 'px/' + (T.w * s / d) + 'px ' + (T.h * s / d) + 'px no-repeat';/* tranh là nền của canvas, mỗi khung chỉ vẽ phần động */
    ps.style.setProperty('--lox', ((ox + 470 * s) / d).toFixed(1) + 'px'); ps.style.setProperty('--loy', ((oy + 318 * s) / d).toFixed(1) + 'px'); ps.style.setProperty('--los', (270 * s / d).toFixed(1) + 'px'); }
  c.clearRect(0, 0, W, H); g = im(T.f); c.globalCompositeOperation = 'lighter';
  if (g) for (i = 0; i < T.than.length; i++) { q = T.than[i]; c.globalAlpha = Math.min(1, (i ? 0.3 : 0.15) + (i ? 0.35 : 0.45) * nh + bung); c.drawImage(g, q[0], q[1], q[2], q[3], ox + q[0] * s, oy + q[1] * s, q[2] * s, q[3] * s); }/* than thở: chính mảng than trong tranh sáng lên */
  q = nhuom('cam', CAM); if (!q) { c.globalCompositeOperation = 'source-over'; return; }
  if (k === 'ren') {
    var X0 = [345, 475, 602], W0 = [170, 215, 165], H0 = [120, 175, 130];
    for (i = 0; i < 3; i++) { h = H0[i] * (0.92 + 0.16 * Math.sin(t * (2.3 + i * 0.7) + i * 2) + 1.1 * bung); w = W0[i] * (1 + 0.2 * bung); lua(c, q, ox + (X0[i] - w / 2) * s, oy + (522 - h) * s, w * s, h * s, t * (0.9 + i * 0.07), 0.72 + 0.28 * bung, i * 2.1, i & 1, 0.1); }
  } else {
    c.save(); c.beginPath();/* lửa chỉ cháy trong lòng cửa lò */ c.moveTo(ox + 412 * s, oy + 1068 * s); c.lineTo(ox + 412 * s, oy + 985 * s); c.bezierCurveTo(ox + 420 * s, oy + 878 * s, ox + 610 * s, oy + 878 * s, ox + 620 * s, oy + 985 * s); c.lineTo(ox + 620 * s, oy + 1068 * s); c.clip();
    for (i = 0; i < 3; i++) { h = (i === 1 ? 128 : 92) * (0.94 + 0.14 * Math.sin(t * (2.6 + i) + i * 2) + 0.8 * bung); w = 120; lua(c, q, ox + (455 + i * 62 - w / 2) * s, oy + (1052 - h) * s, w * s, h * s, t * (0.95 + i * 0.06), 0.75 + 0.25 * bung, i * 1.9, i & 1, 0.08); }
    c.restore();
    var K2 = nhuom('khoi', KHOI); if (K2) for (i = 0; i < 2; i++) { h = (400 + 50 * Math.sin(t * 0.7 + i * 2)) * (1 + 0.35 * bung); w = 210; lua(c, K2, ox + (462 + i * 130 - w / 2) * s, oy + (545 - h) * s, w * s, h * s, t * 0.34 + i * 3, 0.22 + 0.06 * nh + 0.5 * bung, i * 2.3, i, 0.24); }/* khói đan từ lỗ nắp */
  }
  tan(c, T, s, ox, oy, dt, bung); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
function tick(now) {
  raf = 0; var L = document.querySelectorAll('canvas.loHoa'); if (!L.length) { SP.length = 0; return; }
  if (!document.hidden && now - last >= 31) { var dt = Math.min(0.06, (now - last) / 1000), i; last = now; t0 += dt; for (i = 0; i < L.length; i++) if (L[i].offsetParent) ve(L[i], t0, dt); }
  if (!api.tinh()) raf = requestAnimationFrame(tick);
}
function start() { if (!raf) raf = requestAnimationFrame(tick); }
var api = window.LOHOA = { tinh: function () { return false; }, chay: start, bung: function () { bungT = t0; start(); } };
})();
