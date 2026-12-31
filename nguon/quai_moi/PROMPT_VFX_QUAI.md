# Prompt VFX quái Hoang Thôn, gửi ChatGPT (31/12/2026)
Chủ game: VFX để ChatGPT vẽ, Claude không tự tạo thêm; vệt đâm `vet_dam.webp` của Thủ Lĩnh chỉ là bản TẠM. Quái dùng VFX nhẹ, càng đơn giản càng tốt.
Kèm `VFX_QUAI_anh_kem.png` (4 con, mỗi con khung lấy đà và khung ra đòn). Ma Nữ, Đèn Lồng, trùm: chờ có hình rồi mới làm.

```
Vẽ một sprite sheet hiệu ứng đòn đánh cho quái trong game hành động 2D kinh dị dân gian phương Đông. Ảnh kèm là 4 con quái, mỗi con hai tư thế lấy đà và ra đòn, thứ tự hàng trùng với thứ tự hiệu ứng bên dưới; dùng nó để lấy nét vẽ, màu và hướng đòn (quái quay sang TRÁI). Đừng vẽ lại quái. CHỈ vẽ hiệu ứng, không vẽ nhân vật, không vẽ tay chân, không vẽ vũ khí.
Lưới 4 cột x 4 hàng, 16 ô vuông bằng nhau, nền ĐEN TUYỀN #000000 toàn ảnh. Không kẻ ô, không chữ, không số, không khung viền. Mỗi hiệu ứng nằm gọn giữa ô, cách mép ít nhất 10%, không tràn sang ô bên.
Yêu cầu chung: thật ĐƠN GIẢN và nhẹ, một hình chính rõ ràng, rất ít mảnh vụn, không hào quang lớn, không khói dày, không vòng phép, không chữ bùa. Mỗi hàng là 4 khung liên tiếp của MỘT hiệu ứng, cùng tâm, cùng cỡ: (1) vừa hiện, (2) rõ và to nhất, (3) đứt đoạn, (4) gần tan hết.

Hàng 1, CƯƠNG THI CÀO: ba vết móng song song, cong nhẹ, chém chéo từ trên phải xuống dưới trái. Mỗi vết nhọn hai đầu, dày ở giữa, lõi trắng xương, viền xanh xám lạnh.
Hàng 2, VẠI NỔ: nhìn chếch từ trên, một làn sóng lửa ma xanh vàng lục DẸT và RỘNG lan sát mặt đất, ngang gấp đôi cao, gần kín bề ngang ô, RỖNG ở giữa (cái vại vỡ đã vẽ riêng, đừng vẽ vại), kèm khoảng 8 mảnh sành nâu văng ra rìa. Khung 4 chỉ còn khói xám mỏng và vài mảnh sành.
Hàng 3, NỆN CHUÔNG XUỐNG ĐẤT: nhìn chếch từ trên, một vòng bụi đất xám nâu dẹt lan ra từ tâm, giữa có vài vết nứt ngắn và vài viên đá nảy lên. Không lửa, không phát sáng.
Hàng 4, ĐÂM THƯƠNG: một vệt đâm nằm NGANG, dài và mảnh, mũi nhọn chỉ sang TRÁI. Lõi trắng, viền đỏ sẫm, đuôi bên phải tơi ra như vải rách.

Xuất ảnh vuông, độ phân giải cao nhất.
```

## Cách ráp (đã phân tích)
- Cào: chỉ hiện khi TRÚNG, vẽ ở chỗ người chơi. Cào hụt không có vệt, vì Cương Thi đi theo bầy.
- Vại nổ: bộ khung Vại Ma đã có sẵn khung vỡ bung, nên VFX chỉ lo phần báo tầm nổ (bán kính 125).
- Nện chuông: luôn hiện, đúng vùng gây sát thương.
- Đâm thương: thay `vet_dam.webp` tạm.
- Người Giấy: không có VFX.
