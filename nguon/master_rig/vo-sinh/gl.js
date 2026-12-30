// Vẽ lưới nhân vật bằng WebGL
function makeGL(cv, layers) {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: true }), sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p,t;uniform vec4 v;varying vec2 u;void main(){u=t;gl_Position=vec4(p*v.xy+v.zw,0,1);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;uniform sampler2D s;void main(){gl_FragColor=texture2D(s,u);}'));
  gl.linkProgram(pr); gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const P = gl.getAttribLocation(pr, 'p'), T = gl.getAttribLocation(pr, 't'), V = gl.getUniformLocation(pr, 'v'); gl.enableVertexAttribArray(P); gl.enableVertexAttribArray(T);
  layers.forEach(L => {
    L.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, L.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, L.img); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    L.bp = gl.createBuffer(); L.bt = gl.createBuffer(); L.bi = gl.createBuffer(); L.pos = new Float32Array(L.V.length*2); gl.bindBuffer(gl.ARRAY_BUFFER, L.bt); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(L.V.flatMap(v => [v[2], v[3]])), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, L.bi); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(L.T), gl.STATIC_DRAW);
  });
  return (M, on, s, x, y) => {
    const W = cv.width, H = cv.height; gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform4f(V, 2*s/W, -2*s/H, 2*x/W-1, 1-2*y/H);
    for (const L of layers) { if (!vis(L.n, on)) continue; skin(L, M, L.pos); gl.bindTexture(gl.TEXTURE_2D, L.tex); gl.bindBuffer(gl.ARRAY_BUFFER, L.bp); gl.bufferData(gl.ARRAY_BUFFER, L.pos, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(P, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, L.bt); gl.vertexAttribPointer(T, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, L.bi); gl.drawElements(gl.TRIANGLES, L.T.length, gl.UNSIGNED_SHORT, 0); }
  };
}
// Nạp ảnh của một bộ đồ rồi gắn vào master rig
async function loadLayers(base = '', skinDef = SKIN) {
  return Promise.all(LAYERS.map(async l => { const im = new Image(); im.src = base + l.n + '.png'; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return bindLayer({ ...l, name: l.n, img: c }, skinDef.vung[l.n]); }));
}
