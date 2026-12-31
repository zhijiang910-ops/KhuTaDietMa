# Chiêu F, loạt đấm: quyền phong (đấm, không phải chưởng), 31/12
Đính kèm: `37_SO_DO_QUYEN_PHONG.png`, `F_quyen_tia_gpt.png`, `22_MAU_NAM_TAY.png`

```
Vẽ spritesheet hoạt ảnh hiệu ứng game 2D: MỘT CÚ ĐẤM THẲNG của võ tăng, lực đấm hiện thành khối nắm đấm lửa lao tới và nện vào mục tiêu. Ảnh ngang 1536x1024, 6 khung, 3 cột 2 hàng, mỗi ô 512x512, đọc trái sang phải, trên xuống dưới. Đây là 6 thời điểm nối tiếp của CÙNG MỘT cú đấm.

Hình 1 (37_SO_DO_QUYEN_PHONG) là sơ đồ BẮT BUỘC theo: vị trí, cỡ và hình khối trong từng ô. Nhân vật và chữ chỉ để chỉ chỗ, KHÔNG vẽ vào.
Hình 2 (F_quyen_tia) chỉ lấy NÉT LỬA: mảnh, sắc, gọn, sáng vừa phải, nhiều khoảng trống. KHÔNG lấy bố cục: hình đó lửa xòe từ tay ra nên giống chưởng.
Hình 3 (22_MAU_NAM_TAY) là dáng nắm tay trần để lấy hình mặt đấm.

PHẢI RA CÚ ĐẤM, KHÔNG PHẢI CHƯỞNG:
- Phần nặng nhất nằm ở ĐẦU TRƯỚC: một mặt nắm đấm TÙ, đặc, thấy rõ 4 đốt ngón tay xếp dọc, dựng bằng vài mảng lửa đơn giản. Phía sau thon nhỏ dần về phía tay.
- Lửa KHÔNG xòe rộng từ tay ra, KHÔNG thành tia, KHÔNG thành luồng phun, KHÔNG thành quả cầu, KHÔNG xòe hình quạt.
- Khi trúng thì nổ DẸT theo mặt phẳng dựng đứng ngay trước mặt đấm, như nện vào tường: tia văng lên trên và xuống dưới, không nổ tròn đều hình sao.

1 NÉN: chớp sáng mỏng dẹt dựng đứng ngay mặt găng.
2 BẬT: khối nắm đấm lửa còn nhỏ vừa rời tay, đuôi ngắn.
3 LAO: khối nắm đấm to, đặc và rõ 4 đốt nhất, hai vệt gió sắc ôm trên dưới, đuôi mảnh.
4 TRÚNG: mặt đấm hơi bẹp lại, một vòng sốc mảnh dựng đứng bật ra, tia văng lên và xuống. Sáng nhất.
5 VỠ: khối nắm đấm vỡ thành mảnh lửa văng lên, xuống, đuôi đứt.
6 TÀN: vài tia mảnh, gần hết.

Lõi vàng sáng, viền cam đỏ, vài sợi XANH NGỌC #3FE0C0 mảnh khoảng 10% ở vệt gió. Mảng đơn giản, thu nhỏ còn 80 px vẫn đọc ra nắm đấm.
Nền ĐEN TUYỀN #000000. Không hình nào chạm mép ô hay lấn sang ô khác. Không người, không găng, không cánh tay, không tràng hạt, không chữ, không khung viền, không khói.
```
