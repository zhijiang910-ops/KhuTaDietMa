/* Mao Sơn Skill F — Tam Thanh Linh Phù, hướng EAST. Gói RUNTIME R50 (chủ game chốt 16/12): nhân vật TEST02, 5 khung 256x256 (Timing A 600 ms: 100/120/150/110/120),
 * 3 lá Hoàng Phù xuất tại 370 ms từ socket (55,2; -86,8) px runtime (nhân vật 120 px, Nearest Neighbor), VFX R50 (A01 triệu phù, A02 tụ khí, A03+A04 phù bay + vệt, A05 va chạm, A06 Linh Ấn 33 px).
 * CHỈ HÌNH ẢNH: sát thương/MP/hồi chiêu/tầm/hitbox/Định Thân do index.html (msBindCast/msBindTick) giữ nguyên. Thời gian khóa điều khiển KHÔNG đổi (P.av=0,26 s); hoạt ảnh 600 ms là hiển thị. Tắt hẳn: ?feast=0 (về hình cũ). */
(function () {
  'use strict';
  var BASE = 'assets_v2/f_east/', V = '?v=1612f50';
  var L = {
    a01: { n: 8, fps: 12, w: 58, fw: 256, fh: 256, px: 128, py: 128, loop: 0 },
    a02: { n: 8, fps: 12, w: 48, fw: 256, fh: 256, px: 128, py: 128, loop: 1 },
    a03: { n: 6, fps: 12, w: 44, fw: 256, fh: 256, px: 128, py: 128, loop: 1 },
    a04: { n: 8, fps: 14, w: 72, fw: 320, fh: 180, px: 295, py: 90, loop: 1 },
    a05: { n: 12, fps: 16, w: 64, fw: 256, fh: 256, px: 128, py: 128, loop: 0 },
    a06: { n: 8, fps: 10, w: 33, fw: 256, fh: 256, px: 128, py: 128, loop: 1 }
  };
  var S = { on: !/[?&]feast=0(&|$)/.test(location.search), ok: false, IM: {}, chr: null, bk: {}, F: [100, 120, 150, 110, 120], T: 600, REL: 370, SOCK: [55.2, -86.8], L: L };
  window.FEAST = S;
  var need = 7;
  function ld(name, key) { var i = new Image(); i.onload = function () { if (key === 'chr') S.chr = i; else S.IM[key] = i; if (--need === 0) S.ok = S.on; }; i.onerror = function () { S.on = false; }; i.src = BASE + name + '.webp' + V; }
  ld('chr_test02', 'chr'); for (var k in L) ld(k, k);
  S.idx = function (ms) { for (var i = 0; i < S.F.length; i++) { if (ms < S.F[i]) return i; ms -= S.F[i]; } return S.F.length - 1; };
  /* khung VFX theo thời gian ms từ lúc bắt đầu lớp: -1 nếu đã hết (một lần) */
  S.fi = function (id, ms) { var l = L[id], f = Math.floor(ms * l.fps / 1000); if (ms < 0) return -1; if (l.loop) return f % l.n; return f >= l.n ? -1 : f; };
  /* nướng khung về đúng cỡ màn hình (Linear, một lần mỗi (lớp,khung,cỡ)) để mỗi lần vẽ không phải thu nhỏ 256 -> ~44 px */
  S.bake = function (id, i, tw) {
    var l = L[id], key = id + i + '|' + tw, b = S.bk[key]; if (b) return b;
    var th = Math.max(1, Math.round(tw * l.fh / l.fw)), cv = document.createElement('canvas'); cv.width = tw; cv.height = th;
    var g = cv.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(S.IM[id], i * l.fw, 0, l.fw, l.fh, 0, 0, tw, th);
    var n = 0; for (var q in S.bk) n++; if (n > 260) S.bk = {};
    return S.bk[key] = cv;
  };
  /* vẽ khung: (x,y) = điểm pivot trong thế giới, rot rad, alpha */
  S.draw = function (c, id, ms, x, y, rot, alpha, wmul) {
    if (!S.ok) return false; var i = S.fi(id, ms); if (i < 0) return false;
    var l = L[id], m = c.getTransform(), dev = Math.hypot(m.a, m.b), wd = l.w * (wmul || 1), tw = Math.max(8, Math.round(wd * dev)), b = S.bake(id, i, tw), sc = wd / tw;
    c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.globalAlpha *= alpha == null ? 1 : alpha; c.imageSmoothingEnabled = true;
    c.scale(sc, sc); c.drawImage(b, -tw * l.px / l.fw, -b.height * l.py / l.fh); c.restore(); return true;
  };
})();
