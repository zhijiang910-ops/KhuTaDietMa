# Run East TEST01 — so sánh A/B (DEV TEST, chưa phải nghiệm thu)

Link iPhone (artifact riêng tư của chủ game): https://claude.ai/artifact/DLwJnCMGsKSq15U6NZ8LRt
Mã nguồn trang: `game/dev/run_ab/` (độc lập, KHÔNG nạp vào game, KHÔNG đổi animation mặc định).

## Phạm vi thật
- Trang độc lập, KHÔNG chạy trong engine game thật. Mô phỏng đúng thông số `hm318.js`: root (129,235), 120/195, NN, tọa độ pixel màn hình nguyên, camera làm tròn, 210 px/s, map Hoàng Thôn.
- A = 6 khung Gemini hiện hành (atlas `huyen_mac_v318`, 120 ms/khung = 720 ms). B = 8 khung TEST01 nguyên bản (commit 58116a7), mặc định 90 ms/khung = 720 ms (cùng chu kỳ → cùng bước chân/giây); nút đổi 80 ms (640 ms, như GIF đã giao).
- Cả hai ẩn kiếm (B không có socket kiếm). Idle trong B = Idle Gemini (TEST01 không có Idle); Idle→Run→Idle là chuyển cứng, chưa có Run Start/Stop.
- Điều khiển: cần cảm ứng / WASD, hoặc tự động Idle 1,5 s → Run 3 s → Idle 1,5 s. Chia đôi A|B, 0.5x, vạch đất (mốc 40 px) để nhìn trượt chân.

## Số đo tự động (`analysis_foot_anchor.py`, thô)
| | A Gemini | B PixelLab |
|---|---|---|
| Chu kỳ | 720 ms | 720 ms (90 ms) / 640 ms (80 ms) |
| Đáy chân so anchor 235 | 235 mọi khung (std 0,00 px) | 229–236, std 1,27 px thế giới (f8 lơ lửng, f1/f6/f7 = 233) |
| Lệch thân so root X | std 0,58 px | std 0,37 px; thân lệch trái ~3 px thế giới so root |
| Cao thân | 109,5–116,9 px | 112,0–118,2 px |
| Nối f_cuối → f1 | chân Δ 42,5 px, đáy 0 | chân Δ 25,5 px, đáy lệch 4 px sprite |
| XOR silhouette liên tiếp | 34–51 % | 34–50 % |
- Trượt chân: chỉ đo được vài đoạn (chân tiếp đất đổi chân giữa các khung nên phép đo "chân thấp nhất" không tin cậy). A: 18–46 px/s trên 3 đoạn đo được. B: 8–25 px/s ở 2 đoạn, 177–295 px/s ở 2 đoạn (nghi do đổi chân, chưa kết luận). Kết luận: CHƯA đủ dữ liệu định lượng, cần mắt người trên vạch đất.
- Biến dạng tay chân, vị trí Bát Quái, độ tự nhiên bước chạy, chuyển trọng tâm: không đo tự động, xem bằng mắt (video, trang). Hai nghi vấn cũ giữ nguyên: tay sau f3/f6, Bát Quái f4/f6.

## Hiệu năng (Chromium headless, 852×393 @3x, KHÔNG GPU, KHÔNG iPhone)
| Chế độ | CPU 1x FPS / p95 / heap | CPU ×4 FPS / p95 |
|---|---|---|
| A | 60 / 16,7 ms / 9,5 MB | 25,6 / 50,1 ms |
| B | 60 / 16,7 ms / 9,5 MB | 28,8 / 50,0 ms |
| Chia đôi | 60 / 16,8 ms / 9,5 MB | 21,6 / 66,6 ms |
Chênh A/B nằm trong nhiễu. Heap đọc giống hệt (9,54 MB) → coi là chưa đủ phân giải, không kết luận bộ nhớ. Cần chủ game đọc bảng FPS/heap trên iPhone (Safari không có heap).

## Video
`AB_run_east_1x.mp4` (60 fps) và `AB_run_east_0.5x.mp4`: trái A, phải B, cùng camera/vận tốc/map, Idle 1 s → Run 3 s → Idle 1 s. Dựng bằng PIL mô phỏng cùng công thức (`make_ab_video.py`), không phải quay màn hình thiết bị.

Không regenerate, không retouch, không tiêu credit, không đổi gameplay, không merge main, không FINAL LOCK.
