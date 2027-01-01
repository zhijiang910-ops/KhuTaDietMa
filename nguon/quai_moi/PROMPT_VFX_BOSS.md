# Huyết Thi Vương: prompt VFX và khung chết (31/12/2026)
Gửi kèm: `VFX_MAIN_net_mau.png` (Ảnh 1, chuẩn nét) và `HUYET_THI_VUONG_CHOT.png` (Ảnh 2, tham khảo màu).

## 1. Sheet VFX 4x4
```
Có 2 ảnh kèm. Ảnh 1 là hiệu ứng chiêu của nhân vật chính, đây là CHUẨN NÉT VẼ. Ảnh 2 là con boss, chỉ để biết màu và khí chất, KHÔNG vẽ con boss.
Vẽ sheet hiệu ứng cho boss, lưới 4 cột x 4 hàng, ô vuông bằng nhau. Nét như Ảnh 1: sợi năng lượng mềm, cong tự nhiên, đầu nhọn, chuyển màu mượt, mịn hoàn toàn. Không ô vuông pixel, không răng cưa, không mảng màu bẹt.
Màu: đỏ máu tươi, lõi hồng sáng, rìa đỏ sẫm. KHÔNG vàng, KHÔNG cam (màu đó là của nhân vật chính).
Đây là đòn của boss nên nặng và dày hơn quái thường, nhưng hình phải gọn, đọc được ngay, không vụn rối.
Nền ĐEN TUYỀN #000000, không kẻ ô, không chữ, không nhân vật, không tay, không vũ khí. Mỗi hàng 4 khung liên tiếp, cùng tâm, cùng cỡ. Mỗi hình cách mép ô ít nhất 10%.
Hàng 1, đập đất: nhìn chếch từ trên, hình bầu dục dẹt, ngang gấp đôi cao. (1) chớp sáng nhỏ ở tâm, (2) mặt đất nứt toác thành các khe đỏ rực tỏa đều, đá văng, vòng bụi lan, (3) khe nứt dài nhất, bụi mỏng dần, (4) khe nứt nguội thành đỏ sẫm, gần tan.
Hàng 2, cào quét: 4 vết móng DÀY, song song, cong như lưỡi liềm, bụng cong hướng sang TRÁI. (1) vừa hiện ở đầu trên, (2) quét trọn, rõ nhất, (3) đứt đoạn, (4) gần tan.
Hàng 3, phun máu: luồng máu bắn từ mép PHẢI ô sang TRÁI, hẹp ở gốc, xòe rộng ở đầu. (1) mới phun, ngắn, (2) dài hết cỡ, đặc nhất, (3) tách thành giọt, (4) chỉ còn vài giọt.
Hàng 4, vũng máu trên đất: nhìn chếch từ trên, bầu dục dẹt, mép loang không đều, có ánh đỏ để nổi trên đất tối. (1) vài đốm nhỏ, (2) vũng đầy, (3) vũng đầy, cùng hình với khung 2, chỉ khác bọt sôi, (4) khô lại, co nhỏ.
Xuất ảnh vuông, độ phân giải cao nhất.
```

## 2. Vẽ lại khung chết
Gửi kèm `HUYET_THI_VUONG_C.png`.
```
Ảnh kèm có 4 ô. Ba ô đầu đúng rồi, chỉ vẽ lại ô thứ 4 (nằm chết) thành MỘT ảnh vuông riêng.
Lỗi cần sửa: cánh tay phải trần bị teo nhỏ, bàn tay thành tay người thường, mất móng.
Giữ tư thế đổ gục nằm nghiêng, đầu bên TRÁI, mão rơi cạnh đầu, mắt nhắm, lỗ ngực tắt sáng. Nhưng cánh tay trần phải TO và DÀI y như ô 1 và ô 3: bắp tay dày hơn đầu, gân máu nổi, gông sắt gãy ở cổ tay, bàn tay lớn hơn mặt với đủ 5 móng đen dài. Tay này duỗi thẳng trên đất về phía TRÁI, bàn tay xòe, không giấu dưới người. Tay giáp bên kia và thân, chân, giáp giữ đúng cỡ như ô 1. Áo choàng đỏ rách phủ sau lưng và trải trên đất.
Giữ nguyên nét vẽ, màu, viền và nền xám trơn. Cả người nằm gọn trong ảnh, không chạm mép. Không bóng đổ, không vũng máu, không chữ.
```

## Cách ráp
- Gầm triệu hồi không có hình riêng: rung màn hình. Dây máu từ quan tài về boss dùng lại hàng 3.
- Vũng máu lặp khung 2 và 3 trong lúc còn hiệu lực.
- Khung chết vẽ lại ĐẠT: `HUYET_THI_VUONG_chet.png` (1024², sao ≈(904,904) nền trống). Giáp vai rộng gấp ~2 lần tấm A nên thu về ~1/2; thay ô 4 của tấm C.

## 3. Khung chuyển động thêm (chủ game 31/12: chuyển động phải bằng KHUNG VẼ, không dùng code bóp, nghiêng, dịch hình)
Kèm HUYET_THI_VUONG_CHOT.png và HUYET_THI_VUONG_B.png. Thứ tự phát dự kiến: đập = D1, B1, D2, B2, D3 · cào = E1, B3, E2, B4, E3 · phun = D4, C2 · đi = A3, E4, A4, E4.
### Tấm D
```
Có 2 ảnh kèm. Ảnh 1 là nhân vật đã chốt: giữ Y NGUYÊN thiết kế, nét vẽ, gương mặt, mão có cánh, tỉ lệ, màu. Ảnh 2 là các tư thế đã có của nó, dùng để vẽ tiếp các khung CHUYỂN TIẾP ở giữa.
Vẽ 4 tư thế, lưới 2 cột x 2 hàng, 4 ô bằng nhau, nền xám trơn #808080, không kẻ ô, không chữ, không bóng, không vệt chuyển động, không hiệu ứng. Quay mặt sang TRÁI, bốn hình cùng cỡ đầu và cỡ thân như Ảnh 2, hai bàn chân đứng đúng chỗ như ô 1 của Ảnh 2, trọn tay và áo choàng trong ô. Tay ra đòn luôn là TAY KHỔNG LỒ.
(1) Bắt đầu nhấc tay đập: tay khổng lồ đang đưa lên, khuỷu gập, bàn tay ngang vai, vai nhô, đầu gối hơi khuỵu dồn lực, mắt nhìn sang trái.
(2) Đang giáng xuống: giữa chừng của ô 1 và ô 2 trong Ảnh 2, tay khổng lồ duỗi chéo về trước ngang tầm mặt, bàn tay xòe úp xuống, thân đổ tới, áo choàng hất ngược lên.
(3) Rút tay về sau cú đập: lòng bàn tay vừa rời đất, tay còn thõng phía trước, lưng đang thẳng dậy, đầu cúi, áo choàng rũ xuống.
(4) Hít hơi trước khi phun máu: đầu và ngực ngửa ra sau, ngực phồng căng, tim sáng rực, hai vai kéo về sau, hai tay co lại hai bên, miệng mím chặt.
Độ phân giải cao nhất.
```
### Tấm E
```
Có 2 ảnh kèm. Ảnh 1 là nhân vật đã chốt: giữ Y NGUYÊN thiết kế, nét vẽ, gương mặt, mão có cánh, tỉ lệ, màu. Ảnh 2 là các tư thế đã có của nó, dùng để vẽ tiếp các khung CHUYỂN TIẾP ở giữa.
Vẽ 4 tư thế, lưới 2 cột x 2 hàng, 4 ô bằng nhau, nền xám trơn #808080, không kẻ ô, không chữ, không bóng, không vệt chuyển động, không hiệu ứng. Quay mặt sang TRÁI, bốn hình cùng cỡ đầu và cỡ thân như Ảnh 2, chân trên cùng đường ngang trong mỗi hàng, trọn tay và áo choàng trong ô. Tay ra đòn luôn là TAY KHỔNG LỒ.
(1) Bắt đầu lấy đà cào: tay khổng lồ đang kéo ngang qua trước bụng về phía bên phải, vai bắt đầu xoay, gối hơi khuỵu, đầu hạ thấp, mắt nhìn sang trái.
(2) Đang vung cào: giữa chừng của ô 3 và ô 4 trong Ảnh 2, tay khổng lồ quét ngang trước ngực, khuỷu còn gập, năm vuốt mở, thân đang xoay mạnh sang trái, áo choàng xoắn theo.
(3) Thu tay sau cú cào: tay khổng lồ hạ xuống phía trước, khuỷu gập lại, vuốt còn co, trọng tâm dồn về chân sau, thở dốc.
(4) Bước đi, lúc hai chân đi ngang qua nhau: hai chân sát nhau ngay dưới thân, một chân nhấc nhẹ khỏi đất, người nhô cao nhất, hai tay buông, áo choàng thả xuôi.
Độ phân giải cao nhất.
```

## 4. ĐỂ DÀNH CHO BOSS BÍ CẢNH (chủ game 31/12: boss map 1 không đổi hình thái, đổi hình thái chỉ dùng cho raid) · mỗi tấm kèm HUYET_THI_VUONG_cuong_no_mau.png
Đã thử trong game rồi gỡ ra: cao 232 px, khoảng cách `kc` cần khoảng 165 vì tay dài. Đóng gói: `dong_goi_boss2.py`. Khi dùng cho raid nên đổi vài chi tiết cho khác Huyết Thi Vương map 1.
Phần chung (dán đầu mọi tấm):
```
Nhân vật trong ảnh đã chốt. Giữ Y NGUYÊN thiết kế, nét vẽ, gương mặt, mão có cánh, bùa vàng, vảy đá nứt đỏ trên lưng, gai sắt trên tay, tỉ lệ và màu. Vẽ 4 tư thế của đúng nhân vật này, lưới 2 cột x 2 hàng, 4 ô bằng nhau, nền xám trơn #808080, không kẻ ô, không chữ, không bóng, không vệt chuyển động, không hiệu ứng. Quay mặt sang TRÁI, bốn hình cùng cỡ đầu và cỡ thân, chân trên cùng đường ngang trong mỗi hàng, trọn tay, móng và áo choàng trong ô, không chạm mép. Ảnh tỉ lệ 4:3, độ phân giải cao nhất. Tay ra đòn luôn là TAY KHỔNG LỒ.
```
- **Tấm F, đi và gầm:** (1) Đứng thở: y như mẫu, ngực và lưng phồng lên, áo choàng bay cao hơn. (2) Bước tới: chân BÊN TRÁI hình duỗi dài ra trước, chân kia đẩy phía sau, bàn tay khổng lồ chống đốt ngón xuống đất như khỉ đột. (3) Bước tiếp: chân BÊN PHẢI hình đã lên trước, che trước chân kia, tay khổng lồ nhấc khỏi đất. (4) Gầm: đứng thẳng dậy hết cỡ, dang rộng hai tay, ngửa mặt lên trời, vảy lưng dựng lên, tim sáng rực nhất.
- **Tấm G, đập:** (1) Bắt đầu nhấc: tay khổng lồ co lên ngang vai, gối khuỵu, thân vặn về sau. (2) Giơ cao nhất: tay khổng lồ duỗi thẳng quá đầu, năm móng xòe, người ngửa ra sau. (3) Đang giáng: tay chéo về trước ngang tầm mặt, lòng bàn tay úp, thân đổ tới, áo choàng hất ngược lên. (4) Chạm đất: cả cẳng tay nện xuống đất phía trước bên TRÁI, người gập sâu, đầu cúi.
- **Tấm H, cào và phun:** (1) Kéo tay khổng lồ ngang qua bụng về bên PHẢI, vai xoay, mắt nhìn sang trái. (2) Đang vung: tay quét ngang trước ngực, khuỷu còn gập, móng mở. (3) Duỗi hết: tay khổng lồ thẳng hết cỡ sang TRÁI, năm móng xòe, chân trước bước dài. (4) Phun: đầu và cổ chúc mạnh tới trước sang trái, miệng há hết cỡ, hai tay hất ra sau, tim sáng rực.
- **Tấm I, hít hơi và chết:** (1) Hít hơi: đầu ngực ngửa ra sau, ngực phồng căng, miệng mím, hai tay co lại hai bên. (2) Hai chân đi ngang qua nhau, sát nhau dưới thân, người nhô cao, tay khổng lồ buông thõng. (3) Quỵ: hai gối chạm đất, tay khổng lồ chống xuống, đầu gục, tim mờ, ánh đỏ trong vảy tắt dần. (4) Chết: đổ sập nằm nghiêng dài trên đất, đầu bên TRÁI, mão rơi bên cạnh, tay khổng lồ vẫn to y như cũ duỗi thẳng về bên trái, tim tắt đen.

## Cú húc của Huyết Thi Tướng Quân, sheet 4x4 riêng (02/01/2027, chủ game chê bản dùng lại hình phun máu)
Kèm `VFX_MAIN_net_mau.png` (ảnh 1), `HUYET_THI_VUONG_CHOT.png` (ảnh 2). Lắp vào: hàng 1 thay `bhuc`, hàng 2 thay hạt bụi, hàng 3 thay `bdap` theo bước, hàng 4 thay `bdam` và lúc đâm vật cản.
```
Có 2 ảnh kèm. Ảnh 1 là hiệu ứng chiêu của nhân vật chính, lấy làm CHUẨN NÉT VẼ. Ảnh 2 là con boss, chỉ để biết khí chất, KHÔNG vẽ con boss.
Vẽ sheet hiệu ứng cho đòn HÚC của nó: một tướng quân xác sống nặng cả tấn, che cánh tay khổng lồ trước ngực rồi chạy thẳng về bên TRÁI. Cảm giác phải là SỨC NẶNG, GIÓ ÉP VÀ ĐẤT ĐÁ, không phải máu bắn.

Ảnh vuông, lưới 4 cột x 4 hàng, 16 ô bằng nhau. Mỗi hàng là một hiệu ứng, 4 khung liên tiếp từ trái sang phải, cùng tâm, cùng cỡ. Hình cách mép ô ít nhất 24 px, không lấn ô bên.

Hàng 1, MŨI GIÓ ÉP trước cánh tay, 4 khung lặp vòng: một vòm khí cong như mũi tàu rẽ nước, mũi nhọn hướng sang TRÁI, hai cánh gió ép sát và vuốt dài về bên PHẢI ở trên và dưới. Ở GIỮA để TRỐNG vì người con boss nằm ở đó. Lõi trắng xám, rìa đỏ sẫm mảnh. Bốn khung cùng dáng, chỉ các sợi gió đổi chỗ.
Hàng 2, BỤI SAU GÓT: đám bụi đất cuộn thấp sát mặt đất, tung về bên PHẢI, có vài cục đất văng. (1) mới bốc (2) cuộn to nhất (3) loãng dần (4) gần tan.
Hàng 3, DẤU CHÂN GIẪM, nhìn chếch từ trên, hình bầu dục dẹt, ngang gấp đôi cao: (1) đất lún xuống bật vòng bụi mỏng (2) nứt toác, đá vụn nảy lên (3) còn vết nứt, bụi lắng (4) vết nứt mờ. Vết nứt màu đất sáng, KHÔNG phát sáng đỏ.
Hàng 4, VA CHẠM: (1) chớp trắng hình sao dẹt ở tâm (2) vòng lực bung ra, đá vụn và bụi bắn tứ phía, rõ nhất (3) đá văng xa, bụi nở to (4) bụi tàn.

Màu: bụi và đá xám nâu SÁNG, gió trắng xám, chỉ điểm đỏ sẫm ở rìa hàng 1 và hàng 4. KHÔNG giọt máu, KHÔNG lửa, KHÔNG vàng cam.
Hình gọn, mảng to, đọc được khi thu còn 150 px, không vụn rối. Nền ĐEN TUYỀN #000000, không kẻ ô, không chữ, không số, không nhân vật. Độ phân giải cao nhất.
```
