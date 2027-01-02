# Bàn giao skill Phục Ma (31/12, đọc trước, rồi đọc `BO_CHIEU_CHOT.md`)
Nhánh `remake-2.0`. Không đẩy `main`, không gọi PixelLab, không tạo PR.


### Cập nhật 02/01 (sau zip Phần 2)
- Khung đã nhận ở `nguon/quai_moi/khung_moi/`: Thi Vương đủ 5 tấm (tấm đi = bản vẽ lại, đủ hai vạt, đổi chân bằng sáng tối, đã hạ mảng xám ở ống chân), Hung Thi, Sư Tử Đá, Kẻ Dắt Xác, Ma Nữ, Tiểu Cương Thi, Vại Ma.
- Âm Binh Thương: tấm đứng và đi bản 3 ĐẠT (đầu 40%, đổi chân rõ, vành nón mẻ một chỗ; giáo ô 3-5 ngắn 11% đã nối bằng code). Khung đứng của nó là mẫu mới `net_moi/thu_linh.png`, cỡ 128 cả mũi giáo = 120 tới chóp nón. Tấm đâm/chết ĐẠT, ĐỦ 12 khung. Lúc ráp: ô 2.1 thu 0,94, 2.4 thu ~0,94 (đo lại theo bề ngang nón), 2.2 và 2.3 thu 0,98; ô 2.6 mũi ủng lấn sang ô 2.5 khoảng 17 px nên cắt theo mảng liền, không cắt theo ô; đất 2.4-2.6 cao hơn 10-25 px; đã xóa bóng mềm dưới nón. Mảng liền sẽ gộp giáo nằm đất với xác: giữ cả hai. 
- Người Giấy: 2 tấm vẽ theo mẫu áo bó cũ, LOẠI, chờ vẽ lại theo mẫu áo xòe.
- Chủ game dặn: prompt ghi số đo theo quy ước; cỡ trong trận chỉnh bằng code sau khi có hình.
- **Thi Vương tấm 6 chủ game CHỐT người, mũ, mặt theo `06_Xe_bua_4_khung.png` (vành mũ loe, mặt sọ có mũi, hai mắt đỏ dưới vành)**; chỉ vẽ lại bàn tay siết chặt. Ảnh kèm `mau/thi_vuong_tam6_nen.png`.
- **Thi Vương vẽ lại: tấm 1 (đứng và đi) ĐẠT** (cỡ 0,99-1,02, đủ 5 vuốt, đổi chân, không mắt; mặt đất ô 1.3-1.4 thấp hơn 15-25 px, kéo lúc ráp). Tấm 2-6 CHỜ, file 02-06 đang là bản cũ vá ngón.
- **Chủ game chốt: Thi Vương còn bùa thì KHÔNG thấy mắt, xé bùa (40% máu) mắt đỏ mới lộ.** Mẫu đã bỏ mắt (`bo_mat_thi_vuong.py`, chạy sau `them_ngon.py`); lúc ráp bỏ luôn đốm mắt `matDo` khi còn bùa.
- **Chủ game đổi ý: Thi Vương VẼ LẠI HẾT 6 tấm** (`nguon/khoa_art/PROMPT_THI_VUONG_5_TAM.md`), không dùng khung vá ngón; đếm đủ 5 vuốt từng khung rồi mới nhận.
- Tay vuốt Thi Vương đủ 5 ngón (chủ game bắt: mẫu gốc chỉ vẽ 4, khung lúc 3 lúc 4 lúc 5): `them_ngon.py` thêm ngón bằng chính ngón của mẫu vào 15 ô + hai mẫu. Các ô bốn ngón còn lại (2.1, 2.3, 5.2, 5.3, 5.4, 6.1) ngón kia khuất sau bàn tay.
- Đổi chân bằng code XONG (`cong_cu/claude/phuc_ma/doi_chan.py`, gốc ở `_goc/`): Hung Thi khung 4 (chân trước tối), Kẻ Dắt Xác 5-6, Vại Ma 5-6. Thứ tự đi Hung Thi: 2, 3, 4, 3.
- Chủ game chốt: ĐỦ CẢ BỘ rồi mới ráp. Còn chờ hình: Người Giấy 2 tấm, (Thi Vương XONG hình: tấm xé bùa `06_Xe_bua`, mẫu lộ mặt `net_moi/thi_vuong_lo_mat.png`; chủ game CHỐT cái đầu như AI vẽ: mũ thấp, hai mẩu bùa vàng, mặt sọ há hàm; đừng ghép đầu khác. Khung cũ dưới 40% máu thay đầu bằng chính đầu này lúc ráp), Hung Thi ủi vai. Âm Binh Thương có 3 bản tấm 2, dùng bản 1 (màu khớp tấm 1 nhất, tầm đâm dài nhất).

## ĐANG Ở ĐÂU (cuối phiên 31/12, phần này mới nhất, mâu thuẫn với dưới thì theo phần này)
Bộ chiêu đã chốt và có trong game: 4 chủ động Q F C X, buff V, Lướt, đánh thường ABC, 5 nội tại. Không ấn (ấn của Mao Sơn). Hổ = biểu tượng, Liên Châu = dấu ấn; Q (xa) và C2 (gần) xài hết châu. Chi tiết ở cuối `BO_CHIEU_CHOT.md`.
Vừa xong: Q 3 dáng ném, F 2 dáng gồng, C2 dậm chân, loạt đấm F đều đã dùng găng to (`bo_gang/D13..D16`). Xả Thân báo bằng 5 vệt lửa mờ sau lưng.
VIỆC TIẾP, theo thứ tự (dựng sẵn tấm găng to từ MASTER_GANG rồi nhờ AI LÀM SẠCH NÉT, mẫu: `tam_nem.py`, `tam_gong_f.py`; prompt mẫu `goi_gpt/PROMPT_Q_NEM.md`; đúng 5/5 lần. Bảo AI phóng găng bằng lời thì luôn hỏng):
1. V đập găng: XONG 01/01, đã vào game (`bo_gang/D17_dap_gang.png`, thay D5; đầu 100-104%, mặt cách đất 128-133).
2. Lướt: XONG 01/01. 4 dáng găng to `bo_gang/D18_luot.png` (gốc AI `D18_luot_goc.png`, thiếu sọc đỏ, găng sau, mảnh vải; lấy lại từ tấm gửi đi bằng `va_luot.py`). Vệt lửa đạp chân `vfx_dap_lua.webp` (`S.gio`, đóng gói `dong_goi_dap_lua.py`) thay vệt gió cũ, neo ở gót sau cho mọi hướng.
2c. Icon 13 cái: để ChatGPT vẽ, `PROMPT_ICON.md` bản TỰ SÁNG TÁC chỉ 3 art NẮM TAY TRẦN, hổ, tràng hạt, CẤM vẽ găng bát quái vì là vũ khí tạm; bộ 9 v1 đã về, đang sửa ô 1, 3, 7 (kèm `96_MAU_NET_ICON`, `97_MAU_3_ART_PHUC_MA`; bỏ bản ghép 91/92), CHỜ HÌNH. Icon trong game vẫn là bộ cũ. Đuôi lửa xanh Lướt: `PROMPT_DAP_LUA_DUOI_XANH.md`, CHỜ HÌNH.
2d. A B C bằng lửa ĐÃ VÀO GAME 31/12 (`vfx_abc_don.webp?v=2`, `dong_goi_abc.py`, ô 380x310; hiệu ứng luôn bám theo người để cú đá C không lệch khỏi bàn chân). Đuôi lửa xoắn đỏ xanh ngắn của cú cuối F ĐÃ VÀO GAME 31/12 (`vfx_f_duoi.webp`, `dong_goi_duoi_xoan.py`; bờm sau của hổ tỉa bớt; hổ gầm sát tay, HX 80/HV 8 khớp PMF.lao/laoV; mép hổ 166→246 px, vùng đánh 165→245).
2d. Phục Hổ Trảo nay là PHÁ GIÁP (`pmVoGiap`, `pmThuong`, PMN.qt/gT/gN): đã vào game, đang mượn vuốt cũ + icon cũ; icon giáp vỡ ĐÃ VÀO GAME bản tạm (đĩa tròn, 2 khung, `dong_goi_giap_vo.py`); CHỜ bản 2 dáng khiên nhọn dễ nhận `PROMPT_PHA_GIAP.md` + `98_MAU_KHIEN_VO.png`.
3. Hình Phục Hổ Hống (`PROMPT_HO_HONG.md`). Sau đó: X: bộ dáng ĐÃ XONG 31/12 (`XD` trong hero_pm.js: khuỵu, giơ tay, nhón chân, bổ tay, chống đất; `D21_x_gio_tay`, `D19_x_bo_tay`; không nhấc người bằng code), bỏ tên chiêu trên đầu; CHỜ HÌNH vòng lửa xoắn đỏ xanh + 4 khung bàn tay than TAN BIẾN (nối tiếp `X_BAN_TAY_THAN_gpt.png`) (ĐÃ CÓ 4 khung tan: `X_BAN_TAY_TAN_gpt.png`, chưa ráp) + ĐÃ VÀO GAME: tay than rã lộ hố (`dong_goi_x_than.py`, vfx_x_ra/vfx_x_ho, PMX 176x120; tay than + hố lật gương, phóng đều .585 (KHÔNG bóp nghiêng), đo bằng `khop_tay_x.py`; hạ 0,36 giây, sập 0,12 giây, chạm 0,48, CHÍNH bàn chưởng vàng cháy đen rồi rụi dần (`vfx_x_ra.webp`, 16 khung, 0,80-2,80 giây; bỏ tấm tay than X_BAN_TAY_THAN/TAN khỏi game)); CHỜ prompt (mục 1 vòng lửa ĐÃ VÀO: `dong_goi_vong_x.py`; mục 4 lửa sau cổ tay ĐÃ VÀO: `dong_goi_lua_co_tay.py`) ; icon Thiêu Đốt ĐÃ VÀO (`dong_goi_thieu_dot.py`, 3 khung); X ĐÃ ĐƯỢC CHỦ GAME DUYỆT HÌNH 31/12 ("quá đẹp rồi"), khói nhẹ ĐÃ RÁP (`dong_goi_khoi.py`, hàm `khoi`), chủ game chốt GIỮ, ngoài ra đừng thêm gì nữa trong `PROMPT_X_VFX.md`; lửa bốc hơi ĐÃ VÀO GAME (`vfx_x_hoi.webp`, `bocHoi`) (`PROMPT_X_VFX.md`); vết cháy bùng lần cuối để sau, icon cả bộ, tên "Thiên Cương Môn" còn sót trong UI, thử iPhone thật.
Hình về: chép vào `bo_gang/`, xóa dấu sao Gemini góc phải dưới và 4 px mép (mép có thể tối làm tách nhầm), thêm vào `L` trong `dong_goi_gang.py`, chạy `do_dau.py` (đầu 98-102%, mặt cách đất liền nhau giữa các dáng, đứng = 140), tăng `?v=`.
Chủ game chê: nhiều hiệu ứng quanh người (rối mắt), viền phát sáng, tự nhuộm màu hình, tự vẽ hình bằng code, người lùn hoặc găng to nhỏ không đều.

## 02/01 Ba hình cuối ĐÃ VÀO GAME (mâu thuẫn với trên thì theo mục này)
- Icon giáp vỡ: khiên nhọn, khe tia chớp, 2 khung (`ICON_GIAP_VO_gpt.png`, `dong_goi_giap_vo.py`).
- Phục Hổ Hống: `HO_HONG_gpt.png`, `dong_goi_ho_hong.py`, `vfx_ho_hong.webp`. Đầu hổ sau lưng `S.hong` (rộng 122, tâm cao 135), vòng chấn `S.vongHong` lan tới đúng R 170. Vùng trúng dẹt 0,62 -> 0,55 theo hình, trúng lúc 0,12 giây. Bỏ bụi mượn.
- Lướt đuôi xanh ngọc: `LUOT_DAP_LUA_gpt.png` bản mới.
- X: viền đỏ vùng quái sắp đánh vẽ lại trên bàn tay (`pmHazVien` trong index.html, chủ game duyệt). Phái khác tính sau, tên chiêu to giữa màn của 3 phái kia cũng để sau.
- **TÊN CHIÊU MỚI (chủ game chốt qua ChatGPT 02/01, thay mọi tên cũ trong tài liệu):** ABC Phục Ma Tam Thức · Q Niệm Châu Toái Ma · F Phục Hổ Liên Quyền · C1 Vô Ảnh Cước · C2 Chấn Địa Nhiếp Ma · X Phục Ma Trấn Ngục Ấn · V Nộ Mục Hàng Ma · Lướt Phục Ma Bộ · Bách Bát Liên Châu · Thấu Giáp Kình · Hổ Trảo Liệt Giáp · Xả Thân Hàng Ma · Hổ Khiếu Chấn Hồn. Phái hiện tên "Phục Ma" (khóa code vẫn `thiencuong`).
- Huy hiệu phái ĐÃ VÀO GAME: `HUY_HIEU_4_phuong_an_gpt.png`, đang dùng phương án 1 (đầu hổ + 3 hạt), chờ chủ game chọn; đổi `PA` trong `dong_goi_huy_hieu.py`. Huy hiệu Thiên Cương cũ còn ở `nguon/master_amgioi/goi_30_11ac`.
- LƯỚT HÓA HỔ (chủ game nghĩ ra 02/01): người biến thành hổ lửa phóng đi, hiện lại thì hổ tan. CHỜ HÌNH, `PROMPT_LUOT_HO.md` có sẵn nhịp ráp.
- 13 icon ĐÃ VÀO GAME (`dong_goi_icon.py`): `ICON_9_gpt_v3.png` + `ICON_4_noi_tai_gpt_v2.png`; RIÊNG X chủ game CHỐT bàn tay lửa của `ICON_9_gpt_v2.png` (đã thử `ICON_X_gpt_v3.png`, thu nhỏ kém rõ; tấm đó để dành làm tranh lớn). Lướt: `ICON_LUOT_4_phuong_an_gpt_v2.png`, đang dùng phương án 3 (luồng lửa đuôi ngọc; hổ vồ số 1 dễ lẫn với F và X), CHỜ chủ game chọn, đổi số `PA` trong `dong_goi_icon.py`.
- Hình không còn thiếu cái nào cho bộ chiêu. Chủ game chưa duyệt lời cho 3 hình trên.

## F chạy áp sát rồi mới đấm: ĐÃ KIỂM (31/12)
Unit 20/20, p0 14/14, parity quyen_kit lệch 0. Đo bằng `cong_cu_kiem/truot.js` (px dời khi hình không phải khung chạy): F từ 170-200 còn 25 px, là cú lao cuối có chủ ý; giữ phím chạy lúc bấm F từ 77 còn 28. Clip `nguon/tham_chieu/pm_f_ho_quyen_31-12.mp4` (phải, trái, rồi chậm 3 lần), chờ chủ game xem.

## Trượt chân khi chạy
A B: XONG cả hai tay (`bo_gang/D9a_chay_dam_xa.png` clip `cdx`, `D9b_chay_dam_gan.png` clip `cdg`), chân trùng khít 6 khung chạy, đo còn 0 px.
C lúc chạy = nhảy đá (4 dáng `bay` có sẵn, `S.hop` nhấc người), đo 0 px. Quay: `chay_ab.js`, Lướt: `luot.js`.

## Chờ hình
2. Hổ quyền F: XONG, bản 2 có tràng hạt (`F_ho_quyen_2_gpt.png`, 10 khung, bỏ khung 8 đầu tối).
3. Dáng 4 vận sức: `PROMPT_DANG_4.md`: 57, 11, 1. Có thì thêm vào giữa dáng 3 và 5 của `vansuc`.
0. Lướt Phục Ma Bộ: 4 dáng người `PROMPT_LUOT_DANG.md` (70, 1), làm song song hiệu ứng không người `PROMPT_LUOT.md` (45). Trong game mượn dáng bay 1, chạy 1, phanh; vệt gió vẽ bằng code.
4. Ấn + vuốt (`PROMPT_AN_VUOT.md`: 55, 50), hổ hống (`PROMPT_HO_HONG.md`: 56, 25). Chủ game chưa nhận nội dung hai prompt này.

## 6 cơ chế: ĐÃ VÀO GAME (chủ game duyệt 31/12, số TẠM ở `PMN`, `PMHO`)
Phục Hổ Hống (`tc_auto`, `pmHong`), Hàng Ma Ấn (`chusa`), Kim Cang Phá Tà (`tc_pas3_phamacuong`, `pmPha`), Phục Hổ Trảo (`tc_pas4_bachho`, `pmTrao`), Xả Thân Hàng Ma (`tc_pas5`, `pmXa`), bỏ khiên + sát thương theo máu ở cú đá C. Id cũ giữ để không lệch bản lưu. Kiểm: `cong_cu_kiem/noi_tai.js` (10/10). Hình ấn (`qc_mark`), vuốt (`tc_p4_claws`), hống (`pmgam` vẽ code) đang mượn đồ cũ, chờ hình riêng.

## Cân bằng: Phục Ma đang YẾU nhất (`cong_cu_kiem/can_bang.js`, bia đứng yên, 40 giây, đủ chiêu)
ST/giây 8 quái | 1 quái: Mao Sơn 395 | 111, Phá Sát 180 | 77, Truy Nguyệt 132 | 125, Phục Ma 124 | 50. Chủ game (31/12): đang remake nên yếu là bình thường, KHÔNG tăng bây giờ. Ba phái kia còn số cũ, cân bằng một lượt sau khi remake xong; đừng hỏi lại.

## Còn lại
(Xong 31/12: tầm C đánh thường 96 → 78 theo hình, Q đã khớp, gỡ `vfx_f_moc.webp`.) Icon cả bộ; cân bằng so 4 phái qua 5 ải; thử iPhone thật.

## Cách kiểm
- `cong_cu/claude/remake/`: `unit.js` (20/20), `p0_core.js` (14/14), `parity.js <game bản cũ> <game> quyen_kit|ms_kit` (`ms_kit` lệch 0; `quyen_kit` lệch từ 31/12 vì đã xóa hình bản cũ, xem `SOAT_31_12.md`).
- Script chụp: `cong_cu_kiem/` (bản sao từ thư mục tạm, đường dẫn trong đó phải sửa): `f2.js` F phải, `ft.js` F trái, `abc4.js`, `v.js`, `h5.js` hạt châu, `x.js`, `d.js`, `q3.js`; `bang.py <thư mục> <khung,...> 270` ghép bảng ảnh.
- Đóng gói hình: `cong_cu/claude/phuc_ma/dong_goi_gang.py`, đo cỡ đầu `do_dau_moi.py`. Đổi file cùng tên phải tăng `?v=`.

## Cách làm việc với chủ game
Đưa prompt thì in đủ trong tin nhắn cuối và gửi ảnh đính kèm cùng lúc; hình xấu cho ChatGPT vẽ lại, không vá code; tầm đánh = đúng hình; làm từng skill một, nói ngắn.

**Lướt hóa hổ ĐÃ VÀO GAME (thay vệt lửa gót chân):** `vfx_luot_ho.webp`, `S.hoLuot`/`S.an` trong `hero_pm.js`, `pmBo`/`pmAn` trong `index.html`, đóng gói `dong_goi_luot_ho.py`. 0-0,03 giây tụ, tới 0,17 hổ lao (giữ nguyên tốc độ và quãng cũ), 0,22 tan, 0,27 người hiện, lửa tách hai bên tắt trong 0,2 giây. Vùng trúng = thân hổ (dài ~160 px), 60% ATK mỗi con một lần. Đang ẩn thì không tự đánh thường, bấm chiêu là hiện ngay; vẫn nằm trong 0,3 giây bất tử cũ. Kiểm: `cong_cu_kiem/luot_ho.js`. Số TẠM.

**Icon:** F = hổ gầm kèm nắm đấm (ô 3 `ICON_9_gpt_v4.png`, `PF=0`; ba quyền nối đuôi bị chê giống Phục Ma Tam Thức); ABC, Q, C, X, Hổ Khiếu lấy bộ v4 (`ICON_9_gpt_v4.png`); C2 và V giữ v3; Lướt = hổ vồ (`PA=1`).

**Lướt hổ bản 2 (hình `LUOT_HO_gpt_v2.png`, lửa ngọc quấn quanh hổ vẽ sẵn):** thay bản 1; bỏ hẳn vệt lửa sát đất `vfx_dap_lua` vì lửa đã nằm trong mình hổ; hổ dài ~190 px cả lửa (K 0,4), vùng trúng nới theo. Còn ít tàn lửa văng (tắt khi Giảm hiệu ứng).

**Phụ họa Lướt (`LUOT_HO_PHU_gpt.png`, `S.luotPhu`):** lửa đạp đất ở chỗ xuất phát + hai tàn ảnh hổ mờ dần, tắt hết ở 0,33 giây. Hàng 3 (vòng lửa quanh người) thử rồi bỏ vì cháy đè lên chân sau khi màn lửa đã mở. Đủ 13 icon, không còn cái nào chờ vẽ. Thấu Giáp, Hổ Trảo, Xả Thân đã thay bằng `ICON_4_noi_tai_gpt_v3.png`; Bách Bát giữ v2.

**Chủ game chốt: giữ nguyên Lướt hóa hổ và C bay đá, chưa đổi gì.** Ý để dành, chỉ làm khi chủ game nhắc: chuyển hổ sang C1 (Lướt về vệt lửa gót chân `vfx_dap_lua` trong lịch sử git, icon `PA=3`); C2 dậm chân kiểu giẫm nát châu (hạt hút xuống dưới bàn chân rồi vỡ, thay vì bung ra mép).

**LÀM THỬ (chủ game duyệt thử): bật V thì Lướt mới hóa hổ.** `P._bo.ho=nmOn()` chốt lúc bấm Lướt. Thường: 4 dáng lướt + vệt lửa gót chân `S.gio` (`vfx_dap_lua.webp`), vùng trúng bán kính 24, icon luồng lửa `qc_dash.webp` (`PA=3`). V đang bật: hổ như cũ, icon giữ nguyên, vành nút sáng vàng (lớp `hoV` trên `#dashBtn`, chủ game chọn). Sát thương hai kiểu đều 60%. Không thích thì cho `ho=true` trong `pmBo` và bỏ điều kiện `hoV` là về bản trước.

**C2 giẫm nát châu ĐÃ VÀO GAME (thay kiểu hạt bung ra mép):** nhấc chân 0,2 giây (trước 0,14; `PMCH.dam` = `DM` trong hero_pm.js, phải bằng nhau), hạt hút xuống dưới bàn chân dồn thành một hạt lớn nứt, dậm xuống thì vỡ, mảnh văng tới mép vùng trúng rồi mờ. Hình lấy lại từ `CHAU_NUT_VO_gpt.png`: `dong_goi_giam_chau.py` -> `vfx_giam_chau.webp`. Dưới 6 điểm châu thì dậm không có hạt. Sát thương, tầm, kéo quái, 4 mốc giữ nguyên; thiêu đốt ở mốc 108 dính sớm hơn (0,24 giây sau cú dậm, trước 0,38). Số TẠM.

**Hổ Khiếu Chấn Hồn đổi điều kiện (chủ game, hạn chế VFX):** chỉ gầm khi máu dưới 20% và có quái trong 170 px, hồi 20 giây (`PMHO.mau`, `PMHO.cd`, số TẠM). Sát thương, choáng, hình giữ nguyên.

**Giảm VFX nội tại (chủ game chốt):** Bách Bát Liên Châu là biểu tượng của phái, KHÔNG bỏ hay giảm. Vuốt Hổ Trảo giữ vì hiếm (chỉ khi xé giáp, 9 giây một lần mỗi con). Viền sáng của V mỏng còn khoảng một nửa và nhạt hơn. Lửa Xả Thân: ĐÃ BỎ (chủ game), tác dụng giữ nguyên, thanh máu báo là đủ.

**Hổ Khiếu thành cứu mạng (chủ game duyệt):** `PMHO` bt 1 giây bất tử, day 200 (đẩy văng), hồi 30 giây. Số TẠM.

**Gộp nội tại (chủ game duyệt):** Xả Thân + Hổ Khiếu = Tuyệt Cảnh Hổ Khiếu (`tc_auto`, icon hổ gầm sẵn có). Ô trống = Niệm Châu Hồi Nguyên (`tc_pas5`, `pmHoiNguyen`), không VFX, icon hạt châu nứt trào sinh khí (`ICON_HOI_NGUYEN_4_phuong_an_gpt.png`, số 1).

**Gộp Thấu Giáp vào Hổ Trảo, thêm Đoạn Nghiệp Quyền (chủ game duyệt):** `pmDoan` (index) + `combat.js`; bỏ +10% lên quái thường và bỏ phần giết quái dưới 10% máu riêng của Q (Q vẫn giảm hồi chiêu theo số con chết). Không VFX. Icon Đoạn Nghiệp = đầu lâu chẻ đôi, chủ game chọn số 1 (`ICON_DOAN_NGHIEP_4_phuong_an_gpt.png`), ghi vào `tc_pas_iron_body.webp`.

**Số hút máu gộp (mọi phái, chủ game duyệt):** hồi máu nhỏ theo từng cú đánh (`heal(v,true)`) gộp thành một số xanh mỗi giây trên đầu, dưới 0,5% máu thì để dành; `KT.hutTick` trong `combat_view.js`. Hồi Nguyên và hút máu KHÔNG có VFX riêng (chủ game muốn bớt hình).

## 01/01 · Vành nút đồng cổ dùng chung mọi phái (ĐÃ RÁP)
- Gốc `goc/vanh_nut/`, dựng `cong_cu/claude/phuc_ma/dong_goi_vanh_nut.py` → `game/assets_v2/combat_hud/vanh_{thuong,dai,nho}{,_ranh}.webp` (192 px). Nút thường + Lướt = vành A, X = vành đại chiêu, AUTO = vành nhỏ (vành B chưa dùng).
- `hud_v2_btn.css` viết lại: `::after` = đồng (trên icon), `::before` = rãnh tô `--sect-glow-rgb`, đầy dần theo `--ring-offset`; đang hồi mờ .55, đủ thì sáng; chưa học thì xỉn. Lướt bật V: rãnh vàng trắng + quầng, thay viền vàng cũ.
- Đã xóa `btn_*.webp`, `ui_btn_ring_*.png`. Kiểm 852×393, 550×278, 1280×720, Mao Sơn 852×393. Chưa thử iPhone thật.

## 01/01 · Liên kích + số sát thương (mọi phái, chỉ hình)
- Liên kích: GIỮ chữ pixel `TDST Pixel`, 6 mốc màu 0/100/250/500/1000/2000, tiếng, thưởng (`COMBO_CFG`, chủ game thích). Khôi phục màu tối tràn từ trên xuống (`--cd` trên `#comboDigits`, tính từ `P.comboIdle`, bắt đầu sau 0,5 giây, kín lúc 3 giây rồi chuỗi mới tụt); mất từ 08/12. Cỡ trên điện thoại .62→.85 (≤300 px cao: .4→.62), dòng thưởng hết viền lem.
- Số sát thương: cùng font với Liên kích. Đòn thường ngà 14, bạo kích vàng cam 20, cú mạnh 26, cháy/độc cam nhỏ 11. Gộp số và chữ BẠO KÍCH giữ luật 02/01.

## 01/01 · Thanh tiến độ: làm lại
- Khuôn phẳng (107/109) bị chê xấu hơn thanh hiện tại, đã xóa. Game vẫn dùng thanh cũ. Đang chờ 3 mẫu ý tưởng: `goi_gpt/PROMPT_THANH_TIEN_DO.md` + `110_THANH_HIEN_TAI.png` + `108_MAU_CHAT_DONG.png`. Chọn mẫu xong mới tách lớp và làm khung máu + nội lực cùng kiểu.
- **CHỐT (chủ game): không vẽ lại thanh, chỉ bỏ tầng bảng phía trên.** Làm ở cuối `art_v2.css` ("THANH GỌN") + `art_v2.js`: cao 53→42 px ở 852×393, dài hơn một chút; tên ải/tên Trùm nằm đầu ống, x/y giữa, % chỉ với Trùm, mặt quỷ thay ấn trái. Khôi phục lửa nhập ấn, vệt máu Trùm, icon chủng tộc (trước đó `art_v2.js` không thấy `HV5` vì nằm trong khối riêng, nay `window.HV5`). Prompt 3 mẫu không dùng nữa, đã xóa.
- **Sửa lại ngay sau đó:** chủ game thấy bỏ hẳn bảng trên thì đơn điệu → giữ **tấm biển giữa** nhô lên (dọn quái) và bảng tên ngắn góc mây rộng theo tên (`--bw`, Trùm), lửa đi sau biển; `vua()` thu chữ cho vừa biển. Cao ~51 px ở 852×393. Chủ game cho vẽ lại nếu đẹp hơn hoặc bằng: `goi_gpt/PROMPT_THANH_TIEN_DO.md` + ảnh 110, 108; đặt cạnh bản trong game mà so, kém thì bỏ.
- **THANH TIẾN ĐỘ MẪU A ĐÃ RÁP (chủ game chốt, thay mọi bản trên).** Gốc `goc/thanh_tien_do/`, dựng `cong_cu/claude/phuc_ma/dong_goi_thanh.py` → `game/assets_v2/hud/tb_*.webp`; `art_v2.{js,css}` viết lại phần thanh (sân khấu 1494×295, ống x=166 dài 1076). Ruột vàng/đỏ = ruột thanh CŨ (chủ game chọn, ruột hổ phách mới bị chê đậm). Lửa 6 khung ChatGPT (`tb_lua`). Biển 3 khúc dài theo chữ (`--bg`). Ấn: chủ game chê mất bát quái → tám quẻ Hậu thiên đủ ba vạch, mỗi 1/8 tiến độ hoặc 1/8 máu Trùm đã mất sáng một quẻ (`--q`), đủ tám + lửa nhập ấn thì ấn sáng; có mẹo giải thích ở màn chờ. Đã xóa `progress_*`, `boss_*`. Mẫu B (cổng miếu) để dành màn chọn ải/kết thúc trận. Chưa làm: khung máu + nội lực cùng kiểu; đốm lửa bay từ ấn xuống rương/cổng (chưa duyệt).
- Ruột tiến độ: chủ game chọn lại ruột MỚI cam lửa (`dong_goi_thanh.py moi`; còn `sang`, `cu`), ruột Trùm vẫn đỏ thanh cũ.
- Chuyển động thanh (chủ game duyệt cả bốn, `art_v2.js` tick, chạy theo `G.t` nên Pause là đứng): ruột trườn tới ~0,3 giây + đoạn mới sáng rồi dịu (`.fs`), quẻ vừa đủ lóe 0,5 giây (`.qf`), bóng tối mềm sau thanh (`.bs`, gradient), Trùm vào: cam rút cạn 0,2 giây → biển mở rộng, máu đỏ dâng tới 0,65 giây. Chờ hình ấn bát quái: `goi_gpt/PROMPT_AN_BAT_QUAI.md`.
- Ruột Trùm: nhuộm đỏ máu từ chính ruột cam lửa (chủ game duyệt), bỏ ruột đỏ thanh cũ.
- Ấn bát quái ChatGPT ĐÃ RÁP (`goc/thanh_tien_do/an_bat_quai.png`). Lửa 6 khung bị chê khác art: đang nhuộm tạm về màu ruột (`LUA=ruot`), chờ bản vẽ lại `PROMPT_LINH_HOA_2.md`.
- Màu ruột theo repo (08/12, `hv5Rank`/`MON_RANK`): tiến độ hổ phách; Âm Giới ngọc; Thủ Lĩnh lam, Hung Linh tím, Quỷ Vương vàng, Đại Hung đỏ. Thanh mới hiện chỉ có cam và đỏ; đã hỏi chủ game.
- **Lửa đầu thanh: bỏ mọi bản vẽ tay, dùng lửa thủ tục `cong_cu/claude/phuc_ma/mo_phong_lua.py`** (24 khung, 20 khung/giây, lặp khít, gốc nằm trong ống, màu cùng ruột). Bài học: lửa phải mô phỏng rồi ghi khung, đừng bắt ChatGPT vẽ rời 6 tấm.
- Lửa bản 2 theo video breakdown chủ game gửi (chỉ học cách chia lớp): lửa tơi đứt khúc + 2 ngọn phụ rớt lại + tàn lửa (trong `tb_lua`, 320x200, 6x4) + ánh lửa hắt lên khung đồng (`.sg`, tâm `--fx`).
- **4 màu ruột (chủ game duyệt, thay 6 màu 08/12):** cam dọn quái (cả Âm Giới) · tím Thủ Lĩnh + Hung Linh (`tb_ruot_tim`) · đỏ máu Trùm · đỏ đen nứt vàng Đại Hung (`tb_ruot_dh`). Theo `hv5Rank` → `#hb2[data-rk]`.

## 01/01 · Icon Trùm / Thủ Lĩnh: dùng lại mặt quỷ cũ
Chủ game chê huy hiệu quỷ + mũ trụ mới (vành tròn giống icon chọn phái, mũ trụ kiểu phương Tây) và hỏi sao không dùng icon cũ. Lấy lại `boss_emblem` từ git (gốc `goc/thanh_tien_do/mat_quy_cu.webp`), phóng 2 lần + làm nét → `tb_mat_do.webp` (Trùm, Đại Hung), `tb_mat_tim.webp` (Thủ Lĩnh, Hung Linh). Thay icon chủng tộc pixel; giáng xuống đầu thanh lúc 0,2–0,42 giây rồi lóe. Mũi giáo ẩn ở chế độ Trùm. Không cần vẽ icon này nữa.

## 01/01 · Ruột 4 thanh do ChatGPT vẽ (đã ráp)
Gốc `goc/thanh_tien_do/bon_ruot.png`, dựng `dong_goi_ruot.py` (chạy SAU `dong_goi_thanh.py`): giữ tỉ lệ nét vẽ, nối tiếp bằng hòa mép, nâng sáng nhẹ. Cam / tím / đỏ / đỏ đen nứt vàng. Còn chờ hình lửa.

## 01/01 · Mặt quỷ 3 cấp do ChatGPT vẽ (đã ráp, thay mặt quỷ cũ)
Gốc `goc/thanh_tien_do/mat_quy_6.png`, dựng `dong_goi_mat_quy.py`, dùng HÀNG TRÊN: tím đội mũ quan (Thủ Lĩnh, Hung Linh), đỏ hai sừng (Trùm), đen nứt vàng có vương miện (Đại Hung). Hàng dưới không dùng (nhiều nét vuông rối, cằm con cuối giống chữ G).

## 01/01 · Khung máu + nội lực mới (đã ráp)
Chủ game gửi 8 mẫu (`goc/mau_noi_luc/khung_1.png`, `khung_2.png`); chọn mẫu 2 của khung_2 (Thái Cực viền bát giác, ăn với ấn bát quái). Dựng `dong_goi_mau_noi_luc.py` → `combat_hud/mn_{khung,mau,noi}.webp`, CSS `hud_v2_hp.css` viết lại. Ruột lam nhuộm từ dải đỏ. Nẹp giữa nâng 12px cho ống nội lực đủ chỗ số. Dài tối thiểu 200px ở màn rất nhỏ. Đã xóa `hp_*`, `mp_*` cũ. Còn: khung ảnh đại diện + tiền tệ + Trấn Tà Lệnh chưa cùng tông đồng.

## 01/01 · Lửa ChatGPT + ruột cắt khớp lòng ống
- Lửa: `goc/thanh_tien_do/lua_3_dang.png` → `lam_dong_lua.py` (ba dáng trôi lên dọc chiều gió, lệch 1/3 vòng, gốc đứng yên, màu theo độ nóng) → `tb_lua.webp` 24 khung. Thay lửa mô phỏng `mo_phong_lua.py`. Ba ngọn nhỏ thử rồi bỏ.
- Chủ game chê ruột cắt vuông cụt: `dong_goi_ruot.py` nay cắt theo đa giác lòng ống (đầu trái nhọn), có bóng mép; khung gốc `tb_khung_goc.png` được quét sạch lòng ống. Ảnh ruột 1494x64 đặt top:142. Thanh máu: ruột luồn dưới viền ngọc, bóng mép nằm trong `mn_khung.webp`. **Bài học: phóng to 4 lần chỗ nối giữa các lớp trước khi báo xong.**

## 01/01 · Siết bố cục thanh máu trên MÁY TÍNH (chủ game dặn: ruột từng lòi khỏi khung trên PC)
Đụng thanh máu, thanh tiến độ, nút quanh đó thì BẮT BUỘC chạy `cong_cu/claude/remake/khung_thanh.js <dpr> - <0|1>` với dpr 1 và 1.5 (17 cỡ màn, đổi cỡ giữa trận, máu đầy/khiên vượt/Trùm): đo ruột nằm trong lòng ống, khung không méo, không đè nút. Đã sửa: nhãn Thần Giáng bị vành che, Liên kích chui dưới nút Tạm dừng, cửa sổ hẹp thì thanh máu tự thu (`hudFit`), kéo cửa sổ từ to xuống nhỏ nút Thần Giáng giữ chỗ cũ, cửa sổ dọc HUD phóng quá cỡ (`--hz` nay theo cả bề ngang).

## 01/01 · Khung ảnh đại diện đồng (đã ráp; chủ game đổi sang MẪU A: bảng son + dây đỏ, bảng tên cắt ngắn vừa tên)
Gốc `goc/khung_avatar/khung.png`, dựng `dong_goi_khung_avatar.py` → `assets_v2/ttl/khung/ka_{vong,giua,dau,exp}.webp`, đặt chỗ ở `ttl.js` `av4Fit` (đơn vị `--u`; cỡ bảng tên phải là pixel nguyên kẻo nẹp lệch ở chỗ nối). Chân dung V4 cắt tròn r=152/512 để giấu vòng cũ in sẵn: tóc/nón KHÔNG còn nhô khỏi vòng vì bảng son nằm đúng chỗ đó. Bảng tên dài theo tên, không cắt "…". Hàng hiệu ứng (`#stBar`) nằm giữa đáy bảng tên và Trấn Tà Lệnh, cỡ tự co. Đã xóa `ah_01/03/04`. Còn lệch tông: ô tiền, nút Tạm dừng, vành Thần Giáng.
- 01/01 chốt thêm: bảng tên **cố định** theo tên rộng nhất 12 ký tự ("Phong Nguyệt"), tên quá rộng thì chữ nhỏ lại; tối đa 80% chiều dài Trấn Tà Lệnh; cách thanh tiến độ ≥ 9px. Giới hạn đặt tên 4–12 ký tự (trước 4–8). iPhone có tai thỏ: cụm góc trái chỉ lùi 45% vùng an toàn (trước lùi đủ 59px nên đụng thanh tiến độ); `khung_thanh.js` nay giả lập tai thỏ.

## 01/01 · Bớt rối lúc đông quái (chủ game duyệt cả 6)
Cảnh thử: 46–51 quái ải 4, đứng yên xả V Q F X. (1) bỏ chữ "+N Đồng Tệ", Linh Thạch +1 thu nhỏ; (2) đạn địch `danDich`: đốm lửa ma viền đỏ, **đỏ = nguy hiểm** dùng chung với vùng đòn; (3) số mất máu và "NÉ!" dời ra sau lưng ngang đầu; (4) "Nộ đầy" chỉ nhắc lần đầu (`save.nhacNo`); (5) Người Giấy hạ sáng 26% (`toi` trong quai_moi.js); (6) số không chui sau thanh tiến độ (`soTran`, `KT.soDam.tran`). Không đụng sát thương.

## 01/01 · Bố cục nút trên điện thoại (chủ game giao quyết: gọn, X nhìn là biết đại chiêu, Lướt dễ bấm nhất)
Code: khối cuối `assets_v2/combat_hud/hud_v2_btn.css` (chỉ màn cảm ứng hoặc cao ≤520px; máy tính giữ cách xếp cũ). Lướt ở góc, 58px, vùng chạm `.cham` ăn ra tận mép màn; X ngay trên Lướt, to nhất 62px, rãnh vàng + quầng vàng thở chậm khi sẵn sàng, tắt khi hồi; bên trái 2x2: F C trên, V Q dưới, 44px. Thanh máu còn 80%; Thần Giáng + AUTO sang cạnh thanh máu (phái có 2 AUTO thì xếp chồng). Bỏ chữ phím và nhãn AUTO trên điện thoại. Cao 181 → ~140px. Chỉnh chỗ: biến `--c` cỡ, `--cx/--cy` tâm cách mép phải/dưới. Chưa thử iPhone thật.
- 01/01 thêm bảng chữ "Lướt" và "Thần Giáng" ở mép dưới hai nút (cả máy tính); chữ trên nút luôn ngắn, trạng thái chi tiết chỉ còn trong `aria-label`.

## 01/01 · Link chơi thử bản remake (riêng chủ game)
https://claude.ai/artifact/9h2uYsyz8qyAXf8hfRprZE (slug 466008e2-db1c-4fec-846e-0335a351a149). Gói gọn ~410 file: chỉ Phục Ma (ẩn 3 phái kia bằng `SECT_HIDDEN` trong bản sao `index.html`) và Hoang Thôn; Bí Cảnh, map 2, 3 thiếu hình. Cập nhật: `publish_files` chỉ các file vừa đổi; `index.html` phải dùng bản sao có ẩn phái và thay `__BUILD__`.
GitHub Pages chỉ đăng `main`; thêm workflow đăng remake vào `/remake/` đã bị hệ thống quyền chặn, chưa làm.

## 01/01 · Chủ game chơi thử iPhone lần 1
Thanh máu điện thoại dài thêm 12% (`--vbw` hệ số .84). Q Niệm Châu: hồi 5 → 8 giây, mỗi con chết bớt 1 → 0,5 giây, tối đa 3 → 1,5 (trước thực tế còn 2 giây giữa bầy; nay đo 6,5).

## Dáng đứng: thở không co giãn đầu tóc (01/01/2027, chủ game quay video báo tóc rung to nhỏ)
Lỗi do 9 khung thở bóp méo bằng code (khung 60–68): diện tích đầu tóc dao động 7.049→6.720, chạy 6 khung/giây. Nay `idle` chỉ còn khung 0, `tho()/nhipTho()` trong `hero_pm.js` dời nguyên khối đầu, tóc, vai, tay theo điểm ảnh nguyên, chỉ bụng tới vạt áo nén. Không dùng lại kiểu bóp méo khung để giả cử động. Khung 60–68 còn nằm trong atlas nhưng không dùng.

**Link chơi thử GitHub (01/01/2027, chủ game duyệt):** https://zhijiang910-ops.github.io/KhuTaDietMa/v2/ ; `main` có `pages-2.yml` dựng từ remake-2.0, nhánh này có `goi-pages-2.yml` gọi nó sau mỗi lần đẩy game. Bản cũ vẫn ở gốc.

**HUD mọi máy:** sửa HUD trong trận xong chạy `node cong_cu/claude/remake/hud_moi_may.js - 0/3` (1/3, 2/3): 23 cỡ máy có tai thỏ thật, báo đè, ra mép, lệch giữa.

## 02/01/2027 · Menu ngang (theo sơ đồ khung của chủ game)
`<style id="menuNgang">`: 7 thẻ nằm ngang trên đầu + nút ✕, bỏ cột menu trái, nội dung trải hết bề ngang (khung ảo nở 1,199 lần nên toạ độ % cũ giữ nguyên). Màn không thuộc 7 thẻ (Lịch Luyện, Sự Kiện, Thỉnh Thần, Hành Nang mở từ Lịch Luyện) ẩn thẻ và hiện tiêu đề. Hành Nang 3 cột 28:34:36 (`SLP`, `CELL`). Giữ theo lời chủ game dù sơ đồ vẽ khác: Luyện Khí dải đồ ở dưới, Luyện Đan nguyên liệu bên trái.

Luyện Đan theo đúng sơ đồ chủ game gửi lại (`renderLD`, `<style id="ldSoDo">`): thẻ loại | danh sách đan | lò + nguyên liệu + số lượng + nút | chi tiết. Sơ đồ ĐÃ nhận: Nhân Vật, Hành Nang, Luyện Đan, Luyện Khí (Cường hóa, Hợp nhất, Tẩy luyện), Vạn Tượng Lục, Bí Cảnh (trang tầng). CHƯA nhận: Bí Cảnh trang chọn, Cài Đặt, Kỹ Năng, Ngoại Hình, Lịch Luyện, Sự Kiện, Thỉnh Thần. Chưa làm theo sơ đồ: Nhân Vật 3 thẻ + 2 nút, Luyện Khí kho đồ bên trái + thẻ Tẩy luyện, Bí Cảnh trang tầng 3 cột.

Nhịp đánh của quái (chủ game 02/01): bỏ mất máu do chạm người (`CAI_CFG.cham=PARITY`), mọi quái lấy đà có viền đỏ (`QM.bao`), ngả người rồi bổ tới, vệt đánh ở tay quái khi ra đòn kể cả hụt (`foe.strike`), lấy đà 0,55 đến 0,85 giây. Kiểm: `cong_cu/claude/remake/danh_quai.js <thư mục ảnh>`.

02/01 (tiếp): bầy ép `CAI_CFG.ep`; Luyện Khí theo sơ đồ (kho trái 2 cột | lò | kết quả, thẻ Tẩy Luyện ra dòng mới rồi chọn Giữ cũ/Nhận mới, `save.rf`); Bí Cảnh trang tầng 3 cột (`window.__amPage`, `amTang`); Nhân Vật thêm thanh tu vi, giữ 16 chỉ số trên một trang thay 3 thẻ. CSS `<style id="lkSoDo">`. Còn xấu: hình trận Hợp Nhất.

### PHIÊN MỚI ĐỌC ĐOẠN NÀY TRƯỚC (02/01/2027, hết hạn mức giữa chừng)
### ĐANG DỞ (cập nhật 02/01/2027, chủ game chuyển phiên vì hết hạn mức). Làm từ đây trước
0. **VẼ LẠI HẾT QUÁI THEO NÉT MỚI (hướng 3). CHỦ GAME ĐÃ GẬT CẢNH TRẬN 02/01, đang ở bước KHUNG.** Luật: `AI_RULES.md` mục KHÓA ART.
   - Mẫu đã khóa: `nguon/quai_moi/net_moi/` (ảnh kèm prompt: `nguon/khoa_art/mau/`). Cỡ trận: Tiểu Cương Thi (đứa trẻ) 72, Người Giấy 72, Vại Ma 68, Sư Tử Đá 74 (chủ game tăng 4 px), Kẻ Dắt Xác 90, Ma Nữ 102, Âm Binh Thương 112 tới chóp nón (121 cả giáo), Hung Thi 160, Thi Vương 200. **Nguồn cỡ duy nhất: `nguon/khoa_art/co.json`.**
   - Prompt khung: `nguon/khoa_art/PROMPT_KHUNG.html`, nguồn `cong_cu/claude/phuc_ma/trang_khung.py`: 9 con, 24 tấm, 126 khung. Thứ tự khung khớp `quai_moi.js`. Hung Thi nay là THỦ LĨNH, 16 khung: tấm 1 đứng + đi, 2 nện, 3 ủi vai, 4 thắng lại / rút tay / quỵ / chết; khi ráp viết lại hàm chọn khung. Vai mới của cả map: cuối `KE_HOACH_HOANG_THON.md`. Trùm mới Huyết Thi Vương: mẫu đã khóa, 20 khung, cảnh trận `khoa_art/canh_thi_vuong_200.jpg`.
   - Hai mẫu cuối đã nhận và khóa 02/01: Sư Tử Đá hết vải đỏ; Thủ Lĩnh bản giáp vỡ, giáo lệch 3 độ đã nắn bằng code cho thẳng (gốc `net_moi/BO_2_CON_goc.png`, PHẢI kèm `khoa_art/mau/thu_linh.png`, đừng kèm ảnh gốc). Sư Tử Đá: khung 0 dùng chính mẫu, 3 tấm = khung 1-6, 7-12, 13-18 (mẫu mới không có bùa).
   - Viền trong trận tối đa 2 px (chủ game chê dày 02/01): `do_net.py` nay chặn cả hai đầu; dày quá thì `got_vien.py <png> <cao> 1.8 <ra>`, gọt từng khung TRƯỚC khi đóng gói. Mẫu Thi Vương đã gọt.
   - **ĐỦ 9 MẪU MAP 1, khóa hết 02/01.** Âm Binh Thương: đầu phóng 1,36 lần bằng code trên mẫu cũ (chỉ dùng làm ảnh kèm để AI vẽ khung, không ráp thẳng vào game); Người Giấy: áo giấy xòe.
   - **Khung đã nhận 02/01 (`nguon/quai_moi/khung_moi/`): Thi Vương 20, Hung Thi 16, Sư Tử Đá 18.** Đúng con, đúng bên tay. Lỗi: bước 1 và bước 2 cùng chân ở cả hai con người; Hung Thi ủi vai khung 3, 4 giống hệt nhau và tay vươn ra thay vì che ngực. Chờ vá: `khoa_art/PROMPT_VA_KHUNG_02-01.md` (gồm cả vẽ sạch mẫu Âm Binh). Cỡ các khung lệch tới 10% (`do_khung.py`), chỉnh từng khung bằng code lúc ráp; Sư Tử Đá tấm 1 nhỏ hơn tấm 2, 3 khoảng 10-15%, khung 4 thiếu chuông.
   - Hình khung về: gửi tới đâu đo tới đó (9 mục), hai tấm 3x2 ghép bằng `ghep_tam.py`. Mẫu mới quay PHẢI còn `dong_goi_quai.py` mặc định lật từ trái: phải sửa chỗ lật. Gỡ viền `#a9c6bd` trong `nuong()`. Hung Thi nâng sáng. Ráp con nào gỡ hình cũ con đó.
   - Tứ Tổ làm sau.
1. **Thủ Lĩnh Âm Binh ải 4** **(TẠM DỪNG: vẽ lại mẫu theo nét mới trước, xem mục 0 và `nguon/khoa_art/PROMPT_VE_LAI.html`; số đo dưới đây chỉ còn để tham khảo cách ráp.)** (chủ game lấy lại con nón lá, đầu phóng 30%). Mẫu chốt `nguon/quai_moi/THU_LINH_AM_BINH_CHOT.png`, cao 144 px trong trận. Prompt 2 tấm x 6 khung: mục 11b `nguon/quai_moi/PROMPT_CON_THIEU.md`.
   - Tấm 1 ĐÃ ĐO 02/01, **chọn bản B, CHƯA ĐẠT, chờ hình sửa** (prompt "Tấm 1, SỬA 4 KHUNG ĐI" mục 11b). Bản A loại: khung 2, 3, 5, 6 chạm mép ô, khung 3 đầu 104%, có bóng đổ dưới ủng, sáng lệch 9%.
   - Số bản B (so khung 1): nét đạt khi đặt cạnh main và Hung Thi; đầu 99-102,5% (SIFT); vành nón 164-172 px; thương 339-370 px; cẳng tay gần 42-52 px (ước, khuỷu lẫn trong giáp); gối tới gót 78 px lúc đứng, 83-88 px lúc đi (+8 tới +13%, khoảng 3-4 px trong trận, các khung đi đều nhau nên chấp nhận); sáng lệch tối đa 4%, màu 6%; đất mỗi hàng lệch tối đa 4 px (hàng dưới cao hơn hàng trên 11 px, `ghep_tam.py` tự kéo); không mảnh rời, không dấu sao, không chạm mép.
   - HAI LỖI: khung 5 cùng chân trước với khung 3; bốn khung đi mất giáp tay da ở cẳng tay phía mũi thương.
   - Khung 2 cúi quá tay (đầu tụt 14 px trong trận, ống chân dài 18%): khai `dung: [0, 0]`, đừng cho đứng đổi qua lại 0-1 kẻo gật gù liên tục.
   - Ráp: `ghep_tam.py <tấm 1> <tấm 2> ra.png` (tấm khác cỡ thì `PHONG=1,x`), rồi `EP=1 SAO=0 LO=9 Z=1.5 NEO=1:265,2:261,3:226,4:272,5:252,6:226,... dong_goi_quai.py ra.png thu_linh_am_binh <tmp>`. `NEO` = x khóa đai từng khung, đo lại trên hình cuối. Đóng gói thử cho `goc` 250. Nhớ đổi 132 thành 144 trong `bang_cao.json`, và đo `do_quai.py` trước khi dùng thật (EP=1 chỉ để thử).
   - Tấm 2 (lấy đà, đâm, thu, trúng đòn, quỵ, chết) CHƯA có, prompt đã đưa chủ game, chờ hình.
   - Tấm 2 về cũng ĐO ĐỦ 9 mục rồi mới ráp (AI_RULES). Ráp vào `D.tacvuong` ở `game/view/quai_moi.js`: `cao` 144, đo lại `mat` (`tim_mat.py`), `damL` theo mũi thương thật, đổi `?v=`. Hiện ải 4 chạy bộ khung cũ.
2. **Hình nhân vật/quái mới về: việc ĐẦU TIÊN là so nét với main và Hung Thi**, rồi so cỡ mặt với con cùng loài ở cỡ trận (luật ở AI_RULES mục "Hạn chế số kiểu art").
3. **Tứ Tổ Cương Thi** đủ bốn mẫu, ĐÃ CHỐT, đúng nét: `HAU_KHANH`, `HAN_BAT`, `DOANH_CAU`, `TUONG_THAN` + `_CHOT.png` (240 / 240 / 260 / 310 px). Vẽ khung SAU khi xong Hoang Thôn.
4. **Thi Quan** (`THI_QUAN_CHOT.png`) cất để dành, không làm Thủ Lĩnh; dùng lại thì phóng đầu 18% trước (10j).
5. Đã xóa lính thương pixel; `QUAI_THAY` trong `index.html` thay nó bằng Tiểu Cương Thi ở map chưa làm lại. Con lính luôn gọi là **Tiểu Cương Thi**.
6. Còn chờ: sheet VFX húc 4x4 của Hung Thi (`PROMPT_VFX_BOSS.md` cuối file). Chưa kiểm iPhone thật.

**LUẬT SỐ 1: hình mới phải ĐO HẾT 9 mục rồi mới ráp vào game** (`AI_RULES.md` mục "ĐO HẾT RỒI MỚI RÁP"). Chủ game đã phải nhắc nhiều lần.
Nhánh `remake-2.0`, link thử https://zhijiang910-ops.github.io/KhuTaDietMa/v2/ . Không làm trên main. Cấm PixelLab.
1. Sư Tử Đá ĐÃ VÀO GAME (19 khung, `SU_TU_DA_1_CHAY/2_DANH/3_VO_CHET_gpt.png`, đóng gói `dong_goi_su_tu.py`, tự ghi `D.choda`). Cỡ đầu tấm chạy lệch tối đa 1,7%; soi bằng `do_su_tu.py`. Tấm đánh có hai bản: dùng bản B (giơ chân quá đầu, mắt sáng), bản A chỉ lấy khung 3 làm dáng đứng vì `CHO_DA_mau.png` khác nét đá và đuôi. Đòn gần thay phiên cào, nện (`e._gk`). Kiểm: `remake/su_tu_da.js`. **Chủ game duyệt 02/01, giữ dáng đứng của bộ mới.** Luật 9c (đầu lệch ≤4/115 px) đo bằng `do_dau_sift.py`: tấm chạy đạt (tối đa 2,2); rớt: chồm +5,6 (khung cào 2), dựng người -6,4 (nện 1), lấy đà +4,6, bay -4,1, đống đá +11 (đã thu lại khi đóng gói); trúng đòn ngửa đầu quá nên không đo được. Vào game lệch khoảng 1-2 px.
2. Thẻ Hợp Nhất ĐÃ LÀM LẠI ba cột (`<style id="hopNhat">`, `renderLVK` nhánh fuse), trận = vành đồng + thái cực vẽ tay. Báo đúng phẩm thật theo cấp nhân vật (`makeItem` kẹp phẩm, bảng cũ hứa sai). Kiểm: `remake/hop_nhat.js <ra> WxH,...`. Hành Nang ĐÃ THÊM khóa đồ (`it.khoa`: không phân giải, không làm phôi, không đổi ở Quỷ Thị) và phân giải nhiều món (`disSel`, `phanGiai`, `raGi`: chạm từng món hoặc chọn cả phẩm; có Huyền Phẩm trở lên/đã cường hóa thì hỏi lại); `<style id="hnKhoa">`, kiểm `remake/hanh_nang.js <ra> WxH,...`.
3. Chờ chủ game gửi sơ đồ: Bí Cảnh trang chọn, Cài Đặt, Kỹ Năng, Ngoại Hình, Lịch Luyện, Sự Kiện, Thỉnh Thần.
3b. Hoang Thôn (chủ game 02/01): trùm đổi tên Hung Thi Tướng Quân, có cú húc, 4 khung chạy húc + 1 khung co tay lấy đà ĐÃ RÁP (khung 20-24, lấy đà từ `_G_sach.png`, `HUYET_THI_VUONG_F.png`; `_F_ban1` không dùng vì khung 1 và 3 cùng chân), tấm chạy húc sửa chân ĐÃ RÁP 02/01, chỉ dùng khung 20, 21, 20, 23 (khung 22 chân sau dài hơn khoảng 1/3 nên bỏ); chờ sheet VFX húc (`PROMPT_VFX_BOSS.md` cuối file); con áo mãng đỏ CẤT LẠI làm Huyết Thi Vương, chưa xếp map (không làm Doanh Câu nữa; Tứ Tổ xem `PROMPT_TU_TO_CUONG_THI.md`). Trùm giữ hình, đã nâng sáng nhẹ trong `dong_goi_boss.py`, đừng nâng thêm. THỦ LĨNH mới = Thi Quan (`THI_QUAN_CHOT.png`, 145 px), chờ 3 tấm khung theo mục 10f `PROMPT_CON_THIEU.md`. Lính xương cầm thương BỎ hẳn khỏi Hoang Thôn khi Thi Quan vào (đang giữ chỗ ở `core/ai.js` type `tacvuong`); nó còn được gọi ở Âm Giới tầng 1, Sơn Trại và Dị Sự Âm Binh. Tinh Anh giữ như cũ: quái thường phóng to.
4. Xong hết giao diện mới thử 3D Mao Sơn (`nguon/thu_3d/PROMPT.md`).
5. Chưa kiểm: iPhone thật, FPS máy thật sau khi tăng bầy quái (`CAI_CFG.ep`).

**Thi Vương MẪU V3 ĐÃ KHÓA (02/01, chủ game bỏ hết bản cũ, kể cả tấm 1):** `khoa_art/mau/thi_vuong.png`, giữ đầu như hình gốc (42 px trong trận; đã thử phóng 50 px, bỏ). Khác bản cũ: HAI tay đều xương, mỗi tay đủ 5 vuốt đỏ; yếm mặt quỷ; cuống tua là đốt xương. Hình kèm và prompt tấm 2-5: `khoa_art/gui_ve_thi_vuong/`. Chưa có khung nào. Tấm xé bùa NHÓN hai ngón (cái + trỏ); còn bùa thì không thấy mắt. Mọi ghi chú cũ về khung Thi Vương ở trên hết hiệu lực.

**SOÁT CẢ BỘ 02/01 (art + cỡ):** 9 mẫu đạt viền 0,88-1,88 px, cỡ theo `co.json`. Thi Vương đã có vết cũ (mũ mẻ, sọ nứt, mặt quỷ nứt, vạt xương phải sứt), bản chủ game gửi lại là MẪU CUỐI. Khung đã nhận:
- ĐẠT, chỉ chỉnh cỡ từng khung lúc ráp (`do_khung.py` ghi hệ số): Âm Binh, Kẻ Dắt Xác, Ma Nữ, Vại Ma, Tiểu Cương Thi, Sư Tử Đá (tấm 1 nhỏ 10%, tấm 3 to 10%; khung 1.4 thiếu chuông), Hung Thi tấm 1 và 4.
- PHẢI VẼ: Hung Thi tấm 2 khung 1-3 (tay vuốt chỉ 3 ngón, prompt trong `PROMPT_VA_KHUNG_02-01.md`, ảnh tay `mau/hung_thi_tay.png`); Hung Thi tấm 3 ủi vai (hai khung trùng, tay vươn ra thay vì gập); Người Giấy 2 tấm; Thi Vương 6 tấm.
- Thi Vương tấm 1 (đứng, đi) ĐẠT 02/01: cỡ 0,98-1,01, 40 vuốt đủ, có đổi chân; đất hàng trên 567-569, hàng dưới 599. Còn tấm 2-6.
- **CHỐT 02/01 (chủ game): BỎ động tác xé bùa, không vẽ tấm 6.** Trên 40% máu bùa che mặt, không thấy mắt. Dưới 40%: bùa VẪN DÍNH vành mũ nhưng hất tung lên, lộ mặt sọ mắt đỏ (`mau/thi_vuong_duoi_40.png`). Không vẽ khung riêng: `lo_mat_v3.py` dựng đầu, `thay_dau_v3.py` thay đầu vào từng khung lúc ráp (đã thử 4 khung tấm 1 khớp). Lúc tụt xuống 40% chạy khung gầm (4.2). Còn phải vẽ: tấm 2-5.
- Chủ game nhắc lại 02/01: tấm 2-5 GIỮ NGUYÊN khung (dáng, số khung, lúc nào bùa che hay hất) như bộ cũ, chỉ thay thiết kế nhân vật mới. Không thêm động tác.
- **Chốt sau cùng 02/01 (đè các dòng trên về mắt và mặt):** GIỮ MẶT CŨ như `3_DANG_*`: bùa che mặt, hai mắt đỏ ló hai bên; lộ mặt sọ chỉ ở khung bùa hất lên. KHÔNG thay đầu bằng code (`lo_mat_v3.py`, `thay_dau_v3.py`, `mau/thi_vuong_duoi_40.png`, `mau/thi_vuong_mat.png` đã bỏ). Lúc ráp: thêm hai mắt đỏ bằng code vào tấm 1 cho khớp.
- Thi Vương tấm 4 (gọi, gầm, quỵ, chết) ĐẠT 02/01, lấy bản 3 trong 3 bản, đỏ đã khớp tấm 1 bằng `khop_do.py` (x0,893). Đất: hàng trên 598, hàng dưới 564-570. Vành mũ rộng 134 px so với tấm 1 là 118 px, người đậm hơn: lúc ráp thu tấm 4 còn khoảng 0,92. Vành mũ thiếu vết mẻ bên trái (nhỏ, thêm bằng code hoặc bỏ qua). Còn tấm 2, 3, 5. Khung chết lấy từ bản 1, bỏ bàn tay thứ hai (chủ game: chết không cần phơi tay).
- Cách làm từ 02/01 (chủ game): khung đẹp thì GIỮ, chỉ làm lại đúng khung chưa đẹp, không vẽ lại cả tấm. Tấm 2, 3, 5 lấy tấm 4 đã đạt làm chuẩn, kèm 2 hình (`khoa_art/gui_ve_thi_vuong/`).
- Thi Vương tấm 3 (phun máu) ĐẠT 02/01: đỏ khớp, mặt quỷ trên yếm chép từ tấm 4 bằng `mat_quy.py` (AI hay vẽ lệch mặt quỷ, tấm 2 và 5 làm y vậy). Còn tấm 2, 5.
- (02/01) Thi Vương tấm 2, 5: gửi vẽ bằng hình SƠ ĐỒ (`khoa_art/gui_ve_thi_vuong/2_SO_DO_*.png` + `PROMPT_SO_DO.md`): tay xương đã duyệt dán sẵn đúng chỗ, AI chỉ vẽ liền mép tay áo. Dựng bằng `so_do_dan_tay.py`. Con nào AI vẽ tay hỏng thì làm sơ đồ kiểu này trước, đừng chỉ tả bằng chữ.
- (02/01) Chủ game chốt: tay vươn của Thi Vương ở tấm 3 và sơ đồ để BỐN ngón. Đã xóa 3 đầu vuốt lơ lửng (có vuốt mà không có đốt xương) ở tấm 3 khung 1, 2, 4.
- (02/01, chốt) "Sơ đồ" của chủ game = SƠ ĐỒ QUE kiểu `nguon/ngo_khong/02_SO_DO_DANH.png` (người que màu, ghi tên từng khung), KHÔNG phải ghép ảnh. Sơ đồ có bàn tay thì dựng đủ 5 ngón có khớp + vuốt: giữa dài nhất, áp út, trỏ, út, cái ngắn nhất. Hàm `ban_tay()` trong `so_do_que_thi_vuong.py` dùng lại được. Bàn tay chuẩn: tay chống đất tấm 4 Thi Vương.
- (02/01, chủ game ra lệnh) **XÓA HẾT khung Thi Vương cũ, vẽ lại trọn 20 khung** từ 5 sơ đồ que: `khoa_art/gui_ve_thi_vuong/` (`1_MAU.png`, `SO_DO_1..5`, `PROMPT.md`). Mọi dòng "tấm 1, 3, 4 đạt" ở trên hết hiệu lực. Khung cũ lấy lại: `git checkout 5a380753 -- nguon/quai_moi/khung_moi/thi_vuong`. `mat_quy.py`, `khop_do.py` lấy chuẩn từ tấm cũ, phải trỏ sang tấm mới khi dùng.
- Dựng sơ đồ que cho con đã có khung: PHẢI lót khung cũ dưới sơ đồ rồi so từng ô trước khi gửi (`so_do_que_thi_vuong.py <ra> <thư mục nền 1..5.png>`). Lần đầu không so nên khung gầm sai tay (phải dang, lòng tay ngửa, vuốt cong lên).
- Sơ đồ có tay chống đất: dùng `tay_up()` (đo từng đốt theo bàn tay chuẩn), không dùng `ban_tay()` vì ra tay treo.
- (02/01, chốt) Thi Vương: tay XA (to) là tay HUYẾT TRẢO thấm máu sẫm từ gốc ngón ra, vuốt đỏ tươi; tay GẦN (nhỏ) xương trắng. Đã khóa vào mẫu. Kiểm khung phải soi: không đổi chỗ hai tay, không nhuộm cả hai. Nhuộm bằng `tay_mau_thi_vuong.py`.
- (02/01, chủ game) Thi Vương tay GẦN xương trắng đổi vuốt ĐEN BÓNG (mảng sáng xám), tay máu giữ vuốt đỏ. Mẫu, sơ đồ, prompt đã sửa (`mong_den_thi_vuong.py`).
- (02/01, chủ game CHỐT, đè các dòng tay trắng vuốt đen) **Thi Vương CỤT tay gần, chỉ đánh bằng MỘT tay máu.** Bước 0 vẽ lại mẫu (`PROMPT_0_MAU_CUT_TAY.md`), đạt mới khóa `1_MAU.png` + `mau/` + `net_moi/`, rồi vẽ 20 khung theo 5 sơ đồ một tay. Mẫu đang nằm trong `mau/` vẫn là bản hai tay, chờ thay.
- (02/01) Chủ game gợi ý tay gần BỊ PHONG ẤN (bùa, xích) thay vì cụt: prompt `PROMPT_0_MAU_PHONG_AN.md`. Mẫu nào đạt thì khóa mẫu đó; nếu là phong ấn thì sửa tay xanh trong sơ đồ thành bọc tay trói trước bụng trước khi vẽ khung.
- (02/01, chốt ý) Tay gần Thi Vương: buông thõng sát hông, ống tay áo RŨ dài che kín, 2 vòng xích + 3 lá bùa ngoài tay áo, không lộ bàn tay (đè bản cụt và bản bọc tay trước bụng).
- (02/01, CHỐT CUỐI, đè mọi dòng cụt tay / phong ấn) Thi Vương HAI TAY: tay xa máu vuốt đỏ, tay gần xương trắng vuốt đen bóng. Bộ gửi vẽ = commit ae8946f5 (`1_MAU`, 5 sơ đồ hai tay, `PROMPT.md`).
- (02/01, chủ game) Tay máu Thi Vương nhuộm ĐỀU cả bàn tay đỏ sẫm, không chừa màu xương; vuốt đỏ tươi. Mẫu + prompt đã sửa, sơ đồ không đổi.
- (02/01, mẫu chủ game gửi, đè mọi dòng tay máu/vuốt đen) Thi Vương tay XA đeo GĂNG VUỐT QUỶ (găng đen gân đỏ, vòng đồng, vuốt đỏ sẫm; mặt nạ đồng + ngọc đỏ trên MU tay), tay GẦN xương trắng. Ảnh gốc bị tươi, đã hạ bằng `ha_tuoi.py`, trả mặt quỷ lên yếm, bỏ sợi khói. Khung AI gửi về bị tươi thì chạy `ha_tuoi.py` rồi so mẫu.
- (02/01, chủ game CHỐT) Yếm Thi Vương dùng HOA VĂN TRÒN cũ, bỏ mặt quỷ. Không chạy `mat_quy.py` cho con này nữa.
- (02/01, chủ game) Mẫu Thi Vương còn sửa: lòi nhẹ cổ tay xương giữa tay áo và găng, thu găng còn ~85% (`PROMPT_0_SUA_CO_TAY.md`). Chờ hình rồi mới vẽ khung.
- (02/01, CHỐT mẫu) Thi Vương = thân và cánh tay dài của mẫu cũ + găng vuốt quỷ cỡ to (ghép code), cổ tay xương bầu, mép găng da rách, yếm hoa văn tròn, tay gần vuốt đen. Bỏ bước `PROMPT_0_SUA_CO_TAY`.
- (02/01, chủ game ra lệnh) **BỎ tạo hình Hung Thi cũ** (giáp đen áo đỏ, tim đỏ, tay vuốt) vì giống Huyết Thi Vương. Đã xóa mẫu + 16 khung (lấy lại: `git checkout ee145f4e -- <đường dẫn>`); giữ `HUNG_THI_NET_CHOT.png` chỉ để tra kiểu nét. Vẽ lại con mới: cõng quan tài vỡ, khiên nắp quan tài, nắm đấm quấn vải liệm (`khoa_art/gui_ve_hung_thi/PROMPT_MAU.md`). Chiêu giữ: ủi vai, nện đất.
- CHƯA gỡ trong game: `ET.htv` / `D.htv` tên "Hung Thi Tướng Quân" đang là TRÙM ải 5 Hoang Thôn. Gỡ CÙNG LÚC ráp Huyết Thi Vương, gỡ sớm là map mất trùm.
- (02/01, chủ game) Mẫu Thi Vương đổi lần nữa: thân hình 1 + hai cánh tay (xương trần trái, tay cơ giáp gai ngọc đỏ phải) và áo rách của hình 2: `PROMPT_0_GHEP_HAI_HINH.md`. Có mẫu thì phải sửa lại mục HAI TAY trong `PROMPT.md` và chữ trong sơ đồ.
- (02/01, chủ game ra lệnh) **BỎ HẲN Âm Binh Thương / Thủ Lĩnh Âm Binh khỏi Hoang Thôn**: nhìn như game khác (tỉ lệ người thật, đầu nhỏ, tay chân mảnh, nhiều đồ vụn). Đã xóa mẫu + 12 khung (lấy lại: `git checkout e8536cc3 -- <đường dẫn>`), tắt `G.tl` ở ải 4. Sprite cũ `tacvuong` CÒN dùng ở Quỷ Môn Trại và Dị Sự Âm Binh Mượn Đường. Map 1 còn: Cương Thi, Người Giấy, Vại Ma, Sư Tử Đá, Kẻ Dắt Xác, Ma Nữ; ải 4 Hung Thi mới; ải 5 Huyết Thi Vương.
- (02/01, chủ game ra lệnh) **XÓA SẠCH bản nháp Thi Vương, Hung Thi, Âm Binh Thương; không sửa trên hình tham chiếu nữa.** Thi Vương vẽ mới bằng MỘT prompt chữ: `khoa_art/PROMPT_THI_VUONG_MOI.md`. Hung Thi tạo lại SAU khi Thi Vương chốt (ý tưởng: cõng quan tài vỡ, khiên nắp quan tài, nắm đấm quấn vải liệm, không đỏ). Mọi dòng Thi Vương phía trên hết hiệu lực; lấy lại nháp cũ: `git checkout e8536cc3 -- <đường dẫn>`. Sơ đồ que giữ công cụ (`so_do_que_thi_vuong.py`), có mẫu mới thì sửa lại tay rồi dựng. 6 con đã duyệt (Cương Thi, Người Giấy, Vại Ma, Sư Tử Đá, Kẻ Dắt Xác, Ma Nữ) KHÔNG đụng.
- (02/01) Chủ game ban hành `khoa_art/QUY_CHUAN_MY_THUAT.md`. Ba MASTER đính kèm (Claude chọn, chủ game chưa chỉ định): Kẻ Dắt Xác, Ma Nữ, Tiểu Cương Thi. Prompt đã điền: `PROMPT_THI_VUONG.md` (làm trước), `PROMPT_HUNG_THI.md` (làm sau).
- (02/01, chủ game) Tỉ lệ khóa: đầu 36% chiều cao ở MỌI cỡ (main, nhỏ, lớn, thủ lĩnh, trùm). Sơ đồ `master_style/4_TI_LE.png` gửi kèm mọi prompt. Hai prompt Thi Vương, Hung Thi đã sửa.
- (02/01, chủ game) **DỪNG thiết kế nhân vật mới.** Luật cao nhất: `khoa_art/ART_STYLE_LOCK.md`. MASTER = main, Kẻ Dắt Xác, cương thi nhỏ (bỏ Ma Nữ). Hủy "đầu nhỏ dần theo cấp bậc". Đã dựng `khoa_art/BANG_HINH_KHOI.png` (khung main, Kẻ Dắt Xác, thủ lĩnh, trùm), CHỜ DUYỆT. Duyệt xong mới thiết kế lại Thủ Lĩnh Âm Binh, Huyết Thi Vương, rồi xếp 5 con cùng chiều cao, duyệt tiếp mới tăng cỡ. Main trong game (`dung.webp`, `atlas.webp`) đúng là master: `khoa_art/SO_MAIN_MASTER_VA_GAME.png`.
- (02/01) Chủ game gửi bản cương thi nhỏ mới (`khoa_art/CUONG_THI_UNG_VIEN_02-01.png`, so cạnh main: `SO_CUONG_THI_UNG_VIEN.png`), hỏi có giống main không. Đo: vân bề mặt 7,6 (main 7,3, bản đang dùng 3,1), bão hòa 126 (main 129, bản đang dùng 94). CHƯA quyết có thay MASTER không.
- (02/01, chủ game) **LẤY cương thi mới làm MASTER** (thay `net_moi/cuong_thi.png`, `mau/`, `master_style/3_cuong_thi.png`; bản cũ: `git checkout 0f65e486 -- nguon/quai_moi/net_moi/cuong_thi.png`). Hệ quả: 12 khung `khung_moi/cuong_thi/` theo mẫu cũ, phải vẽ lại; Kẻ Dắt Xác cần tô lại bề mặt: `khoa_art/PROMPT_TO_LAI_KE_DAT_XAC.md`. `khoa_art.py` bộ 1 nay chỉ còn ba MASTER.
- (02/01) Chủ game gửi 2 bản Thủ Lĩnh Âm Binh: `khoa_art/SO_THU_LINH_2_BAN.png`. Claude đề xuất bản 2 (đầu ~31%, mặt cùng họ Kẻ Dắt Xác; bản 1 đầu ~26%, vẫn kiểu người thật). CHỜ chủ game chọn. Ảnh bản 2 tách nền tạm: `THU_LINH_UNG_VIEN_2.png`.
- (02/01, chủ game) **VẼ LẠI HẾT QUÁI MAP 1, LẦN 3**, chuẩn = main + cương thi mới. Gỡ lệnh dừng. Prompt: `khoa_art/PROMPT_VE_LAI_LAN3.md` (bản bấm chép `.html`), ảnh kèm `ve_lai_lan3/`. Cỡ theo sơ đồ chủ game đã ghi vào `co.json` (nhỏ 77, lớn 119, thủ lĩnh 154, trùm 193), CHƯA áp trong game. Nhận hình nào cũng chạy `cham_quai.py` + mở ảnh xem rồi mới nói; chỉ chủ game chốt. Khung động tác cũ của mọi con coi như bỏ, chờ mẫu mới.
- (02/01, chủ game) **XÓA HẾT mẫu + khung quái map 1 vẽ hôm nay, chừa tiểu cương thi.** Lấy lại: `git checkout c0076b4e -- nguon/quai_moi/net_moi nguon/quai_moi/khung_moi nguon/khoa_art/mau`. Ảnh nguồn của quái ĐANG chạy trong game và Tứ Tổ còn nguyên. `khung_moi/cuong_thi` (12 khung) là theo mẫu cương thi cũ, còn giữ, phải vẽ lại. Các script `bang_hinh_khoi.py`, `trang_khung.py`, `canh_tran.js`... cần file đã xóa.
- (02/01, chủ game) Remake lần 3 làm lại từ đầu, không có lần 4: ba cửa ở `AI_RULES.md`. Thử trước Kẻ Dắt Xác và Huyết Thi Vương. CHỜ HỎI: có xóa luôn ảnh Tứ Tổ và sprite quái cũ đang chạy trong game không.
- (02/01) Chủ game thấy đầu tiểu cương thi to hơn main: đúng, cỡ 77 thì đầu kể cả mũ 38 px so với main 32. Giữ nguyên hình, hạ cỡ trận còn 66 (đầu 33), chờ chủ game gật. `A_MASTER.png` dựng lại đúng cỡ thật; khối chung ghi rõ tỉ lệ lấy theo võ sĩ. Hình so: `khoa_art/SO_DAU_CUONG_THI.png`.
- (02/01, chủ game) Luật: so quái với main luôn đúng tỉ lệ quy ước (`AI_RULES.md`); `cham_quai.py` đã sửa theo.
- (02/01, chủ game) **CHỐT BẢNG CỠ** (`khoa_art/BANG_CO.png`): main 105, tiểu cương thi 66, Kẻ Dắt Xác 119, Thủ Lĩnh Âm Binh và Hung Thi 154, Huyết Thi Vương 193. `khoa_art.py kiem` báo lỗi nếu ai đổi. Ma Nữ 119, Người Giấy, Vại Ma, Sư Tử Đá 77 là cỡ tạm, vẽ xong đo đầu rồi trình. Tiếp: chờ hình Kẻ Dắt Xác và Huyết Thi Vương.
- (02/01) Nhận Kẻ Dắt Xác bản 1 (`khoa_art/ung_vien/ke_dat_xac_1.webp`): nét, viền, vân, đầu 40% đều đạt. Lệch: búi tóc buộc dây đỏ + tóc nâu chép của main. Đề xuất chỉ sửa tóc. CHƯA chốt.
- (02/01, chủ game) Kẻ Dắt Xác 119 trông như thủ lĩnh -> hạ 95 (đầu 33 px, ngang main; thân còn khoảng 2/3 diện tích). Nguyên tắc: lính thường đầu xấp xỉ main. Khi tóc hết búi thì chiều cao ảnh ngắn lại, tính lại `cao` để ĐẦU vẫn khoảng 33 px. Chuông vẽ to hơn khoảng 1,4 lần (vũ khí nện), không dùng VFX hóa lớn; VFX chỉ là sóng chấn đúng vùng đòn.
- (02/01, chủ game CHỐT) Kẻ Dắt Xác cỡ **105** (đầu 36 px), đè số 95 ở dòng trên. Cỡ này đo trên bản 1 còn búi tóc; bản hết búi thì tính lại `cao` để ĐẦU vẫn 36 px, không phóng người lên bù chỗ búi.
- (02/01, chủ game, bản cuối) Kẻ Dắt Xác về **95**; cho Claude tự chỉnh cỡ lính thường miễn đầu bằng main. Luật ở `AI_RULES.md`.
- (02/01) Kẻ Dắt Xác bản 2 (`ung_vien/ke_dat_xac_2.webp`): tóc xõa bạc, chuông to, mọi mục đạt; cỡ 87 để đầu 33 px (hết búi tóc nên hình thấp hơn 95). Claude đề xuất chốt, CHỜ chủ game.
- (02/01, chủ game CHỐT) **Kẻ Dắt Xác bản 2 đã khóa**: `quai_moi/net_moi/ke_dat_xac.png`, cỡ 87. Con thử thứ hai: Huyết Thi Vương, đang chờ hình.
- (02/01, chủ game) Ý gốc Huyết Thi Vương: **một tay xương, một tay thịt có vuốt hút máu nuôi cơ thể** (gân máu chạy từ bàn tay ngược lên vai, cổ). Bỏ ngọc, bỏ giáp. Prompt đã sửa.
- (02/01) Chủ game gửi hình Gemini Thi Vương hút máu con heo rừng (`khoa_art/ung_vien/thi_vuong_y_tuong.webp`): nét và tỉ lệ người thật, đầu khoảng 17%, KHÔNG dùng làm mẫu. Lấy ý: tay thịt xám hồng gân đỏ, bàn tay vảy sắt gắn ngọc, xích chéo ngực. Dòng máu hút từ con mồi về tay = làm ĐÒN ĐÁNH bằng VFX, không vẽ vào mẫu đứng. Không kèm hình này khi nhờ vẽ.
- (02/01) Huyết Thi Vương bản 1 (`ung_vien/thi_vuong_1.webp`): chủ game khen đẹp, CHƯA nói chốt. Viền, vân, màu đạt. Lệch: mặt khoảng 23% chiều cao (chuẩn 36%, kể cả mũ khoảng 30%), cả hai bàn tay chỉ thấy 4 ngón. Đề xuất sửa một lượt đầu to 1,3 lần + đủ 5 ngón trước khi khóa.
- (02/01) Chủ game chê tay Thi Vương 4 ngón. Đã ghép sẵn đủ 5 ngón hai tay: `khoa_art/ve_lai_lan3/SUA_thi_vuong_du_ngon.png`, nhờ AI chỉ làm sạch nét. Chờ hình.
- (02/01, chủ game) Thi Vương: không sửa ngón trên hình cũ, **vẽ lại mới** (kèm A, B, C = bản 1 đã ghép đủ ngón). Mặt thường **bị bùa che kín**, máu dưới 40% mới lộ mặt. Cách làm đề xuất: cả bộ khung vẽ mặt che; khi dưới 40% bùa cháy, thay cả cụm đầu (mũ + mặt) bằng MỘT hình đầu lộ mặt, khỏi vẽ bộ khung thứ hai. Mặt lộ lấy theo bản 1 (`ung_vien/thi_vuong_1.webp`).
- (02/01, chủ game) Thi Vương KHÔNG che mặt, giữ mặt như bản 1. Đề xuất mốc dưới 40% máu (CHỜ DUYỆT): "Huyết tế": cắm tay thịt xuống đất hút máu một lần (vùng đỏ, người chơi đứng trong thì nó hồi máu), rồi gân máu, mắt, vuốt rực lên bằng code trên khung sẵn có, đánh nhanh hơn và mở đòn hút máu. Chỉ cần thêm 1 tới 3 khung cắm tay.
- (02/01, chủ game CHỐT) Thi Vương: **KHÔNG có mốc 40%**, không nổi điên, không lộ mặt, bỏ đề xuất Huyết Tế. Bộ chiêu: cào quét, đập đất, lao cào, phun máu + vũng độc, và 70% máu gọi hai quan tài **thả cương thi ra**. Hiện code 70% là quan tài bơm máu hồi cho trùm: lúc ráp đổi sang thả tiểu cương thi, phá hai quan tài thì hết thả và trùm quỵ (giữ phần quỵ sẵn có).
- (02/01, chủ game CHỐT) Chiêu riêng của tay thịt Thi Vương = **Rút Máu**: cắm/úp tay xuống đất hút máu TỪ ĐẤT (không hút từ người chơi), rồi phun máu. Hút càng lâu thì phun sát thương càng cao và vũng máu tồn tại càng lâu. Thay đòn đập đất. Bộ chiêu: cào quét, lao cào, Rút Máu + phun, 70% gọi quan tài thả cương thi; không có mốc 40%. Claude đề xuất (CHỜ GẬT): 3 nấc theo ngọc sáng dần, người chơi đánh đủ sát thương lúc nó đang hút thì ngắt, phun ở nấc đang có. Code sửa lúc ráp con mới.
- (02/01) Huyết Thi Vương bản 2 (`ung_vien/thi_vuong_2.webp`): ĐỦ 5 ngón cả hai tay (đã đếm từng ngón), viền, vân đạt; đầu không tính mũ khoảng 27%, kể cả mũ khoảng 34%, mặt 42 px ở cỡ trận. Claude đề xuất chốt, CHỜ chủ game.
- (02/01, chủ game, bản mới nhất, đè các dòng Rút Máu ở trên) Thi Vương hai giai đoạn. GĐ1 (100-70%): chỉ đánh GẦN (cào quét, lao cào). Mốc 70%: cắm tay thịt xuống đất, quan tài trồi quanh người bơm máu hồi cho nó. Sau đó GĐ2: mở chiêu phun máu + vũng độc, có VFX phát điên (gân, mắt, ngọc rực, bằng code) để người chơi biết. Claude đề xuất (CHỜ GẬT): phá quan tài = cách ngắt; quan tài bơm càng lâu thì phun càng mạnh, vũng càng lâu; phá hết thì trùm quỵ rồi vẫn vào GĐ2 ở nấc thấp; mỗi quan tài thả 1-2 tiểu cương thi lúc trồi lên.
- (02/01, chủ game CHỐT, đè mọi dòng chiêu Thi Vương ở trên) **70%** gọi quan tài rồi hút máu, tia máu từ khắp nơi bay về nó; phá hết quan tài thì nó quỵ cho đánh. **40%** phát điên: mở phun máu độc, máu bốc hơi quanh người, tăng tốc đánh và tốc chạy. VFX vẽ MỚI hết, KHÔNG mượn VFX cũ ráp vào.
  Đã có: `game/view/to_mau.js` (`TM.ve` tơ máu bò trên đất, `TM.bay` tia máu bay về, vẽ bằng code, khoảng 1 ms/khung, CHƯA nạp vào game); clip `khoa_art/ung_vien/thi_vuong_to_mau.webm`; code chiêu cất ở `khoa_art/thi_vuong_chieu_moi.patch` (mới qua kiểm cú pháp, CHƯA chạy thử). Còn phải vẽ: phun máu, vũng độc, hơi máu, tay cắm đất, quan tài riêng của trùm.
- (02/01, chủ game CHỐT) **Huyết Thi Vương bản 2 đã khóa**: `net_moi/thi_vuong.png`, cỡ 193. Còn khe nền xám giữa tay và thân, sau bùa: gỡ lúc ráp. Hai con thử đạt, sáu con còn lại được vẽ (`PROMPT_VE_LAI_LAN3.html`). VFX mới: `khoa_art/PROMPT_VFX_THI_VUONG.md` (nền xanh lá, viền đen, quay PHẢI).
- (02/01, chủ game) Thi Vương vào game phải **hạ sáng** cho hợp cảnh tối: `co.json` `thi_vuong.sang` = 0,72 (Claude chọn, chờ chủ game xem `ung_vien/thi_vuong_do_toi.png`). Hạ lúc đóng gói sprite, GIỮ sáng mắt, gân, ngọc, vuốt đỏ. Không sửa ảnh mẫu đã khóa.
- (02/01, chủ game) Trùm có **viền sáng mảnh 1 px** ở ngoài viền đen để dễ nhận ra. Claude chọn đỏ `#d63e30` độ đậm 0,8 (`co.json`, xem `ung_vien/thi_vuong_vien.png`), chỉ trùm mới có; qua mốc 40% phát điên thì viền sáng lên. Nướng vào lúc đóng gói hoặc trong `nuong()`, CHỜ chủ game gật màu.
- (02/01) Chủ game chê tờ VFX Thi Vương bản 1: Claude viết prompt viền đen, trái bộ 2. Prompt đã viết lại, `to_mau.js` bỏ viền đen, vẽ sáng theo bộ 2. Thi Vương: viền đỏ 1 px + tối 28%, còn chờ gật.
- (02/01, chủ game) Cấm Claude tự vẽ VFX bằng code: `to_mau.js` và clip ĐÃ XÓA, tơ máu và máu bốc hơi để ChatGPT vẽ (đè các dòng `to_mau.js` ở trên). Phun máu: lấy lại đòn `phun` cũ của trùm (git `e319c85a`) và VFX `VFX_BOSS_4x4.png`.
- (02/01) Chủ game hỏi có nên đổi nét VFX cho đồng bộ main. Ảnh so đúng cỡ: `khoa_art/ung_vien/so_2_net_vfx.png`. Claude đề xuất: thứ đặc (máu, vũng, đá, xương) vẽ nét main, viền đỏ sẫm mảnh; năng lượng (lửa, vệt chém) giữ nét cũ, không đổi VFX Phục Ma. CHỜ CHỦ GAME QUYẾT; chưa quyết thì chưa viết prompt VFX (`PROMPT_VFX_THI_VUONG.md` chưa gửi).
- (02/01, chủ game QUYẾT, đè dòng đề xuất trên) Đổi NGUYÊN DÀN VFX sang nét main. Đang chờ tờ mẫu: `khoa_art/PROMPT_VFX_MAU.md` (đấm lửa, đầu hổ, phun máu, vũng máu). Chốt tờ mẫu rồi mới viết prompt 28 tấm còn lại và VFX mới của Thi Vương (tơ máu, máu bốc hơi).
- (02/01) Tờ mẫu VFX 1 về (`khoa_art/ung_vien/vfx_mau_1.webp`, ảnh so `vfx_mau_1_so.png`). Claude chấm: hai hàng LỬA đạt (chờ chủ game chốt), hai hàng MÁU trượt (đầu tròn, đỏ tươi, bọt tím). Vẽ lại riêng máu, gộp luôn tơ máu và máu bốc hơi: `khoa_art/PROMPT_VFX_MAU_2_MAU.md`.
- (02/01) Tờ máu Thi Vương về (`khoa_art/ung_vien/vfx_mau_2.webp`, ảnh so `vfx_mau_2_so.png`): Claude chấm ĐẠT cả 4 hàng (phun, vũng, tơ hút, bốc hơi). CHỜ CHỦ GAME CHỐT cùng hai hàng lửa của tờ 1 làm chuẩn nét cả dàn. Lúc ráp: tơ ghép nhiều khúc lệch khung, chồng đầu 40%; vũng hạ sáng nhẹ bằng code; cụm bốc hơi cao nhất đặt sau lưng, cụm thấp trước chân.
- (02/01) Chủ game bảo làm VFX Phục Ma Q, X trước cho xem (chưa nói chốt tờ máu). Bốn tờ: `khoa_art/PROMPT_VFX_PM_QX.md`. Về hình thì ghép map, rồi ráp: tờ X tay gộp `vfx_x` + `vfx_x_ra` (16 khung cũ còn 5 khung tan), hố còn 3 khung, phải sửa chỉ số khung trong `hero_pm.js`.
- (02/01) Chủ game gửi tờ mẫu thứ 3 (`ung_vien/vfx_mau_3.webp`, có viền, lõi sáng nhiều sợi), so ở `vfx_mau_3_so.png`. Claude đề xuất: LỬA lấy tờ 3, MÁU lấy tờ 2. CHỜ CHỐT; chốt lửa tờ 3 thì cắt hai hàng lửa của nó thay `vfx_mau/C_net_lua.png` và sửa câu NÉT trong `PROMPT_VFX_PM_QX.md` cho phép lõi sáng.
- (02/01) Q Phục Ma nét mới về (`ung_vien/vfx_Q_1.webp`, bản tách nền đúng ô 384 của `vfx_q.webp` là `vfx_Q_1_tach_nen.webp`, chép đè + đổi ?v= là ráp được, không sửa code). Clip so cũ/mới quay trong game thật: `ung_vien/Q_cu_moi.mp4`. CHƯA vào game, chờ chốt. Ba hướng nét ở `vfx_so_3_ban.png`.
- (02/01, chủ game duyệt thay) Q nét mới ĐÃ RÁP vào remake (`vfx_q.webp?v=0201net`, hình cũ ở `nguon/vfx_goc/pm_net_cu/`), đã chạy thử 0 lỗi. Nét cả dàn = tô mảng phẳng. Tiếp: chờ tờ 2, 3, 4 của X (`PROMPT_VFX_PM_QX.md`), rồi ABC, F, C, V.
