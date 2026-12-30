# VFX Phục Ma do Gemini vẽ (nháp, chưa vào game)
- V1 trúng đòn (`V1_trung_don.png`): ĐẠT nét và màu 30/12. Lưới 3x2, ô 416, điểm gốc (150,212) trong ô; dùng 5 khung đầu (khung 6 dính dấu của Gemini). Ráp thử: `cong_cu/claude/phuc_ma/thu_dam_vfx.py`.
- 30/12 chủ game muốn GIỮ ý tưởng VFX đòn A (vòng khí), B (đấm lửa), C (đầu hổ) cũ. Vẽ lại kiểu toon, bỏ tay giáp vẽ sẵn: `../goi_gpt/PROMPT_GEMINI_ABC.md`. Thay cho V2 vệt đấm thẳng; V1 trúng đòn vẫn dùng khi đòn chạm quái.
- **Đòn A vòng khí (`A_vong_khi.png`): ĐẠT 30/12.** Điểm gốc (238,210) = đầu nắm đấm, tỉ lệ 0,42, 5 khung (khung 6 dính dấu Gemini). Nửa vòng bên phải vẽ SAU tay, nửa trái vẽ TRƯỚC tay để tay xuyên qua vòng: `cong_cu/claude/phuc_ma/thu_don_a.py`.
