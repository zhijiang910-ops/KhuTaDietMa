/* KTDM 2.0 · core/telemetry.js — đo khung hình, độ trễ nhập → bước mô phỏng, số quái, bộ nhớ. Chỉ giữ trong máy, không gửi đi đâu.
 * Xem: KT.telemetry.report() hoặc bảng "Đo hiệu năng". */
(function (root) {
  'use strict';
  var KT = root.KT || (root.KT = {});
  KT.createTelemetry = function (now) {
    var N = 900, fr = new Float32Array(N), n = 0, lat = [], pend = 0, mx = { enemies: 0, shots: 0, fx: 0 }, sim = 0, simN = 0;
    function pct(a, p) { if (!a.length) return null; var s = Array.prototype.slice.call(a).sort(function (x, y) { return x - y; }); return +s[Math.min(s.length - 1, Math.floor(s.length * p))].toFixed(2); }
    return {
      frame: function (raw) { if (raw > 0 && raw < 2) fr[n++ % N] = raw * 1000; },
      input: function () { if (!pend) pend = now(); },
      stepped: function (ms, G) { sim += ms; simN++; if (pend) { lat.push(now() - pend); if (lat.length > 200) lat.shift(); pend = 0; } if (G) { mx.enemies = Math.max(mx.enemies, G.enemies.length); mx.shots = Math.max(mx.shots, G.pproj.length + G.eproj.length); mx.fx = Math.max(mx.fx, G.fx.length); } },
      idle: function () { pend = 0; },
      reset: function () { n = 0; lat = []; pend = 0; sim = simN = 0; mx = { enemies: 0, shots: 0, fx: 0 }; },
      report: function () {
        var k = Math.min(n, N), a = fr.slice(0, k), sum = 0, i; for (i = 0; i < k; i++) sum += a[i];
        var p99 = pct(a, .99), m = root.performance && root.performance.memory;
        return { khung: k, fps: k ? +(1000 * k / sum).toFixed(1) : null, p50ms: pct(a, .5), p95ms: pct(a, .95), p99ms: p99, low1fps: p99 ? +(1000 / p99).toFixed(1) : null, khung_tren_50ms: Array.prototype.filter.call(a, function (x) { return x > 50; }).length, mo_phong_ms: simN ? +(sim / simN).toFixed(3) : null, tre_nhap_p50: pct(lat, .5), tre_nhap_p95: pct(lat, .95), so_lan_nhap: lat.length, quai_max: mx.enemies, dan_max: mx.shots, fx_max: mx.fx, heapMB: m ? +(m.usedJSHeapSize / 1048576).toFixed(1) : null, may: root.navigator && root.navigator.userAgent };
      }
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
