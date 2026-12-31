# Nội tại Bách Bát Liên Châu: hạt châu lơ lửng (chủ game 31/12)
Đính kèm: `50_HAT_CHAU.png`, `51_SO_DO_HAT_CHAU.png`

```
Ảnh 1 là hạt châu đồng khắc chữ của game. Ảnh 2 là sơ đồ 6 khung. Vẽ spritesheet hiệu ứng game: MỘT hạt châu đồng lơ lửng, từ bình thường tới rực cháy, kiểu linh châu hộ thân bay quanh võ tăng.

Ảnh ngang 1536x1024, 3 cột 2 hàng, mỗi ô 512x512. Tâm hạt châu ở mọi ô nằm đúng một chỗ: giữa ô theo chiều ngang, hơi thấp hơn giữa theo chiều dọc (256, 350). Hạt đường kính 160 px, CÙNG CỠ, cùng hoa văn, cùng góc nhìn ở cả 6 ô.

1. HẠT THƯỜNG: hạt đồng nâu ánh vàng như ảnh 1, không phát sáng.
2. SÁNG NHẸ: hoa văn khắc trên hạt sáng cam, quầng sáng mỏng ôm quanh, CHƯA có lửa.
3 đến 6 RỰC CHÁY, 4 khung lửa nối vòng: hạt nóng rực, hoa văn sáng vàng trắng, lửa ôm nửa trên hạt rồi bốc thẳng lên thành một ngọn lửa mềm, thuôn, chóp uốn lượn. 3 ngọn nghiêng trái, 4 vươn cao nhất, 5 nghiêng phải, 6 thấp lại để nối về 3.

- Ngọn lửa là MỘT khối gọn, mềm, cao tối đa gấp đôi hạt, không tua tủa, không tách thành nhiều sợi rời. Thêm 2 đến 3 đốm tàn lửa nhỏ.
- Màu lửa: lõi vàng kem, thân cam, rìa đỏ thẫm, một dải mảnh XANH NGỌC (#3FE0C0) men theo ngọn lửa.
- Mảng lớn, ít chi tiết: thu nhỏ hạt còn 20 px vẫn đọc ra hạt châu đang cháy.
- Nền ĐEN TUYỀN #000000. Không người, không tay, không dây xâu, không khói, không chữ ngoài hoa văn trên hạt, không khung viền. Không hình nào chạm mép ô.
```
