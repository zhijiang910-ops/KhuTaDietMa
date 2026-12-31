# A B C vẽ lại bằng lửa cho đồng bộ F, C2, X, Lướt (chủ game 01/01)
Đính kèm: 93_SO_DO_ABC_LUA.png, nguon/tham_chieu/pm_vfx_f.jpg. Về thì thay vfx_abc_don.webp (3x3 ô 300x310, gốc mặt nắm đấm ở (185,158)).

Ảnh 1 là sơ đồ 9 khung hiệu ứng đòn đánh thường (người để thấy tỉ lệ và vị trí, hiệu ứng chỉ là hình tạm). Ảnh 2 là hiệu ứng tuyệt kỹ của cùng nhân vật, lấy đúng CHẤT LỬA đó. Vẽ spritesheet hiệu ứng 3 đòn đấm, đấm, đá. KHÔNG vẽ người, chỉ vẽ lửa.

Đây là đòn đánh LIÊN TỤC mỗi giây vài lần nên lửa phải NHỎ, GỌN, MẢNH, chớp rồi tắt. Không được to hay rực bằng tuyệt kỹ ở ảnh 2.

Ảnh vuông 1536x1536, 9 khung, 3 cột 3 hàng, mỗi ô 512x512. Điểm chạm (mặt nắm đấm hoặc đế bàn chân) luôn nằm đúng GIỮA ô. Đánh sang PHẢI.

HÀNG 1, ĐÒN A, đấm thẳng nhanh:
1. Vươn: hai vệt lửa mảnh ôm trên và dưới cánh tay, đuôi hướng về bên trái.
2. Chạm: mũi lửa nhọn như mũi giáo đâm tới bên phải, 3 gai lửa ngắn. Sáng nhất.
3. Tan: hai sợi lửa mảnh trôi tới trước.

HÀNG 2, ĐÒN B, đấm xoáy nặng hơn:
4. Vươn: nửa vành lửa nhỏ cong hình lưỡi liềm, lưng cong về bên phải.
5. Chạm: vành lửa lưỡi liềm dày hơn, mép ngoài có lưỡi lửa bị hất ra sau, 3 gai lửa ngắn trước mũi. Sáng nhất.
6. Tan: vành lửa đứt làm hai khúc cong.

HÀNG 3, ĐÒN C, đá quét, mạnh nhất trong ba đòn:
7. Vung: vệt lửa cong từ dưới trái quét lên.
8. Chạm: vành lửa lưỡi liềm to nhất, hai đầu kéo thành đuôi dài về bên trái, đuôi dưới chuyển XANH NGỌC, chớp nhỏ ở điểm chạm. Sáng nhất.
9. Tan: hai khúc lửa cong và vài tàn lửa.

- Cỡ: khung 2 rộng khoảng 200 px, khung 5 cao khoảng 260 px, khung 8 cao khoảng 330 px. Khung vươn và khung tan nhỏ, mờ hơn.
- Giữa vành lửa RỖNG để thấy rõ nắm đấm và bàn chân.
- Màu: lõi trắng vàng, thân cam, rìa đỏ thẫm, mỗi khung chạm có một nét mảnh XANH NGỌC (#3FE0C0).
- Mảng lửa sắc, ít chi tiết vụn: thu nhỏ còn 60 px vẫn phân biệt được A là mũi nhọn, B là lưỡi liềm nhỏ, C là lưỡi liềm to.
- Nền ĐEN TUYỀN #000000. Không chữ, không số, không khung, không khói, không vạch đất. Hình không lấn sang ô khác.
