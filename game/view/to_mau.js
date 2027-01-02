/* Tơ máu chạy trên mặt đất từ các quan tài về bàn tay Huyết Thi Vương (chủ game 02/01/2027). Chỉ vẽ, không đổi máu, tầm, sát thương.
 * TM.ve(c, nguon, x, y, t, {moc, nac, nhe}): nguon = [{x,y}] chân quan tài; x,y = chỗ bàn tay cắm đất; moc 0..1 = tơ bò được tới đâu; nac 1..3 = no máu, tơ dày dần */
(function () {
  'use strict';
  var N = 34, px = [], py = [], nx = [], ny = [];
  function duong(a, x, y, k, t) {
    var dx = x - a.x, dy = y - a.y, L = Math.hypot(dx, dy) || 1, ux = -dy / L, uy = dx / L, pha = a.x * .013 + a.y * .021, cong = Math.sin(pha * 5) > 0 ? 1 : -1;
    for (var i = 0; i <= N; i++) {
      var u = i / N, m = Math.sin(Math.PI * u), o = cong * m * L * .11 + m * (Math.sin(u * 10 + pha) * 15 + Math.sin(u * 17 - t * 2.4 + pha) * 4); if (k) o += m * (13 + k * 4) * Math.sin(u * (8 + k * 2.3) + k * 2.1 + pha - t * 1.6);
      px[i] = a.x + dx * u + ux * o; py[i] = a.y + dy * u + uy * o * .62;
    }
    for (i = 0; i <= N; i++) { var p = Math.max(0, i - 1), q = Math.min(N, i + 1), ex = px[q] - px[p], ey = py[q] - py[p], l = Math.hypot(ex, ey) || 1; nx[i] = -ey / l; ny[i] = ex / l; }
  }
  /* bề dày nửa sợi: nhỏ ở quan tài, dày về tay; cục máu chạy tới làm sợi phồng lên */
  function day(u, k, t, w) { var b = 0; for (var j = 0; j < 2; j++) { var d = u - ((t * .75 + j * .5 + k * .29) % 1.15 - .05); b += Math.exp(-d * d * 420); } return w * (.38 + .62 * u) + b * w * 1.15; }
  function dai(c, M, k, t, w, them, mau) {
    var i, r; c.fillStyle = mau; c.beginPath();
    for (i = 0; i <= M; i++) { r = day(i / N, k, t, w) * (i === M && M < N ? .2 : 1) + them; if (i) c.lineTo(px[i] + nx[i] * r, py[i] + ny[i] * r); else c.moveTo(px[i] + nx[i] * r, py[i] + ny[i] * r); }
    for (i = M; i >= 0; i--) { r = day(i / N, k, t, w) * (i === M && M < N ? .2 : 1) + them; c.lineTo(px[i] - nx[i] * r, py[i] - ny[i] * r); }
    c.closePath(); c.fill();
  }
  function re(c, k, M, w, them, mau) {/* nhánh tơ con đâm ra hai bên */
    c.strokeStyle = mau; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = w * .55 + them * 2; c.beginPath();
    for (var i = 4 + k; i < M - 2; i += 5) { var s = (i + k) % 2 ? 1 : -1, l = 11 + (i * 7 + k * 5) % 12, ex = nx[i] * s, ey = ny[i] * s * .8, tx = ny[i], ty = -nx[i]; c.moveTo(px[i], py[i]); c.lineTo(px[i] + ex * l * .55 - tx * l * .35, py[i] + ey * l * .55 - ty * l * .35); c.lineTo(px[i] + ex * l - tx * l * .95, py[i] + ey * l - ty * l * .95); }
    c.stroke();
  }
  function ve(c, nguon, x, y, t, o) {
    o = o || {}; var moc = o.moc == null ? 1 : o.moc, nac = o.nac || 1, so = o.nhe ? 3 : 4, W = 2.5 + nac * .65, s, k, L = [['#16080a', 2.6], ['#7d0f16', 0]];
    c.save();
    for (s = 0; s < nguon.length; s++) {
      var a = nguon[s];
      c.fillStyle = 'rgba(60,6,10,.55)'; c.beginPath(); c.ellipse(a.x, a.y, 30, 12, 0, 0, 7); c.fill();
      for (k = so - 1; k >= 0; k--) {
        var M = Math.round(N * Math.min(1, moc * (1.15 - k * .07))); if (M < 2) continue; var w = W * (k ? .36 : 1.15);
        duong(a, x, y, k, t);
        if (!k) re(c, k, M, w, L[0][1], L[0][0]); dai(c, M, k, t, w, k ? 1.7 : L[0][1], L[0][0]);
        if (!k) re(c, k, M, w, 0, '#a3141c'); dai(c, M, k, t, w, 0, '#b3161f'); if (!k) dai(c, M, k, t, w * .4, 0, '#ff4a3c');
      }
    }
    if (moc >= .85) {/* chỗ bàn tay cắm: mạch máu tụ lại, đập theo nhịp */
      var n = Math.min(1, (moc - .85) / .15), d = 1 + Math.sin(t * 8) * .07; c.translate(x, y); c.scale(1, .5); 
      var R = (20 + nac * 5) * n * d; c.fillStyle = 'rgba(255,50,40,.20)'; c.beginPath(); c.arc(0, 0, R * 2.1, 0, 7); c.fill();
      var vong = [['#16080a', 3], ['#8d1119', 0], ['#ff4a3c', -R * .45]];
      for (k = 0; k < 3; k++) { var r = R + vong[k][1]; c.fillStyle = vong[k][0]; c.beginPath(); for (var g = 0; g <= 28; g++) { var A = g / 28 * Math.PI * 2, q = r * (g % 2 ? .74 : 1 + .16 * Math.sin(g * 2.7)); c.lineTo(Math.cos(A) * q, Math.sin(A) * q); } c.fill(); }
    }
    c.restore();
  }
  /* tia máu bay trên không từ khắp nơi cắm về bàn tay: mỗi tia là vệt cong, đầu tròn to, đuôi nhọn, có viền đen như nét nhân vật. nac càng cao càng nhiều tia */
  function bay(c, x, y, t, o) {
    o = o || {}; var n = Math.round((o.nhe ? 8 : 13) * (.75 + .25 * (o.nac || 1))), al = o.al == null ? 1 : o.al; c.save();
    for (var k = 0; k < n; k++) {
      var T = 1.15 + (k * 37 % 10) * .06, q = t / T + k * .381, v = q % 1, h = Math.floor(q) * 7 + k * 13, A = (h * 2.399) % 6.283, R = 250 + (h * 53 % 130), x0 = x + Math.cos(A) * R, y0 = y - 30 + Math.sin(A) * R * .62, be = h % 2 ? 1 : -1, cx = (x0 + x) / 2 - Math.sin(A) * be * R * .34, cy = (y0 + y) / 2 + Math.cos(A) * be * R * .2 - 46;
      var e = v * v * (1.6 - .6 * v), d0 = Math.max(0, e - .06 - .52 * Math.sin(Math.PI * Math.min(1, v * 1.05))), P = [], i;
      for (i = 0; i <= 18; i++) { var u = d0 + (e - d0) * i / 18, w = 1 - u, lg = Math.sin(u * 12 + k * 1.7 - t * 3) * 13 * Math.sin(Math.PI * Math.min(1, u)); P.push([w * w * x0 + 2 * w * u * cx + u * u * x - Math.sin(A) * lg, w * w * y0 + 2 * w * u * cy + u * u * (y - 8) + Math.cos(A) * lg * .8]); }
      c.globalAlpha = al * Math.min(1, v * 7); var r = 2.6 + (k % 3) * 1.1;
      [['#16080a', 2.4, 1], ['#b3161f', 0, 1], ['#ff4a3c', 0, .42]].forEach(function (L) {
        c.fillStyle = L[0]; c.beginPath(); var tr = [], i, a, b, l, g, ux, uy;
        for (i = 0; i <= 18; i++) { a = P[Math.max(0, i - 1)]; b = P[Math.min(18, i + 1)]; ux = b[0] - a[0]; uy = b[1] - a[1]; l = Math.hypot(ux, uy) || 1; g = r * Math.pow(Math.sin(Math.PI * Math.min(.5, i / 30) ), .9) * (i > 15 ? 1 - (i - 15) * .2 : 1) * L[2] + L[1] * Math.min(1, i / 3); tr.push([P[i][0] - uy / l * g, P[i][1] + ux / l * g, P[i][0] + uy / l * g, P[i][1] - ux / l * g, g]); }
        c.moveTo(tr[0][0], tr[0][1]); for (i = 1; i <= 18; i++) c.lineTo(tr[i][0], tr[i][1]); c.arc(P[18][0], P[18][1], tr[18][4], 0, 7); for (i = 18; i >= 0; i--) c.lineTo(tr[i][2], tr[i][3]); c.fill();
      });
    }
    c.restore();
  }
  window.TM = { ve: ve, bay: bay };
})();
