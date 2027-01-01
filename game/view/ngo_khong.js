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
  /* vừa chạy vừa đánh: hai chân phải rời đất hoặc đang bước, không được đứng tấn mà trượt. Bổ: bật nhảy vung gậy, đáp xuống đúng lúc trúng (0,2 s) rồi chạy tiếp; đâm: lao người tới (trúng 0,12 s). null = vẽ khung chạy */
  N.donChay = function (an, d) {
    if (an === 'attack2') return d < .05 || d > .24 ? null : [4, 9 * Math.sin(Math.PI * (d - .05) / .19)];
    return d < .03 ? null : d < .2 ? [5, 20 * Math.sin(Math.PI * Math.min(1, (d - .03) / .19))] : d < .27 ? [6, 0] : null;
  };
  /* Định Hải Trấn Thiên: hô -> nhảy -> gậy phóng to trên cao -> bổ xuống (cham) -> thu. Giây. xa: điểm nện cách người */
  var B = N.BO = { nhay: .26, dinh: .58, bo: .8, cham: .95, thu: 1.35, het: 1.6, cao: 58, xa: 190, ya: 42, dai: 330, to: 48 };
  function tron(k) { k = k < 0 ? 0 : k > 1 ? 1 : k; return k * k * (3 - 2 * k); }
  N.bo = function (d) {
    if (d < B.nhay) return [PHEP ? 18 : 1, 0];
    if (d < B.cham) { var k = (d - B.nhay) / (B.dinh - B.nhay), r = (d - B.bo) / (B.cham - B.bo); return [d < B.cham - .04 ? 5 : 6, B.cao * (d < B.dinh ? 1 - (1 - k) * (1 - k) : d < B.bo ? 1 : 1 - r * r)]; }
    return [6, 0];
  };
  /* gậy to: vẽ sau lưng người, xoay quanh chỗ hai tay nắm */
  N.gayTo = function (c, d, x, y, f) {
    if (d < .42 || d > B.het) return;
    var thu = d > B.thu, g = tron((d - .42) / .3) * (1 - tron((d - B.thu) / (B.het - B.thu))), q = (d - B.bo) / (B.cham - B.bo), duoi = d >= B.cham - .04;
    var goc = function (q) { q = Math.min(1, q); return q <= 0 ? 158.5 : 158.5 + 221.5 * q * q * (2 - q); };
    var L = 120 + (B.dai - 120) * g, w = 8.4 + (B.to - 8.4) * g;
    c.save(); c.translate(x + f * (duoi ? 30 : -6), y + (duoi ? -30 : -133)); c.scale(f, 1); var al = c.globalAlpha;
    for (var i = q > 0 && q < 1.5 ? 3 : 0; i >= 0; i--) { c.save(); c.globalAlpha = al * (i ? .34 - i * .08 : 1); c.rotate(goc(q - i * .16) * Math.PI / 180); c.translate(-w * .85, 0); N.gaySang(c, L, w, g, thu); c.restore(); }
    c.restore();
  };
  /* gậy ánh sáng nằm dọc trục x từ 0 tới L, dày w (px thế giới); g 0..1 độ hiện, thu = đang tan. Tấm 1392 x 108 x 3 dải; đầu bịt 176 px, thân kéo dài */
  var gi = null;
  N.gaySang = function (c, L, w, g, thu) {
    var im = N.gayTai(); if (!im.complete || !im.naturalWidth) return;
    var s = w / 91, h = 108 * s, e = 176 * s, a2 = tron((g - .3) / .4), a1 = Math.min(1, g * 4) * (1 - a2 * .999), al = c.globalAlpha; c.imageSmoothingEnabled = true;
    if (2 * e > L * .9) e = L * .45;
    var ve = function (r, a) { if (a < .02) return; c.globalAlpha = al * a; r *= 108; c.drawImage(im, 176, r, 1040, 108, e - .4, -h / 2, L - 2 * e + .8, h); c.drawImage(im, 0, r, 176, 108, 0, -h / 2, e, h); c.drawImage(im, 1216, r, 176, 108, L - e, -h / 2, e, h); };
    ve(thu ? 2 : 0, a1); ve(1, a2); c.globalAlpha = al;
  };
  /* Như Ý Xuyên Thiên: gậy nối tiếp đúng trục cây gậy trong tay ở khung đâm (4). Đo trên hình: đuôi (-21,-54), đầu (112,-60,5) so với chân. Từ nắm tay ra 90 px thì to dần, không thành bậc */
  N.nghiengGay = -.049; N.trucGay = function (x) { return -54 + N.nghiengGay * (x + 21); };
  N.gayDai = function (c, x, y, f, L, w, g, thu) {
    var a = 84, n = 12, b = 90 / n, w0 = 8.4; c.save(); c.translate(x - f * 21, y - 54); c.scale(f, 1); c.rotate(N.nghiengGay);
    for (var i = 0; i <= n; i++) { var k = i === n ? 1 : (w0 + (w - w0) * tron((i + .5) / n)) / w; c.save(); c.beginPath(); c.rect(a + i * b, -60, i === n ? 900 : b + .4, 120); c.clip(); c.scale(1, k); N.gaySang(c, L, w, thu ? g : Math.max(.7, g)/* đặc ngay từ đầu để không lộ đầu gậy cũ bên dưới */, thu); c.restore(); }
    c.restore();
  };
  N.gayTai = function () { if (!gi) { gi = new Image(); gi.src = 'assets_v2/ngo_khong/gay_sang.webp?v=1'; } return gi; };
  N.chon = function (G, P) {
    var t = G.t, d;
    if (P._gBo) return N.bo(t - P._gBo.t0);
    if (P._gFly) return [PHEP ? 17 : 5, 10];
    if (P._gHold && t < P._gHold.until) return [4, 0];
    if (P._gBlow != null && (d = t - P._gBlow) < .73) return [PHEP ? (d < .14 ? 13 : d < .32 ? 14 : d < .58 ? 15 : 16) : 11, 0];
    if (P._gDap && t < P._gDap) return [6, 0];
    if (P.hurt > .05) return [12, 0];
    if (P._gAtk && (d = t - P._gAtk.t) < .42) { if (!P.moving || P._gAtk.an === 'slam' || t < (P._gRoot || 0)) return N.don(P._gAtk.an, d); var dc = N.donChay(P._gAtk.an, d); if (dc) return dc; }
    if (P.moving) return [7 + Math.floor((P.runPh || 0) / 30) % 4, 0];
    return [0, 0, Math.sin(t * 3.2) * .006];
  };
  /* Khỉ con (chiêu thổi lông): 0 ngồi, 1 chạy duỗi, 2 chạy co, 3 nhảy vồ, 4 cào, 5 cắn */
  var K = [[0,0,110,107,61.9,103.8],[112,0,149,98,83.3,94.5],[263,0,114,100,60.8,97.5],[379,0,133,112,65.5,121.9],[514,0,128,119,56.2,115.9],[644,0,127,118,61.4,114.5]], ki = null;
  N.khiTai = function () { if (!ki) { ki = new Image(); ki.src = 'assets_v2/ngo_khong/khi_con.webp?v=1'; } return ki; };
  N.khi = function (c, a, t, al) {
    var im = N.khiTai(); if (!im.complete || !im.naturalWidth) return; var i = 0, up = 0, q;
    if (a.atkT > 0) { q = 1 - a.atkT / .5; if (q < .22) i = 2; else if (q < .5) { i = 3; up = 12 * Math.sin(Math.PI * (q - .22) / .28); } else i = Math.floor((t + a.ph) * 1.7) & 1 ? 5 : 4; }
    else if (a.mv) { q = (t + a.ph) * 5.5 % 1; i = q < .5 ? 1 : 2; up = 5 * Math.abs(Math.sin(Math.PI * 2 * q)); }
    var k = K[i]; c.save(); c.globalAlpha *= al; c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(a.x, a.y, 13 - up * .3, 4, 0, 0, 7); c.fill();
    c.imageSmoothingEnabled = true; c.translate(a.x, a.y + 1 - up); c.scale((a.f < 0 ? -.8 : .8) / S, .8 / S); c.drawImage(im, k[0], k[1], k[2], k[3], -k[4], -k[5], k[2], k[3]); c.restore();
  };
  /* Hiệu ứng vàng (nguon/ngo_khong/VFX_A, B, C; đóng gói cong_cu/claude/ngo_khong_vfx.py). Mỗi loại 3 nhịp: ra, mạnh nhất, tan. Neo: tâm vung, tâm nện, điểm trúng, tâm vòng. */
  var VF = [[419,1324,260,85,133,134],[887,310,341,271,145,152],[615,603,182,230,17,132],[507,1194,156,106,76,83],[435,310,450,272,227,221],[0,1046,421,146,209,96],[1065,1324,308,30,283,15],[0,854,443,190,330,99],[840,854,171,176,94,94],[337,1194,168,115,83,96],[810,0,486,294,239,252],[778,1194,455,97,229,59],[1013,854,387,158,178,76],[0,310,433,291,242,145],[445,854,393,190,205,92],[926,1046,256,129,128,95],[0,0,363,308,186,274],[362,603,251,235,125,207],[681,1324,172,78,102,21],[423,1046,501,144,268,63],[0,1324,417,87,206,33],[665,1194,111,105,61,55],[365,0,443,303,233,154],[0,603,360,249,182,128],[855,1324,208,66,6,37],[799,603,489,228,6,127],[0,1194,335,128,-109,69]], vi = null;
  var LOAI = { bo: [0, 1, 2, .2, .66], nen: [3, 4, 5, .16, .58], dam: [6, 7, 8, .2, .6], no: [9, 10, 11, .12, .55], to: [12, 13, 14, .25, .65], hoa: [15, 16, 17, .24, .7], trung: [7, 7, 8, .1, .5], may: [18, 19, 20, .14, .72], bien: [21, 22, 23, .2, .6], thoi: [24, 25, 26, .2, .62] };
  N.tai = function () { N.khiTai(); N.gayTai(); if (!vi) { vi = new Image(); vi.src = 'assets_v2/ngo_khong/vfx_vang.webp?v=2'; } return vi; };
  /* f: {g loại, x, y, fx hướng, sc cỡ thế giới trên 1 px tấm, rot góc, al, theo: 1 = bám người (dx, dy)} ; k 0..1 */
  N.hieu = function (c, f, k, P) {
    var im = N.tai(), L = LOAI[f.g]; if (!L || !im.complete || !im.naturalWidth) return;
    var n = k < L[3] ? 0 : k < L[4] ? 1 : 2, u = n === 0 ? k / L[3] : n === 1 ? (k - L[3]) / (L[4] - L[3]) : (k - L[4]) / (1 - L[4]), e = 1 - (1 - u) * (1 - u);
    var d = f.fx < 0 ? -1 : 1, x = f.x, y = f.y; if (f.theo && P) { x = P.x + (f.dx || 0); y = P.y + (f.dy || 0); }
    var s = f.sc || 1, r = f.rot || 0, al = (f.al || 1) * (n === 0 ? .4 + .6 * e : n === 1 ? 1 : 1 - u * u);
    if (f.g === 'bo') r += n === 0 ? -.25 * (1 - e) : n === 1 ? -.22 * (1 - e) : .1 * u; else if (f.g === 'bien') { r += (n === 0 ? -.5 + .3 * e : n === 1 ? -.2 + .3 * e : .1 + .25 * u); s *= n === 1 ? .7 + .3 * e : n === 2 ? 1 + .12 * e : 1; } else if (f.g === 'hoa' || f.g === 'may' || f.g === 'thoi') s *= 1; else s *= n === 0 ? .8 + .2 * e : n === 1 ? .8 + .2 * e : 1 + .08 * e;
    var q = VF[L[n]]; c.save(); c.globalCompositeOperation = 'source-over'; c.imageSmoothingEnabled = true; c.translate(x, y); c.scale(d * s, s); c.rotate(r);
    var ve = function (q, a) { var b = f.g === 'trung' ? Math.max(0, q[4] - 105) : 0; c.globalAlpha = a; c.drawImage(im, q[0] + b, q[1], q[2] - b, q[3], b - q[4], -q[5], q[2] - b, q[3]); };/* trúng đòn: chỉ lấy chùm tia, bỏ đuôi dài */
    ve(q, al); if (n === 2 && u < .45) ve(VF[L[1]], (f.al || 1) * (1 - u / .45) * .7); /* nhịp mạnh tan chồng lên nhịp tan cho liền */
    c.restore();
  };
})();
