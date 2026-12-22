# Run East TEST01 — FINAL QA trước Locomotion (ứng viên ưu tiên, CHƯA FINAL LOCK)
Không regenerate, không sửa pixel, không tiêu credit, không đổi tốc độ gameplay (210 px/s). Số đo: script trong thư mục này; phần "toe x" đọc bằng thành phần liên thông ở 18 hàng thấp nhất rồi ghép chân bằng mắt trên storyboard 4x (bán tự động, sai số vài px).

## 1. Từng frame (alpha nhị phân, 23–24 màu, 0 màu ngoài Master — xem `../frame_report.json`)
| F | Cao | Đáy chân | Nhận xét |
|---|---|---|---|
|1|190|233|chân trước chạm, chân sau còn nhấc; 2 tay thấy |
|2|190|235|chân trước tiếp đất (toe gần như đứng yên so với F1, xem mục 5); 2 tay |
|3|193|236|tiếp đất giữa, 2 tay (tay xa dạng quả cầu nhỏ 49 px) |
|4|191|235|chân sau nhấc; **tay sau không thấy** (cẳng tay đen kết thúc ở túi hông) |
|5|191|235|chân sau đã nhấc xa; **tay sau không thấy** |
|6|189|233|2 chân chồng nhau; chỉ 1 tay (cục tròn ở ngực), **tay kia mất** |
|7|188|233|tay sau là cục tròn không có ngón; 2 chân dính thành khối tối khó đọc |
|8|183|229|giai đoạn bay, cả hai chân lơ lửng (đúng chủ ý chạy) |

## 2–3. Tay và Bát Quái (ảnh `hands_F04_F05_F06_F07_x4.png`, `../../qa/.../F03_F06_tay_zoom.png`)
- F3: đủ 2 tay (tay xa nhỏ, tối, nhìn như bi nâu). F6: chỉ 1 tay (ôm ngực, hình tròn không ngón). F4/F5: tay sau biến mất vào túi hông. F7: tay sau dạng cầu trơn. → **LỖI: mất/không rõ tay sau ở F4, F5, F6; tay dạng cầu F3(xa), F6, F7.**
- Bát Quái: tâm (x,y) F1 99,148 · F2 95,146 · F3 102,148 · F4 96,144 · F5 93,144 · F6 101,146 · F7 không thấy · F8 95,146; trượt trong ±4 px dọc, ±8 px ngang (theo hông, chấp nhận). Nhưng **hình dạng không nhất quán**: F4/F5 là túi chữ nhật có chữ, F1–F3/F6/F8 là đĩa tròn, F7 biến mất (bị tay che). → **LỖI nhận dạng, không phải lỗi vị trí.**

## 4. Tỷ lệ (Master: đầu 62 / thân 44 / chân 89 px trên cao 195)
Đầu 61–62 ở F1,2,5–8 (đúng Master); F3/F4 đo ra 55 nhưng là sai số tách vùng da cằm, mắt thấy đầu bằng nhau (cần xác nhận bằng mắt). Chân 84–92 (±5 %), thân 37–46 (F7 co 16 %, F3/F4 +5 % do thân đổ). Không phát hiện biến dạng thân, trang phục/mặt/tóc giữ đúng.

## 5. Foot sliding theo vận tốc runtime (210 px/s → đất chạy lùi 341 px sprite/s)
Chân tiếp đất dịch trong khung sprite: F2→F3 −31, F3→F4 −33, F4→F5 −30, F6→F7 −28, F7→F8 −32 px/khung; quãng này khớp **720 ms (90 ms/khung → cần −30,7)** gần như tuyệt đối. Bảng `foot_slide_timing.txt`:
| Chu kỳ | trượt đoạn chân ổn định (px/s thế giới) | trung bình |abs| tất cả đoạn | lớn nhất |
|---|---|---|---|
|600 ms|−20…−61 (chân dịch lùi nhanh hơn đất = trượt về sau)|76|235|
|640 ms|−5…−44|66|233|
|720 ms|−16…+19 (≈0)|55|231|
- **Hai đoạn lỗi cố hữu của clip (mọi timing):** F1→F2 (chân A đứng yên +3 px thay vì −31 → kẹt 1 khung ≈ 230 px/s thế giới) và F5→F6 (chân B chỉ lùi −15 → ≈ 90–110 px/s). Đây là khung tiếp đất; sửa cần tạo lại.
- Kết luận: **720 ms ít trượt nhất**; 600/640 ms làm chân "trôi lùi" 20–60 px/s ở pha chống. Đo sẵn sàng sai số ±5 px sprite.

## 6. Chuyển F8 → F1
Chân sau F8 (toe 86, đáy 229, lơ lửng) → F1 (toe 99, đáy 226): vung tới hợp lý. Chân trước F8 (159,đáy 224) → F1 (162, đáy 233): hạ cánh liền mạch. Thân: bagua (95,146)→(99,148), đỉnh đầu 47→44 (nảy 3 px sprite), XOR silhouette 37–42 % (trong dải 34–50 % của các cặp khác). **Vòng lặp mượt, không nhảy.** Riêng F1→F2 chân kẹt (mục 5).

## 7–8. Timing 600 / 640 / 720 ms bằng đúng 8 frame
Video `timing_ABC_600_640_720_1x.mp4`, `_0.5x.mp4` (A 600, B 640, C 720; cùng vận tốc/camera; vạch đất mốc 20 px, đậm mỗi 100). Khuyến nghị kỹ thuật (không phải quyết định): 720 ms ít trượt nhất, nhưng bằng chu kỳ A (Gemini) và nhịp chạy chậm; 640 ms là thỏa hiệp, trượt −5…−44 px/s. Chủ game chọn bằng mắt.

## Việc cần sửa trước FINAL LOCK (chưa làm, cần duyệt regenerate)
1. F4/F5/F6: tay sau thiếu; F6 chỉ 1 tay. 2. Hình dạng Bát Quái không nhất quán (túi chữ nhật F4/F5; vắng F7). 3. Tay dạng cầu F3(xa)/F6/F7. 4. F1/F2 và F5/F6 chân tiếp đất kẹt/lệch bước. 5. F6/F7 hai chân chồng thành khối tối.
