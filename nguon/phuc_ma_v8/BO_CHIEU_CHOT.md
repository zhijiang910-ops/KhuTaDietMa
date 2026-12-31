# PHỤC MA: BỘ CHIÊU CHỐT (31/12)
Cận chiến DPS, võ tăng trừ tà. Thay toàn bộ tên và cơ chế Thiên Cương cũ (không còn sao, Bắc Đẩu, Thất Tinh, Bạch Hổ, Huyền Vũ, tank). Chủ đề: kim cang, tràng hạt, phục hổ, hàng ma. Số TẠM. Chỉ sửa nhánh Remake (!PARITY), giữ id cũ trong code. CHƯA vào code, chờ hình. Prompt: goi_gpt/PROMPT_QFCV.md. File này là bản đúng khi khác tên với prompt.

| Ô | Tên | Cơ chế |
|---|---|---|
| Đánh thường | Phục Ma Tam Thức | đấm, đấm, đá (hình đã có) |
| Lướt | Phục Ma Bộ | hóa mãnh hổ lửa xuyên quái, 60% ATK |
| Q | Phục Ma Niệm Châu | ném vòng tràng hạt đồng ~420 px (ngắm được; bấm nhanh thì tự nhắm quái ít máu nhất trong tầm); tới nơi xoáy tại chỗ ~0,6 giây nghiền nhiều nhịp, làm chậm, rồi trôi chậm tới thêm ~150 px và tan; quái thường dưới 10% máu bị nghiền chết; mỗi con chết giảm 1 giây hồi chiêu Q, tối đa 3 giây. Trùm: xoáy tại chỗ lâu hơn, không chết ngay |
| C | Phục Hổ Phi Cước | nhịp 1 bay đá ~340 px, xuyên quái thường, dừng ở mục tiêu và làm CHOÁNG ~0,8 giây (Tinh Anh nửa, Trùm chỉ khựng); nhịp 2 (bấm lại trong ~2,5 giây) DẬM CHÂN: kéo quái thường quanh ~240 px về sát mình, chậm ngắn |
| F | Liên Hoàn Phục Ma Quyền | ~10 cú lấn tới, cú cuối hất tung |
| V | Kim Cang Nộ Mục | gỡ khống chế; 6 giây +30% tốc đánh, +20% sát thương, hút máu 8% |
| X | Phục Ma Trấn Ngục | cự chưởng giáng, vết cháy (hình đã có) |
| Nội tại 1 | Bách Bát Liên Châu | mỗi đòn trúng thêm một hạt, càng nhiều hạt đánh càng nhanh; đủ 108 hạt: Q kế ném vòng tràng hạt khổng lồ (to gấp đôi, xoáy lâu gấp đôi); ngừng 2 giây thì mất dần |
| Nội tại 2 | Hổ Trảo Liệt Giáp (gộp Thấu Giáp Kình 02/01, id `tc_pas3_phamacuong`) | xuyên 20% giáp, +10% bạo kích; bạo kích lên Tinh Anh, Thủ Lĩnh, Trùm thì vuốt hổ xé sạch giáp 4 giây, chờ 5 giây |
| Nội tại 3 | Đoạn Nghiệp Quyền (mới 02/01, id `tc_pas4_bachho`) | quái thường tụt dưới 15% máu chết ngay; Tinh Anh, Thủ Lĩnh, Trùm dưới 30% máu ăn thêm 20%; sau này đấu người thì tính như Trùm |
| Nội tại 4 | Niệm Châu Hồi Nguyên (mới 02/01, id `tc_pas5`) | Q hoặc C2 tiêu hạt châu thì hồi máu: cứ 36 hạt 4%, đủ 108 hạt 12% |
| Nội tại 5 | Tuyệt Cảnh Hổ Khiếu (gộp Xả Thân và Hổ Khiếu 02/01, id `tc_auto`) | máu dưới 40%: +15% sát thương, hút máu 5%; máu dưới 20% và có quái ở gần thì tự gầm: bất tử 1 giây, 120% ATK quanh người, đẩy văng quái thường, choáng 0,6 giây; hồi 30 giây (đổi 02/01, trước là 3 quái áp sát, hồi 9 giây) |

**BỎ ẤN (chủ game 31/12):** nhiều trigger quá lộn xộn, ấn để riêng cho Mao Sơn. Hạt châu là cơ chế duy nhất. Kim Cang Phá Tà luôn có, không cần điều kiện. Khung: 4 chủ động, 1 buff, 5 nội tại (Hổ Hống chủ game chuyển từ trigger sang nội tại), 1 Lướt. Mọi chỗ dưới đây còn nhắc ấn là cũ.

**Cân bằng (chủ game 31/12):** không để Phục Ma bá hơn 4 class khác. Lúc ráp đo sát thương trong cùng một ải với các class kia, lệch nhiều thì hạ Phục Ma, không nâng class khác.

**Tiến độ:** Q, C xong; F đã có động tác và cơ chế, chờ VFX (đang mượn vòng khí đòn A). Q còn thiếu vòng khổng lồ 108 hạt, làm cùng nội tại. Kế tiếp: V, rồi nội tại, Hổ Hống, icon, đo cân bằng.

## Biểu tượng phái và VFX (chủ game chốt 31/12)
- Biểu tượng cố định của Phục Ma: con HỔ đồng chạm vằn, nanh phát sáng của đòn C (`goi_gpt/19_BIEU_TUONG_HO.png`, chủ game chọn) + TRÀNG HẠT + nắm tay TRẦN. VFX quyền KHÔNG vẽ găng, đổi găng không phải đổi VFX. BỎ hẳn đầu hổ cũ (huy hiệu `17_HUY_HIEU_PHUC_MA.png`, `F_dau_ho_gpt_DE_DANH.png`).
- Không khoét, cắt, dán găng vào VFX bằng code (đã thử, chủ game chê xấu).
- Chiêu F XONG (31/12): `vfx_qfcv/F_ho_tay_tran_gpt.webp`, 10 cú = mỗi cú phóng ĐÚNG MỘT nắm tay trần đeo tràng hạt rồi tan, cú sau ở độ cao khác (không vẽ cả chùm một lúc), cú móc = mãnh hổ cong chữ J (`vfx_qfcv/F_cu_moc_ho_gpt.webp`), 20 khung liên tục dựng bằng `dong_goi_f_moc.py`: vệt lửa kéo lên, mọc đầu hổ đúng lúc trúng, gầm, tan từ đầu xuống đuôi (nhịp chủ game mô tả) (vẽ trên lớp số sát thương). Chủ game dặn lửa đừng gắt: sáng .93, đục .9. Bản quyền phong xé gió (`goi_gpt/PROMPT_VFX_F_HO.md`) để dành nếu muốn đổi loạt đấm.
- Tiến độ: Q, C xong; F xong; tiếp theo V.
- Mẫu tham khảo chủ game thích (31/12): hổ lửa nguyên con trong Where Winds Meet, youtube pptZE8f0rQk phút 6:30. Học cái hay (vằn tối trên thân lửa, viền sáng, đủ thân và chân), không chép hình. Đề xuất dùng cho Phục Hổ Hống, chờ chốt.
- Soi video mẫu (31/12): lúc trúng đòn là chùm lửa trắng nóng nổ TRƯỚC nắm tay, rồi mới hiện đầu hổ trong chùm nổ; lửa bám theo cánh tay; hổ nguyên con phóng riêng bên cạnh; mép màn hình ửng đỏ. Áp cho Phục Hổ Hống và V sau này.
- Loạt đấm F XONG: `vfx_qfcv/F_tung_quyen_gpt.webp`, mỗi quyền 3 khung bật ra, chạm, tan; gốc lửa dính đầu găng; đấm thẳng xen đấm vòng.
- Bảng màu lửa Phục Ma (chủ game đề xuất 31/12): vàng cam đỏ + điểm nhấn XANH NGỌC mảnh ở chóp đuôi, khoảng 10%, không lên lõi hay nắm tay (tránh lẫn lửa ma Cửu U).
- Mẫu hào quang chủ game gửi (31/12, `goi_gpt/23_MAU_HAO_QUANG_V.png`, chỉ tham khảo, không chép hình): hai dải lửa ôm hai bên người chừa trống thân ở giữa, dải xanh ngọc mảnh TÁCH RIÊNG khỏi lửa, mặt nạ lửa lơ lửng cạnh vai. Đề xuất dùng cho V Kim Cang Nộ Mục: mặt Kim Cang giận dữ bằng lửa hiện trên vai.
- Mẫu đầu hổ lao tới chủ game gửi (31/12, `goi_gpt/24_MAU_DAU_HO_LAO.webp`, chỉ tham khảo, không chép hình): đầu hổ KHỔNG LỒ bằng lửa cỡ hơn thân người, phóng từ cánh tay ra; chỉ mắt, nanh và viền hàm là trắng rực, còn lại là mảng lửa. Đề xuất dùng cho Phục Hổ Hống (thay ý hổ nguyên con đứng cạnh).
- Đánh thường A, B, C (31/12): A, B dùng hình quyền của F bản nhỏ (tầm 80 px), C giữ hổ đồng + vệt xanh ngọc. Nhịp dồn thành chuỗi `PM_NHIP`: A 0,58, B 0,64, C 1,28 giây, tổng cả chuỗi như cũ nên sát thương mỗi giây không đổi. Chưa +6 thì A, B.
- Luật VFX lớn từ nay: đủ 3 pha hiện ra, bùng, tan. Không hiện nguyên hình một phát rồi mờ (chủ game: "như bức ảnh tĩnh gắn vô").
- Luật gốc VFX (chủ game 31/12): lửa phải đi theo ĐÚNG đường của bộ phận ra đòn. Đấm móc: nắm tay ở ĐẦU NGỌN, kéo vệt lửa từ thấp phía sau lên cao; hổ bật ra khỏi nắm đấm ở đỉnh. Đừng gắn đuôi lửa vào tay (nhìn thành phụt ngang).
- Cú móc F XONG: `vfx_qfcv/F_cu_moc_9_khung_gpt.png`, 9 khung vẽ sẵn, dùng nguyên khung, gốc lửa dính nắm tay. Bản dựng bằng code đã bỏ theo ý chủ game.
- Luật prompt VFX (chủ game 31/12): mỗi prompt VFX phải kèm ảnh SƠ ĐỒ từng khung như `goi_gpt/27_SO_DO_DAM_MOC.png` (đường đi, chỗ bắt đầu ở bộ phận ra đòn, đầu nằm đâu, tan từ đâu).
- (31/12) F cú móc: 12 khung (vfx_f_moc khung 1-3 kéo vệt lửa + vfx_f_ho 9 khung hổ gầm rồi tan, dong_goi_f_ho.py), tổng 1,36 giây, thân hổ chữ S đi qua nắm tay.
- (31/12) LUẬT chủ game: hổ/lửa của cú móc phải đi THEO HƯỚNG CÁNH TAY, đầu hổ phóng ra từ nắm đấm chếch lên; cấm cổ bẻ ngược chữ S. Bản chữ S trong game là tạm, chờ tấm mới theo 30_SO_DO_HO_THEO_TAY.
- (31/12) Cú móc F thêm động tác 6 dáng: hạ tấn, thấp nhất, đạp chân, vọt, đỉnh, đáp (tay xa đấm). Sơ đồ 35, PROMPT_DANG_MOC_F. VFX vẫn neo cổ tay nên lúc tay ở ngang gối lửa tự bắt đầu từ thấp.
- (31/12) LUẬT CHUNG mọi VFX: gốc hiệu ứng nằm đúng bộ phận đang dùng lực. Cú móc F: lửa bén ở cổ tay, vệt kéo theo dưới cổ tay, đầu hổ phóng lên từ nắm đấm. Sơ đồ 36 + PROMPT_VFX_F_MOC_DANG_THAT (tỉ lệ sơ đồ trong so_do_moc_f.py: chân sau (140,488), K .47 trên ảnh 2000 px).
- (31/12) F loạt đấm: đổi sang tia lửa `F_quyen_tia_gpt.png` (dong_goi_f_quyen.py, 9 khung, 0,21 giây mỗi cú); xem bản nắm đấm lửa cũ: `?fcu=1`. Cú móc dùng 6 dáng `moc` (F_6_dang_moc_gemini.png). Đã đóng gói 4 dáng `dapgang` cho V, chưa ráp chiêu.
- (31/12) CHỐT kiểu loạt đấm F = `40_MAU_DAM_CHOT.png`: lửa kéo DỌC CÁNH TAY về nắm đấm, cung lửa nén trước mặt găng, rồi nổ gai nhọn. Bài học: cho ChatGPT vẽ tự do có nhân vật trước, chốt rồi mới xin tấm lửa riêng nền đen. Chờ: tấm lửa riêng (PROMPT_VFX_F_DAM_TACH_LUA), cú móc cùng chất (PROMPT_VFX_F_MOC_TU_DO).
- (31/12) Lửa 40_MAU_DAM_CHOT CHỈ dùng cho F (chủ game không cho dùng chung với A, B). Tấm lửa riêng đã vào game (dong_goi_f_quyen.py): đuôi sau người, từ cẳng tay ra trước bọc ngoài tay. A, B, C chờ PROMPT_VFX_ABC_TU_DO: gió, nét chém nhỏ, nhẹ hơn hẳn F.
- (31/12) CHỐT A, B, C = `45_MAU_ABC_CHOT.png`: gió và tia lóe nhỏ, khác hẳn F. Chờ tấm riêng PROMPT_VFX_ABC_TACH (gốc = giữa ô, mặt trước nắm đấm / đế chân).
- (31/12) F XONG phần hình: loạt đấm nhẹ, nhẹ, nặng (cú nhẹ chỉ lửa dọc tay, không cung sáng; chỉ dùng dáng riêng của F, không mượn A, B); cú móc 6 dáng + 11 khung lửa hổ (dong_goi_f_moc.py, tâm nắm đấm (180,264)), camera nhấc 46 px lúc hổ hiện. Sát thương vẫn TẠM. Gồng tay nào đấm tay đó.

## 31/12 Tầm đánh khớp hình (luật hàng đầu của chủ game)
- Vung tới đâu trúng tới đó. F: cú nhẹ 62 px, cú 3 và 6: 92, cú 10: 112, cú móc 74 (`PMF`), làn ngang ±30, chỉ phía trước; mép thân quái phải chạm tới mốc mới trúng. Trước đó 138 và 160. Mỗi cú tự áp sát tối đa 14 px, trước cú móc trượt vào sát.
- C đánh thường: 96 px, quạt 110 độ phía trước (trước 135 px, 200 độ). Sát thương mỗi đòn giữ nguyên, tổng sát thương thực tế giảm vì trúng ít quái hơn, để dành lúc cân bằng.
- F: lửa nằm SAU tay, găng và cánh tay hiện trọn, chỉ hắt sáng nhẹ lên cẳng tay (chủ game chê lửa đè lên tay nhìn như cụt tay).
- A B C dùng tấm riêng `ABC_vfx_rieng_gpt.png` (đóng gói `dong_goi_abc.py`), bỏ nắm đấm lửa và hổ đồng cũ.

## 31/12 V Kim Cang Nộ Mục ĐÃ VÀO GAME (số TẠM)
- Bấm: dang tay, chụm, đập găng gầm (0,2 giây), chớp giữa găng, lửa bung, mặt Kim Cang gầm trên đầu, rồi vòng lửa + dải ngọc xoay quanh người suốt 6 giây (dấu hiệu còn buff), 1,5 giây cuối chớp tắt. Lửa vẽ sau người. Biểu tượng 怒 đếm giây ở hàng trạng thái.
- Xóa khống chế, 6 giây: +30% tốc đánh, +20% sát thương, hút máu 8%. Hồi 16 giây, 15 Nội lực. Không khiên, không tự bật khi máu thấp.
- F cú móc: chủ game chốt giữ 6 dáng cũ, chỉ mở rộng cánh tay (`PROMPT_MO_TAY_MOC.md`), sau đó hổ phóng chéo ra trước và lan xa hơn.
- Các nội tại cũ còn dựa vào khiên/chuông V (Bạch Hổ Phản Chấn, Huyền Vũ, Thất Tinh) chưa đổi, làm cùng đợt nội tại mới.

## 31/12 Nội tại Bách Bát Liên Châu ĐÃ VÀO GAME (số TẠM, `PMH`)
- Mỗi cú trúng +3 hạt, bạo kích +5; một cú trúng nhiều con chỉ tính một lần. Tối đa 108, đủ thì +20% tốc đánh. Ngừng 2 giây rụng 10 hạt/giây. Đo: chỉ đánh thường đầy sau 26 giây, có thêm F đầy sau 9 giây.
- Hình (theo ý chủ game, quả cầu lơ lửng quanh người): cứ 6 điểm một bước (chủ game chốt): 6-36 hiện lần lượt 6 hạt, 42-72 lần lượt từng hạt sáng nhẹ, 78-108 lần lượt từng hạt bốc lửa; hạt vừa lên mức thì phồng chớp. Đuôi lửa đang mượn `vfx_f_quyen`, chờ tấm riêng (`PROMPT_HAT_CHAU.md`).
- Đủ 108: nút Q viền lửa, Q kế to gấp đôi, xoáy lâu gấp đôi, ném cách người tối thiểu 190 px, tiêu hết hạt, vòng khổng lồ không tự tích hạt.
- Thay nội tại Thất Tinh Hộ Thể (giữ id `tc_pas2_thattinh` để không lệch bản lưu), mở sẵn từ đầu.
- 31/12 (sửa): Q tiêu HẾT hạt mỗi lần ném, tăng đều theo số hạt: cỡ vòng tối đa +28% (chủ game: 25-30%), sát thương và thời gian xoáy tối đa gấp đôi; Q không tự tích hạt.
- F cú móc tay chéo (`bo_gang/D7_moc_mo_tay.png`, tầm 116) đã ráp và chạy tốt, nhưng chủ game ĐỔI Ý: bỏ cú móc, thay bằng gồng rồi tung một cú đấm thẳng thật mạnh ra hổ lửa.

## 31/12 F đổi cú cuối: liên hoàn quyền → VẬN SỨC → một cú đấm hổ lửa (chủ game chốt)
- Bỏ cú móc. Trong game đang là BẢN TẠM bằng hình sẵn có: dáng `lien 5` gồng 0,26 giây, `punch_right 1` tung đấm, hổ `vfx_f_ho.webp` (từ F_cu_moc_9_khung_gpt), tầm 165, trúng ở T+0,28.
- Đang chờ dáng mới: `PROMPT_VAN_SUC.md` + `52_SO_DO_VAN_SUC.png`. Có dáng rồi mới xin hổ mới.
- Mẫu tham khảo chủ game gửi: ảnh nhân vật có linh châu quanh người; video "Hổ Quyền" game Where Winds Meet (chỉ lấy ý, không chép hình). Nhịp đo được trong video: 0-0,2 giây chụm quyền, 0,2-0,5 xoay người hạ thấp, dải lửa cuốn quanh thân; 0,6 lóe trắng ở nắm đấm; 0,7-0,9 đầu hổ rất to TRƯỚC nắm đấm, thân hổ là luồng lửa chảy NGƯỢC RA SAU trùm qua người (người nằm trong con hổ); tan: thân lửa rã trước, đầu hổ còn lại lâu nhất, lẫn vài vệt xanh ngọc.
- Hạt châu quanh người lúc vận sức: xoáy nhanh rồi hút vào nắm đấm (chỉ hình, làm khi ráp dáng mới).

## 31/12 X, Lướt, hạt châu ĐÃ VÀO GAME (số TẠM)
- X Phục Ma Trấn Ngục Ấn: bỏ phần đỡ đòn (cộng 12% Máu tối đa, vùng hồi máu, vùng làm chậm), bù bằng sát thương ×1,25; vùng trúng = đúng vết bàn tay trên đất (elip 190 x 118, trước là vòng tròn 220); kích nổ mọi ấn trong vùng; vòng sao Bắc Đẩu dưới đất thay bằng vòng lửa.
- Lướt Phục Ma Bộ: né và xuyên quái, mỗi con bị xuyên trúng 60% ATK, 1 ấn, có hạt châu. Bỏ giảm 25% sát thương và bỏ bùa nổ. Hình: vệt gió đồng + một vệt ngọc.
- Hạt châu: tấm `vfx_qfcv/HAT_CHAU_2_gpt.png` (đủ thường, sáng, cháy 4 khung), mỗi hạt cháy lệch nhịp.
- Hạt châu thu nhỏ còn 2/3 (chủ game: to quá che quái và nhân vật).

## 31/12 Ấn, vuốt, hổ hống: ý hình (đã gửi chủ game, CHỜ DUYỆT cơ chế 4 nội tại + hổ hống)
- (31/12, đã vào game) Ấn = con dấu đồng bị vuốt cào 1, 2, 3 vết theo tầng (thay dấu chân hổ), tầng 3 bốc lửa, cùng ngôn ngữ với hạt châu. Vuốt = 3 vệt cào chéo. Hống = mặt hổ chính diện sau lưng + vòng chấn dưới đất (khác hổ nghiêng của F, bàn tay của X, mặt Kim Cang của V). Prompt: `PROMPT_AN_VUOT.md`, `PROMPT_HO_HONG.md`.
- Đề xuất đang chờ: Kim Cang Phá Tà chỉ có tác dụng lên quái đang có ấn; Phục Hổ Trảo +40% sát thương khi bạo kích, mỗi con 0,5 giây/lần; Xả Thân dưới 40% máu +15% sát thương, hút máu 5%; Hổ Hống bật khi từ 3 con áp sát hoặc có Trùm, Tinh Anh, hồi 9 giây, 120%, choáng 0,6.


## 31/12 · F vận sức đã vào game
Tấm `bo_gang/D8_van_suc.png`: dùng dáng 1, 2, 3, 5, 6. Bỏ dáng 4 (vẽ nhầm tay xa đấm). Gồng 0,38 giây (TẠM, trước 0,28), hạt châu xoáy rồi hút vào nắm đấm. Còn chờ hình hổ lửa mới thay hổ cũ.


## 31/12 · Lỗi trượt chân khi đấm (chủ game bắt)
F tự áp sát quái nhưng chân đứng im. Vá tạm: chỉ dời người lúc hiện dáng bước, chạm đất rồi mới đấm; bỏ trượt 35 px lúc gồng. A B khi đang chạy vẫn trượt. Sửa dứt: 12 dáng chạy đấm (`PROMPT_CHAY_DAM.md`), khi có thì F cho chạy trong lúc đấm.

Cập nhật: vá nhích từng cú bị giật khung. Nay quái ngoài tầm thì chạy hẳn tới rồi mới đấm, trong tầm thì đứng đấm. Chờ 4 dáng tấn bộ (`PROMPT_TAN_BO.md`), thay cho 12 dáng chạy đấm.


## 31/12 · Soát tầm theo pixel
A, B: nắm đấm tới 80 px, vùng trúng 78, khớp. Q: vòng rộng 96 px mỗi bên, trúng 87 + thân quái, nổ 105, khớp. C đánh thường: đế chân 51, tia chạm và bước nhích tới ~75 mà vùng trúng 96, hạ còn 78 (mục "C đánh thường: 96 px" ở trên hết hiệu lực).

## 31/12 · F hổ quyền: hạ xuống ngang nắm đấm, lao ra, tan chậm (chủ game yêu cầu)
Hình (`hoBay` trong hero_pm.js): hạ 21 px cho miệng hổ ngang nắm đấm; đứng ở tay 0,11 giây rồi lao thêm 120 px chậm dần; thân rã, đầu nhạt, tàn lửa, tổng 1,45 giây. Hổ sống riêng, người lướt đi vẫn bay hết.
Sát thương (số TẠM): cú đấm tầm 165 như cũ; con chưa trúng mà hổ quét tới (tối đa ~270 px) ăn 60%, mỗi con một lần. Hai bên phải khớp: `HX`/3.2 với `PMF.lao`. Kiểm: `cong_cu_kiem/ho_lao.js`.

## 31/12 LIÊN CHÂU LÀ DẤU ẤN: C2 VÀ V ĐÃ VÀO GAME (số TẠM, `PMCH`, `PMV`)
- Chủ game: hổ là biểu tượng, Liên Châu là dấu ấn. Hai chiêu xài hết châu: Q (xa) và C2 (gần).
- C2: dậm chân, châu bung thành vòng quét rồi vỡ. Tiêu hết châu đúng lúc chân chạm đất; C2 không tự tích lại châu; 0 châu vẫn dậm được. Mốc 0/36/72/108: tầm x1/1,05/1,1/1,2, sát thương x1/1,1/1,2/1,3; 108 thiêu đốt 2 giây lúc châu vỡ. Vẫn kéo quái và làm chậm.
- Vùng trúng C2 nay là elip khớp hình (ngang 170, dọc 94; chủ game bảo giảm bớt từ 200; tầm 170/179/187/204). Trước là vòng tròn 240 rộng hơn hình vẽ.
- Hạt bung ra là đúng hạt đang quay quanh người, một cỡ, một hình. Lúc vỡ từng tạm dùng `vfx_trung`. (XONG 31/12: đã thay bằng `vfx_chau_vo.webp` từ tấm ChatGPT CHAU_NUT_VO_gpt.png.) Chủ game: KHÔNG tự cắt chỉnh hình, để AI vẽ.
- V treo đầu: Châu Mắt Kim Cang `vfx_chau_mat.webp` (ĐÃ VÀO GAME, khép mắt lúc còn 0,45 giây, hết giờ thì vỡ). Vệt lửa quanh người đã bỏ. Hào quang vòng tròn sau lưng đã thử, chủ game chê nhức mắt, bỏ luôn (đừng làm lại vòng tròn quanh người). Hào khí lửa chéo quanh người cũng đã thử, chủ game chê rối mắt, BỎ (`vfx_qfcv/V_LUA_CHEO_gpt.png`, đừng làm lại). CHỐT: V chỉ có con mắt trên đầu (nhìn theo quái gần nhất trong 460 px, không có quái thì liếc, vừa mở thì nheo, `vfx_mat_liec.webp`) , viền sáng vàng mảnh ôm người (`vien`) và vệt lửa li ti đỏ đan xanh để mờ 60% sau lưng (`vfx_lua_v.webp`, độ mờ `LMO`). **Đợt sau (31/12): vệt lửa li ti gỡ hẳn khỏi V, chuyển sang nội tại Xả Thân.**
- Xả Thân Hàng Ma có dấu báo (31/12): dưới 40% máu thì vệt lửa li ti đỏ đan xanh, giữ đúng màu gốc tấm hình (`vfx_xa_than.webp`) bốc sau lưng, chỉ 5 vệt và mờ 42% (chủ game chê nhiều VFX quanh người rối mắt), lúc vừa bật bùng rõ hơn 0,45 giây; máu lên lại 40% thì tắt dần 0,6 giây. ĐÃ THỬ VÀ BỎ, đừng làm lại: nhuộm lửa thành đỏ thẫm; viền đỏ quanh găng (chủ game chê lỗi tùm lum), lửa cháy trên găng (đè lên mặt như chảy máu mắt).
- V chọn một trong hai: đang bị khống chế thì GIẢI; người sạch thì DỒN (+54 châu, +20% sát thương, hạt châu lớn trên đầu). Cả hai đều có +30% tốc đánh và hút máu 8% trong 6 giây.
- Q theo số châu (chủ game duyệt, ĐÃ VÀO GAME): 0/36/72/108 châu: tầm 240/320/400/480, xoáy 0,6/1,1/1,6/2,1 giây, vòng x1 đến x1,28; sát thương mỗi nhịp không đổi; khung ngắm dài ngắn theo số châu. Kiểm: `q_chau.js`.
- Kiểm: `cong_cu_kiem/no_chau.js <ra> [WxH] so|hinh`.
- (31/12) Q: 3 dáng ném găng to ĐÃ VÀO GAME (`bo_gang/D15_nem.png`, thay D1).
- (31/12) F: 2 dáng gồng tay găng to ĐÃ VÀO GAME (`bo_gang/D16_gong_f.png`, thay vs1, vs3 của D8): hết tóc dựng, găng hở ngón, dải đai. Chủ game chê lùn: ống chân kéo dài 4 và 7 px (`HA` trong dong_goi_gang.py), mặt cách đất 140/135 cho liền với dáng đứng 140 và cú đấm 135.
