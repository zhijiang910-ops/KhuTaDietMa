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
