# KHÓA BA BỘ ART (chủ game chốt 02/01/2027). Không mở bộ thứ tư.
Đọc file này TRƯỚC mọi việc về hình. Kiểm mẫu còn nguyên: `python3 cong_cu/claude/phuc_ma/khoa_art.py kiem`. Đổi mẫu chỉ khi chủ game nói rõ.

> **ĐANG CHỜ CHỦ GAME CHỌN (02/01), chưa vẽ lại con nào.** Chủ game thấy quái vẽ phẳng mất ngầu. Dựng cảnh trận (`SO_SANH_3_HUONG_02-01.jpg`, bỏ thử ở `cong_cu/claude/phuc_ma/ep_net.py`): hướng 2 = GIỮ hình cũ, máy thêm viền đen và ép mảng sáng tối, vừa giữ chất vừa gần main, áp được cho mọi khung sẵn có. Claude nghiêng về hướng 2. Chọn hướng 2 thì mục "Vẽ lại" bên dưới bỏ, Tứ Tổ và Hung Thi bản phẳng cất đi. `HUNG_THI_net_moi_ban3_ngau.png` là bản phẳng ngầu nhất, để dành nếu chọn hướng 3.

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

## CỬA CUỐI, chống remake lần nữa: CẢNH MẪU trước khi vẽ khung hàng loạt
Chỉ vẽ dáng mẫu Hung Thi, Cương Thi, Ma Nữ, Sư Tử Đá (một nhỏ, một cỡ người, một thú, một trùm) rồi dựng thành một ảnh trận thật: đúng map, đúng cỡ, có main, hiệu ứng, HUD, cỡ điện thoại. Chủ game gật CẢNH đó thì mới khóa và vẽ khoảng 104 khung. Không gật thì chỉ mất 4 hình.

## Tỉ lệ trùm (chủ game chốt 02/01/2027)
Mỗi trùm GIỮ chiều cao riêng (Hung Thi 200, Hậu Khanh và Hạn Bạt 240, Doanh Câu 260, Tướng Thần 285-310 px), phóng bằng code `cao` trong `quai_moi.js`. Điều cần khóa là tỉ lệ đầu (đỉnh mũ tới cằm) so với chiều cao người KHÔNG lệch nhau nhiều: chuẩn 27% theo Hung Thi, cho phép khoảng **24 tới 30%**. Trùm khổng lồ thì đầu to theo là ĐÚNG, không thu lại cho bằng con nhỏ.
Vật đeo sau lưng, sừng, cờ không tính vào chiều cao người. Doanh Câu đang 17%, lệch nhiều nên sửa mẫu một lần (prompt dưới); ba tổ kia đo rồi con nào ngoài khoảng mới sửa. Cả bốn chưa có khung nào.

## Cỡ đầu theo loài: NHẮM CHỪNG, chênh ít (chủ game 02/01/2027)
Gốc là đầu main khoảng 42 px trong trận (tính cả tóc). Đời thật chỉ cho biết con nào to hơn; trong game chỉ chênh vài px, chênh nhiều là nhìn như asset hai game. Số dưới để ước, không phải cửa chặn; lệch thêm 1-2 px không sao, nhìn cả bộ thuận mắt là được.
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
**Đạt:** main, Doanh Câu, Thủ Lĩnh Âm Binh theo tấm khung bản B (viền 78%, đang sửa 4 khung đi; ảnh `_CHOT` cũ chỉ 56% nên KHÔNG dùng làm chuẩn nét).
**Sửa mẫu, chưa có khung nên chưa gấp:** Hậu Khanh, Hạn Bạt, Tướng Thần (bớt hoa văn, mặt và đầu to hơn).
**Mẫu cũ chưa dùng, vẽ lại nếu lấy ra dùng:** Đèn Lồng, Ván Quan Tài, Ma Nón, Thi Quan.
**Bộ 2:** Phục Ma, quái, trùm đạt. Ba phái kia còn hiệu ứng cũ, đổi khi remake từng phái.
**Bộ 3:** HUD trận, biển sảnh, icon Phục Ma đạt. Lệch: 6 icon thanh dưới sảnh `l_*.png` (kiểu pixel, tông tím); icon Bí Cảnh `o_bi_canh*.png` là cổng torii của NHẬT, sai bối cảnh. Chưa soát: icon trang bị, chân dung, nền màn hình.

## Prompt đổi nét MẪU, dùng chung cho 6 quái (mỗi con một cuộc trò chuyện mới; thay [SỐ] theo bảng bề dày viền ở trên)
Kèm: (1) `MASTER_GANG.png` (2) `HUNG_THI_NET_CHOT.png` (3) mẫu con cần đổi: `CHO_DA_mau`, `MA_NU_mau`, `XAC_DEO_CHUONG_mau`, `CUONG_THI_mau`, `VAI_MA_mau`, `NGUOI_GIAY_mau`.
```
Ảnh 1 là NHÂN VẬT CHÍNH của game tôi, chuẩn nét vẽ. Ảnh 2 là một con quái đã vẽ đúng chuẩn đó, xem để biết quái u ám mà vẫn cùng nét thì ra sao. Ảnh 3 là con quái CẦN VẼ LẠI.

Vẽ lại đúng MỘT con ở ảnh 3 bằng cách vẽ của ảnh 1 và ảnh 2. Không vẽ nhân vật ở ảnh 1 và ảnh 2.

GIỮ NGUYÊN của ảnh 3: thiết kế, tư thế, hướng quay mặt, trang phục, đồ cầm, màu, tỉ lệ đầu với thân, số tay chân và ngón. Không thêm chi tiết.

ĐỔI cách vẽ:
CÁCH VẼ, bắt buộc, lấy NHÂN VẬT CHÍNH làm chuẩn nét:
- Bề dày viền ngoài khoảng [SỐ] px khi người cao 900 px trong ảnh. Con này trong game rất nhỏ nên viền phải dày như vậy, chi tiết phải ít và to.
- Viền ngoài đen đặc, DÀY và đều, dứt khoát, không đứt quãng. Nét trong mảnh hơn viền ngoài khoảng một nửa, ít nét.
- Mỗi chất liệu đúng 3 mức: sáng, vừa, tối. Ranh giới giữa các mức SẮC, không chuyển bóng mềm, không mờ.
- Bỏ vết sạn, vết bẩn, vết xước, vân li ti. Mỗi mảng lớn chỉ giữ 2 đến 3 vệt to.
- Tóc và vải gom thành lọn lớn, nếp lớn, đầu nhọn. Không vẽ từng sợi.
- Ánh sáng chính từ TRÊN xuống, không hắt mạnh từ một bên.
- Màu vẫn u ám, lạnh, ít bão hòa hơn nhân vật chính; chỉ tăng chênh lệch sáng tối giữa các mảng.

Đặt ba con cạnh nhau phải như cùng một người vẽ. Ảnh vuông, độ phân giải cao nhất, trọn người, cách mép ít nhất 50 px, nền xám trơn #808080, không bóng đổ, không khói, không hiệu ứng, không chữ ngoài lá bùa nếu ảnh 3 có.
```

## Prompt đưa Tứ Tổ về tỉ lệ chung (làm sau khi Hung Thi xong, mỗi con một cuộc trò chuyện)
Kèm: (1) mẫu tổ cần sửa `DOANH_CAU_CHOT` / `HAU_KHANH_CHOT` / `HAN_BAT_CHOT` / `TUONG_THAN_CHOT` (2) `HUNG_THI_NET_CHOT.png` (3) `MASTER_GANG.png`.
```
Ảnh 1 là trùm CẦN SỬA. Ảnh 2 là trùm khác, chuẩn về TỈ LỆ và NÉT VẼ. Ảnh 3 là nhân vật chính, chuẩn nét. Chỉ vẽ MỘT con ở ảnh 1.

1. TỈ LỆ: đầu kể cả mũ, từ đỉnh mũ tới cằm, bằng khoảng 27% chiều cao người (trong khoảng 24 tới 30%) tính từ đỉnh mũ tới đế giày, như ảnh 2. Không tính vật đeo sau lưng, sừng, cờ. Phóng đều cả khối đầu: mặt, mũ, râu tóc cùng to theo. Cổ và vai đỡ khớp với đầu mới, thân vẫn đồ sộ, tay chân giữ nguyên.
2. NÉT: viền ngoài đen dày, liền; nét trong mảnh và ít; mỗi chất liệu đúng 3 mức màu, ranh giới sắc; không vân vụn, không chuyển bóng mềm. Bớt một nửa số hoa văn vuông nhỏ, giữ hoa văn lớn.
3. GIỮ NGUYÊN: thiết kế, tư thế, hướng quay mặt, trang phục, đồ mang, màu, số ngón.

Ảnh vuông, độ phân giải cao nhất, trọn người, cách mép ít nhất 50 px, nền xám trơn #808080, không bóng đổ, không khói, không hiệu ứng.
```
