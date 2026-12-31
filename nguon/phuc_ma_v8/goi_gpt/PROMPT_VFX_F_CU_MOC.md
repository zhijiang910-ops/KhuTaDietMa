# Chiêu F, cú đấm móc: vẽ lại đủ 9 khung, lửa bắt từ NẮM TAY
Đính kèm: `27_SO_DO_DAM_MOC.png`, `25_MAU_DAU_HO_F.png`

```
Vẽ spritesheet hoạt ảnh hiệu ứng game: cú ĐẤM MÓC của một võ tăng, lửa phóng ra từ NẮM TAY hóa thành mãnh hổ. Ảnh vuông 1536x1536, 9 khung, 3 cột 3 hàng, mỗi ô 512x512, đọc từ trái sang phải, trên xuống dưới. Đây là 9 thời điểm nối tiếp của CÙNG MỘT chuyển động, không phải 9 hình khác nhau.

Theo đúng ảnh sơ đồ 27_SO_DO_DAM_MOC. Vòng tròn trắng là chỗ nắm tay của nhân vật (KHÔNG vẽ vòng tròn, KHÔNG vẽ bàn tay, nhân vật có sẵn trong game). Ở khung 1 đến 6, lửa luôn bắt đầu đúng từ chỗ đó: bên trái ô, hơi thấp hơn giữa. Lửa vung sang phải thành đường võng xuống rồi hất lên, đầu hổ ở trên bên phải lao tới trước và hơi ngước lên.

1 BẮT LỬA: chớp lửa nhỏ bùng ở nắm tay.
2 QUÉT: vệt lửa mảnh sắc quét sang phải được nửa đường.
3 CUỐN LÊN: vệt lửa dài hết đường, chóp cong vút lên, chưa có hổ.
4 MỌC ĐẦU: chóp lửa phình ra, tượng hình đầu hổ còn nhỏ và mờ trong lửa.
5 LAO RA: đầu hổ rõ, lao tới, miệng bắt đầu há, thân lửa dày lên.
6 GẦM: to và sáng nhất, miệng há hết cỡ, nanh và mắt trắng rực, bờm lửa bung ra sau, hai vuốt vồ tới.
7 ĐẦU TAN TRƯỚC: đầu hổ rã thành lưỡi lửa bay tới, chỉ còn thấp thoáng dáng, thân lửa còn nguyên, chỗ nắm tay đã tắt.
8 THÂN TAN: thân lửa đứt thành từng dải mỏng, mờ dần.
9 TÀN LỬA: chỉ còn tàn lửa và vài sợi lửa mảnh.

Hổ theo ảnh 25_MAU_DAU_HO_F, cổ đeo tràng hạt, là CÙNG MỘT con ở mọi khung. Mảng lửa lớn, ít chi tiết, thu nhỏ còn 150 px vẫn đọc ra hổ.
Màu: lõi trắng vàng, thân cam, rìa đỏ thẫm, vài dải lửa XANH NGỌC (#3FE0C0) mảnh ở chóp đuôi, khoảng 10%. Nền ĐEN TUYỀN #000000. Không hình nào chạm mép ô hay lấn sang ô khác. Không có mảng nâu đen. Không người, không chữ, không khung viền, không khói dày.
```
