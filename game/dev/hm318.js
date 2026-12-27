/* Huyền Mặc V3.18 (idle/run/ATK1-3) + Đào Mộc Kiếm V1 vẽ bằng renderer theo neo chân (root [129,235]) và socket từng khung.
 * Bản chính thức (12/12 hợp nhất), nạp luôn; chỉ áp cho Mao Sơn (kiếm). Không đổi hitbox, tốc độ, camera, sát thương. */
(function () {
  'use strict';
  var BASE = 'assets_v2/huyen_mac_v318/', V = '?v=1212hm318';
  var S = { on: true, ok: false, A: null, atlas: null, sword: null, bk: {}, sb: {}, root: [129, 235], RS: 120 / 195, qimg: null, nn: !/[?&]hmnn=0(&|$)/.test(location.search) };
  /* 15/12 Q East V2.8: 5 khung 256x256 (Timing A 540 ms: 90/100/130/110/110), neo chân (129,235); nhân vật vẽ Nearest Neighbor, tọa độ pixel màn hình nguyên (?hmnn=0 để tắt, đối chiếu) */
  var QF = [90, 100, 130, 110, 110], QT = 540;
  window.HM318 = S;
  function ld(src, cb) { var i = new Image(); i.onload = function () { cb(i); }; i.src = BASE + src + V; return i; }
  var need = 3, done = function () { if (--need === 0) S.ok = true; };
  fetch(BASE + 'anim.json' + V).then(function (r) { return r.json(); }).then(function (j) { S.A = j; done(); }).catch(function () {});
  ld('atlas.webp', function (i) { S.atlas = i; done(); });
  (function () { var qi = new Image(); qi.onload = function () { S.qimg = qi; }; qi.src = 'assets_v2/q_nkq/q_east_v28.webp?v=1512q28'; })();
  function qIdx(ms) { for (var i = 0; i < QF.length; i++) { if (ms < QF[i]) return i; ms -= QF[i]; } return QF.length - 1; }
  ld('dao_moc_kiem_v1_master_112x31.png', function (i) { S.sword = i; done(); });
  function env() { return window.__V7ENV; }
  function dur(k) { var a = S.A.anims[k], t = 0; for (var i = 0; i < a.length; i++) t += a[i].d; return t; }
  function idxAt(k, ms) { var a = S.A.anims[k], t = ms % dur(k); for (var i = 0; i < a.length; i++) { if (t < a[i].d) return i; t -= a[i].d; } return a.length - 1; }
  /* khung đòn theo tiến độ u (0..1) của tổng thời lượng thật của đòn (không đổi nhịp gameplay) */
  function idxProg(k, u) { var a = S.A.anims[k], T = dur(k), t = Math.max(0, Math.min(0.9999, u)) * T; for (var i = 0; i < a.length; i++) { if (t < a[i].d) return i; t -= a[i].d; } return a.length - 1; }
  function bake(idx, tw, q) {
    var key = (q ? (q === 'f' ? 'f' : 'q') : '') + idx + '|' + tw, b = S.bk[key]; if (b) return b;
    var cv = document.createElement('canvas'); cv.width = cv.height = tw; var g = cv.getContext('2d'); g.imageSmoothingEnabled = !S.nn; g.imageSmoothingQuality = 'high';
    var C = S.A.cols; if (q) g.drawImage(q === 'f' ? window.FEAST.chr : S.qimg, idx * 256, 0, 256, 256, 0, 0, tw, tw); else g.drawImage(S.atlas, (idx % C) * 256, ((idx / C) | 0) * 256, 256, 256, 0, 0, tw, tw);
    var n = 0; for (var k in S.bk) n++; if (n > 160) S.bk = {};
    return S.bk[key] = cv;
  }
  function swBake(sw) {
    var k = Math.round(sw * 4), b = S.sb[k]; if (b) return b;
    var w = Math.max(8, Math.round(112 * sw)), h = Math.max(4, Math.round(31 * sw)), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    var g = cv.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(S.sword, 0, 0, w, h); return S.sb[k] = cv;
  }
  function drawSword(c, x, y, f, rs, fr) {
    if (!S.sword || !fr || fr.wp == null) return;
    var wp = fr.wp, px = x + (wp[0] - S.root[0]) * rs * f, py = y + (wp[1] - S.root[1]) * rs;
    c.save(); c.translate(px, py); c.scale(f, 1); c.rotate(fr.wr * Math.PI / 180);
    var dev = Math.hypot(c.getTransform().a, c.getTransform().b) || 1;
    var swc = swBake(rs * dev);/* kiếm 112x31 nguồn, thu theo rs; pivot (56,15) */
    c.drawImage(swc, -56 * rs, -15 * rs, 112 * rs, 31 * rs); c.restore();
  }
  /* vẽ kiếm tại điểm thế giới (px,py) quay rot rad (dùng cho Q Ngự Kiếm Quyết); kiếm KHÔNG bị kéo giãn, pivot (56,15) */
  S.swDraw = function (c, px, py, rot, rs, al, flip) {
    if (!S.sword) return; c.save(); c.globalAlpha = (c.globalAlpha || 1) * al; c.translate(px, py); c.rotate(rot); if (Math.cos(rot) < -0.01) c.scale(1, -1);
    var dev = Math.hypot(c.getTransform().a, c.getTransform().b) || 1, sc = swBake(rs * dev); c.drawImage(sc, -56 * rs, -15 * rs, 112 * rs, 31 * rs); c.restore();
  };
  /* hướng hiện tại của khung/kiếm để mã khác dùng (mũi kiếm, ổ cắm) */
  S.state = { k: 'idle', i: 0 };
  S.draw = function (c, an, x, y, f, sc, alpha) {
    if (!S.on || !S.ok) return false;
    var E = env(); if (!E) return false; var P = E.P, G = E.G, HERO = E.HERO; if (!P || !G) return false;
    var k, fi, ms = G.t * 1000, rs = S.RS * (sc / ((HERO && HERO.SC) || 1));
    var ft, inAtk = /^attack/.test(an) && P.avTotal > 0, qt = P._nkq ? (G.t - P._nkq.t0) * 1000 : -1, qf = false;
    if (qt >= 0 && qt < QT && S.qimg) {/* Q East V2.8: 540 ms rồi trả điều khiển (Idle/Run) ngay; kiếm bay là entity độc lập (q_nkq.js) */
      k = 'q'; fi = qIdx(qt); qf = true;
    } else if (!qf && (ft = P._msF ? (G.t - P._msF.t0) * 1000 : -1) >= 0 && ft < window.FEAST.T && window.FEAST.ok && !(an === 'run' && ft >= window.FEAST.REL)) {/* 16/12 F East TEST02: 600 ms (100/120/150/110/120); sau mốc phát phù 370 ms mà người chơi chạy thì trả về Run */
      k = 'f'; fi = window.FEAST.idx(ft); qf = 'f';
    } else if (inAtk) {
      if (P._msS != null && G.t - P._msS <= P.avTotal + 0.06 && P._msStep != null) { k = ['attack1_kiem_chi', 'attack2_phu_tien', 'attack3_ngu_kiem'][P._msStep]; fi = idxProg(k, (G.t - P._msS) / P.avTotal); }
      else { k = 'attack1_kiem_chi'; fi = idxProg(k, 1 - P.av / P.avTotal); }/* chiêu khác dùng tạm khung kiếm chỉ (placeholder) */
    } else if (an === 'run' || an === 'dash' || an === 'brake') { k = 'run'; fi = idxAt('run', ms); }
    else { k = 'idle'; fi = idxAt('idle', ms); }
    var fr = qf ? { i: fi, wp: null, wo: 'none' } : S.A.anims[k][fi]; S.state.k = k; S.state.i = fi;
    var m = c.getTransform(), dev = Math.hypot(m.a, m.b), tw = Math.max(16, Math.round(256 * rs * dev)), b = bake(qf ? fi : fr.i, tw, qf), ga = c.globalAlpha;
    var hideSw = P._qHide && G.t < P._qHide;/* Q: kiếm đang bay/thu hồi, không vẽ kiếm ở tay/sau lưng */
    c.save(); if (alpha != null) c.globalAlpha = ga * alpha;
    /* kiếm chính đang thu hồi: từ HANDOFF trở đi vẽ ở lớp SAU nhân vật, hòa vào đúng ổ lưng của khung hiện tại (không xuyên thân/đầu) */
    var hd = hideSw && window.NKQ && NKQ.hand && NKQ.cur ? NKQ.hand : null;
    if (hd) {
      var cf = S.A.anims[k] && S.A.anims[k][fi] && S.A.anims[k][fi].wp ? S.A.anims[k][fi] : S.A.anims.idle[0], wx = x + (cf.wp[0] - S.root[0]) * rs * f, wy = y + (cf.wp[1] - S.root[1]) * rs;
      S.swDraw(c, x + hd.dx + (wx - (x + hd.dx)) * hd.w, y + hd.dy + (wy - (y + hd.dy)) * hd.w, hd.rot, rs, 1, false);
    }
    if (!hideSw && fr.wo === 'behind_character') drawSword(c, x, y, f, rs, fr);
    if (S.nn) {/* Nearest Neighbor: tọa độ pixel màn hình NGUYÊN, bitmap vẽ đúng kích thước đã nướng */
      var Xd = Math.round(m.a * x + m.e), Yd = Math.round(m.d * y + m.f), rx = Math.round(S.root[0] * rs * dev), ry = Math.round(S.root[1] * rs * dev);
      c.setTransform(f < 0 ? -1 : 1, 0, 0, 1, Xd, Yd); c.imageSmoothingEnabled = false; c.drawImage(b, -rx, -ry); c.setTransform(m.a, m.b, m.c, m.d, m.e, m.f); c.imageSmoothingEnabled = true;
    } else { c.save(); c.translate(x, y); c.scale(f < 0 ? -1 : 1, 1); c.drawImage(b, -S.root[0] * rs, -S.root[1] * rs, 256 * rs, 256 * rs); c.restore(); }
    if (!hideSw && fr.wo !== 'behind_character') drawSword(c, x, y, f, rs, fr);
    c.restore(); return true;
  };
  /* 28/12 sảnh/Nhân Vật/Tạo nhân vật: vẽ dáng Idle V3.18 + Đào Mộc Kiếm không cần trạng thái trận (G/P). rs = hệ số thu sprite 256 (cao thật 195*rs px), ms = đồng hồ idle. Không đổi sprite/atlas gốc. */
  S.drawIdle = function (c, x, y, f, rs, ms) {
    if (!S.on || !S.ok) return false;
    var fr = S.A.anims.idle[idxAt('idle', ms || 0)], m = c.getTransform(), dev = Math.hypot(m.a, m.b) || 1, tw = Math.max(16, Math.round(256 * rs * dev)), b = bake(fr.i, tw, false);
    c.save();
    if (fr.wo === 'behind_character') drawSword(c, x, y, f, rs, fr);
    if (S.nn) {
      var Xd = Math.round(m.a * x + m.e), Yd = Math.round(m.d * y + m.f), rx = Math.round(S.root[0] * rs * dev), ry = Math.round(S.root[1] * rs * dev);
      c.setTransform(f < 0 ? -1 : 1, 0, 0, m.d < 0 ? -1 : 1, Xd, Yd); c.imageSmoothingEnabled = false; c.drawImage(b, -rx, -ry); c.setTransform(m.a, m.b, m.c, m.d, m.e, m.f); c.imageSmoothingEnabled = true;
    } else { c.save(); c.translate(x, y); c.scale(f < 0 ? -1 : 1, 1); c.drawImage(b, -S.root[0] * rs, -S.root[1] * rs, 256 * rs, 256 * rs); c.restore(); }
    if (fr.wo !== 'behind_character') drawSword(c, x, y, f, rs, fr);
    c.restore(); return true;
  };
  /* tọa độ thế giới của một điểm trong không gian sprite 256 (gốc root [129,235]) cho nhân vật đang quay mặt f */
  S.toWorld = function (px, py, f) { var E = env(), P = E.P, rs = S.RS; return [P.x + (px - S.root[0]) * rs * f, P.y + (py - S.root[1]) * rs]; };
})();
