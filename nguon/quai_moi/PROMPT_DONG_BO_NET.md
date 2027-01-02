# Đồng bộ nét theo MAIN (chủ game chốt 02/01/2027)
Luật: `AI_RULES.md` mục "Hạn chế số kiểu art". Ảnh so cả bộ: `nguon/tham_chieu/so_net_ca_bo_02-01.jpg`.
Giữ thiết kế, trang phục, dáng, màu. Chỉ đổi CÁCH VẼ. Làm một con mẫu cho đạt rồi mới đổi sang các tấm khung, sửa thẳng trên tấm khung cũ để giữ nguyên dáng và vị trí.

Thứ tự: 1 Hung Thi (25 khung) · 2 Ma Nữ (12) · 3 Kẻ Dắt Xác (16) · 4 Hậu Khanh, Hạn Bạt, Tướng Thần sửa mẫu, chưa có khung nào. Sư Tử Đá chỉnh nhẹ, để sau cùng. Không vẽ lại: Vại Ma, Cương Thi, Người Giấy, Doanh Câu.

Đo viền bằng `do_net.py` 02/01 (main = 100%, cần từ 70%): Vại Ma 33, Người Giấy 33, Sư Tử Đá 33, Cương Thi 44, Kẻ Dắt Xác 56, Ma Nữ 56 (chỉ phủ 36% chu vi): KHÔNG ĐẠT. Hung Thi cũ 78 (rớt ở cách tô), Hung Thi nét mới 100, Thủ Lĩnh tấm 1 bản B 78, Tướng Thần 89, Hậu Khanh 100, Hạn Bạt 122, Doanh Câu 167.

## Khối dùng chung, chép nguyên vào mọi prompt
```
CÁCH VẼ, bắt buộc, lấy NHÂN VẬT CHÍNH làm chuẩn nét:
- Viền ngoài đen đặc, DÀY và đều, dứt khoát, không đứt quãng. Nét trong mảnh hơn viền ngoài khoảng một nửa, ít nét.
- Mỗi chất liệu đúng 3 mức: sáng, vừa, tối. Ranh giới giữa các mức SẮC, không chuyển bóng mềm, không mờ.
- Bỏ vết sạn, vết bẩn, vết xước, vân li ti. Mỗi mảng lớn chỉ giữ 2 đến 3 vệt to.
- Tóc và vải gom thành lọn lớn, nếp lớn, đầu nhọn. Không vẽ từng sợi.
- Ánh sáng chính từ TRÊN xuống, không hắt mạnh từ một bên.
- Màu vẫn u ám, lạnh, ít bão hòa hơn nhân vật chính; chỉ tăng chênh lệch sáng tối giữa các mảng.
```

## 1. Hung Thi, mẫu nét mới · kèm HUNG_THI_net_moi_ban1.png (1), HUYET_THI_VUONG_CHOT.png (2), DOANH_CAU_CHOT.png (3), nguon/phuc_ma_v8/master/MASTER_GANG.png (4)
```
Ảnh 1 là trùm "Hung Thi Tướng Quân" bản nét mới, gần đạt. Ảnh 2 là THIẾT KẾ GỐC của nó. Ảnh 3 là một trùm khác đã đúng kiểu, xem để biết một trùm to nặng dùng nét dày ra sao. Ảnh 4 là NHÂN VẬT CHÍNH, chuẩn nét vẽ. Hãy SỬA ảnh 1, chỉ vẽ MỘT con Hung Thi, không vẽ nhân vật ở ảnh 3 và 4.

1. ĐẦU đang hơi to, nhìn thành lính chibi. Thu đều cả khối đầu và mũ: từ đỉnh mũ tới cằm bằng khoảng 30% chiều cao người (đang 38%, ảnh 2 là 26%). Mặt vẫn rõ: hai mắt đỏ, mũi khuyết, hàm nanh.
2. VAI VÀ TAY trả lại sự đồ sộ như ảnh 2: vai rộng, lưng gù, giáp vai to, cánh tay đột biến to và dài gần chạm gối. Nhìn bóng đen là biết trùm nặng nề.
3. CÁNH TAY ĐỘT BIẾN: bớt khoảng hai phần ba số gân và vết nứt. Chỉ giữ 3 đến 4 đường gân to đi theo bắp, còn lại là mảng phẳng ba mức màu.
4. Chi tiết về đúng ảnh 2: gai ở cổ tay màu xám đen như đá, không phải trắng ngà; một lá bùa vàng dán trước trán, chữ son đơn giản vài nét; trái tim đỏ rực giữa ngực; dây xích quấn người; áo choàng đỏ sẫm rách.
5. Dáng đứng, hướng quay mặt sang TRÁI, số ngón tay, hai chân giữ như ảnh 2.

CÁCH VẼ, bắt buộc, lấy NHÂN VẬT CHÍNH làm chuẩn nét:
- Viền ngoài đen đặc, DÀY và đều, dứt khoát, không đứt quãng. Nét trong mảnh hơn viền ngoài khoảng một nửa, ít nét.
- Mỗi chất liệu đúng 3 mức: sáng, vừa, tối. Ranh giới giữa các mức SẮC, không chuyển bóng mềm, không mờ.
- Bỏ vết sạn, vết bẩn, vết xước, vân li ti. Mỗi mảng lớn chỉ giữ 2 đến 3 vệt to.
- Tóc và vải gom thành lọn lớn, nếp lớn, đầu nhọn. Không vẽ từng sợi.
- Ánh sáng chính từ TRÊN xuống, không hắt mạnh từ một bên.
- Màu vẫn u ám, lạnh, ít bão hòa hơn nhân vật chính; chỉ tăng chênh lệch sáng tối giữa các mảng.

Không thêm chi tiết mới. Ảnh vuông, độ phân giải cao nhất, trọn người kể cả tà áo, cách mép ít nhất 50 px, nền xám trơn #808080, không bóng đổ, không khói, không hiệu ứng, không chữ.
```
