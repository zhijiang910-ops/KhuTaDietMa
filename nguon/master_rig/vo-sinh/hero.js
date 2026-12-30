// Võ sinh: tham số dáng, IK chân, bảng động tác (xương và khớp nằm ở rig.js). Tọa độ px theo ảnh cắt 420 x 750, mặt quay sang phải.
// Tham số dáng: hông (hx hy hr), ngực ch, đầu hd, tay a1 a2 b1 b2, dịch vai sa sb, phóng cẳng tay fa,
// rx ry rr: dời và xoay cả người quanh gót (ngã), pg: độ rủ thêm của đuôi tóc,
// cổ chân A/B lệch so với dáng đứng (x y) và góc bàn chân r, dịch khớp hông la lb, nhịp thở br
const BASE = { hx: 0, hy: 0, hr: 0, ch: 0, hd: 0, a1: 0, a2: 0, b1: 0, b2: 0, sa: 0, sb: 0, sd: 0, fa: 1, wa: 0, wb: 0, Ax: 0, Ay: 0, Ar: 0, Bx: 0, By: 0, Br: 0, la: 0, lb: 0, br: 0, rx: 0, ry: 0, rr: 0, pg: 0, eye: 0, shout: 0, side: 0 };
const PK = Object.keys(BASE), STEP = ['eye', 'shout', 'side'];
const mix = (a, b, w) => { const o = {}; for (const k of PK) o[k] = STEP.includes(k) ? (w < .5 ? a[k] : b[k]) : a[k] + (b[k]-a[k])*w; return o; };
function pchip(T, V, t, flat) { // nội suy êm, không vọt quá mốc; flat: hai đầu đứng yên
  const n = T.length; if (t <= T[0]) return V[0]; if (t >= T[n-1]) return V[n-1]; let i = 0; while (t > T[i+1]) i++;
  const d = k => (V[k+1]-V[k])/(T[k+1]-T[k]), m = k => { if (flat && (k === 0 || k === n-1)) return 0; if (k === 0 || k === n-1) return k ? d(n-2)*(V[0] === V[n-1] ? 0 : 1) : (V[0] === V[n-1] ? 0 : d(0)); const a = d(k-1), b = d(k); return a*b <= 0 ? 0 : 2*a*b/(a+b); };
  const h = T[i+1]-T[i], s = (t-T[i])/h, s2 = s*s, s3 = s2*s;
  return (2*s3-3*s2+1)*V[i] + (s3-2*s2+s)*h*m(i) + (3*s2-2*s3)*V[i+1] + (s3-s2)*h*m(i+1);
}
function keyed(keys) { // mỗi tham số chỉ nội suy qua các khóa có ghi nó; muốn giữ dáng thì ghi lại giá trị
  const C = {}; for (const k of PK) { const K = keys.filter(q => k in q[1]); C[k] = K.length ? [K.map(q => q[0]), K.map(q => q[1][k])] : [[0], [BASE[k]]]; }
  return t => { const o = {}; for (const k of PK) { const [T, V] = C[k]; if (STEP.includes(k)) { let v = T[0] > t + 1e-6 ? BASE[k] : V[0]; T.forEach((q, i) => { if (t >= q - 1e-6) v = V[i]; }); o[k] = v; } else o[k] = pchip(T, V, t, 1); } return o; };
}
// Nhón gót: cổ chân lệch bao nhiêu khi bàn chân xoay r độ quanh mũi giày, để mũi giày đứng yên
const toe = r => { const c = Math.cos(r*RAD), n = Math.sin(r*RAD); return [47 - 47*c + 38*n, 38 - 47*n - 38*c]; };
const heelB = P => { if (P.Br < 0) { const [x, y] = heel(P.Br); P.Bx += x; P.By += y; } return P; };
// Đổi dáng viết theo mặt đất sang tham số rig: hông ở (hx, hy), bàn chân ở (Ax Ay Ar) đều là tọa độ thật dù cả người đang xoay rr
const nam = P => { for (const s of ['A', 'B']) { const [x, y] = P[s+'r'] < 0 ? heel(P[s+'r']) : toe(P[s+'r']); P[s+'x'] += x; P[s+'y'] += y; }
  const c = Math.cos(P.rr*RAD), n = Math.sin(P.rr*RAD); P.rx = P.hx - 225*n; P.ry = P.hy - 225 + 225*c; P.hx = P.hy = 0;
  for (const s of ['A', 'B']) { const f = CB['ft'+s], u = f.x + P[s+'x'] - 215 - P.rx, v = f.y + P[s+'y'] - 725 - P.ry; P[s+'x'] = c*u + n*v + 215 - f.x; P[s+'y'] = -n*u + c*v + 725 - f.y; P[s+'r'] -= P.rr; } return P; };
const onToe = P => { const [x, y] = toe(Math.max(0, P.Ar)); P.Ax += x; P.Ay += y; return P; };

// ---- Đứng thở ----
const IDLE_T = 2.4;
const idle = t => { const p = t/IDLE_T % 1, s = Math.sin(TAU*p), c = Math.sin(TAU*(p-.12)); return { ...BASE, hy: 8 - 3.5*Math.cos(TAU*p), br: -s, ch: .9*s, hd: -1.4*c, a1: 3.5*c, a2: -4 - 4*Math.sin(TAU*(p-.2)), b1: -3*c, b2: -3 - 4*Math.sin(TAU*(p-.22)), eye: (p > .62 && p < .665) ? 1 : 0 }; };
// ---- Chạy ----
const RUN_T = .54, RUN_V = 770;
// Pha trụ (u 0..STANCE) tính thẳng từ tốc độ đất nên chân không thể trượt: gót chạm, bàn chân nằm im, xoay quanh mũi rồi rời đất. Pha vung mới đặt khóa.
const STANCE = .3, heel = r => { const c = Math.cos(r*RAD), n = Math.sin(r*RAD); return [-25 + 25*c + 38*n, 38 + 25*n - 38*c]; };
const stance = u => { const r = u < .07 ? -12*(1-ease(u/.07)) : 26*Math.pow(clamp((u-.17)/(STANCE-.17), 0, 1), 1.7), [x, y] = r < 0 ? heel(r) : toe(r); return [55 - RUN_V*RUN_T*u + x, y, r]; };
const SW = [[.37, -92, -44, 56], [.48, -90, -84, 84], [.62, -10, -64, 52], [.76, 64, -60, 8], [.88, 88, -30, -16]], c0 = stance(0), KN = [...Array.from({ length: 11 }, (_, i) => { const u = i*STANCE/10; return [u, ...stance(u)]; }), ...SW, [1, ...c0]];
const U = KN.map(k => k[0]), FX = KN.map(k => k[1]), FY = KN.map(k => k[2]), FR = KN.map(k => k[3]);
const cyc = (V, u) => { u = ((u % 1) + 1) % 1; if (u <= STANCE) return stance(u)[V === FX ? 0 : V === FY ? 1 : 2]; return pchip([...U.slice(-4, -1).map(q => q-1), ...U, ...U.slice(1, 4).map(q => q+1)], [...V.slice(-4, -1), ...V, ...V.slice(1, 4)], u); };
function run(t) { // q = 0: chân B chạm đất phía trước
  const q = t/RUN_T, k = Math.cos(TAU*(q-.42)), kb = Math.cos(TAU*(q-.92)), b = Math.cos(TAU*2*(q-.1));
  return { ...BASE, hx: 6, hy: 18 + 11*b, hr: 9 + 2*kb, ch: 9 - 2.5*Math.cos(TAU*2*(q-.18)), hd: -11 + 3*Math.cos(TAU*2*(q-.22)), sa: 12 - 13*k, sb: -14 + 13*k,
    a1: -4 + 44*k, a2: -72 + 8*k, sd: 6, b1: 10 - 46*k, b2: -78 - 14*k, la: 30, lb: -30, side: 1,
    Ax: 67 + cyc(FX, q+.5), Ay: cyc(FY, q+.5), Ar: cyc(FR, q+.5), Bx: -72 + cyc(FX, q), By: cyc(FY, q), Br: cyc(FR, q) };
}
// ---- Lấy đà: hạ người, chân A ghim mũi giày đạp đất tới lúc rời, đổ người rồi vào đúng nhịp chạy ----
const START_T = .4, START_OFF = .285, startV = t => RUN_V*ease((t-.1)/.28), startX = t => { const u = clamp((t-.1)/.28, 0, 1); return RUN_V*.28*(u*u*u - u*u*u*u/2) + RUN_V*Math.max(0, t-.38); };
const crouch = keyed([[0, idle(0)], [.12, { hx: -8, hy: 32, hr: 10, ch: 12, hd: -10, a1: 40, a2: -58, b1: -44, b2: -62, Ar: 6, side: 1 }], [.18, { hy: 30 }], [.2, { hx: -2, Ar: 8 }], [.27, { hx: 34, hy: -8, hr: 20, ch: 18, hd: -23, Ar: 22 }], [.3, { Ar: 32 }], [.4, { hx: 6, hy: 18, hr: 14, ch: 13, hd: -14, a1: 30 }]]);
const start = t => {
  const c = crouch(t), r = run(t - START_T + RUN_T*4), P = mix(c, r, ease((t-.12)/(START_T-.12))), e = ease((t-START_OFF)/(START_T-START_OFF)), [x, y] = toe(c.Ar);
  P.Ax = (x - startX(Math.min(t, START_OFF)))*(1-e) + r.Ax*e; P.Ay = y*(1-e) + r.Ay*e - 12*Math.sin(Math.PI*clamp((t-START_OFF)/(START_T-START_OFF), 0, 1)); P.Ar = c.Ar*(1-e) + r.Ar*e; P.la = r.la*e;
  const g = ease((t-.155)/(START_T-.155)); P.Bx = -startX(Math.min(t, .15))*(1-g) + r.Bx*g; P.By = r.By*g - (t > .13 ? 17*Math.sin(Math.PI*Math.min(1, (t-.13)/.2)) : 0); P.Br = r.Br*g; return P;
};
// ---- Phanh: hạ trọng tâm, gót trước đạp ghì, thân trên chúi nhẹ theo quán tính, đứng thẳng lên. Không có lúc nào ngả ra sau ----
const STOP_T = .8, brake = keyed([[0, { hx: 0, hy: 26, hr: 7, ch: 7, hd: -9, a1: 14, a2: -66, b1: -16, b2: -76, Bx: 40, By: 0, Br: -16, Ax: 0, Ay: 0, Ar: 18, lb: 8, side: 1 }],
  [.11, { hx: -12, hy: 40, hr: 3, ch: 5, hd: -5, a1: 26, a2: -56, b1: -18, b2: -78, Bx: 50, Br: -16, Ar: 16 }], [.17, { Br: 0 }], [.22, { hx: -8, hy: 47, hr: 6, ch: 10, hd: -8, a1: 12, a2: -52, b1: -26, b2: -66, Ar: 14 }],
  [.33, { hx: 0, hy: 42, hr: 7, ch: 12, hd: -11, a1: -16, a2: -50, b1: -30, b2: -56, Bx: 50, By: 0, Ax: 0, Ar: 12, lb: 8 }], [.44, { hx: 6, hy: 28, hr: 4, ch: 7, hd: -7, a1: -18, a2: -40, b1: -18, b2: -44, Bx: 34, By: -14 }],
  [.55, { hx: 3, hy: 12, hr: 1, ch: 1, hd: -1, a1: -4, a2: -22, b1: -4, b2: -24, Bx: 0, By: 0, Ax: 0, Ar: 0, lb: 0, side: 0 }], [.66, { hx: 0, hy: 5, hr: 0, ch: -1, hd: 1, a1: 4, a2: -8, b1: 2, b2: -8 }], [STOP_T, idle(0)]]);
const BRAKE_T = .3, PLANT = .11, stopV = t => RUN_V*Math.pow(1-clamp(t/BRAKE_T, 0, 1), 1.7), left = t => RUN_V*BRAKE_T/2.7*Math.pow(1-clamp(t/BRAKE_T, 0, 1), 2.7); // left: quãng đường còn trượt tới
const stop = t => { const b = onToe(heelB(brake(t))), d = left(Math.max(t, PLANT)); b.Ax += d; b.Bx += d; const P = mix(run(t), b, ease(t/PLANT)); P.By -= 24*Math.sin(Math.PI*clamp(t/PLANT, 0, 1)); return P; };
// ---- Đấm thẳng: chân sau đạp -> hông -> ngực, vai -> nắm tay; tay kia về thủ trước cằm; thu tay qua thế thủ rồi mới về đứng ----
const PUNCH_T = .66, punchK = keyed([[0, idle(0)], [.06, { Bx: 0, By: 0 }], [.09, { hx: -18, hy: 20, hr: -5, ch: -9, hd: 10, sa: -8, sb: 0, sd: 0, a1: 48, a2: -92, b1: -22, b2: -100, fa: 1, Ar: 0, side: 1 }], [.1, { Bx: 30, By: -14, Br: -8 }],
  [.12, { ch: -11, hd: 11, sa: -10, sb: 0, sd: 0, Ar: 4 }], [.13, { hx: -10, hr: -2, Bx: 54, By: 0, Br: 0, a1: 52, a2: -96, b1: -24, b2: -102, fa: 1 }], [.15, { Ar: 24 }], [.165, { hx: 40, hy: 25, hr: 11 }], [.18, { fa: 1, ch: 15, hd: -18, sa: 50, sb: -32, sd: 22, Ar: 26 }],
  [.2, { a1: -128, a2: 16, fa: 1.04, b1: -58, b2: -124, shout: 1 }], [.225, { fa: 1 }], [.24, { hx: 48, hy: 23, hr: 9, ch: 12, hd: -15, a1: -121, a2: 9, fa: 1, b1: -60, b2: -124 }], [.29, { hx: 47, hy: 23, hr: 8, ch: 13, hd: -14, sa: 50, sb: -32, sd: 22, a1: -119, a2: 6, b1: -60, b2: -124, Bx: 54, By: 0, Ar: 25 }],
  [.36, { hx: 38, hy: 23, hr: 5, ch: 8, hd: -8, sa: 36, sb: -17, sd: 15, a1: -88, a2: -46, b1: -44, b2: -120, Ar: 16, shout: 0 }], [.44, { hx: 24, hy: 20, hr: 2, ch: 3, hd: -3, sa: 14, sb: -6, sd: 6, a1: -32, a2: -92, b1: -20, b2: -108, Bx: 54, By: 0, Ar: 0 }],
  [.51, { Bx: 26, By: -11 }], [.55, { hx: 6, hy: 13, hr: 0, ch: -1, hd: 1, sa: 2, sb: 0, sd: 0, a1: 0, a2: -48, b1: -8, b2: -44 }], [.58, { Bx: 0, By: 0, side: 0 }], [PUNCH_T, idle(0)]]);
const punch = t => onToe(punchK(t));
// ---- Đá: co gối nạp lực -> duỗi thẳng cẳng chân, thân ngả đối trọng -> co lại, đặt chân xuống, dồn trọng lượng, đứng lên ----
const KICK_T = .84, kick = keyed([[0, idle(0)], [.09, { hx: 10, hy: 25, hr: 7, ch: 8, hd: -7, a1: -14, a2: -78, b1: -18, b2: -98, Ax: 8, Ay: -12, Ar: 26, la: 0, lb: 0, side: 1 }],
  [.17, { hx: 36, hy: 14, hr: -3, ch: -1, hd: 3, a1: 14, a2: -92, b1: -16, b2: -104, la: 30, lb: -8, Ax: 138, Ay: -112, Ar: 10 }], [.225, { hx: 42, hy: 12, hr: -9, ch: -4, hd: 9, a1: 24, a2: -92, b1: -14, b2: -106, la: 42, Ax: 158, Ay: -126, Ar: 2 }],
  [.285, { hx: 62, hy: 12, hr: -20, ch: -12, hd: 25, a1: 58, a2: -44, b1: -10, b2: -106, Ax: 356, Ay: -240, Ar: -78, la: 66, shout: 1 }], [.33, { hx: 66, hy: 13, hr: -19, ch: -11, hd: 23, a1: 54, a2: -48, b1: -10, b2: -104 }],
  [.38, { hx: 65, hy: 13, hr: -17, ch: -10, hd: 21, a1: 48, a2: -54, b1: -10, b2: -102, Ax: 352, Ay: -236, Ar: -76, la: 66, lb: -8 }],
  [.47, { hx: 50, hy: 14, hr: -7, ch: -4, hd: 8, a1: 18, a2: -84, b1: -12, b2: -96, la: 40, Ax: 158, Ay: -118, Ar: -4, shout: 0 }], [.61, { hx: 20, hy: 17, hr: 3, ch: 4, hd: -4, a1: -8, a2: -56, b1: -8, b2: -64, la: 0, lb: 0, Ax: 0, Ay: 0, Ar: 0 }],
  [.68, { hx: 9, hy: 22, hr: 3, ch: 4, hd: -4, a1: -8, a2: -34, b1: -4, b2: -36, side: 1 }], [.76, { hx: 2, hy: 9, hr: 0, ch: 0, hd: 0, a1: 2, a2: -12, b1: -2, b2: -10, Ax: 0, Ay: 0, side: 0 }], [KICK_T, idle(0)]]);
// ---- Trúng đòn: ngực bị đẩy trước, đầu quất trễ, lưng cong, hai chân miết lùi, ghì lại hai nhịp ----
const HIT_T = .54, hitK = keyed([[0, idle(0)], [.035, { hx: -8, hy: 7, hr: 2, ch: -10, hd: 9, a1: -18, a2: -26, b1: -14, b2: -34, eye: 1, shout: 1, side: 1 }], [.05, { Ax: 0, Ay: 0, Ar: 6, Bx: 0 }],
  [.075, { hx: -26, hy: 13, hr: 3, ch: -19, hd: -8, a1: -36, a2: -46, b1: -26, b2: -58 }], [.1, { hd: -28, Ax: -34, Ay: -18, Ar: 12 }], [.12, { hx: -40, hy: 20, hr: 0, ch: -17, hd: -25, a1: -30, a2: -58, b1: -28, b2: -66 }], [.15, { Ax: -58, Ay: 0, Ar: 0 }],
  [.19, { hx: -46, hy: 30, hr: 2, ch: 2, hd: -4, a1: 8, a2: -58, b1: -14, b2: -72, Ax: -66, Bx: -18, shout: 0 }], [.25, { hx: -42, hy: 32, hr: 5, ch: 12, hd: 5, a1: 20, a2: -50, b1: -8, b2: -68, Ax: -68, Bx: -20, eye: 0 }],
  [.32, { hx: -36, hy: 27, hr: 4, ch: 7, hd: -8, a1: 12, a2: -40, b1: -10, b2: -54, Ax: -68, Ay: 0, Ar: 0, Bx: -20, By: 0 }], [.385, { Ax: -34, Ay: -13, Ar: 5 }], [.4, { hx: -16, hy: 18, hr: 1, ch: 0, hd: -1, a1: 4, a2: -24, b1: -8, b2: -30, Bx: -20, By: 0 }],
  [.44, { Ax: 0, Ay: 0, Ar: 0 }], [.45, { Bx: -10, By: -6 }], [.49, { hx: -2, hy: 8, hr: 0, ch: -1, hd: 1, Bx: 0, By: 0, side: 0 }], [HIT_T, idle(0)]]);
// ---- Gục: tọa độ hông (hx hy) và hai bàn chân viết theo MẶT ĐẤT, rr là góc xương chậu. Gót chân A ghim tại chỗ làm trục đổ. Rơi trễ: hông -> ngực -> đầu -> tay chân ----
const DEATH_T = 1.5, death = keyed([[0, idle(0)], [.03, { ch: -9, hd: 6 }], [.07, { hx: -16, hy: 9, hr: 0, ch: -19, hd: -14, a1: -30, a2: -34, b1: -22, b2: -44, eye: 1, shout: 1, side: 1, rr: 0, Ar: 0, Bx: 0, By: 0, Br: 0, lb: 0, pg: 0 }],
  [.12, { hd: -27 }], [.16, { hx: -48, hy: 24, ch: -17, hd: -22, a1: -44, a2: -46, b1: -36, b2: -54, rr: -5, Bx: -6, By: -10, Br: -6 }], [.27, { hx: -96, hy: 72, ch: -6, hd: -2, a1: -40, a2: -40, b1: -44, b2: -46, rr: -22, Ar: -12, Bx: -44, By: -34, Br: -26, shout: 0 }],
  [.38, { hx: -158, hy: 124, ch: 3, hd: 9, a1: -46, a2: -34, b1: -34, b2: -44, rr: -46, Ar: -36, Bx: -84, By: -70, Br: -52, lb: -16, pg: 12 }], [.46, { hx: -196, hy: 141, ch: 8, hd: 14, a1: -52, a2: -28, b1: -20, b2: -42, rr: -66, Ar: -56, Bx: -112, By: -84, Br: -70, lb: -30, pg: 28 }],
  [.54, { hx: -214, hy: 134, ch: 1, hd: 17, a1: -50, a2: -30, b1: -8, b2: -36, rr: -86, Ar: -70, Bx: -130, By: -72, pg: 40 }], [.61, { hx: -218, hy: 128, ch: 0, hd: -3, a1: -38, a2: -34, b1: 0, b2: -26, rr: -86, Bx: -138, By: -50 }],
  [.69, { hx: -220, hy: 125, ch: 5, hd: 7, a1: -26, a2: -26, b1: 0, b2: -20, rr: -83, Ar: -74, Bx: -142, By: -26, Br: -80, pg: 40 }], [.79, { hx: -221, hy: 138, ch: 0, hd: 0, a1: -30, a2: -10, b1: 8, b2: -4, rr: -88, Bx: -144, By: -10 }],
  [.88, { hy: 135, ch: 1, hd: 4, a1: -36, a2: -16, b1: 3, b2: -9, rr: -87, By: -15 }], [1, { hy: 138, ch: 0, hd: 1, a1: -32, a2: -12, b1: 8, b2: -4, rr: -88, By: -10 }],
  [DEATH_T, { hx: -221, hy: 138, hr: 0, ch: 0, hd: 2, a1: -33, a2: -13, b1: 8, b2: -4, rr: -88, Ax: 0, Ay: 0, Ar: -74, Bx: -144, By: -10, Br: -80, lb: -30, pg: 40, eye: 1, side: 1 }]]);
// Neo đất: khi cả người xoay, tính 4 điểm gót/mũi giày rồi nhấc người vừa đủ để điểm thấp nhất nằm đúng mặt đất
const SOLE = { A: [[118, 728], [195, 728]], B: [[262, 728], [345, 728]] };
const onGround = P => { if (!P.rr) return P; const c = Math.cos(P.rr*RAD), n = Math.sin(P.rr*RAD); let y = -1e9; for (const s of ['A', 'B']) { const f = BONES[BI['ft'+s]], q = P[s+'r']*RAD, qc = Math.cos(q), qn = Math.sin(q); for (const [u, v] of SOLE[s]) { const x = f.x + P[s+'x'] + qc*(u-f.x) - qn*(v-f.y), z = f.y + P[s+'y'] + qn*(u-f.x) + qc*(v-f.y); y = Math.max(y, 725 + P.ry + n*(x-215) + c*(z-725)); } } P.ry -= Math.max(0, y-729); return P; };
const VZ = () => 0;
const CLIPS = {
  idle: { name: 'Đứng thở', T: IDLE_T, loop: 1, f: idle, v: VZ },
  run_start: { name: 'Lấy đà', T: START_T, f: start, v: startV },
  run_loop: { name: 'Chạy', T: RUN_T, loop: 1, f: run, v: () => RUN_V },
  run_stop: { name: 'Phanh', T: STOP_T, f: stop, v: stopV },
  punch: { name: 'Đấm', T: PUNCH_T, f: punch, v: VZ, hit: [.19, .3] },
  kick: { name: 'Đá', T: KICK_T, f: kick, v: VZ, hit: [.28, .39] },
  hit: { name: 'Trúng đòn', T: HIT_T, f: t => onToe(hitK(t)), v: VZ },
  death: { name: 'Gục', T: DEATH_T, f: t => nam(death(t)), v: VZ, stay: 1 }
};

// IK mềm: gần duỗi thẳng thì chậm dần, gối không bật cái 'tách' (ý tưởng softness trong IkConstraint của Spine, công thức viết lại)
const SKG = [.3, .36, .34], softReach = (d, L, SOFT) => { // SOFT = 0 khi bàn chân trên đất: chân master duỗi thẳng sẵn, làm mềm ở đó là lệch bind pose
  if (SOFT < .1) return clamp(d, 40, L - .02); const k = d - (L - SOFT); if (k <= 0) return Math.max(d, 40); const u = Math.min(1, k/(2*SOFT)); return Math.min(L - .02, L - SOFT + SOFT*(1 - (1-u)*(1-u))); };
class Hero {
  constructor() { this.st = {}; this.M = []; this.loc = []; this.wx = 0; this.on = {}; }
  step(P0, dt, vx = 0) { const P = { ...P0 }; for (const k in LIMITS) if (k in P) P[k] = clamp(P[k], ...LIMITS[k]); // chặn khớp ở một chỗ duy nhất; vx: tốc độ thật trên mặt đất, dùng cho gió và quán tính
    this.wx += vx*dt; const rot = [], M = this.M, L = this.loc, hipM = () => M[BI.hip];
    const rr = P.rr*RAD, leg = {}, solve1 = (s, X, Y, R) => { // IK hai đốt, gối luôn hướng tới trước
      const t = BONES[BI['th'+s]], k = BONES[BI['sh'+s]], f = BONES[BI['ft'+s]], sh = s === 'A' ? P.la : P.lb, H = ap(hipM(), t.x + sh, t.y), [gx, gy] = ap(M[BI.root], f.x + X, f.y + Y), air = clamp((GROUND - 38 - gy)/60, 0, 1);
      const l1 = Math.hypot(k.x-t.x, k.y-t.y), l2 = Math.hypot(f.x-k.x, f.y-k.y), dn = Math.sqrt(l1*l1 + l2*l2 + 2*l1*l2*Math.cos(GOI_MAX*RAD)), d = Math.max(dn, softReach(Math.hypot(gx-H[0], gy-H[1]), l1+l2, 12*air)), dir = Math.atan2(gy-H[1], gx-H[0]);
      const A = Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d), -1, 1)), a1 = dir - A, kx = H[0] + l1*Math.cos(a1), ky = H[1] + l1*Math.sin(a1), gx2 = H[0] + d*Math.cos(dir), gy2 = H[1] + d*Math.sin(dir), a2 = Math.atan2(gy2-ky, gx2-kx);
      const w = q => Math.atan2(Math.sin(q), Math.cos(q)), gr = 1 - clamp(air*4, 0, 1); return { t: w(a1 - Math.atan2(k.y-t.y, k.x-t.x)), s: w(a2 - Math.atan2(f.y-k.y, f.x-k.x)), f: R*RAD + rr, sh, air, gap: [(gx-gx2)*gr, (gy-gy2)*gr] }; // chân đang nhấc: bàn chân theo cẳng chân, không bao giờ tách cổ chân
    }, solve = s => {
      let X = P[s+'x'], Y = P[s+'y'], R = P[s+'r'], g = solve1(s, X, Y, R); const lo = CO_CHAN[0]*RAD, hi = CO_CHAN[1]*RAD, up = P.rr ? 1 : clamp(((R < 0 ? heel(R) : toe(R))[1] - Y)/12, 0, 1), bend = () => Math.atan2(Math.sin(g.f-g.s), Math.cos(g.f-g.s));
      if (!up) for (let i = 0; i < 6 && R >= 0 && R < 24 && bend() < lo - .002; i++) { const R2 = Math.min(24, R + (lo - bend())/RAD*.8), a = toe(R), b = toe(R2); X += b[0]-a[0]; Y += b[1]-a[1]; R = R2; g = solve1(s, X, Y, R); }
      const e = bend(), k = up; if (e < lo || e > hi) g.f = g.s + e + (clamp(e, lo, hi) - e)*k; leg[s] = g; // còn chạm đất thì đế giày phải nằm trên mặt đất, không ép xoay
    };
    BONES.forEach((b, i) => {
      if (b.help) { const q = L[BI[b.help]], pi = BI[b.parent], r = Math.atan2(Math.sin(q.r), Math.cos(q.r))*b.k, c = Math.cos(r), n = Math.sin(r), hx = b.x + q.x, hy = b.y + q.y; M[i] = mul(M[pi], [c, n, -n, c, hx - c*b.x + n*b.y, hy - n*b.x - c*b.y]); rot[i] = rot[pi] + r; L[i] = { r, x: q.x, y: q.y, sx: 1, sy: 1 }; return; }
      const pi = b.parent ? BI[b.parent] : -1, PM = pi < 0 ? I6() : M[pi], pr = pi < 0 ? 0 : rot[pi]; let r = 0, x = 0, y = 0, sx = 1, sy = 1; const s = b.id.slice(-1);
      if (b.id === 'root') { r = rr; x = P.rx; y = P.ry; } else if (b.id === 'hip') { r = P.hr*RAD; x = P.hx; y = P.hy; }
      else if (b.id === 'chest') { r = P.ch*RAD; y = 1.3*P.br; } else if (b.id === 'head') { r = P.hd*RAD; y = .5*P.br; }
      else if (b.id === 'clA') { x = P.sa; y = P.sd; } else if (b.id === 'clB') x = P.sb - .24*Math.max(0, P.b1);
      else if (b.id === 'armA1') r = P.a1*RAD; else if (b.id === 'armA2') { r = P.a2*RAD; sy = P.fa; } else if (b.id === 'haA') r = P.wa*RAD; else if (b.id === 'armB1') r = P.b1*RAD; else if (b.id === 'armB2') r = P.b2*RAD; else if (b.id === 'haB') r = P.wb*RAD;
      else if (b.id === 'peA' || b.id === 'peB') { if (!leg[s]) solve(s); x = leg[s].sh; }
      else if (/^th/.test(b.id)) { if (!leg[s]) solve(s); r = leg[s].t - pr; } else if (/^sh/.test(b.id)) r = leg[s].s - pr;
      else if (/^ft/.test(b.id)) { r = leg[s].f - pr; const g = leg[s].gap, c = Math.cos(-pr), n = Math.sin(-pr); x = clamp(c*g[0]-n*g[1], -9, 9); y = clamp(n*g[0]+c*g[1], -9, 9); }
      else if (/^sk/.test(b.id)) { // vạt áo: mỗi đốt gánh một phần ba góc nên vải cong đều, không gãy ở thắt lưng
        const la = leg.A.t - rr, lb = leg.B.t - rr, B = b.id[2] === 'B', g = (B ? clamp(.5*lb + .28*Math.min(0, la), -1, .6) : clamp(.55*la + .1*lb, -.62, .7)) - .7*P.hr*RAD - .16*rr, n = +b.id[3] || 1;
        r = g*SKG[n-1];
      } else if (b.id === 'pouch' || b.id === 'tail') r = -(pr-rr)*.45 - (b.id === 'pouch' ? .8 : .62)*rr + (b.id === 'pouch' ? .35 : .4)*Math.min(0, leg[b.id === 'pouch' ? 'A' : 'B'].t - rr); else if (/^pony/.test(b.id)) r = (b.id === 'pony1' ? -(pr-rr)*.35 : 0) + P.pg*RAD*[1.7, 1.3, .5][b.id[4]-1];
      const hx = b.x + x, hy = b.y + y, H = ap(PM, hx, hy); let world = pr + r;
      if (b.phys) {
        const X = H[0] + this.wx, q = this.st[b.id] || (this.st[b.id] = { a: world, v: 0, x: X, y: H[1], vx, vy: 0 }), phi = Math.atan2(b.ty-b.y, b.tx-b.x);
        if (dt > 0) {
          const ux = (X-q.x)/dt, uy = (H[1]-q.y)/dt, ax = clamp((ux-q.vx)/dt, -14000, 14000), ay = clamp((uy-q.vy)/dt, -14000, 14000); q.x = X; q.y = H[1]; q.vx = ux; q.vy = uy;
          const l = Math.max(50, Math.hypot(b.tx-b.x, b.ty-b.y)), an = phi + q.a, w0 = TAU*b.freq, c = Math.cos(an), n = Math.sin(an), pony = b.id[0] === 'p' && b.id[1] === 'o' && b.id[2] === 'n';
          const drag = (pony ? 5.2 : 1.1)*(-c*uy*.5 + n*ux)/l; // gió ngược hướng di chuyển
          q.v = clamp(q.v + (-w0*w0*(q.a-world) - 2*b.damp*w0*q.v - .3*(c*ay-n*ax)/l + drag)*dt, -30, 30); q.a += q.v*dt;
          const lim = pony ? .95 : .55, e = clamp(q.a-world, -lim, lim); if (e !== q.a-world) { q.a = world+e; q.v *= .5; }
        }
        const len = Math.hypot(b.tx-b.x, b.ty-b.y), pad = b.id[0] === 'p' && b.id[1] === 'o' && b.id[2] === 'n' ? 46 : b.id === 'pouch' ? 30 : 6, fl = GROUND - pad - H[1]; // đất chặn tóc và vải: nằm dài trên mặt đất, không xuyên xuống
        if (len*Math.sin(phi+q.a) > fl) { const g = Math.asin(clamp(fl/len, -1, 1)), an = phi + q.a, e1 = Math.cos(an) >= 0 ? g : Math.PI - g; q.a += Math.atan2(Math.sin(e1-an), Math.cos(e1-an)); q.v *= .4; }
        world = q.a; r = world - pr;
      }
      // tỉ lệ theo trục xương của cẳng tay (gần thẳng đứng ở dáng gốc)
      const c = Math.cos(r), n = Math.sin(r), m = [c*sx, n*sx, -n*sy, c*sy, 0, 0]; m[4] = hx - m[0]*b.x - m[2]*b.y; m[5] = hy - m[1]*b.x - m[3]*b.y; M[i] = mul(PM, m); rot[i] = world; L[i] = { r, x, y, sx, sy };
    });
    this.on = { eyeShut: !!P.eye, shout: !!P.shout, footA: !P.side, footAs: !!P.side };
  }
  snap() { return { M: this.M.map(m => m.slice()), loc: this.loc.map(l => ({ ...l })), on: { ...this.on } }; }
}
// ---- Dùng lúc chạy game ----
// Nhịp chạy theo tốc độ thật: mỗi khung cộng dt*runRate(v) vào thời gian của clip run_loop thì chân không trượt ở mọi tốc độ. scale: cỡ nhân vật trong game (1 = 420 x 750)
const runRate = (v, scale = 1) => Math.abs(v)/(RUN_V*scale);
// Bóng tiếp đất: [x, bán kính ngang, bán kính dọc, độ đậm], x theo tọa độ ảnh gốc, tâm ở y = 729, TRƯỚC khi vẽ nhân vật. Một bóng chung bám thân, hai bóng nhỏ bám đế giày, chân nhấc càng cao càng nhỏ và nhạt
function contactShadow(M) {
  const G = 729, at = (id, x, y) => ap(M[BI[id]], x, y), low = [['head', 215, 170, 95], ['chest', 215, 340, 60], ['hip', 215, 470, 60], ['ftA', 156, 715, 48], ['ftB', 300, 715, 48]].map(([i, x, y, r]) => { const p = at(i, x, y); return { x: p[0], r, w: Math.pow(clamp(1 - (G-p[1])/170, 0, 1), 1.5), h: G-p[1] }; });
  const hip = at('hip', 215, 470)[0]; let W = .25, X = .25*hip; for (const q of low) { W += q.w; X += q.x*q.w; } const c = X/W; let e = 98; for (const q of low) e = Math.max(e, q.w*(Math.abs(q.x-c) + q.r));
  const o = [[c, e, 20 + e*.07, .42]]; for (const q of low.slice(3)) { const k = clamp(1 - (q.h-14)/110, 0, 1); if (k > .02) o.push([q.x + 6, 36 + 26*k, 8 + 6*k, .46*k]); }
  for (const q of low.slice(0, 2)) { const k = clamp(1 - (q.h-70)/90, 0, 1); if (k > .02) o.push([q.x, q.r*(.7 + .5*k), 14 + 6*k, .4*k]); } return o; // đầu, lưng khi nằm
}
const vis = (n, on) => !(n in on) || on[n];
// Lấy khung hình của một clip. pre: các clip chạy trước để tóc, áo vào đúng đà.
const PRE = { idle: ['idle', 'idle'], run_start: ['idle', 'idle'], run_loop: ['run_loop', 'run_loop', 'run_loop', 'run_loop', 'run_loop', 'run_loop'], run_stop: ['run_loop', 'run_loop', 'run_loop', 'run_loop', 'run_loop', 'run_loop'], punch: ['idle', 'idle'], kick: ['idle', 'idle'], hit: ['idle', 'idle'], death: ['idle', 'idle'] };
function bakeClip(id, fps) {
  const h = new Hero(), dt = 1/240, go = (c, cb) => { const n = Math.round(c.T/dt), e = c.T/n; for (let i = 0; i < n; i++) { cb && cb(i*e, i); h.step(c.f((i+1)*e), e, c.v((i+1)*e)); } };
  h.step(CLIPS[PRE[id][0]].f(0), 0); PRE[id].forEach(p => go(CLIPS[p]));
  const c = CLIPS[id], n = Math.round(c.T*fps), F = []; let k = 0;
  go(c, (t) => { while (k < n && t >= k*c.T/n - 1e-9) { F.push(h.snap()); k++; } }); if (!c.loop) F.push(h.snap());
  return { F, T: c.T, n, fps: n/c.T };
}

// Xuất Spine 4.2: 6 animation, bật tắt lớp mặt và bàn chân đúng khung
function heroSpine(L, clips, fps = 30) {
  const bones = [{ name: 'goc' }, ...BONES.map(b => { const p = b.parent ? BONES[BI[b.parent]] : { x: 215, y: 725 }; return { name: b.id, parent: b.parent || 'goc', x: rd(b.x-p.x), y: rd(p.y-b.y) }; })], att = {}, base = { eyeShut: false, shout: false, footA: true, footAs: false };
  const slots = L.map(l => ({ name: l.n, bone: 'goc', ...(vis(l.n, base) ? { attachment: l.n } : {}) }));
  L.forEach(l => { const v = []; l.V.forEach((p, k) => { v.push(l.W[k].length); for (const [b, w] of l.W[k]) v.push(b+1, rd(p[0]-BONES[b].x), rd(BONES[b].y-p[1]), +w.toFixed(5)); }); att[l.n] = { [l.n]: { type: 'mesh', uvs: l.V.flatMap(p => [rd(p[2]), rd(p[3])]), triangles: l.T, vertices: v, hull: 4, width: l.img.width, height: l.img.height } }; });
  const animations = {};
  for (const id of clips) {
    const { F, T, n } = bakeClip(id, fps), at = f => F[f % F.length], K = Array.from({ length: n+1 }, (_, f) => f), tb = {}, ts = {};
    BONES.forEach((b, i) => { const o = {}, g = k => K.map(f => at(f).loc[i][k]), any = (k, d, e) => g(k).some(v => Math.abs(v-d) > e), tm = f => rd(f*T/n); let pr = null; // giữ góc liên tục
      if (any('r', 0, 1e-4)) o.rotate = K.map(f => { let r = -at(f).loc[i].r/RAD; if (pr !== null) { while (r-pr > 180) r -= 360; while (r-pr < -180) r += 360; } pr = r; return { time: tm(f), value: rd(r) }; });
      if (any('x', 0, .01) || any('y', 0, .01)) o.translate = K.map(f => ({ time: tm(f), x: rd(at(f).loc[i].x), y: rd(-at(f).loc[i].y) })); if (any('sx', 1, 1e-4) || any('sy', 1, 1e-4)) o.scale = K.map(f => ({ time: tm(f), x: rd(at(f).loc[i].sx), y: rd(at(f).loc[i].sy) }));
      if (Object.keys(o).length) tb[b.id] = o; });
    for (const s in base) { let p = null; const k = []; K.forEach(f => { const v = at(f).on[s]; if (v !== p) { k.push({ time: rd(f*T/n), name: v ? s : null }); p = v; } }); ts[s] = { attachment: k }; }
    animations[id] = { bones: tb, slots: ts };
    if (CLIPS[id].hit) animations[id].events = [{ time: CLIPS[id].hit[0], name: 'hit' }];
  }
  return { skeleton: { hash: 'hero', spine: '4.2.22', x: -215, y: 0, width: HW, height: HH }, bones, slots, skins: [{ name: 'default', attachments: att }], events: { hit: {} }, animations };
}
