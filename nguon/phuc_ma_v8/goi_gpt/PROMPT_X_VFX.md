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

## 2. Bàn tay than tan biến (chủ game 01/01: tấm X_BAN_TAY_THAN_gpt.png là CHÍNH BÀN TAY nằm trên đất nguội thành than, không phải vết in, nên có móng, có đầu hổ là đúng; vẽ thêm khung tan biến thì xài được). Kèm vfx_qfcv/X_BAN_TAY_THAN_gpt.png. Về thì: chưởng chạm đất -> chuyển sang 4 khung than -> 4 khung tan; thu tấm này khoảng 0,75 cho đầu ngón trùng bàn chưởng (vfx_x); vùng trúng PMX.rx/ry khớp mép mới. Bỏ hướng "vết in mặt dưới".
Ảnh này là 4 khung bàn tay khổng lồ của tượng hổ nằm úp trên đất, cháy rồi nguội dần thành than đá. Hãy vẽ 4 KHUNG TIẾP THEO: bàn tay TAN BIẾN thành tro và tàn lửa.

Ảnh 1536x1024, lưới 2x2, nền ĐEN TUYỀN #000000. Bàn tay đúng VỊ TRÍ, đúng CỠ, đúng góc nhìn như trong ảnh, từng ô khớp từng ô. Cùng chất đá than, cùng nét vẽ, cùng màu.

KHUNG 5, RẠN: bàn tay còn nguyên hình nhưng đá nứt vỡ khắp nơi, lửa đỏ cam và xanh ngọc sáng lại trong các khe nứt. Đầu ngón và mép bắt đầu bong thành mảnh nhỏ.
KHUNG 6, TAN TỪ NGÓN: các ngón rã từ ĐẦU NGÓN vào trong, mất khoảng một nửa, thành mảnh than và tàn lửa bay LÊN. Lòng bàn tay và đầu hổ còn.
KHUNG 7, CÒN ĐẦU HỔ: ngón và bàn tay tan gần hết, chỉ còn đầu hổ mờ với hai mắt xanh ngọc sáng, vài mảng than của lòng bàn tay, nhiều tàn lửa đỏ và xanh bay lên.
KHUNG 8, TÀN: đầu hổ cũng tan, chỉ còn vài đốm tàn lửa đỏ và xanh ngọc thưa thớt bay lên, vài vết nứt mờ trên đất.

- Tan theo thứ tự: đầu ngón trước, rồi thân ngón, lòng bàn tay, cổ tay, đầu hổ cuối cùng. Chỗ nào đã tan thì không hiện lại ở khung sau.
- Mảnh vỡ và tàn lửa bay lên và nhỏ dần, không nổ tung ra bốn phía.
- Các vết nứt trên đất giữ đúng chỗ như ảnh, mờ dần theo khung.
- Mảnh gọn, ít vụn: thu nhỏ còn 1/3 vẫn thấy bàn tay đang rã ra.
- KHÔNG THÊM: khói dày, chữ, khung, vòng sáng, ngón thừa.

## 2b. Hố bàn tay lộ ra sau khi tay tan (chủ game 01/01). Kèm vfx_qfcv/X_BAN_TAY_THAN_gpt.png. Về thì: hố vẽ DƯỚI bàn tay than ngay từ lúc chạm đất, tay rã tới đâu hố lộ tới đó; lịch dự kiến: chạm 0,48 -> than 1,4 -> rã xong 2,3 -> hố cháy tới 4,9 giây; lửa bốc hơi bốc từ hố; vùng trúng khớp mép hố.
Ảnh này là bàn tay khổng lồ nằm úp trên đất, 4 khung nguội dần. Sau đó bàn tay tan thành tro và để lộ CÁI HỐ mà nó đã đập lún xuống đất. Hãy vẽ 4 khung của CÁI HỐ đó. Không còn bàn tay, chỉ có hố.

Ảnh 1536x1024, lưới 2x2, nền ĐEN TUYỀN #000000. Hố nằm đúng VỊ TRÍ, đúng hướng, đúng góc nhìn chếch từ trên xuống như bàn tay trong ảnh, từng ô khớp từng ô. Miệng hố rộng hơn bàn tay một chút, vì mép đất bị vỡ.

HÌNH DÁNG: một hố hình BÀN TAY, đếm được đúng 5 ngón, gồm lòng bàn tay rộng lõm sâu nối liền với 5 rãnh ngón. Đầu ngón và gót bàn tay lõm sâu nhất vì đè mạnh nhất. Mỗi ngón có 2 gờ đất ngang ở chỗ khớp ngón.

LÀ HỐ SÂU, KHÔNG PHẢI VẬT NỔI:
- Thấy rõ THÀNH HỐ: vách đất đá dựng đứng gãy lởm chởm. Vách phía xa sáng lửa, vách phía gần khuất trong bóng tối.
- Đáy hố tối, đá đen vỡ vụn, có dung nham đỏ cam đọng ở chỗ sâu nhất.
- Quanh miệng hố có mảng đất bị bật vênh lên và vài tảng đá văng, không đều nhau.

VẾT NỨT: tỏa ra từ đầu ngón và mép hố, giữ đúng chỗ như trong ảnh, đỏ cam là chính, khoảng 1/5 là lửa XANH NGỌC (#3FE0C0).

4 KHUNG: 1 nóng nhất, đáy và vách rực vàng cam; 2 lửa đỏ cam, có lửa xanh ngọc liếm theo vách; 3 than đỏ, tối dần; 4 gần nguội, hố đen, còn vài đốm đỏ và xanh. Hình dáng hố GIỐNG HỆT nhau ở 4 khung, chỉ đổi độ nóng.

KHÔNG VẼ: móng tay, da, vòng giáp, đầu hổ, bàn tay. KHÔNG THÊM: khói, chữ, khung, vòng sáng bao quanh, ngón thừa, khối đá tròn trông giống ngón tay.
Thu nhỏ còn 1/3 vẫn phải nhận ra ngay là hố hình bàn tay.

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
