# X: thêm lửa xanh ngọc vào vòng lửa dưới đất và vết tay cháy (chủ game 01/01). Bàn chưởng giữ nguyên. Đã thử gắn đuôi xoắn sau cổ tay chưởng: bị HUD và số che, bỏ.

## 1. Vòng lửa xoắn. Kèm vfx_qfcv/F2_DUOI_XOAN_gpt.png. Về thì thay vòng trong S.vongX (hero_pm.js, đang mượn góc 668,668 của vfx_v.webp), game tự xoay và ép dẹt.
Ảnh đính kèm là hiệu ứng lửa của nhân vật, lấy đúng CHẤT LỬA và CÁCH QUẤN hai màu đó. Vẽ MỘT vòng lửa tròn nằm dưới đất, nhìn thẳng từ trên xuống, báo chỗ bàn tay khổng lồ sắp giáng.

- Ảnh vuông 1254x1254. Vòng TRÒN ĐỀU, tâm đúng giữa ảnh, đường kính khoảng 1050 px. Không vẽ dẹt, không phối cảnh.
- Vòng gồm lửa ĐỎ CAM lõi vàng và một dải lửa XANH NGỌC (#3FE0C0, lõi gần trắng) quấn xoắn quanh nhau suốt cả vòng, khoảng 6 nhịp quấn cách đều.
- Hai đầu sáng đối xứng nhau, mỗi đầu kéo đuôi lửa thon dần theo chiều kim đồng hồ, để khi xoay nhìn như hai luồng lửa đuổi nhau.
- Bề dày vòng chỗ dày nhất khoảng 110 px, chỗ mỏng khoảng 35 px. Lưỡi lửa hất ngược chiều xoay.
- Bên trong vòng TRỐNG đen hoàn toàn. Không chữ, không ký hiệu, không hoa văn.
- Mảng lớn, ít vụn: thu nhỏ còn 1/5 vẫn đọc ra hai màu quấn nhau.
- Nền ĐEN TUYỀN #000000. Không quầng sáng nền, không khói.

## 2. Vết tay cháy có kẽ nứt xanh. Kèm vfx_gemini/T6_vet_dat_x_gpt.png. Về thì đóng gói lại vfx_x_dat.webp bằng dong_goi_vet.py.
Ảnh này là 4 khung vết bàn tay hổ cháy dưới đất, nguội dần. Hãy CHỈNH SỬA ảnh này, chỉ thêm màu xanh ngọc, không vẽ lại.

GIỮ NGUYÊN: khung ảnh, vị trí và cỡ của 4 vết, hình bàn tay, đầu hổ, đất đá, mọi vết nứt đỏ cam, nền đen.

CHỈ THÊM: lửa XANH NGỌC (#3FE0C0, lõi gần trắng) chạy trong một số kẽ nứt có sẵn:
- Khung 1: khoảng 1/5 số kẽ nứt, tập trung ở vành ngoài và giữa các ngón tay, sáng rõ.
- Khung 2: cùng những kẽ đó, sáng nhất, có vài lưỡi lửa xanh nhỏ bốc lên.
- Khung 3: cùng những kẽ đó, dịu hơn, còn than xanh.
- Khung 4: chỉ còn vài đốm xanh mờ.
- Vị trí kẽ xanh phải GIỐNG NHAU ở cả 4 khung.
- Hai mắt hổ chuyển sang xanh ngọc ở cả 4 khung, mờ dần theo khung.
- Đỏ cam vẫn là màu chính. Không trộn xanh với đỏ thành nâu hay xám.
- Không thêm khói, chữ, khung, tia sét.
