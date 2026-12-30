/* KTDM 2.0 · core/player.js — DI CHUYỂN + LƯỚT của người chơi.
 * Tách nguyên từ updPlayer/dash của bản legacy (6418e6f), KHÔNG đổi hệ số. Kiểm: parity.js so từng tick.
 * Không vẽ, không âm thanh, không đọc phím: hướng đi vào qua X.input(), hình ra qua sự kiện player.* (vẽ ở view/combat_view.js).
 * Code riêng từng phái lúc lướt còn ở index.html (X.dashSect), chuyển theo từng phái ở mốc 2/3. */
(function (root) {
'use strict';
const KT = root.KT || (root.KT = {});
/* v = px/giây, t = giây */
const MOVE = KT.MOVE = { base: 210, dead: 0.12, brake: 0.6, brakeAfter: 0.35, brakeT: 0.24, drag: 8, edge: 24, water: 0.6,
  dash: { v: 780, t: 0.17 }, blink: { v: 1473, t: 0.09 }, dashInv: 0.3 };
KT.createPlayer = function (X, bus) {
const emit = bus.emit;

/* hướng bấm → vectơ dài tối đa 1; len giữ độ dài gốc (phím chéo = 1,41) */
function readMove(stun) {
  const q = stun ? { x: 0, y: 0 } : X.input(); let ix = q.x, iy = q.y; const len = Math.hypot(ix, iy);
  if (len > 1) { ix /= len; iy /= len; }
  return { ix, iy, len };
}

/* tốc chạy sau mọi cộng/trừ; trừ luôn thời gian của buff chạy và ẩn thân */
function moveSpeed(dt) {
  const P = X.P, G = X.G, S = X.S;
  let spd = MOVE.base * (1 + S.speed / 100) * X.diSpdMul();
  if (P.form === 'god') spd *= 1 + P.god.def.spd;
  if (P.buffSpd > 0) { spd *= 1.6; P.buffSpd -= dt; }
  if (P.hidden > 0) { spd *= 1.3; P.hidden -= dt; }
  if (X.stOn('cham')) spd *= 1 - X.clamp(P.st.cham.v || 0.4, 0, 0.8);
  if (P.msWardT > G.t) spd *= 1.25;
  if (P.tcSpinT > G.t) spd *= 0.75;
  if (X.tyVOn()) spd *= 1.25;
  if (X.psOn()) spd *= X.psMsMul();
  if (X.tnOn() && P.tnVT > G.t) spd *= 1.2;
  if (X.chOn() && P.chVT > G.t) spd *= 1.30;
  if (X.msOn() && P.pf.ms_pas4_nguphong && X.msBlades3()) { spd *= 1.12; emit('player.wind', { dt }); }
  const m = X.MAPS[G.cfg.map], fl = m && m.floor;
  if (fl) for (const f of fl) if ((f.t === 'water' || f.t === 'slow') && P.y > f.y0 && P.y < f.y1 && (f.x0 == null || (P.x > f.x0 && P.x < f.x1))) spd *= MOVE.water;
  return spd;
}

function updPlayer(dt, frozen) {
  const P = X.P, G = X.G, S = X.S;
  if (P.inv > 0) P.inv -= dt; if (P.hurt > 0) P.hurt -= dt; if (P.dashCd > 0) P.dashCd -= dt; if (P.av > 0) P.av -= dt;
  if (P.atkT > 0) P.atkT -= dt; else P.thrust = 0;
  if (P.transT > 0) { P.transT -= dt; if (P.transT <= 0) X.enterGod(); return; }
  if (frozen) return;
  X.updStatus(dt); if (G.state !== 'play' && P.hp <= 0) return;
  const stun = X.stOn('choang'), { ix, iy, len } = readMove(stun);

  const wasMov = P.moving; P.moving = len > MOVE.dead;
  if (P.moving) { P.moveAng = Math.atan2(iy, ix); P.runT = (P.runT || 0) + dt; }
  else {
    if (wasMov && P.runT > MOVE.brakeAfter && !(P.dashT > 0) && P.form !== 'god') {
      P.brakeT = MOVE.brakeT; const bs = MOVE.base * (1 + S.speed / 100) * MOVE.brake;
      P.kx += Math.cos(P.moveAng) * bs; P.ky += Math.sin(P.moveAng) * bs; emit('player.brake');
    }
    P.runT = 0;
  }
  if (P.brakeT > 0) P.brakeT -= dt;
  if (G.chest) X.chestTick(dt);
  if (P.moving && !(P.dashT > 0)) emit('player.step', { dt });

  const spd = moveSpeed(dt);
  if (P._gFly && G.t - P._gFly.t0 > P._gFly.d + 0.3) P._gFly = null;
  if (P._gFly) {
    const F = P._gFly, k = Math.min(1, (G.t - F.t0) / F.d), q = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    P.x = F.x0 + (F.x1 - F.x0) * q; P.y = F.y0 + (F.y1 - F.y0) * q; P.kx = P.ky = 0; P.moving = false;
  } else if (P.dashT > 0) {
    const v = X.msOn() ? MOVE.blink.v : MOVE.dash.v;
    P.dashT -= dt; P.x += Math.cos(P.dashAng) * v * dt; P.y += Math.sin(P.dashAng) * v * dt; emit('player.dash.fly');
  } else if (P.cutC) { if (!stun && G.state === 'play') X.updCutC(dt); else X.endCutC(); }
  else if (G.t < (P._gRoot || 0)) P.runPh = P.runPh || 0;
  else { P.x += ix * spd * dt; P.y += iy * spd * dt; if (P.moving) P.runPh = (P.runPh || 0) + spd * Math.min(1, len) * dt; }
  P.x += P.kx * dt; P.y += P.ky * dt; const dk = Math.max(0, 1 - MOVE.drag * dt); P.kx *= dk; P.ky *= dk;
  const m = X.MAPS[G.cfg.map];
  P.x = X.clamp(P.x, MOVE.edge, X.AW - MOVE.edge); P.y = X.clamp(P.y, (m && m.minY) || MOVE.edge, X.AH - MOVE.edge); X.solidPush(P, P.r);

  P.hp = Math.min(S.hp, P.hp + S.regen * 0.2 * dt); P.mp = Math.min(S.mp, P.mp + S.mpR * dt);
  X.updateCombo(dt);
  if (P.trail > 0) { P.trail -= dt; P.trailAcc += dt; if (P.trailAcc > 0.08) { P.trailAcc = 0; X.addZone({ kind: 'fire', x: P.x, y: P.y, r: 30, T: 1.2, tick: 0.3, dmg: 6 * X.gp(), o: X.GOD({ t: 'm' }), src: 'g' }); } }
  const tg = X.nearest(P.x, P.y, 560); P.aimAng = tg ? X.angTo(tg) : P.moveAng;
  if (P._cLock && P._cLock.until > G.t) P.facing = P._cLock.dir;
  else { const fa = (P.atkT > 0 || P.av > 0) ? P.atkAng : P.moving ? P.moveAng : P.aimAng; if (Math.abs(Math.cos(fa)) > 0.15) P.facing = Math.cos(fa) >= 0 ? 1 : -1; }
  if (P.truyPhongT > 0) P.truyPhongT -= dt;

  if (stun || G.state !== 'play') { P.swordCut = null; P.swordGuard = null; if (P.cutC) X.endCutC(); }
  else if (P.dashT <= 0) X.finishSwordCut(dt);
  if (P.form === 'god') { P.rage -= 100 / P.godDur * dt; if (P.rage <= 0) { P.rage = 0; X.revert(); return; } if (!stun) X.castGod(dt); }
  else { if (P.godCd > 0) P.godCd -= dt; if (!stun && G.state === 'play') X.castHuman(dt); }
}

/* hướng lướt mặc định: đang chạy thì theo hướng chạy; Mao Sơn đứng yên thì lùi xa đám đông */
function dashDefAng(idle) {
  const P = X.P; if (P.moving) return P.moveAng;
  if (X.msOn()) { const es = X.enemiesIn(P.x, P.y, 260).filter(e => !e.dead); if (es.length) { let sx = 0, sy = 0; for (const e of es) { sx += e.x; sy += e.y; } return Math.atan2(P.y - sy / es.length, P.x - sx / es.length); } }
  return idle === undefined ? P.aimAng || 0 : idle;
}
function canDash() { const P = X.P, G = X.G; return !(!G || G.state !== 'play' || G.paused || P.dashCd > 0 || P.transT > 0 || X.stOn('choang') || X.cutCLocked()); }
function dash() {
  if (!canDash()) return;
  const P = X.P, G = X.G;
  if (P.cutC) X.endCutC();
  P.manualQueue = null; P.swordCut = null; P.swordGuard = null; P.av = 0; P.atkT = 0; P.truyPhongT = X.secOn('truyphong') ? .65 : 0;
  const x0 = P.x, y0 = P.y; P.dashAng = P._dAim != null ? P._dAim : dashDefAng(P.aimAng);
  P.dashT = X.msOn() ? MOVE.blink.t : MOVE.dash.t;
  if (X.secOn('hoiphong')) P.hoiPhong = 2.5;
  emit('player.dash', { x: x0, y: y0, ang: P.dashAng });
  P.inv = Math.max(P.inv, MOVE.dashInv); P.dashCd = X.dashBase() * (1 - X.S.dashCdr / 100);
  X.dashSect(x0, y0);
  P._dhTok = (P._dhTok || 0) + 1; X.tutHook('dash');
}
return { updPlayer, dash, dashDefAng, canDash };
};
})(typeof window !== 'undefined' ? window : globalThis);
