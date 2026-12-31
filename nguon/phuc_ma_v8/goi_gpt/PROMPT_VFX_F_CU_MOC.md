# Chiêu F, cú móc: vẽ lại hổ đúng chiều vung (bản cũ cong chữ C, ngược chiều cú móc)
Đính kèm: `26_SO_DO_CU_MOC.png`, `25_MAU_DAU_HO_F.png`

```
Vẽ spritesheet hiệu ứng game: cú MÓC NGƯỢC hất lên trời của một võ tăng, lửa hóa thành mãnh hổ. Ảnh ngang 1536x512, 3 khung một hàng, mỗi ô 512x512, nền ĐEN TUYỀN #000000.

QUAN TRỌNG NHẤT là chiều cong, theo đúng ảnh sơ đồ 26_SO_DO_CU_MOC: thân lửa uốn như nét chữ J. ĐUÔI bắt đầu ở góc DƯỚI BÊN TRÁI, quét sát đất sang PHẢI, rồi cong vút LÊN TRÊN ở bên phải. ĐẦU HỔ nằm ở TRÊN BÊN PHẢI, mặt hướng LÊN và sang PHẢI. Lưng cong phình ra phía dưới bên phải. Tuyệt đối không uốn hình chữ C, đuôi không nằm bên phải.

Đầu hổ theo ảnh 25_MAU_DAU_HO_F: lửa vàng cam, há miệng gầm, nanh và mắt trắng rực, cổ đeo tràng hạt, hai chân trước vuốt lửa vồ lên. Ưu tiên mảng lửa lớn, ít chi tiết, thu nhỏ vẫn đọc ra hổ.

Khung 1 VUNG: lửa mới quét sát đất sang phải và bắt đầu cong lên, đầu hổ còn nhỏ đang trồi ra.
Khung 2 HẤT LÊN: mạnh nhất, hổ vươn hết cỡ gầm lên trời, lóe sáng ở mũi, vài hạt tràng hạt văng lên.
Khung 3 TAN: không còn hổ, chỉ còn vệt lửa cong chữ J đứt đoạn, tàn lửa bay lên, vài hạt.

Gốc đuôi ở cùng một chỗ trong cả 3 khung. Không hình nào chạm mép ô (cách ít nhất 20 px).
Màu: lõi trắng vàng, thân cam, rìa đỏ thẫm; vài dải lửa XANH NGỌC (#3FE0C0) mảnh cuốn dọc theo lưng và đuôi, khoảng 10%. Không có mảng nâu đen. Không người, không bàn tay, không chữ, không mũi tên, không khung viền, không khói dày.
```
