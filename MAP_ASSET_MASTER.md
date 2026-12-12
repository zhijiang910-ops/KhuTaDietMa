# MAP ASSET MASTER — Hybrid Modular Map (Hoang Thôn) · 12/12 · DRAFT chờ chủ game duyệt

Dành cho Gemini sản xuất asset map. Art Direction V2 — HUYỀN THIẾT TRẤN MA (tông u tối, màu dịu, bảng nhận diện: huyền thiết #14191D, đồng cổ #655743, xám đá #383A38, đỏ huyết #692B26, xanh ngọc xám #405B58, trắng ngà #D8CEB9). Bối cảnh âm phủ/làng bỏ hoang: không cỏ xanh, hoa tươi, kiểu đồng quê sáng.

## 1. Kiến trúc map (đã triển khai prototype)
Engine hiện có đã là modular (nền lặp + sprite độc lập + va chạm footprint); prototype `ht_mod1`/`ht_mod2` dùng lại nó, KHÔNG viết lại engine. Bảy lớp:
| Lớp | Cách làm trong game | Ghi chú cho asset |
|---|---|---|
| Ground | tile `g_amdia` lặp liền mạch (pattern canvas) | tile liền mạch, xem mục 5 |
| Ground Decoration | vết nền (`buildStains`), mảng cỏ chết (`patch`), vật sát đất KHÔNG va chạm (xương, xiềng) | decal, không có footprint |
| Object | sprite đặt tự do, xếp chiều sâu theo y của CHÂN (`decor` sort theo y), va chạm theo `col` (footprint) | neo đáy giữa |
| Foreground | cùng sprite Object nhưng mờ 50% khi người chơi đứng sau (`drawProp` `behind`) | cao ≥110 px runtime |
| Collision | `col` = hình chữ nhật chân quanh neo (không dùng bbox ảnh) | xem mục 4 |
| Spawn | `edgePos()` lấy vòng quanh người chơi ngoài màn hình và CHỈ nhận điểm đi được (`validPos`); kẹt lặp lại thì đưa về vòng sinh hợp lệ | không cần asset |
| Interaction | vật phá (thùng, bình, chum), rương, cổng qua ải (`G.brk`, `wavePortals`) | có bản nguyên/vỡ |
Chỉ vẽ phần trong vùng camera (vòng vẽ nền/vật đã cắt theo camera). Biên map: camera bị giới hạn, rìa có hàng cây/đổ nát ngoài world và sương nhiều lớp, không viền đen.

## 2. Kích thước world (đã đo)
| Phương án | World (px) | Diện tích | Viewport thấy được (852×393, zoom 0,75 → 1136×524 world px) |
|---|---|---|---|
| A (1×, = A1 cũ) | 1670×942 | 1,57 Mpx | 1,5 × 1,8 màn |
| B (2,25×) | 2505×1413 | 3,54 Mpx | 2,2 × 2,7 màn |
| **C (4×, mặc định)** | **3340×1884** | **6,29 Mpx** | **2,9 × 3,6 màn** |
Mọi số (zoom, tốc độ, nhân vật 120 px) giữ nguyên. Tham số thử `?hmap=A|B|C` chỉ để đối chiếu.

## 3. Tỷ lệ so với nhân vật cao 120 px (hệ pixel runtime = 1 px thế giới)
Placeholder hiện tại (Am_nha1 ≈ 157×132 px runtime) QUÁ NHỎ so với nhân vật: nhà cao chưa tới 1,1 lần người. Chuẩn mới:
| Nhóm | Cao runtime | Rộng runtime | Ghi chú |
|---|---|---|---|
| Người chơi | 120 | ~50 | mốc |
| Quái thường | ≤100 | | luật cỡ quái |
| Chum/bình/thùng | 40–70 | 40–70 | vật phá |
| Bia mộ/đá thấp | 50–90 | 40–90 | |
| Cây khô | 220–320 | 120–220 | tán che khi người đứng sau |
| Nhà dân | 340–460 | 360–520 | cao 3–3,8 lần người; cửa cao ≥150 |
| Tường đổ (đoạn) | 120–200 | 200–320 | tileable theo chiều ngang |
| Tháp canh | 560–700 | 220–300 | |
| Cổng làng | 420–520 | 480–640 | cổng Ngoại Vi và Nội Vi phải CÙNG tỉ lệ/hướng |
| Quan tài/xe/giếng | 70–130 | 90–170 | |

## 4. Anchor, footprint, collision
- Neo = giữa-đáy sprite (điểm chân vật). Ghi `anchor:[x,y]` px trong ảnh nguồn.
- Footprint = hình chữ nhật sát đất quanh neo: `col=[x0,y0,x1,y1]` (px runtime, âm là bên trái/trên neo). Quy tắc: rộng ≤ 60% rộng ảnh, cao ≤ 25% cao ảnh (chỉ phần chân/móng); mái, tán, cành, nóc KHÔNG chặn. Nhà: footprint = nền nhà; cổng: hai trụ (2 footprint), lối đi giữa chừa ≥ 160 px.
- Vật nhỏ trang trí (xương, xiềng, đèn lồng nhỏ, cỏ, đá vụn, hài cốt, vũng nước) KHÔNG có `col`.
- Khoảng hở giữa hai footprint: ≥ 140 px (thân người 50 + khoảng né 90) để quái và người chơi không kẹt.
- Mục tiêu đi được: 85–90% diện tích; trung tâm (elip ~48%×48% kích thước map) không có vật cản.
- Không dùng đa giác mask ảnh; không dùng bbox ảnh làm vật cản.

## 5. Tile liền mạch
- Tile nguồn 1024×1024 (runtime thu 0,5 → 512), liền mạch cả ngang và dọc (đối chiếu: cạnh trái = cạnh phải, trên = dưới, kiểm bằng lặp 2×2). Hiện `g_amdia.jpg` chỉ 399 px nên lặp lộ; cần bản mới.
- Không ánh sáng định hướng, không vật nổi bật (tránh lặp thấy rõ); chi tiết nhỏ ≤ 12% diện tích; ≥ 3 biến thể cùng tông để pha (ghép chunk).
- Bộ chuyển tiếp (transition) đất ↔ đá lát ↔ tro: 4 mép + 4 góc.
- Định dạng: WebP q≥90 (không alpha), ≤ 300 KB mỗi tile 1024.

## 6. Quy tắc chiều sâu
- Xếp theo y của neo (chân). Cùng y thì nhỏ trước, lớn sau. Vật Foreground (tán cây, mái hiên cổng) tách thành sprite thứ hai nếu cần che người, đặt cùng neo, cao hơn.
- Bóng: vẽ bóng trong sprite hoặc để engine đổ bóng elip dưới chân; không bake bóng dài.

## 7. Định dạng và đặt tên
- Sprite: WebP lossless, alpha 0/255 (mép sắc) hoặc alpha mượt cho quầng/sương; không nền, không viền thừa, không watermark.
- Tên: `ht_<nhom>_<ten>_<so>.webp` (nhom: `ground`, `decal`, `obj`, `fg`, `edge`, `brk`); vật phá có hậu tố `_intact`/`_broken`.
- Kèm `manifest.json` mỗi gói: `{name, w, h, anchor:[x,y], footprint:[x0,y0,x1,y1]|null, layer, depth:"foot"}`.
- Canvas gợi ý: cây 256×384, nhà 640×512, cổng 768×640, tháp 384×768, tường 512×256, vật phá 128×128, decal 128–256.

## 8. Danh sách cần Gemini sản xuất — Hoang Thôn
1. **Ground** (3 biến thể + chuyển tiếp): đất nứt tro, đất nén có vệt bánh xe, đá lát vỡ rêu.
2. **Decal** (≥10): vết máu khô, vết nứt, đống tro, vũng nước đục, xương vụn, xiềng đứt, bùa rách, lá khô, mảnh gốm, vệt cháy.
3. **Object lớn** (≥12): nhà dân đổ nát ×6 biến thể, cổng làng ×1 (kèm mặt trong cho Nội Vi), tháp canh ×1, đoạn tường đổ ×4, hàng rào ×3, nhà kho, giếng, xe ngựa vỡ ×2.
4. **Object vừa** (≥14): cây khô ×4, gốc cây ×2, đá ×4, bia mộ ×4, quan tài ×3, cột đèn lồng ×3, cờ bùa ×3.
5. **Foreground** (≥4): tán cây phủ, mái hiên, xà ngang cổng, mái nghiêng.
6. **Edge/Boundary** (≥4 dải tileable ngang): rìa rừng chết, vách đá, tường đổ dài, sương (alpha).
7. **Vật phá** (6, mỗi cái nguyên + vỡ): chum lớn ×2, vại nhỏ ×2, thùng gỗ, rương gỗ (cần asset thật, hiện placeholder).
8. **Portal/cổng qua ải**: nguyên bản có sẵn (`vfx_portal_*`), cần bản hợp chủ đề Hoang Thôn.

## 9. Ngân sách texture và hiệu năng
- Mỗi map: tổng ảnh giải nén ≤ 60 MB (RGBA ×4 byte); tile 1024² = 4 MB; sprite lớn ≤ 2 MB mỗi cái; tổng sprite khác nhau ≤ 40.
- Số vật Object trong camera ≤ 60; tổng vật mỗi map ≤ 450; footprint có `col` ≤ 120.
- Không filter/shadowBlur/composite nặng; nền chỉ pattern + vật cắt theo camera.
- Mốc hiện tại (placeholder, headless): xem kết quả benchmark ở `TASK_QUEUE.md` mục 12/12 Hybrid Map.

## 10. Quy trình nhận asset
Gemini gửi gói + manifest → Claude kiểm kích thước/anchor/footprint/seamless bằng script (không sửa mỹ thuật) → đặt vào `game/assets/map/ht/` → đổi `MM`/layout của `ht_mod1/2` → benchmark → chủ game nghiệm thu.
