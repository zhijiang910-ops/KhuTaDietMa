/* 31/12 MAP LỚN HOANG THÔN (chủ game: map cũ quá ngắn, đi một tí là đụng). MỘT thế giới liền cho cả 5 ải, mỗi ải bắt đầu ở một khu.
 * Nguyên tắc: đất trống là chính; vật cản gom thành KHU ở xa nhau; giữa các khu chỉ có vật lẻ cách nhau xa; đèn dọc đường mòn dẫn hướng. Mọi số TẠM.
 * Quan tài, hũ, thùng KHÔNG đặt ở đây: chúng là vật đập được (VAT trong index.html), tránh nhầm với đồ trang trí.
 * Chỉ sinh dữ liệu vật (decor); vẽ, va chạm, cắt theo camera dùng lại engine map cũ. */
(function () {
  'use strict';
  var W = 14000, H = 9000;
  /* khu: [tên, x, y, vật lớn, vật vừa]. Vật lớn đặt quanh sân đánh, vừa lọt mép màn hình (640x430 px), sân giữa trống */
  var KHU = [
    ['Cổng Làng', 1900, 6700, ['V2_nhangoi', 'V2_xebo', 'V2_nhatranh', 'V2_cay'], ['V2_da', 'V2_den', 'V2_caygay', 'V2_da']],
    ['Xóm Hoang', 4800, 2700, ['V2_nhatranh', 'V2_nhangoi', 'V2_gieng', 'V2_nhangoi', 'V2_nhatranh', 'V2_mieu'], ['V2_xebo', 'V2_caygay', 'V2_den']],
    ['Đồng Khô', 7300, 6500, ['V2_cay', 'V2_caygay', 'V2_xebo', 'V2_cay'], ['V2_caygay', 'V2_da', 'V2_gieng']],
    ['Nghĩa Địa', 9900, 2700, ['V2_cay', 'V2_mieu', 'V2_mo', 'V2_caygay'], ['V2_bia', 'V2_mo', 'V2_bia', 'V2_bia', 'V2_mo']],
    ['Mộ Tổ', 12200, 6500, ['V2_mieu', 'V2_cay', 'V2_bia', 'V2_mieu', 'V2_caygay'], ['V2_bia', 'V2_mo', 'V2_den']]
  ];
  window.MAPLON = {
    W: W, H: H, KHU: KHU, bat: KHU.map(function (k) { return [k[1], k[2]]; }),
    /* add(tên,x,y,phóng,cóVaChạm) · R: ngẫu nhiên theo seed cố định */
    dung: function (add, R) {
      var rr = function (a, b) { return a + (b - a) * R(); }, pk = function (a) { return a[Math.floor(R() * a.length)]; }, i, j, k, x, y;
      KHU.forEach(function (q) {
        var n = q[3].length + 3, a0 = rr(0, 6.28);
        for (i = 0; i < n; i++) {/* vòng ngoài: vật lớn, chừa cung trống cho lối ra vào */
          var a = a0 + i / n * 6.283 + rr(-0.12, 0.12), d = rr(0.94, 1.12); x = q[1] + Math.cos(a) * d * 640; y = q[2] + Math.sin(a) * d * 430;
          add(q[3][i % q[3].length], x, y, rr(0.95, 1.1), true);
          for (j = 0; j < 3; j++) { var o = rr(1.22, 1.75), b = a + rr(-0.32, 0.32); add(pk(q[4]), q[1] + Math.cos(b) * o * 640, q[2] + Math.sin(b) * o * 430, rr(0.88, 1.08), true); }
        }
        if (q[0] === 'Nghĩa Địa') for (i = 0; i < 5; i++) for (j = 0; j < 6; j++) {/* hàng mộ thẳng lối hai bên sân */ x = q[1] + (i < 2 ? -1150 - i * 260 : 1150 + (i - 2) * 260) + rr(-24, 24); y = q[2] - 700 + j * 260 + rr(-20, 20); if (R() < 0.82) add(pk(['V2_bia', 'V2_bia', 'V2_mo']), x, y, rr(0.9, 1.05), true); }
      });
      /* đồng trống giữa các khu: lưới 590 px, ô nào có thì một vật lẻ hoặc một cụm nhỏ */
      var xa = function (x, y, r) { return KHU.every(function (q) { return Math.hypot((x - q[1]) / 1.25, (y - q[2]) / 0.85) > r; }); };
      for (x = 300; x < W; x += 590) for (y = 300; y < H; y += 590) {
        var px = x + rr(-165, 165), py = y + rr(-165, 165), t = R(); if (px < 160 || py < 200 || px > W - 160 || py > H - 140 || !xa(px, py, 1250)) continue;
        if (t < 0.44) add(pk(['V2_cay', 'V2_caygay', 'V2_caygay', 'V2_da', 'V2_da', 'V2_mo']), px, py, rr(0.85, 1.12), true);
        else if (t < 0.62) { add(pk(['V2_cay', 'V2_xebo', 'V2_gieng', 'V2_nhatranh']), px, py, 1, true); for (k = 0; k < 2; k++) add(pk(['V2_da', 'V2_bia', 'V2_caygay']), px + rr(200, 270) * (k ? 1 : -1), py + rr(-70, 90), 0.9, true); }
      }
      /* đường mòn: đèn lồng hai bên, dẫn từ khu này sang khu kế */
      for (k = 0; k < KHU.length - 1; k++) {
        var A = KHU[k], B = KHU[k + 1], dx = B[1] - A[1], dy = B[2] - A[2], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, s = 1;
        for (var u = 700; u < L - 600; u += 330) { s = -s; var cong = Math.sin(u / L * Math.PI) * 420 * (k % 2 ? 1 : -1); add('V2_den', A[1] + dx * u / L + nx * (cong + s * 120), A[2] + dy * u / L + ny * (cong + s * 120), 1, false); }
      }
      /* mảng rải sát đất, không cản: mỗi khu một chuyện. Cổng làng có vết bánh xe bỏ đi, xóm có ngói rơi, đồng có cỏ úa, nghĩa địa và mộ tổ có tiền giấy, nhang tàn, xương lòi */
      var MR = { 'Cổng Làng': ['xe', 'la', 'soi', 'co1', 'co3', 'tien'], 'Xóm Hoang': ['ngoi', 'ngoi', 'la', 'soi', 'vung', 'co3'], 'Đồng Khô': ['co1', 'co2', 'co2', 'co3', 'nut', 'xe'], 'Nghĩa Địa': ['tien', 'tien', 'nhang', 'xuong', 'co3', 'la'], 'Mộ Tổ': ['xuong', 'xuong', 'nhang', 'tien', 'nut', 'vung'] };
      var mang = function (n, x, y, s) { var d = add('V2_m_' + n, x, y, s, false); if (d && R() < 0.5) d.lat = 1; };
      KHU.forEach(function (q) { for (i = 0; i < 76; i++) { var a = rr(0, 6.283), d = Math.sqrt(R()) * 1500; mang(pk(MR[q[0]]), q[1] + Math.cos(a) * d * 1.2, q[2] + Math.sin(a) * d * 0.8, rr(0.8, 1.15)); } });
      for (i = 0; i < 620; i++) { x = rr(120, W - 120); y = rr(160, H - 120); mang(pk(['co1', 'co1', 'co2', 'co3', 'co3', 'la', 'soi', 'nut', 'vung']), x, y, rr(0.8, 1.2)); if (R() < 0.35) mang(pk(['co1', 'co3', 'soi']), x + rr(90, 150), y + rr(-50, 50), rr(0.7, 1)); }
      /* cổng làng: đường mòn từ sân ải 1 đi qua dưới cổng */
      add('V2_cong', 2170, 6640, 1.15, false); add('V2_den', 2010, 6690, 1, false); add('V2_den', 2350, 6700, 1, false);
      /* rìa thế giới */
      for (x = -30; x < W + 60; x += rr(110, 170)) { add(pk(['V2_cay', 'V2_caygay', 'V2_da']), x, rr(-20, 40), rr(0.9, 1.2), false); add(pk(['V2_cay', 'V2_caygay']), x, H + rr(60, 150), rr(0.9, 1.2), false); }
      for (y = 60; y < H + 60; y += rr(130, 190)) { add(pk(['V2_cay', 'V2_caygay']), rr(-70, -10), y, rr(0.9, 1.2), false); add(pk(['V2_cay', 'V2_caygay']), W + rr(10, 70), y, rr(0.9, 1.2), false); }
    }
  };
})();
