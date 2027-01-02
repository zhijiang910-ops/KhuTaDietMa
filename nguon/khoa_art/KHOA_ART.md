# KHÓA BA BỘ ART (chủ game chốt 02/01/2027). Không mở bộ thứ tư.
**LUẬT CAO NHẤT: `nguon/khoa_art/ART_STYLE_LOCK.md` (02/01/2027). Chỗ nào dưới đây trái thì bỏ. Chuẩn nét: main và cương thi nhỏ mới. Vẽ quái: dùng `nguon/khoa_art/PROMPT_VE_LAI_LAN3.md`; nhận hình nào phải chạy `cong_cu/claude/phuc_ma/cham_quai.py` và mở ảnh đặt cạnh main rồi mới nói.**
**ĐÈ MỌI SỐ VỀ ĐẦU BÊN DƯỚI (02/01/2027): đầu = 36% chiều cao ở mọi cỡ quái, xem `QUY_CHUAN_MY_THUAT.md`.**
**Bảng kiểm bắt buộc nằm ở `AI_RULES.md` mục KHÓA ART; cỡ từng con ở `co.json`. File này nói ngược thì theo hai chỗ đó.**
Đọc file này TRƯỚC mọi việc về hình. Kiểm mẫu còn nguyên: `python3 cong_cu/claude/phuc_ma/khoa_art.py kiem`. Đổi mẫu chỉ khi chủ game nói rõ.

> **CHỦ GAME ĐÃ CHỌN HƯỚNG 3 (02/01/2027): vẽ lại hết quái theo `HUNG_THI_NET_CHOT.png` (bản 3, ngầu).** Đã xem cảnh so 3 hướng (`SO_SANH_3_HUONG_02-01.jpg`), đừng mời chọn lại. Lo map lệch với quái mới: đã chạy trong game thật 02/01 (`CANH_TRAN_*.jpg`), hợp, không phải sửa map.

| Bộ | Gồm | Bảng mẫu | Nhận ra bằng |
|---|---|---|---|
| 1 | main, quái, trùm | `MAU_BO_1_nhan_vat.png` | viền ngoài đen dày liền, nét trong mảnh, 3 mức màu ranh giới sắc, ít vụn, sáng từ trên |
| 2 | mọi hiệu ứng | `MAU_BO_2_hieu_ung.png` | sợi lửa/khí thuôn nhọn, lõi sáng rìa sẫm, KHÔNG viền đen, không khói mờ thành đám; mỗi phái chỉ khác màu |
| 3 | khung, nút, thanh, icon | `MAU_BO_3_giao_dien.png` | đồng cổ nổi khối, lòng đen hoặc đỏ sẫm; icon chiêu vẽ đầy, sáng trên nền đen |

Vật cảnh (nhà, mộ, quan tài, cỏ) thuộc bộ 1 nhưng CỐ Ý viền mảnh và tối hơn nhân vật, để người và quái nổi lên. Giữ nguyên, không vẽ lại.

## Điều gì làm hình giống hay khác game, xếp theo độ nặng (02/01/2027)
1. **Bề dày viền ở cỡ trận.** Cùng một hình Hung Thi: cao 200 px viền 1,9; phóng 310 px viền 3,0. Vậy "vẽ cùng nét" chưa đủ: con NHỎ phải vẽ viền DÀY hơn trên tấm, con TO vẽ mảnh hơn, để vào trận ra gần bằng nhau. Đích: quái thường khoảng 1,2 px, Thủ Lĩnh 1,3, trùm 1,7-1,9.
   Bề dày viền trên tấm vẽ, tính cho người cao 900 px (tấm khác cỡ thì nhân theo): Vại Ma 16 · Sư Tử Đá 15 · Người Giấy 14 · Cương Thi 12 · Kẻ Dắt Xác 11 · Ma Nữ 10 · Thủ Lĩnh 8 · Hung Thi 8 · Hậu Khanh, Hạn Bạt 6 · Doanh Câu 6 · Tướng Thần 6.
2. **Lượng chi tiết theo cỡ.** Con nhỏ ít chi tiết và chi tiết to; con to được nhiều hơn. Chi tiết nào ở cỡ trận nhỏ hơn 2 px thì bỏ.
3. **Cách tô:** ba mức màu, ranh giới sắc.
4. **Tỉ lệ đầu với thân** (đầu to thân gọn), rồi mới tới cỡ đầu giữa các loài.
Đầu gần bằng nhau nhưng HÌNH BÓNG phải khác nhau rõ: tô đen từng con vẫn nhận ra. Đừng ép đầu bằng nhau tới mức con nào cũng một khuôn.

> **Cảnh mẫu ĐÃ ĐƯỢC GẬT 02/01/2027** (`CANH_TRAN_toan_man_02-01.jpg`). Đang xin khung: `PROMPT_KHUNG.html`.

**Bài học 02/01, tấm khung Hung Thi đầu tiên bị loại** (`hung_thi_khung_lech_mau.png`): cỡ các khung đều nhau nhưng thành con khác: hai tay đổi bên, tim thành hình lá bài, hai giáp vai, mất xích chéo. Từ nay: prompt khung phải có khối KHÓA BÊN (trái phải theo tấm ảnh); mỗi ảnh chỉ một tấm, cấm gộp; đo đều nhau CHƯA đủ, phải đặt cạnh mẫu đối chiếu từng món nhận dạng trước, rồi mới đo cỡ.

## CỬA CUỐI, chống remake lần nữa: CẢNH MẪU trước khi vẽ khung hàng loạt
Vẽ dáng mẫu cả 7 con trong game cùng Hung Thi rồi dựng thành một ảnh trận thật: đúng map, đúng cỡ, có main, hiệu ứng, HUD, cỡ điện thoại. Chủ game gật CẢNH đó thì mới khóa và vẽ khoảng 104 khung. Không gật thì chỉ mất mấy hình mẫu.

## Tỉ lệ trùm (chủ game chốt 02/01/2027)
Mỗi trùm GIỮ chiều cao riêng (Thi Vương 200, Hung Thi 160, Hậu Khanh và Hạn Bạt 240, Doanh Câu 250, Tướng Thần 260 px; trùm map ~200, trùm Bí Cảnh tối đa 260, chủ game chốt), phóng bằng code `cao` trong `quai_moi.js`. Điều cần khóa là tỉ lệ đầu (đỉnh mũ tới cằm) so với chiều cao người KHÔNG lệch nhau nhiều: **SỬA 02/01:** so bằng PX TRONG TRẬN trước, tỉ lệ sau: đầu trùm (đỉnh đầu/vành mũ tới cằm, trừ sừng, tua) khoảng **34 tới 42 px**; trùm càng cao tỉ lệ càng tụt (Hung Thi 160 px: 26%; Thi Vương 200 px: 22%, chốt giữ; Tứ Tổ 240-260 px: 16-20%). Không phóng đầu cho đủ 24-30% như luật cũ: Thi Vương phóng lên 50 px là lố. Trùm khổng lồ thì đầu to theo là ĐÚNG, không thu lại cho bằng con nhỏ.
Vật đeo sau lưng, sừng, cờ không tính vào chiều cao người. Doanh Câu đang 17%, lệch nhiều nên sửa mẫu một lần (prompt dưới); ba tổ kia đo rồi con nào ngoài khoảng mới sửa. Cả bốn chưa có khung nào.

## Cỡ đầu theo loài: NHẮM CHỪNG, chênh ít (chủ game 02/01/2027)
Số dưới đo cả đuôi tóc, chóp mũ (main 42); khi kiểm dùng khối đầu, main 32. Đời thật chỉ cho biết con nào to hơn; trong game chỉ chênh vài px, chênh nhiều là nhìn như asset hai game. Số dưới để ước, không phải cửa chặn; lệch thêm 1-2 px không sao, nhìn cả bộ thuận mắt là được.
| Loài | So với đầu người | px trong trận |
|---|---|---|
| Khỉ nhỏ, cáo | nhỏ hơn 5-7 px | 35-37 |
| Chó, sói, sư tử đá giữ làng | nhỏ hơn 3-5 px | 37-39 |
| Người, xác sống, ma, xương người | bằng, xê dịch vài px | 38-44 |
| Hổ, gấu | to hơn 3-5 px | 45-47 |
| Vượn trưởng thành, trâu, ngựa | to hơn 5-8 px | 47-50 |
Cấp bậc: Tinh Anh phóng cả con x1,25, Thủ Lĩnh x1,1-1,25. Trùm theo mục Tỉ lệ trùm.
Cùng một game còn nhờ: mọi con cùng kiểu đầu to thân gọn, và **viền đen trong trận phải dày gần nhau, 0,8 tới 2 px** (main 1,1). Con vẽ rồi phóng hay thu bằng code thì viền đổi theo, nên đo `do_net.py` ở đúng cỡ trận cuối cùng.
Hình nhân, đồ vật thành tinh: theo thiết kế, không ép.

## Quy trình, thiếu bước nào thì không được ghi CHỐT
1. Prompt luôn kèm ảnh mẫu đúng bộ (bộ 1: luôn có `MASTER_GANG.png`). Không lấy con vừa vẽ làm chuẩn cho con sau.
2. Hình về: `do_net.py` (bộ 1), rồi đặt vào ảnh so CẢ BỘ và gửi chủ game nhìn. Đồ tối sát mép làm `do_net.py` báo đạt nhầm, nên số đạt không thay được mắt.
3. Chủ game gật mẫu rồi mới vẽ khung. Tấm khung đầu đạt rồi mới vẽ tấm sau.
4. Hình mới vào thì gỡ hình cũ trong cùng lần ráp.

## Soát 02/01/2027
**Vẽ lại, đang trong game (mẫu trước, khung sau), khoảng 104 khung:** Hung Thi 25 (mẫu đã khóa), Sư Tử Đá 19, Ma Nữ 12, Kẻ Dắt Xác 12, Cương Thi 12, Vại Ma 12, Người Giấy 12.
**Đạt:** main, Hung Thi bản 3. Mọi con khác vẽ lại mẫu, kể cả Thủ Lĩnh Âm Binh và Tứ Tổ.
**Sửa mẫu, chưa có khung nên chưa gấp:** Hậu Khanh, Hạn Bạt, Tướng Thần (bớt hoa văn, mặt và đầu to hơn).
**Mẫu cũ chưa dùng, vẽ lại nếu lấy ra dùng:** Đèn Lồng, Ván Quan Tài, Ma Nón, Thi Quan.
**Bộ 2:** Phục Ma, quái, trùm đạt. Ba phái kia còn hiệu ứng cũ, đổi khi remake từng phái.
**Bộ 3:** HUD trận, biển sảnh, icon Phục Ma đạt. Lệch: 6 icon thanh dưới sảnh `l_*.png` (kiểu pixel, tông tím); icon Bí Cảnh `o_bi_canh*.png` là cổng torii của NHẬT, sai bối cảnh. Chưa soát: icon trang bị, chân dung, nền màn hình.

## Kiểm trong game 02/01/2027: quái còn hình pixel cũ (chưa remake, đừng vẽ hết một lượt)
Hoang Thôn: 0, sạch. Cổ Miếu 4: Vong Hồn, Cương Thi Hỉ Phục, Oan Hồn Xạ, Điếu Tử Quỷ. Tuyết Sơn 4: Vong Hồn, Oan Hồn Xạ, Địa Ngục Khuyển, Hàn Băng Oán Tù. 18 tầng Địa Ngục gọi 19 loại cũ, gồm cả mấy con trên, chưa kể mini-boss và trùm.
Đề xuất: làm theo từng map. Hai map sau chỉ có 6 con khác nhau; thay bằng mẫu để dành trước (Ván Quan Tài, Đèn Lồng, Ma Nón, Thi Quan), thiếu mới vẽ thêm. Map chưa remake thì chưa mở cho người chơi.
Hung Thi bản 3: sáng 40 (main 62) nên đóng gói phải nâng sáng; viền 2,25 px ở cỡ 200, hơi quá mức 2, tấm khung xin viền mảnh lại chút.

## Prompt vẽ lại mẫu, gom một lượt
Mở `PROMPT_VE_LAI.html` (ảnh kèm + nút chép). Nguồn duy nhất để sửa: `cong_cu/claude/phuc_ma/trang_prompt.py`, sửa xong chạy lại. Chủ game 02/01: làm HẾT quái một lượt (7 con trong game + 4 mẫu để dành), Tứ Tổ làm sau.
Thủ Lĩnh Âm Binh cũng vẽ lại mẫu: bỏ prompt sửa 4 khung đi và tấm 2 theo mẫu cũ, kẻo phải làm khung hai lần.
