# Chiêu F, cú đấm móc: lửa xuất phát từ CỔ TAY đang đấm, phóng lên theo bàn tay (chủ game chốt 31/12)
Đính kèm: `34_SO_DO_MOC_CO_TAY.png`, `31_MAU_VET_MOC.png`, `F_ho_gam_tan_gpt.png`

```
Vẽ spritesheet hoạt ảnh hiệu ứng game 2D: cú ĐẤM MÓC lên trời. Lửa bùng ra từ CỔ TAY của tay đang đấm, bọc lấy nắm đấm rồi phóng thẳng lên theo hướng bàn tay, hóa thành đầu mãnh hổ ngửa lên trời gầm. Ảnh vuông 1536x1536, 3 cột 3 hàng, mỗi ô 512x512, đọc trái sang phải, trên xuống dưới. Đây là 9 thời điểm nối tiếp của CÙNG MỘT chuyển động.

Hình 1 (34_SO_DO_MOC_CO_TAY) là sơ đồ BẮT BUỘC theo. Vòng xanh "CỔ TAY" là GỐC của ngọn lửa, nằm cùng một chỗ trong cả 9 ô: giữa ô hơi lệch trái, gần đáy. Màu cam là lửa và thân hổ, màu trắng ngà là vệt sáng sắc. Nhân vật, vòng xanh, mũi tên và chữ chỉ để chỉ chỗ, KHÔNG vẽ vào.
Hình 2 (31_MAU_VET_MOC) chỉ lấy CHẤT: vệt sáng sắc ở mép ngoài, con thú bám sát bên trong, ngửa đầu lên. Thay rồng bằng HỔ, không lấy dáng tròn.
Hình 3 (F_ho_gam_tan) là mẫu con hổ, tràng hạt và chất lửa. Chỉ lấy con hổ và màu, KHÔNG lấy dáng chữ S.

LUẬT HƯỚNG, quan trọng nhất: mọi thứ mọc ra từ cổ tay và đi LÊN, như ống tay lửa kéo dài từ nắm đấm. Gốc lửa ôm tròn quanh cổ tay, rộng cỡ nắm đấm, lên trên phình ra rồi thành đầu hổ. Hơi ngả sang phải một chút. DƯỚI cổ tay KHÔNG có lửa, không đuôi, không vệt nào kéo từ dưới lên, không vòng cung.
Hổ: chỉ có đầu, cổ dày bờm lửa và hai vuốt với lên, nối thẳng từ nắm đấm. Mõm hướng lên trời, tràng hạt quấn quanh cổ. Bờm và lửa bị tạt ngược xuống dưới.
Vệt sáng: mảnh, sắc như lưỡi kiếm, chạy từ cổ tay lên dọc mép phải, hai đầu nhọn hoắt, chỉ hơi cong.

1 BÙNG: lửa ngắn bung quanh cổ tay, bọc nắm đấm.
2 VỌT LÊN: lửa kéo dài lên gấp đôi, chóp nhọn, vệt sáng bật ra.
3 DÀI HẾT: lửa và vệt sáng vút tới gần đỉnh ô, sắc và sáng nhất, thấp thoáng dáng hổ chưa rõ mặt.
4 GẦM: đầu hổ rõ và to nhất, miệng há hết cỡ hướng lên, nanh và mắt trắng rực, hai vuốt với lên.
5 GẦM TIẾP: miệng còn há, bờm quất mạnh xuống, vuốt cào. Vệt sáng mảnh lại. Phải khác hẳn dáng khung 4.
6 BẮT ĐẦU RÃ: hết vệt sáng, mõm và chóp bờm hổ rã thành sợi lửa bay lên.
7 ĐẦU RÃ HẾT: không còn mặt hổ, còn cột lửa từ cổ tay, hạt châu rơi rời ra.
8 LỬA RÚT: lửa rút ngắn về quanh cổ tay, phía trên là tàn lửa thưa.
9 TÀN LỬA: cổ tay hết cháy, chỉ còn vài đốm và sợi lửa rất mảnh bay phía trên.

Lửa phải đổi dáng ở MỌI khung, không chép lại khung trước.
Mảng lớn, ít chi tiết, thu nhỏ còn 120 px vẫn đọc ra đầu hổ. Lõi vàng nhạt, thân cam, rìa đỏ thẫm, sáng vừa phải không cháy trắng cả mảng, vài sợi XANH NGỌC #3FE0C0 mảnh khoảng 10% ở gần cổ tay.
Nền ĐEN TUYỀN #000000. Không hình nào chạm mép ô hay lấn sang ô khác, cách mép ít nhất 15 px. Không người, không bàn tay, không rồng, không chữ, không khung viền, không khói.
```
