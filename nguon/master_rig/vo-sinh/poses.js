// THƯ VIỆN DÁNG THỬ RIG: mỗi dáng là tham số lệch so với đứng thẳng. Tool kiểm cả đường nội suy đứng -> dáng -> dáng kế, không chỉ hai đầu.
const S1 = { side: 1 }, POSES = {
  tay_nang_truoc: { a1: -90, b1: -90 }, tay_nang_cao: { a1: -140, b1: -104 }, tay_ra_sau: { a1: 70, b1: 60 }, tay_dang: { a1: 75, b1: -85, a2: -8, b2: -8 }, tay_xoay_lech: { a1: -60, a2: -40, b1: 40, b2: -70 },
  khuyu_30: { a2: -30, b2: -30 }, khuyu_60: { a2: -60, b2: -60 }, khuyu_90: { a2: -90, b2: -90 }, khuyu_toi_da: { a2: -108, b2: -112 }, khuyu_cao: { a1: -100, a2: -100, b1: -70, b2: -110 },
  co_tay_gap: { a1: -60, a2: -40, wa: -45, b1: -50, b2: -40, wb: -45 }, co_tay_ngua: { a1: -60, a2: -40, wa: 45, b1: -50, b2: -40, wb: 45 },
  than_nghieng_truoc: { ch: 24, hr: 12, hy: 14 }, than_nghieng_sau: { ch: -24, hr: -12, hy: 14 }, than_xoan_phai: { ch: 6, sa: 50, sb: -30, sd: 20, a1: -40, b1: 30 }, than_xoan_trai: { ch: -6, sa: -18, sb: 18, a1: 40, b1: -50 }, dau_cui: { hd: 30 }, dau_ngua: { hd: -30 },
  hong_gap_truoc: { hr: 26, hy: 24, ch: 14, hd: -20 }, hong_gap_sau: { hr: -24, hy: 24, ch: -10, hd: 14 },
  dui_A_ngang: { ...S1, hy: 6, la: 30, Ax: 120, Ay: -130 }, dui_B_ngang: { ...S1, hy: 6, Bx: 95, By: -130 }, goi_A_gap: { ...S1, hy: 10, Ax: -84, Ay: -92, Ar: 70 }, goi_B_gap: { ...S1, hy: 10, Bx: -110, By: -92, Br: 70 },
  goi_A_135: { ...S1, hy: 10, hr: 6, Ax: -60, Ay: -112, Ar: 80 }, goi_B_135: { ...S1, hy: 10, la: 0, Bx: -60, By: -112, Br: 80 },
  dap_dat: { ...S1, hx: 40, hy: 8, hr: 18, ch: 14, hd: -20, Ax: -24, Ay: -26, Ar: 42, Bx: 70, By: -60 }, co_chan_gap: { ...S1, hy: 14, Ax: 30, Ay: -50, Ar: -30, Bx: 0 }, co_chan_duoi: { ...S1, hy: 14, Ax: 30, Ay: -60, Ar: 45 },
  ngoi_thap: { ...S1, hy: 84, hx: -14, hr: 12, ch: 12, hd: -14, Ax: -30, Bx: 40, a1: -40, a2: -60, b1: -40, b2: -60 },
  dam_thang: { ...S1, hx: 46, hy: 22, hr: 8, ch: 11, hd: -13, sa: 50, sb: -30, sd: 22, a1: -126, a2: 6, b1: 33, b2: -99, Bx: 54, Ax: 7, Ay: -8, Ar: 26, shout: 1 }, dam_moc: { ...S1, hx: 30, hy: 26, hr: 6, ch: 14, hd: -14, sa: 46, sb: -24, sd: 10, a1: -96, a2: -78, wa: -20, b1: 26, b2: -100, Bx: 40, Ax: 5, Ay: -6, Ar: 20, shout: 1 },
  da_thang: { ...S1, hx: 60, hy: 12, hr: -17, ch: -12, hd: 25, a1: 64, a2: -34, b1: -40, b2: -62, la: 50, Ax: 312, Ay: -228, Ar: -80, shout: 1 }, da_vong: { ...S1, hx: 34, hy: 16, hr: -24, ch: -8, hd: 24, a1: 70, a2: -50, b1: -70, b2: -40, la: 56, Ax: 292, Ay: -248, Ar: -62, shout: 1 },
  chay_cuc_dai_1: { ...S1, hx: 6, hy: 12, hr: 16, ch: 16, hd: -18, a1: 68, a2: -80, b1: -70, b2: -80, Ax: 105, Ay: -80, Ar: -14, Bx: -165, By: -60, Br: 60 }, chay_cuc_dai_2: { ...S1, hx: 6, hy: 12, hr: 16, ch: 16, hd: -18, a1: -64, a2: -80, b1: 62, b2: -80, Ax: -120, Ay: -70, Ar: 62, Bx: 70, By: -80, Br: -14 },
  trung_don: { ...S1, hx: -30, hy: 14, hr: -10, ch: -17, hd: -20, a1: -46, a2: -52, b1: -52, b2: -58, Ax: -34, Ay: -20, Ar: 14, eye: 1, shout: 1 }, nga: { ...nam({ ...BASE, hx: -221, hy: 138, hd: 2, a1: -33, a2: -13, b1: 8, b2: -4, rr: -88, Ar: -74, Bx: -144, By: -10, Br: -80, lb: -30, pg: 40 }), side: 1, eye: 1 }
};
for (const n in POSES) if (n !== 'nga') { const g = onToe({ ...BASE, ...POSES[n] }); for (const k in g) if (g[k] !== BASE[k]) POSES[n][k] = g[k]; } // bàn chân chạm đất theo cùng luật với clip
