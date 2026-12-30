# VFX Phục Ma do Gemini vẽ (nháp, chưa vào game)
- V1 trúng đòn (`V1_trung_don.png`): ĐẠT nét và màu 30/12. Lưới 3x2, ô 416, điểm gốc (150,212) trong ô; dùng 5 khung đầu (khung 6 dính dấu của Gemini). Ráp thử: `cong_cu/claude/phuc_ma/thu_dam_vfx.py`.
- 30/12 chủ game muốn GIỮ ý tưởng VFX đòn A (vòng khí), B (đấm lửa), C (đầu hổ) cũ. Vẽ lại kiểu toon, bỏ tay giáp vẽ sẵn: `../goi_gpt/PROMPT_GEMINI_ABC.md`. Thay cho V2 vệt đấm thẳng; V1 trúng đòn vẫn dùng khi đòn chạm quái.
- **Đòn A vòng khí (`A_vong_khi.png`): ĐẠT 30/12.** Điểm gốc (238,210) = đầu nắm đấm, tỉ lệ 0,42, 5 khung (khung 6 dính dấu Gemini). Nửa vòng bên phải vẽ SAU tay, nửa trái vẽ TRƯỚC tay để tay xuyên qua vòng: `cong_cu/claude/phuc_ma/thu_don_a.py`.
- **Đòn B đấm lửa (`B_dam_lua.png`): NHẬN khung 1-3 (30/12).** Khung 4-6 Gemini chép lại khung tan của đòn A nên không dùng; nối khung 4-5 của V1 trúng đòn. Lửa vẽ SAU nhân vật, găng nằm vào khoảng trống. Tỉ lệ 0,46 (khung 3 nhân thêm 0,9), ô 2 xóa phần x>385 vì đuôi lửa khung 3 lấn sang. `thu_don_b.py`, combo `thu_combo_ab.py`.
- **CHỐT HƯỚNG 30/12 (chủ game): VFX giữ ART BẢN CŨ tả thực (`tc_*`), KHÔNG dùng kiểu hoạt hình.** V1, A, B toon ở trên chỉ lưu tham khảo. Nhân vật giữ art mới. VFX A/B cũ có tay giáp vẽ sẵn: gỡ bằng code trong `cong_cu/claude/phuc_ma/thu_vfx_cu.py` (A nối lại nửa vòng trước, B lấp lửa sau găng); C dùng nguyên. Còn phải gỡ tay: `tc_q_wave`, `tc_x_palm`. Bổ sung: chủ game muốn VẼ MỚI hết theo phong cách cũ, không dùng lại ảnh cũ. Prompt 10 ảnh: `../goi_gpt/PROMPT_GEMINI_VFX.md`.
- **T1 đòn A tả thực (`T1_don_a.png`): NHẬN phong cách 30/12.** Nền đen. Chủ game muốn GIỮ HAI VÒNG: tách riêng từng vòng, vòng nhỏ cao 46 px ôm cẳng tay (cách mũi nắm đấm 48 px), vòng lớn 84 px ôm nắm đấm; nửa trái mỗi vòng trước tay, nửa phải sau tay. Chữ trên vòng là chữ giả, cỡ game không đọc được nhưng các ảnh sau phải đổi sang quẻ bát quái. Ráp thử `thu_vfx_moi.py`.
- T2 đòn B tả thực (`T2_don_b.png`): **NHẬN khung 1-3** (tỉ lệ 0,42, lửa sau người, chớp trước nắm đấm, cao đúng 0,7 lần người). Khung 4-5 lẫn mảnh vòng của đòn A: chờ vẽ lại riêng phần tan từ `../goi_gpt/17_DON_B_KHUNG3.png`. Ráp thử `thu_vfx_b.py`.
- `T2_don_b_tan.png`: dùng ô giữa làm phần tan của đòn B (ô 1 trùng khung nổ, ô 3 dính dấu Gemini). A, B đã vào game.
- `T1_don_a_gpt.png` (ChatGPT, ô 512): so với bản Gemini bằng `so_don_a.py`. Claude đề xuất dùng bản ChatGPT cho đòn A và giao cả bộ VFX cho ChatGPT: đúng cỡ hai vòng, không chữ giả, tan từ chính hình của nó, đủ 6 khung không dính dấu; yếu hơn Gemini ở chớp va chạm. CHỜ CHỦ GAME CHỌN, trong game vẫn là bản Gemini.
- **30/12: A, B trong game dùng bản ChatGPT** (`T1_don_a_gpt`, `T2_don_b_gpt`): tan từ chính hình của nó, sát chất VFX cũ hơn bản Gemini. Các chiêu còn lại đề xuất giao ChatGPT.
- **T3 đòn C hổ lửa: dùng `T3_don_c_gpt.png` (30/12)**, gốc (200,240) = mũi bàn chân, tỉ lệ 0,41 (cao 0,7 lần người). Bản Gemini `T3_don_c_gemini.png` không dùng: hổ như tranh vẽ, khung 1 lẫn vòng, khung 4 dính mảnh vòng đòn A. So: `so_don_c.py`.
- **T4 trúng đòn (`T4_trung_don_gpt.png`): nhận, đã vào game 30/12**, 5 khung, tỉ lệ 0,34 nhân 0,8/1/1,1 theo đòn A/B/C.

- 30/12: đòn C đang dùng `T3_don_c2_gpt.png` (hổ phóng dọc cú đá); `T3_don_c_gpt.png` chỉ lưu.
- 30/12: `T5_chuong_x_gpt_LOAI.png` chưởng trời X, chủ game loại: tay thõng, ngón khép, không ra dáng đè xuống. Mẫu dáng đúng: `goi_gpt/16_TAY_X_MAU.png` (xòe 5 ngón, đầu ngón to gần mắt). Prompt mới bỏ nền đất, game tự làm rơi.
- 30/12: chưởng trời X đang dùng `T5_chuong_x2_gpt.png` (tạm, còn đĩa bát quái; bản sau thay bằng đầu hổ).
- 30/12: chưởng trời X đang dùng `T5_chuong_x3_ho_gpt.png` (đầu hổ); `T5_chuong_x2_gpt.png` chỉ lưu.
- 30/12: `T6_vet_dat_x_gpt.png` vết đất của chưởng trời X, đang dùng.
