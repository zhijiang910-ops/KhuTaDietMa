# ART DIRECTION V2 · BÁO CÁO KIỂM KÊ (09/12)
> **TRẠNG THÁI (cập nhật 09/12, chủ game chốt): V2 = hướng chính thức, đang THỬ NGHIỆM qua `?art=v2` (V1 vẫn mặc định). Quy chuẩn đầy đủ: `AI_RULES.md` mục 9.** Phần kiểm kê bên dưới là bản ghi lúc bắt đầu, chưa thay đổi mỹ thuật tại thời điểm đó.

> **Cập nhật hiệu năng 09/12 (điều tra DOM + stress 30 phút):** số "DOM 5711" là bộ đếm CDP gồm node đã tách chờ GC (dao động 3000–5100 ở cả V1 và V2), không phải rò rỉ; DOM thật V1 ≈1280, V2 ≈1313. Stress 30 phút song song V1/V2 (21 chu kỳ Lịch Luyện + Pause/Resume + Bỏ trận + Combat Lab Boss): FPS tương đương trong nhiễu, heap/DOM/listener/timer/animation phẳng sau khởi động, 0 lỗi JS. Bảng hiệu năng DEV `?perf=1` có 1% low, P95/P99, DOM, heap để chủ game tự đo trên iPhone. Chưa kiểm GPU/iPhone thật nên chưa chuyển V2 mặc định. Chi tiết: `TASK_QUEUE.md`, `nguon/tham_chieu/art_v2_stress/`.


Phạm vi: chỉ đo và đề xuất. Không đổi mỹ thuật, gameplay, công thức, UI, Cáo Thị, Dị Sự. Asset V1 nguyên vẹn.
Công cụ mới (chỉ đo, không đụng game): `cong_cu/claude/test30/art_audit.js`. Số liệu thô: `docs/art_audit_956x440_09-12.json`.

## 1. Kiểm kê VFX môn phái (file trong `game/assets`)
| Phái | Icon (file/KB) | VFX (file/KB) |
|---|---|---|
| Mao Sơn | 14 / 1430 | 25 / 2418 |
| Thiên Cương | 14 / 1558 | 24 / 3102 |
| Trảm Yêu Ty | 14 / 1321 | 23 / 3528 |
| Phá Sát | 14 / 1275 | 25 / 1649 |
| Cửu U | 16 / 1708 | 15 / 3008 |
| Truy Nguyệt | 14 / 1402 | 18 / 1009 |
| Câu Hồn (ẩn) | 11 / 984 | 7 / 1105 |
| Bạch Cốt (ẩn) | 11 / 239 | 9 / 1076 |
43 VFX có cạnh ≥512 px (nặng nhất ~325 KB). Ba phái Mao Sơn/Thiên Cương/Trảm Yêu đang FINAL_LOCKED: mọi đề xuất dưới đây cho các phái này cần lệnh mở khóa của mày.

## 2. Đo che khuất (956×440 DPR2, Luyện Công, 8 quái giả, mỗi chiêu đo ~4–6 s)
occH = % diện tích hộp nhân vật bị lớp phủ trước che (p95). Trừ "nền" (đứng yên, đã gồm aura/viền của chính nhân vật).
| Phái | nền | Q | F | C | X | V | cả 5 chiêu trong 0,8 s |
|---|---|---|---|---|---|---|---|
| Mao Sơn | 17 | 28 | **67** | 30 | 40 | 19 | **88** |
| Thiên Cương | 63* | 60 | 72 | 60 | **94** | 68 | **96** |
| Trảm Yêu | 31 | 57 | **73** | 56 | **73** | 36 | **100** |
| Phá Sát | 31 | 44 | 29 | 26 | 46 | 33 | 20 |
| Cửu U | 56* | 38 | 32 | 32 | 44 | 37 | 32 |
| Truy Nguyệt | 7 | 13 | 28 | 27 | 49 | 24 | 47 |
| Câu Hồn | 6 | 18 | 24 | 31 | 18 | 21 | 55 |
*nền cao do chính aura/chuông của phái đứng sau/trên nhân vật; đọc theo mức tăng so với nền.
- **Che nặng (tăng >35 điểm so với nền):** Mao Sơn F, Trảm Yêu F và X, Trảm Yêu cả 5 chiêu (100%), Thiên Cương X và cả 5 chiêu, Truy Nguyệt X, Mao Sơn cả 5 chiêu.
- **Độ rối toàn màn** (tổng diện tích lớp phủ × độ đục / diện tích màn, nền ~6–9%): đỉnh ở Trảm Yêu X (18% p95, 26% max), cả 5 chiêu Mao Sơn/Trảm Yêu (21%); số lượt vẽ đồng thời đỉnh 61 (Mao Sơn), 49 (Trảm Yêu).
- **Cảnh báo nguy hiểm (occHz):** số đo nhiễu (hộp cảnh báo thử đặt cạnh người, lẫn hiệu ứng nền của chính phái). Có tín hiệu lệch đáng ngờ ở Trảm Yêu F (85%), Phá Sát X (100%), Truy Nguyệt X (87%): cần đo lại bằng vùng cảnh báo thật của Boss (Telegraph Engine) trước khi kết luận.
- **Chưa đo được:** che quái (`occE` trả null, hook chưa bắt được sprite quái); FPS máy thật.

## 3. Phân loại đề xuất (chờ mày duyệt)
- **Giữ nguyên:** Cửu U (che ≤ nền +0…), Phá Sát (trừ X vùng cảnh báo), Truy Nguyệt Q/F/C/V, Câu Hồn (đang ẩn), Mao Sơn Q/C/V, Trảm Yêu V.
- **Cần tinh chỉnh (giảm độ đục/cỡ lớp phủ phía trước, đẩy lớp phụ ra sau nhân vật):** Mao Sơn X, Thiên Cương Q/F/C/V, Trảm Yêu Q/C, Truy Nguyệt X, Phá Sát X.
- **Cần làm lại tổ hợp (bỏ lớp thừa):** Mao Sơn F, Trảm Yêu F + X, Thiên Cương X.
- **Luật chung đề nghị:** vật thể 3D đặc giữ đục nhưng chỉ ở sau/cạnh nhân vật; lớp phủ trước nhân vật ≤ 25% hộp nhân vật; tối đa 3 lớp mỗi chiêu; đòn kết thúc mới được to.

## 4. Combat HUD: chi tiết trang trí dư (không bỏ chức năng)
- 69 khối `<style id=…>` chồng nhau; **4 thế hệ asset HUD cùng tồn tại**: `ui/hud` (3,4 MB/23 file), `hud_v2` (0,3), `hud_v3` (0,2), `hud_v5` (1,3, tổng 209 file ≈ 5,2 MB).
- Ứng viên giảm trang trí (giữ nguyên bố cục và chức năng): ống + ngọn lửa + Thái Cực/Ấn trên thanh trung tâm (giữ % và tên), lớp texture/viền phát sáng vòng Nộ Thần Giáng, góc hồi văn và phù văn hai bên Phù Văn thông báo, khung đồng nhiều lớp quanh tiền tệ trong trận, quầng/bóng của orb Huyết–Linh Châu, vòng viền đôi quanh nút kỹ năng, lớp HD-2D (bụi, vignette, rim) chồng thêm trên vignette cũ.
- Gom khối CSS và bỏ asset thế hệ cũ chỉ làm sau khi V2 chạy ổn (rollback = giữ cả hai).

## 5. Phương án môi trường thử V2 (chưa triển khai)
- **Công tắc:** `?art=v2` (hoặc `localStorage tdst_art`), mặc định V1. V1 không bị sửa file.
- **Ảnh JS:** thư mục song song `game/assets_v2/` + `manifest.json` (danh sách ảnh bị thay). Tại chỗ gán `Image.src` có sẵn (đã có bộ chặn `__bootQ` ở đầu trang) chỉ đổi đường dẫn khi V2 bật và ảnh có trong manifest; ảnh không có thì dùng V1. Chỉ tải manifest khi V2 bật.
- **Ảnh CSS (border-image, nền):** `assets_v2/art_v2.css` nạp khi V2 bật, ghi đè theo selector (cách `caoThiV3` đã làm).
- **So sánh:** phím tắt dev + nút ở bảng `?dev=1` đổi V1/V2 tại chỗ; chế độ chia đôi dùng lại VFX Studio. Chạy lại `art_audit.js` cho cả hai để có số liệu trước/sau.
- **Rollback:** tắt cờ hoặc xóa `assets_v2`; V1 không đổi.

## 6. Phương án sprite nhân vật 200 px, canvas 256×256 (chưa triển khai)
- Hiện tại: con rối `PUPPET_SPEC` canvas 128, nhân vật cao 104 px thế giới (vẽ 1:1, ghim theo 5 tọa độ), va chạm `P.r` tách riêng khỏi sprite.
- Đề xuất: `PUPPET_SPEC_256` (CANVAS 256, chiều cao 200, các mốc đầu/cổ/hông/chân/cột sống/chốt tay nhân đôi ở hệ 256 do bên làm sprite cung cấp) chọn theo `naturalWidth` của ảnh. Vẽ với tỉ lệ 104/200 = 0,52 nên **nướng sẵn một lần** (`bakeFor`) về đúng kích thước màn hình rồi mới ghép lên canvas để không mờ/răng cưa. Chốt tay, socket vũ khí, nhún/nghiêng chạy (đang là số nguyên pixel) quy đổi sang đơn vị thế giới. Hitbox, tốc độ, tầm và công thức không đụng. Cần: mốc tọa độ + 1 ảnh mẫu 256 để thử trước khi làm cả bộ.

## 7. Bảo toàn asset V1
Không file nào bị đổi/xóa trong đợt này. Chỉ thêm: `art_audit.js`, `docs/art_audit_956x440_09-12.json`, file báo cáo này.

## Câu hỏi cần mày quyết
1. Mở khóa tạm 3 phái FINAL_LOCKED để chỉnh VFX (Mao Sơn F/X, Thiên Cương X, Trảm Yêu F/X)?
2. Duyệt luật "lớp phủ trước nhân vật ≤ 25%, tối đa 3 lớp"?
3. Duyệt cơ chế V2 `?art=v2` + `assets_v2/` ở mục 5 để tao dựng khung?
4. Gửi mốc tọa độ + ảnh mẫu sprite 256 để tao làm bộ nướng.

## 8. Trấn Tà Lệnh V2 + Avatar HUD V4 (11/12, TECH REVIEW, DEV `?ttl=1&av4=1..6`)
- **Asset:** chỉ bản production của gói (`intro_nghi_thuc_linh_lenh` 01a/01b/01c/02/03/04/05, `reward_fx/fx_exp_orb`), WebP lossless trùng từng pixel PNG gốc, một mật độ theo kích thước hiển thị. KHÔNG dùng `legacy_unused_runtime`, không dùng tranh placeholder Nội Vi (`03b`), không dùng mặt nạ `06` (tranh Ngoại Vi đã hòa sương sẵn). `combat_hud/compat` của gói TRÙNG từng pixel với Cáo Thị V3 đang chạy (`hud_v3`) nên giữ nguyên, không nạp lại.
- **Code demo rà soát, không chép:** demo đo `getBoundingClientRect` mỗi khung và đổi width/height từng bộ phận; bản game dựng bố cục một lần, mỗi khung chỉ đổi transform/opacity/clip-path, đo đích MỘT lần lúc bắt đầu thu (đổi cỡ màn → chốt về trạng thái đã đáp). Demo co trục đồng 62% chiều cao (thực chất là nén); bản game giữ đúng tỉ lệ 920×84/48.
- **Hiệu năng (headless Chromium, không đại diện iPhone/GPU thật):** nghi thức 1,8 s: 109 khung, tối đa 16,8 ms, 0 khung >20 ms, 11–14 lần dàn trang cả nghi thức. Combat 50 quái sau khi lĩnh lệnh, V1 vs TTL (FPS / 1% low): 956×440 53,4/27,5 vs 54,6/29,9; 852×393 (4 lượt) 58,8/32,0 vs 57,7/32,4; 550×278 60,1/59,5 vs 60,0/53,0 (1% low dao động 26–43 giữa các lượt cùng cấu hình). Heap sau thu gom rác: 9,54 MB cả 4 cấu hình. vòng rAF của TTL dừng khi không có hiệu ứng.
- **Avatar V4:** repo CHƯA có bộ Master V4 khóa; chỉ thử bằng 6 ảnh tham chiếu 256 px của gói (`assets_v2/ttl/avatar_v4`). Ảnh có sẵn khung tròn + huy hiệu lục giác nên ẩn khung V5, cấp hiện trên huy hiệu.

### 8.x Khung bảng tên + EXP Huyền Thiết (gói bổ sung `avatar_hud`, 11/12)
- Thay khung tên/EXP cũ khi bật `?av4=N`: bảng 01 trượt sau mép phải vòng avatar (bán kính vòng đo trên ảnh V4: 90/256, tâm y 135/256), rộng tối đa 5,1×bán kính và dừng trước thanh tiến độ trên cùng 6 px; tên căn giữa (dài thì "…"), ống EXP fill 03 cắt theo % đúng rãnh (x 80, y 113, 256×14 trên ảnh 2x), % bên phải rãnh; huy hiệu 04 đè huy hiệu in sẵn trong ảnh V4; buff vuông 05 / debuff tròn 06 cho `#stBar` (vị trí giữ như Combat HUD).
- Đo lại vị trí chỉ khi đổi cỡ màn (không đo mỗi khung). Test `ttl_test.js` 21/21 và `ttl_avatar.js` ở 956×440, 852×393, 550×278.
- Lỗi asset: khung 01 còn bóng chữ "Tiêu Dao Đạo Sĩ", "EXP", "72%" mờ và vạch fill cũ ~72% trong rãnh; cần bản sạch để thay file cùng tên `ah_01.webp`.

### 8.y Sửa hiển thị Avatar V4 (12/12)
- (12/12) Sửa hiển thị Avatar V4: mask chỉ phần thân dưới vai (ngoài vòng r 93/256, tâm 128,141.4) để giữ tóc/mũ/phụ kiện pop-out, bỏ box-shadow tím cũ của #avaBtn lọt qua vòng; huy hiệu cấp to .5×nút, chữ 'Cấp' trên số, cấp 1/9/10/90/100/180 nằm trong lòng lục giác 6 avatar × 3 cỡ. Đo: 6 avatar × 6 cấp × 3 cỡ = 108/108 trong lòng huy hiệu, không chồng; ttl_test 21/21, ttl_avatar 12/12 mỗi cỡ; FPS headless 956×440 (50 quái) bản cũ 48,4 / bản mới 51,5 (nhiễu).

## 9. Mao Sơn VFX V7 (12/12, TECH REVIEW)

- Phạm vi thực tế: chỉ phần mỹ thuật hiển thị của ABC Mao Sơn, bật bằng `?msv7=1`, hướng East. Không mở khóa gameplay (sát thương, hitbox, tốc độ đánh, timing, hoạt ảnh).
- 11 asset V7 (nguồn giữ nguyên trong `nguon/master_amgioi/ms_vfx_v7/`), texture runtime webp lossless nhẹ (tổng ~0,85 MB, chỉ tải khi có cờ). VFX cũ không đụng, rollback bằng tắt cờ.
- Chưa có: Huyền Mặc V3.18, Đào Mộc Kiếm V1, 15 frame ABC (không có trong repo). Thử nghiệm dùng Huyền Mặc V2 120 px và kiếm mặc định. Kết luận phụ thuộc các asset này chưa thể chốt.
- Benchmark (Combat Lab 50 quái, nền Hoang Thôn Ải 2, V1 so V7): xem TASK_QUEUE. Headless phần mềm, chưa kiểm GPU/iPhone thật.
- Điểm cần chủ game duyệt riêng: chuỗi A→B→C chỉ là mô phỏng hình ảnh trên gameplay hiện tại (B vốn là kiếm, C vốn là đạn ngang).

> (12/12) Mục 9 (Mao Sơn VFX V7) thuộc pipeline mới đã **CANCELLED**; mã đã gỡ khỏi game, tài nguyên lưu ở `nguon/pipeline_huy_tham_khao/` chỉ để tham khảo.

> (12/12) Art V2 đã là bản chính thức duy nhất trên `main` (không còn tham số kích hoạt); xem `AI_RULES.md` mục 9.

## 10. Đồng bộ mỹ thuật 28/12 (TECH REVIEW) và danh sách CẦN VẼ LẠI

Đã làm bằng tài nguyên có sẵn + mã (xem dòng `ART-POLISH` trong `TASK_QUEUE.md`): màn thua/thắng đồng bộ với Lịch Luyện, V3.18 vào sảnh/Nhân Vật/Tạo nhân vật (Mao Sơn), nền Hoang Thôn bớt lặp bằng mẫu nền 3×3 tile + mảng tông đất nướng một lần, nhãn phím kỹ năng to hơn.

**Chưa giải quyết được bằng mã, cần tài nguyên mới (phía Gemini/ChatGPT; PixelLab bị cấm):**
1. **Nền đất Hoang Thôn không lặp:** 3–4 biến thể tile liền mạch (đất khô, đất ẩm, rêu, nền gạch vỡ) + tile chuyển tiếp. Mã hiện chỉ trộn tông, không tạo chi tiết mới.
2. **Biến thể decal xương/sọ/đèn cột:** hiện 1 sọ + 1 cột đèn lặp nhiều lần trong cùng khung hình. Cần 4–6 biến thể mỗi loại (cùng cỡ, hướng khác nhau).
3. **Sprite V3.18 cho 5 phái còn lại** (sảnh/Nhân Vật vẫn dùng sprite cũ cho phái không phải Mao Sơn).
4. **Tiêu đề màn thua/thắng dạng ảnh chữ bút lông (tuỳ chọn):** hiện dùng chữ serif để khớp các tiêu đề menu; nếu muốn giống logo/Trấn Tà Lệnh thì cần 2 ảnh (HỒN PHI PHÁCH TÁN, TRẢM TÀ ĐẠI THẮNG).
5. **Avatar góc trái sảnh:** vẫn là chân dung pixel, trong khi trong trận dùng Avatar V4 (tranh vẽ). Cần quyết định dùng Avatar V4 cho sảnh (mã làm được, chưa làm vì ngoài phạm vi đã duyệt).

**Kiểm thử 28/12 (headless phần mềm, chưa GPU/iPhone thật):** `map_bench.js` Hoang Thôn Lịch Luyện, ~45–50 quái, 3 vòng xen kẽ bản trước (`61cf1b0`) và sau:
| Viewport | FPS trước (3 vòng) | FPS sau (3 vòng) |
|---|---|---|
| 956×440 | 59,6 / 59,7 / 58,5 | 57,6 / 60,0 / 59,2 |
| 852×393 | 59,3 / 60,0 / 60,0 | 59,9 / 59,8 / 60,0 |
| 550×278 | 60 / 60 / 60 | 60 / 60 / 60 |
Không thấy suy giảm vượt nhiễu. Lưu ý: bản đầu của nền (một lớp phủ tông toàn màn vẽ mỗi khung) làm 956×440 tụt 5–8 FPS ở cả 2 vòng đo, nên đã thay bằng mẫu pattern nướng sẵn (không thêm lớp phủ). `sect_smoke` 7 phái: 0 lỗi, 0 ảnh tải muộn; `audit_404`: 395 request, 0 lỗi 404, 0 lỗi JS. Số liệu thô: `nguon/tham_chieu/art_polish_28_12/bench_fps.json`.

