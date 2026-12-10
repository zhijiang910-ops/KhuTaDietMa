# HT-A2 · Chuẩn kỹ thuật tích hợp map (Ải 2 Nội Vi Hoang Thôn, DEV TEST) · 10/12

Trạng thái: **TECH PASS (DEV TEST)**, chưa DONE/LOCKED, chờ chủ game nghiệm thu. Không thay map production. Dùng làm mẫu cho các ải sau, KHÔNG triển khai hàng loạt.

## Mở thử
- `?dev=1&ht2=1` → Luyện Công trên map ht_a2 (có Combat Lab 20/35/50/70/100 quái + Boss, bảng DEV `#ht2P`: Collision/Entry/Giữa/Portal/Reset vật/Bất tử).
- `?dev=1&ht2=route[&sw=2]` → Lịch Luyện (ải 2: quota quái, rương, chọn nhánh, Portal).
- Nhân vật Huyền Mặc 120 px (`hm=B`) bật sẵn. Thêm `&col=1`/nút Collision để xem va chạm. Không ghi save (`persist` tắt khi `HT2_ON`). Không có tham số thì game không tải gì của map này (đã kiểm: 0 request `ht_a2`).

## Asset (`game/assets/map/ht_a2/`, nguồn gốc ở `nguon/master_amgioi/ht_a2/`)
`master.webp` (WebP lossless, kiểm từng pixel = MASTER.png), `mask.png` (STATIC_MASK, 255 đi được), `sprites/D0x_{intact,broken}.webp` (lossless), `manifest.json` (world 1672×941, entry, portal, đa giác che khuất, đáy công trình, 6 vật phá + elip va chạm). Dựng lại: `python3 -I cong_cu/claude/ht2_build.py`. Thế giới = đúng kích thước master (1 px ảnh = 1 đơn vị world, không resize).

## Va chạm
- **Tĩnh**: mặt nạ → lưới 2 px → trường khoảng cách có dấu (SDF, EDT) tính MỘT lần khi tải map. Mỗi khung chỉ nội suy SDF (O(1)/thực thể), đẩy ra theo gradient, quét đoạn đường (≤90 px) cho Lướt, lùi về vị trí hợp lệ khi kẹt góc lõm. Khoảng đệm chân = `min(r×0,7, 20)`: người chơi r14 → 9,8 px; quái `e.r×0,8`.
- **Động**: elip chân từng vật phá (`G.brk` có cờ `dst`), còn nguyên thì chặn, vỡ thì bỏ ngay.
- Boss cũng bị chặn trên map có `mask`. Spawn quái/rương/cổng/Dị Sự (`evSpot`) chỉ đặt ở ô đi được (`ht2SpawnPt`, `ht2Fix`).
- Camera giới hạn trong world (`camBound`). `AW/AH` là `let`, đặt theo map qua `setWorld` (dùng chung với MAP-HTND của phiên khác).
- Cỏ, đá vụn thấp, xương, vũng nước nhỏ vốn là ô đi được trong mặt nạ (đã kiểm các điểm mẫu).

## Vật phá (6) · TẠM
Dùng lại đường sát thương hiện có (`hit()` → `hitBrk` → `hitDst`), HP TẠM: chum 3, vại 1, thùng 2, rương 3 (gói không ghi HP). **KHÔNG rơi gì, không cộng xu/kinh nghiệm, không `qHook`** (gói ghi loot null). Vỡ → đổi sprite broken, xóa va chạm, giữ nguyên tới hết ải (không hồi sinh), `startWave` mới mới đặt lại. **D06 rương gỗ là PLACEHOLDER** (dùng sprite thùng, đánh dấu trong debug). D01=D02 và D03=D04 cùng sprite.

## Che khuất
Đa giác `gate_roof`, `tree_canopy` (từ `occlusion_review`) cắt thẳng từ master, vẽ ĐÈ lên thực thể có chân phía sau đáy công trình (`sortY` = đáy `gate_left/right` 885, `tree_base` 901). Đa giác thô, KHÔNG có alpha từng điểm ảnh nên độ đục tối đa 0,5 (mái) / 0,35 (tán) để nhân vật vẫn đọc được. **Cần lớp mái/tán trong suốt thật từ nghệ sĩ cho bản chính thức.** Các công trình khác (nhà, đống đổ nát) chưa có lớp che: nhân vật đi sau nhà thì bị nhà không che.

## Đo (đồng hồ ảo, headless phần mềm: KHÔNG đại diện iPhone/GPU)
Xem `nguon/tham_chieu/ht_a2/*.json` và `TASK_QUEUE.md` mục HT-A2. Test: `test30/ht2_collision.js`, `ht2_route.js`, `ht2_bench.js`, `ht2_leak.js`, `ht2_visual.js`, `ht2_smoke.js`.

## Quy trình cho map kế tiếp
1. Gói gồm MASTER + mask + manifest (anchor, elip, đa giác che khuất, vật phá). 2. `ht2_build.py` (lossless, kiểm pixel). 3. Khai báo `MAPS.<id>` có `mask/world/spawn/portal/camBound`. 4. Chạy 6 test trên. 5. Báo TECH PASS, chờ nghiệm thu.


## HT-A1 · Ải 1 Ngoại Vi (DEV TEST, 10/12) — cùng khung kỹ thuật, TECH/REVIEW
- **Link DEV:** Ngoại Vi Luyện Công `?dev=1&ht2=a1`; Ngoại Vi Lịch Luyện `?dev=1&ht2=route&sw=1`; Nội Vi Luyện Công `?dev=1&ht2=1`; Nội Vi Lịch Luyện `?dev=1&ht2=route&sw=2`; **chuỗi Ngoại Vi → Portal → Nội Vi** `?dev=1&ht2=route` (ải 1 = `ht_a1`, qua Portal = ải 2 = `ht_a2`; hai khu độc lập, KHÔNG ghép map; `startWave` đổi map, `buildDecor`, nạp SDF/vật phá riêng qua `ht2Use`).
- Asset `game/assets/map/ht_a1/` (master 1670×942 lossless, mask, 6 vật phá, manifest); nguồn `nguon/master_amgioi/ht_a1/` (bỏ 27 ảnh `00xx_F.png` 1912×880 trong gói: ảnh chụp gameplay không liên quan); dựng `python3 -I cong_cu/claude/ht_a1_build.py`.
- Gói KHÔNG có: che khuất (README "occlusion not separated"), EventPath/EventSpawn (chỉ có `spawn` [812,883] và `portal` [1299,325]). Đa giác che khuất `gate_roof` (độ đục 0,5) và `watch_tower` (0,45) do Claude vẽ tay trên master, đánh dấu `authored:true` trong manifest; cần lớp mái/tháp trong suốt thật.
- Sprite không baked vào master (diff PREVIEW_INTACT vs MASTER nằm trọn trong 6 hộp sprite) nên không nhân đôi. D03/D04 = `kien_hang_placeholder`, D01/D02 thùng gỗ, D05 chum, D06 vại. HP tạm: thùng 2, kiện hàng 2, chum 3, vại 1.
- Đã đo: walkable mặt nạ 37,21% (gói ghi 37,20); tới được từ spawn theo hitbox 9,8 px = 33,66%, Portal tới được ở mọi bán kính tới 28; đường hẹp nhất Spawn→Portal rộng ≥120 px (bán kính 60). Đi Entry→Portal 3,5 s, min sdf 28,9. Húc tường 8 hướng + Lướt 11.520 mẫu: 0 xuyên (3 cỡ màn). 20/35/50/70/100 quái + Boss: 0 trong tường/ngoài world. 6 vật phá vỡ, vô va chạm sau vỡ, không rơi gì, không hồi sinh. Lịch Luyện: quota 105–118, spawn 0 trong tường, Portal chỉ khi đủ quota; chuỗi sang Nội Vi đúng (map ht_a2, world 1672×941, đứng tại [166,882], 6 vật phá mới). 5 Dị Sự: xuất hiện và quái Dị Sự đều trong vùng đi được (min sdf 24,6), 0 lỗi.
- Benchmark Ngoại Vi vs map cũ (50 và 100 quái, 2 vòng, 3 cỡ màn): FPS tương đương trong nhiễu (956×440 100 quái: 54,1/51,5 vs 51,4/53,3). Rò rỉ: 6 chu kỳ luân phiên Ngoại/Nội Vi, DOM/listener/heap/ảnh phẳng.
- **Lỗi của HT-A2 phát hiện lúc làm A1 và đã sửa:** `startWave` gọi `spawnBrk` sau `ht2Dst` nên ở chế độ Lịch Luyện 6 vật phá bị xóa (chỉ Luyện Công có). Nay `spawnBrk` trên map mặt nạ chỉ dựng 6 vật phá cố định.
- Còn lại: cổng Ngoại Vi (rộng ~444 px) lớn hơn cổng Nội Vi (~289 px) ~1,5 lần dù cùng kiểu (đá nứt, xà gỗ, mái ngói, cờ đỏ, ma trơi lam, cùng hướng chéo); cần nghệ thuật chỉnh nếu muốn cùng tỉ lệ. Camera zoom ở 550×278 thấy gần hết map nên quái có thể sinh gần (min 65 px). Chưa kiểm iPhone/GPU thật.
