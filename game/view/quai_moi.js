/* Quái vẽ mới cho Remake 2.0. Chỉ thay HÌNH theo loại quái có sẵn, không đổi máu, tốc độ, đòn đánh. Quái đã có hình ở đây thì hình cũ bị gỡ hẳn khỏi game (chủ game 31/12).
 * Đóng gói: cong_cu/claude/phuc_ma/dong_goi_quai.py. f: [x,y,rộng,cao,lệch neo x,lệch neo y] (px ảnh, neo = chân); ảnh gốc quay mặt sang PHẢI. */
/* Chiều cao từng con: theo cong_cu/claude/phuc_ma/bang_cao.json, mỗi con một chiều cao riêng, đừng sửa lẻ ở đây */
(function () {
  'use strict';
  var S = window.QM = { on: true }, V = '?v=0201p';
  var D = {
    /* Vại Ma: áp sát, đếm ngược, há miệng phồng lửa rồi vỡ tung */
    hoa: { src: 'vai_ma', cao: 68, f: [[0,0,101,108,-45,-108],[103,0,100,108,-44,-107],[205,0,110,111,-48,-112],[317,0,104,112,-47,-110],[423,0,109,110,-49,-110],[534,0,104,111,-46,-110],[640,0,118,111,-48,-110],[760,0,108,111,-46,-110],[870,0,104,112,-46,-110],[0,114,116,112,-56,-111],[118,114,128,114,-62,-116],[248,114,116,62,-54,-60]],
      dung: [0, 1], di: [2, 3, 4, 5], danh: [6, 7], dau: 9, vo: [10, 11], nhip: 105, bung: 1 },
    /* Kẻ Dắt Xác: quái thường, giơ chuông qua đầu rồi nện. Khung 12-15: đi lê bước, thêm 31/12; khung 2-5 cũ không dùng */
    datxac: { src: 'ke_dat_xac', cao: 100, goc: 178, f: [[0,0,155,179,-75,-178],[157,0,162,178,-69,-177],[321,0,168,179,-74,-178],[491,0,142,180,-72,-178],[635,0,150,178,-87,-178],[787,0,173,177,-98,-176],[0,182,157,200,-72,-199],[159,182,186,160,-89,-159],[347,182,178,180,-97,-179],[527,182,187,198,-89,-196],[716,182,175,130,-115,-128],[0,384,193,74,-96,-68],[0,460,158,179,-78,-178],[160,460,157,186,-77,-185],[319,460,158,181,-78,-180],[479,460,157,177,-77,-176]],
      dung: [0, 1], di: [12, 13, 14, 15], danh: [6, 7, 8], dau: 9, vo: [10, 11], nhip: 190 }
  };
  /* Cương Thi: 2 nhún, 3 bật, 4 trên không, 5 tiếp đất; khung chạy theo đúng pha nhảy KT.nhipDi */
  D.cuongthi = { src: 'cuong_thi', cao: 92, goc: 159, f: [[0,0,121,159,-55,-159],[123,0,118,156,-53,-155],[243,0,124,146,-58,-145],[369,0,126,161,-60,-166],[497,0,122,162,-56,-169],[621,0,126,146,-54,-144],[749,0,131,155,-62,-154],[882,0,135,152,-67,-152],[0,164,121,160,-55,-158],[123,164,125,155,-58,-154],[250,164,147,128,-54,-128],[399,164,162,82,-82,-79]],
    dung: [0, 1], di: [2, 3, 4, 5], danh: [6, 7, 8], dau: 9, vo: [10, 11], nhip: 180 };
  D.giaynhan = { src: 'nguoi_giay', toi: 0.26, cao: 76, goc: 158, f: [[0,0,85,158,-42,-157],[87,0,93,157,-46,-156],[182,0,144,157,-65,-157],[328,0,132,151,-61,-152],[462,0,138,158,-60,-157],[602,0,127,154,-58,-153],[731,0,123,156,-62,-156],[856,0,162,148,-63,-148],[0,160,128,153,-59,-152],[130,160,123,162,-48,-162],[255,160,119,131,-63,-135],[376,160,168,81,-81,-76]],
    dung: [0, 1], di: [2, 3, 4, 5], danh: [6, 7, 8], dau: 9, vo: [10, 11], nhip: 190 };
  D.manu = { src: 'ma_nu', hon: [0.8, 0.5], cao: 112, goc: 213, f: [[0,0,203,215,-103,-213],[205,0,183,221,-89,-217],[390,0,225,205,-120,-204],[617,0,214,207,-113,-206],[0,223,207,208,-111,-207],[209,223,175,221,-95,-216],[386,223,180,205,-104,-202],[568,223,234,214,-107,-211],[804,223,204,215,-103,-215],[0,446,186,225,-78,-219],[188,446,175,220,-93,-220],[365,446,230,76,-110,-66]],
    dung: [0, 1], di: [2, 3, 4, 3], danh: [6, 7, 8], dau: 9, vo: [10, 11], nhip: 200 };
  /* Thủ Lĩnh Âm Binh: cao = tới chóp nón (cờ còn vượt lên trên); lao = nhích người tới trước lúc đâm thương */
  D.tacvuong = D.linhambinh = { src: 'thu_linh_am_binh', cao: 132, goc: 261, lao: 34, thu: -16, mat: [[2,-211],[4,-209],[4,-211],[4,-215],[4,-209],[4,-211],[14,-198],[33,-192],[10,-205],[-18,-212],null,null], f: [[0,0,210,268,-110,-267],[212,0,210,264,-110,-263],[424,0,210,259,-110,-261],[636,0,208,267,-109,-267],[0,270,208,261,-109,-262],[210,270,208,265,-109,-264],[420,270,258,247,-105,-246],[680,270,276,244,-83,-243],[0,537,257,256,-106,-255],[259,537,245,270,-129,-269],[506,537,195,256,-101,-257],[703,537,273,139,-131,-137]],
    dung: [0, 1], di: [2, 3, 4, 5], danh: [6, 7, 8], dau: 9, vo: [10, 11], nhip: 170 };
  D.linhcuongthi = Object.assign({}, D.cuongthi, { cao: 128 });/* thủ lĩnh cương thi ở Âm Giới tầng 2 */
  D.elite = Object.assign({}, D.datxac, { cao: 126 });/* chỉ còn là đường dự phòng */
  /* Huyết Thi Vương, boss Hoang Thôn (dong_goi_boss.py): 0-1 đứng, 2-3 bước, 4-5 đập, 6-7 cào, 8 gầm, 9 phun, 10 quỵ, 11 chết */
  D.htv = { src: 'huyet_thi_vuong', cao: 200, goc: 300, f: [[0,0,369,300,-197,-300],[371,0,362,303,-196,-303],[735,0,362,311,-186,-311],[1099,0,352,321,-159,-321],[1453,0,281,351,-181,-351],[0,353,365,276,-160,-276],[367,353,295,295,-136,-295],[664,353,437,299,-192,-299],[1103,353,365,322,-193,-322],[1470,353,359,289,-193,-289],[0,677,350,278,-157,-278],[352,677,404,166,-202,-166],[758,677,376,303,-196,-303],[1136,677,424,302,-195,-302],[1562,677,333,302,-167,-302],[0,982,327,326,-174,-326],[329,982,310,303,-199,-303],[641,982,441,310,-201,-310],[1084,982,367,302,-200,-302],[1453,982,290,330,-137,-330],[0,1314,379,232,-192,-232],[381,1314,382,240,-192,-240],[765,1314,382,236,-195,-236],[1149,1314,382,241,-191,-241],[1533,1314,371,305,-202,-305]],
    dung: [0, 1], di: [2, 0, 3, 0], danh: [4, 5, 5], dau: 1, vo: [10, 11], nhip: 300, xac: 0.9, nang: 1,
    /* 12 nhấc tay, 13 giáng, 14 rút tay, 15 hít hơi; 16 kéo tay, 17 vung, 18 thu tay, 19 hai chân qua nhau (tấm E, chưa có thì dùng khung cũ). Mọi chuyển động là khung vẽ, không bóp hay dịch hình (chủ game) */
    khung: function (e, G) {
      var s = e.st, n = e._don, E = this.f.length > 16, u;
      if (e._ks !== s + n) { e._ks = s + n; e._k0 = e.stT; } u = e._k0 > 0 ? 1 - e.stT / e._k0 : 1;
      if (s === 'gam') return u < 0.16 ? 15 : 8;
      if (s === 'quy') return 10;
      if (s === 'huc') return [20, 21, 20, 23][Math.floor(G.t / 0.085) % 4];/* bỏ khung 22: chân sau dài hơn lúc đi khoảng 1/3 */
      if (s === 'wind' && n === 'huc') return u < 0.14 ? 16 : 24;/* co tay gai: nhìn là biết sắp húc, khác dáng sắp cào */
      if (s === 'wind') return n === 'dap' ? (u < 0.28 ? 12 : u < 0.86 ? 4 : 13) : E && u < 0.3 ? 16 : E && u > 0.86 && n === 'cao' ? 17 : 6;
      if (s === 'lao') return E && e._laoB && e._laoB.t < 0.1 ? 17 : 7;
      if (s === 'thu') return n === 'dap' ? (u < 0.55 ? 5 : 14) : n === 'huc' ? 14 : E && u > 0.5 ? 18 : 7;
      return null;
    } };
  /* Sư Tử Đá (Chó Đá Giữ Làng), bộ 19 khung, đóng gói bằng dong_goi_su_tu.py (script tự ghi khối này). goc: từ đất tới bờm */
  D.choda = { src: 'su_tu_da', cao: 62, goc: 169, f: [[0,0,261,188,-128,-187],[263,0,236,183,-116,-194],[501,0,245,201,-116,-200],[748,0,268,203,-126,-202],[1018,0,275,167,-132,-196],[0,205,260,191,-131,-190],[262,205,245,195,-117,-194],[509,205,242,212,-118,-211],[753,205,270,199,-119,-198],[1025,205,269,199,-124,-198],[0,419,258,232,-116,-231],[260,419,272,201,-119,-199],[534,419,265,178,-126,-176],[801,419,259,172,-119,-171],[1062,419,285,189,-122,-219],[0,653,256,183,-111,-181],[258,653,264,211,-131,-209],[524,653,262,178,-117,-176],[788,653,262,116,-122,-114]],
    dung: [0, 0], di: [1, 2, 3, 4, 5, 6], danh: [13, 14, 15], dau: 16, vo: [17, 18], nhip: 80, buoc: 15,/* đổi khung theo quãng chạy thật: chậm thì bước chậm; 6 khung = 90 px một vòng phi */
    khung: function (e) { if (e._gst !== e.st) { if (e.st === 'wind' && e._gan) e._gk = (e._gk || 0) + 1; e._gst = e.st; } var g = e._gk % 2 ? 7 : 10, u;/* đòn gần: cào rồi nện, thay phiên */
      if (e.stun > 0) return 16; if (e.st === 'wind') return e._gan ? g : 13; if (e.st === 'dash') return 14; if (e.st !== 'thu') return null;
      if (e._gan) { u = 0.55 - e.stT; return u < 0.2 ? g + 1 : g + 2; } return e.stT > 0.3 ? 15 : 12; } };
  S.co = function (t) { return !!D[t]; };
  S.load = function (types, pend) {
    if (S.on) types.forEach(function (t) { var d = D[t]; if (!d || d.img) return; var i = d.img = new Image(); if (pend) pend.add(i);
      i.onload = function () { d.ok = true; if (pend) pend.delete(i); }; i.onerror = function () { d.fail = true; if (pend) pend.delete(i); }; i.src = 'assets_v2/quai/' + d.src + '.webp' + V; });
  };
  function get(t) { var d = S.on && D[t]; if (!d || d.fail) return null; if (!d.img) S.load([t]); return d.ok ? d : null; }
  /* bản đúng cỡ màn hình, nướng sẵn để nét và nhẹ */
  var bk = {}, nb = 0;
  function nuong(d, i, s, w, ta) {
    var k = d.src + i + '|' + s.toFixed(3) + (w ? 'w' : ta === 2 ? 'b' : ta ? 't' : ''), b = bk[k]; if (b) return b;
    var r = d.f[i], g; b = document.createElement('canvas'); b.width = Math.max(1, Math.round(r[2] * s)) + 4; b.height = Math.max(1, Math.round(r[3] * s)) + 4; g = b.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(d.img, r[0], r[1], r[2], r[3], 2, 2, b.width - 4, b.height - 4);
    if (d.toi && !w) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(28,26,34,' + d.toi + ')'; g.fillRect(0, 0, b.width, b.height); g.globalCompositeOperation = 'source-over'; }/* hạ sáng con trắng quá, cả bầy không hút mắt hơn nhân vật */
    if (!w) {/* viền sáng lạnh mảnh để không chìm vào nền đất tối */ var e = document.createElement('canvas'), q, o = s > 1 ? 2 : 1; e.width = b.width; e.height = b.height; q = e.getContext('2d'); q.drawImage(b, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = ta === 2 ? '#ff3312' : ta ? '#ff4a2c' : '#a9c6bd'; q.fillRect(0, 0, e.width, e.height);
      g.globalCompositeOperation = 'destination-over'; g.globalAlpha = ta === 2 ? 0.95 : ta ? 0.5 : 0.2; g.drawImage(e, o, 0); g.drawImage(e, -o, 0); g.drawImage(e, 0, -o); g.drawImage(e, 0, o); }
    if (d.hon) {/* oan hồn: hơi trong suốt, đầu rõ, chân tan dần (chủ game 31/12) */ var h = g.createLinearGradient(0, 0, 0, b.height); h.addColorStop(0, 'rgba(0,0,0,' + d.hon[0] + ')'); h.addColorStop(0.5, 'rgba(0,0,0,' + d.hon[0] + ')'); h.addColorStop(1, 'rgba(0,0,0,' + d.hon[1] + ')'); g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.fillStyle = h; g.fillRect(0, 0, b.width, b.height); }
    if (w) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, b.width, b.height); }
    if (++nb > 90) { bk = {}; nb = 1; } return bk[k] = b;
  }
  function ve(c, d, i, k, w, ta) { var m = c.getTransform(), dev = Math.hypot(m.a, m.b) || 1, r = d.f[i], b = nuong(d, i, k * dev, w, ta); c.drawImage(b, r[4] * k - 2 / dev, r[5] * k - 2 / dev, b.width / dev, b.height / dev); }
  /* viền đỏ = đang lấy đà, sắp đánh. Mọi quái một luật, trừ con đã có vùng đỏ dưới đất thì vẫn thêm viền cho chắc */
  S.bao = function (e) { return !e.boss && (e.st === 'wind' || e.st === 'dash') && !(e.stun > 0); };
  S.top = function (e) { var d = get(e.type); return d ? e.y - d.cao * (e.trSc || 1) : null; };
  /* gọi khi khung vẽ đã dời về chân quái và đã lật theo hướng */
  S.draw = function (c, e, F, G) {
    var d = get(e.type); if (!d) return false;
    var k = d.cao / (d.goc || 108) * (e.trSc || 1), t = (G.t + (e.ph || 0)) * 1000, i, x = e._qx, y = e._qy, sx = 1, sy = 1;
    if (e._qt !== G.t) { if (x != null && G.t - e._qt < 0.2) { var qd = Math.hypot(e.x - x, e.y - y); e._qv = qd / Math.max(1e-3, G.t - e._qt); e._qd = (e._qd || 0) + qd; } e._qx = e.x; e._qy = e.y; e._qt = G.t; }
    if ((e._qv || 0) > 12) e._qm = G.t;
    if (e._qs === 'wind' && e.st !== 'wind') e._qa = G.t; if (e.artImpact != null && e.artImpact !== e._qi) { e._qi = e.artImpact; e._qa = G.t; } e._qs = e.st; var sau = e._qa != null ? G.t - e._qa : 9;/* vừa ra đòn xong: giữ khung nện rồi thu */
    var kr = d.khung ? d.khung(e, G) : null;
    if (kr != null) { i = kr; }
    else if (d.khung) { var di = (e._qv || 0) > 12 && G.t - e._qm < 0.3; i = di ? (d.nang && d.f.length > 16 ? [2, 19, 3, 19] : d.di)[Math.floor(d.buoc ? (e._qd || 0) / d.buoc : t / d.nhip) % (d.nang ? 4 : d.di.length)] : d.dung[Math.floor(t / 520) % 2]; if (d.nang && di && i !== e._qb && i > 1) { G.shake = Math.max(G.shake, 2.2); var gm = G._giot || (G._giot = []); gm.push([e.x + (Math.random() - 0.5) * 60, e.y + 4 + (Math.random() - 0.5) * 16, 24 + Math.random() * 22, G.t, Math.random() < 0.5 ? -1 : 1]); if (gm.length > 40) gm.shift(); } e._qb = i; }
    else if (d.danh.length > 2 && sau >= 0 && sau < 0.42) i = d.danh[sau < 0.2 ? 1 : 2];
    else if (d.danh.length > 2 && (e.st === 'wind' || e.artStart != null)) i = d.danh[0];
    else if (e.demT != null) {/* đang đếm ngược: phồng, rung mạnh dần, sắp nổ thì há miệng */ var g = 1 - Math.max(0, e.demT) / 5; i = e.demT < 1.5 ? d.danh[Math.floor(G.t * 12) % 2] : d.di[Math.floor(t / d.nhip) % d.di.length]; sx = 1 + 0.12 * g + (0.02 + 0.06 * g) * Math.sin(G.t * (14 + 34 * g)); sy = 1 + 0.12 * g - (0.02 + 0.06 * g) * Math.sin(G.t * (14 + 34 * g)); }
    else if (e.st === 'fuse' || e.st === 'wind') { i = d.danh[e.st === 'fuse' && e.stT < 0.18 ? 1 : 0]; sx = 1 + 0.05 * Math.sin(G.t * 46); sy = 2 - sx; }
    else if (e.stun > 0 && !e._bay) i = d.dau;
    else if (e._bay) { var v = Math.min(1, e._bay.t / e._bay.T); i = v < 0.08 ? d.di[0] : v < 0.2 ? d.di[1] : v < 0.8 ? d.di[2] : d.danh[1]; }
    else if (G.t - (e._qm == null ? -9 : e._qm) < 0.5) {/* đang đi (kể cả lúc khựng giữa hai nhịp) */
      var kn = d.nk === undefined ? d.nk = (window.TDST && TDST.nhipCua ? TDST.nhipCua(e.type) : null) : d.nk, n = kn ? KT.nhipDi(kn, G.t, e.ph) : null;
      i = kn === 'nhay' ? d.di[n.u < 0.1 ? 1 : n.u < 0.5 ? 2 : n.u < 0.76 ? 3 : 0] : kn === 'giat' ? d.di[Math.floor(G.t / 0.38 + (e.ph || 0)) % 2 * 2 + (n.u < 0.55 ? 0 : 1)] : d.di[Math.floor(t / d.nhip) % d.di.length]; }
    else i = d.dung[Math.floor(t / 300) % 2];
    if (d.mat) { var mm = d.mat[i], lx = d.lao ? (i === d.danh[1] ? d.lao : i === d.danh[0] ? d.thu || 0 : 0) : 0; e._mt = mm ? [e.x + (e.f < 0 ? -1 : 1) * (mm[0] * k + lx), e.y + mm[1] * k] : null; }
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; if (d.lao) c.translate(i === d.danh[1] ? d.lao : i === d.danh[0] ? d.thu || 0 : 0, 0); else if (!d.khung && e.st === 'wind' || d.danh.length > 2 && !d.khung && sau >= 0 && sau < 0.24) {/* nhịp đánh đọc được: ngả người lấy đà rồi bổ tới trước (chủ game 02/01) */ if (e._qk !== e.st && e.st === 'wind') e._q0 = Math.max(0.01, e.stT); e._qk = e.st;
      var of = e.st === 'wind' ? -8 * Math.sin(Math.PI / 2 * Math.min(1, (1 - e.stT / (e._q0 || 0.6)) * 1.5)) : 20 * Math.sin(Math.PI * Math.min(1, 0.3 + 0.7 * sau / 0.24)), ag = e.aAng || 0; c.translate(of * Math.max(0.4, Math.abs(Math.cos(ag))), of * 0.6 * Math.sin(ag)); } else e._qk = e.st;
    c.scale(sx, sy); ve(c, d, i, k, 0, S.bao(e) ? 2 : e.ta); if (F && d.nang) {/* thân tối: cộng sáng chính hình nó, không phủ trắng */ c.globalCompositeOperation = 'lighter'; c.globalAlpha *= 0.45; ve(c, d, i, k, 0); } else if (F) { c.globalAlpha *= 0.4; ve(c, d, i, k, 1); } c.restore(); return true;
  };
  /* Mắt đỏ Thủ Lĩnh (chủ game 31/12): sáng thường trực, di chuyển kéo vệt đỏ, sắp ra đòn thì lóe. Vẽ sau cả đám quái để không bị che. mat: vị trí mắt từng khung, tìm bằng tim_mat.py */
  function quang(c, x, y, r, a) { c.globalAlpha = a; c.drawImage(S.qd || (S.qd = (function () { var k = document.createElement('canvas'), g, q; k.width = k.height = 64; g = k.getContext('2d'); q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,225,200,1)'); q.addColorStop(0.14, 'rgba(255,70,40,1)'); q.addColorStop(0.42, 'rgba(255,20,12,.42)'); q.addColorStop(1, 'rgba(255,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return k; })()), x - r, y - r, r * 2, r * 2); }
  S.matDo = function (c, G, nhe) {
    for (var n = 0; n < G.enemies.length; n++) {
      var e = G.enemies[n], d = D[e.type], m = d && d.mat && d.ok && !e.dead && e._mt; if (!m) continue;
      var h = e._mv || (e._mv = []), l = h[h.length - 1]; if (l && (G.t < l[2] || G.t - l[2] > 0.3)) h.length = 0;
      if (l && h.length && e.st !== 'lao' && G.t > l[2] && Math.hypot(m[0] - l[0], m[1] - l[1]) / (G.t - l[2]) > 420) h.length = 0;/* đổi tư thế làm mắt nhảy chỗ: không kéo vệt */ while (h.length && Math.hypot(m[0] - h[0][0], m[1] - h[0][1]) > 64) h.shift();/* lao nhanh: vệt không dài như tia laser */
      if (!l || G.t > l[2]) h.push([m[0], m[1], G.t]); while (h.length && G.t - h[0][2] > 0.55) h.shift();
      var lo = e.st === 'wind' ? 1 : 0; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      if (!nhe) for (var i = 1; i < h.length; i++) {/* vệt thuôn: đầu dày sáng, đuôi mảnh mờ */ var a = h[i - 1], b = h[i], k = 1 - (G.t - b[2]) / 0.55; if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 60) continue;
        c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.globalAlpha = 0.34 * k; c.strokeStyle = '#ff1a10'; c.lineWidth = 1 + 8 * k; c.stroke(); c.globalAlpha = 0.8 * k * k; c.strokeStyle = '#ff7a55'; c.lineWidth = 0.6 + 2.2 * k; c.stroke(); }
      quang(c, m[0], m[1], 13 + 1.5 * Math.sin(G.t * 9) + 5 * lo, 0.85); if (lo) quang(c, m[0], m[1], 26, 0.2 + 0.12 * Math.sin(G.t * 40));/* lóe báo đòn, vừa đủ để vẫn thấy mặt */ c.restore();
    }
  };
  /* VFX quái (ChatGPT vẽ, sheet 4x4 quay TRÁI, đóng gói bằng dong_goi_vfx_quai.py). Mỗi loại: hàng, thời gian, neo trong ô 256 (px), bề ngang hình to nhất (px), lớp nền hay lớp trên */
  var VL = { cao: { r: 0, T: 0.24, ax: 133, ay: 134, w: 202 }, vai: { r: 1, T: 0.5, ax: 127, ay: 186, w: 227, nen: 1 }, chuong: { r: 2, T: 0.46, ax: 131, ay: 134, w: 238, nen: 1 }, dam: { r: 3, T: 0.3, ax: 14, ay: 117, w: 232 },
    /* boss (vfx_boss.webp, ô 312, dong_goi_vfx_boss.py) */
    bdap: { b: 1, r: 0, T: 0.7, ax: 156, ay: 178, w: 278, nen: 1 }, bcao: { b: 1, r: 1, T: 0.24, ax: 46, ay: 172, w: 280 }, bphun: { b: 1, r: 2, T: 0.55, ax: 296, ay: 148, w: 281 }, bhuc: { b: 1, r: 2, T: 0.3, ax: 156, ay: 148, w: 281, nen: 1 }, bdam: { b: 1, r: 0, T: 0.6, ax: 156, ay: 178, w: 278 } }, VD = [], MOC = [0.14, 0.5, 0.76];
  /* w: bề ngang muốn vẽ (px thế giới); a: góc xoay (vệt đâm); f: -1 lật ngang */
  function anhBoss() { if (!S.vb) { S.vb = new Image(); S.vb.src = 'assets_v2/quai/vfx_boss.webp' + V; } return S.vb; }
  /* Máu khô thấm đất quanh sào huyệt Huyết Thi Vương (chủ game 31/12): dày ở giữa, thưa dần ra ngoài; boss đi tới đâu nhỏ thêm tới đó rồi khô mờ. Chỉ là hình, không làm chậm; tối và không bóng để khác hẳn vũng máu tươi gây chậm */
  var MK = null, MT = null;
  function mauKho() {
    if (MK || !anhBoss().naturalWidth) return MK; MK = [];
    /* khô: nâu sẫm, xỉn, bong loang lổ, mép đậm hơn giữa; vẽ kiểu nhân màu nên vết nứt và sỏi của đất vẫn lộ qua */
    var h = 4241, R = function () { h = (h * 16807) % 2147483647; return h / 2147483647; };
    [1, 3, 0].forEach(function (n) { var k = document.createElement('canvas'), t = document.createElement('canvas'), g, q, i, x, y, r; k.width = k.height = t.width = t.height = 312;
      q = t.getContext('2d'); q.drawImage(S.vb, n * 312, 936, 312, 312, 0, 0, 312, 312); for (i = 0; i < 3; i++) q.drawImage(t, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = 'rgb(140,48,40)'; q.fillRect(0, 0, 312, 312);
      g = k.getContext('2d'); g.drawImage(t, 0, 0); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 0.5; g.drawImage(t, 11, 7, 290, 298);/* giữa nhạt, mép giữ đậm */ g.globalAlpha = 1;
      for (i = 0; i < 520; i++) {/* bong tróc */ x = R() * 312; y = 80 + R() * 160; r = 0.6 + R() * R() * 5; g.fillStyle = 'rgba(0,0,0,' + (0.25 + R() * 0.6) + ')'; g.beginPath(); g.ellipse(x, y, r * 1.8, r * 0.8, R() * 3, 0, 7); g.fill(); }
      MK.push(k); }); return MK;
  }
  function veMauTham(c, G) {
    var b = window.MAPLON && G.route && G.wave >= 10 && MAPLON.bat[4]; if (!b || !mauKho()) return;
    if (!MT) { MT = []; var h = 9137, R = function () { h = (h * 16807) % 2147483647; return h / 2147483647; };
      for (var i = 0; i < 74; i++) { var a = R() * 6.283, d = Math.pow(R(), 0.8) * 1150, n = R(); MT.push([b[0] + Math.cos(a) * d * 1.25, b[1] - 60 + Math.sin(a) * d * 0.8, i < 7 ? 200 + R() * 130 : n < 0.35 ? 34 + R() * 40 : 70 + R() * 110, n < 0.42 ? 0 : n < 0.72 ? 1 : 2, R() < 0.5 ? -1 : 1, 1 - 0.35 * d / 1150]); } }
    var cx = G.cam.x, cy = G.cam.y; c.save(); c.globalCompositeOperation = 'multiply'; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium';
    var ve1 = function (x, y, r, n, f, al) { if (Math.abs(x - cx) > 900 + r || Math.abs(y - cy) > 560 + r) return; var k = r * 2.2 / 268; c.save(); c.translate(x, y); c.scale(f * k, k); c.globalAlpha = al; c.drawImage(MK[n], -152, -158); c.restore(); };
    for (var j = 0; j < MT.length; j++) ve1.apply(null, MT[j]);
    var v = G._giot; if (v) for (j = v.length - 1; j >= 0; j--) { var u = (G.t - v[j][3]) / 18; if (u >= 1) v.splice(j, 1); else ve1(v[j][0], v[j][1], v[j][2], 2, v[j][4], 0.8 * Math.min(1, (1 - u) * 2.5, u * 40)); }
    c.restore();
  }
  /* vũng máu trên đất: hiện, lặp hai khung sôi, khô dần */
  function veVung(c, G) { var q = G.vung; if (!q || !q.length || !anhBoss().naturalWidth) return; c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; for (var i = 0; i < q.length; i++) { var v = q[i]; if (v.t < 0) continue; var n = v.t < 0.3 ? 0 : v.t > v.T - 0.8 ? 3 : 1 + Math.floor(v.t / 0.45) % 2, k = v.r * 2.2 / 268; c.globalAlpha = 0.9 * Math.min(1, v.t / 0.15, (v.T - v.t) / 0.4); c.drawImage(S.vb, n * 312, 936, 312, 312, v.x - 152 * k, v.y - 158 * k, 312 * k, 312 * k);
      /* bọt độc: vài bọt lục nhỏ nổi lên rồi vỡ, báo vũng này rút máu */
      if (v.t > 0.35 && v.t < v.T - 0.8) for (var j = 0; j < (G.enemies && G.enemies.length > 40 ? 4 : 7); j++) { var ch = 0.9 + (j * 37 % 10) / 14, u = ((v.t + j * 0.61) / ch) % 1, so = Math.floor((v.t + j * 0.61) / ch) * 7 + j * 13, bx = v.x + Math.cos(so * 2.4) * v.r * (0.25 + so % 5 * 0.14), by = v.y + Math.sin(so * 2.4) * v.r * 0.5 * (0.25 + so % 5 * 0.14), r = 1.6 + 3.2 * u;
        c.globalAlpha = 0.85 * Math.min(1, u * 5, (1 - u) * 6); c.fillStyle = '#5f8f2e'; c.beginPath(); c.arc(bx, by - u * 11, r, 0, 7); c.fill(); c.fillStyle = '#d3f59a'; c.beginPath(); c.arc(bx - r * 0.3, by - u * 11 - r * 0.35, r * 0.34, 0, 7); c.fill(); } } c.restore(); }
  S.vfx = function (loai, x, y, w, t, o) { if (VL[loai].b) anhBoss(); if (!S.vq) { S.vq = new Image(); S.vq.src = 'assets_v2/quai/vfx_quai.webp?v=3112u'; } o = o || {}; if (VD.length > 23) VD.shift(); VD.push({ l: VL[loai], x: x, y: y, w: w, t: t, a: o.a || 0, f: o.f || 1, h: o.h || 1, al: o.al || 1, T: o.T || VL[loai].T, e: o.e }); };
  S.veVfx = function (c, G, nen) {
    if (nen) { veMauTham(c, G); veVung(c, G); }
    for (var i = VD.length - 1; i >= 0; i--) {
      var v = VD[i], l = v.l, u = (G.t - v.t) / v.T; if (u >= 1 || u < 0) { VD.splice(i, 1); continue; } if (!!l.nen !== !!nen || !(l.b ? S.vb : S.vq).naturalWidth) continue; var O = l.b ? 312 : 256;
      var n = u < MOC[0] ? 0 : u < MOC[1] ? 1 : u < MOC[2] ? 2 : 3, k = v.w / l.w; c.save(); c.translate(v.x + (v.e ? v.e.x : 0), v.y + (v.e ? v.e.y : 0)); c.rotate(v.a); c.scale(v.f * k, k * v.h); c.globalAlpha *= v.al * Math.min(1, (1 - u) / 0.15);
      c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; c.drawImage(l.b ? S.vb : S.vq, n * O, l.r * O, O, O, -l.ax, -l.ay, O, O); c.restore();
    }
  };
  /* vết cào boss: phủ tới mép vùng trúng (quạt 235 px), ngang thân người chơi, lệch lên xuống theo hướng cào; bám theo người khi nó còn trượt tới */
  S.vuot = function (e, t) { var f = e.f < 0 ? -1 : 1; S.vfx('bcao', f * 232, -78 + Math.sin(e.aAng || 0) * 80, 205, t, { f: -f, e: e, T: 0.3 }); };
  /* cú húc: luồng máu quấn quanh người, loe ở phía tay húc, đuôi kéo ra sau; mỗi bước chân giẫm nứt đất một phát */
  S.huc = function (e, t, buoc) { var a = e.aAng; /* mũi gió ép: chờ sheet VFX húc riêng (PROMPT_VFX_BOSS.md), chủ game không ưng luồng máu mượn tạm */if (buoc) S.vfx('bdap', e.x - Math.cos(a) * 20, e.y - Math.sin(a) * 14, 150, t, { al: 0.6, T: 0.5 }); };
  S.dam = function (e, a, len, big, t) { e._qa = t; var L = len - 20; S.vfx('dam', e.x + Math.cos(a) * len, e.y - 62 + Math.sin(a) * len, L, t, { a: a + Math.PI, h: Math.min(1, 200 / L), T: big ? 0.4 : 0.3 }); };
  S.corpse = function (c, q) {
    var d = get(q.type); if (!d) return false; var u = q.t, i = u < (d.xac || (d.bung ? 0.2 : 0.26)) ? d.vo[0] : d.vo[1], k = d.cao / (d.goc || 108) * (q.sc || 1);
    c.save(); c.translate(q.x, q.y); c.scale(q.f < 0 ? -1 : 1, 1); if (d.bung && i === d.vo[0]) { var z = 0.9 + 0.35 * Math.min(1, u / 0.2); c.scale(z, z); } if (d.xac) c.globalAlpha *= Math.min(1, Math.max(0, (7 - u) / 1.2)); else if (u > 1.1) c.globalAlpha *= Math.max(0, (1.8 - u) / 0.7);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; ve(c, d, i, k); c.restore(); return true;
  };
})();
