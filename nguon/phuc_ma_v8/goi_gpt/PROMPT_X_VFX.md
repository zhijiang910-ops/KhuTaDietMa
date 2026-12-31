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

## 2. Vết in bàn chưởng. Đã hỏng: T6 (viền đá như 7 ngón), xúc xích (thiếu lòng bàn tay), 103 (in cả móng tay và đầu hổ của MẶT TRÊN bàn tay; rộng hơn bàn chưởng 1,3 lần). Kèm 102_CHO_CHUONG_CHAM.png (bàn chưởng đặt đúng chỗ, đúng cỡ nó chạm đất trong game) rồi 103_VET_TAY_CO_MONG.png. Về thì đóng gói vfx_x_dat.webp bằng dong_goi_vet.py; vùng trúng PMX.rx/ry khớp mép nứt mới.
Ảnh 1 cho thấy bàn tay khổng lồ úp xuống đất, đúng CHỖ và đúng CỠ, lặp lại ở 4 ô. Ảnh 2 là bản nháp vết in sau khi bàn tay nhấc lên: chất đất, vết nứt và màu đẹp, nhưng SAI LOGIC. Hãy vẽ lại 4 khung vết in cho đúng.

LOGIC: bàn tay ÚP xuống, nên đất chỉ in MẶT DƯỚI: lòng bàn tay, bụng ngón, mặt dưới của các vòng giáp. Những thứ ở mặt trên không thể in ra.

BỎ:
- MÓNG TAY ở cả 5 ngón. Không vẽ móng, không vẽ khung vuông ở đầu ngón.
- Đầu hổ nổi có tai, bờm.

VẾT IN GỒM:
- Vị trí, hướng, độ dài và bề to của 5 ngón TRÙNG KHÍT bàn tay ở ảnh 1, trong đúng từng ô. Vết không rộng hơn bàn tay.
- Đầu ngón: hõm bầu tròn sâu nhất, đất vỡ vụn bên trong. Khớp ngón: nếp gãy ngang nông. Mỗi vòng giáp để lại một rãnh cong ngang ngón, chỉ là rãnh lõm, không phải vòng nổi.
- Lòng bàn tay: mảng lõm rộng liền khối nối với gốc 5 ngón. Giữa lòng bàn tay in một CON DẤU TRÒN khắc phẳng hình MẶT HỔ cách điệu, nét khắc chìm đơn giản như con dấu đóng xuống đất, hai mắt xanh ngọc. Con dấu nằm gọn trong lòng bàn tay.
- Cổ tay: chỉ một rãnh cong mờ của vòng giáp.

LÀ VẾT LÕM: phần lõm tối, đất đá đen nứt vỡ. Mép lõm sáng lửa đỏ cam, sáng nhất ở đầu ngón và gót bàn tay vì chỗ đó đè mạnh nhất. Mép gãy lởm chởm tự nhiên, độ sáng không đều, KHÔNG phải đường viền neon đều tăm tắp.

VẾT NỨT: tỏa ra từ các đầu ngón và mép bàn tay, chỗ đè mạnh thì nứt dài. Đỏ cam là chính, khoảng 1/5 là xanh ngọc (#3FE0C0) ở kẽ ngón. Vị trí nứt giống nhau ở 4 khung.

4 KHUNG: 1 vừa nhấc tay, mép và vết nứt rực vàng trắng, sáng chói; 2 lửa đỏ cam; 3 than đỏ; 4 gần nguội, còn vài đốm.

Ảnh 1536x1024, lưới 2x2, nền ĐEN TUYỀN. KHÔNG THÊM: khói, chữ, khung, vòng sáng bao quanh, đá phồng tròn, ngón thừa.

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
