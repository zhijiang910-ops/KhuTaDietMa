{
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const cv = $('gl'), ov = $('ov'), cx = ov.getContext('2d'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: true });
const COL = ['#ff4d6d', '#ffb703', '#2ec4b6', '#5b7cfa', '#c65bff', '#ff7a1a', '#7bd13b', '#00a6fb', '#ff5fc1', '#a98467', '#00c49a', '#e63946'];
let P, sim, test = null, tab = 'move', anim = 'idle', phase = 0, clock = 0, playing = !matchMedia('(prefers-reduced-motion:reduce)').matches, sel = null, lay = 0, view = { s: 1, x: 0, y: 0 }, undo = [], redo = [], wind = 0;
const show = { bones: false, mesh: false, weights: false };
const say = t => { $('msg').textContent = t; };

// ---- WebGL ----
const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
const pr = gl.createProgram();
gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p,t;attribute vec3 c;uniform vec4 v;varying vec2 u;varying vec3 k;void main(){u=t;k=c;gl_Position=vec4(p*v.xy+v.zw,0,1);}'));
gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;varying vec3 k;uniform sampler2D s;uniform float m;void main(){vec4 q=texture2D(s,u);gl_FragColor=vec4(mix(q.rgb,k*q.a,m),q.a);}'));
gl.linkProgram(pr); gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
const loc = n => gl.getAttribLocation(pr, n), un = n => gl.getUniformLocation(pr, n), A = { p: loc('p'), t: loc('t'), c: loc('c') }, U = { v: un('v'), m: un('m') };
Object.values(A).forEach(a => gl.enableVertexAttribArray(a));
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i+2), 16)/255);
function upload(L) {
  L._t = L._t || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, L._t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, L.img);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
}
function rebuild(L) {
  buildMesh(L, P.dens); autoWeights(L, P.bones, P.soft); if (!L._t) upload(L);
  L._b = L._b || { p: gl.createBuffer(), t: gl.createBuffer(), c: gl.createBuffer(), i: gl.createBuffer() }; L._p = new Float32Array(L.V.length*2);
  const put = (b, d) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); };
  put(L._b.t, new Float32Array(L.V.flatMap(v => [v[2], v[3]])));
  put(L._b.c, new Float32Array(L.W.flatMap(w => w.reduce((s, [b, k]) => { const c = rgb(COL[b % COL.length]); return s.map((q, i) => q + c[i]*k); }, [0, 0, 0]))));
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, L._b.i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(L.T), gl.STATIC_DRAW);
}
const rebuildAll = () => P.layers.forEach(rebuild);
const baseFace = () => { const f = pickFace(P, 'open', 'closed'), L = P.layers[lay]; if (tab === 'layers' && L && L.v) { const [g, s] = L.v.split(':'); f[g] = s; } return f; };
function draw(M, v, W, H, tint, face) { // v: {s,x,y} tính theo pixel canvas
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform4f(U.v, 2*v.s/W, -2*v.s/H, 2*v.x/W - 1, 1 - 2*v.y/H);
  P.layers.forEach(L => {
    if (!L.on || !shown(L, face)) return; skin(L, M, L._p); gl.uniform1f(U.m, tint ? .78 : 0); gl.bindTexture(gl.TEXTURE_2D, L._t);
    const at = (b, a, n) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(a, n, gl.FLOAT, false, 0, 0); };
    gl.bindBuffer(gl.ARRAY_BUFFER, L._b.p); gl.bufferData(gl.ARRAY_BUFFER, L._p, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(A.p, 2, gl.FLOAT, false, 0, 0);
    at(L._b.t, A.t, 2); at(L._b.c, A.c, 3); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, L._b.i); gl.drawElements(gl.TRIANGLES, L.T.length, gl.UNSIGNED_SHORT, 0);
  });
}

// ---- Khung nhìn ----
let dpr = 1;
function size() { const r = $('stage').getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); for (const c of [cv, ov]) { c.width = Math.max(2, Math.round(r.width*dpr)); c.height = Math.max(2, Math.round(r.height*dpr)); } fit(); }
function fit() { if (!P) return; const top = 64*dpr, bot = 20*dpr, s = Math.min(cv.width/(P.W*1.04), (cv.height-top-bot)/(P.H*1.04)); view = { s, x: cv.width/2 - P.W/2*s, y: top + (cv.height-top-bot)/2 - P.H/2*s }; }
const toW = e => { const r = ov.getBoundingClientRect(); return [((e.clientX-r.left)*dpr - view.x)/view.s, ((e.clientY-r.top)*dpr - view.y)/view.s]; };
const rest = () => P.bones.map(I6), editing = () => tab === 'bones' || tab === 'layers';

function overlay(M, face) {
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, ov.width, ov.height); cx.setTransform(view.s, 0, 0, view.s, view.x, view.y); const px = dpr/view.s;
  if (show.mesh || tab === 'layers') P.layers.forEach((L, i) => {
    if (!L.on || !shown(L, face) || (tab === 'layers' && i !== lay)) return; const q = L._p; cx.beginPath();
    for (let k = 0; k < L.T.length; k += 3) { const [a, b, c] = [L.T[k], L.T[k+1], L.T[k+2]]; cx.moveTo(q[a*2], q[a*2+1]); cx.lineTo(q[b*2], q[b*2+1]); cx.lineTo(q[c*2], q[c*2+1]); cx.closePath(); }
    cx.strokeStyle = Math.max(L.w, L.h) < 220 ? 'rgba(10,30,60,.16)' : 'rgba(10,30,60,.5)'; cx.lineWidth = px; cx.stroke();
  });
  if (show.bones || tab === 'bones') P.bones.forEach((b, i) => {
    const h = ap(M[i], b.x, b.y), t = ap(M[i], b.tx, b.ty), l = Math.hypot(t[0]-h[0], t[1]-h[1]) || 1, nx = -(t[1]-h[1])/l, ny = (t[0]-h[0])/l, w = Math.min(8*px, l*.2), on = b.id === sel && tab === 'bones';
    const m = [h[0] + (t[0]-h[0])*.18, h[1] + (t[1]-h[1])*.18];
    cx.beginPath(); cx.moveTo(...h); cx.lineTo(m[0]+nx*w, m[1]+ny*w); cx.lineTo(...t); cx.lineTo(m[0]-nx*w, m[1]-ny*w); cx.closePath(); cx.fillStyle = on ? '#d4262e' : COL[i % COL.length]; cx.globalAlpha = .85; cx.fill(); cx.globalAlpha = 1; cx.strokeStyle = '#fff'; cx.lineWidth = 1.5*px; cx.stroke();
    for (const [p, r] of [[h, on ? 8 : 5], [t, on ? 7 : 3]]) { cx.beginPath(); cx.arc(p[0], p[1], r*px, 0, TAU); cx.fillStyle = on ? '#d4262e' : '#fff'; cx.fill(); cx.strokeStyle = on ? '#fff' : '#14161b'; cx.stroke(); }
  });
}
let last = 0;
function frame(t) {
  requestAnimationFrame(frame); if (!P || busy) return; let dt = Math.min(.05, (t-last)/1000 || 0); last = t; let M, face;
  if (test && tab === 'bones') { clock += dt; const a = matchMedia('(prefers-reduced-motion:reduce)').matches ? 35 : 35*Math.sin(clock*2.6); sim.test = { ids: testIds(), a }; const n = Math.max(1, Math.ceil(dt*120)); for (let i = 0; i < n; i++) sim.step('none', 0, dt/n); M = sim.M; face = baseFace(); $('deg').textContent = Math.round(a) + '°'; }
  else if (editing()) { M = rest(); face = baseFace(); }
  else { const n = Math.max(1, Math.ceil(dt*120)), T = ANIMS[anim].T/P.speed; for (let i = 0; i < n; i++) { clock += dt/n; if (playing) phase = (phase + dt/n/T) % 1; sim.step(anim, phase, dt/n, wind, clock); } M = sim.M; face = sim.face; if (playing) $('scrub').value = phase*1000; }
  draw(M, view, cv.width, cv.height, show.weights, face); overlay(M, face);
}
let busy = false;

// ---- Hoàn tác + tự lưu ----
const meta = () => JSON.stringify({ bones: P.bones, layers: P.layers.map(L => ({ k: L.k, name: L.name, x: L.x, y: L.y, w: L.w, h: L.h, bones: L.bones, on: L.on, v: L.v || '' })), expr: P.expr, dens: P.dens, soft: P.soft, amp: P.amp, speed: P.speed });
function mark() { undo.push(meta()); if (undo.length > 60) undo.shift(); redo = []; btns(); save(); }
function apply(j) { const o = JSON.parse(j), by = P.pool; P.bones = o.bones; P.layers = o.layers.map(l => Object.assign(by[l.k], l)); for (const k of ['expr', 'dens', 'soft', 'amp', 'speed']) P[k] = o[k]; lay = clamp(lay, 0, P.layers.length-1); if (!P.bones.some(b => b.id === sel)) sel = P.bones[0].id; rebuildAll(); sim.reset(); panel(); save(); }
const btns = () => { $('undo').disabled = !undo.length; $('redo').disabled = !redo.length; };
$('undo').onclick = () => { if (undo.length) { redo.push(meta()); apply(undo.pop()); btns(); } };
$('redo').onclick = () => { if (redo.length) { undo.push(meta()); apply(redo.pop()); btns(); } };
const pack = () => ({ kind: 'rig2d', v: 1, W: P.W, H: P.H, meta: JSON.parse(meta()), img: Object.fromEntries(P.layers.map(L => [L.k, L.img.toDataURL()])) });
const db = new Promise(r => { try { const q = indexedDB.open('rig2d', 1); q.onupgradeneeded = () => q.result.createObjectStore('p'); q.onsuccess = () => r(q.result); q.onerror = () => r(null); } catch { r(null); } });
let sv; const save = () => { clearTimeout(sv); sv = setTimeout(async () => { const d = await db; if (d && P) try { d.transaction('p', 'readwrite').objectStore('p').put(pack(), 'last'); } catch {} }, 900); };
async function unpack(o) {
  if (!o || o.kind !== 'rig2d') throw Error('File này không phải dự án của app');
  const L = await Promise.all(o.meta.layers.map(async l => { const im = new Image(); im.src = o.img[l.k]; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return { ...l, img: c }; }));
  start({ ...o.meta, W: o.W, H: o.H, layers: L });
}
function start(o) {
  test = null; P = { expr: 'auto', dens: 16, soft: 5, amp: 1, speed: 1, ...o }; P.bones = sortBones(P.bones); P.pool = {}; P.layers.forEach((L, i) => { L.k = L.k || 'k' + i; P.pool[L.k] = L; });
  sim = new Sim(P); sel = (P.bones.find(b => b.role === 'armA1') || P.bones[0]).id; lay = 0; undo = []; redo = []; rebuildAll(); fit(); btns(); panel();
}
const demo = () => start({ W: 1000, H: 1200, layers: demoLayers(), bones: demoBones() });

// ---- Nạp ảnh ----
const lib = src => new Promise((r, j) => { const s = document.createElement('script'); s.src = src; s.onload = r; s.onerror = () => j(Error('Không tải được bộ đọc PSD')); document.head.append(s); });
async function load(files) {
  files = [...files]; if (!files.length) return; say('Đang đọc file…');
  try {
    const js = files.find(f => /\.json$/i.test(f.name)); if (js) { await unpack(JSON.parse(await js.text())); save(); say('Đã mở dự án.'); return; }
    let raw = [], W = 0, H = 0; const psd = files.find(f => /\.psd$/i.test(f.name));
    if (psd) {
      if (!window.agPsd) await lib('https://cdn.jsdelivr.net/npm/ag-psd@22.0.2/dist/bundle.js');
      const d = agPsd.readPsd(await psd.arrayBuffer(), { skipThumbnail: true, skipCompositeImageData: true }); W = d.width; H = d.height;
      const go = a => a.forEach(l => { if (l.hidden) return; if (l.children) go(l.children); else if (l.canvas) raw.push([l.canvas, l.name || 'Lớp', l.left || 0, l.top || 0]); }); go(d.children || []);
    } else for (const f of files.filter(f => /^image\//.test(f.type)).sort((a, b) => a.name.localeCompare(b.name, 'vi', { numeric: true }))) {
      const im = await createImageBitmap(f), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); raw.push([c, f.name.replace(/\.\w+$/, ''), 0, 0]); W = Math.max(W, c.width); H = Math.max(H, c.height);
    }
    if (!raw.length) throw Error('Không có lớp ảnh nào đọc được');
    const k = 1200/H, same = psd || raw.every(r => r[0].width === W && r[0].height === H);
    const L = raw.map(([c, n, x, y]) => cropLayer(c, n, (same ? x : (W-c.width)/2)*k, (same ? y : (H-c.height)/2)*k, k)).filter(Boolean); if (!L.length) throw Error('Ảnh trống');
    const x0 = Math.min(...L.map(l => l.x)), y0 = Math.min(...L.map(l => l.y)), x1 = Math.max(...L.map(l => l.x+l.w)), y1 = Math.max(...L.map(l => l.y+l.h));
    L.forEach(l => l.v = guessVar(l.name)); const B = namedBones(L, templateBones(x0, y0, x1-x0, y1-y0)); L.forEach(l => l.bones = guessBones(l, B, L.length > 1)); start({ W: W*k, H: 1200, layers: L, bones: B }); go('bones'); save();
    const flat = L.some(l => l.w*l.h > .8*W*k*1200 && !alphaOf(l).a.some(a => a < 20));
    say(flat ? 'Có ảnh còn nguyên nền. Xóa nền trước thì rig mới sạch.' : `Đã nạp ${L.length} lớp. Kéo các khớp về đúng vị trí, rồi bấm “Tự gán xương cho mọi lớp”.`);
  } catch (e) { say('Lỗi: ' + e.message); }
}
$('file').onchange = e => { load(e.target.files); e.target.value = ''; };
$('stage').ondragover = e => e.preventDefault(); $('stage').ondrop = e => { e.preventDefault(); load(e.dataTransfer.files); };

// ---- Chạm / kéo ----
const pts = new Map(); let drag = null, pin = null;
ov.onpointerdown = e => {
  ov.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { drag = null; sim.grab = null; pin = pinch(); return; }
  const [x, y] = toW(e), R = 24*dpr/view.s;
  if (tab === 'bones') {
    if (test) { stopTest(); panel(); return; }
    let best = null, bd = R; const cur = P.bones.find(b => b.id === sel);
    for (const b of P.bones) for (const w of ['h', 't']) { const d = Math.hypot(x - (w === 'h' ? b.x : b.tx), y - (w === 'h' ? b.y : b.ty)) - (b === cur ? 6*dpr/view.s : 0); if (d < bd) { bd = d; best = [b, w]; } }
    if (best) { const [b, w] = best; mark(); sel = b.id; drag = { J: joints(b, w) }; panel(); return; }
    const near = P.bones.map(b => [segDist(x, y, b), b]).sort((a, b) => a[0]-b[0])[0]; if (near[0] < R) { sel = near[1].id; panel(); return; }
  } else if (tab === 'layers') {
    let i = P.layers.length-1; if (!(P.layers[lay].on && opaqueAt(P.layers[lay], x, y))) for (; i >= 0; i--) if (P.layers[i].on && shown(P.layers[i], baseFace()) && opaqueAt(P.layers[i], x, y)) break; else {} else i = lay;
    if (i >= 0) { if (i !== lay) { lay = i; panel(); } mark(); drag = { L: P.layers[i], dx: P.layers[i].x-x, dy: P.layers[i].y-y }; return; }
  } else {
    let best = null, bd = 60*dpr/view.s; P.bones.forEach((b, i) => { if (b.role === 'root' || /eye|mouth/.test(b.role)) return; const h = ap(sim.M[i], b.x, b.y), t = ap(sim.M[i], b.tx, b.ty), d = segDist(x, y, { x: h[0], y: h[1], tx: t[0], ty: t[1] }); if (d < bd) { bd = d; best = b; } });
    if (best) { sim.grab = { id: best.id, x, y }; say('Đang kéo: ' + best.name); return; }
  }
  drag = { pan: [e.clientX, e.clientY, view.x, view.y] };
};
function joints(b, w) { // khớp trùng nhau đi cùng nhau
  const X = w === 'h' ? b.x : b.tx, Y = w === 'h' ? b.y : b.ty, J = [];
  for (const q of P.bones) { if (Math.hypot(q.x-X, q.y-Y) < 3 && (q === b || q.parent === b.id || b.parent === q.id || q.parent === b.parent)) J.push([q, 'x', 'y']); if (Math.hypot(q.tx-X, q.ty-Y) < 3 && (q === b || q.id === b.parent)) J.push([q, 'tx', 'ty']); }
  return J;
}
const testIds = () => { if (test === 'one') return [sel]; const r = ['head', 'armA1', 'armB1', 'legA', 'legB']; return P.bones.filter(b => r.includes(b.role) || (b.role === 'tail' && (P.bones.find(q => q.id === b.parent) || {}).role !== 'tail')).map(b => b.id); };
const stopTest = () => { test = null; sim.test = null; sim.reset(); };
const pinch = () => { const [a, b] = [...pts.values()], r = ov.getBoundingClientRect(); return { d: Math.hypot(a[0]-b[0], a[1]-b[1]) || 1, x: ((a[0]+b[0])/2-r.left)*dpr, y: ((a[1]+b[1])/2-r.top)*dpr }; };
const zoom = (k, x, y, nx = x, ny = y) => { const s = clamp(view.s*k, .05, 12); k = s/view.s; view = { s, x: nx - (x-view.x)*k, y: ny - (y-view.y)*k }; };
ov.onpointermove = e => {
  if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 2 && pin) { const n = pinch(); zoom(n.d/pin.d, pin.x, pin.y, n.x, n.y); pin = n; return; }
  const [x, y] = toW(e); if (sim.grab) { sim.grab.x = x; sim.grab.y = y; return; } if (!drag) return;
  if (drag.J) drag.J.forEach(([b, a, c]) => { b[a] = x; b[c] = y; }); else if (drag.L) { drag.L.x = x + drag.dx; drag.L.y = y + drag.dy; rebuild(drag.L); } else if (drag.pan) { view.x = drag.pan[2] + (e.clientX-drag.pan[0])*dpr; view.y = drag.pan[3] + (e.clientY-drag.pan[1])*dpr; }
};
ov.onpointerup = ov.onpointercancel = e => { pts.delete(e.pointerId); pin = null; if (sim.grab) { sim.grab = null; say(''); } if (drag && drag.J) { rebuildAll(); sim.reset(); save(); } if (drag && drag.L) save(); drag = null; };
ov.onwheel = e => { e.preventDefault(); const r = ov.getBoundingClientRect(); zoom(Math.exp(-e.deltaY*.0015), (e.clientX-r.left)*dpr, (e.clientY-r.top)*dpr); };
$('fit').onclick = fit;

// ---- Bảng điều khiển ----
const rng = (id, l, v, a, b, s) => `<label for="${id}">${l}<output>${v}</output></label><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}">`;
const chip = (on, a, t) => `<button type="button" aria-pressed="${!!on}" ${a}>${esc(t)}</button>`;
const V = {
  move: () => `<div class="chips">${Object.entries(ANIMS).map(([k, a]) => chip(k === anim, `data-anim="${k}"`, a.name)).join('')}</div>
    <label for="expr">Biểu cảm</label><select id="expr">${Object.entries(EXPR).map(([k, a]) => `<option value="${k}" ${k === P.expr ? 'selected' : ''}>${a[0]}</option>`).join('')}</select>
    ${rng('speed', 'Tốc độ', P.speed, .4, 2, .1)}${rng('amp', 'Biên độ', P.amp, 0, 1.6, .1)}${rng('wind', 'Gió (chỉ xem thử, không xuất)', wind, 0, 2, .1)}
    <p>Kéo tay, đuôi, đèn ngay trên hình để thử khớp. Thả ra nó tự bật về.</p>`,
  bones: () => { const b = P.bones.find(q => q.id === sel), kids = P.bones.some(q => q.parent === b.id);
    return `<div class="row">${chip(test === 'one', 'id="t1"', 'Thử ±35° xương này')}${chip(test === 'all', 'id="t2"', 'Thử ±35° cả bộ')}<output id="deg"></output></div>
    <label for="bsel">Xương đang chọn</label><select id="bsel">${P.bones.map(q => `<option value="${esc(q.id)}" ${q.id === sel ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}</select>
    <div class="two"><div><label for="bname">Tên</label><input id="bname" maxlength="40" value="${esc(b.name)}"></div><div><label for="bpar">Gắn vào</label><select id="bpar"><option value="">Không</option>${P.bones.filter(q => !isUnder(P.bones, q.id, b.id)).map(q => `<option value="${esc(q.id)}" ${q.id === b.parent ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}</select></div></div>
    <label for="brole">Vai trò trong chuyển động</label><select id="brole">${Object.entries(ROLES).map(([k, n]) => `<option value="${k}" ${k === b.role ? 'selected' : ''}>${n}</option>`).join('')}</select>
    <div class="chips">${chip(b.phys, 'id="bphys"', 'Đung đưa theo thân')}</div>${b.phys ? rng('freq', 'Độ cứng', b.freq, .6, 5, .1) + rng('damp', 'Độ hãm', b.damp, .05, 1, .05) + rng('grav', 'Treo thẳng xuống', b.grav, 0, 1, .1) : ''}
    <div class="row"><button id="badd">Thêm xương nối tiếp</button><button id="bdel" ${P.bones.length < 2 ? 'disabled' : ''}>Xóa${kids ? ' (giữ con)' : ''}</button></div><div class="row"><button id="auto" class="main">Tự gán xương cho mọi lớp</button></div><p>Kéo chấm tròn để đặt khớp. Vai trò “trái/phải” tính theo phía màn hình.</p>
    <h2>Bảng xương</h2><div class="tb"><table><thead><tr><th>Xương / cha</th><th>Gốc X</th><th>Gốc Y</th></tr></thead><tbody>${P.bones.map((q, i) => `<tr class="${q.id === sel ? 'on' : ''}"><td><button type="button" data-bone="${esc(q.id)}">${esc(q.name)}<small>${esc((P.bones.find(k => k.id === q.parent) || { name: 'không có cha' }).name)}</small></button></td>${['x', 'y'].map(k => `<td><input id="b${k}${i}" type="number" inputmode="decimal" data-pos="${k}" data-of="${esc(q.id)}" value="${Math.round(q[k]*10)/10}" aria-label="Gốc ${k.toUpperCase()} của ${esc(q.name)}"></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="row"><button id="bcopy">Sao chép bảng</button></div><p>Tọa độ tính từ góc trên bên trái, khung ${Math.round(P.W)} × ${Math.round(P.H)}.</p>`; },
  layers: () => { const L = P.layers[lay];
    return `<ol class="lays">${P.layers.map((l, i) => [l, i]).reverse().map(([l, i]) => `<li><button type="button" class="nm" aria-pressed="${i === lay}" data-lay="${i}">${esc(l.name)}${l.v ? `<small>${VARS[l.v]}</small>` : ''}</button><button type="button" data-eye="${i}" aria-pressed="${l.on}">${l.on ? 'Hiện' : 'Ẩn'}</button></li>`).join('')}</ol>
    <div class="row"><button id="up">Lên trên</button><button id="down">Xuống dưới</button><button id="big">To hơn</button><button id="small">Nhỏ hơn</button></div>
    <label for="lvar">Khi nào hiện “${esc(L.name)}”</label><select id="lvar">${Object.entries(VARS).map(([k, n]) => `<option value="${k}" ${k === (L.v || '') ? 'selected' : ''}>${n}</option>`).join('')}</select>
    <h2>Xương điều khiển “${esc(L.name)}”</h2><div class="chips">${P.bones.map(b => chip(L.bones.includes(b.id), `data-lb="${esc(b.id)}"`, b.name)).join('')}</div>
    ${rng('dens', 'Độ dày lưới', P.dens, 6, 36, 2)}${rng('soft', 'Độ mềm của khớp', P.soft, 0, 20, 1)}`; },
  out: () => `<h2>Dùng ở đâu cũng được</h2><p>Sprite sheet PNG nền trong suốt cho chuyển động “${ANIMS[anim].name}”, lặp khít.</p>
    <div class="two"><div><label for="cell">Cỡ mỗi khung</label><select id="cell"><option>128</option><option selected>256</option><option>384</option><option>512</option></select></div><div><label for="fps">Khung mỗi giây</label><select id="fps"><option>12</option><option selected>24</option><option>30</option></select></div></div><div class="row"><button id="sheet" class="main">Tải sprite sheet</button></div>
    <h2>Định dạng Spine 4.2</h2><p>Có xương, lưới, trọng số, lớp thay thế và đủ 5 chuyển động. Cần cả ba file, đặt chung một thư mục.</p><div class="row"><button id="sj">Xương (.json)</button><button id="sa">Atlas (.txt)</button><button id="sp">Ảnh (.png)</button></div>
    <h2>Lưu dự án</h2><p>Để mở lại và sửa tiếp trong app này.</p><div class="row"><button id="proj">Tải dự án</button></div>`
};
function panel() { document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab)); $('panel').innerHTML = V[tab](); $('panel').setAttribute('aria-labelledby', 'tab-' + tab); $('play').textContent = playing ? 'Dừng' : 'Chạy'; $('time').hidden = editing(); }
function go(t) { if (test) stopTest(); tab = t; $('panel').scrollTop = 0; say(''); panel(); }
document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => go(b.dataset.tab));
$('play').onclick = () => { playing = !playing; panel(); }; $('scrub').oninput = e => { playing = false; phase = e.target.value/1000 % 1; $('play').textContent = 'Chạy'; };
document.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { const k = b.dataset.show; show[k] = !show[k]; b.setAttribute('aria-pressed', show[k]); });
$('demo').onclick = () => { demo(); go('move'); save(); };

const B = () => P.bones.find(b => b.id === sel), redoW = () => { P.bones = sortBones(P.bones); rebuildAll(); sim.reset(); panel(); save(); };
let held = false;
$('panel').addEventListener('input', e => { const t = e.target; if (t.type !== 'range') return; if (!held && t.id !== 'wind') { held = true; mark(); } const v = +t.value; t.previousElementSibling.querySelector('output').textContent = v; if (t.id === 'wind') wind = v; else if (['freq', 'damp', 'grav'].includes(t.id)) B()[t.id] = v; else { P[t.id] = v; if (t.id === 'dens' || t.id === 'soft') rebuildAll(); } });
$('panel').addEventListener('change', e => { const t = e.target; if (t.type === 'range') { held = false; save(); return; }
  if (t.id === 'expr') { mark(); P.expr = t.value; } if (t.id === 'lvar') { mark(); P.layers[lay].v = t.value; panel(); }
  if (t.dataset.pos && t.value !== '' && isFinite(+t.value)) { mark(); const b = P.bones.find(q => q.id === t.dataset.of), i = t.dataset.pos === 'x' ? 1 : 2, v = +t.value; joints(b, 'h').forEach(j => { j[0][j[i]] = v; }); const y = $('panel').scrollTop, z = document.querySelector('.tb').scrollTop; sel = b.id; redoW(); $('panel').scrollTop = y; document.querySelector('.tb').scrollTop = z; }
  if (t.id === 'bsel') { sel = t.value; panel(); } if (t.id === 'bname') { mark(); B().name = t.value || 'Xương'; panel(); } if (t.id === 'bpar') { mark(); B().parent = t.value || null; redoW(); }
  if (t.id === 'brole') { mark(); const b = B(); b.role = t.value; if (['tail', 'free', 'hair', 'earA', 'earB'].includes(b.role)) b.phys = true; redoW(); } });
$('panel').addEventListener('click', async e => {
  const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
  if (t.id === 't1' || t.id === 't2') { const k = t.id === 't1' ? 'one' : 'all', on = test !== k; stopTest(); if (on) { test = k; clock = 0; } panel(); }
  if (d.bone) { sel = d.bone; const y = $('panel').scrollTop, z = document.querySelector('.tb').scrollTop; panel(); $('panel').scrollTop = y; document.querySelector('.tb').scrollTop = z; }
  if (t.id === 'bcopy') { const s = ['Xương\tCha\tGốc X\tGốc Y\tNgọn X\tNgọn Y', ...P.bones.map(b => [b.name, (P.bones.find(q => q.id === b.parent) || { name: '-' }).name, ...[b.x, b.y, b.tx, b.ty].map(Math.round)].join('\t'))].join('\n'); try { await navigator.clipboard.writeText(s); say('Đã sao chép bảng xương.'); } catch { say('Máy không cho sao chép.'); } }
  if (d.anim) { anim = d.anim; phase = 0; playing = true; panel(); }
  if (d.lay) { lay = +d.lay; const y = document.querySelector('.lays').scrollTop; panel(); document.querySelector('.lays').scrollTop = y; } if (d.eye) { mark(); P.layers[+d.eye].on = !P.layers[+d.eye].on; panel(); }
  if (d.lb) { mark(); const L = P.layers[lay]; L.bones = L.bones.includes(d.lb) ? L.bones.filter(q => q !== d.lb) : [...L.bones, d.lb]; rebuild(L); panel(); }
  if (t.id === 'bphys') { mark(); B().phys = !B().phys; panel(); }
  if (t.id === 'badd') { mark(); const b = B(); let n = 1; while (P.bones.some(q => q.id === 'x' + n)) n++; P.bones.push({ ...bone('x' + n, b.name + ' nối', b.id, b.tx, b.ty, b.tx + (b.tx-b.x)*.8, b.ty + (b.ty-b.y)*.8, b.role === 'tail' ? 'tail' : 'free', [2, .25]) }); sel = 'x' + n; redoW(); say('Đã thêm xương. Đặt vị trí rồi bật nó cho lớp cần uốn ở thẻ Lớp.'); }
  if (t.id === 'bdel') { mark(); const b = B(); P.bones.forEach(q => { if (q.parent === b.id) q.parent = b.parent; }); P.bones = P.bones.filter(q => q !== b); P.layers.forEach(L => { L.bones = L.bones.filter(q => q !== b.id); }); sel = b.parent || P.bones[0].id; redoW(); }
  if (t.id === 'auto') { mark(); P.layers.forEach(L => L.bones = guessBones(L, P.bones, P.layers.length > 1)); redoW(); say('Đã gán. Sang thẻ Chuyển động kéo thử, lớp nào sai thì sửa ở thẻ Lớp.'); }
  if (t.id === 'up' || t.id === 'down') { const j = lay + (t.id === 'up' ? 1 : -1); if (j >= 0 && j < P.layers.length) { mark(); [P.layers[lay], P.layers[j]] = [P.layers[j], P.layers[lay]]; lay = j; panel(); } }
  if (t.id === 'big' || t.id === 'small') { mark(); const L = P.layers[lay], k = t.id === 'big' ? 1.05 : 1/1.05; L.x -= L.w*(k-1)/2; L.y -= L.h*(k-1)/2; L.w *= k; L.h *= k; rebuild(L); }
  const on = P.layers.filter(L => L.on), png = c => new Promise(r => c.toBlob(r, 'image/png'));
  if (t.id === 'sheet') { const r = makeSheet(anim, +$('cell').value, +$('fps').value); if (await give(`${anim}_sheet.png`, await png(r.canvas))) say(`${r.n} khung, ${r.cols} cột × ${r.rows} hàng, ô ${r.w}×${r.h}px, ${r.fps} khung/giây.`); }
  if (t.id === 'sj') give('nhanvat.json', new Blob([JSON.stringify(toSpine(P, on, Object.keys(ANIMS).filter(k => k !== 'none')))], { type: 'application/json' }));
  if (t.id === 'sa') give('nhanvat.atlas.txt', new Blob([packAtlas(on, 'nhanvat').text], { type: 'text/plain' })); if (t.id === 'sp') give('nhanvat.png', await png(packAtlas(on, 'nhanvat').canvas));
  if (t.id === 'proj') give('duan_rig.json', new Blob([JSON.stringify(pack())], { type: 'application/json' }));
});
function makeSheet(a, cell, fps) {
  busy = true; const b = Sim.bake(P, a, fps); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  b.F.forEach(f => P.layers.forEach(L => { if (!L.on || !shown(L, f.face)) return; const q = skin(L, f.M, L._p); for (let i = 0; i < q.length; i += 2) { x0 = Math.min(x0, q[i]); x1 = Math.max(x1, q[i]); y0 = Math.min(y0, q[i+1]); y1 = Math.max(y1, q[i+1]); } }));
  let w0 = x1-x0+8, h0 = y1-y0+8, k = cell/Math.max(w0, h0), cols = Math.ceil(Math.sqrt(b.n)); k = Math.min(k, 4096/(cols*Math.max(w0, h0)));
  const w = Math.ceil(w0*k), h = Math.ceil(h0*k), rows = Math.ceil(b.n/cols), c = document.createElement('canvas'), g = c.getContext('2d'), ow = cv.width, oh = cv.height; c.width = w*cols; c.height = h*rows; cv.width = w*2; cv.height = h*2; g.imageSmoothingQuality = 'high';
  b.F.forEach((f, i) => { draw(f.M, { s: k*2, x: (4-x0)*k*2, y: (4-y0)*k*2 }, w*2, h*2, false, f.face); g.drawImage(cv, i % cols*w, Math.floor(i/cols)*h, w, h); });
  cv.width = ow; cv.height = oh; busy = false; return { canvas: c, n: b.n, cols, rows, w, h, fps: Math.round(b.n/b.T*10)/10 };
}
const dl = window.claude?.use ? window.claude.use('downloads') : Promise.resolve(null);
async function give(filename, data) {
  say('Đang chuẩn bị file…'); const d = await Promise.race([dl, new Promise(r => setTimeout(r, 8000, null))]);
  if (!d && !window.claude) { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); say('Đã tải ' + filename); return true; }
  if (!d) { say('Chỗ xem này không cho tải file. Mở trang bằng tài khoản Claude của mày rồi thử lại.'); return false; }
  try { await d.save({ filename, data }); say('Đã tải ' + filename); return true; } catch (e) { say('Chưa tải được: ' + (e.message || 'đã hủy')); return false; }
}
window.__rig = { get P() { return P; }, get sim() { return sim; }, makeSheet, load, go, set(a, p) { anim = a; phase = p; playing = false; } };

demo(); const rs = new ResizeObserver(size); rs.observe($('stage')); requestAnimationFrame(frame);
db.then(d => { if (!d) return; const q = d.transaction('p').objectStore('p').get('last'); q.onsuccess = () => { if (q.result && !undo.length) unpack(q.result).catch(() => demo()); }; });
}
