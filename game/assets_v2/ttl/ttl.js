/* 11/12 TRẤN TÀ LỆNH V2 + AVATAR HUD V4 (bản chính thức, nạp luôn).
 * Gói nguồn: KTDM_TranTaLenh_Final_Production_Pack_V2 (nguon/master_amgioi/tran_ta_lenh_v2/).
 * - Nghi thức lĩnh lệnh: Hắc Ngọc Giản tách 2 trục + mở thân bằng clip-path (không scaleY kim loại), Cổ Ấn Vuông đóng xuống.
 * - Thu giản liên tục: cả cuộn thu nhỏ ĐỀU (scale một hệ số) + bay cong về thanh Cáo Thị dưới Avatar; 2 trục khép lại;
 *   Bát Quái là phần tử riêng, luôn 1:1, đáp vào ô huy hiệu trái thanh tiêu đề; xong mới mở danh sách nhiệm vụ.
 * - Dữ liệu thưởng: game cộng ngay trong completeQuest (đồng bộ, một lần). File này CHỈ vẽ (EXP bay khi nhiệm vụ thật có exp>0).
 * - Hiệu năng: mọi khung chỉ đổi transform/opacity/clip-path; tọa độ đích đo MỘT lần lúc bắt đầu thu (và khi đổi cỡ màn);
 *   vòng rAF chỉ chạy khi có hiệu ứng; pool 24 sprite + 6 nhãn dựng sẵn một lần.
 * Quyết định gameplay CHƯA DUYỆT (mặc định DEV, đổi trong CFG): khi nào hiện, giữ trận khi đọc, quái sinh sau khi lĩnh lệnh, xem lại. */
(function () {
  'use strict';
  var Q = location.search;
  var V = '?v=0101kl', BASE = 'assets_v2/ttl/';
  var CFG = {
    on: true,
    when: 'run',            /* 'run' = ải đầu mỗi lượt Lịch Luyện (DEV) */
    hold: true,             /* giữ mô phỏng trận khi đang đọc lệnh (DEV) */
    reopen: /[?&]ttlre=1/.test(Q), /* chạm huy hiệu Bát Quái để xem lại (DEV, mặc định tắt) */
    /* Chỉ map có Cổ Họa ĐÃ DUYỆT. Nội Vi chỉ có tranh placeholder nên KHÔNG hiện nghi thức. */
    maps: {
      amdia: 'hoangthon_ngoai',
      ht_a1: 'hoangthon_ngoai',
      ht_mod1: 'hoangthon_ngoai'
    },
    text: {
      hoangthon_ngoai: {
        loc: 'HOANG THÔN — NGOẠI VI',
        illus: '03_tranh_map01_hoang_thon_ngoai_vi',
        lore: 'Một trận sạt lở làm lộ cổ mộ bị phong ấn nhiều năm. Thi khí tràn xuống thôn làng khiến người chết sống lại.',
        decree: 'Pháp lệnh: Tiến vào Hoang Thôn, trừ yêu diệt tà, tra rõ nguồn gốc thi biến.'
      }
    }
  };
  var AV4 = (function () { var m = /[?&]av4=([1-6])/.exec(Q); if (m) return +m[1]; try { var o = JSON.parse(localStorage.getItem(window.__KT_SAVE_KEY || 'ktdm2') || localStorage.getItem('tdst') || 'null'), av = o && o.prof && +o.prof.avatar; if (av > 0) return ((av - 1) % 6) + 1; } catch (e) {} return 1; })();/* mặc định: theo avatar trong hồ sơ (1..6, avatar >6 quay vòng); ?av4=N chỉ để thử */
  var AV4_FILES = ['av01_dao_si_tru_ta', 'av02_bach_phat_cam_dao', 'av03_vo_muc_kiem_khach', 'av04_huyen_thiet_vo_gia', 'av05_dao_y_duoc_su', 'av06_truc_lap_hiep_khach'];

  /* ---------- tiện ích ---------- */
  var clamp01 = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var eOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  var eIn = function (t) { return t * t; };
  var eMorph = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var $ = function (s) { return document.querySelector(s); };
  function G_() { try { return window.TDST && TDST.G ? TDST.G : (typeof G !== 'undefined' ? G : null); } catch (e) { return null; } }

  var hiDpr = (window.devicePixelRatio || 1);
  function src(name, w2) { /* chỉ một mật độ: 2x khi ảnh hiển thị lớn hơn 1x thật */
    return BASE + (w2 ? '2x/' : '1x/') + name + '.webp' + V;
  }

  /* ---------- CSS (chỉ chèn khi bật) ---------- */
  function css() {
    if ($('#ttlCss')) return;
    var s = document.createElement('style'); s.id = 'ttlCss';
    s.textContent = [
      '#ttlL{position:fixed;left:0;top:0;width:100%;height:100%;z-index:58;pointer-events:none;display:none;contain:layout paint;overflow:hidden}',
      '#ttlL.on{display:block}#ttlL.blk{pointer-events:auto}',
      '#ttlBd{position:absolute;inset:0;background:rgba(8,10,13,.5);opacity:0;will-change:opacity}',
      '#ttlA{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform,opacity}',
      '#ttlA img,#ttlBg{position:absolute;left:0;top:0;display:block;user-select:none;-webkit-user-drag:none;pointer-events:none}',
      '#ttlBody{position:absolute;background-size:100% 100%;background-repeat:no-repeat;will-change:clip-path}',
      '#ttlC{position:absolute;left:0;top:0;width:100%;height:100%;will-change:opacity,transform;transform-origin:50% 45%}',
      '#ttlC .loc{position:absolute;left:0;right:0;text-align:center;font-weight:700;color:#d08c7a;letter-spacing:.06em;white-space:nowrap;font-family:"Noto Serif","Be Vietnam Pro",serif}',
      '#ttlC .txt{position:absolute;text-align:left;font-family:"Be Vietnam Pro","Noto Serif",sans-serif}',
      '#ttlC .lore{color:#c8c2b6;line-height:1.36;margin:0 0 .3em}',
      '#ttlC .dec{color:#e4cfa6;font-weight:700;line-height:1.35;margin:0}',
      '#ttlC .cta{position:absolute;left:0;right:0;text-align:center;color:#d8b568;font-weight:700;white-space:nowrap;font-family:"Noto Serif","Be Vietnam Pro",serif;will-change:opacity}',
      '#ttlSeal{will-change:transform,opacity}',
      '#ttlBg{will-change:transform;z-index:3}',
      /* ô huy hiệu Bát Quái trên thanh tiêu đề Cáo Thị (đè đúng vị trí ngọc xanh của khung V3, giữ 1:1) */
      'html body #hud #quests .ttlSeal{position:absolute!important;display:block!important;width:18px!important;height:18px!important;left:-16px!important;top:-27.75px!important;z-index:6;pointer-events:none}',
      'html body #hud #quests.min .ttlSeal{left:-31px!important;top:8px!important}',
      'html body #hud #quests .ttlSeal.re{pointer-events:auto;cursor:pointer}',
      '#ttlFx{position:fixed;left:0;top:0;width:100%;height:100%;z-index:57;pointer-events:none;contain:layout paint;display:none}',
      '#ttlFx img,#ttlFx b{position:absolute;left:0;top:0;display:none;will-change:transform,opacity;pointer-events:none}',
      '#ttlFx b{font:800 11px/1 "Noto Serif",serif;color:#9ff0cf;text-shadow:0 1px 2px #000;white-space:nowrap}',
      /* Avatar HUD V4 (DEV): ảnh V4 đã có khung tròn + huy hiệu lục giác; ẩn khung V5 và canvas chân dung */
      'html body #hud #ava.av4 #avaC,html body #hud #ava.av4 #avaBtn .af5{visibility:hidden!important}',
      'html body #hud #ava.av4 #avaBtn{overflow:visible!important;aspect-ratio:1/1!important;flex-shrink:0!important}',
      'html body #hud #ava.av4 .av4i{position:absolute;left:50%;top:50%;width:160%;height:160%;object-fit:contain;transform:translate(-50%,-53.5%);z-index:5;pointer-events:none}',
      /* 12/12 cấp độ: CHỈ số (không chữ "Cấp", không chồng huy hiệu ah_04 vì ảnh composite V4 đã có ổ lục giác in sẵn); tâm = 50% / 88,5% của ảnh (ảnh = 160% khung, dời -53,5%) */
      'html body #hud #ava.av4 .av4lv{position:absolute;left:50%;top:50%;width:auto;transform:translate(-50%,calc(-50% + var(--av4bb,0px)));z-index:7!important;display:block;margin:0;padding:0;font:800 max(7px,calc(var(--av4s,50px)*.115))/1 "Noto Serif",serif;color:#e8c983;text-shadow:0 1px 1px #000,0 0 2px #000;font-variant-numeric:tabular-nums;pointer-events:none;white-space:nowrap;overflow:visible;text-align:center}',
      'html body #hud #ava.av4 .av4lv.d3{font-size:max(4.8px,calc(var(--av4s,50px)*.083));letter-spacing:-.075em}',
      'html body #hud #ava.av4 .av4bd{display:none!important}',
      /* ảnh V4: giữ tóc/mũ/phụ kiện trên vai (vùng trên y<160/256) và huy hiệu in sẵn; phần thân dưới vai chỉ hiện trong vòng ngoài (tâm 128,141.4; r 93/256) */
      'html body #hud #ava.av4 #avaBtn{box-shadow:none!important;background:none!important}',
      /* 01/01 khung đồng mới: chân dung cắt tròn theo lòng vòng, vòng ka_vong nằm trên. Đơn vị --u = 1px của ảnh khung gốc */
      'html body #hud #ava.av4 .av4i{-webkit-mask:radial-gradient(circle calc(var(--u)*152) at 50% 55.27%,#000 98%,transparent 100%);mask:radial-gradient(circle calc(var(--u)*152) at 50% 55.27%,#000 98%,transparent 100%)}',
      'html body #hud #ava.av4{margin-left:calc(var(--u,0px)*34)!important;left:max(12px,calc(env(safe-area-inset-left,0px)*.45))!important}',
      '@media (min-height:301px){html body #hud.av4h #quests{left:max(16px,calc(env(safe-area-inset-left,0px)*.45 + 4px))!important}}',
      'html body #hud #ava.av4 .av4v{position:absolute;left:calc(50% - var(--u)*242);top:calc(50% + var(--u)*-222.5 + var(--vy,0px));width:calc(var(--u)*484);height:calc(var(--u)*436);z-index:6;pointer-events:none;background:url('+BASE+'khung/ka_vong.webp'+V+') 0 0/100% 100% no-repeat}',
      /* Khung bảng tên + EXP Huyền Thiết (gói avatar_hud, thay khung tên/EXP cũ): toạ độ theo % ảnh 520x162 */
      'html body #hud #ava.av4 .avn{position:absolute!important;left:var(--plx,60px)!important;top:var(--ply,0px)!important;width:var(--plw,150px)!important;height:var(--plh,48px)!important;margin:0!important;padding:0!important;display:block!important;gap:0!important;z-index:4;pointer-events:none;border:0!important;box-shadow:none!important;filter:none!important;background:url('+BASE+'khung/ka_dau.webp'+V+') 100% 0/var(--pdw,45px) var(--plh,48px) no-repeat,linear-gradient(#000,#000) 0 0/0 0 no-repeat!important}',
      'html body #hud #ava.av4 .avn::before{content:""!important;display:block!important;position:absolute;left:0;top:0;height:100%;width:calc(100% - var(--pdw,45px) + .5px);background:url('+BASE+'khung/ka_giua.webp'+V+') 100% 0/calc(var(--pdw,45px)*2.4242) var(--plh,48px) repeat-x;z-index:0}',
      'html body #hud #ava.av4 .avn #avaName{position:absolute!important;left:var(--pnl,15%)!important;width:var(--pnw,65%)!important;top:calc(var(--u)*41)!important;height:calc(var(--u)*102)!important;display:block!important;margin:0!important;padding:0!important;font:700 var(--plf,12px)/calc(var(--u)*100) "Noto Serif",serif!important;color:#f3e3bf!important;text-shadow:0 1px 2px #000!important;text-align:center!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:2}',
      'html body #hud #ava.av4 .avn .axp{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;display:block!important;margin:0!important;padding:0!important;gap:0!important}',
      'html body #hud #ava.av4 .avn #lvlv{display:none!important}',
      'html body #hud #ava.av4 .avn .axp .axb{position:absolute!important;left:var(--pxl,10%)!important;top:calc(var(--u)*156)!important;width:var(--axw,70px)!important;height:calc(var(--u)*42)!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:none!important;overflow:hidden!important;z-index:1}',
      'html body #hud #ava.av4 .avn .axp .axb #xpfill{left:0!important;top:0!important;bottom:0!important;height:100%!important;max-width:none!important;background:linear-gradient(rgba(0,0,0,.45),transparent 22%,transparent 82%,rgba(0,0,0,.35)),url('+BASE+'khung/ka_exp.webp'+V+') 0 0/var(--axw,70px) 100% no-repeat!important}',
      'html body #hud #ava.av4 .avn .axp #xptxt{position:absolute!important;left:var(--pnl,15%)!important;width:var(--pnw,65%)!important;top:calc(var(--u)*154)!important;height:calc(var(--u)*46)!important;margin:0!important;display:flex!important;align-items:center;justify-content:center;font:800 max(8px,calc(var(--u)*42))/1 "Noto Serif",serif!important;color:#f3e3bf!important;text-shadow:0 1px 1px #000,0 0 2px #000!important;white-space:nowrap;z-index:3}',
      /* ô buff vuông đồng cổ / debuff tròn chu sa */
      'html body #hud.av4h #stBar .sti{width:var(--sts,22px)!important;height:var(--sts,22px)!important}html body #hud.av4h #stBar .sti b{font-size:calc(var(--sts,22px)*.58)!important}',
      'html body #hud.av4h #stBar .sti{border:0!important;border-radius:0!important;box-shadow:none!important;background:-webkit-image-set(url('+BASE+'1x/ah_05.webp'+V+') 1x,url('+BASE+'2x/ah_05.webp'+V+') 2x) center/100% 100% no-repeat!important}',
      'html body #hud.av4h #stBar .sti.db,html body #hud.av4h #stBar .sti.cc{border-radius:50%!important;background-image:-webkit-image-set(url('+BASE+'1x/ah_06.webp'+V+') 1x,url('+BASE+'2x/ah_06.webp'+V+') 2x)!important}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ---------- trạng thái ---------- */
  var S = {
    phase: 'IDLE', sid: 0, raf: 0, t0: 0, key: null, built: false, w2: false,
    g: null,           /* hình học cuộn lớn hiện tại {x,y,w,h,k} */
    tgt: null,         /* đích đã đo {hx,hy,hw,hh,bx,by,bd,qh,hdrH} */
    held: false, shown: 0, lastRect: null
  };
  var el = {};

  function build() {
    if (S.built) return; css();
    var L = document.createElement('div'); L.id = 'ttlL'; L.setAttribute('aria-hidden', 'true');
    L.innerHTML = '<div id="ttlBd"></div><div id="ttlA"><div id="ttlBody"></div><div id="ttlC">' +
      '<img id="ttlCal" alt=""><div class="loc" id="ttlLoc"></div><img id="ttlIl" alt="">' +
      '<div class="txt" id="ttlTx"><p class="lore" id="ttlLore"></p><p class="dec" id="ttlDec"></p></div>' +
      '<img id="ttlSeal" alt=""><div class="cta" id="ttlCta">« Chạm để lĩnh lệnh »</div></div>' +
      '<img id="ttlTop" alt=""><img id="ttlBot" alt=""></div><img id="ttlBg" alt="">';
    document.body.appendChild(L);
    ['ttlL', 'ttlBd', 'ttlA', 'ttlBody', 'ttlC', 'ttlCal', 'ttlLoc', 'ttlIl', 'ttlTx', 'ttlLore', 'ttlDec', 'ttlSeal', 'ttlCta', 'ttlTop', 'ttlBot', 'ttlBg'].forEach(function (id) { el[id] = document.getElementById(id); });
    L.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); if (S.phase === 'READING') close(); }, { passive: false });
    S.built = true;
  }

  /* Hình học cuộn lớn: giữ tỉ lệ 920:680, ưu tiên đọc được ở màn thấp (550×278) */
  function geom() {
    var W = innerWidth, H = innerHeight;
    var w = Math.min(W * 0.74, H * 0.92 * 920 / 680, 700);
    w = Math.max(240, w);
    var h = w * 680 / 920, k = w / 920;
    return { x: (W - w) / 2, y: (H - h) / 2, w: w, h: h, k: k };
  }

  function setImgs() {
    var g = S.g, w2 = hiDpr * g.w > 460 * 1.1;
    if (S.w2 === w2 && el.ttlTop.src) return; S.w2 = w2;
    el.ttlTop.src = src('01a_thanh_truc_tren', w2); el.ttlBot.src = src('01b_thanh_truc_duoi', w2);
    el.ttlBody.style.backgroundImage = 'url(' + src('01c_than_hac_ngoc_gian', w2) + ')';
    el.ttlCal.src = src('02_tieu_de_thu_phap_tran_ta_lenh', w2); el.ttlSeal.src = src('04_co_an_vuong_ban_phap_lenh', w2);
    el.ttlBg.src = src('05_huy_hieu_bat_quai_tron', w2);
    var t = CFG.text[S.key]; if (t) el.ttlIl.src = src(t.illus, w2);
  }

  /* Bố cục tĩnh (chỉ khi mở hoặc đổi cỡ màn): mọi số theo tọa độ 2x của gói, nhân k */
  function layout() {
    var g = S.g = geom(), k = g.k, A = el.ttlA;
    A.style.width = g.w + 'px'; A.style.height = g.h + 'px';
    function box(e, x, y, w, h) { e.style.left = x * k + 'px'; e.style.top = y * k + 'px'; e.style.width = w * k + 'px'; e.style.height = h * k + 'px'; }
    box(el.ttlTop, 0, 0, 920, 84); box(el.ttlBot, 0, 0, 920, 48); box(el.ttlBody, 26, 62, 868, 590);
    box(el.ttlCal, 460 - 210, 134 - 42, 420, 84);
    el.ttlLoc.style.top = (194 - 11) * k + 'px'; el.ttlLoc.style.fontSize = Math.max(8, 21 * k) + 'px';
    box(el.ttlIl, 52, 170, 816, 260);
    box(el.ttlSeal, 684, 418, 152, 152);
    var tx = el.ttlTx; tx.style.left = 100 * k + 'px'; tx.style.top = 442 * k + 'px'; tx.style.width = 561 * k + 'px';
    var fz = Math.max(8.5, 17 * k);
    tx.style.fontSize = fz + 'px';
    /* màn thấp: chữ không được nhỏ hơn 8.5px, nên lời dẫn có thể không đủ chỗ: chỉ giữ Pháp lệnh */
    el.ttlLore.style.display = (g.h < 300) ? 'none' : '';
    el.ttlCta.style.top = (596 - 12) * k + 'px'; el.ttlCta.style.fontSize = Math.max(9, 19 * k) + 'px';
    var bd = 86 * k; el.ttlBg.style.width = el.ttlBg.style.height = bd + 'px';
    setImgs();
  }

  /* Đặt 4 bộ phận cấu trúc: openR 0..1 (0 = 2 trục khép, 1 = mở hết). Tọa độ trong hệ 2x của cuộn. */
  var TOPC = 284, BOTC = 348;   /* khép: hai trục chồng 20px quanh tâm 340 */
  var TOPO = 6, BOTO = 628;     /* mở: đúng structural_parts_2x */
  function parts(openR) {
    var k = S.g.k, ty = lerp(TOPC, TOPO, openR), by = lerp(BOTC, BOTO, openR);
    el.ttlTop.style.transform = 'translate3d(0,' + (ty * k).toFixed(2) + 'px,0)';
    el.ttlBot.style.transform = 'translate3d(0,' + (by * k).toFixed(2) + 'px,0)';
    var ct = Math.max(0, ty + 84 * 0.55 - 62), cb = Math.max(0, 652 - (by + 48 * 0.45));
    el.ttlBody.style.clipPath = 'inset(' + (ct * k).toFixed(1) + 'px 0px ' + (cb * k).toFixed(1) + 'px 0px)';
    return ty;
  }
  /* Bát Quái: tâm (cx,cy) theo px màn, đường kính d; luôn scale đều (1:1) */
  function bagua(cx, cy, d) {
    var d0 = 86 * S.g.k, sc = d / d0;
    el.ttlBg.style.transform = 'translate3d(' + (cx - d0 / 2).toFixed(2) + 'px,' + (cy - d0 / 2).toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')';
    el.ttlBg.style.transformOrigin = '50% 50%';
  }
  function actor(x, y, sc) { el.ttlA.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')'; }

  function stopRaf() { if (S.raf) { cancelAnimationFrame(S.raf); S.raf = 0; } }
  function hold(on) { var g = G_(); if (!g) return; if (on && CFG.hold) { g.ttlHold = true; S.held = true; } else if (!on && S.held) { g.ttlHold = false; S.held = false; } }

  /* ---------- KHAI GIẢN (980ms) ---------- */
  function open(key) {
    if (S.phase === 'OPENING' || S.phase === 'MORPHING' || S.phase === 'READING') return false;
    var t = CFG.text[key]; if (!t) return false;
    build(); stopRaf(); S.key = key; S.sid++;
    el.ttlLoc.textContent = t.loc; el.ttlLore.textContent = t.lore; el.ttlDec.textContent = t.decree;
    S.g = null; layout();
    var q = $('#quests'); if (q) { q.style.opacity = '0'; q.style.pointerEvents = 'none'; }
    el.ttlL.className = 'on blk'; el.ttlA.style.opacity = '1'; el.ttlBg.style.opacity = '1';
    el.ttlC.style.opacity = '0'; el.ttlSeal.style.opacity = '0'; el.ttlCta.style.opacity = '0';
    hold(true); S.phase = 'OPENING'; S.shown++;
    var sid = S.sid; S.t0 = performance.now();
    function step(now) {
      if (sid !== S.sid) return;
      var e = now - S.t0, g = S.g, k = g.k;
      actor(g.x, g.y, 1);
      el.ttlBd.style.opacity = (0.95 * clamp01(e / 260)).toFixed(3);
      var ty = parts(eOut(clamp01(e / 340)));
      bagua(g.x + 460 * k, g.y + (ty + 39) * k, 86 * k);
      var pc = eOut(clamp01((e - 260) / 280));
      el.ttlC.style.opacity = pc.toFixed(3); el.ttlC.style.transform = 'scale(' + lerp(0.97, 1, pc).toFixed(3) + ')';
      var ps = eOut(clamp01((e - 560) / 220));
      el.ttlSeal.style.opacity = ps.toFixed(3); el.ttlSeal.style.transform = 'scale(' + lerp(1.65, 1, ps).toFixed(3) + ')';
      el.ttlCta.style.opacity = eOut(clamp01((e - 800) / 180)).toFixed(3);
      if (e < 980) { S.raf = requestAnimationFrame(step); return; }
      S.raf = 0; S.phase = 'READING';
    }
    S.raf = requestAnimationFrame(step);
    return true;
  }

  /* Đo đích MỘT lần: thanh tiêu đề Cáo Thị + ô huy hiệu (đã có khung V3, có thể bị scale bằng transform) */
  function measure() {
    var q = $('#quests'), sl = q && q.querySelector('.ttlSeal');
    if (!q || !sl) return null;
    var qr = q.getBoundingClientRect(), sr = sl.getBoundingClientRect();
    var sc = q.offsetWidth > 0 ? qr.width / q.offsetWidth : 1;
    var hdrH = 36 * sc; /* khung V3: tiêu đề cao 36px (chưa scale) */
    return { hx: qr.left, hy: qr.top, hw: qr.width, hh: hdrH, bx: sr.left + sr.width / 2, by: sr.top + sr.height / 2, bd: Math.min(sr.width, sr.height), lh: q.offsetHeight, sc: sc };
  }

  /* ---------- THU GIẢN LIÊN TỤC (800ms) ---------- */
  function close() {
    if (S.phase !== 'READING') return;
    stopRaf(); S.phase = 'MORPHING';
    var q = $('#quests');
    if (q) { q.classList.remove('min'); q.hidden = false; }
    sealInHeader();
    var T = S.tgt = measure();
    if (!T || !q) { snapDocked(); return; }
    var sid = ++S.sid, g0 = S.g, k0 = g0.k;
    /* cuộn khép: khung 2x từ TOPC đến BOTC+48, tâm ở 340 → căn tâm thanh tiêu đề */
    var sc1 = T.hw / g0.w;
    var startC = { x: g0.x + g0.w / 2, y: g0.y + g0.h / 2 };
    var endC = { x: T.hx + T.hw / 2, y: T.hy + T.hh / 2 };
    var ctrl = { x: (startC.x + endC.x) / 2 - 18, y: Math.min(startC.y, endC.y) - 24 };
    var lh = T.lh, hdrLocal = 36;
    q.style.clipPath = 'inset(0 0 ' + Math.max(0, lh - hdrLocal) + 'px 0)';
    el.ttlL.className = 'on blk';
    S.t0 = performance.now(); var handed = false;
    function step(now) {
      if (sid !== S.sid) return;
      var e = now - S.t0;
      if (e < 600) {
        var pc = clamp01(e / 120);
        el.ttlC.style.opacity = (1 - eIn(pc)).toFixed(3); el.ttlC.style.transform = 'scale(' + lerp(1, 0.96, pc).toFixed(3) + ')';
        el.ttlBd.style.opacity = (0.95 * (1 - clamp01((e - 60) / 360))).toFixed(3);
        var pf = eMorph(clamp01((e - 80) / 480)), u = 1 - pf;
        var cx = u * u * startC.x + 2 * u * pf * ctrl.x + pf * pf * endC.x;
        var cy = u * u * startC.y + 2 * u * pf * ctrl.y + pf * pf * endC.y;
        var sc = lerp(1, sc1, pf);
        var ty = parts(clamp01(1 - eOut(clamp01((e - 80) / 420))));
        /* tâm cuộn (2x: 460,340) đặt tại (cx,cy) với hệ số sc đều */
        var ax = cx - 460 * k0 * sc, ay = cy - 340 * k0 * sc;
        actor(ax, ay, sc);
        el.ttlA.style.opacity = (1 - clamp01((e - 520) / 80)).toFixed(3);
        /* Bát Quái gắn trên trục trên suốt chặng bay, rồi trượt về ô huy hiệu bên trái thanh (380→560ms) */
        var rx = ax + 460 * k0 * sc, ry = ay + (ty + 39) * k0 * sc, rd = 86 * k0 * sc;
        var pb = eOut(clamp01((e - 380) / 180));
        bagua(lerp(rx, T.bx, pb), lerp(ry, T.by, pb), lerp(rd, T.bd, pb));
        q.style.opacity = eOut(clamp01((e - 460) / 140)).toFixed(3);
      } else {
        if (!handed) { handed = true; el.ttlA.style.opacity = '0'; el.ttlBg.style.opacity = '0'; el.ttlBd.style.opacity = '0'; q.style.opacity = '1'; el.ttlL.className = 'on'; }
        var pu = eOut(clamp01((e - 600) / 200));
        q.style.clipPath = 'inset(0 0 ' + (Math.max(0, lh - hdrLocal) * (1 - pu)).toFixed(1) + 'px 0)';
      }
      if (e < 800) { S.raf = requestAnimationFrame(step); return; }
      S.raf = 0; finishDock();
    }
    S.raf = requestAnimationFrame(step);
  }

  function finishDock() {
    var q = $('#quests');
    if (q) { q.style.opacity = ''; q.style.pointerEvents = ''; q.style.clipPath = ''; }
    if (S.built) { el.ttlL.className = ''; }
    S.phase = 'DOCKED'; hold(false);
    try { localStorage.setItem('tdst_qmin', '0'); } catch (e) {}
    try { if (window.__questVfx) __questVfx.wake(); } catch (e) {}
  }
  function snapDocked() { stopRaf(); S.sid++; var q = $('#quests'); if (q) q.classList.remove('min'); sealInHeader(); finishDock(); }

  /* Huy hiệu Bát Quái thật trên thanh tiêu đề Cáo Thị (một phần tử, giữ suốt trận) */
  function sealInHeader() {
    var q = $('#quests'); if (!q) return null;
    var s = q.querySelector('.ttlSeal');
    if (!s) {
      css(); s = document.createElement('img'); s.className = 'ttlSeal'; s.alt = '';
      s.src = src('05_huy_hieu_bat_quai_tron', hiDpr * 18 > 128);
      if (CFG.reopen) { s.classList.add('re'); s.addEventListener('pointerdown', function (e) { e.stopPropagation(); e.preventDefault(); if (S.phase === 'DOCKED' && S.key) open(S.key); }); }
      q.appendChild(s);
    }
    return s;
  }

  /* ---------- vòng đời ---------- */
  function reset() {
    stopRaf(); S.sid++;
    if (S.phase !== 'IDLE' && S.phase !== 'DOCKED') finishDock(); else hold(false);
    if (S.built) { el.ttlL.className = ''; }
    S.phase = 'IDLE'; fxClear();
  }
  function onResize() {
    if (S.phase === 'OPENING' || S.phase === 'READING') { layout(); if (S.phase === 'READING') { var g = S.g; actor(g.x, g.y, 1); var ty = parts(1); bagua(g.x + 460 * g.k, g.y + (ty + 39) * g.k, 86 * g.k); } }
    else if (S.phase === 'MORPHING') snapDocked();
    fxTargets = null;
    if (AV4) av4Fit();
  }
  addEventListener('resize', onResize);
  if (window.visualViewport) visualViewport.addEventListener('resize', onResize);

  /* Gọi từ startWave của game */
  function onWave(sw) {
    if (!CFG.on) return;
    var g = G_(); if (!g) return;
    sealInHeader();
    if (!g.route || g.training || g.am) return;
    if (CFG.when === 'run' && sw !== 1) return;
    var map = (g.cfg && g.cfg.map) || g.rmap;
    var key = CFG.maps[map];
    if (!key) return;               /* map chưa có Cổ Họa duyệt: không hiện (không dùng placeholder) */
    /* Màn chờ tải (#ldg, z 500) có thể còn phủ lúc ải bắt đầu: giữ trận ngay, chờ tải xong mới khai giản */
    hold(true); var sid = ++S.sid, tries = 0;
    (function wait() {
      if (sid !== S.sid) return;
      var l = document.getElementById('ldg'), busy = window.__LOADING || (l && !l.hidden && !l.classList.contains('out'));
      if (busy && tries++ < 600) { setTimeout(wait, 100); return; }
      var g2 = G_(); if (!g2 || g2.state !== 'play') { hold(false); return; }
      open(key);
    })();
  }

  /* ---------- EXP bay về thanh EXP (pool 24 + 6 nhãn) — chỉ khi nhiệm vụ có exp>0 ---------- */
  var FX = null, act = [], fxRaf = 0, fxTargets = null;
  function fxBuild() {
    if (FX) return; css();
    FX = { L: document.createElement('div'), s: [], f: [] }; FX.L.id = 'ttlFx';
    for (var i = 0; i < 24; i++) { var im = document.createElement('img'); im.alt = ''; FX.L.appendChild(im); FX.s.push({ e: im, u: 0 }); }
    for (var j = 0; j < 6; j++) { var b = document.createElement('b'); FX.L.appendChild(b); FX.f.push({ e: b, u: 0 }); }
    document.body.appendChild(FX.L);
  }
  function fxClear() { if (fxRaf) { cancelAnimationFrame(fxRaf); fxRaf = 0; } act.length = 0; if (FX) { FX.s.forEach(function (s) { s.u = 0; s.e.style.display = 'none'; }); FX.f.forEach(function (s) { s.u = 0; s.e.style.display = 'none'; }); FX.L.style.display = 'none'; } }
  function expTarget() {
    if (fxTargets) return fxTargets;
    var f = $('#xpfill'), b = $('#ava .axb'), r = (f && f.getBoundingClientRect()), rb = b && b.getBoundingClientRect();
    if (!rb) return null;
    var x = r && r.width > 0 ? r.right : rb.left + 4;
    return (fxTargets = { x: x, y: rb.top + rb.height / 2 });
  }
  function flyExp(fromEl, amount) {
    if (!(amount > 0) || !fromEl) return;
    fxBuild(); var T = expTarget(); if (!T) return;
    var r = fromEl.getBoundingClientRect(), x0 = r.left + r.width * 0.7, y0 = r.top + r.height / 2;
    var low = (typeof LOWFX !== 'undefined' && LOWFX), n = low ? 3 : 5, now = performance.now(), sz = 14;
    var img = src('fx_exp_orb', hiDpr * sz > 18);
    for (var i = 0; i < n; i++) {
      var s = null; for (var a = 0; a < FX.s.length; a++) if (!FX.s[a].u) { s = FX.s[a]; break; }
      if (!s) break; s.u = 1;
      if (s.e.getAttribute('src') !== img) s.e.src = img;
      s.e.style.width = s.e.style.height = sz + 'px'; s.e.style.opacity = '0'; s.e.style.display = 'block';
      act.push({ k: 'arc', s: s, x0: x0 + (i - 2) * 6, y0: y0, cx: (x0 + T.x) / 2 + 30, cy: Math.min(y0, T.y) - 40 - i * 6, t0: now + 60 * i, d: 430, last: i === n - 1, sz: sz });
    }
    var f = null; for (var c = 0; c < FX.f.length; c++) if (!FX.f[c].u) { f = FX.f[c]; break; }
    if (f) { f.u = 1; f.e.textContent = '+' + amount + ' EXP'; f.e.style.opacity = '0'; f.e.style.display = 'block'; act.push({ k: 'fl', s: f, x0: x0, y0: y0 - 14, t0: now, d: 650 }); }
    FX.L.style.display = 'block';
    if (!fxRaf) fxRaf = requestAnimationFrame(fxTick);
  }
  function fxTick(now) {
    var T = expTarget();
    for (var i = act.length - 1; i >= 0; i--) {
      var p = act[i], t = (now - p.t0) / p.d; if (t < 0) continue; t = clamp01(t);
      if (p.k === 'arc') {
        var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, u = 1 - e;
        var x = u * u * p.x0 + 2 * u * e * p.cx + e * e * T.x - p.sz / 2, y = u * u * p.y0 + 2 * u * e * p.cy + e * e * T.y - p.sz / 2;
        p.s.e.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + (0.75 + 0.35 * Math.sin(e * Math.PI)).toFixed(2) + ')';
        p.s.e.style.opacity = t > 0.88 ? ((1 - t) / 0.12).toFixed(2) : '1';
      } else {
        p.s.e.style.transform = 'translate3d(' + p.x0.toFixed(1) + 'px,' + (p.y0 - 18 * t).toFixed(1) + 'px,0)';
        p.s.e.style.opacity = (t < 0.2 ? t / 0.2 : t > 0.75 ? (1 - t) / 0.25 : 1).toFixed(2);
      }
      if (t >= 1) {
        p.s.u = 0; p.s.e.style.display = 'none'; act.splice(i, 1);
        if (p.last) { var ax = $('#ava .axb'); if (ax) { ax.classList.remove('pop'); void ax.offsetWidth; ax.classList.add('pop'); } }
      }
    }
    if (act.length) fxRaf = requestAnimationFrame(fxTick); else { fxRaf = 0; FX.L.style.display = 'none'; }
  }
  function hookVfx() {
    var v = window.__questVfx; if (!v || v._ttl) return !!v;
    var orig = v.completeRow; v._ttl = 1;
    v.completeRow = function (row, r) { var out = orig.apply(this, arguments); try { if (r && typeof r === 'object' && r.exp > 0) flyExp(row || $('#quests'), r.exp); } catch (e) {} return out; };
    var oc = v.clear; if (typeof oc === 'function') v.clear = function () { fxClear(); return oc.apply(this, arguments); };
    return true;
  }

  /* ---------- Avatar HUD V4 (DEV): ?av4=1..6 — ảnh tham chiếu 256px trong gói (bản Master V4 khóa CHƯA có trong repo) ---------- */
  function av4Key() { /* tính lại khi đổi cỡ màn, đổi tên, hoặc thanh tiến độ / thẻ nhiệm vụ đổi chỗ */
    var n = $('#avaName'), h = $('#hb2'), q = $('#quests'), b = $('#avaBtn');
    return [innerWidth, innerHeight, n ? n.textContent : '', h ? Math.round(h.getBoundingClientRect().left) : -1, q ? q.offsetWidth : 0, b ? b.offsetWidth : 0].join('|');
  }
  function av4Fit() {
    var b = $('#avaBtn'), a = $('#ava'); if (!b || !a) return;
    var w = b.offsetWidth || 50, iw = 1.6 * w; a.style.setProperty('--av4s', w + 'px');
    /* huy hiệu lục giác (ah_04) đặt đè đúng huy hiệu in sẵn của ảnh V4 (tâm y≈229/256); ảnh dời lên 3,5% */
    var by = (0.885 - 0.5 + 0.035) * iw - 0.035 * iw + 0 * iw; /* 88,5% ảnh: ảnh cao 1,6w, tâm dời -53,5% => tâm chữ = w/2 + (0,885-0,535)*iw */ by = (0.885 - 0.535) * iw; by = (283 / 512 - 0.535) * iw + 162.5 * 0.5625 * w / 177;
    a.style.setProperty('--av4bb', by.toFixed(1) + 'px'); a.style.setProperty('--av4b', (by + 0.012 * iw).toFixed(1) + 'px');
    /* 01/01 khung đồng: u = tỉ lệ ảnh khung (vòng ngoài 177 đơn vị = 0,5625 cỡ nút); tâm vòng = tâm vòng cũ trong ảnh chân dung (283/512) */
    var u = 0.5625 * w / 177, vy = (283 / 512 - 0.535) * iw, tr = $('#topRow'), ar = a.getBoundingClientRect(), st = a.style, hz = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hz')) || 1;
    var cx = b.offsetLeft + w / 2, cy = b.offsetTop + w / 2 + vy, px = cx + 150 * u, nm = $('#avaName'), pf = Math.max(10, 62 * u);
    /* bảng tên CỐ ĐỊNH (chủ game 01/01): vừa tên dài nhất 12 ký tự, tên ngắn hay dài khung vẫn vậy */
    var rong = function (s, f) { var c = S.cvT || (S.cvT = document.createElement('canvas').getContext('2d')); c.font = '700 ' + f + 'px "Noto Serif",serif'; return c.measureText(s).width; };
    var pw = 236 * u + rong('Phong Nguyệt', pf) + 10 * u;
    var hb = $('#hb2') || tr;/* hình thanh thật, không phải ô chứa (ô chứa rộng hơn nhiều ở máy tính) */ if (hb) { var t = hb.getBoundingClientRect(); if (t.width > 0) pw = Math.min(pw, (t.left - ar.left) / hz - 9 - px); }
    { var qs = $('#quests'); if (qs && qs.offsetWidth) pw = Math.min(pw, .8 * qs.getBoundingClientRect().width / hz); }/* chủ game: dài tối đa 80% thẻ nhiệm vụ */
    pw = Math.max(400 * u, pw);
    st.setProperty('--u', u.toFixed(4) + 'px'); st.setProperty('--vy', vy.toFixed(2) + 'px');
    /* cỡ và chỗ đặt là pixel nguyên: số lẻ làm nẹp đồng lệch nửa pixel ở chỗ nối */
    var ph = Math.round(236 * u); pw = Math.round(pw);
    st.setProperty('--plh', ph + 'px'); st.setProperty('--pdw', Math.round(198 * u) + 'px');
    st.setProperty('--plx', Math.round(px) + 'px'); st.setProperty('--ply', Math.round(cy - 120.5 * u) + 'px'); st.setProperty('--plw', pw + 'px');
    
    var nl = 92 * u, nr = pw - 144 * u; st.setProperty('--pnl', nl.toFixed(1) + 'px'); st.setProperty('--pnw', (nr - nl).toFixed(1) + 'px');
    var tw = nm ? rong(nm.textContent, pf) : 0; st.setProperty('--plf', (tw > nr - nl - 2 ? Math.max(7, pf * (nr - nl - 2) / tw) : pf).toFixed(1) + 'px');/* tên quá rộng: chữ nhỏ lại, khung không đổi */
    st.setProperty('--pxl', '0px'); st.setProperty('--axw', (nr + 2 * u).toFixed(1) + 'px');
    S.av4k = (tr && tr.getBoundingClientRect().width > 0) ? av4Key() : '';
  }
  function av4Cur() { /* avatar đang chọn trong hồ sơ: đổi nhân vật là đổi ngay, không chờ tải lại trang */
    if (/[?&]av4=[1-6]/.test(Q)) return AV4; try { var p = window.TDST && TDST.prof && TDST.prof(); if (p && +p.avatar > 0) return ((+p.avatar - 1) % 6) + 1; } catch (e) {} return AV4;
  }
  function av4Apply() {
    if (!AV4) return; AV4 = av4Cur();
    var a = $('#ava'), b = $('#avaBtn'); if (!a || !b) return; css();
    a.classList.add('av4');
    var i = b.querySelector('.av4i');
    if (!i) { i = document.createElement('img'); i.className = 'av4i'; i.alt = ''; b.appendChild(i); }
    var want = BASE + 'avatar_v4/' + AV4_FILES[AV4 - 1] + '.webp' + V;
    if (i.getAttribute('src') !== want) i.src = want;
    if (!b.querySelector('.av4v')) { var vg = document.createElement('i'); vg.className = 'av4v'; b.appendChild(vg); }
    var bd = b.querySelector('.av4bd'); if (bd) bd.remove(); /* ổ cấp đã in sẵn trong ảnh composite */
    var lv = b.querySelector('.av4lv'); if (!lv) { lv = document.createElement('span'); lv.className = 'av4lv'; lv.innerHTML = '<b></b>'; b.appendChild(lv); }
    var hud = $('#hud'); if (hud) hud.classList.add('av4h');
    av4Fit();
  }
  function av4Tick() { /* cấp lấy từ game, chỉ ghi khi đổi */
    if (!AV4) return; var g = G_(), lv = $('#avaBtn .av4lv'); if (!g || !lv) return;
    if (av4Cur() !== AV4) av4Apply(); var hud = $('#hud'); if (hud && !hud.hidden && S.av4k !== av4Key()) av4Fit();
    var t = String(g.level || 1), n = lv.firstElementChild || lv; if (n.textContent !== t) { n.textContent = t; } lv.classList.toggle('d3', t.length > 2);
  }

  /* ---------- khởi động ---------- */
  function boot() {
    hookVfx();
    if (AV4) { av4Apply(); setInterval(av4Tick, 250); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  addEventListener('load', function () { hookVfx(); if (AV4) av4Apply(); });

  window.TTL = {
    cfg: CFG, onWave: onWave, open: open, close: close, reset: reset, snap: snapDocked, seal: sealInHeader,
    flyExp: flyExp, av4: av4Apply,
    get phase() { return S.phase; }, get shown() { return S.shown; },
    dbg: function () { return { phase: S.phase, sid: S.sid, raf: !!S.raf, fxRaf: !!fxRaf, act: act.length, held: S.held, pool: FX ? FX.s.length + FX.f.length : 0, tgt: S.tgt }; }
  };
})();
