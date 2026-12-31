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

## 2. Vết in bàn chưởng. Đã hỏng: T6 (viền đá quanh nhìn như 7 ngón), 103 (ngón tròn trơn, thiếu lòng bàn tay, như 5 cây xúc xích). Kèm 102_BAN_CHUONG.png rồi 103_VET_TAY_XUC_XICH.png. Về thì đóng gói vfx_x_dat.webp bằng dong_goi_vet.py; vùng trúng PMX.rx/ry khớp mép nứt mới.
Ảnh 1 là bàn tay khổng lồ bằng đồng vừa giáng xuống đất. Ảnh 2 là bản nháp 4 khung vết in của nó, bị SAI: năm ngón tròn trơn như xúc xích, mọc thẳng từ cằm hổ, không có lòng bàn tay. Hãy vẽ lại vết in cho đúng là DẤU CỦA BÀN TAY ở ảnh 1, lún xuống đất.

GIỮ TỪ ẢNH 2: khung ảnh 1536x1024, lưới 2x2, vị trí và cỡ từng khung, mắt hổ xanh ngọc, các vết nứt đỏ cam và xanh ngọc tỏa ra ngoài, độ nguội dần từ khung 1 tới khung 4, nền đen.

BÀN TAY VẼ LẠI, chép hình dáng từ ảnh 1:
- Có LÒNG BÀN TAY rõ ràng: một mảng rộng, liền khối, lún sâu, nằm giữa bàn tay, rộng bằng khoảng 3 ngón (ở ảnh 1 nó bị đầu hổ che, hãy vẽ rõ ra). Đầu hổ là dấu ấn NẰM TRONG lòng bàn tay, không phải ngón tay mọc ra từ cằm hổ.
- Phía trên lòng bàn tay là cổ tay với vòng giáp, chỉ in mờ.
- Đúng 5 ngón, gốc ngón rộng và NỐI LIỀN vào lòng bàn tay, giữa các ngón có màng kẽ ngón.
- Mỗi ngón có 3 ĐỐT giáp như ảnh 1: hai khe khớp ngang rõ, đốt ngoài cùng có móng tay. Ngón thon dần về đầu, đầu ngón hơi vuông. Cạnh ngón gãy khúc theo đốt, KHÔNG tròn trơn, KHÔNG phình giữa.
- Hướng xòe của 5 ngón theo ảnh 1. Ngón ngoài cùng bên trái là ngón cái: ngắn và to hơn. Ngón giữa dài nhất, ngón ngoài cùng bên phải là ngón út: nhỏ nhất. Năm ngón KHÔNG giống nhau.

LÀ VẾT LÚN, không phải vật nổi:
- Trong lòng ngón và lòng bàn tay TỐI, là đất đá đen vỡ vụn bị ép xuống, chỉ có vài đường nứt đỏ mảnh.
- Ánh lửa chỉ sáng ở MÉP vết lún, khe khớp và kẽ ngón. Không tô lửa đầy trong ngón.
- Mép vết lún vỡ lởm chởm, có vài mảnh đá nhỏ bật ra.

KHÔNG THÊM: viền sáng bao quanh cả bàn tay, đá phồng tròn, ngón thừa, khói, chữ, khung, vòng tròn.

## 3. Lửa đỏ và xanh bốc hơi nhẹ từ vết tay (chủ game 01/01). Kèm vfx_qfcv/F2_DUOI_XOAN_gpt.png. Về thì rải 5-6 lưỡi lệch nhịp trên các kẽ nứt trong 4 giây vết còn cháy, vẽ mờ, không che quái, tắt khi Giảm hiệu ứng.
Ảnh đính kèm là hiệu ứng lửa của nhân vật, lấy đúng CHẤT LỬA và hai màu đó. Vẽ spritesheet lửa bốc hơi NHẸ lên từ kẽ nứt dưới đất. Chỉ vẽ lửa, KHÔNG vẽ đất, vết nứt, bàn tay.

Ảnh 1536x1024, lưới 4 cột x 2 hàng, mỗi ô 384x512. Chân lửa luôn ở GIỮA ô theo chiều ngang, cách đáy ô 40 px. Lửa bay thẳng lên, hơi lượn chữ S.

HÀNG 1, lửa ĐỎ CAM lõi vàng, có một sợi XANH NGỌC mảnh quấn theo:
1. Nhú: lưỡi lửa thấp, cao khoảng 120 px.
2. Vươn: cao khoảng 300 px, mảnh, thon nhọn dần lên trên.
3. Rời đất: chân lửa đứt khỏi đất, thân mảnh trôi lên, cao khoảng 280 px.
4. Tan: 3 đến 4 sợi mảnh và vài tàn lửa ở nửa trên ô.

HÀNG 2, giống hàng 1 nhưng đổi màu chính: lửa XANH NGỌC (#3FE0C0, lõi gần trắng), có một sợi ĐỎ CAM mảnh quấn theo, dáng lượn ngược lại.

- NHẸ và MẢNH như hơi nóng bốc lên, bề ngang tối đa 90 px. Không phải ngọn lửa trại, không phải cột lửa.
- 4 khung nối nhau thành một chuyển động bốc lên liền mạch.
- Hai màu tách rõ, không trộn thành nâu hay xám.
- Ít chi tiết vụn: thu nhỏ còn 1/4 vẫn đọc ra sợi lửa hai màu.
- Nền ĐEN TUYỀN #000000. Không khói xám, không quầng sáng, không chữ, không số, không khung kẻ. Hình không lấn sang ô khác.
