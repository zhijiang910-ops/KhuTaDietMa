/* Mao Sơn VFX V7 (TECH REVIEW) + VFX Editor. Bản chính thức (12/12 hợp nhất), nạp luôn; bảng VFX Editor chỉ hiện khi ?dev=1. CHỈ đổi hình ảnh (kích thước, xoay, độ đục, neo, quỹ đạo, thời điểm hiển thị).
 * KHÔNG đổi sát thương, tốc độ đánh, hitbox, hồi chiêu, số khung hoạt ảnh. Tắt = trả về VFX cũ (V1) ngay. */
(function () {
  'use strict';
  var LS = 'tdst_msv7', DEV = false;
  try { DEV = localStorage.getItem('tdst_dev') === '1' || /[?&]dev=1/.test(location.search); } catch (e) {}
  var BASE = 'assets/vfx_v7/maoson/', VER = '?v=0512v7';
  /* mặc định: w = bề rộng hiển thị (px thế giới), ax/ay = neo trong ảnh, rot = độ cộng thêm, al = độ đục, dx/dy = lệch (dx dọc hướng bay), dt = trễ hiển thị (ms) */
  var DEF = {
    a01: { w: 150, ax: 0.72, ay: 0.5, rot: 0, al: 1, dx: 0, dy: 0, dt: 0, n: 'A · đầu kiếm khí' },
    a02: { w: 170, ax: 1, ay: 0.5, rot: 0, al: 0.9, dx: -52, dy: 0, dt: 0, n: 'A · vệt kiếm khí' },
    a03: { w: 104, ax: 0.5, ay: 0.5, rot: 0, al: 1, dx: 0, dy: 0, dt: 0, n: 'A · va chạm' },
    b01: { w: 30, ax: 0.5, ay: 0.5, rot: 90, al: 1, dx: 0, dy: 0, dt: 0, n: 'B · lá bùa' },
    b02: { w: 140, ax: 1, ay: 0.5, rot: 0, al: 0.85, dx: -20, dy: 0, dt: 0, n: 'B · hào quang bay' },
    b03: { w: 74, ax: 0.5, ay: 0.86, rot: 0, al: 1, dx: 0, dy: 0, dt: 0, n: 'B · phù văn trúng (chủ thể)' },
    c01: { w: 84, ax: 0.5, ay: 0.5, rot: 0, al: 1, dx: 0, dy: 0, dt: 0, n: 'C · thủ ấn' },
    c02: { w: 40, ax: 0.5, ay: 0.5, rot: 0, al: 0.9, dx: 0, dy: 0, dt: 0, n: 'C · tụ kiếm' },
    c03: { w: 40, ax: 0.5, ay: 1, rot: 0, al: 1, dx: 0, dy: 0, dt: 0, n: 'C · kiếm giáng' },
    c04: { w: 150, ax: 0.5, ay: 0.86, rot: 0, al: 1, dx: 0, dy: 0, dt: 0, n: 'C · va chạm giáng' },
    c05: { w: 92, ax: 0.5, ay: 0.6, rot: 0, al: 0.9, dx: 0, dy: 0, dt: 0, n: 'C · tàn dư' }
  };
  var cfg = {}, K;
  for (K in DEF) cfg[K] = Object.assign({}, DEF[K]);
  var on = true, sav = null;
  try { sav = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) {}
  if (sav) { if (sav.on === false) on = false; if (sav.cfg) for (K in sav.cfg) if (cfg[K]) Object.assign(cfg[K], sav.cfg[K]); }
  function save() { try { localStorage.setItem(LS, JSON.stringify({ on: on, cfg: cfg })); } catch (e) {} }
  var IM = {};
  for (K in DEF) { var im = new Image(); im.src = BASE + K + '.webp' + VER; IM[K] = im; }
  function ok(k) { var im = IM[k]; return im && im.complete && im.naturalWidth > 0; }
  function ease(u) { return 1 - Math.pow(1 - u, 3); }
  function draw(c, k, x, y, rot, al, wmul, flip) {
    if (!ok(k)) return; var g = cfg[k], im = IM[k], w = g.w * (wmul || 1), h = w * im.naturalHeight / im.naturalWidth;
    c.save(); c.globalAlpha = Math.max(0, Math.min(1, al * g.al)); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium';
    c.translate(x, y); c.rotate(rot + g.rot * Math.PI / 180); if (flip) c.scale(1, -1);
    c.drawImage(im, -w * g.ax, -h * g.ay, w, h); c.restore();
  }
  function loc(g, da) { var ca = Math.cos(da), sa = Math.sin(da); return [ca * g.dx - sa * g.dy, sa * g.dx + ca * g.dy]; }
  function F(o) { o.k = 'v7'; var d = (cfg[o.id].dt || 0) / 1000; o.T = (o.T || 0.3) + Math.max(0, d); window.__msv7Fx(o); }
  var EN = function () { return window.__V7ENV; };
  function P_() { return EN().P; } function G_() { return EN().G; } function later_(a, b) { return EN().later(a, b); }
  var MS = window.MSV7 = {
    cfg: cfg, DEF: DEF, IM: IM,
    get on() { return on; }, set on(v) { on = !!v; save(); },
    save: save,
    /* vẽ đạn thay ảnh cũ; trả true nếu đã xử lý */
    proj: function (c, p, a, pr, oy) {
      if (!on || !p.msb) return false;
      var ca = Math.cos(a), sa = Math.sin(a), fl = ca < -0.01, al = Math.min(1, p.life / 0.05 + 0.3, (p.L - p.life) / 0.04 + 0.3);
      if (p.msb === 2) return true; /* C: không có đạn nhìn thấy; kiếm giáng vẽ bằng fx */
      if (!p.stick) { /* B: lá bùa */
        var g2 = cfg.b02, l2 = loc(g2, a); draw(c, 'b02', l2[0], oy + l2[1], a, al, 1, fl);
        var g1 = cfg.b01, l1 = loc(g1, a); draw(c, 'b01', l1[0], oy + l1[1], a, al, 1, fl); return true;
      }
      var gt = cfg.a02, lt = loc(gt, a); draw(c, 'a02', lt[0], oy + lt[1], a, al, 1, fl);
      var gh = cfg.a01, lh = loc(gh, a); draw(c, 'a01', lh[0], oy + lh[1], a, al, 1, fl); return true;
    },
    predict: function (x, y, a) { /* điểm chạm dự đoán của đạn C (chỉ để vẽ; sát thương vẫn do đạn thật) */
      var ca = Math.cos(a), sa = Math.sin(a), best = null, bt = 1e9, PR = 24, L = G_().enemies;
      for (var i = 0; i < L.length; i++) {
        var e = L[i]; if (e.dead) continue; var dx = e.x - x, dy = e.y - y, al = dx * ca + dy * sa, pp = Math.abs(-dx * sa + dy * ca), rr = PR + (e.r || 14);
        if (pp > rr || al < -(e.r || 14)) continue; var c0 = al - Math.sqrt(Math.max(0, rr * rr - pp * pp)); if (c0 < bt) { bt = c0; best = e; }
      }
      if (best) return { e: best, x: best.x, y: best.y, th: Math.max(0.05, Math.min(0.425, bt / 650)) };
      return { e: null, x: x + ca * 276, y: y + sa * 276, th: 0.425 };
    },
    cast: function (step, a, tg) {
      if (!on || step !== 2) return;
      var ca = Math.cos(a), sa = Math.sin(a), P = P_();
      F({ id: 'c01', x: P.x + ca * 26, y: P.y - 60 + sa * 8, da: a, T: 0.28, s0: 0.5, s1: 1, fo: 0.3, al: 1, spin: 1.4 });
      /* tụ kiếm trên đầu mục tiêu: bắt đầu khi thủ ấn đang kết (0,10 s), kéo dài tới lúc kiếm giáng (0,28 + th - 0,15) */
      var pr = this.predict(P.x + ca * 72, P.y + sa * 72, a), dd = 0.15, g1 = 0.28 + pr.th - dd, g0 = 0.1;
      if (g1 - g0 > 0.05) later_(g0, function () { F({ id: 'c02', x: pr.x, y: pr.y - 8 - 128, da: 0, T: g1 - g0 + 0.03, s0: 0.6, s1: 1, fo: 0.2, al: 0.9 }); });
    },
    launch: function (step, x, y, a, tg) {
      if (!on || step !== 2) return;
      var pr = this.predict(x, y, a), tx = pr.x, ty = pr.y, th = pr.th, dd = 0.15, g0 = Math.max(0, th - dd);
      F({ id: 'c03', x: tx, y: ty - 8, y0: ty - 8 - 250, y1: ty - 8, da: 0, T: dd, d0: g0, s0: 1, s1: 1, fo: 0.12, al: 1, drop: 1 });
      if (!pr.e) { var self = this; later_(th, function () { self.cImpact(tx, ty); }); }
    },
    cImpact: function (x, y) {
      F({ id: 'c04', x: x, y: y - 6, da: 0, T: 0.32, s0: 0.6, s1: 1, fo: 0.5, al: 1 });
      F({ id: 'c05', x: x, y: y - 8, da: 0, T: 0.55, s0: 0.7, s1: 1.1, fo: 0.6, al: 0.9, sy: 0.8 });
    },
    hit: function (p, e) {
      if (!on || !p.msb) return;
      var x = e.x, y = e.y - 30;
      if (p.msb === 2) { this.cImpact(e.x, e.y); return; }
      if (p.stick) F({ id: 'a03', x: x, y: y, da: Math.atan2(p.vy, p.vx), T: 0.24, s0: 0.6, s1: 1.1, fo: 0.5, al: 1 });
      else F({ id: 'b03', x: e.x, y: e.y - 6, da: 0, T: 0.45, s0: 0.65, s1: 1, fo: 0.45, al: 1 });
    },
    drawFx: function (c, f, k) {
      var g = cfg[f.id]; if (!g) return; var d = (g.dt || 0) / 1000, u = f.t - d; if (u < 0) return;
      var T = f.T - d; k = Math.min(1, u / T); var e = ease(k), sc = (f.s0 == null ? 1 : f.s0) + ((f.s1 == null ? 1 : f.s1) - (f.s0 == null ? 1 : f.s0)) * e;
      var fo = f.fo == null ? 0.4 : f.fo, al = (f.al == null ? 1 : f.al) * (k < 0.12 ? k / 0.12 : 1) * (k > 1 - fo ? Math.max(0, (1 - k) / fo) : 1);
      var da = f.da || 0, lc = loc(g, da), x = f.x + lc[0], y = f.y + lc[1];
      if (f.mx != null) { x += f.mx * k; y += (f.my || 0) * k; }
      if (f.drop) { var q = Math.min(1, Math.max(0, (f.t - (f.d0 || 0)) / T)); k = q; y = f.y0 + (f.y1 - f.y0) * q * q + lc[1]; al = (f.al == null ? 1 : f.al) * (q < 0.2 ? q / 0.2 : 1) * (q > 0.85 ? Math.max(0, (1 - q) / 0.15) : 1); if (f.t < (f.d0 || 0)) return; }
      var rot = (f.rot || 0) + (f.spin || 0) * u;
      if (f.sy) { c.save(); c.translate(x, y); c.scale(1, f.sy); draw(c, f.id, 0, 0, rot, al, sc, f.fl); c.restore(); }
      else draw(c, f.id, x, y, rot, al, sc, f.fl);
    },
    /* xem thử độc lập: không có sát thương, không cần quái */
    preview: function (which, tx, ty) {
      var dir = P_().facing >= 0 ? 1 : -1, a = dir > 0 ? 0 : Math.PI, ca = Math.cos(a), x0 = P_().x + ca * 72, y0 = P_().y, ex = tx != null ? tx : x0 + ca * 220, ey = ty != null ? ty : P_().y, mx = ex - x0, fl = ca < 0;
      if (which === 'A') {
        F({ id: 'a02', x: x0, y: y0 - 36, da: a, T: 0.425, mx: mx, my: 0, s0: 1, s1: 1, fo: 0.1, al: 0.9, fl: fl });
        F({ id: 'a01', x: x0, y: y0 - 36, da: a, T: 0.425, mx: mx, my: 0, s0: 1, s1: 1, fo: 0.1, al: 1, fl: fl });
       later_(0.425, function () { F({ id: 'a03', x: ex, y: ey - 30, da: a, T: 0.24, s0: 0.6, s1: 1.1, fo: 0.5, al: 1 }); });
      } else if (which === 'B') {
        F({ id: 'b02', x: x0, y: y0 - 36, da: a, T: 0.425, mx: mx, my: 0, s0: 1, s1: 1, fo: 0.1, al: 0.85, fl: fl });
        F({ id: 'b01', x: x0, y: y0 - 36, da: a, T: 0.425, mx: mx, my: 0, s0: 1, s1: 1, fo: 0.1, al: 1, fl: fl });
       later_(0.425, function () { F({ id: 'b03', x: ex, y: ey - 6, da: 0, T: 0.45, s0: 0.65, s1: 1, fo: 0.45, al: 1 }); });
      } else {
        F({ id: 'c01', x: P_().x + ca * 26, y: P_().y - 60, da: a, T: 0.28, s0: 0.5, s1: 1, fo: 0.3, al: 1, spin: 1.4 });
       later_(0.28, function () {
          var th = 0.425, dd = 0.15, g0 = th - dd;
          F({ id: 'c02', x: ex, y: ey - 128, da: 0, T: g0 + 0.04, s0: 0.6, s1: 1, fo: 0.3, al: 0.9 });
          F({ id: 'c03', x: ex, y: ey - 8, y0: ey - 258, y1: ey - 8, da: 0, T: dd, d0: g0, s0: 1, s1: 1, fo: 0.12, al: 1, drop: 1 });
         later_(th, function () { MS.cImpact(ex, ey); });
        });
      }
    }
  };
  /* fx đăng ký qua kind 'v7' của game */
  window.__msv7Fx = function (o) { EN().fx(o); };
  /* ---------- VFX Editor (chỉ khi ?dev=1) ---------- */
  function panel() {
    if (document.getElementById('msv7Ed')) return;
    var d = document.createElement('div'); d.id = 'msv7Ed';
    d.style.cssText = 'position:fixed;top:30px;right:4px;z-index:10001;width:236px;max-height:92vh;overflow:auto;background:rgba(14,12,10,.94);color:#e8dcc0;font:11px/1.35 sans-serif;border:1px solid #b8955a;border-radius:6px;padding:7px;display:none';
    var opts = ''; for (var kk in DEF) opts += '<option value="' + kk + '">' + kk + ' · ' + DEF[kk].n + '</option>';
    var rows = [['w', 'Kích thước (rộng px)', 10, 320, 1], ['al', 'Độ đục', 0, 1, 0.01], ['rot', 'Xoay (độ)', -180, 180, 1], ['ax', 'Neo X', 0, 1, 0.01], ['ay', 'Neo Y', 0, 1, 0.01], ['dx', 'Lệch dọc hướng', -200, 200, 1], ['dy', 'Lệch ngang', -200, 200, 1], ['dt', 'Trễ hiển thị (ms)', 0, 400, 5]];
    var h = '<b>Mao Sơn VFX V7 · Editor</b><div style="margin:4px 0"><label><input type="checkbox" id="msv7On"> Dùng VFX V7 (tắt = V1 cũ)</label></div>';
    h += '<select id="msv7Sel" style="width:100%;margin-bottom:4px">' + opts + '</select><div id="msv7Rows">';
    rows.forEach(function (r) { h += '<div style="display:flex;align-items:center;gap:4px"><span style="width:96px">' + r[1] + '</span><input type="range" data-p="' + r[0] + '" min="' + r[2] + '" max="' + r[3] + '" step="' + r[4] + '" style="flex:1"><span data-v="' + r[0] + '" style="width:34px;text-align:right"></span></div>'; });
    h += '</div><div style="margin-top:5px;display:flex;gap:3px;flex-wrap:wrap"><button data-pv="A">Xem A</button><button data-pv="B">Xem B</button><button data-pv="C">Xem C</button><button id="msv7R1">Đặt lại ảnh này</button><button id="msv7RA">Đặt lại tất cả</button><button id="msv7Ex">Xuất JSON</button><button id="msv7Im">Nhập JSON</button></div><textarea id="msv7Tx" rows="3" style="width:100%;margin-top:4px;font:10px monospace;display:none"></textarea><div style="opacity:.7;margin-top:4px">Chỉ đổi hình ảnh. Không đổi sát thương/hitbox/timing đòn. Lưu tự động trong trình duyệt này.</div>';
    d.innerHTML = h; document.body.appendChild(d);
    var sel = d.querySelector('#msv7Sel');
    function sync() { var g = cfg[sel.value]; d.querySelector('#msv7On').checked = on; d.querySelectorAll('input[type=range]').forEach(function (r) { r.value = g[r.dataset.p]; d.querySelector('[data-v="' + r.dataset.p + '"]').textContent = (+g[r.dataset.p]).toFixed(r.step < 1 ? 2 : 0); }); }
    sel.onchange = sync;
    d.querySelectorAll('input[type=range]').forEach(function (r) { r.oninput = function () { cfg[sel.value][r.dataset.p] = +r.value; d.querySelector('[data-v="' + r.dataset.p + '"]').textContent = (+r.value).toFixed(r.step < 1 ? 2 : 0); save(); }; });
    d.querySelector('#msv7On').onchange = function (e) { on = e.target.checked; save(); };
    d.querySelectorAll('[data-pv]').forEach(function (b) { b.onclick = function () { MS.preview(b.dataset.pv); }; });
    d.querySelector('#msv7R1').onclick = function () { Object.assign(cfg[sel.value], DEF[sel.value]); save(); sync(); };
    d.querySelector('#msv7RA').onclick = function () { for (var q in DEF) Object.assign(cfg[q], DEF[q]); save(); sync(); };
    var tx = d.querySelector('#msv7Tx');
    d.querySelector('#msv7Ex').onclick = function () { tx.style.display = 'block'; tx.value = JSON.stringify({ on: on, cfg: cfg }); tx.select(); };
    d.querySelector('#msv7Im').onclick = function () { if (tx.style.display === 'none') { tx.style.display = 'block'; tx.value = ''; return; } try { var o = JSON.parse(tx.value); if (o.cfg) for (var q in o.cfg) if (cfg[q]) Object.assign(cfg[q], o.cfg[q]); if (o.on != null) on = !!o.on; save(); sync(); } catch (e) { alert('JSON không hợp lệ'); } };
    sync();
    var b = document.createElement('button'); b.id = 'msv7Btn'; b.textContent = 'VFX Editor (Mao Sơn V7)';
    b.style.cssText = 'position:fixed;top:4px;left:calc(50% + 92px);z-index:10000;font:600 11px/1 sans-serif;padding:5px 9px;border-radius:6px;border:1px solid #b8955a;background:#140f0c;color:#f2d79a;opacity:.9';
    b.onclick = function () { d.style.display = d.style.display === 'none' ? 'block' : 'none'; sync(); }; document.body.appendChild(b);
  }
  if (DEV) { if (document.body) panel(); else window.addEventListener('DOMContentLoaded', panel); }
})();
