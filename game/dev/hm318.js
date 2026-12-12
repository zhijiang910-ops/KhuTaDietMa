/* BẢN TEST TỔNG THỂ 12/12: Huyền Mặc V3.18 (idle/run/ATK1-3) + Đào Mộc Kiếm V1 vẽ bằng renderer theo neo chân (root [129,235]) và socket từng khung.
 * CHỈ nạp khi link có ?test=1 (hoặc ?hm318=1). Không đổi hitbox, tốc độ, camera, sát thương. Tắt: ?hm318=0. */
(function () {
  'use strict';
  var BASE = 'assets_v2/huyen_mac_v318/', V = '?v=1212hm318';
  var S = { on: true, ok: false, A: null, atlas: null, sword: null, bk: {}, sb: {}, root: [129, 235], RS: 120 / 195 };
  window.HM318 = S;
  function ld(src, cb) { var i = new Image(); i.onload = function () { cb(i); }; i.src = BASE + src + V; return i; }
  var need = 3, done = function () { if (--need === 0) S.ok = true; };
  fetch(BASE + 'anim.json' + V).then(function (r) { return r.json(); }).then(function (j) { S.A = j; done(); }).catch(function () {});
  ld('atlas.webp', function (i) { S.atlas = i; done(); });
  ld('dao_moc_kiem_v1_master_112x31.png', function (i) { S.sword = i; done(); });
  function env() { return window.__V7ENV; }
  function dur(k) { var a = S.A.anims[k], t = 0; for (var i = 0; i < a.length; i++) t += a[i].d; return t; }
  function idxAt(k, ms) { var a = S.A.anims[k], t = ms % dur(k); for (var i = 0; i < a.length; i++) { if (t < a[i].d) return i; t -= a[i].d; } return a.length - 1; }
  /* khung đòn theo tiến độ u (0..1) của tổng thời lượng thật của đòn (không đổi nhịp gameplay) */
  function idxProg(k, u) { var a = S.A.anims[k], T = dur(k), t = Math.max(0, Math.min(0.9999, u)) * T; for (var i = 0; i < a.length; i++) { if (t < a[i].d) return i; t -= a[i].d; } return a.length - 1; }
  function bake(idx, tw) {
    var key = idx + '|' + tw, b = S.bk[key]; if (b) return b;
    var cv = document.createElement('canvas'); cv.width = cv.height = tw; var g = cv.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    var C = S.A.cols; g.drawImage(S.atlas, (idx % C) * 256, ((idx / C) | 0) * 256, 256, 256, 0, 0, tw, tw);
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
    var inAtk = /^attack/.test(an) && P.avTotal > 0, qt = (P._nkq && an !== 'run') ? (G.t - P._nkq.t0) * 1000 : -1, qf = false;
    if (qt >= 0 && qt < 1420) {/* Q Ngự Kiếm Quyết: khung ATK1 theo studio V1.3 (placeholder: chưa có animation Q riêng) */
      k = 'attack1_kiem_chi'; fi = qt < 130 ? 0 : qt < 540 ? 1 : qt < 765 ? 2 : qt < 1280 ? 3 : 4; qf = true;
    } else if (inAtk) {
      if (P._msS != null && G.t - P._msS <= P.avTotal + 0.06 && P._msStep != null) { k = ['attack1_kiem_chi', 'attack2_phu_tien', 'attack3_ngu_kiem'][P._msStep]; fi = idxProg(k, (G.t - P._msS) / P.avTotal); }
      else { k = 'attack1_kiem_chi'; fi = idxProg(k, 1 - P.av / P.avTotal); }/* chiêu khác dùng tạm khung kiếm chỉ (placeholder) */
    } else if (an === 'run' || an === 'dash' || an === 'brake') { k = 'run'; fi = idxAt('run', ms); }
    else { k = 'idle'; fi = idxAt('idle', ms); }
    var fr = S.A.anims[k][fi]; S.state.k = k; S.state.i = fi;
    var m = c.getTransform(), dev = Math.hypot(m.a, m.b), tw = Math.max(16, Math.round(256 * rs * dev)), b = bake(fr.i, tw), ga = c.globalAlpha;
    var hideSw = P._qHide && G.t < P._qHide && (qt < 0 || qt >= 160);/* Q: kiếm đang bay, không vẽ kiếm ở tay/sau lưng */
    c.save(); if (alpha != null) c.globalAlpha = ga * alpha;
    if (!hideSw && fr.wo === 'behind_character') drawSword(c, x, y, f, rs, fr);
    c.save(); c.translate(x, y); c.scale(f < 0 ? -1 : 1, 1); c.drawImage(b, -S.root[0] * rs, -S.root[1] * rs, 256 * rs, 256 * rs); c.restore();
    if (!hideSw && fr.wo !== 'behind_character') drawSword(c, x, y, f, rs, fr);
    c.restore(); return true;
  };
  /* tọa độ thế giới của một điểm trong không gian sprite 256 (gốc root [129,235]) cho nhân vật đang quay mặt f */
  S.toWorld = function (px, py, f) { var E = env(), P = E.P, rs = S.RS; return [P.x + (px - S.root[0]) * rs * f, P.y + (py - S.root[1]) * rs]; };
})();
