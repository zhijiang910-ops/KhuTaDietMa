// Nhân vật mẫu tự vẽ: mèo tam thể mặc yếm, xách đèn ông sao. Mỗi bộ phận là một lớp riêng, có phần khuất.
const FUR = '#fff3df', ORG = '#f39a3d', BRN = '#6b4636', LINE = '#4a2a26', RED = '#d92f3a', GOLD = '#ffcf4a';
function demoLayers() {
  const W = 1000, H = 1200, out = [];
  const layer = (name, bones, dr, v = '') => {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.lineJoin = g.lineCap = 'round'; dr(g);
    out.push(Object.assign(cropLayer(c, name, 0, 0, 1, bones), { v }));
  };
  const body = (g, p, fill, inner, lw = 6) => { g.save(); g.fillStyle = fill; g.fill(p); g.clip(p); inner && inner(); g.restore(); g.strokeStyle = LINE; g.lineWidth = lw; g.stroke(p); };
  const el = (g, x, y, rx, ry, f, r = 0) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, rx, ry, r, 0, TAU); g.fill(); };
  const tube = (pts, ws) => { // ống mềm qua các điểm, bề rộng thay đổi
    const C = [], n = pts.length - 1, at = t => { const i = Math.min(n-1, Math.floor(t)), f = t - i, g = k => pts[clamp(k, 0, n)], z = a => { const [p0, p1, p2, p3] = [g(i-1)[a], g(i)[a], g(i+1)[a], g(i+2)[a]]; return .5*(2*p1 + (p2-p0)*f + (2*p0-5*p1+4*p2-p3)*f*f + (3*p1-p0-3*p2+p3)*f*f*f); }; return [z(0), z(1), ws[i] + (ws[i+1]-ws[i])*ease(f)]; };
    for (let i = 0; i <= 60; i++) C.push(at(n*i/60));
    const L = [], R = []; C.forEach((c, i) => { const a = C[Math.max(0, i-1)], b = C[Math.min(60, i+1)], l = Math.hypot(b[0]-a[0], b[1]-a[1]) || 1, nx = -(b[1]-a[1])/l, ny = (b[0]-a[0])/l; L.push([c[0]+nx*c[2], c[1]+ny*c[2]]); R.push([c[0]-nx*c[2], c[1]-ny*c[2]]); });
    const p = new Path2D(); L.concat(R.reverse()).forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); p.closePath();
    const cap = new Path2D(), e = C[60]; cap.arc(e[0], e[1], e[2], 0, TAU); cap.moveTo(C[0][0] + C[0][2], C[0][1]); cap.arc(C[0][0], C[0][1], C[0][2], 0, TAU); return { p, cap, C };
  };
  const limb = (g, pts, ws, fill, inner) => { const t = tube(pts, ws); g.strokeStyle = LINE; g.lineWidth = 12; g.stroke(t.p); g.stroke(t.cap); const s = new Path2D(); s.addPath(t.p); g.save(); g.fillStyle = fill; g.fill(t.p); g.fill(t.cap); const all = new Path2D(); all.addPath(t.p); all.addPath(t.cap); g.clip(all); inner && inner(t); g.restore(); };
  const vg = (g, y0, y1, a, b) => { const k = g.createLinearGradient(0, y0, 0, y1); k.addColorStop(0, a); k.addColorStop(1, b); return k; };

  layer('Đuôi', ['duoi1', 'duoi2', 'duoi3', 'duoi4'], g => limb(g, [[500, 880], [385, 935], [255, 905], [170, 790], [175, 650], [250, 575]], [34, 44, 54, 60, 54, 34], vg(g, 560, 960, '#ffb35c', ORG), t => {
    [16, 27, 38].forEach(i => { const c = t.C[i], a = t.C[i-1]; el(g, c[0], c[1], 13, 78, BRN, Math.atan2(c[1]-a[1], c[0]-a[0])); });
    const e = t.C[60]; el(g, e[0] - 8, e[1] + 6, 74, 62, FUR); g.globalAlpha = .16; g.translate(14, 34); g.strokeStyle = '#7a2a10'; g.lineWidth = 34; g.beginPath(); t.C.forEach((c, i) => g.lineTo(c[0], c[1] + c[2]*.55)); g.stroke();
  }));
  for (const [n, x, b, spot] of [['Chân trái', 440, ['chanA1', 'chanA2'], 0], ['Chân phải', 560, ['chanB1', 'chanB2'], 1]]) layer(n, b, g => {
    limb(g, [[x, 850], [x, 940], [x, 1040]], [50, 50, 45], vg(g, 850, 1100, '#f1d9bd', FUR), () => { if (spot) el(g, x + 30, 960, 44, 60, ORG); });
    const s = new Path2D(); s.ellipse(x + (spot ? 10 : -10), 1080, 72, 42, 0, 0, TAU); body(g, s, FUR, () => { el(g, x, 1122, 90, 22, '#e6c6a4'); });
    g.lineWidth = 5; for (const d of [-22, 4]) { g.beginPath(); g.moveTo(x + d + (spot ? 18 : 0), 1092); g.lineTo(x + d + (spot ? 18 : 0), 1112); g.stroke(); }
  });
  layer('Thân', ['hong', 'than', 'vatA', 'vatB'], g => {
    const p = new Path2D('M412 610 C385 690 368 780 340 905 C335 930 352 938 372 930 C400 950 425 925 455 940 C485 955 515 955 545 940 C575 925 600 950 628 930 C648 938 665 930 660 905 C632 780 615 690 588 610 C560 570 440 570 412 610Z');
    body(g, p, vg(g, 600, 940, '#ee4450', '#bd1f30'), () => {
      g.fillStyle = 'rgba(90,0,20,.22)'; g.beginPath(); g.ellipse(500, 610, 150, 74, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(660, 940); g.quadraticCurveTo(585, 800, 600, 600); g.lineTo(700, 600); g.lineTo(700, 940); g.fill();
      g.strokeStyle = GOLD; g.lineWidth = 13; g.beginPath(); g.moveTo(334, 890); g.bezierCurveTo(410, 925, 450, 900, 500, 912); g.bezierCurveTo(550, 900, 590, 925, 666, 890); g.stroke();
      g.fillStyle = GOLD; for (let i = 0; i < 5; i++) { const a = TAU*i/5 - Math.PI/2; g.beginPath(); g.ellipse(500 + 25*Math.cos(a), 785 + 25*Math.sin(a), 20, 14, a, 0, TAU); g.fill(); } el(g, 500, 785, 11, 11, '#fff3c4');
    });
  });
  for (const [n, s, b] of [['Tai trái', -1, 'taiA'], ['Tai phải', 1, 'taiB']]) layer(n, ['dau', b], g => {
    g.translate(500, 0); g.scale(s, 1);
    const p = new Path2D('M60 330 C66 240 128 132 196 92 C216 82 230 92 231 114 C234 200 224 290 198 372Z'); body(g, p, s < 0 ? ORG : BRN, () => { const q = new Path2D('M104 322 C112 250 150 176 192 142 C202 200 198 270 178 350Z'); g.fillStyle = '#ffa79d'; g.fill(q); el(g, 120, 330, 90, 42, 'rgba(80,20,10,.28)'); });
  });
  layer('Đầu', ['dau'], g => {
    const p = new Path2D('M500 222 C650 222 728 312 728 420 C728 455 748 470 752 492 C728 494 716 502 700 522 C660 588 580 606 500 606 C420 606 340 588 300 522 C284 502 272 494 248 492 C252 470 272 455 272 420 C272 312 350 222 500 222Z');
    body(g, p, vg(g, 230, 606, '#fffaf0', '#fbe6cb'), () => {
      g.fillStyle = ORG; g.beginPath(); g.moveTo(230, 180); g.lineTo(470, 190); g.bezierCurveTo(480, 290, 440, 350, 380, 352); g.bezierCurveTo(320, 354, 300, 420, 262, 430); g.fill();
      g.fillStyle = BRN; g.beginPath(); g.moveTo(780, 180); g.lineTo(560, 190); g.bezierCurveTo(545, 280, 590, 332, 650, 334); g.bezierCurveTo(700, 336, 700, 400, 740, 415); g.fill();
      g.globalAlpha = .13; g.fillStyle = '#8a2b12'; g.beginPath(); g.moveTo(240, 520); g.quadraticCurveTo(500, 620, 760, 500); g.lineTo(760, 640); g.lineTo(240, 640); g.fill(); g.globalAlpha = .28; el(g, 420, 262, 90, 20, '#fff', -.15);
      g.globalAlpha = .6; el(g, 345, 500, 36, 21, '#ff9c8f'); el(g, 655, 500, 36, 21, '#ff9c8f');
    });
    g.lineWidth = 4; g.globalAlpha = .7; for (const s of [-1, 1]) for (const d of [0, 1]) { g.beginPath(); g.moveTo(500 + s*182, 478 + d*22); g.lineTo(500 + s*232, 470 + d*32); g.stroke(); }
  });
  for (const [n, x, b] of [['Mắt trái', 408, 'matA'], ['Mắt phải', 592, 'matB']]) layer(n, [b], g => {
    el(g, x, 430, 39, 50, '#3a1f22'); g.save(); g.beginPath(); g.ellipse(x, 430, 34, 45, 0, 0, TAU); g.clip(); el(g, x, 462, 36, 34, '#c8702a'); el(g, x, 474, 24, 18, '#ffc25c'); el(g, x, 430, 17, 25, '#2a1216'); g.restore();
    el(g, x - 12, 408, 13, 16, '#fff'); el(g, x + 14, 448, 6, 7, '#fff');
  }, 'eye:open');
  const arc = (g, x, y, w, h, lw = 11) => { g.strokeStyle = LINE; g.lineWidth = lw; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y + h, x + w, y); g.stroke(); };
  for (const [n, x, b, s] of [['trái', 408, 'matA', -1], ['phải', 592, 'matB', 1]]) {
    layer('Mắt nhắm ' + n, [b], g => { arc(g, x, 440, 40, 36); g.lineWidth = 7; g.beginPath(); g.moveTo(x + s*37, 444); g.lineTo(x + s*52, 453); g.moveTo(x + s*24, 454); g.lineTo(x + s*35, 468); g.stroke(); }, 'eye:closed');
    layer('Mắt cười ' + n, [b], g => arc(g, x, 450, 42, -66, 13), 'eye:happy');
  }
  layer('Miệng', ['mieng'], g => {
    const m = new Path2D('M474 522 C478 572 522 572 526 522 C515 530 506 528 500 519 C494 528 485 530 474 522Z'); body(g, m, '#8e1f2c', () => el(g, 500, 560, 21, 14, '#ff8d88'), 5);
    g.strokeStyle = LINE; g.lineWidth = 5; g.beginPath(); g.moveTo(456, 514); g.quadraticCurveTo(478, 540, 500, 516); g.quadraticCurveTo(522, 540, 544, 514); g.moveTo(500, 500); g.lineTo(500, 516); g.stroke(); el(g, 500, 494, 16, 11, '#e8606a'); el(g, 495, 490, 5, 3, '#ffc2c0');
  });
  const nose = g => { el(g, 500, 494, 16, 11, '#e8606a'); el(g, 495, 490, 5, 3, '#ffc2c0'); g.strokeStyle = LINE; g.lineWidth = 5; g.beginPath(); g.moveTo(500, 504); g.lineTo(500, 517); g.stroke(); };
  layer('Miệng ngậm', ['mieng'], g => { nose(g); arc(g, 479, 517, 21, 24, 5); arc(g, 521, 517, 21, 24, 5); }, 'mouth:closed');
  layer('Miệng cười to', ['mieng'], g => { const m = new Path2D('M452 518 C462 512 480 522 500 518 C520 522 538 512 548 518 C546 580 520 594 500 594 C480 594 454 580 452 518Z'); body(g, m, '#8e1f2c', () => { el(g, 500, 586, 34, 24, '#ff8d88'); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(462, 514); g.lineTo(484, 516); g.lineTo(474, 536); g.moveTo(516, 516); g.lineTo(538, 514); g.lineTo(526, 536); g.fill(); }, 5); nose(g); }, 'mouth:joy');
  layer('Miệng nghiến', ['mieng'], g => { const m = new Path2D('M456 530 C470 516 530 516 544 530 C552 544 548 562 536 566 C512 558 488 558 464 566 C452 562 448 544 456 530Z'); body(g, m, '#fff', () => { g.strokeStyle = LINE; g.lineWidth = 4; g.beginPath(); for (const x of [478, 500, 522]) { g.moveTo(x, 510); g.lineTo(x, 572); } g.moveTo(446, 544); g.quadraticCurveTo(500, 534, 554, 544); g.stroke(); }, 5); nose(g); }, 'mouth:pain');
  layer('Mái tóc', ['toc'], g => { const p = new Path2D('M440 262 C430 215 455 176 478 142 C484 172 494 184 502 190 C510 160 530 144 556 134 C546 170 566 210 556 262 C535 292 520 274 505 312 C486 276 462 296 440 262Z'); body(g, p, vg(g, 140, 310, '#fffaf0', '#f8dfc0')); });
  layer('Đèn ông sao', ['den1', 'den2', 'den3'], g => {
    g.strokeStyle = LINE; g.lineWidth = 6; g.beginPath(); g.moveTo(790, 690); g.lineTo(790, 800); g.stroke();
    g.strokeStyle = '#e4502f'; g.lineWidth = 6; for (const d of [-12, 0, 12]) { g.beginPath(); g.moveTo(790 + d*.4, 945); g.lineTo(790 + d, 1040); g.stroke(); }
    const ring = new Path2D(); ring.arc(790, 885, 98, 0, TAU); g.strokeStyle = LINE; g.lineWidth = 16; g.stroke(ring); g.strokeStyle = '#ff8a3c'; g.lineWidth = 7; g.stroke(ring);
    const st = new Path2D(); for (let i = 0; i < 10; i++) { const a = TAU*i/10 - Math.PI/2, r = i % 2 ? 42 : 94; st[i ? 'lineTo' : 'moveTo'](790 + r*Math.cos(a), 885 + r*Math.sin(a)); } st.closePath();
    const k = g.createRadialGradient(790, 885, 6, 790, 885, 92); k.addColorStop(0, '#fffbd0'); k.addColorStop(.45, GOLD); k.addColorStop(1, '#f0432f');
    body(g, st, k, () => { g.strokeStyle = 'rgba(140,20,10,.45)'; g.lineWidth = 3; for (let i = 0; i < 10; i++) { const a = TAU*i/10 - Math.PI/2; g.beginPath(); g.moveTo(790, 885); g.lineTo(790 + 95*Math.cos(a), 885 + 95*Math.sin(a)); g.stroke(); } });
    const c = new Path2D(); c.arc(790, 947, 11, 0, TAU); body(g, c, GOLD, null, 4);
  });
  layer('Tay phải', ['tayB1', 'tayB2'], g => limb(g, [[582, 672], [640, 706], [715, 712], [788, 692]], [32, 33, 32, 37], vg(g, 650, 750, FUR, '#f3d6b4'), () => { el(g, 640, 706, 40, 50, ORG, .4); g.strokeStyle = LINE; g.lineWidth = 5; for (const d of [-10, 8]) { g.beginPath(); g.moveTo(806, 692 + d); g.lineTo(828, 690 + d); g.stroke(); } }));
  layer('Tay trái', ['tayA1', 'tayA2'], g => limb(g, [[418, 672], [360, 728], [308, 780], [258, 826]], [32, 33, 32, 38], vg(g, 650, 860, FUR, '#f3d6b4'), () => { el(g, 254, 832, 15, 13, '#ff9c9a'); for (const [x, y] of [[232, 822], [240, 808], [258, 804]]) el(g, x, y, 6, 6, '#ff9c9a'); }));
  layer('Khăn', ['than', 'khan'], g => {
    limb(g, [[545, 612], [590, 665], [618, 760]], [20, 30, 25], vg(g, 610, 780, '#3aa7d8', '#1d77ac'), () => { g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.moveTo(570, 752); g.lineTo(660, 728); g.stroke(); });
    const p = new Path2D('M388 588 C420 618 580 618 612 588 C634 610 626 640 604 652 C550 678 450 678 396 652 C374 640 366 610 388 588Z'); body(g, p, vg(g, 580, 670, '#2b8fc4', '#4fbbe8')); const k = new Path2D(); k.ellipse(552, 640, 27, 23, .3, 0, TAU); body(g, k, '#6accf0');
  });
  return out;
}
const bone = (id, name, parent, x, y, tx, ty, role = 'free', ph) => ({ id, name, parent, x, y, tx, ty, role, phys: !!ph, freq: ph ? ph[0] : 1.8, damp: ph ? ph[1] : .28, grav: ph ? ph[2] || 0 : 0 });
const demoBones = () => [
  bone('goc0', 'Gốc', null, 500, 1120, 500, 1050, 'root'), bone('hong', 'Hông', 'goc0', 500, 880, 500, 800, 'hip'), bone('than', 'Thân', 'hong', 500, 800, 500, 625, 'spine'),
  bone('dau', 'Đầu', 'than', 500, 600, 500, 300, 'head'), bone('taiA', 'Tai trái', 'dau', 365, 275, 300, 110, 'earA', [3.2, .3]), bone('taiB', 'Tai phải', 'dau', 635, 275, 700, 110, 'earB', [3.2, .3]),
  bone('toc', 'Tóc', 'dau', 500, 285, 508, 150, 'hair', [2.6, .22]), bone('matA', 'Mắt trái', 'dau', 408, 440, 408, 390, 'eyeA'), bone('matB', 'Mắt phải', 'dau', 592, 440, 592, 390, 'eyeB'), bone('mieng', 'Miệng', 'dau', 500, 512, 500, 550, 'mouth'),
  bone('khan', 'Đuôi khăn', 'than', 560, 640, 618, 780, 'free', [2, .2, .5]), bone('vatA', 'Vạt áo trái', 'hong', 430, 820, 360, 925, 'free', [2.4, .25]), bone('vatB', 'Vạt áo phải', 'hong', 570, 820, 640, 925, 'free', [2.4, .25]),
  bone('tayA1', 'Bắp tay trái', 'than', 418, 672, 338, 750, 'armA1'), bone('tayA2', 'Cẳng tay trái', 'tayA1', 338, 750, 250, 832, 'armA2'),
  bone('tayB1', 'Bắp tay phải', 'than', 582, 672, 680, 712, 'armB1'), bone('tayB2', 'Cẳng tay phải', 'tayB1', 680, 712, 795, 692, 'armB2'),
  bone('den1', 'Dây đèn', 'tayB2', 790, 692, 790, 790, 'free', [1.3, .16, 1]), bone('den2', 'Đèn', 'den1', 790, 790, 790, 945, 'free', [1.7, .16, .8]), bone('den3', 'Tua đèn', 'den2', 790, 945, 790, 1040, 'free', [2.2, .16, .7]),
  bone('chanA1', 'Đùi trái', 'goc0', 440, 880, 440, 1000, 'legA'), bone('chanA2', 'Cẳng chân trái', 'chanA1', 440, 1000, 440, 1095, 'footA'), bone('chanB1', 'Đùi phải', 'goc0', 560, 880, 560, 1000, 'legB'), bone('chanB2', 'Cẳng chân phải', 'chanB1', 560, 1000, 560, 1095, 'footB'),
  bone('duoi1', 'Đuôi 1', 'hong', 470, 895, 340, 930, 'tail', [2.4, .3]), bone('duoi2', 'Đuôi 2', 'duoi1', 340, 930, 210, 860, 'tail', [2, .26]), bone('duoi3', 'Đuôi 3', 'duoi2', 210, 860, 165, 720, 'tail', [1.7, .22]), bone('duoi4', 'Đuôi 4', 'duoi3', 165, 720, 250, 575, 'tail', [1.5, .2])
];
function templateBones(x, y, w, h) { // khung người chuẩn, kéo giãn theo khung hình
  const X = v => x + w*v, Y = v => y + h*v, b = (id, n, p, a, c, d, e, r) => bone(id, n, p, X(a), Y(c), X(d), Y(e), r);
  return [b('goc0', 'Gốc', null, .5, .99, .5, .94, 'root'), b('hong', 'Hông', 'goc0', .5, .68, .5, .6, 'hip'), b('than', 'Thân', 'hong', .5, .6, .5, .44, 'spine'), b('dau', 'Đầu', 'than', .5, .42, .5, .08, 'head'),
    b('tayA1', 'Bắp tay trái', 'than', .38, .47, .27, .56, 'armA1'), b('tayA2', 'Cẳng tay trái', 'tayA1', .27, .56, .16, .65, 'armA2'), b('tayB1', 'Bắp tay phải', 'than', .62, .47, .73, .56, 'armB1'), b('tayB2', 'Cẳng tay phải', 'tayB1', .73, .56, .84, .65, 'armB2'),
    b('chanA1', 'Đùi trái', 'goc0', .42, .7, .42, .84, 'legA'), b('chanA2', 'Cẳng chân trái', 'chanA1', .42, .84, .42, .97, 'footA'), b('chanB1', 'Đùi phải', 'goc0', .58, .7, .58, .84, 'legB'), b('chanB2', 'Cẳng chân phải', 'chanB1', .58, .84, .58, .97, 'footB')];
}
function namedBones(L, B) { // thêm xương mắt, miệng, tai, tóc, đuôi dựa vào tên lớp
  const head = B.find(b => b.role === 'head'), hip = B.find(b => b.role === 'hip'), mid = l => [l.x + l.w/2, l.y + l.h/2], avg = (a, k) => a.reduce((s, l) => s + mid(l)[k], 0)/a.length;
  const has = r => L.filter(l => !l.v && r.test(plain(l.name))), eyes = L.filter(l => l.v === 'eye:open'), mo = L.filter(l => /^mouth/.test(l.v));
  if (eyes.length) { const c = (Math.min(...eyes.map(l => l.x)) + Math.max(...eyes.map(l => l.x + l.w)))/2; for (const [id, n, r, s] of [['matA', 'Mắt trái', 'eyeA', eyes.filter(l => mid(l)[0] < c)], ['matB', 'Mắt phải', 'eyeB', eyes.filter(l => mid(l)[0] >= c)]]) if (s.length) { const x = avg(s, 0), y = avg(s, 1); B.push(bone(id, n, 'dau', x, y, x, y - Math.max(...s.map(l => l.h))*.45, r)); } }
  if (mo.length) { const x = avg(mo, 0), y = Math.min(...mo.map(l => l.y)); B.push(bone('mieng', 'Miệng', 'dau', x, y, x, y + Math.max(...mo.map(l => l.h))*.7, 'mouth')); }
  has(/\b(ears?|horn|tai|sung)\b/).slice(0, 4).forEach((l, i) => { const [x] = mid(l), left = x < head.x; B.push(bone('tai' + i, l.name.slice(0, 40), 'dau', x + (left ? .2 : -.2)*l.w, l.y + l.h*.85, x + (left ? -.2 : .2)*l.w, l.y + l.h*.1, left ? 'earA' : 'earB', [3.2, .3])); });
  has(/\b(hair|crest|mane|toc|bom)\b/).slice(0, 3).forEach((l, i) => { const [x] = mid(l); B.push(bone('toc' + i, l.name.slice(0, 40), 'dau', x, l.y + l.h*.85, x, l.y + l.h*.1, 'hair', [2.6, .24])); });
  has(/\b(tail|duoi)\b/).slice(0, 1).forEach(l => { const [x, y] = mid(l), s = x < hip.x ? -1 : 1; B.push(bone('duoi1', 'Đuôi 1', 'hong', x - s*l.w*.42, y + l.h*.25, x, y + l.h*.15, 'tail', [2.2, .28]), bone('duoi2', 'Đuôi 2', 'duoi1', x, y + l.h*.15, x + s*l.w*.35, y - l.h*.35, 'tail', [1.8, .24])); });
  return B;
}
function cropLayer(c, name, ox, oy, k, bones) { // cắt phần trong suốt thừa
  const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data; let a = w, b = h, e = -1, f = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y*w+x)*4+3] > 4) { if (x < a) a = x; if (x > e) e = x; if (y < b) b = y; if (y > f) f = y; }
  if (e < 0) return null;
  a = Math.max(0, a-2); b = Math.max(0, b-2); e = Math.min(w-1, e+2); f = Math.min(h-1, f+2);
  const o = document.createElement('canvas'), s = Math.min(1, 1024 / Math.max(e-a+1, f-b+1)); o.width = Math.max(1, Math.round((e-a+1)*s)); o.height = Math.max(1, Math.round((f-b+1)*s));
  o.getContext('2d').drawImage(c, a, b, e-a+1, f-b+1, 0, 0, o.width, o.height);
  return { name, img: o, x: ox + a*k, y: oy + b*k, w: (e-a+1)*k, h: (f-b+1)*k, bones: bones || [], on: true };
}
