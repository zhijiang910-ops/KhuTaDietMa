# VFX chiêu F: từng quyền một (thay loạt đấm; con hổ cú móc giữ nguyên)
Đính kèm: `22_MAU_NAM_TAY.png`

```
Vẽ spritesheet hiệu ứng game: MỘT cú đấm khí công, vẽ thành từng khung chuyển động. Mỗi ô CHỈ CÓ ĐÚNG MỘT nắm đấm, tuyệt đối không vẽ nhiều nắm trong một ô.

Nắm đấm theo ảnh đính kèm: bàn tay trần vàng kim rực lửa, cổ tay đeo tràng hạt, đuôi lửa phía sau. Đấm sang PHẢI.

Ảnh ngang 1536x1024, 6 khung, 3 cột 2 hàng, mỗi ô 512x512.
Hàng 1 là cú ĐẤM THẲNG, 3 khung:
1. BẬT RA: nắm đấm còn nhỏ, vừa phóng khỏi gốc, đuôi lửa ngắn, gốc lóe trắng.
2. CHẠM: nắm đấm to nhất ở bên phải ô, đuôi lửa dài kéo suốt từ gốc, trước mũi nắm không khí bị nén nổ thành chùm sáng trắng vàng và một vòng khí mỏng.
3. TAN: nắm đấm rã thành những dải lửa rách và tàn lửa bay tiếp sang phải, chỉ còn thấy mờ dáng nắm tay, đuôi lửa đứt đoạn.
Hàng 2 là cú ĐẤM VÒNG, cùng 3 bước bật ra, chạm, tan, nhưng nắm tay xoay góc khác (thấy mu bàn tay nhiều hơn) và đuôi lửa uốn cong hình vòng cung, để hai cú nhìn khác nhau rõ.

Bắt buộc: ở cả 6 ô, GỐC đuôi lửa nằm đúng một chỗ: sát bên trái, cách mép trái 40 px, giữa chiều cao ô. Không hình nào chạm mép ô.

Màu: lõi trắng vàng, thân cam, rìa đỏ thẫm. ĐIỂM NHẤN: vài lưỡi lửa XANH NGỌC (#3FE0C0) mảnh, cuốn xoắn theo chóp đuôi lửa và mép ngoài, chỉ khoảng 10% diện tích lửa; nắm tay và lõi lửa không có màu xanh. Khung TAN thì xanh ngọc rõ hơn một chút vì lửa đang nguội.

Nền ĐEN TUYỀN #000000. Nét sắc gọn, mảng lửa lớn rõ dáng, thu nhỏ vẫn đọc được lực. Không có mảng nâu đen trong hình. Không găng, không nhân vật, không hổ, không khói dày, không chữ, không khung viền.
```
