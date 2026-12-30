// Engine: lưới, trọng số, xương, lò xo, bake. Không đụng tới DOM trừ canvas ảnh của lớp.
const TAU = Math.PI * 2, D = Math.PI / 180;
const I6 = () => [1, 0, 0, 1, 0, 0];
const mul = (m, n) => [m[0]*n[0]+m[2]*n[1], m[1]*n[0]+m[3]*n[1], m[0]*n[2]+m[2]*n[3], m[1]*n[2]+m[3]*n[3], m[0]*n[4]+m[2]*n[5]+m[4], m[1]*n[4]+m[3]*n[5]+m[5]];
const ap = (m, x, y) => [m[0]*x+m[2]*y+m[4], m[1]*x+m[3]*y+m[5]];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const segDist = (x, y, b) => {
  const dx = b.tx - b.x, dy = b.ty - b.y, l = dx*dx + dy*dy || 1;
  const t = clamp(((x - b.x)*dx + (y - b.y)*dy) / l, 0, 1);
  return Math.hypot(x - b.x - dx*t, y - b.y - dy*t);
};

// ---------- Xương ----------
const isUnder = (bones, id, anc) => { for (let b = bones.find(q => q.id === id); b; b = bones.find(q => q.id === b.parent)) if (b.id === anc) return true; return false; };
function sortBones(bones) { // cha luôn đứng trước con
  const out = [], seen = new Set();
  const go = p => bones.filter(b => (b.parent || null) === p && !seen.has(b.id)).forEach(b => { seen.add(b.id); out.push(b); go(b.id); });
  go(null); bones.forEach(b => { if (!seen.has(b.id)) { b.parent = null; seen.add(b.id); out.push(b); go(b.id); } });
  return out;
}

// ---------- Lưới + trọng số ----------
function alphaOf(L) {
  if (L._a) return L._a;
  const c = L.img, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, a = new Uint8Array(c.width * c.height);
  for (let i = 0; i < a.length; i++) a[i] = d[i*4+3];
  return L._a = { a, w: c.width, h: c.height };
}
function opaqueAt(L, x, y) {
  const A = alphaOf(L), u = Math.floor((x - L.x) / L.w * A.w), v = Math.floor((y - L.y) / L.h * A.h);
  return u >= 0 && v >= 0 && u < A.w && v < A.h && A.a[v*A.w+u] > 20;
}
function buildMesh(L, dens) {
  const A = alphaOf(L), step = Math.max(L.w, L.h, 60) / dens;
  const nx = clamp(Math.round(L.w / step), 2, 44), ny = clamp(Math.round(L.h / step), 2, 44);
  const id = new Map(), V = [], T = [];
  const vert = (i, j) => { const k = j*(nx+1)+i; if (!id.has(k)) { id.set(k, V.length); V.push([L.x + L.w*i/nx, L.y + L.h*j/ny, i/nx, j/ny]); } return id.get(k); };
  const st = Math.max(1, Math.floor(Math.min(A.w, A.h) / 200));
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let hit = false;
    const x0 = Math.floor(A.w*i/nx), x1 = Math.ceil(A.w*(i+1)/nx), y0 = Math.floor(A.h*j/ny), y1 = Math.ceil(A.h*(j+1)/ny);
    for (let y = y0; y < y1 && !hit; y += st) for (let x = x0; x < x1; x += st) if (A.a[y*A.w+x] > 4) { hit = true; break; }
    if (!hit) continue;
    const a = vert(i, j), b = vert(i+1, j), c = vert(i, j+1), d = vert(i+1, j+1);
    if ((i + j) % 2) T.push(a, b, c, b, d, c); else T.push(a, b, d, a, d, c);
  }
  L.V = V; L.T = T;
}
function autoWeights(L, bones, soft) {
  const idx = L.bones.map(id => bones.findIndex(b => b.id === id)).filter(i => i >= 0);
  const use = idx.length ? idx : [0], n = L.V.length, m = use.length;
  let W = L.V.map(v => {
    const w = use.map(i => 1 / Math.pow(segDist(v[0], v[1], bones[i]) + 4, 5)), s = w.reduce((a, b) => a + b, 0);
    return w.map(q => q / s);
  });
  if (m > 1) { // làm mượt theo hàng xóm để khớp gập mềm
    const nb = Array.from({ length: n }, () => new Set());
    for (let i = 0; i < L.T.length; i += 3) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a !== b) nb[L.T[i+a]].add(L.T[i+b]);
    for (let it = 0; it < soft; it++) W = W.map((w, i) => {
      const N = [...nb[i]]; if (!N.length) return w;
      return w.map((q, k) => q*.5 + .5*N.reduce((s, j) => s + W[j][k], 0)/N.length);
    });
  }
  L.W = W.map(w => {
    let p = w.map((q, k) => [use[k], q]).sort((a, b) => b[1] - a[1]).slice(0, 4).filter(q => q[1] > .01);
    const s = p.reduce((a, q) => a + q[1], 0); return p.map(q => [q[0], q[1] / s]);
  });
}
function guessBones(L, bones, many) {
  if (L.v) { const f = bones.filter(b => L.v[0] === 'e' ? /^eye/.test(b.role) : b.role === 'mouth'); if (f.length) return [f.sort((a, b) => Math.abs(a.x - L.x - L.w/2) - Math.abs(b.x - L.x - L.w/2))[0].id]; } // xương nào nằm phần lớn trong hình của lớp thì điều khiển lớp đó
  if (many) { // tên lớp nói rõ bộ phận thì tin tên, còn lại không cho mắt, miệng, đuôi kéo nhầm lớp khác
    const n = plain(L.name), cx = L.x + L.w/2, side = (A, B) => { const f = r => bones.filter(b => r.test(b.role)), d = q => q.length ? Math.min(...q.map(b => Math.abs((b.x + b.tx)/2 - cx))) : 1e9, a = f(A), b = f(B); return (d(a) <= d(b) ? a : b).map(q => q.id); };
    let r = /\b(tail|duoi)\b/.test(n) && !/\bkhan\b/.test(n) ? bones.filter(b => b.role === 'tail').map(b => b.id) : /\b(arm|hand|tay)\b/.test(n) ? side(/^armA/, /^armB/) : /\b(leg|foot|chan)\b/.test(n) ? side(/^(legA|footA)/, /^(legB|footB)/) : [];
    if (r.length) return r;
    bones = bones.filter(b => !/^(eye|mouth|tail)/.test(b.role));
  }
  const sc = bones.map(b => { let n = 0; for (let i = 1; i < 10; i++) if (opaqueAt(L, b.x + (b.tx-b.x)*i/10, b.y + (b.ty-b.y)*i/10)) n++; return n / 9; });
  let r = bones.filter((b, i) => sc[i] >= .45 && b.role !== 'root');
  if (!r.length) { const cx = L.x + L.w/2, cy = L.y + L.h/2; r = bones.filter(b => b.role !== 'root').sort((a, b) => segDist(cx, cy, a) - segDist(cx, cy, b)).slice(0, 1); }
  if (many && r.some(b => b.role === 'hip')) r = r.filter(b => !/^(leg|foot)/.test(b.role)); // chân đã có lớp riêng
  return r.map(b => b.id);
}

// ---------- Lớp thay thế: L.v = 'eye:closed', 'mouth:joy'... Lớp không có v thì luôn hiện ----------
const VARS = { '': 'Luôn hiện', 'eye:open': 'Mắt mở', 'eye:closed': 'Mắt nhắm', 'eye:happy': 'Mắt cười', 'mouth:open': 'Miệng mở', 'mouth:closed': 'Miệng ngậm', 'mouth:joy': 'Miệng cười to', 'mouth:pain': 'Miệng nghiến' };
const CHAIN = { eye: { open: ['open'], closed: ['closed', 'happy', 'open'], happy: ['happy', 'closed', 'open'] }, mouth: { open: ['open', 'joy', 'closed'], closed: ['closed', 'open', 'joy'], joy: ['joy', 'open', 'closed'], pain: ['pain', 'closed', 'open'] } };
const EXPR = { auto: ['Theo chuyển động'], normal: ['Bình thường', 'open', 'closed'], closed: ['Nhắm mắt', 'closed', 'closed'], happy: ['Vui', 'happy', 'joy'], pain: ['Đau', 'closed', 'pain'] };
function pickFace(P, eye, mouth) { // thiếu hình thì lùi về hình gần nhất
  const has = k => P.layers.some(L => L.on && L.v === k), g = (n, s) => CHAIN[n][s].find(q => has(n + ':' + q)) || 'open';
  return { eye: g('eye', eye), mouth: g('mouth', mouth) };
}
const shown = (L, face) => { if (!L.v) return true; const [g, s] = L.v.split(':'); return face[g] === s; };
const plain = s => s.replace(/đ/gi, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ');
function guessVar(name) { // đoán từ tên lớp, tiếng Việt hoặc tiếng Anh
  const n = plain(name), h = r => r.test(n);
  if (h(/\b(mouth|mieng)\b/)) return 'mouth:' + (h(/\b(joy|happy|laugh|vui|cuoi)\b/) ? 'joy' : h(/\b(pain|hurt|dau|nghien)\b/) ? 'pain' : h(/\b(closed?|dong|ngam)\b/) ? 'closed' : 'open');
  if (h(/\b(eyes?|lid|pupil|iris|mat|con nguoi|trong)\b/)) return 'eye:' + (h(/\b(happy|joy|vui|cuoi)\b/) ? 'happy' : h(/\b(closed?|nham|dong)\b/) ? 'closed' : 'open');
  return '';
}

// ---------- Chuyển động: p chạy 0..1, luôn khép vòng ----------
const S = (p, k = 1, o = 0) => Math.sin(TAU * (p*k - o));
const bump = (p, c, w) => { let d = Math.abs(p - c); d = Math.min(d, 1 - d); return d < w ? .5 + .5*Math.cos(Math.PI*d/w) : 0; };
const hold = (p, a, b, c, d) => ease((p-a)/(b-a)) * (1 - ease((p-c)/(d-c)));
const blink = (q, v) => { q.eyeA.sy = q.eyeB.sy = Math.max(.07, 1 - v); };
const look = (q, x, y) => { for (const k of ['eyeA', 'eyeB', 'mouth']) { q[k].x += x; q[k].y += y; } q.hair.x += x*.35; };
const ANIMS = {
  idle: { name: 'Đứng thở', T: 4, f(p, q) {
    const b = S(p, 2), h = S(p, 2, .1);
    q.hip.y = 4*b; q.spine.sy = 1 - .014*b; q.spine.sx = 1 + .010*b; q.spine.r = 1.2*S(p);
    q.head.r = 3*S(p, 1, .12); q.head.y = 3*h;
    q.armA1.r = 5*S(p, 2, .15) - 2; q.armA2.r = 6*S(p, 2, .25); q.armB1.r = -4*S(p, 2, .15); q.armB2.r = -5*S(p, 2, .27);
    look(q, 9*S(p, 1, .1), 2*h); blink(q, Math.max(bump(p, .3, .035), bump(p, .38, .03), bump(p, .82, .035)));
    q.m = p > .45 && p < .8 ? 'open' : 'closed'; q.earA.r = -16*bump(p, .6, .035) - 10*bump(p, .67, .03); q.earB.r = 14*bump(p, .12, .035); q.tail = [13, 1];
  } },
  wave: { name: 'Vẫy tay', T: 3, f(p, q) {
    const e = hold(p, .02, .2, .82, .98), w = S(p, 5) * e;
    q.armA1.r = 36*e - 8*bump(p, .04, .06) + 3*w; q.armA2.r = 62*e + 22*w;
    q.spine.r = 3*e + .8*w; q.head.r = -7*e + 1.5*w; q.hip.y = 4*S(p, 2); q.hip.x = 6*e;
    q.armB1.r = 6*e; look(q, -8*e, -3*e); blink(q, .78*hold(p, .22, .3, .72, .8)); q.eye = 'happy'; q.m = e > .5 ? 'joy' : 'closed'; q.mouth.sy = 1 + .08*S(p, 5)*e; q.tail = [20, 2];
  } },
  walk: { name: 'Đi bộ', T: 1.1, f(p, q) {
    const s = S(p), c = S(p, 1, -.25);
    q.legA.r = 13*s; q.legA.y = -34*Math.max(0, c); q.footA.r = -9*s; q.legB.r = 13*s; q.legB.y = -34*Math.max(0, -c); q.footB.r = -9*s;
    q.hip.y = -9*Math.abs(c) + 4; q.hip.r = 3*c; q.hip.x = -7*c; q.spine.r = -4*c; q.head.r = 3.5*S(p, 1, -.15); q.head.y = 4*S(p, 2, .1);
    q.armA1.r = 20*s; q.armA2.r = 12*S(p, 1, .1); q.armB1.r = 9*s; q.armB2.r = 7*S(p, 1, .1); look(q, 0, 2*S(p, 2)); q.tail = [15, 1];
  } },
  jump: { name: 'Nhảy', T: 1.7, f(p, q) {
    const cr = hold(p, .02, .18, .22, .27), a = clamp((p-.25)/.38, 0, 1), air = 4*a*(1-a), ld = bump(p, .69, .075), up = hold(p, .22, .32, .55, .7);
    q.root.y = -210*air; const sq = .13*cr + .15*ld - .07*hold(p, .23, .28, .32, .44);
    q.root.sy = 1 - sq; q.root.sx = 1 + sq*.7; q.hip.y = 14*(cr + ld); q.head.y = 10*(cr + ld) - 6*up; q.spine.r = 2*S(p);
    q.armA1.r = 48*up - 18*cr; q.armA2.r = 34*up; q.armB1.r = -38*up + 14*cr; q.armB2.r = -18*up;
    q.legA.r = 12*up; q.legB.r = -12*up; q.footA.r = 16*up; q.footB.r = -16*up; q.legA.y = q.legB.y = -14*up;
    q.earA.r = 8*cr; q.earB.r = -8*cr; blink(q, .9*Math.max(ld, .6*cr)); q.m = ld > .3 ? 'pain' : up > .3 ? 'joy' : 'closed'; q.mouth.sy = 1 + .15*up; q.tail = [8, 1];
  } },
  dance: { name: 'Nhún nhảy', T: 1.8, f(p, q) {
    const s = S(p), b = Math.abs(S(p, 1, .25));
    q.hip.x = 20*s; q.hip.y = 12*b; q.hip.r = 5*s; q.spine.r = -8*s; q.spine.sy = 1 - .03*b; q.head.r = 8*S(p, 1, .08); q.head.y = 6*b;
    q.armA1.r = 48 + 26*s; q.armA2.r = 24*S(p, 2, .1); q.armB1.r = -16 + 16*s; q.armB2.r = -10*S(p, 2, .1);
    q.legA.sy = q.legB.sy = 1 - .05*b; q.footA.r = 5*s; q.footB.r = 5*s;
    look(q, 10*s, 0); blink(q, .9*hold(p, .48, .54, .92, .98)); q.eye = 'happy'; q.m = 'joy'; q.mouth.sy = 1 + .08*b; q.tail = [24, 2];
  } },
  none: { name: 'Đứng yên', T: 1, f() {} }
};
const ROLES = { free: 'Không có (chỉ đung đưa)', root: 'Gốc (mặt đất)', hip: 'Hông', spine: 'Thân', head: 'Đầu', eyeA: 'Mắt trái', eyeB: 'Mắt phải', mouth: 'Miệng', earA: 'Tai trái', earB: 'Tai phải', hair: 'Tóc', armA1: 'Bắp tay trái', armA2: 'Cẳng tay trái', armB1: 'Bắp tay phải', armB2: 'Cẳng tay phải', legA: 'Đùi trái', footA: 'Cẳng chân trái', legB: 'Đùi phải', footB: 'Cẳng chân phải', tail: 'Đuôi' };
function poseAt(anim, p, amp) {
  const q = {}; for (const k in ROLES) if (k !== 'tail') q[k] = { r: 0, x: 0, y: 0, sx: 1, sy: 1 };
  q.tail = [0, 1]; q.m = 'open'; q.eye = 'closed'; ANIMS[anim].f(p, q);
  for (const k in q) if (typeof q[k] === 'object' && k !== 'tail') { const o = q[k]; o.r *= amp; o.x *= amp; o.y *= amp; if (!/eye/.test(k)) { o.sx = 1 + (o.sx-1)*amp; o.sy = 1 + (o.sy-1)*amp; } }
  q.tail = [q.tail[0]*amp, q.tail[1]]; return q;
}

// ---------- Mô phỏng ----------
const ZERO = { r: 0, x: 0, y: 0, sx: 1, sy: 1 };
class Sim {
  constructor(P) { this.P = P; this.reset(); }
  reset() { this.test = this.test || null; this.st = {}; this.off = {}; this.grab = null; this.M = []; this.loc = []; }
  step(anim, p, dt, wind = 0, time = 0) {
    const B = this.P.bones, u = this.P.H / 1200, q = poseAt(anim, p, this.P.amp), rot = [], ix = {};
    const ex = EXPR[this.P.expr] || EXPR.auto, eye = ex[1] || (q.eyeA.sy < .45 ? q.eye : 'open');
    this.face = pickFace(this.P, eye, ex[2] || q.m); if (this.face.eye !== 'open' || (ex[1] && eye === 'open')) q.eyeA.sy = q.eyeB.sy = 1; else if (ex[1]) q.eyeA.sy = q.eyeB.sy = .1;
    this.M.length = this.loc.length = B.length; B.forEach((b, i) => ix[b.id] = i);
    B.forEach((b, i) => {
      const pi = b.parent ? ix[b.parent] : -1, PM = pi < 0 ? I6() : this.M[pi], pr = pi < 0 ? 0 : rot[pi];
      let a = b.role === 'tail' ? null : (b.role === 'free' ? ZERO : q[b.role]) || ZERO;
      if (!a) { let d = 0; for (let k = B[pi]; k && k.role === 'tail'; k = B[ix[k.parent]]) d++; a = { ...ZERO, r: q.tail[0] * .6 * (.45 + .3*d) * S(p, q.tail[1], .13*d) }; }
      let r = a.r * D; if (this.test && this.test.ids.includes(b.id)) r += this.test.a * D; const phi = Math.atan2(b.ty - b.y, b.tx - b.x), hx = b.x + a.x*u, hy = b.y + a.y*u, H = ap(PM, hx, hy);
      let o = this.off[b.id] || 0;
      if (this.grab && this.grab.id === b.id) { let w = Math.atan2(this.grab.y - H[1], this.grab.x - H[0]) - phi - pr - r; w = Math.atan2(Math.sin(w), Math.cos(w)); o += (w - o) * (1 - Math.exp(-22*dt)); }
      else o *= Math.exp(-7*dt);
      this.off[b.id] = Math.abs(o) < 1e-5 ? 0 : o; r += o;
      let world = pr + r;
      if (b.phys) {
        const s = this.st[b.id] || (this.st[b.id] = { a: world, v: 0, x: H[0], y: H[1], vx: 0, vy: 0 });
        const target = (b.grav ? pr*(1 - b.grav) : pr) + r;
        if (dt > 0) {
          const vx = (H[0]-s.x)/dt, vy = (H[1]-s.y)/dt, lim = 26000*u; let ax = clamp((vx-s.vx)/dt, -lim, lim), ay = clamp((vy-s.vy)/dt, -lim, lim);
          s.x = H[0]; s.y = H[1]; s.vx = vx; s.vy = vy;
          const L = Math.max(40*u, Math.hypot(b.tx-b.x, b.ty-b.y)), an = phi + s.a, w0 = TAU * b.freq;
          let al = -w0*w0*(s.a - target) - 2*b.damp*w0*s.v - .35*(Math.cos(an)*ay - Math.sin(an)*ax)/L;
          if (wind) al += wind * w0*w0 * .16 * (.6 + Math.sin(time*2.1 + b.x*.01) + .5*Math.sin(time*5.3 + b.y*.013)) * -Math.sin(an);
          s.v = clamp(s.v + al*dt, -40, 40); s.a += s.v*dt;
          const e = clamp(s.a - target, -1.1, 1.1); if (e !== s.a - target) { s.a = target + e; s.v *= .5; }
        }
        world = s.a; r = world - pr;
      }
      const c = Math.cos(r), n = Math.sin(r), m = [c*a.sx, n*a.sx, -n*a.sy, c*a.sy, 0, 0];
      m[4] = hx - m[0]*b.x - m[2]*b.y; m[5] = hy - m[1]*b.x - m[3]*b.y;
      this.M[i] = mul(PM, m); rot[i] = world; this.loc[i] = { r, x: a.x*u, y: a.y*u, sx: a.sx, sy: a.sy };
    });
  }
  static bake(P, anim, fps) { // chạy lò xo tới khi ổn định rồi lấy đúng một vòng khép kín
    const s = new Sim(P), T = ANIMS[anim].T / P.speed, n = Math.max(4, Math.round(T*fps)), sub = Math.max(1, Math.ceil(T/n*120)), dt = T/n/sub, F = [];
    const warm = Math.max(3, Math.ceil(5/T));
    for (let c = 0; c <= warm; c++) for (let i = 0; i < n; i++) {
      for (let k = 1; k <= sub; k++) s.step(anim, ((i + k/sub)/n) % 1, dt);
      if (c === warm) F[(i+1) % n] = { M: s.M.map(m => m.slice()), loc: s.loc.map(l => ({ ...l })), face: s.face };
    }
    return { F, T, n };
  }
}
function skin(L, M, out) {
  for (let i = 0; i < L.V.length; i++) {
    const v = L.V[i], W = L.W[i]; let x = 0, y = 0;
    for (const [b, w] of W) { const m = M[b]; x += w*(m[0]*v[0]+m[2]*v[1]+m[4]); y += w*(m[1]*v[0]+m[3]*v[1]+m[5]); }
    out[i*2] = x; out[i*2+1] = y;
  }
  return out;
}

// ---------- Xuất Spine 4.2 ----------
const rd = v => +v.toFixed(4);
function packAtlas(layers, name) {
  const it = layers.map((L, i) => ({ L, i, n: 'lop' + i, w: L.img.width, h: L.img.height })).sort((a, b) => b.h - a.h);
  let W = 512; const area = it.reduce((s, r) => s + (r.w+4)*(r.h+4), 0); while (W*W < area*1.15 || it.some(r => r.w + 4 > W)) W *= 2;
  let x = 2, y = 2, row = 0; for (const r of it) { if (x + r.w + 2 > W) { x = 2; y += row + 2; row = 0; } r.x = x; r.y = y; x += r.w + 2; row = Math.max(row, r.h); }
  let H = 64; while (H < y + row + 2) H *= 2;
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); it.forEach(r => g.drawImage(r.L.img, r.x, r.y));
  return { canvas: c, text: `${name}.png\nsize:${W},${H}\nfilter:Linear,Linear\n` + it.map(r => `${r.n}\nbounds:${r.x},${r.y},${r.w},${r.h}\n`).join('') };
}
function toSpine(P, layers, anims) {
  const B = P.bones, O = [P.bones[0].x, P.bones[0].y], by = id => B.find(b => b.id === id);
  const bones = [{ name: 'goc' }, ...B.map(b => { const p = b.parent ? by(b.parent) : { x: O[0], y: O[1] }; return { name: b.id, parent: b.parent || 'goc', x: rd(b.x-p.x), y: rd(p.y-b.y) }; })];
  const slots = [], att = {}, base = pickFace(P, 'open', 'closed');
  layers.forEach((L, i) => {
    const n = 'lop' + i; slots.push({ name: n, bone: 'goc', ...(shown(L, base) ? { attachment: n } : {}) });
    const vertices = []; L.V.forEach((v, k) => { vertices.push(L.W[k].length); for (const [b, w] of L.W[k]) vertices.push(b + 1, rd(v[0]-B[b].x), rd(B[b].y-v[1]), +w.toFixed(5)); });
    att[n] = { [n]: { type: 'mesh', uvs: L.V.flatMap(v => [rd(v[2]), rd(v[3])]), triangles: L.T.slice(), vertices, hull: 4, width: L.img.width, height: L.img.height } };
  });
  const animations = {};
  for (const a of anims) {
    const { F, T, n } = Sim.bake(P, a, 30), tl = {};
    B.forEach((b, i) => {
      const k = Array.from({ length: n + 1 }, (_, f) => [rd(f*T/n), F[f % n].loc[i]]), o = {};
      if (k.some(q => Math.abs(q[1].r) > 1e-4)) o.rotate = k.map(([time, l]) => ({ time, value: rd(-l.r / D) }));
      if (k.some(q => Math.abs(q[1].x) + Math.abs(q[1].y) > 1e-3)) o.translate = k.map(([time, l]) => ({ time, x: rd(l.x), y: rd(-l.y) }));
      if (k.some(q => Math.abs(q[1].sx-1) + Math.abs(q[1].sy-1) > 1e-4)) o.scale = k.map(([time, l]) => ({ time, x: rd(l.sx), y: rd(l.sy) }));
      if (Object.keys(o).length) tl[b.id] = o;
    });
    const sl = {}; // bật tắt lớp thay thế đúng khung
    layers.forEach((L, i) => { if (!L.v) return; const k = []; for (let f = 0; f <= n; f++) { const v = shown(L, F[f % n].face); if (!k.length || k[k.length-1].v !== v) k.push({ v, time: rd(f*T/n), name: v ? 'lop' + i : null }); } sl['lop' + i] = { attachment: k.map(({ time, name }) => ({ time, name })) }; });
    animations[a] = { bones: tl, slots: sl };
  }
  return { skeleton: { hash: 'rig', spine: '4.2.22', x: 0, y: 0, width: P.W, height: P.H }, bones, slots, skins: [{ name: 'default', attachments: att }], animations };
}
