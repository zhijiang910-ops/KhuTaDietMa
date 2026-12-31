# Prompt VFX quái Hoang Thôn, gửi ChatGPT (31/12/2026)
Chủ game: VFX để ChatGPT vẽ, Claude không tự tạo thêm. Quái dùng VFX nhẹ, càng đơn giản càng tốt.
Bản 1 (`VFX_QUAI_4x4.png`) đã ráp, TẠM: nét pixel vuông, lệch VFX nhân vật chính (lỗi do prompt cũ ghi "pixel mịn"). Bản 2 bên dưới kèm `VFX_MAIN_net_mau.png` rồi `VFX_QUAI_4x4.png`. Có ảnh mới: thay `VFX_QUAI_4x4.png`, chạy `cong_cu/claude/phuc_ma/dong_goi_vfx_quai.py`, tăng `?v=`. Ma Nữ, Đèn Lồng, trùm: chờ có hình rồi mới làm.

```
Có 2 ảnh kèm. Ảnh 1 là hiệu ứng chiêu của nhân vật chính, đây là CHUẨN NÉT VẼ. Ảnh 2 là sheet hiệu ứng của quái đang bị lệch nét. Vẽ lại Ảnh 2: giữ nguyên bố cục lưới 4 cột x 4 hàng, thứ tự, hướng và ý tưởng từng ô, nhưng đổi hết sang nét vẽ của Ảnh 1.
Nét của Ảnh 1: sợi năng lượng mảnh, mềm, cong tự nhiên, đầu nhọn, lõi sáng rồi chuyển màu mượt ra rìa, vài tia lửa nhỏ, mịn hoàn toàn. TUYỆT ĐỐI không ô vuông pixel, không răng cưa, không mảng màu bẹt.
CHỈ lấy nét vẽ của Ảnh 1, KHÔNG lấy màu vàng cam (màu đó là của nhân vật chính). Quái phải nhẹ và chìm hơn nhân vật chính: ít sợi hơn, lõi sáng nhỏ hơn.
Nền ĐEN TUYỀN #000000, không kẻ ô, không chữ, không vẽ nhân vật hay vũ khí. Mỗi hàng 4 khung liên tiếp, cùng tâm: (1) vừa hiện, (2) rõ nhất, (3) đứt đoạn, (4) gần tan hết. Mỗi hình cách mép ô ít nhất 10%.
Hàng 1, vết cào: ba vết móng RẤT MẢNH như sợi chỉ, chéo từ trên phải xuống dưới trái, màu trắng xương ngả xanh xám, không quầng sáng. Đây là hiệu ứng nhẹ nhất vì quái này đi cả bầy.
Hàng 2, vại nổ: lửa ma xanh vàng lục bung thấp sát đất, ngang rộng gấp đôi cao, sợi lửa mềm, 6 mảnh sành nâu. Khung 4 chỉ còn khói xám mỏng.
Hàng 3, nện xuống đất: nhìn chếch từ trên, vòng bụi xám nâu mỏng dẹt lan ra, vài vết nứt ở giữa, vài viên đá nhỏ. Bụi mềm như sương, không thành cục tròn. Không phát sáng.
Hàng 4, đâm thương: vệt ngang mảnh, mũi nhọn chỉ sang TRÁI, lõi trắng, viền đỏ máu sẫm, không ngả cam, đuôi tơi thành sợi mềm.
Xuất ảnh vuông, độ phân giải cao nhất.
```

## Cách ráp (đã phân tích)
- Cào: rộng 40 px, mờ 60%, cả bầy tối đa một vệt mỗi 0,7 giây; chỉ hiện khi TRÚNG, vẽ ở chỗ người chơi. Cào hụt không có vệt, vì Cương Thi đi theo bầy.
- Vại nổ: bộ khung Vại Ma đã có sẵn khung vỡ bung, nên VFX chỉ lo phần báo tầm nổ (bán kính 125).
- Nện chuông: luôn hiện, đúng vùng gây sát thương.
- Đâm thương: đã thay bản tạm, `QM.dam`.
- Người Giấy: không có VFX.
