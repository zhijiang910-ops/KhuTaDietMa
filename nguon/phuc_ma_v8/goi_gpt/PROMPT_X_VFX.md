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

## 2b. (ĐÃ CÓ, đã vào game: X_HO_BAN_TAY_gpt.png) Hố bàn tay lộ ra sau khi tay tan (chủ game 01/01). Kèm vfx_qfcv/X_BAN_TAY_THAN_gpt.png. Về thì: hố vẽ DƯỚI bàn tay than ngay từ lúc chạm đất, tay rã tới đâu hố lộ tới đó; lịch dự kiến: chạm 0,48 -> than 1,4 -> rã xong 2,3 -> hố cháy tới 4,9 giây; lửa bốc hơi bốc từ hố; vùng trúng khớp mép hố.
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


## 4. Bàn chưởng thêm lửa xanh, tràng hạt, luồng lửa cổ tay (chủ game 31/12). Kèm 1) vfx_gemini/T5_chuong_x3_ho_gpt.png 2) vfx_qfcv/HAT_CHAU_2_gpt.png. Về thì thay vfx_x.webp (chỉ dùng ô 1-4).
Ảnh 1 là 6 khung bàn tay hổ khổng lồ từ trời giáng xuống. Ảnh 2 là hạt tràng hạt đồng khắc chữ của nhân vật.
SỬA ảnh 1, giữ nguyên bàn tay. Chỉ làm 4 ô đầu (hàng trên 3 ô, hàng dưới ô trái). Hai ô còn lại để ĐEN TRỐNG.

Ảnh 1536x1024, lưới 3x2, nền ĐEN TUYỀN #000000. Bàn tay, 5 ngón, đầu hổ, vòng giáp, dải lụa đỏ, vành lửa có tia nhọn: GIỮ NGUYÊN hình, vị trí, cỡ, từng ô khớp từng ô.

THÊM 3 THỨ:
1. LUỒNG LỬA CỔ TAY: phía trên vòng giáp cổ tay đang trống, nhìn như bàn tay bị cắt cụt. Cho lửa cuộn đặc phụt ra từ trong miệng vòng giáp, bốc ngược lên trên như đuôi lửa của một vật đang rơi rất nhanh. Gốc lửa rộng bằng miệng vòng, thon nhọn dần lên. Lửa đỏ cam cuộn xoắn với lửa xanh ngọc. Nằm lọt trong lòng vành lửa, không cao quá tia nhọn trên cùng.
2. TRÀNG HẠT: một vòng hạt đồng giống ảnh 2 (không kèm lửa quanh hạt), quấn quanh cổ tay ngay trên trán hổ, ôm sát mép dưới vòng giáp. Khoảng 9 hạt thấy ở mặt trước, hạt giữa to nhất, nhỏ dần về hai bên, hai đầu khuất ra SAU cổ tay. Chữ trên hạt phát sáng vàng. Không che mắt và mặt hổ.
3. LỬA XANH NGỌC (#3FE0C0): vài lưỡi mảnh xen trong lửa đỏ ở kẽ ngón và rìa bàn tay, mắt hổ sáng xanh ngọc. Đỏ cam vẫn là chính, xanh khoảng 1/5.

4 KHUNG:
- 1 tụ lại: lửa cổ tay mới nhú, tràng hạt vừa hiện, còn tối.
- 2 đang giáng: lửa cổ tay kéo dài nhất, tràng hạt sáng.
- 3 chạm đất: lửa cổ tay phụt mạnh và tỏa rộng, tràng hạt nảy lên khỏi cổ tay một chút.
- 4 sau chạm: lửa cổ tay ngắn lại, dây ĐỨT, các hạt bắt đầu văng ra hai bên.

KHÔNG vẽ thêm cánh tay, KHÔNG thêm ngón, chữ, khung, khói. Không để hình chạm mép ô.

## 5. Icon Thiêu Đốt (chủ game 31/12). Kèm game/assets/vfx/status/status_burn.png. Vẽ trên đầu quái cao ~26 px.
Ảnh kèm là icon trạng thái THIÊU ĐỐT hiện nay, trông thô và rối. Vẽ lại đẹp hơn. Trong game icon này chỉ cao khoảng 26 pixel, nằm trên đầu quái, nên phải nhận ra ngay là LỬA CHÁY khi thu rất nhỏ.

Ảnh 1536x512, 3 ô bằng nhau xếp ngang, nền ĐEN TUYỀN #000000. Mỗi ô một ngọn lửa, cùng cỡ, cùng gốc, căn giữa ô, cao khoảng 85% ô.

HÌNH: MỘT ngọn lửa duy nhất dáng giọt nước, đúng 3 lưỡi: lưỡi giữa cao nhất uốn chữ S nhẹ, hai lưỡi bên thấp hơn và lệch nhau. Đáy tròn, gọn. Dáng mập, chắc, đường viền trơn mượt.
MÀU 3 lớp rõ ràng: viền ngoài đỏ sẫm, thân đỏ cam, lõi vàng kem sáng ở phần dưới. Một nét xanh ngọc (#3FE0C0) mảnh ở gốc lửa.
VIỀN: viền nâu đen đều bao quanh ngọn lửa để nổi trên nền xám.
3 KHUNG lửa đung đưa lặp vòng: 1 ngả trái nhẹ, 2 thẳng và cao nhất, 3 ngả phải nhẹ. Đáy lửa đứng yên một chỗ.

KHÔNG tàn lửa rời, KHÔNG khói, KHÔNG quầng sáng mờ quanh lửa, KHÔNG sợi mảnh, KHÔNG chữ, KHÔNG khung.

## 6. Khói nhẹ bốc từ hố (chủ game 31/12: vẽ mới, KHÔNG dùng VFX cũ). Kèm vfx_qfcv/X_HO_BAN_TAY_gpt.png. Về thì bốc từ các điểm HO trong hero_pm.js, độ đục thấp.
Ảnh kèm là hố bàn tay còn cháy trên đất sau đại chiêu. Vẽ KHÓI NHẸ bốc lên từ hố này, tách riêng, KHÔNG vẽ hố.

Ảnh 1536x1024, lưới 4x2, nền ĐEN TUYỀN #000000. Hàng trên một làn khói 4 khung, hàng dưới một làn khói khác dáng 4 khung. Mỗi ô một làn khói, gốc ở giữa đáy ô, gốc đứng yên một chỗ.

DÁNG: một làn khói mảnh, mềm, uốn lượn chữ S, gốc nhỏ, lên cao thì loe rộng và loãng dần. Mép mờ mềm, có chỗ đậm chỗ nhạt. Dùng mảng mềm, không phải bó sợi.
MÀU: xám tro ấm (#8A8078), gốc khói ửng đỏ cam vì than bên dưới hắt lên. Nhạt, nhẹ.

4 KHUNG: 1 mới nhú, thấp, còn ửng đỏ ở gốc; 2 vươn cao, rõ nhất; 3 cao nhất, đứt khỏi gốc, loe ra; 4 chỉ còn vài mảng loãng ở phía trên, sắp tan.

KHÔNG sợi như tóc, KHÔNG vòng xoáy, KHÔNG cụm tròn như bông, KHÔNG viền đen, tàn lửa, ngọn lửa, chữ, khung. Không chạm mép ô.
