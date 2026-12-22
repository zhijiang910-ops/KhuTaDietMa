# RUN EAST TEST01 (PixelLab) — báo cáo

Trạng thái: REVIEW (chờ chủ game + ChatGPT nghiệm thu). Không FINAL LOCK, không đụng game/runtime.

- Master: `01_MASTER_V3_18_FINAL_E1_E7_256x256.png`, SHA-256 khớp `f865d2bb…1a76`, 256×256 RGBA, 25 màu.
- Công cụ: PixelLab `/v2/animate-with-skeleton-v3` (beta), canvas 256×256 gốc, không hạ độ phân giải, 8 khung/1 lần gọi, seed 7, 1 lần duy nhất (không regenerate).
- Cách dựng chuyển động: `/estimate-skeleton` cho Master và K01–K04 (TEST01 chỉ dùng làm tham chiếu tư thế); 8 khung xương = K01, nội suy, K02, nội suy, K03, nội suy, K04, nội suy. Khung đầu = Master (khung xương Master).
- Prompt (description): xem `pixellab_params.json` (không có vũ khí/VFX, tay trống). action=run, direction=east, view=side.
- Credit: 3 generations (skeleton v3 8 khung) + 0.5 (5× estimate-skeleton) = 3.5. Số dư: 40 → 36.5/40 generations; USD 12.0 không đổi.
- Không dùng tài nguyên REJECTED, không retouch/ghép chi thể/pixel; khung lưu nguyên đầu ra PixelLab.

## Kiểm tra từng khung (`frame_report.json`)
Tất cả: 256×256, alpha chỉ {0,255}, 23–24 màu, 0 màu ngoài bảng Master (extra=0). Cao 183–193 px (Master 195).
Chân (đáy bbox, anchor 235): f1 233, f2 235, f3 236, f4 235, f5 235, f6 233, f7 233, f8 229 (giai đoạn lơ lửng).

Quan sát bằng mắt (storyboard 4x): hai chân luân phiên thật, tay đánh ngược chân, có tiếp đất, đạp, thân ngả theo. Hai chi tiết cần chủ game soi:
1. f3 và f6: tay sau bị che sau thân, chỉ còn một nắm tay trước ngực (bàn tay sau không thấy rõ) — nghi mất một bàn tay.
2. Chi tiết tóc/vạt áo/đai có thay đổi nhẹ giữa các khung; bát quái đeo ở hông trái dịch vị trí và có lúc nằm sau vạt áo (f4, f6).
Chưa kiểm: đồng bộ bước chân với tốc độ di chuyển (video chạy ~6 px/khung, chưa đo trượt chân); độ mượt vòng lặp f8→f1.

## Tệp
frames/f1–f8.png, spritesheet 2048×256, storyboard 1x/4x NN, GIF 1x (80 ms/khung), 0.5x (160 ms), 0.25x (320 ms), video `run_east_test01_hoang_thon_956x440.mp4` (nhân vật 120 px NN-resize 0,615, camera đi theo trên nền Hoang Thôn), `MANIFEST_SHA256.txt`.
