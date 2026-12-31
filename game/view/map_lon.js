/* 31/12 MAP LỚN HOANG THÔN (chủ game: map cũ quá ngắn, đi một tí là đụng). MỘT thế giới liền cho cả 5 ải, mỗi ải bắt đầu ở một khu.
 * Nguyên tắc: đất trống là chính; vật cản gom thành KHU ở xa nhau; giữa các khu chỉ có vật lẻ cách nhau xa; đèn dọc đường mòn dẫn hướng. Mọi số TẠM.
 * Quan tài, hũ, thùng KHÔNG đặt ở đây: chúng là vật đập được (VAT trong index.html), tránh nhầm với đồ trang trí.
 * Chỉ sinh dữ liệu vật (decor); vẽ, va chạm, cắt theo camera dùng lại engine map cũ. */
(function () {
  'use strict';
  var W = 14000, H = 9000;
  /* khu: [tên, x, y, vật lớn, vật vừa]. Vật lớn đặt quanh sân đánh, vừa lọt mép màn hình (760x520 px), sân giữa trống */
  var KHU = [
    ['Cổng Làng', 1900, 6700, ['Am_nha2', 'Dp_ht_xe', 'Dp_tuongvo', 'Am_nha1'], ['Dp_phuonrach', 'Dp_ht_den', 'Dp_da', 'Am_caykho2']],
    ['Xóm Hoang', 4800, 2700, ['Am_nha1', 'Am_nha2', 'Am_nha1', 'Am_nha2', 'Am_nha1', 'Dp_ht_mieu'], ['Dp_ht_xe', 'Am_caykho1', 'Am_denlong']],
    ['Đồng Khô', 7300, 6500, ['Am_caykho1', 'Am_caykho2', 'Dp_ht_xe', 'Am_caykho1'], ['Dp_caychet', 'Dp_da', 'Dp_phuonrach']],
    ['Nghĩa Địa', 9900, 2700, ['Am_caykho1', 'Dp_ht_mieu', 'Am_caykho2', 'Dp_tuongvo'], ['Am_bia1', 'Am_bia2', 'Dp_bia', 'Am_bia1', 'Am_bia2', 'Dp_bia']],
    ['Mộ Tổ', 12200, 6500, ['Dp_tuongvo', 'Am_caykho2', 'Dp_tuongvo', 'Dp_ht_mieu', 'Am_caykho1'], ['Dp_bia', 'Dp_phuonrach', 'Dp_ht_den']]
  ];
  window.MAPLON = {
    W: W, H: H, KHU: KHU, bat: KHU.map(function (k) { return [k[1], k[2]]; }),
    /* add(tên,x,y,phóng,cóVaChạm) · R: ngẫu nhiên theo seed cố định */
    dung: function (add, R) {
      var rr = function (a, b) { return a + (b - a) * R(); }, pk = function (a) { return a[Math.floor(R() * a.length)]; }, i, j, k, x, y;
      KHU.forEach(function (q) {
        var n = q[3].length + 3, a0 = rr(0, 6.28);
        for (i = 0; i < n; i++) {/* vòng ngoài: vật lớn, chừa cung trống cho lối ra vào */
          var a = a0 + i / n * 6.283 + rr(-0.12, 0.12), d = rr(0.94, 1.12); x = q[1] + Math.cos(a) * d * 760; y = q[2] + Math.sin(a) * d * 520;
          add(q[3][i % q[3].length], x, y, rr(1.7, 1.95), true);
          for (j = 0; j < 3; j++) { var o = rr(1.22, 1.75), b = a + rr(-0.32, 0.32); add(pk(q[4]), q[1] + Math.cos(b) * o * 760, q[2] + Math.sin(b) * o * 520, rr(1.15, 1.4), true); }
        }
        if (q[0] === 'Nghĩa Địa') for (i = 0; i < 5; i++) for (j = 0; j < 6; j++) {/* hàng mộ thẳng lối hai bên sân */ x = q[1] + (i < 2 ? -1150 - i * 260 : 1150 + (i - 2) * 260) + rr(-24, 24); y = q[2] - 700 + j * 260 + rr(-20, 20); if (R() < 0.82) add(pk(['Am_bia1', 'Dp_bia', 'Am_bia2']), x, y, rr(1, 1.2), true); }
      });
      /* đồng trống giữa các khu: lưới 700 px, ô nào có thì một vật lẻ hoặc một cụm nhỏ */
      var xa = function (x, y, r) { return KHU.every(function (q) { return Math.hypot((x - q[1]) / 1.25, (y - q[2]) / 0.85) > r; }); };
      for (x = 350; x < W; x += 700) for (y = 350; y < H; y += 700) {
        var px = x + rr(-190, 190), py = y + rr(-190, 190), t = R(); if (px < 160 || py < 200 || px > W - 160 || py > H - 140 || !xa(px, py, 1250)) continue;
        if (t < 0.4) add(pk(['Am_caykho1', 'Am_caykho2', 'Dp_caychet', 'Dp_da', 'Dp_da', 'Dp_bia']), px, py, rr(1.4, 1.9), true);
        else if (t < 0.54) { add(pk(['Am_caykho1', 'Dp_ht_xe', 'Dp_tuongvo']), px, py, 1.7, true); for (k = 0; k < 2; k++) add(pk(['Dp_da', 'Am_bia2', 'Dp_caychet']), px + rr(170, 240) * (k ? 1 : -1), py + rr(-70, 90), 1.1, true); }
      }
      /* đường mòn: đèn lồng hai bên, dẫn từ khu này sang khu kế */
      for (k = 0; k < KHU.length - 1; k++) {
        var A = KHU[k], B = KHU[k + 1], dx = B[1] - A[1], dy = B[2] - A[2], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, s = 1;
        for (var u = 700; u < L - 600; u += 330) { s = -s; var cong = Math.sin(u / L * Math.PI) * 420 * (k % 2 ? 1 : -1); add('Am_denlong', A[1] + dx * u / L + nx * (cong + s * 120), A[2] + dy * u / L + ny * (cong + s * 120), 1.7, false); }
      }
      /* vật sát đất, không cản */
      for (i = 0; i < 520; i++) add(pk(['Dp_xuong', 'Dp_xuong', 'Dp_xuong', 'Dp_docxuong', 'Dp_xieng']), rr(80, W - 80), rr(120, H - 80), rr(0.5, 0.75), false);
      /* rìa thế giới */
      for (x = -30; x < W + 60; x += rr(110, 170)) { add(pk(['Am_caykho1', 'Am_caykho2', 'Dp_caychet']), x, rr(-20, 40), rr(1.2, 1.6), false); add(pk(['Am_caykho1', 'Am_caykho2']), x, H + rr(60, 150), rr(1.2, 1.6), false); }
      for (y = 60; y < H + 60; y += rr(130, 190)) { add(pk(['Am_caykho1', 'Am_caykho2']), rr(-70, -10), y, rr(1.2, 1.6), false); add(pk(['Am_caykho1', 'Am_caykho2']), W + rr(10, 70), y, rr(1.2, 1.6), false); }
    }
  };
})();
