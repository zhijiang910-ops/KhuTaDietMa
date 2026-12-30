# PHỤC MA NAM — ART RULER / CHUẨN KIỂM SPRITE
Ngày 30/12/2026. Áp dụng cho Phục Ma nam, góc 3/4 nhìn sang phải, pipeline sprite sheet. Tài liệu đo trên tư liệu hiện có; không phải master mới và không tự duyệt asset. Tất cả AI phải dùng cùng mốc, không tự vẽ lại thiết kế.

> **CẬP NHẬT (chủ game chốt 30/12/2026):** Phục Ma nam ĐEO GĂNG GIÁP cỡ lớn, thay băng vải cổ tay. Câu "không thêm giáp, găng" ở mục 4 và số đo cẳng tay, nắm tay ở mục 3 không còn áp cho phần từ khuỷu trở ra. Mọi mốc khác (đầu, thân, chân, màu, mặt đất) giữ nguyên. Master có găng: `nguon/phuc_ma_v8/master/MASTER_GANG.png` 1536×1024, SHA-256 181f81d9e4bf13bb8ac4f9c9166381a66e2f757fa390bc9329690a68d6b27417.
> Đo (thu 3,78 lần về ô 320×256): cao 203 px, hai bàn chân x 104–207 (gốc 104–208), khớp đầu với khung đứng gốc 0,962. Trên ảnh gốc: nắm đấm găng gần rộng khoảng 125 px, bằng một nửa bề ngang đầu chính. **CHƯA KHÓA: chủ game trả lại vì găng sai cấu tạo bàn tay.** Tay gần nhìn từ MU TAY nên không được thấy ngón cái ở cạnh dưới; tay xa nhìn từ LÒNG TAY nên không được có tấm mu tay (bát quái), và chỉ có một ngón cái. Mẫu hướng tay: `nguon/phuc_ma_v8/master/HUONG_BAN_TAY.png`. Chờ bản sửa rồi mới vẽ khung. Prompt: `nguon/phuc_ma_v8/goi_gpt/PROMPT_GPT.md`.

> **ỐNG QUẦN (chủ game trả lại 30/12):** lỗi ở khung chạy đang dùng: khung 5 hai đùi thành hai khối như mông, sọc đỏ uốn chữ S; khung 6 sọc chạy lên mặt trên đùi và quá rộng; khung 1 sọc mảnh, đứt ở gối. Luật vẽ ống quần và sọc: xem khối chữ trong `PROMPT_GPT.md`. Kiểm khung mới phải soi riêng mục này.

> **SOI TAY TOÀN BỘ 48 KHUNG ĐANG DÙNG (30/12):** 38 khung ổn, 10 khung phải vẽ lại: run 1, 2, 4, 5, 6; kick 1, 2, 3, 4; slam 2 (vẽ nhầm tay trái, ngón cái sai phía). Lỗi từng khung ghi ở mục "ĐỪNG CHÉP LỖI" trong `PROMPT_GPT.md`.
> Quy ước bàn tay: tay GẦN = tay phải, luôn thấy mu tay; tay XA = tay trái, luôn thấy lòng tay (trừ khung giơ chưởng).

## 1. Nguồn khóa
Bộ ảnh người dùng gửi `phuc_ma_2_khung_chatgpt.zip`, chứa PNG RGBA 1024×1024. A là mốc chính cho tỉ lệ, màu, mặt và tư thế chạy; B tham chiếu sải chân tiếp đất; C chỉ tham chiếu giải phẫu vai/tay gần khi đấm (không dùng để khóa chiều cao chạy).
- A_khung_dap.png SHA-256: e14bdec4b8111fc972022621eb8b26381e6154a52d4d3c1112141f2c1fc715eb
- B_khung_cham.png SHA-256: e155b4afc44a86b9502913e432b781c350c9bfe22ae87e1bead25c07c8e17315
- C_tay_gan_dua_truoc.png SHA-256: 7d4ed4a05337170d1c3e253dd1efdc71c3f20f89c0c272045b804b9ab7af7cc6
Nơi lấy: ZIP gốc trong Library của chủ game, tên nói trên. Không thay bằng ảnh mới tạo. Nếu nguồn thay đổi phải đo lại và cập nhật checksum.

## 2. Đo chính xác vùng alpha (tọa độ px, gốc trái trên, alpha >=128, biên inclusive)
| Nguồn | x min–max | y min–max | Rộng | Cao từ chân tới đỉnh tóc/đuôi ngựa | Đáy chân |
|---|---:|---:|---:|---:|---:|
| A (đạp) | 257–769 | 124–967 | 513 | 844 | 967 |
| B (chạm) | 264–782 | 132–967 | 519 | 836 | 967 |
| C (đấm) | 288–911 | 148–967 | 624 | 820 | 967 |

A và B đã khác chiều cao 8 px do pose. Không khóa bbox toàn thân tuyệt đối cho mọi animation: động tác khuỵu, nhảy, ngã và tóc tung làm cao/thấp tự nhiên. Đầu, kích thước chi thể và điểm neo mới là các mốc khóa. Với chu kỳ chạy này, chiều cao 836–844 px là mốc quan sát, không phải ngưỡng cho mọi clip. Đỉnh tóc không được crop. Đế chân trụ chạm y=967 (mốc mặt đất của A/B), mục tiêu sai số ≤2 px khi xuất PNG. Không ép mọi khung chân bay chạm đất; dùng quỹ đạo root đã định. Không căn theo tâm bbox vì tay đấm/tóc bay làm bbox dịch.

## 3. Tỉ lệ hình học (ước lượng landmark thủ công trên A; cần số đo chính xác thêm nếu có layer/master tách)
Đầu chính = sọ + tóc mái, không tính đuôi ngựa rời. Mốc x~440–705, y~209–455; rộng ~265 px × cao ~246 px; phần đầu/tóc chính đến đáy chân ~759 px. Đầu chiếm ~32.4% chiều cao này, khoảng 3.1 đầu trong dáng chạy chiếu 2D hiện tại. Không áp số 3.5–4 đầu từ concept khác lên sprite này.
- Đầu kèm toàn bộ đuôi ngựa: ~430 px rộng, ~332 px cao; y~124–455. Tóc có thể biến dạng mềm nhưng mặt, sọ, mắt, tai không scale theo.
- Mặt lộ + tai: ~180 × 142 px (ước lượng); mắt gần khoảng (593,388), tai gần (509,387), cằm đáy ~y455. Khuôn mặt chibi má tròn, cằm nhỏ, mắt nâu to, lông mày đậm xếch.
- Thân đến đai: ~184 px từ y445–629. Vạt áo thả xuống ~112 px, y620–732.
- Tay gần: vai khoảng (457,473), khuỷu (382,493), cổ tay (334,544), nắm tay tâm ~ (321,579). Chiều dài chiếu 2D vai–khuỷu ~78 px; khuỷu–cổ tay ~70 px; nắm đấm bề rộng ~75–80 px. Đây là một pose, không phải độ dài xương 3D.
- Bắp tay khoảng 53–72 px bề dày, cẳng tay băng khoảng 45–65 px; hạn chế bóp/chồng mất khớp.
- Bắp chân khoảng 65–85 px bề dày chiếu vuông góc trục; giữ bắp chân đầy, không côn nhọn thành que. Bàn chân/sandal gần có bbox chiếu khoảng 93×114 px; bàn chân xa khoảng 105×99 px. Tỉ lệ theo góc, không tự làm bàn chân khác mẫu.
- Chuẩn chiều dài/cỡ chi lấy cùng góc pose, không so bbox tay đang co với tay đã duỗi. Nếu góc 3/4 khác, so landmark và bề dày vùng tương ứng.
- Dung sai đề xuất cho frame mới: đầu chính ±2% (xấp xỉ ±5 px), tay/chân/bàn tay/sandal ±5% ở góc tương đương, mặt đất ±2 px. Giữ dáng linh hoạt; nếu đổi góc thật thì đối chiếu master tương ứng, chưa có dữ liệu 4 hướng thì không suy diễn.

## 4. Bảng màu tham chiếu sRGB từ A
Mẫu lấy từ pixel RGBA alpha>240 trong vùng từng chất liệu; bộ ba tối/trung/sáng là trung vị các dải độ sáng khoảng phân vị 15/50/85, không phải palettized art hay bộ màu duy nhất. Một số vùng có nét viền/tối làm dải thấp tối sâu. Vài màu highlight lấy trung vị lân cận 5×5. Không flatten mọi phần thành một màu.

| Chất liệu | Tối | Trung | Sáng/mẫu |
|---|---|---|---|
| Viền ngoài/nếp sâu | #110B07 | #160E0B | nâu đen ấm |
| Tóc nâu đen | #0F0B08 | #3B2E26 | #695145; highlight #806048 |
| Da mặt | #D49E70 | #F4BA84 | #F7BE88 |
| Da cơ tay | #CD8455 | #F6B882 | #F9BF88 |
| Mắt | #280E09 (mống) | #493024 (mày) | #FAF2E8 (lòng trắng) |
| Áo nâu than | #201712 | #382C26 | #45362E |
| Đai đỏ rượu | #41140E | #5A241C | #8C3E2E |
| Sọc đỏ chân gần | #53231C | #843E33 | #A14D3E |
| Mép vàng vải | #301F15 | #9E6B3F | #B68250 |
| Cổ áo/lớp vải kem | #A28667 | #D7B687 | #DFBA87 |
| Băng cổ tay/cổ chân | #A8906E | #DDC19C | #F8DEB6 |
| Quần nâu than | #261E19 | #483A32 | #54423A |
| Sandal nâu đen | #18110D | #392E27 | #57473D |
| Khóa đai đồng cổ | #633E18 | #815A29 | #C39347; highlight #D5A451 |

Phong cách: chibi raster hand-painted (không pixel art), lineart dày màu nâu đen, cạnh khép kín, anti-alias nhẹ; mảng tô bóng ấm + chuyển sắc mềm có điểm sáng, không chrome/3D plastic, không realistic hay vector phẳng. Ánh sáng từ trên/trước; bóng trong nếp tóc/quần và dưới cằm. Dải tóc nhiều lọn cong, tóc buộc dây đỏ. Áo không tay viền đỏ, cổ chéo kem/vàng, thân nâu than. Đai đỏ + khóa oval vàng đồng; vạt đen viền vàng với họa tiết hình thoi, dải đỏ giữa và lớp kem trong. Quần phồng, CHỈ chân gần có sọc đỏ; bên xa trơn. Băng kem quanh hai cổ tay và chân, sandal nâu đen lộ ngón. Không thêm giáp, găng, phụ kiện, đường tô mới, vũ khí, đổi mặt/tóc.

## 5. QA của 3 khung tạo ngày 30/12 (chưa duyệt animation)
| File | bbox x min–max | bbox y min–max | Cao | Đáy | Sai lệch đất so A/B |
|---|---|---|---:|---:|---:|
| Phuc_Ma_Run_Chan_Gan_Dap.png | 258–710 | 124–966 | 843 | 966 | -1 |
| Phuc_Ma_Run_Chan_Xa_Cham.png | 240–776 | 127–965 | 839 | 965 | -2 |
| Phuc_Ma_Run_Chan_Xa_Dap.png | 242–772 | 124–962 | 839 | 962 | -5 |

Cả ba RGBA 1024×1024. Khung Xa_Dap vượt ngưỡng neo đề xuất 2 px: cần căn mốc trước khi ghép. Đầu, màu, chi được vẽ lại bằng AI nên chưa trùng tuyệt đối pixel; kiểm overlay mắt/cằm/sọ/tay, đo màu vùng tương ứng và xem video chu kỳ trước khi duyệt. Chưa thay sprite trong game, chưa PASS.

## 6. Quy trình bắt buộc trước khi tạo sprite sheet
1. Khóa A/B/C, SHA và tỉ lệ; không dùng ảnh đầu ra AI làm master thay thế.
2. Dùng A/B làm ảnh tham chiếu chỉnh cục bộ, giữ vùng đầu/áo không cần chuyển động; đánh dấu tay/chân gần và xa theo sọc đỏ. Tạo từng pose riêng nếu sheet tự sinh làm đổi tỉ lệ.
3. Kiểm PNG RGBA, canvas 1024×1024, alpha biên sạch, không nền, không bóng, không chi thừa/cụt, không đổi outfit; chốt gốc chân. Màu đo vùng cùng chất liệu bằng median/overlay (màu tham chiếu, không ép toàn ảnh theo LUT một cách mù quáng).
4. Đo landmark đầu/cằm/mắt, bề dày và chiều dài biểu kiến tay/chân, bàn chân; kiểm với master ở 100% và kích thước game (~120 px theo bộ PM8). Nếu bổ sung khung, đối chiếu hai frame lân cận để không nhảy đầu/chân hoặc flip bên.
5. Ghép tất cả khung theo cùng canvas và cùng điểm neo, không tự scale/crop theo bbox. Tính timing theo contact/passing/push-off/flight; chân gần/xa đảo đối xứng đúng, tóc có follow-through, chân trụ không trượt.
6. Xem GIF/video tốc độ chuẩn và 0,5x, kiểm trong game; QA tự động phát hiện sai size/anchor/alpha, QA hình ảnh bắt anatomy và màu. Chỉ gọi PASS sau khi thực sự đạt, ghi WIP nếu chưa.
7. Commit/push checkpoint, ghi từng lỗi và giải pháp vào tài liệu bàn giao. Không đưa asset chưa đạt vào build chính.

