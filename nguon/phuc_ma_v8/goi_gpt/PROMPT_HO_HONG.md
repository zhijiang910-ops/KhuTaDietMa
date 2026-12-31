# Phục Hổ Hống, chiêu tự động (31/12)
Đính kèm: `56_SO_DO_HO_HONG.png`, `25_MAU_DAU_HO_F.png`

```
Ảnh 1 là sơ đồ 6 khung (hình vẽ tạm, có người để thấy tỉ lệ). Ảnh 2 là mẫu chất lửa của hổ. Vẽ spritesheet hiệu ứng game: tiếng GẦM của mãnh hổ. KHÔNG vẽ người, chỉ vẽ hiệu ứng.

Ảnh ngang 1536x1024, 6 khung, 3 cột 2 hàng, mỗi ô 512x512.

HÀNG 1, MẶT HỔ NHÌN CHÍNH DIỆN bằng lửa, nằm giữa ô, cùng một con, cùng tâm:
1. Mặt hổ vừa hiện, nhỏ và mờ, lửa đang tụ lại, mắt sáng trước.
2. GẦM: to và rõ nhất, miệng há hết cỡ, bốn nanh và mắt trắng rực, vằn trán đậm, bờm lửa hất ra bốn phía.
3. Mặt hổ tan: chỉ còn mắt, nanh và vài dải lửa bờm bay lên.

HÀNG 2, VÒNG CHẤN trên mặt đất, nhìn chéo từ trên xuống nên là hình bầu dục dẹt, tâm giữa ô, bề cao bằng 0,55 bề ngang:
4. Vòng lửa nhỏ dày bật ra, bề ngang khoảng 200 px.
5. Vòng lan rộng, bề ngang khoảng 350 px, rìa ngoài lửa nhọn như răng cưa bị gió thổi ra ngoài.
6. Vòng rất rộng, bề ngang khoảng 460 px, mảnh, đứt vài chỗ, sắp tan.

- Ba vòng RỖNG hoàn toàn ở giữa, nét liền khép kín (trừ khung 6 đứt vài chỗ).
- Mặt hổ dữ và oai, mảng lửa lớn, ít chi tiết vụn: thu nhỏ còn 90 px vẫn đọc ra hổ đang gầm.
- Màu: lõi trắng vàng, thân cam, rìa đỏ thẫm, một nét mảnh XANH NGỌC (#3FE0C0) chạy bên trong vòng chấn.
- Nền ĐEN TUYỀN #000000. Không chữ, không khung viền, không khói, không mảng nâu xám. Hình cách mép ô một khoảng.
```
