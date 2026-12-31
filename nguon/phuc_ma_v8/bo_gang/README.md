# Bộ khung có găng (chưa vào game, đợi đủ 9 lượt)
- B1 chạy nửa đầu: ĐẠT 30/12. Dáng 2 sọc đỏ hơi cong ở gối, chấp nhận.
- B2 chạy nửa sau: TRẢ LẠI (mất mảnh đỏ bên hông, nắm tay xa phía sau dị dạng, dáng 2 hai đùi như mông + sọc chữ S, dáng 3 sọc sát mép trên đùi + mất vạt phải). Chờ bản sửa.
- B3 đứng thở: ĐẠT 30/12. Chân rộng 104 px cả 3 dáng, cao 203/205/201.
- B2 chạy nửa sau: ĐẠT 30/12 (thay dòng trả lại ở trên). Dáng 1, 2 lấy `B2_chay_b_dang12.png` (dáng 3 của file này thừa ngón, KHÔNG dùng); dáng 3 lấy `B2_chay_b_dang3.png` (dáng 1, 2 của file này sọc đỏ sai chân, KHÔNG dùng). Tỉ lệ thu: B1 2,80; B2 2,88.
- Màu khung GPT ngả đỏ và sáng hơn gốc: khi ráp dùng `keo(..., gang=True)` trong dong_mau.py. Nửa sau nhịp chạy (B2) còn sáng hơn ở vệt tóc và đỏ, phải siết thêm lúc ráp.
- Ảnh mẫu gửi GPT cho các lượt còn lại: `goi_gpt/4_MAU_GANG_VA_MAU.png` (góc găng + mã màu).
- **B2 dáng 1, 2: RÚT DUYỆT 30/12** (chủ game bắt lỗi): tay xa vung ra sau bị bẻ cổ tay 90 độ, ngón chỉ ngược ra sau. Phải như B1 dáng 3: cẳng tay buông xuống, nắm đấm thẳng theo cẳng tay, một phần khuất sau hông. Khi soi phải kiểm cả HƯỚNG CỔ TAY, không chỉ đếm ngón. Dáng 3 (`B2_chay_b_dang3.png`) vẫn đạt.
- B4 đấm tay xa: lần 1 (ảnh chụp màn hình) TRẢ LẠI: dáng 2 chỉ 3 ngón, nắm đấm dựng nghiêng; dáng 1 ngón cái màu da, không ra lấy đà. **Luật nắm đấm (chủ game 30/12): lúc duỗi hết tay, mu tay ngửa lên TRÊN, ngón gập xuống DƯỚI** (mẫu `goi_gpt/6_NAM_DAM.png`); áp cho cả B5. Lúc thủ vẫn dựng nắm đấm như master.
- **B2 dáng 1, 2: ĐẠT 30/12**, dùng `B2_dang12_v2.png` (thu 3,44). Tay sau lưng buông xuống, cổ tay thẳng, nắm tay khuất sau hông; màu đã siết. `B2_chay_b_dang12.png` không dùng nữa. Đủ 6 khung chạy: B1 (3) + v2 (2) + `B2_chay_b_dang3.png` (1). Tỉ lệ khung 6: 2,88.
- B4 đấm tay xa lần 2 (`B4_dam_xa.png`): dáng 1 và 3 ĐẠT (chân khít 327 px cả 3 dáng). Dáng 2 đúng hướng nắm đấm nhưng ngón trỏ, ngón cái chưa bọc đồng và nắm đấm nhỏ hơn dáng 3: chờ sửa riêng dáng 2.
- B5 đấm tay gần: ĐẠT 30/12 (`B5_dam_gan.png`, thu 2,95; chân 332/336/333 px). Nắm đấm dáng 2 là mẫu cho mọi cú đấm úp.
- B4 dáng 2 lần 3 (`B4_dam_xa_dang2.png`): CHƯA nhận. Hướng và cỡ nắm đấm đúng, nhưng ngón cái thành thanh đồng dán sát cổ tay. Yêu cầu chép y nắm đấm B5 dáng 2, không thêm ngón cái bọc đồng.
- **SOÁT LẠI GĂNG VÀ MÀU 30/12 (chủ game chê, các dòng ĐẠT ở trên chỉ còn giá trị về dáng):** xem `goi_gpt/9_SO_GANG.png`. Găng to hơn master: chạy 4, 5, 6. Tấm mu tay thành bát giác thay vì hình khiên: chạy 1, 2. Găng nhỏ hơn: đấm gần 1 (cả hai tay), đấm xa 1 (tay xa). Khác kiểu: đấm gần 2, đấm xa 2 (chỉ 3 đốt đồng). Còn đúng: đứng, chạy 3; đấm xa 3 và đấm gần 3 gần đúng. Phải khóa bảng găng 5 góc trước (`goi_gpt/PROMPT_GANG.md`), rồi mới vẽ tiếp.
- Đấm tay XA nhìn từ phía NGÓN CÁI nên phải thấy ngón cái gập dưới ngón trỏ; yêu cầu cũ "chép y B5 dáng 2, không ngón cái" là SAI. Tay GẦN nhìn từ phía ngón út, không thấy ngón cái.
- Màu: kéo bằng `keo5` trong `dong_mau.py` (có nhóm đồng riêng, chuẩn là MASTER_GANG), thay `keo(gang=True)`.
- `goi_gpt/1_NHAN_VAT.png` trước 30/12 tối là master bản 2 (sai ngón), đã thay bằng bản 3.
- B6 đá (`B6_da.png`): CHƯA nhận. Dáng chân, thân, cỡ, màu dùng được; cả hai bàn tay ở cả 3 dáng chỉ có 3 ngón (master 4), tấm mu tay bị tròn, dải viền đỏ vai gần bị nhòe. Chờ sửa riêng tay (`goi_gpt/10_SUA_TAY_DA.png`).
- **BẢNG GĂNG ĐÃ KHÓA 30/12: `master/BANG_GANG.png`** (G1 gần thủ, G2 xa thủ, G3 gần đấm, G4 xa đấm, G5 gần buông). Mọi khung soi găng theo bảng này. Prompt gộp 7 ảnh còn lại: `goi_gpt/PROMPT_GPT.md` (đấm nay 2 dáng mỗi tay: lấy đà, phóng; thu về dùng lại lấy đà và đứng). B6 đá chờ sửa ngón riêng.
- **C1 đấm tay xa (`C1_dam_xa.png`, 2 dáng A1 lấy đà, A2 phóng): ĐẠT 30/12**, thu 3,76. Soi phóng to: tay gần 4 ngón, tay xa 4 ngón + 1 cái ở cả 2 dáng, đúng bảng găng; đầu lao tới ~50 px so với bàn chân sau (cỡ nguồn/3); khoảng cách hai chân lệch 4% (402/420). Thay hẳn `B4_*`.
- C2 đấm tay gần (`C2_dam_gan.png`): dáng 1 (B1) ĐẠT. Dáng 2 (B2) CHƯA nhận: tay XA phía sau bẻ gập cổ tay ngược lên, ngón rối; phải cho nắm đấm khuất hẳn sau lưng (`goi_gpt/13_SUA_TAY_SAU.png`). Phần còn lại của dáng 2 đạt. Thu ~3,67; đầu nhỏ hơn C1 khoảng 4%, chỉnh tỉ lệ lúc ráp.
- **C3 chạy 1, 2, 3 (`C3_chay_a.png`): ĐẠT 30/12**, thu 3,0. Tay gần 4 ngón, tấm hình khiên; tay xa 4 + cái; chạy 3 tay sau cổ tay thẳng. Nguồn nhận về là webp nén 140 KB nên mép viền sáng hơn bản PNG một chút (nhìn cỡ game không thấy); có PNG gốc thì thay. Thay `B1_chay_a.png`.
- **C2 đấm tay gần: ĐẠT 30/12** (bản sửa, tay xa khuất sau lưng; nguồn webp). Ráp thử combo: `cong_cu/claude/phuc_ma/thu_dam_gang.py`. Còn phải chỉnh lúc ráp: dáng lấy đà B1 cao hơn đứng ~10 px nguồn nên đầu hơi nhô, chân trước B2 xa hơn B1.
- **C4 chạy 4, 5, 6: ĐẠT 30/12** (`C4_chay_b.png`, webp), thu 3,0. Tay gần 4 ngón, tay xa 4 + cái, cỡ găng đã về bằng master. Lệch nhỏ chấp nhận: tay sau lưng ở chạy 4, 5 không có dây đỏ, chạy 3 thì có. Đủ 6 khung chạy (C3 + C4), ráp thử: `thu_chay_gang.py`.
- V1 VFX trúng đòn: xem `../vfx_gemini/README.md`.
- C5 chưởng (`C5_chuong.png`): CHƯA nhận. Dáng 1 tay mở đúng (4 ngón + cái bên phải), dáng 2 tay đè đúng 4 ngón, chân đứng yên một chỗ. Hai chỗ sửa: dáng 1 nắm tay xa ngón út không bọc đồng (nhìn thành 3 ngón); dáng 2 người đứng thẳng như dáng 1, chỉ cánh tay đổi, không có lực đè (lỗi giống cú đấm bản cũ).
- **C5 chưởng: ĐẠT 30/12** (bản sửa), thu 3,72. Dáng 1 đủ 4 ngón + cái cả hai tay; dáng 2 hạ hông, gối gập, đầu thấp hơn ~45 px cỡ 1/3 nguồn. Hai chân rộng 345/355 px. Ráp thử: `thu_chuong_gang.py`. Lúc đóng gói: dáng 2 cúi thấp nên ranh tóc/áo của `keo5` không ở 38% chiều cao, phải đặt riêng.
- **C6 phanh, trúng đòn: ĐẠT 30/12** (`C6_phanh_trung_don.png`, 3 dáng). Cả 6 bàn tay đủ 4 ngón, tay xa thêm ngón cái, tấm hình khiên, cổ tay thẳng.
- C7 gục (`C7_guc.png`): CHƯA nhận. Dáng ngã đúng cả 3. Tay sai: tay xa dáng 1, 2 có 3 ngón; tay gần dáng 1 thò ngón cái, dáng 2, 3 có 3 ngón; tấm mu tay vuông bo tròn thay vì hình khiên. Ảnh sửa: `goi_gpt/16_SUA_TAY_GUC.png`.
- **C7 gục: ĐẠT 30/12** (bản sửa): tay gần 4 ngón cả 3 dáng, tay xa 4 + cái, hình khiên. Lệch nhỏ chấp nhận: dáng 1 cổ tay gần có thêm một vành đồng, khung này chỉ hiện khoảng 0,1 giây.
- Đo màu 20 khung đã nhận (`do_mau_gang.py <thư mục tạm>`, 30/12): áo, tóc, đồng lệch master khoảng 0-3 độ sáng; đỏ lệch nhiều nhất ở a (tới 5,5 đơn vị, C7 dáng 2), riêng khung nằm C7 dáng 3 lệch hơn (áo tối hơn 5,5, đỏ kém 9) vì ranh tóc/áo không áp được: đặt riêng lúc đóng gói.
- **C8 đá: ĐẠT 30/12** (`C8_da.png`), đủ 4 ngón cả hai tay. **ĐỦ 24 KHUNG, đã vào game** (cache `3012pm19`): `dong_goi_gang.py`.

## Luật cỡ đầu (31/12, chủ game soi ra đầu lúc to lúc nhỏ)
Mỗi khung mới vào atlas phải chạy `soat_khung.py` (chân, màu, viền xanh, đốm rời) và `do_dau.py`, sạch lỗi mới gửi chủ game; đầu lệch khung đứng quá 2% thì chỉnh hệ số trong `KD` của `dong_goi_gang.py`. Không co giãn hình nhân vật bằng code (đã gỡ nén 12% lúc hạ chân sau Lướt).
- Đo thêm cột "mặt cách đất" của `do_dau.py`: các khung đứng phải nằm trong 135-145 (đứng 1 = 140). Khung nào chỉnh bằng code (rút tay, chân) phải phóng to 14 lần soi mối nối.
