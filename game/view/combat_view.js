/* KTDM 2.0 · view/combat_view.js — nghe sự kiện của Combat Core rồi vẽ số, hiệu ứng, âm thanh, rung màn hình.
 * Bỏ cả file này thì trận vẫn mô phỏng đúng (test: parity.js với __noView). Hình ở đây còn là hình legacy; Mốc 2 thay từng khối. */
(function (root) {
'use strict';
const KT = root.KT || (root.KT = {});
KT.createCombatView = function (V, bus) {
  if (root.__noView) return;
  const on = bus.on, shake = v => { V.G.shake = Math.max(V.G.shake || 0, v); }, top = (e, k) => e.y - e.r * 1.6 - k, room = n => V.G.fx.length < n;
  const cap = () => V.MOBILE ? 60 : 150, capS = () => V.MOBILE ? 50 : 140, rnd = (a, b) => V.rnd(a, b);

  on('dodge', p => p.who === 'enemy' ? V.num(p.e.x, top(p.e, 14), 'NÉ!', 'ne') : V.num(V.P.x, V.P.y - 60, 'NÉ!', 'ne'));
  on('block', () => V.num(V.P.x, V.P.y - 60, 'Chặn', 'd'));
  on('guard.save', () => V.num(V.P.x, V.P.y - 80, 'Hộ Thể!', 'ne'));
  /* hồi máu nhỏ lẻ theo từng cú đánh (hút máu, quiet): gộp lại, mỗi giây một số xanh trên đầu; ít quá thì để dành sang giây sau, 3 giây vẫn ít thì bỏ. KT.hutTick gọi mỗi khung từ index.html */
  let hut = null;
  on('heal', p => {
    if (!p.quiet) { if (p.amount >= 1) V.num(V.P.x, V.P.y - 60, '+' + Math.round(p.amount), 'h'); return; }
    if (V.PARITY || !(p.amount > 0)) return; if (!hut || hut.G !== V.G) hut = { G: V.G, t0: V.G.t, v: 0 }; hut.v += p.amount;
  });
  KT.hutTick = () => {
    if (!hut) return; const G = V.G; if (hut.G !== G || !G) { hut = null; return; } const d = G.t - hut.t0; if (d < 1) return;
    if (hut.v >= Math.max(1, V.S.hp * 0.005)) { V.num(V.P.x, V.P.y - 60, '+' + Math.round(hut.v), 'h'); hut = null; } else if (d > 3) hut = null;
  };
  on('dot', p => { if (!V.PARITY) { if (V.numOn) KT.soDam.them(V.G, p.e, p.amount, { dot: 1, x: p.e.x - side(p.e) * 0.7, y: Math.max(V.eTopY(p.e) + 12, p.e.y - 150) }); return; } V.num(p.e.x, top(p.e, 10), Math.round(p.amount), 'b'); });
  on('player.hurt', p => {/* Cương Thi cào: vệt nhỏ mờ, chỉ khi cào TRÚNG, cả bầy tối đa một vệt mỗi 0,7 giây (chủ game: bầy đông nhìn rối mắt) */
    shake(5); V.num(V.P.x, V.P.y - 60, Math.round(p.amount), 'p'); });
  /* trúng độc: số lục, vài giọt độc rỉ quanh chân; không phủ màu lên người */
  on('player.poisoned', () => { V.num(V.P.x, V.P.y - 118, 'Trúng độc', 'doc'); V.sfx('zanghua_scatter', 0.3, 0.1); });
  on('player.dot', p => { V.num(V.P.x, V.P.y - 60, Math.max(1, Math.round(p.amount)), V.PARITY ? 'p' : 'doc'); if (!V.PARITY && !V.LOWFX) for (let i = 0; i < 4; i++) V.part(V.P.x + rnd(-20, 20), V.P.y - rnd(4, 34), rnd(-10, 10), rnd(-46, -18), rnd(.45, .8), rnd(2.5, 4.5), 'rgba(150,214,84,.8)', 0); });
  on('shield.hit', p => V.num(p.e.x, top(p.e, 14), Math.round(p.amount), 'b'));
  on('shield.break', ({ e }) => { shake(6); V.burst(e.x, e.y - e.r, '#9fe8ff', 18); V.notice('Phá Cương Khí', 'Tinh anh choáng 1,6 giây'); });
  on('mark.pop', ({ e }) => {
    if (!room(capS())) return;
    V.fx({ k: 'ring', x: e.x, y: e.y - e.r * 0.4, r0: 6, r1: 34, c: '#ffe08a', T: 0.25 });
    if (V.vok('bagua_vang')) V.fx({ k: 'img', n: 'bagua_vang', x: e.x, y: e.y + 2, s0: 0.2, s1: 0.4, sy: 0.55, spin: 4, T: 0.3, add: 1, al: 0.9, gr: 1 });
  });

  on('hit.impact', ({ e, o, sx, sy }) => {
    const P = V.P, G = V.G;
    if (o.src === 'g' && P.form === 'god' && P.god.def.look === 'wukong' && !V.LOWFX && G.t - (e._wkh || 0) > 0.18 && room(capS())) { e._wkh = G.t; V.fx({ k: 'nk', g: 'trung', x: e.x, y: e.y - e.r * 1.2, fx: e.x < sx ? -1 : 1, sc: e.boss ? 0.5 : 0.3, T: 0.22 }); }
    if (o.src !== 'h') return;
    V.sfx('sword_hit', 0.2, 0.07);
    /* chớp trăng vàng chung: không dùng cho Trảm Yêu, Quyền, Mao Sơn */
    if (!V.LOWFX && !o.swordBasic && P.form !== 'god' && !V.dhOn() && !(P.kit && (P.kit.w === 'quyen' || P.kit.w === 'kiem')) && room(capS()) && Math.random() < (V.MOBILE ? 0.25 : 0.55)) V.hitFx(e.x, e.y - e.r * 1.3, Math.atan2(e.y - sy, e.x - sx), 0.7);
  });
  /* số sát thương: cạnh đỉnh đầu quái, phía xa người đánh, không đè chỗ va chạm;   chỉ dời lúc vẽ (ox, oy) nên không đổi thứ tự số ngẫu nhiên của trận */
  const side = e => (e.x < V.P.x ? -1 : 1) * Math.min(30, 12 + e.r * 0.8), crown = e => Math.min(0, Math.max(V.eTopY(e) - 10, e.y - 170) - top(e, 14));
  on('hit.resolved', ({ e, o, amount: d, crit }) => {
    if (!V.PARITY) { if (V.numOn) KT.soDam.them(V.G, e, d, { crit: crit || o.detn, manh: !!o.big || d >= V.qcP(240) * V.pw(), t: o.t, x: e.x + side(e), y: Math.max(V.eTopY(e) - 10, e.y - 170) }); }
    else V.num(e.x, top(e, 14), Math.round(d), crit || o.detn ? 'c' : o.t === 'm' ? 'm' : 'w', o.swordBasic ? 1 + Math.min(0.45, (V.P.combo || 0) / 120) + (o.numUp || 0) : 1, !!o.big || d >= V.qcP(240) * V.pw(), side(e), crown(e));
    if (!o.swordBasic || V.LOWFX || !o.cutFx) return;
    if (o.cutFx.n < 1 && V.vok('wx_slash')) o.cutFx.n++;
    else if (o.cutFx.n++ < 3) {
      V.fx({ k: 'ccut', x: e.x, y: e.y - e.r * 1.5, ang: o.cutFx.ang + rnd(-0.35, 0.35), T: 0.13, wh: 1 });
      for (let i = 0; i < 4; i++) { const a = o.cutFx.ang + rnd(-0.9, 0.9), v = rnd(90, 200); V.part(e.x, e.y - e.r * 1.5, Math.cos(a) * v, Math.sin(a) * v - 40, rnd(0.15, 0.3), rnd(2, 4), i % 2 ? '#fff6d8' : '#ffd27a', 1); }
    }
  });

  on('kill', ({ e }) => { if (e.elite) { V.sfx('moying_impact', 0.5, 0.1); V.fx({ k: 'ink', x: e.x, y: e.y - 30, T: 0.45 }); } if (e.boss) V.sfx('rulai_fall', 0.7, 0); });
  on('kill.end', ({ e }) => V.burst(e.x, e.y - 10, e.type === 'hoa' ? '#ff8a2a' : '#8a2a1a', e.elite ? 24 : 6));
  on('boss.down', ({ e }) => { V.notice(V.bossTen() + ' bại trận!'); V.burst(e.x, e.y - 40, '#ffcf4a', 60); V.G.shake = 20; });
  on('dismiss', ({ e }) => V.burst(e.x, e.y - 10, '#553322', 4));
  on('blast', p => V.fireBurst(p.x, p.y, p.r));
  on('wager.done', p => V.notice(p.ok ? 'Kèo săn trùm thành công' : 'Kèo săn trùm thất bại', p.ok ? 'Rương trùm thêm 1 lượt roll dược liệu' : 'Chưa phá đủ cột băng trước khi trùm ngã'));

  on('area.arc', ({ x, y, ang, r, sp, o, c, dir }) => {
    if (o && o.nofx) return;
    if (o && o.sarc && V.P.form !== 'god') V.fx({ k: 'sarc', x, y, ang, r, sp, dir: dir || 1, lv: o.sarc, T: 0.22 });
    else V.fx({ k: 'arc', x, y, ang, r, sp, c, T: 0.26, dir: dir || 1, spr: V.P.kit && V.P.kit.w === 'kiem' && V.P.form !== 'god' });
  });
  on('area.circ', ({ x, y, r, c }) => V.fx({ k: 'ring', x, y, r0: r * 0.3, r1: r, c, T: 0.35 }));
  on('area.line', ({ x, y, ang, len, w, c }) => V.fx({ k: 'line', x, y, ang, len, w, c, T: 0.18 }));

  /* Huyết Thi Vương: hiệu ứng vẽ riêng, đặt đúng vùng vừa gây sát thương */
  const nguc = e => [e.x + (e.f < 0 ? -1 : 1) * 40, e.y - 92];
  on('haz.land', ({ h }) => {
    if (h.don && window.QM) {
      const t = V.G.t, e = h.src;
      if (h.don === 'dap' || h.don === 'vong') { QM.vfx('bdap', h.x, h.y, h.r * 2.25, t, { al: h.don === 'dap' ? 1 : 0.55 }); V.sfx('rulai_impact', 0.6, 0.1); shake(h.don === 'dap' ? 14 : 8); const n = V.LOWFX ? 6 : 16; for (let i = 0; i < n; i++) V.part(h.x + rnd(-h.r * .6, h.r * .6), h.y + rnd(-30, 30), rnd(-60, 60), rnd(-230, -90), rnd(.4, .8), rnd(3, 5), '#4a3a30', 0, 620); }
      else if (h.don === 'cao') { QM.vuot(e, t); V.sfx('sword_wave', 0.6, 0.1); shake(6); }
      else if (h.don === 'phun') { const p = nguc(e); QM.vfx('bphun', p[0], p[1] - 14, h.len - 30, t, { a: Math.atan2(h.y + Math.sin(h.ang) * h.len - p[1] - 6, h.x + Math.cos(h.ang) * h.len - p[0]) + Math.PI, h: 0.8 }); V.sfx('zanghua_scatter', 0.4, 0.1); shake(4); }
      return;
    }
    if (h.slam && window.QM && h.src && h.src.type === 'datxac') {/* Kẻ Dắt Xác nện chuông */ V.sfx('rulai_impact', 0.45, 0.15); QM.vfx('chuong', h.x, h.y, h.r * 2.25, V.G.t); shake(6);
    } else if (h.slam) {
      V.sfx('rulai_impact', 0.45, 0.15); if (V.G.decals.length < 40) V.G.decals.push({ img: 'rulai_crater', x: h.x, y: h.y, w: h.r * 2.1, h: h.r * 1.7, t: 0, T: 2.2 });
      V.fx({ k: 'ring', x: h.x, y: h.y, r0: h.ring || 10, r1: h.r, c: '#ff8a3a', T: 0.35 }); V.cracks(h.x, h.y, h.r); shake(6);
    } else if (h.fire) V.fireBurst(h.x, h.y, h.r);
    else if (h.kind === 'cone') V.fx({ k: 'arc', x: h.x, y: h.y, ang: h.ang, r: h.r, sp: h.sp, c: '#ff6a3a', T: 0.25, dir: 1 });
    else if (h.kind === 'line' && !(h.src && V.mobArt(h.src))) V.fx({ k: 'line', x: h.x, y: h.y, ang: h.ang, len: h.len, w: h.w, c: '#ff6a3a', T: 0.18 });
  });
  on('eshot.hit', ({ p }) => V.burst(p.x, p.y, '#ff8a2a', 5));
  on('eshot.fly', ({ p }) => { if (!V.LOWFX && Math.random() < .4) V.part(p.x, p.y, 0, 0, 0.3, 4, '#ff6a1a', 1); });

  on('shot', p => { if (p.kind === 'crescent') V.sfx('sword_wave', 0.35, 0.12); });
  on('shot.fly', ({ p }) => { if (!V.LOWFX && Math.random() < .5) V.part(p.x, p.y, 0, 0, 0.25, p.kind === 'fire' ? 6 : 3, p.c, 1); });
  on('shot.touch', ({ p, e }) => {
    if (p.kind !== 'qcfist') return;
    if (p._lh && !p._lh.dead) V.fx({ k: 'htlink', a: p._lh, b: e, T: 0.25 }); p._lh = e;
    if (V.vok('tc_q_burst') && room(cap())) V.fx({ k: 'qimg', n: 'tc_q_burst', x: p.x, y: p.y - 52, h: 110, s0: 0.5, s1: 1.2, T: 0.22, fo: 0.14, al: 1 });
    if (V.vok('qc_mark')) V.fx({ k: 'qimg', n: 'qc_mark', x: e.x, y: e.y, h: 44, s0: 0.7, s1: 1, T: 0.5, fo: 0.25, al: 0.9, sy: 0.64, gr: 1 });
    if (V.vok('tc_hit_burst') && room(cap())) V.fx({ k: 'qimg', n: 'tc_hit_burst', x: e.x, y: e.y - (e.r || 16) * 0.7, h: 84, s0: 0.5, s1: 1, T: 0.24, fo: 0.14, al: 0.9, px: 1 });
  });
  on('shot.hit', ({ p, e }) => {
    const V7 = root.MSV7 && root.MSV7.on;
    if (V7 && p.msb) root.MSV7.hit(p, e);
    if (p.msb === 2 && !V7 && V.vok('ms_burst') && room(cap())) V.fx({ k: 'qimg', n: 'ms_burst', x: e.x, y: e.y - 36, h: 115, s0: 1, s1: 1, T: 0.22, fo: 0.077, al: 1, px: 1 });
    if (p.kind === 'mstal') { V.burst(e.x, e.y - 36, '#ff7040', 4); if (V.vok('ms_burst') && room(cap())) V.fx({ k: 'qimg', n: 'ms_burst', x: e.x, y: e.y - 40, h: 44, s0: 0.5, s1: 1, T: 0.25, fo: 0.15, al: 0.9 }); }
  });
  on('shot.stick', ({ p, e }) => {
    if ((root.MSV7 && root.MSV7.on) || !V.vok('ms_sword')) return;
    const a = Math.atan2(p.vy, p.vx); V.fx({ k: 'msfly', n: 'ms_sword', x0: p.x, y0: p.y - 36, x1: e.x - Math.cos(a) * 6, y1: e.y - 36 - Math.sin(a) * 6, rot: a, w: p.w || 95, T: 0.32, tf: 0.04, fo: 0.2, ax: 0.75 });
  });

  /* ---------- quái ---------- */
  on('foe.need', p => V.needSprite(p.type));
  /* quái vung đòn (trúng hay hụt đều thấy): vệt nằm trước tay quái, hướng về người chơi. Người Giấy đâm, còn lại cào */
  on('foe.strike', ({ e, hit, to }) => { if (!window.QM) return; const a = e.aAng || 0, r = e.r + (to ? 30 : 24), x = e.x + Math.cos(a) * r, y = e.y - (to ? 26 : 38) + Math.sin(a) * r * .8;
    if (e.type === 'giaynhan') QM.vfx('dam', x + Math.cos(a) * 16, y + Math.sin(a) * 16, 62, V.G.t, { a: a + Math.PI, al: hit ? 1 : .6 }); else QM.vfx('cao', x, y, (to ? 84 : 66) * (e.ta ? 1.25 : 1), V.G.t, { al: hit ? 1 : .6, f: Math.cos(a) < 0 ? 1 : -1, T: .28 });
    V.sfx(hit ? 'sword_hit' : 'sword_wave', hit ? .3 : .16, .15); });
  on('foe.whiff', ({ e }) => { if (!V.LOWFX) V.burst(e.x + Math.cos(e.aAng) * e.r, e.y - 6, '#8a8a8a', 3); });
  on('foe.soulless', ({ e, dt }) => { if (!V.LOWFX && Math.random() < dt * 7) V.part(e.x + rnd(-e.r, e.r), e.y - 2, rnd(-8, 8), rnd(-34, -14), rnd(0.5, 0.85), rnd(4, 7), 'rgba(176,190,204,.42)', 0); });
  on('foe.poison', ({ e }) => { if (!V.LOWFX && Math.random() < .5) V.part(e.x + rnd(-8, 8), e.y - e.r * 1.2, 0, -40, 0.5, 4, '#7dff6a', 1); });
  on('foe.bleed', ({ e }) => { if (!V.LOWFX && Math.random() < .5) V.part(e.x + rnd(-6, 6), e.y - e.r, rnd(-30, 30), -20, 0.5, 3, '#c01818', 0); });
  on('foe.burn', ({ e }) => { if (Math.random() < .5) V.part(e.x + rnd(-8, 8), e.y - e.r, 0, -60, 0.5, 4, '#ff7a2a', 1); });
  on('foe.explode', ({ e }) => {
    if (e.demT != null) {/* Vại Ma: nổ lửa xanh */ shake(9); QM.vfx('vai', e.x, e.y + 6, 262, V.G.t); V.sfx('rulai_impact', 0.5, 0.1); return; }
    V.fireBurst(e.x, e.y, 70); V.fx({ k: 'ring', x: e.x, y: e.y, r0: 10, r1: 80, c: '#ff7a2a', T: 0.3 }); });
  on('foe.land', ({ e }) => { V.G.shake = Math.max(V.G.shake, 8); V.burst(e.x, e.y, '#8a7358', 16); });
  on('foe.bell', ({ e }) => { V.sfx('sword_hit', 0.4, 0.1); V.fx({ k: 'ring', x: e.x, y: e.y - 40, r0: 10, r1: 90, c: '#d8a860', T: 0.45, sy: 0.6, lw: 5 }); });
  on('foe.thrust', ({ e, ang, len, big }) => {/* Thủ Lĩnh Âm Binh đâm thương */
    if (window.QM) QM.dam(e, ang, len, big, V.G.t); V.sfx('sword_wave', big ? 0.5 : 0.35, 0.12); V.G.shake = Math.max(V.G.shake, big ? 6 : 3);
    const n = V.LOWFX ? 4 : big ? 14 : 8; for (let i = 0; i < n; i++) { const k = 0.3 + 0.7 * Math.random(); V.part(e.x + Math.cos(ang) * len * k * (big ? 1 : 0.9), e.y + Math.sin(ang) * len * k - 4, Math.cos(ang) * 60 + rnd(-26, 26), Math.sin(ang) * 40 - rnd(10, 46), 0.5, 3.4, '#6b5a4c', 0); } });
  on('foe.shoot', ({ e }) => { if (e.type === 'xa') V.sfx('zanghua_scatter', 0.18, 0.3); });
  on('boss.enter', ({ e }) => { V.bossBar(e.type); V.G.shake = 16; V.burst(e.x, e.y, '#ff6a2a', 40); });
  on('boss.enrage', p => { V.notice(p.name + ' cuồng nộ!', 'Tốc độ và nhịp tấn công tăng'); V.G.shake = 14; });
  on('boss.charge', ({ e }) => { if (Math.random() < .6) V.part(e.x, e.y, rnd(-40, 40), rnd(-60, -10), 0.5, 6, 'rgba(120,80,60,.6)', 0); });
  on('htv.lao', ({ e }) => { if (window.QM) QM.vuot(e, V.G.t); V.sfx('sword_wave', 0.6, 0.1); shake(9); });
  on('htv.huc', ({ e, bat }) => {/* bụi đất tung sau gót */ if (bat) { V.sfx('rulai_fall', 0.5, 0.1); shake(6); } V.G.shake = Math.max(V.G.shake, 2.6); if (window.QM) { const t = V.G.t; if (bat) e._hv = e._hb = -9; if (t - e._hv > 0.14) { e._hv = t; const b = t - e._hb > 0.27; if (b) e._hb = t; QM.huc(e, t, b); } }
    if (V.LOWFX && Math.random() < 0.6) return; const c = Math.cos(e.aAng), s = Math.sin(e.aAng); for (let i = 0; i < 2; i++) V.part(e.x - c * 40 + rnd(-26, 26), e.y - s * 30 + rnd(-8, 8), -c * rnd(40, 120) + rnd(-20, 20), -s * 50 - rnd(20, 70), rnd(.35, .7), rnd(5, 10), 'rgba(96,82,70,.55)', 0); });
  on('htv.hucTrung', ({ e }) => { if (window.QM) QM.vfx('bdam', V.P.x, V.P.y - 34, 210, V.G.t, { T: 0.4 }); V.sfx('rulai_impact', 0.6, 0.1); shake(14); V.burst(V.P.x, V.P.y - 30, '#c8a890', 10); });
  on('htv.dam', ({ e }) => { const x = e.x + Math.cos(e.aAng) * 60, y = e.y + Math.sin(e.aAng) * 34; if (window.QM) QM.vfx('bdap', x, y, 190, V.G.t, { al: 0.8 }); V.sfx('rulai_impact', 0.8, 0); V.G.shake = 18; V.burst(x, y - 40, '#8a7a68', 20); V.num(e.x, e.y - 215, 'Choáng!', 'b'); });
  on('htv.gam', ({ e }) => { V.notice('Quan tài huyết trì trồi lên!', 'Phá cả hai để cắt nguồn máu của ' + V.bossTen()); V.sfx('rulai_fall', 0.8, 0); V.G.shake = 20; for (const b of e._quan) V.burst(b.x, b.y - 10, '#5a4a3a', 22); });
  on('htv.hoi', ({ e, quan }) => { if (!window.QM) return; const p = nguc(e); for (const b of quan) { const y0 = b.y - 50, dx = p[0] - b.x, dy = p[1] - y0; QM.vfx('bphun', b.x, y0, Math.min(460, Math.hypot(dx, dy)), V.G.t, { a: Math.atan2(dy, dx) + Math.PI, h: 0.4, al: 0.85, T: 0.6 }); } });
  on('htv.quy', () => { V.notice('Nguồn máu đã cắt!', V.bossTen() + ' quỵ xuống, dồn đòn đi'); V.sfx('rulai_impact', 0.7, 0); V.G.shake = 14; });
  on('boss.crash', () => { V.G.shake = 8; });

  /* ---------- người chơi: phanh, bụi chân, gió, lướt ---------- */
  on('player.brake', () => {
    const P = V.P, ca = Math.cos(P.moveAng);
    for (let i = 0; i < 7; i++) V.part(P.x + ca * 10 + rnd(-8, 8), P.y - 2, -ca * rnd(20, 60) + rnd(-20, 20), rnd(-30, -8), rnd(0.3, 0.5), rnd(5, 9), 'rgba(200,190,170,.5)', 0);
  });
  on('player.step', ({ dt }) => {
    const P = V.P; if (V.LOWFX || Math.random() >= dt * (V.MOBILE ? 4 : 7)) return; const ca = Math.cos(P.moveAng);
    V.part(P.x - ca * 8 + rnd(-4, 4), P.y - 1, -ca * rnd(10, 30), rnd(-18, -6), rnd(0.25, 0.4), rnd(3, 6), 'rgba(210,200,185,.35)', 0);
  });
  let windT = 0;/* nhịp vệt gió Ngự Phong, chỉ để vẽ */
  on('player.wind', ({ dt }) => {
    const P = V.P; if (!P.moving || V.LOWFX || Math.random() >= dt * (V.MOBILE ? 9 : 16)) return;
    const ca = Math.cos(P.moveAng), sa = Math.sin(P.moveAng);
    if ((windT -= dt) <= 0 && V.vok('ms_pas4')) { windT = 0.17; V.fx({ k: 'qimg', n: 'ms_pas4', x: P.x - ca * 6, y: P.y - 2, h: 64, sy: 0.42, rot: rnd(0, 6.28), T: 0.45, fo: 0.3, al: 0.7, mx: -ca * 26, my: -sa * 8, add: 1 }); }
    for (let k = 0; k < 2; k++) V.part(P.x - ca * (10 + k * 8) + rnd(-3, 3), P.y - 3 + rnd(-3, 3), -ca * rnd(40, 90), rnd(-10, 4), rnd(0.3, 0.5), rnd(3, 5), k ? 'rgba(120,200,170,.4)' : 'rgba(205,160,90,.55)', 1);
  });
  on('player.dash', ({ x, y, ang }) => {
    const P = V.P;
    if (V.msOn()) P._msBl = { t0: V.G.t };/* Mao Sơn chớp: ẩn người lúc biến mất */
    else if (!V.LOWFX && !V.qcOn()) {
      V.fx({ k: 'ring', x, y: y - 6, r0: 8, r1: 46, c: '#e8f6ff', T: 0.22 });
      for (let i = 0; i < 8; i++) V.part(x + rnd(-6, 6), y - 2, -Math.cos(ang) * rnd(40, 110) + rnd(-30, 30), rnd(-26, -6), rnd(0.3, 0.5), rnd(4, 8), 'rgba(225,230,235,.55)', 0);
    }
    V.sfx('suodi_cast', 0.35, 0.2);
  });
  on('player.dash.fly', () => {
    const P = V.P, god = P.form === 'god'; if (V.msOn() || V.qcOn()) return;
    if (Math.random() < .7) V.part(P.x, P.y - 20, 0, 0, 0.25, 9, god ? 'rgba(255,210,110,.5)' : 'rgba(180,220,255,.45)', 1);
    if (!V.LOWFX && Math.random() < (V.MOBILE ? .5 : .8)) { const oy = rnd(-34, -8); V.fx({ k: 'line', x: P.x - Math.cos(P.dashAng) * 14, y: P.y + oy, ang: P.dashAng + Math.PI, len: rnd(46, 84), w: rnd(3, 6), c: god ? '#ffe2a0' : '#d8f0ff', T: 0.2 }); }
  });

  on('save.error', p => { console.error('[SAVE]', p.why); try { if (V.G) V.notice('Lưu game gặp lỗi', p.why); } catch (e) {} });
  on('error.nan', p => console.error('[NaN bị chặn]', p.at, p.value, p.skill || p.origin || ''));
};
})(window);
