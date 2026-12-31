# Chiêu F, cú đấm móc: vệt lưỡi liềm + hổ leo dọc vệt (chủ game chọn theo khung 3 của ảnh mẫu)
Đính kèm: `32_SO_DO_MOC_LUOI_LIEM.png`, `31_MAU_VET_MOC.png`, `F_ho_gam_tan_gpt.png`

```
Vẽ spritesheet hoạt ảnh hiệu ứng game 2D: cú ĐẤM MÓC từ dưới lên. Một vệt lưỡi liềm sáng sắc quét theo đường nắm đấm, mãnh hổ lửa leo dọc bên trong vệt đó, đầu ngửa lên trời gầm. Ảnh vuông 1536x1536, 3 cột 3 hàng, mỗi ô 512x512, đọc trái sang phải, trên xuống dưới. Đây là 9 thời điểm nối tiếp của CÙNG MỘT chuyển động.

Hình 1 (32_SO_DO_MOC_LUOI_LIEM) là sơ đồ: theo đúng vị trí, độ dài vệt, chỗ đặt đầu hổ và hướng mũi tên ở từng ô. Màu trắng ngà là vệt lưỡi liềm, màu cam là thân hổ và lửa. Nhân vật, mũi tên và chữ chỉ để chỉ chỗ, KHÔNG vẽ vào.
Hình 2 (31_MAU_VET_MOC) là mẫu BỐ CỤC phải theo: vệt liềm sắc ở mép ngoài bên phải, con thú bám dọc lòng vệt ngửa đầu lên, đuôi lửa cuộn ở dưới bên trái. Nhưng thay rồng bằng HỔ.
Hình 3 (F_ho_gam_tan) là mẫu con hổ, tràng hạt và chất lửa. Chỉ lấy con hổ và màu, KHÔNG lấy dáng chữ S.

Vệt lưỡi liềm: mảnh, sắc như lưỡi kiếm, hai đầu nhọn hoắt, bụng dày nhất ở giữa, lõi trắng vàng, mép ngoài gọn sạch. Đây là đường đi của nắm đấm nên phải liền một nét cong tròn, phình sang phải.
Hổ: thân uốn theo đúng đường cong của vệt, nằm sát bên trong, đầu ở gần chóp trên, mõm ngửa THẲNG LÊN TRỜI, hai vuốt bám lên vệt như đang leo, cổ đeo tràng hạt. Đuôi là lửa đỏ cuộn ngược lên ở dưới bên trái.

1 QUÉT: vệt sắc ngắn bật ra ở dưới, kèm chút lửa.
2 VÚT LÊN: vệt quét được nửa đường, đầu vệt sáng nhất, lửa đuổi theo phía sau.
3 ĐỦ VỆT: vệt dài hết cung và sáng nhất, trong lòng vệt lửa phình lên, thấp thoáng dáng hổ chưa rõ mặt.
4 GẦM: hổ rõ và to nhất, miệng há hết cỡ hướng lên, nanh và mắt trắng rực.
5 GẦM TIẾP: miệng còn há, bờm quất xuống, vuốt cào. Vệt liềm mảnh lại. Phải khác hẳn dáng khung 4.
6 BẮT ĐẦU TAN: vệt liềm đứt thành vài mảnh sắc, mõm và bờm hổ rã thành sợi lửa bay lên.
7 ĐẦU RÃ HẾT: hết vệt liềm, hết mặt hổ, còn thân lửa đứt khúc, hạt châu rơi rời ra.
8 CHỈ CÒN ĐUÔI: khúc lửa ngắn ở dưới, phía trên là tàn lửa thưa.
9 TÀN LỬA: chỉ còn vài đốm và sợi lửa rất mảnh.

Lửa phải đổi dáng ở MỌI khung, không chép lại khung trước.
Mảng lớn, ít chi tiết, thu nhỏ còn 150 px vẫn đọc ra vệt móc và đầu hổ. Thân cam, rìa đỏ thẫm, sáng vừa phải không cháy trắng cả mảng, vài sợi XANH NGỌC #3FE0C0 mảnh khoảng 10% ở đuôi lửa.
Nền ĐEN TUYỀN #000000. Không hình nào chạm mép ô hay lấn sang ô khác, cách mép ít nhất 15 px. Không người, không bàn tay, không rồng, không chữ, không khung viền, không khói.
```
