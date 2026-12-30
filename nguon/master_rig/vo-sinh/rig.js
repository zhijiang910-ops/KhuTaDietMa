// MASTER RIG: xương, khớp, vùng cơ thể, giới hạn, lưới, trọng số. Không chứa động tác (hero.js) và không chứa tên ảnh của một bộ đồ cụ thể (SKIN trong skin.js).
// Nguyên tắc gốc: MỖI VÙNG CƠ THỂ CÓ MỘT TRƯỜNG BIẾN DẠNG DUY NHẤT. Mọi lớp trong vùng (da, tay áo, lòng ống, quần, băng chân) lấy trọng số từ cùng một hàm của tọa độ,
// nên hai lớp chồng nhau luôn dời cùng nhau, không thể hở hay tách. Áo mới chỉ cần khai nó thuộc vùng nào.
const HW = 420, HH = 750, RAD = Math.PI/180, GROUND = 728;
const CORE = [ // [tên, cha, gốc x y, ngọn x y, lò xo [Hz, hãm]]
  ['root', null, 215, 725, 215, 690], ['hip', 'root', 215, 500, 215, 440], ['chest', 'hip', 220, 435, 222, 300], ['head', 'chest', 222, 278, 222, 120],
  ['pony1', 'head', 165, 72, 95, 95, [2.4, .3]], ['pony2', 'pony1', 95, 95, 70, 160, [2, .26]], ['pony3', 'pony2', 70, 160, 62, 230, [1.8, .24]],
  ['clA', 'chest', 143, 322, 180, 300], ['armA1', 'clA', 143, 322, 114, 396], ['armA2', 'armA1', 114, 396, 106, 452], ['haA', 'armA2', 106, 452, 102, 505], ['wpA', 'haA', 102, 492, 182, 492],
  ['clB', 'chest', 272, 330, 245, 305], ['armB1', 'clB', 272, 330, 306, 398], ['armB2', 'armB1', 306, 398, 325, 452], ['haB', 'armB2', 325, 452, 337, 505], ['wpB', 'haB', 336, 490, 416, 490],
  ['peA', 'hip', 170, 500, 215, 480], ['thA', 'peA', 170, 500, 158, 612], ['shA', 'thA', 158, 612, 148, 690], ['ftA', 'shA', 148, 690, 148, 725],
  ['peB', 'hip', 262, 500, 215, 480], ['thB', 'peB', 262, 500, 278, 612], ['shB', 'thB', 278, 612, 287, 690], ['ftB', 'shB', 287, 690, 287, 725],
  ['skA', 'hip', 195, 440, 191, 482, [4.2, .5]], ['skA2', 'skA', 191, 482, 187, 522, [3.6, .42]], ['skA3', 'skA2', 187, 522, 183, 562, [3, .36]],
  ['skB', 'hip', 270, 440, 277, 482, [4.2, .5]], ['skB2', 'skB', 277, 482, 284, 520, [3.6, .42]], ['skB3', 'skB2', 284, 520, 291, 558, [3, .36]],
  ['pouch', 'hip', 197, 432, 182, 500, [2, .22]], ['tail', 'hip', 277, 445, 293, 492, [2.2, .22]]];
// Khớp uốn: giữa xương cha a và xương con b có n-1 xương đỡ xoay k/n góc quanh đúng tâm khớp (corrective, chỉ là xương nên Spine dùng được ngay).
// up: hướng về phía cha (điểm). in/out: góc quanh trục con mà da còn theo hẳn con / đã theo hẳn cha. min: phần góc mà phía cha vẫn phải theo (khớp cầu như vai).
const JOINTS = {
  waist: { a: 'hip', b: 'chest', n: 2, up: [215, 520], in: 24, out: 24 }, neck: { a: 'chest', b: 'head', n: 2, up: [221, 420], in: 24, end: 74 },
  shoA: { a: 'clA', b: 'armA1', n: 4, up: [205, 285], in: 24, out: 12, min: .42 }, elA: { a: 'armA1', b: 'armA2', n: 5, up: [143, 322], in: 12, out: 12 }, wrA: { a: 'armA2', b: 'haA', n: 2, up: [114, 396], in: 44, out: 16 },
  shoB: { a: 'clB', b: 'armB1', n: 4, up: [235, 285], in: 24, out: 12, min: .42 }, elB: { a: 'armB1', b: 'armB2', n: 5, up: [272, 330], in: 12, out: 12 }, wrB: { a: 'armB2', b: 'haB', n: 2, up: [306, 398], in: 44, out: 16 },
  hiA: { a: 'peA', b: 'thA', n: 4, up: [170, 420], in: 24, out: 16 }, knA: { a: 'thA', b: 'shA', n: 5, up: [170, 500], in: 10, out: 10 }, anA: { a: 'shA', b: 'ftA', n: 2, up: [158, 612], in: 30, out: 20 },
  hiB: { a: 'peB', b: 'thB', n: 4, up: [262, 420], in: 24, out: 16 }, knB: { a: 'thB', b: 'shB', n: 5, up: [262, 500], in: 10, out: 10 }, anB: { a: 'shB', b: 'ftB', n: 2, up: [278, 612], in: 30, out: 20 }
};
// Vùng cơ thể: chuỗi khớp từ gốc ra ngọn, hoặc xương cứng, hoặc chuỗi vải theo chiều cao
const REGIONS = {
  torso: { joints: ['waist', 'neck'] }, armA: { joints: ['shoA', 'elA', 'wrA'] }, armB: { joints: ['shoB', 'elB', 'wrB'] }, legA: { joints: ['hiA', 'knA', 'anA'] }, legB: { joints: ['hiB', 'knB', 'anB'] },
  hips: { rigid: 'hip' }, head: { rigid: 'head' }, footA: { rigid: 'ftA' }, footB: { rigid: 'ftB' }, weaponA: { rigid: 'wpA' }, weaponB: { rigid: 'wpB' }, pouch: { rigid: 'pouch' }, sash: { rigid: 'tail' },
  hair: { chain: ['pony1', 'pony2', 'pony3'] }, skirtA: { drape: [['hip', 432], ['skA', 470], ['skA2', 512], ['skA3', 556]] }, skirtB: { drape: [['hip', 432], ['skB', 468], ['skB2', 506], ['skB3', 544]] }
};
// Giới hạn khớp (độ). Vượt là rig tự chặn, QA báo clip nào chạm trần.
const LIMITS = { hr: [-24, 26], ch: [-24, 24], hd: [-30, 30], a1: [-145, 80], a2: [-108, 18], wa: [-45, 45], b1: [-105, 95], b2: [-128, 10], wb: [-45, 45], fa: [.96, 1.05], sa: [-20, 56], sb: [-32, 20], la: [-20, 66], lb: [-44, 20] };
const GOI_MAX = 135, CO_CHAN = [-45, 46]; // độ: gối gập tối đa; cổ chân gập mu / duỗi mũi so với cẳng chân. Cả hai chặn ngay trong IK
const BONES = CORE.map(([id, parent, x, y, tx, ty, p]) => ({ id, name: id, parent, x, y, tx, ty, phys: !!p, freq: p ? p[0] : 0, damp: p ? p[1] : 0 }));
const CB = Object.fromEntries(BONES.map(b => [b.id, b]));
for (const j in JOINTS) { const J = JOINTS[j], b = CB[J.b], i = BONES.indexOf(b); J.x = b.x; J.y = b.y; J.id = [J.a]; // chèn ngay sau xương con để góc của con đã tính xong
  for (let k = 1; k < J.n; k++) { const h = { id: `${j}_${k}`, name: `${j}_${k}`, parent: b.parent, x: b.x, y: b.y, tx: b.x + (b.tx-b.x)*.3, ty: b.y + (b.ty-b.y)*.3, phys: false, help: J.b, k: k/J.n }; BONES.splice(i+k, 0, h); J.id.push(h.id); } J.id.push(J.b); }
const BI = Object.fromEntries(BONES.map((b, i) => [b.id, i]));
// Độ "theo con" của điểm (x, y) quanh khớp: hàm của GÓC, không phải khoảng cách. Phía trong nén dần, phía ngoài giãn dần, bán kính tới tâm khớp giữ nguyên: không mất thể tích, không lật.
function follow(J, x, y) {
  const b = CB[J.b], A = (u, v) => Math.atan2(v, u), c = A(b.tx-J.x, b.ty-J.y), w = q => Math.atan2(Math.sin(q), Math.cos(q)), d = w(A(x-J.x, y-J.y) - c), up = w(A(J.up[0]-J.x, J.up[1]-J.y) - c);
  let side = d >= 0 ? (up > 0 ? up : up + TAU) : (up < 0 ? -up : TAU - up); let f = Math.abs(d); if (d >= 0 && up > 0 && d > up) { side = TAU - up; f = TAU - d; } else if (d < 0 && up < 0 && -d > -up) { side = TAU + up; f = TAU + d; }
  const i = J.in*RAD, e = J.end ? J.end*RAD : side - J.out*RAD, u = clamp((f-i)/(e-i), 0, 1), s = .8*u + .2*u*u*(3-2*u); return 1 - (1-(J.min || 0))*s;
}
function regionWeights(R, x, y) {
  if (R.rigid) return [[BI[R.rigid], 1]];
  if (R.drape) { const C = R.drape; let i = 0; while (i < C.length-1 && y > C[i+1][1]) i++; if (i === C.length-1 || y <= C[0][1]) return [[BI[C[i][0]], 1]]; const w = ease((y-C[i][1])/(C[i+1][1]-C[i][1])); return w < .004 ? [[BI[C[i][0]], 1]] : w > .996 ? [[BI[C[i+1][0]], 1]] : [[BI[C[i][0]], 1-w], [BI[C[i+1][0]], w]]; }
  const out = new Map(); let rest = 1;
  R.joints.forEach((n, q) => { const J = JOINTS[n], f = follow(J, x, y)*J.n, i = Math.min(J.n-1, Math.floor(f)), t = f-i, last = q === R.joints.length-1, add = (k, v) => { if (v > 1e-4) { if (k === J.n && !last) next += v; else { const b = BI[k === 0 && q ? JOINTS[R.joints[q-1]].b : J.id[k]]; out.set(b, (out.get(b) || 0) + v*rest); } } }; let next = 0; add(i, 1-t); add(i+1, t); rest *= next; if (last) rest = 0; });
  let p = [...out].sort((a, b) => b[1]-a[1]).slice(0, 4); const s = p.reduce((a, q) => a+q[1], 0); return p.map(q => [q[0], q[1]/s]);
}
// Lưới: ô dày 7 px quanh khớp của vùng, thưa dần ra xa; vải và tóc 11 px; mảnh cứng 4 ô
function regionMesh(L, R) {
  const js = (R.joints || []).map(n => JOINTS[n]).filter(J => J.x > L.x-30 && J.x < L.x+L.w+30 && J.y > L.y-30 && J.y < L.y+L.h+30);
  const line = (a, n, k) => { if (R.rigid) return Array.from({ length: 5 }, (_, i) => a + n*i/4); const o = [a]; while (o[o.length-1] < a+n-1e-6) { const p = o[o.length-1], near = js.length ? Math.min(...js.map(J => Math.abs(J[k]-p))) : 0; o.push(Math.min(a+n, p + (js.length ? (near < 48 ? 7 : 13) : 11))); } if (o.length > 2 && o[o.length-1]-o[o.length-2] < 4) o.splice(o.length-2, 1); return o; };
  const X = line(L.x, L.w, 'x'), Y = line(L.y, L.h, 'y'), A = alphaOf(L), id = new Map(), V = [], T = [], vert = (i, j) => { const k = j*999+i; if (!id.has(k)) { id.set(k, V.length); V.push([X[i], Y[j], (X[i]-L.x)/L.w, (Y[j]-L.y)/L.h]); } return id.get(k); };
  for (let j = 0; j < Y.length-1; j++) for (let i = 0; i < X.length-1; i++) { let hit = false; for (let y = Math.floor(Y[j]-L.y); y < Math.ceil(Y[j+1]-L.y) && !hit; y++) for (let x = Math.floor(X[i]-L.x); x < Math.ceil(X[i+1]-L.x); x++) if (A.a[y*A.w+x] > 4) { hit = true; break; }
    if (!hit) continue; const a = vert(i, j), b = vert(i+1, j), c = vert(i, j+1), d = vert(i+1, j+1); if ((i+j) % 2) T.push(a, b, c, b, d, c); else T.push(a, b, d, a, d, c); }
  L.V = V; L.T = T;
}
function bindLayer(L, region) { const R = REGIONS[region]; if (!R) throw new Error('vùng chưa khai: ' + region + ' cho lớp ' + L.n); L.region = region; regionMesh(L, R);
  if (R.chain) { L.bones = R.chain; autoWeights(L, BONES, 4); } else L.W = L.V.map(v => regionWeights(R, v[0], v[1])); return L; }
