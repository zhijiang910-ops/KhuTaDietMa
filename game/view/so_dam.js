/* KTDM 2.0 · view/so_dam.js — số sát thương lên quái, chung mọi phái (chủ game: số chồng đống che quái và chiêu).
 * Chỉ để nhìn, không đụng sát thương thật. Mỗi quái MỘT số: đòn liền nhau cộng dồn vào số đó; cháy, độc, chảy máu gộp thành một số nhỏ riêng.
 * Hai số chồng nhau thì chỉ vẽ số quan trọng hơn. Chữ BẠO KÍCH chỉ cho một cú thật mạnh, mỗi 0,5 giây tối đa một chữ. */
(function (root) {
'use strict';
const KT = root.KT || (root.KT = {}), GOP = 0.35, GOPD = 0.6, DAI = 1.2, DAID = 2, CHU = 0.5, TRAN = 40;
const S = KT.soDam = {
  /* d sát thương một cú; o:{crit,manh,dot,t:'m'|'w',x,y} */
  them(G, e, d, o) {
    if (!(d >= 0.5)) return null;
    const key = o.dot ? '_soD' : '_so', w = o.dot ? GOPD : GOP; let n = e[key];
    if (n && n.G === G && n.t < w && G.t - n.t0 < (o.dot ? DAID : DAI) && G.nums.includes(n)) { n.st += d; n.t = 0; }
    else {
      if (G.nums.length >= TRAN) { const i = G.nums.findIndex(q => q.gop && !q.qt); G.nums.splice(i < 0 ? 0 : i, 1); }
      n = e[key] = { G, gop: 1, st: d, t: 0, t0: G.t, x: o.x, y: o.y, k: o.dot ? 'b' : o.t === 'm' ? 'm' : 'w', dot: !!o.dot, w, sc: 1, big: false, qt: e.boss || e.elite || e.nm ? 1 : 0 };
      G.nums.push(n);
    }
    n.v = Math.round(n.st); n.pT = G.t;
    if (o.crit) n.k = 'c';
    if (o.manh) { n.big = true; if (o.crit && !(G.t >= G._bkT && G.t - G._bkT < CHU)) { G._bkT = G.t; n.chu = G.t; } }
    return n;
  },
  co: n => n.dot ? 11 : n.big ? 26 : n.k === 'c' ? 20 : 14,/* cỡ chữ theo px màn hình */
  /* chọn số được vẽ. zs = 1/ZOOM. Số đang hiện được giữ chỗ để không nhấp nháy */
  xep(L, zs) {
    const ra = [], ho = [], diem = n => !n.gop ? 1e6 : (n.vis ? 40 : 0) + (n.big ? 30 : 0) + (n.qt ? 20 : 0) + (n.k === 'c' ? 5 : 0) - (n.dot ? 25 : 0);
    for (const n of L.map(n => [diem(n), n]).sort((a, b) => b[0] - a[0]).map(q => q[1])) {
      if (!n.gop) { ra.push(n); const h = 15 * zs, w = String(n.v).length * h * 0.34; ho.push([n.x - w, n.x + w, n.y - h - n.t * 42 * zs, n.y - n.t * 42 * zs]); continue; }
      const c = S.co(n) * zs, w = String(n.v).length * c * 0.4 + 2 * zs, y = S.y(n, zs), r = [n.x - w, n.x + w, y - c * (n.chu ? 1.5 : 0.95), y + 2 * zs];
      n.vis = !ho.some(q => r[0] < q[1] && r[1] > q[0] && r[2] < q[3] && r[3] > q[2]); if (n.vis) { ho.push(r); ra.push(n); }
    }
    return ra.reverse();/* số quan trọng vẽ sau cùng, nằm trên */
  },
  tran: null,/* {x0,x1,y} mép dưới thanh tiến độ: số không chui ra sau thanh */
  y(n, zs) { const y = n.y - Math.max(0, n.t - n.w) * 34 * zs, q = S.tran; return q && n.x > q.x0 && n.x < q.x1 ? Math.max(y, q.y + S.co(n) * zs * 0.85) : y; }/* còn gộp thì đứng yên, hết mới trôi lên */
};
})(typeof window !== 'undefined' ? window : globalThis);
