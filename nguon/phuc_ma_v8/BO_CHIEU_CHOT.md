# PHỤC MA: BỘ CHIÊU CHỐT (31/12)
Cận chiến DPS, võ tăng trừ tà. Thay toàn bộ tên và cơ chế Thiên Cương cũ (không còn sao, Bắc Đẩu, Thất Tinh, Bạch Hổ, Huyền Vũ, tank). Chủ đề: kim cang, tràng hạt, phục hổ, hàng ma. Số TẠM. Chỉ sửa nhánh Remake (!PARITY), giữ id cũ trong code. CHƯA vào code, chờ hình. Prompt: goi_gpt/PROMPT_QFCV.md. File này là bản đúng khi khác tên với prompt.

| Ô | Tên | Cơ chế |
|---|---|---|
| Đánh thường | Phục Ma Tam Thức | đấm, đấm, đá (hình đã có); cú đá khắc 1 Hàng Ma Ấn |
| Lướt | La Hán Bộ | né, xuyên quái |
| Q | Phục Ma Niệm Châu | ném vòng tràng hạt đồng ~420 px (ngắm được; bấm nhanh thì tự nhắm quái ít máu nhất trong tầm); tới nơi xoáy tại chỗ ~0,6 giây nghiền nhiều nhịp, làm chậm, rồi trôi chậm tới thêm ~150 px và tan; quái thường dưới 10% máu bị nghiền chết; mỗi con chết giảm 1 giây hồi chiêu Q, tối đa 3 giây. Trùm: xoáy tại chỗ lâu hơn, không chết ngay |
| C | Phục Hổ Phi Cước | nhịp 1 bay đá ~340 px, xuyên quái thường, dừng ở mục tiêu và làm CHOÁNG ~0,8 giây (Tinh Anh nửa, Trùm chỉ khựng); nhịp 2 (bấm lại trong ~2,5 giây) DẬM CHÂN: kéo quái thường quanh ~240 px về sát mình, chậm ngắn, khắc 1 ấn |
| F | Liên Hoàn Phục Ma Quyền | ~10 cú lấn tới, cú cuối móc ngược hất tung, nổ ấn |
| V | Kim Cang Nộ Mục | gỡ khống chế; 6 giây +30% tốc đánh, +20% sát thương, hút máu 8% |
| X | Phục Ma Trấn Ngục Ấn | cự chưởng giáng, nổ ấn, vết cháy (hình đã có) |
| Tự động 2 | Phục Hổ Hống | quái áp sát thì gầm: sát thương vòng quanh người, choáng ngắn |
| Nội tại 1 | Hàng Ma Ấn | ấn tối đa 3 tầng; F và X kích nổ |
| Nội tại 2 | Bách Bát Liên Châu | mỗi đòn trúng thêm một hạt, càng nhiều hạt đánh càng nhanh; đủ 108 hạt: Q kế ném vòng tràng hạt khổng lồ (to gấp đôi, xoáy lâu gấp đôi); ngừng 2 giây thì mất dần |
| Nội tại 3 | Kim Cang Phá Tà | xuyên 20% giáp, +10% bạo kích |
| Nội tại 4 | Phục Hổ Trảo | bạo kích kèm vuốt hổ cào thêm |
| Nội tại 5 | Xả Thân Hàng Ma | dưới 40% máu: hút máu gấp đôi, +15% sát thương |

**Cân bằng (chủ game 31/12):** không để Phục Ma bá hơn 4 class khác. Lúc ráp đo sát thương trong cùng một ải với các class kia, lệch nhiều thì hạ Phục Ma, không nâng class khác.

**Tiến độ:** Q, C xong; F đã có động tác và cơ chế, chờ VFX (đang mượn vòng khí đòn A). Q còn thiếu vòng khổng lồ 108 hạt, làm cùng nội tại. Kế tiếp: V, rồi nội tại, Hổ Hống, icon, đo cân bằng.

## Găng và VFX (31/12)
- VFX quyền KHÔNG vẽ chết găng. Chiêu F: `vfx_f.webp` chỉ có lửa, nắm đấm lấy từ `gang_dam.webp` (164x104, nắm hướng phải) lắp theo bảng `LAP` trong `hero_pm.js`. Đổi găng = thay ảnh này.
- Còn dính găng cố định: bàn tay lớn chiêu X (`vfx_x.webp`) và găng trên tay nhân vật (vẽ liền trong atlas).
- Biểu tượng gắn suốt của phái (đề xuất, chờ chủ game chốt): TRÀNG HẠT đồng, vì đã có ở cổ tay, Q và ấn. Bát quái là của mẫu găng, không phải của phái.
- Tiến độ: Q, C, F xong; tiếp theo V.
