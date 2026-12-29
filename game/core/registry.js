/* KTDM 2.0 · core/registry.js — ID ổn định, tách khỏi tên hiển thị và khỏi khóa runtime cũ.
 * CẢNH BÁO: khóa cũ `thiencuong` = QUYỀN, khóa cũ `phucma` = THƯƠNG (Phá Sát). Không bao giờ suy phái mới từ tên trùng. */
(function (root) {
  'use strict';
  var KT = root.KT || (root.KT = {});
  var SECTS = {
    maoson_kiem:                { name: 'Mao Sơn Phái',     runtime: 'maoson',     weapon: 'kiem',   roster: true,  status: 'playable' },
    remake_phucma_quyen:        { name: 'Phục Ma',          runtime: null,         weapon: 'quyen',  roster: true,  status: 'milestone3', logicFrom: 'legacy_thiencuong_quyen' },
    remake_thiencuong_songgian: { name: 'Thiên Cương Môn',  runtime: null,         weapon: null,     roster: true,  status: 'milestone3' },
    remake_vanlinh_doc:         { name: 'Vạn Linh Cốc',     runtime: null,         weapon: null,     roster: true,  status: 'milestone3' },
    legacy_thiencuong_quyen:    { name: 'Thiên Cương (bản cũ, quyền)', runtime: 'thiencuong', weapon: 'quyen',  roster: false, status: 'archived' },
    legacy_phasat_thuong:       { name: 'Phá Sát (bản cũ, thương)',    runtime: 'phucma',     weapon: 'truong', roster: false, status: 'archived' },
    legacy_truynguyet_cung:     { name: 'Truy Nguyệt (bản cũ, cung)',  runtime: 'truyhon',    weapon: 'cung',   roster: false, status: 'archived' }
  };
  /* bảng chuyển TƯỜNG MINH: mọi khóa phái từng có trong save cũ → ID ổn định. decided:false = chờ chủ game quyết cách xử lý. */
  var LEGACY = {
    maoson: { id: 'maoson_kiem', decided: true },
    thiencuong: { id: 'legacy_thiencuong_quyen', decided: false },
    phucma: { id: 'legacy_phasat_thuong', decided: false }, phasat: { id: 'legacy_phasat_thuong', decided: false },
    truyhon: { id: 'legacy_truynguyet_cung', decided: false }, truynguyet: { id: 'legacy_truynguyet_cung', decided: false },
    tramyeu: { id: 'legacy_tramyeu_dao', decided: false }, doanhon: { id: 'legacy_tramyeu_dao', decided: false },
    huyenlinh: { id: 'legacy_cuuu_quat', decided: false }, cuuu: { id: 'legacy_cuuu_quat', decided: false },
    cauhon: { id: 'legacy_cauhon_liem', decided: false }, bachcot: { id: 'legacy_bachcot_cotliem', decided: false }
  };
  KT.registry = {
    SECTS: SECTS, LEGACY: LEGACY,
    sectIdOfLegacy: function (k) { return LEGACY[k] ? LEGACY[k].id : k ? 'legacy_unknown_' + k : null; },
    /* đánh mã chiêu: skill:<vũ khí>.<id>; trả danh sách trùng để test bắt lỗi khối kit bị khai hai lần */
    indexKits: function (WEAPONS) {
      var map = {}, dup = [], bad = [];
      Object.keys(WEAPONS).forEach(function (w) { (WEAPONS[w].kit || []).forEach(function (d) { var id = 'skill:' + w + '.' + d.id; if (!d.id) bad.push(w); if (map[id]) dup.push(id); map[id] = { id: id, kind: d.kind, name: d.name, slot: d.hotkey || (d.kind === 'auto' ? 'AUTO' : d.kind === 'basic' ? 'BASIC' : null), cd: d.cd || 0, mp: d.mp || 0 }; }); });
      return { map: map, dup: dup, bad: bad };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
