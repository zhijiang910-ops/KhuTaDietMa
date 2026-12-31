# Chiêu V KIM CANG NỘ MỤC
## A. Động tác đập găng. Đính kèm: `1_NHAN_VAT.png`, `11_BANG_GANG.png`
```
Ảnh 1 là nhân vật gốc, ảnh 2 là bảng găng đã khóa. Vẽ spritesheet game 4 dáng của ĐÚNG nhân vật này: cùng mặt, tóc, áo, quần, dép, nét vẽ, bảng màu, cỡ đầu.

Động tác: xuống tấn, dang hai găng rồi ĐẬP MẠNH HAI NẮM ĐẤM VÀO NHAU trước ngực, gồng mình nổi giận.
1. DANG: hạ tấn thấp hơn ảnh gốc, hai nắm đấm dang rộng hai bên ngang vai, hít sâu, ngực căng, mắt nhìn thẳng tới trước.
2. KHÉP: hai nắm đấm đang lao vào nhau, còn cách nhau khoảng một nắm tay, trước ngực, vai chồm tới, tóc và vạt áo tạt ra sau.
3. ĐẬP: hai nắm đấm chạm nhau, các đốt ngón áp vào nhau ngay trước ngực, khuỷu tay chìa ra hai bên, thân gồng, mắt trừng, miệng gầm lộ răng, tóc và vạt áo bật tung lên.
4. GỒNG: hai nắm đấm tách ra hạ xuống ngang hông, lưng thẳng, mặt vẫn giận dữ, tóc rơi dần.

- Ảnh ngang 1536x1024, nền xanh thuần #00FF00, 4 dáng, 2 cột 2 hàng. Không chữ, không khung, không bóng, không hiệu ứng.
- Mọi dáng quay sang phải như ảnh 1, cùng cỡ đầu, không chạm nhau, không chạm mép.
- HAI BÀN CHÂN đứng yên đúng một chỗ, cùng khoảng cách ở cả 4 dáng. Chỉ hông, thân, tay chuyển động.
- Găng đồng theo ảnh 2: tay GẦN thấy 4 ngón và tấm bát quái, tay XA thấy 4 ngón và 1 ngón cái, cổ tay thẳng, cỡ găng bằng nhau ở mọi dáng.
- Sọc đỏ chỉ ở chân GẦN người xem.
```
## B. VFX hào quang. Đính kèm: `28_SO_DO_V.png`, `15_PHONG_CACH_VFX.png`
```
Vẽ spritesheet hoạt ảnh hiệu ứng game "Kim Cang Nộ Mục": võ tăng đập hai găng vào nhau, lửa bung ra hai bên, mặt Kim Cang giận dữ hiện trên đầu trừng mắt rồi tan, sau đó còn hào quang mỏng quấn quanh người. Ảnh vuông 1536x1536, 9 khung, 3 cột 3 hàng, mỗi ô 512x512, đọc trái sang phải, trên xuống dưới. Đây là các thời điểm nối tiếp của CÙNG MỘT chuyển động.

Theo đúng ảnh sơ đồ 28_SO_DO_V. Bóng người xám là chỗ nhân vật đứng: KHÔNG vẽ người, và luôn CHỪA TRỐNG vùng đó, lửa chỉ ôm hai bên và phía trên.

1 ĐẬP GĂNG: tia lóe trắng vàng nhỏ và sắc ở giữa ngực.
2 LỬA BUNG: hai dải lửa bùng ra hai bên, ôm quanh người như hai dấu ngoặc.
3 MẶT HIỆN: hai dải lửa mở rộng, trên đỉnh đầu lửa tụ thành mặt Kim Cang còn nhỏ và mờ.
4 TRỪNG: mạnh nhất. Mặt Kim Cang hộ pháp bằng lửa, nhìn thẳng, mày rậm dựng, mắt trừng trắng rực, nghiến răng nanh, tóc lửa dựng ngược. Dữ và uy nghiêm, ít nét, mảng lửa lớn.
5 MẶT TAN: mặt rã thành lưỡi lửa bay lên, tan từ đỉnh xuống, hai dải lửa mảnh lại.
6 LẮNG: chỉ còn hai dải lửa mỏng quanh người.
7, 8, 9 VÒNG LẶP: hai dải lửa mỏng xoay dần quanh người theo cùng một chiều, khung 9 nối lại khung 7 liền mạch. Nhẹ, thưa, không che người.

Từ khung 4 có thêm MỘT dải lửa XANH NGỌC (#3FE0C0) mảnh như lụa bay quanh hông, tách riêng khỏi lửa cam, không trộn màu.
Màu lửa: lõi trắng vàng, thân cam, rìa đỏ thẫm, chất và nét như ảnh 15_PHONG_CACH_VFX (chỉ lấy màu và nét, không chép hình). Nền ĐEN TUYỀN #000000. Tâm hào quang ở cùng một chỗ trong cả 9 ô, không hình nào chạm mép ô. Không mảng nâu đen, không người, không găng, không hổ, không bát quái, không chữ, không khung viền, không khói dày.
```
