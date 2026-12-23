# RUN EAST TEST03 — Controlled Pixel Retouch (0 credit PixelLab, không generation)
TEST01 (`../frames/`) và TEST02 POC (`../test02_inpaint_poc/`) giữ nguyên, không ghi đè. TEST03 ở `frames/`. F06 của TEST03 = F06 sau Inpaint (đã chấp nhận kỹ thuật), chưa FINAL LOCK. Chu kỳ 720 ms (90 ms/khung), canvas 256², root anchor, Master V3.18 không đổi.

## Kiểm chứng (`verify_test03.json`, script `retouch_test03.py` + `build_deliverables.py`)
- Alpha 8/8 khung **giống hệt TEST01** (silhouette không đổi), chỉ {0,255}.
- 0 màu ngoài palette Master (mọi pixel mới lấy từ bảng; script assert).
- Đáy chân/anchor không đổi (F01–F08: 233,235,236,235,235,233,233,229).
- Pixel đổi so với TEST01: F03 164 · F05 71 · F06 118 (Inpaint) · F07 213 · F01/F02/F04/F08 **0**. Bản đồ chênh lệch: `diff_map_F03/F05/F06/F07_*.png` (đỏ = pixel đổi).
- Chân, tà áo, mặt, tóc, trang phục: không đụng (nằm ngoài vùng sửa). Foot sliding và vòng lặp F08→F01 giữ nguyên số đo TEST01 (không đổi chân) — xem `../final_qa/`.

## Đã sửa (chỉ cụm pixel nhỏ, trong silhouette sẵn có, màu có sẵn, không gradient/AA/blur, không chép bàn tay giữa các tư thế)
| Khung | Sửa |
|---|---|
| F03 | tay xa: khối nâu lẫn → nắm đấm có 3 rãnh ngón + rãnh ngón cái; tay gần: khối phẳng → cùng ngôn ngữ nắm đấm (thêm để đồng bộ trong khung) |
| F05 | tay trước: quả cầu trơn → nắm đấm 3 rãnh ngón + ngón cái |
| F06 | giữ kết quả Inpaint POC (118 px) |
| F07 | tay trước (nhỏ, lốm đốm) và tay sau (cầu lớn ở hông) → nắm đấm có rãnh ngón |
Nắm đấm vẽ tham số theo từng silhouette (sáng góc trên-trái, bóng dưới, rãnh ngón phía khớp ngón), không sao chép từ F06.

## KHÔNG sửa được bằng chỉnh pixel cục bộ → giữ nguyên frame nguồn (đánh dấu)
1. **Bát Quái F04/F05 (hình túi chữ nhật bo góc, có quai bên trái):** lỗi nằm ở HÌNH DẠNG, khác đĩa tròn F01–F03/F06/F08. Đổi thành đĩa tròn buộc phải bớt/thêm pixel viền → đổi silhouette (bị cấm). Thử khử nhiễu màu: 0 pixel cần đổi (màu đã sạch). **Cần tạo lại cục bộ (Inpaint) nếu muốn.**
2. **Tay sau F04/F05:** cẳng tay đen kết thúc vào túi; không vẽ thêm chi thể (được coi là che khuất theo phối cảnh, đúng quy tắc "không vẽ thêm chi thể nếu che khuất tự nhiên"). Không có bằng chứng bàn tay nằm ở vị trí nào khác.
3. **Bát Quái F07:** bị nắm đấm sau che hợp lý, giữ nguyên (không ép nhìn thấy).
4. **Tách hai chân F06/F07:** kiểm bằng mắt ở 12x: F06 chân sau gập ra sau và chân trụ tách bằng khoảng trống nền; F07 gối nâng và chân trụ đọc được qua viền tối. Phần đùi vẫn là khối tối cùng tông; muốn rõ hơn phải thêm đường viền (16,16,20) dọc ranh giới đùi — nằm trong palette nhưng dễ ra nét tuỳ ý chạy dọc đùi; **không làm, để chủ game quyết** sau khi xem video.

## Lỗi còn tồn tại
- Bát Quái F04/F05 hình túi (mục 1). Chênh hình Bát Quái giữa các khung vẫn còn.
- F06 vẫn chỉ 1 tay thấy được (tay kia che khuất); F01/F02/F08 chưa chỉnh (không báo lỗi).
- Rãnh ngón vẽ theo công thức nên mọi nắm đấm cùng phong cách; hướng khớp ngón quay phải đúng với hướng chạy nhưng nắm F07 sau (hông) có thể muốn quay xuống — chủ game xem.
- Hai điểm tiếp đất F01→F02 và F05→F06 kẹt chân (foot sliding) vẫn còn, vì chân không đụng.

## Bàn giao
Storyboard 3 phiên bản `storyboard_TEST01_TEST02_TEST03_2x.png`; GIF `run_loop_TEST03_1x_720ms.gif`, `run_loop_TEST03_0.25x_2880ms.gif`; video `video_hoang_thon_TEST01_vs_TEST03_1x.mp4` và `_0.5x.mp4` (trái TEST01, phải TEST03, cùng vận tốc 210 px/s, chu kỳ 720 ms); spritesheet 2048×256.
PixelLab: 0 credit (số dư 31,5/40 không đổi). Không merge main, không FINAL LOCK.
