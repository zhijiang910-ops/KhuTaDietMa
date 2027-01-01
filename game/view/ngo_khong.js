/* Tôn Ngộ Không (Thần Giáng) hình mới 01/01/2027. Chỉ ĐỌC trạng thái trận. Nguồn: nguon/ngo_khong, đóng gói: cong_cu/claude/ngo_khong_dong_goi.py
 * Khung: 0 đứng; 1 giơ gậy, 2 bổ, 3 rút gậy, 4 đâm, 5 nhảy vung, 6 đập đất; 7-10 chạy, 11 thổi lông, 12 trúng đòn; 13-18 bảng phép (khi có) */
(function () {
  'use strict';
  var F = /*KHUNG*/[[837,653,267,286,135.6,284.6],[0,338,275,313,189.9,309.2],[548,653,287,295,110.8,293.0],[265,653,281,296,145.4,294.4],[287,955,340,279,111.5,276.0],[1106,653,246,285,189.9,319.8],[629,955,325,274,103.1,266.2],[526,338,257,308,138.4,305.0],[785,338,258,303,139.8,299.3],[0,653,263,300,134.8,297.2],[1045,338,253,302,132.0,297.2],[277,338,247,312,148.3,307.1],[0,955,285,280,179.3,276.0],[761,0,222,315,144.0,310.6],[985,0,244,315,146.8,310.6],[471,0,288,316,143.3,311.3],[246,0,223,318,144.0,313.5],[956,955,340,260,157.4,255.6],[0,0,244,336,142.6,331.8]]/*HET*/, S = 2;
  var N = window.NK = { src: 'assets_v2/ngo_khong/atlas.webp?v=0101c', n: F.length };
  N.ve = function (c, img, i, x, y, f, sc, tho) {
    var k = F[i] || F[0]; sc = (sc || 1) / S; c.save(); c.imageSmoothingEnabled = true; c.translate(x, y); c.scale(f * sc, sc * (1 + (tho || 0)));
    c.drawImage(img, k[0], k[1], k[2], k[3], -k[4], -k[5], k[2], k[3]); c.restore();
  };
  var PHEP = F.length > 18;
  /* [khung, nâng người px]: d = giây từ lúc ra đòn */
  N.don = function (an, d) {
    if (an === 'slam') return d < .16 ? [5, 10 * Math.sin(Math.PI * Math.min(1, d / .17))] : [6, 0];
    if (an === 'attack2') return [d < .1 ? 3 : 4, 0];
    return [d < .17 ? 1 : 2, 0];
  };
  N.chon = function (G, P) {
    var t = G.t, d;
    if (P._gFly) return [PHEP ? 17 : 5, 10];
    if (P._gHold && t < P._gHold.until) return [P._gHold.an === 'troi' ? (PHEP ? 18 : 1) : 4, 0];
    if (P._gBlow != null && (d = t - P._gBlow) < .73) return [PHEP ? (d < .14 ? 13 : d < .32 ? 14 : d < .58 ? 15 : 16) : 11, 0];
    if (P._gDap && t < P._gDap) return [6, 0];
    if (P.hurt > .05) return [12, 0];
    if (P._gAtk && (d = t - P._gAtk.t) < .42) return N.don(P._gAtk.an, d);
    if (P.moving) return [7 + Math.floor((P.runPh || 0) / 30) % 4, 0];
    return [0, 0, Math.sin(t * 3.2) * .006];
  };
})();
