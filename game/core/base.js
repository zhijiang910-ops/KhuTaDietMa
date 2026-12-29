/* KTDM 2.0 · core/base.js — RNG theo luồng, bus sự kiện mô phỏng, đồng hồ bước cố định, sổ thưởng.
 * Không đụng DOM, không gọi fx/sfx. Chạy được cả trong trình duyệt lẫn Node (test). */
(function (root) {
  'use strict';
  var KT = root.KT || (root.KT = {});

  /* ---------- RNG: mỗi mục đích một luồng, trạng thái lưu được ----------
   * __rngParity=1 (chỉ test): mọi luồng = Math.random để so từng con số với bản legacy. */
  var STREAMS = ['combat', 'ai', 'loot', 'event'];
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  KT.createRng = function (opt) {
    var st = {}, parity = !!(opt && opt.parity), R = { STREAMS: STREAMS, seedValue: null };
    function next(k) { var a = st[k] = (st[k] + 0x6D2B79F5) >>> 0, t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    R.seed = function (s) { R.seedValue = s; STREAMS.forEach(function (k) { st[k] = hash(s + ':' + k); }); return R; };
    STREAMS.forEach(function (k) { R[k] = parity ? function () { return Math.random(); } : function () { return next(k); }; });
    R.range = function (k, a, b) { return a + R[k]() * (b - a); };
    R.pick = function (k, list) { return list[R[k]() * list.length | 0]; };
    R.state = function () { return { seed: R.seedValue, s: Object.assign({}, st) }; };
    R.restore = function (o) { if (!o || !o.s) return false; for (var i = 0; i < STREAMS.length; i++) if (!Number.isInteger(o.s[STREAMS[i]])) return false; R.seedValue = o.seed; STREAMS.forEach(function (k) { st[k] = o.s[k] >>> 0; }); return true; };
    return R.seed(opt && opt.seed != null ? opt.seed : Date.now() + ':' + Math.random());
  };

  /* ---------- Bus: phát đồng bộ, giữ thứ tự; id tăng dần, kèm tick + giờ mô phỏng ---------- */
  KT.createBus = function (clock) {
    var subs = {}, any = [], id = 0, B = { count: {}, log: null };
    B.on = function (type, fn) { var L = type === '*' ? any : subs[type] || (subs[type] = []); L.push(fn); return function () { var i = L.indexOf(fn); if (i >= 0) L.splice(i, 1); }; };
    B.emit = function (type, payload) {
      var e = { id: ++id, type: type, tick: clock.tick, t: clock.time(), p: payload || {} }, L = subs[type], i;
      B.count[type] = (B.count[type] || 0) + 1;
      if (B.log) { B.log.push(e); if (B.log.length > 20000) B.log.shift(); }
      if (L) for (i = 0; i < L.length; i++) run(L[i], e);
      for (i = 0; i < any.length; i++) run(any[i], e);
      return e;
    };
    /* lỗi ở lớp hiển thị không được làm hỏng mô phỏng */
    function run(fn, e) { try { fn(e.p, e); } catch (err) { if (typeof console !== 'undefined') console.error('[bus ' + e.type + ']', err); } }
    return B;
  };

  /* ---------- Đồng hồ: bước 1/60 giây, tối đa 3 bước mỗi khung (giữ trần 50 ms của bản cũ) ---------- */
  KT.createClock = function (opt) {
    var STEP = 1 / 60, acc = 0, C = { STEP: STEP, MAX: 3, tick: 0, alpha: 1, fixed: !(opt && opt.variable), time: (opt && opt.time) || function () { return C.tick * STEP; } };
    C.advance = function (raw) {
      raw = raw > 0 ? raw : 0;
      if (!C.fixed) { C.alpha = 1; C.dt = Math.min(0.05, raw); return 1; }
      C.dt = STEP;
      if (Math.abs(raw - STEP) < STEP * 0.12) { acc = 0; C.alpha = 1; return 1; } /* màn 60 Hz: đúng 1 bước/khung, không rung */
      acc += Math.min(raw, STEP * C.MAX);
      var n = Math.min(C.MAX, Math.floor(acc / STEP + 1e-9)); acc = Math.max(0, acc - n * STEP); C.alpha = Math.min(1, acc / STEP);
      return n;
    };
    C.reset = function () { acc = 0; C.alpha = 1; };
    return C;
  };

  /* ---------- Sổ thưởng: một mã giao dịch chỉ trả một lần, nằm trong save nên sống qua tải lại ---------- */
  KT.rewardOnce = function (save, id, fn) {
    var L = save.txs || (save.txs = []);
    if (L.indexOf(id) >= 0) return { paid: false };
    L.push(id); if (L.length > 128) L.splice(0, L.length - 128);
    return { paid: true, value: fn() };
  };
})(typeof window !== 'undefined' ? window : globalThis);
