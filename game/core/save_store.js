/* KTDM 2.0 · core/save_store.js — hồ sơ remake tách hẳn save cũ.
 * - Khóa mới `ktdm2`; KHÔNG BAO GIỜ ghi vào khóa cũ `tdst`.
 * - Lần đầu: chép nguyên văn save cũ vào `ktdm2_legacy_backup`, đọc lại đối chiếu, rồi mới chuyển trên BẢN SAO.
 * - Chuyển phiên bản: từng bước theo _schema, chạy lại lần hai không đổi gì.
 * - Mỗi phiên giữ một bản tốt gần nhất `ktdm2_prev`; hồ sơ hỏng thì phục hồi từ đó. */
(function (root) {
  'use strict';
  var KT = root.KT || (root.KT = {}), SCHEMA = 1;
  var STEPS = [
    /* 0 → 1: gắn ID phái ổn định; khóa phái cũ giữ nguyên nghĩa và nguyên giá trị */
    function (s) { if (s.prof && typeof s.prof === 'object') s.prof.sectId = KT.registry.sectIdOfLegacy(s.prof.sect || (s.prof.weapon && s.prof.weapon !== 'kiem' ? null : 'maoson')); s._schema = 1; }
  ];
  function isObj(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
  KT.migrateSave = function (src) {
    var s = JSON.parse(JSON.stringify(src)), v = Number.isInteger(s._schema) ? s._schema : 0;
    if (v > SCHEMA) throw new Error('save phiên bản ' + v + ' mới hơn game (' + SCHEMA + ')');
    for (; v < SCHEMA; v++) STEPS[v](s);
    return s;
  };
  /* số NaN/Infinity thành null khi JSON hóa, tức là mất tiền/cấp trong im lặng: trả về giá trị tốt gần nhất */
  function heal(o, good, path, bad) { for (var k in o) { var v = o[k]; if (typeof v === 'number' && !isFinite(v)) { var g = good && good[k]; o[k] = typeof g === 'number' && isFinite(g) ? g : 0; bad.push(path + k); } else if (v && typeof v === 'object') heal(v, good && good[k], path + k + '.', bad); } }

  KT.createSaveStore = function (st, opt) {
    opt = opt || {};
    var key = opt.key || 'ktdm2', compat = key === opt.legacyKey || key === 'tdst', S = { key: key, SCHEMA: SCHEMA, status: 'new', lastError: null, healed: [], readOnly: false, onError: null }, good = null;
    function fail(why) { S.lastError = why; if (S.onError) try { S.onError(why); } catch (e) {} }
    function read(k) { var raw = st.getItem(k); if (raw == null) return null; var o = JSON.parse(raw); if (!isObj(o)) throw new Error('không phải hồ sơ'); return { raw: raw, o: o }; }
    S.load = function () {
      if (compat) { /* chỉ cho test cũ: đọc/ghi thẳng khóa cũ, không gắn phiên bản */ try { var c = read(key); S.status = 'compat'; return c ? c.o : {}; } catch (e) { return {}; } }
      var r = null, k;
      for (k of [key, key + '_prev']) {
        try { r = read(k); if (r) { var m = KT.migrateSave(r.o); S.status = k === key ? 'ok' : 'recovered'; if (S.status === 'ok') st.setItem(key + '_prev', r.raw); good = JSON.stringify(m); return m; } }
        catch (e) { if (/mới hơn/.test(e.message)) { S.readOnly = true; S.status = 'newer'; fail(e.message); return JSON.parse(r.raw); } fail(k + ': ' + e.message); try { st.setItem(key + '_hong', st.getItem(k)); } catch (_) {} }
      }
      try {
        var L = null, raw0 = st.getItem(opt.legacyKey || 'tdst');
        try { L = read(opt.legacyKey || 'tdst'); } catch (e) { /* save cũ đã hỏng từ trước: giữ nguyên văn, cho chơi hồ sơ mới */ st.setItem(key + '_legacy_backup', raw0); fail('save cũ hỏng, đã giữ bản nguyên văn: ' + e.message); }
        if (L) {
          var bk = key + '_legacy_backup';
          if (st.getItem(bk) == null) st.setItem(bk, L.raw);
          if (st.getItem(bk) == null) throw new Error('không tạo được bản sao lưu');
          var n = KT.migrateSave(L.o); S.status = 'imported'; S.write(n); return n;
        }
      } catch (e) { fail('chuyển save cũ: ' + e.message); S.status = 'import-failed'; S.readOnly = true; return {}; }
      return { _schema: SCHEMA };
    };
    S.write = function (save) {
      if (S.readOnly) return false;
      try {
        if (!compat) { save._schema = SCHEMA; if (save.prof && save.prof.sect) save.prof.sectId = KT.registry.sectIdOfLegacy(save.prof.sect); }
        var bad = []; heal(save, good && JSON.parse(good), '', bad); if (bad.length) { S.healed = S.healed.concat(bad).slice(-20); fail('số hỏng đã phục hồi: ' + bad.join(', ')); }
        var raw = JSON.stringify(save); st.setItem(key, raw); good = raw; return true;
      } catch (e) { fail('không ghi được: ' + (e && e.message || e)); return false; }
    };
    S.raw = function () { return st.getItem(key); };
    S.setRaw = function (raw) { if (raw != null) { st.setItem(key, raw); good = raw; } };
    return S;
  };
})(typeof window !== 'undefined' ? window : globalThis);
