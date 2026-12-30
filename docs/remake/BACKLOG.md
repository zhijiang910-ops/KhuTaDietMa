# Remake 2.0 · BACKLOG DUY NHẤT
VERIFIED = đã đo/test · TECH = chạy được, chưa duyệt hoặc chưa đo máy thật · PASS = chủ game duyệt · BLOCKED = chờ quyết định/tài nguyên · TODO

| ID | Việc | Mốc | Trạng thái |
|---|---|---|---|
| R0-1 | Baseline legacy, nhánh riêng, changelog, backlog | 0 | VERIFIED |
| R1-1 | Combat Core, đạn, vùng đòn, trạng thái tách khỏi hiển thị | 1 | VERIFIED (parity 8/8) |
| R1-2 | AI quái, sinh quái, trùm tách khỏi hiển thị | 1 | VERIFIED (parity 8/8) |
| R1-3 | Bước cố định, RNG theo seed, xác định ở mọi tần số quét | 1 | VERIFIED |
| R1-4 | Save riêng, sao lưu, chuyển phiên bản, phục hồi | 1 | VERIFIED |
| R1-5 | P0: tạm dừng, NaN, thưởng đôi, mốc ải, nhập liệu | 1 | VERIFIED |
| R1-6 | CI: unit 20/20, P0 14/14, parity 9/9 | 1 | VERIFIED (GitHub Actions) |
| R1-7 | Telemetry FPS/trễ nhập/bộ nhớ/số quái | 1 | TECH (chưa đo máy thật) |
| R1-8 | Di chuyển + lướt của người chơi (`updPlayer`, `dash`) → `game/core/player.js`; bụi, gió, vệt lướt → `view/combat_view.js` | 1 | VERIFIED (parity 9/9). Móc lướt riêng từng phái (`dashSect`: `msDash`, `qcDash`...) còn ở index.html, đi cùng R1-9 |
| R1-9 | Code chiêu từng phái (`WEAPONS.*.cast`) còn gọi fx/sfx trực tiếp | 2/3 | TODO, chuyển theo từng phái |
| R1-10 | Ngân sách tải | 1 | giữ `pack_check.sh` cũ; đặt ngưỡng remake khi có asset mới |
| R2-1 | Master nhân vật + bộ Mao Sơn, animator, HUD mới, 1 lượt chơi trọn | 2 | BLOCKED: Q1, Q2 |
| R3-1 | Phục Ma, Thiên Cương song giản, Vạn Linh | 3 | BLOCKED: Q3 |
| R4-1 | Nhân tiền/linh thạch bằng cách tải lại mốc rồi giết lại quái (`coinDrop`, `ltDrop`, `soulDrop` ghi save ngay từng con) | 4 | TODO |
| R6-1 | Điểm sinh quái và tầm bắn quái phụ thuộc cỡ màn hình (`edgePos`, `caiRanged`) | 6 | TODO trước PvP |

## Lỗi có sẵn ở legacy, chưa sửa
- `test30/disu_spawn.js`: mục "tỉ lệ có Dị Sự theo điều kiện tự nhiên" LỖI như nhau ở cả hai bản.
- `test30/stat_s0.js`: 5 mục lệch golden cũ, cả hai bản. `stat_s2.js`: 1 mục lúc đạt lúc lỗi ở cả hai bản.
- Trước 12/2026 `p0_pause_touch.js`, `cai_core.js` và phần Lịch Luyện của `p0_nan.js` không bao giờ vào trận (màn Trấn Tà Lệnh giữ trận), nên kết quả xanh cũ của chúng không có giá trị.

## Quyết định còn thiếu
| Mã | Câu hỏi | Chặn |
|---|---|---|
| Q1 | Bản vẽ master thân + bộ Mao Sơn được duyệt (V06 chỉ là thử kỹ thuật) | mốc 2 |
| Q1b | Thân chung cho 4 phái: khung xương `nguon/master_rig` (chạy mượt, đổi tay đúng, đổi bộ đồ được) hay vẽ khung rời kiểu v8 (chạy 4 khung, tay không đổi)? Hai hình đang là hai nhân vật khác nhau, xem `so_sanh_chay_v8_va_khung_xuong.png`. Đề xuất: khung xương + mặc đồ Phục Ma | mốc 2, 3 |
| Q2 | Mao Sơn 3 chủ động + 2 tự động: hiện có Q, F, C, V, X. Bỏ hai nút nào? | mốc 2 |
| Q3 | Mapping kit Phục Ma; thiết kế kit Thiên Cương song giản và Vạn Linh | mốc 3 |
| Q4 | Người chơi cũ thuộc phái không còn trong đội hình: giữ, cho chọn lại hay bù | mốc 3 |
| Q5 | Thỉnh Thần (Tây Du): đổi sang tín ngưỡng trừ tà hay để ngoài alpha | mốc 4 |
| Q6 | Điện thoại thấp nhất cần hỗ trợ | mốc 5 |
