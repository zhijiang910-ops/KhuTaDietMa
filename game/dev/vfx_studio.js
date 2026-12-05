/* VFX Studio (Dev Mode) cho Khử Tà Diệt Ma, thử trên Thiên Cương Môn.
 * - KHÔNG sửa ảnh, KHÔNG đổi logic chiêu/hitbox/sát thương/hồi chiêu.
 * - Chỉ lọc các ảnh có trong VFXRenderController.assetMeta (ảnh tc_* của Thiên Cương).
 *   Nhân vật, quái, nền, HUD (DOM) không bao giờ đi qua bộ lọc.
 * - Canvas 2D: mỗi ảnh nướng MỘT lần vào canvas đệm (LRU), không gọi getImageData mỗi khung.
 * - Tắt bảng (hoặc Bypass) là trả drawImage gốc, 0 chi phí.
 */
(function () {
  'use strict';
  var api = window.__vrcApi;
  if (!api || !window.VFXRenderController) { console.warn('VFX Studio: thiếu __vrcApi'); return; }
  var ctx = api.ctx;
  var C = new window.VFXRenderController({ rendererType: 'canvas2d' });
  C.applyPreset('B');
  var LS = 'tdst_vrc';
  try { var sv = localStorage.getItem(LS); if (sv) C.importJSON(sv); } catch (e) {}

  var st = { tc: true, bypass: false, split: false, open: true, scope: 'global', vms: 0, frames: 0, fps: 0, bakes: 0 };
  var origDraw = CanvasRenderingContext2D.prototype.drawImage;
  var imgMap = new Map();
  var cache = new Map();
  var MAXC = 180;

  function refreshMap() {
    for (var n in C.assetMeta) {
      var im = null;
      try { im = api.VFX[n]; } catch (e) {}
      if (im) imgMap.set(im, n);
    }
  }

  function processed(img, id, sw, dw) {
    var cfg = C.resolveConfig(id);
    if (C.isNeutralConfig(cfg) || !img.naturalWidth) return { src: img, cfg: cfg };
    /* lượng tử thô theo nửa bậc log2 để thu phóng động (0,4x -> 1,3x) dùng lại cùng bản nướng */
    var ps0 = Math.max(0, Math.min(100, cfg.pixelStrength));
    var ratio = ps0 > 0 ? Math.pow(2, Math.round(Math.log2(Math.max(0.25, sw / Math.max(1, Math.abs(dw)))) * 2) / 2) : 1;
    var sig = [id, ratio, cfg._material, Math.round(cfg.pixelStrength), Math.round(cfg.celShading), Math.round(cfg.saturation),
      Math.round(cfg.brightness), Math.round(cfg.contrast), Math.round(cfg.glowIntensity)].join('|');
    var hit = cache.get(sig);
    if (hit) { cache.delete(sig); cache.set(sig, hit); C.stats.cacheHits++; return { src: hit, cfg: cfg }; }
    C.stats.cacheMisses++; st.bakes++;
    /* Bước pixel tính theo mật độ điểm ảnh của nhân vật chính (1 px sprite ≈ 0,98 px thế giới):
       ratio = số px ảnh gốc trên 1 px thế giới lúc vẽ. 0% Pixel giữ nguyên độ phân giải ảnh. */
    var ps = Math.max(0, Math.min(100, cfg.pixelStrength));
    C.mainTexelDensity = 1 + (0.98 * ratio - 1) * Math.min(1, ps / 25);
    if (C.mainTexelDensity < 0.5) C.mainTexelDensity = 0.5;
    /* Nướng ĐÚNG kích thước gốc để mọi kiểu drawImage (kể cả cắt khung 9 tham số) giữ nguyên tọa độ, tâm, tỉ lệ */
    var baked = C._bakeProcessedCanvas(img, img.naturalWidth, img.naturalHeight, cfg);
    if (cache.size >= MAXC) cache.delete(cache.keys().next().value);
    cache.set(sig, baked);
    return { src: baked, cfg: cfg };
  }

  function hooked(img) {
    var id = imgMap.get(img);
    if (id === undefined || st.bypass || !C.enabled || !st.tc) return origDraw.apply(this, arguments);
    var t0 = performance.now();
    var a = Array.prototype.slice.call(arguments, 1);
    var nw = img.naturalWidth || img.width, sw = nw, dw = nw;
    if (a.length === 4) dw = a[2];
    else if (a.length === 8) { sw = a[2]; dw = a[6]; }
    var r = processed(img, id, sw, dw), cfg = r.cfg;
    var meta = C.assetMeta[id] || {};
    var pa = this.globalAlpha, ps = this.imageSmoothingEnabled;
    /* Ánh sáng tiếp đất: chỉ với lớp mặt đất (dưới chân nhân vật và quái) */
    if (cfg.contactLighting > 0.5 && meta.layer === 'ground' && pa > 0.05) {
      try {
        var m = this.getTransform(), dx, dy, dwv, dhv;
        if (a.length === 2) { dx = a[0]; dy = a[1]; dwv = nw; dhv = img.naturalHeight; }
        else if (a.length === 4) { dx = a[0]; dy = a[1]; dwv = a[2]; dhv = a[3]; }
        else { dx = a[4]; dy = a[5]; dwv = a[6]; dhv = a[7]; }
        var p = m.transformPoint(new DOMPoint(dx + dwv / 2, dy + dhv / 2));
        var rad = Math.abs(dwv) * 0.55 * Math.hypot(m.a, m.b);
        this.save(); this.setTransform(1, 0, 0, 1, 0, 0); this.globalAlpha = pa;
        C.drawContactGroundLight(this, p.x, p.y, rad, '255, 186, 68', cfg.contactLighting);
        this.restore();
      } catch (e) {}
    }
    this.globalAlpha = pa * Math.max(0, Math.min(1, cfg.vfxOpacity / 100));
    if (cfg.pixelStrength >= 6) this.imageSmoothingEnabled = false;
    if (st.split) {
      var W = this.canvas.width, H = this.canvas.height, T = this.getTransform();
      this.save(); this.setTransform(1, 0, 0, 1, 0, 0); this.beginPath(); this.rect(0, 0, W / 2, H); this.clip(); this.setTransform(T);
      this.globalAlpha = pa; this.imageSmoothingEnabled = ps;
      origDraw.apply(this, arguments); this.restore();
      this.save(); this.setTransform(1, 0, 0, 1, 0, 0); this.beginPath(); this.rect(W / 2, 0, W / 2, H); this.clip(); this.setTransform(T);
      origDraw.apply(this, [r.src].concat(a)); this.restore();
    } else {
      origDraw.apply(this, [r.src].concat(a));
    }
    this.globalAlpha = pa; this.imageSmoothingEnabled = ps;
    st.vms += performance.now() - t0;
  }

  function install(on) {
    window.__vrcOn = !!on; /* bakeFor của game trả ảnh gốc khi bật, để bộ lọc nhận ra ảnh */
    if (on) { refreshMap(); ctx.drawImage = hooked; }
    else { delete ctx.drawImage; }
  }

  /* ---------- Bảng điều khiển ---------- */
  var SL = [
    ['pixelStrength', 'Pixel', 0, 100], ['celShading', 'Cel', 0, 100], ['saturation', 'Bão hòa', 0, 150],
    ['brightness', 'Độ sáng', 0, 150], ['contrast', 'Tương phản', 0, 150], ['glowIntensity', 'Phát sáng', 0, 150],
    ['contactLighting', 'Ánh tiếp đất', 0, 100], ['vfxOpacity', 'Độ đục VFX', 0, 100]
  ];
  var CATS = [['ABC', 'Đánh thường ABC'], ['Q_F_C', 'Chủ động Q/F/C'], ['X', 'Tuyệt kỹ X'], ['V', 'Hộ thể V'], ['Dash', 'Lướt'], ['AUTO', 'AUTO'], ['Passive', 'Nội tại']];

  function scopeRef() {
    var s = st.scope, i = s.indexOf(':');
    if (s === 'global') return { obj: C.globalConfig, type: 'global' };
    var t = s.slice(0, i), id = s.slice(i + 1);
    var bag = t === 'sect' ? C.overrides.sects : t === 'mat' ? C.overrides.materials : t === 'cat' ? C.overrides.categories : C.overrides.assets;
    return { bag: bag, id: id, type: t, obj: bag[id] };
  }
  function curVals() {
    var r = scopeRef();
    if (r.obj) return Object.assign({}, C.globalConfig, r.obj);
    if (r.type === 'asset') { var c = C.resolveConfig(r.id); return c; }
    return Object.assign({}, C.globalConfig);
  }
  function setVal(k, v) {
    var r = scopeRef();
    if (r.type === 'global') C.globalConfig[k] = v;
    else { if (!r.bag[r.id]) r.bag[r.id] = {}; r.bag[r.id][k] = v; }
    save(); syncLbl();
  }
  function save() { try { localStorage.setItem(LS, C.exportJSON()); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent = '#vrcP{position:fixed;top:30px;right:6px;z-index:10001;width:262px;max-height:calc(100vh - 40px);overflow:auto;background:rgba(14,11,9,.94);border:1px solid #8c6a3a;border-radius:8px;color:#efe7d6;font:12px/1.35 sans-serif;padding:8px;pointer-events:auto;touch-action:pan-y}' +
    '#vrcP h4{margin:0 0 6px;font-size:13px;color:#f2d79a}#vrcP .r{display:flex;align-items:center;gap:6px;margin:3px 0}#vrcP .r label{flex:0 0 78px}#vrcP .r input[type=range]{flex:1;min-width:0}#vrcP .r b{flex:0 0 30px;text-align:right;font-weight:600}' +
    '#vrcP button{font:12px sans-serif;background:#2a1f16;color:#efe7d6;border:1px solid #8c6a3a;border-radius:5px;padding:3px 7px;margin:2px 2px 2px 0}#vrcP button.on{background:#7a3448;border-color:#e8b84b}#vrcP select{width:100%;background:#1c1612;color:#efe7d6;border:1px solid #8c6a3a;font-size:12px}' +
    '#vrcP .st{font:11px monospace;color:#9fe0c6;white-space:pre;margin-top:6px}#vrcSplit{position:fixed;top:0;bottom:0;left:50%;width:2px;background:#e8b84b;z-index:9999;pointer-events:none;display:none}#vrcSplit i{position:absolute;top:34px;font:600 11px sans-serif;color:#f2d79a;background:#140f0c;padding:2px 5px;white-space:nowrap}#vrcSplit i.l{right:6px}#vrcSplit i.rr{left:6px}';
  document.head.appendChild(css);
  var P = document.createElement('div'); P.id = 'vrcP';
  var sel = '<option value="global">Toàn bộ (mặc định)</option><option value="sect:thiencuong">Phái: Thiên Cương</option><option value="mat:solid">Chất liệu: Đặc (Solid)</option><option value="mat:energy">Chất liệu: Năng lượng (Energy)</option>';
  CATS.forEach(function (c) { sel += '<option value="cat:' + c[0] + '">Nhóm: ' + c[1] + '</option>'; });
  Object.keys(C.assetMeta).forEach(function (n) { sel += '<option value="asset:' + n + '">Ảnh: ' + n + '</option>'; });
  var h = '<h4>VFX Studio · Thiên Cương (Dev)</h4>' +
    '<div><button data-a="en">Bật lọc</button><button data-a="by">Bypass</button><button data-a="sp">Chia đôi</button></div>' +
    '<div>Preset: <button data-p="A">A Gốc 3D</button><button data-p="B">B HD-2D</button><button data-p="C">C Pixel 2D</button></div>' +
    '<div style="margin:4px 0">Phạm vi chỉnh:<select id="vrcSc">' + sel + '</select></div>';
  SL.forEach(function (s) { h += '<div class="r"><label>' + s[1] + '</label><input type="range" data-k="' + s[0] + '" min="' + s[2] + '" max="' + s[3] + '" step="1"><b data-v="' + s[0] + '"></b></div>'; });
  h += '<div><button data-a="clr">Xóa ghi đè phạm vi</button><button data-a="rs">Đặt lại</button></div>' +
    '<div><button data-a="sv">Lưu JSON</button><button data-a="ld">Nạp JSON</button><button data-a="cl">Đóng</button></div>' +
    '<input type="file" id="vrcF" accept=".json,application/json" style="display:none"><div class="st" id="vrcSt"></div>';
  P.innerHTML = h; document.body.appendChild(P);
  var SPL = document.createElement('div'); SPL.id = 'vrcSplit'; SPL.innerHTML = '<i class="l">Gốc</i><i class="rr">Đã lọc</i>'; document.body.appendChild(SPL);
  ['keydown', 'keyup', 'pointerdown', 'touchstart', 'mousedown', 'wheel'].forEach(function (ev) { P.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true }); });

  function syncLbl() {
    var v = curVals();
    SL.forEach(function (s) {
      var k = s[0], inp = P.querySelector('input[data-k="' + k + '"]'), b = P.querySelector('b[data-v="' + k + '"]');
      if (document.activeElement !== inp) inp.value = Math.round(v[k]);
      b.textContent = Math.round(v[k]);
    });
    P.querySelector('[data-a=en]').classList.toggle('on', C.enabled);
    P.querySelector('[data-a=by]').classList.toggle('on', st.bypass);
    P.querySelector('[data-a=sp]').classList.toggle('on', st.split);
    ['A', 'B', 'C'].forEach(function (k) { P.querySelector('[data-p=' + k + ']').classList.toggle('on', st.scope === 'global' && C.activePreset === k); });
    SPL.style.display = st.split && C.enabled && !st.bypass ? 'block' : 'none';
  }
  P.addEventListener('input', function (e) {
    var k = e.target.getAttribute('data-k');
    if (k) { C.activePreset = 'Custom'; setVal(k, Number(e.target.value)); }
  });
  P.querySelector('#vrcSc').addEventListener('change', function (e) { st.scope = e.target.value; syncLbl(); });
  P.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var pr = b.getAttribute('data-p'), ac = b.getAttribute('data-a');
    if (pr) {
      var r = scopeRef();
      if (r.type === 'global') C.applyPreset(pr);
      else C.applyPreset(pr, r.type === 'sect' ? 'sect' : r.type === 'mat' ? 'material' : r.type === 'cat' ? 'category' : 'asset', r.id);
      save();
    } else if (ac === 'en') { C.enabled = !C.enabled; save(); }
    else if (ac === 'by') st.bypass = !st.bypass;
    else if (ac === 'sp') st.split = !st.split;
    else if (ac === 'clr') { var r2 = scopeRef(); if (r2.bag) delete r2.bag[r2.id]; save(); }
    else if (ac === 'rs') { C.overrides = { sects: {}, materials: {}, categories: {}, assets: {} }; C.enabled = true; C.applyPreset('B'); cache.clear(); save(); }
    else if (ac === 'sv') {
      var bl = new Blob([C.exportJSON()], { type: 'application/json' }), u = URL.createObjectURL(bl), l = document.createElement('a');
      l.href = u; l.download = 'vfx_preset_thiencuong.json'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 2000);
    } else if (ac === 'ld') P.querySelector('#vrcF').click();
    else if (ac === 'cl') toggle(false);
    syncLbl();
  });
  P.querySelector('#vrcF').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    f.text().then(function (t) { try { C.importJSON(t); cache.clear(); save(); syncLbl(); } catch (er) { alert('File JSON không hợp lệ'); } });
    e.target.value = '';
  });

  /* Đồng hồ FPS + ms VFX mỗi khung (trung bình 0,5 s) */
  var lastT = performance.now(), acc = 0, accV = 0, fr = 0;
  function tick(t) {
    if (!st.open) return;
    fr++; accV += st.vms; st.vms = 0;
    /* chỉ lọc khi đang chơi Thiên Cương: các phái khác giữ Preset A (qc_puff là ảnh dùng chung) */
    try { var K = window.TDST && TDST.P && TDST.P.kit; st.tc = !!(K && K.w === 'quyen'); } catch (e) { st.tc = false; }
    if (t - lastT >= 500) {
      var fps = fr * 1000 / (t - lastT), vm = accV / Math.max(1, fr);
      var el = document.getElementById('vrcSt');
      if (el) el.textContent = 'FPS ' + fps.toFixed(0) + '   VFX lọc ' + vm.toFixed(2) + ' ms/khung\nĐệm ' + cache.size + '/' + MAXC + '  nướng ' + st.bakes + '  trúng ' + C.stats.cacheHits +
        '\n' + (!st.tc ? 'Không phải Thiên Cương: giữ Preset A' : C.enabled ? (st.bypass ? 'BYPASS (đang vẽ ảnh gốc)' : 'Đang lọc ' + imgMap.size + ' ảnh Thiên Cương') : 'Bộ lọc TẮT');
      lastT = t; fr = 0; accV = 0;
      if (imgMap.size < Object.keys(C.assetMeta).length) refreshMap();
    }
    requestAnimationFrame(tick);
  }

  function toggle(v) {
    st.open = v === undefined ? !st.open : !!v;
    P.style.display = st.open ? 'block' : 'none';
    install(st.open);
    if (st.open) { lastT = performance.now(); fr = 0; requestAnimationFrame(tick); }
    syncLbl();
  }
  window.VRCStudio = { toggle: toggle, controller: C, state: st, cache: cache, imgMap: imgMap };
  toggle(true);
})();
