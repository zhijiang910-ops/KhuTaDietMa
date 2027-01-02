# Đồng bộ nét theo MAIN (chủ game chốt 02/01/2027)
Luật: `AI_RULES.md` mục "Hạn chế số kiểu art". Ảnh so cả bộ: `nguon/tham_chieu/so_net_ca_bo_02-01.jpg`.
Giữ thiết kế, trang phục, dáng, màu. Chỉ đổi CÁCH VẼ. Làm một con mẫu cho đạt rồi mới đổi sang các tấm khung, sửa thẳng trên tấm khung cũ để giữ nguyên dáng và vị trí.

Danh sách vẽ lại và prompt mẫu: `nguon/khoa_art/KHOA_ART.md`. File này chỉ giữ prompt tấm khung Hung Thi.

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

## 1. Hung Thi: MẪU NÉT ĐÃ KHÓA `HUNG_THI_NET_CHOT.png` (bản 3 ngầu, chủ game chốt 02/01; viền 200% main, khung vẽ sau cho mảnh lại chút; đóng gói nâng sáng vì đang 40 so với main 62; cỡ trùm chỉnh bằng code, không bắt vẽ lại đầu hay vai)
Đổi nét từng tấm khung, gửi MỘT tấm, đo `do_net.py <ảnh> 200 2x2` đạt rồi mới gửi tấm sau: A_sach, B, C, D_sach, E_sach, F, G_sach (chỉ khung 1), chet. Kèm: `HUNG_THI_NET_CHOT.png` (1), tấm khung cũ (2), `MASTER_GANG.png` (3).
```
Ảnh 1 là trùm "Hung Thi Tướng Quân", MẪU ĐÃ KHÓA về nét vẽ, đầu, mặt, tỉ lệ và màu. Ảnh 2 là tấm 4 khung động tác cũ của chính con này, nét vẽ cũ đã BỎ, chỉ dùng để lấy DÁNG. Ảnh 3 là nhân vật chính, chỉ để so độ dày viền, không vẽ nó vào.

Vẽ lại ảnh 2 thành tấm mới: ĐÚNG 4 dáng đó, đúng thứ tự, đúng chỗ đứng trong lưới 2x2, nhưng con trùm trong cả 4 ô phải là con ở ảnh 1.

1. Cả 4 ô cùng một con y hệt ảnh 1: đầu to như ảnh 1, mũ cánh, lá bùa vàng trước trán, hai mắt đỏ, trái tim đỏ giữa ngực, xích, giáp, áo choàng, tay đột biến, vết chém đỏ trên giáp, mảng bóng đen đặc. Cỡ đầu, cỡ người bằng nhau ở mọi ô. Chân đứng cùng một đường đất trong mỗi hàng.
2. Dáng tay, chân, thân, hướng quay mặt sang TRÁI của từng ô chép theo ảnh 2. Không đổi dáng, không đổi chân nào trước chân nào sau.
3. Tay đột biến đúng ảnh 1: chỉ vài đường gân to, không vết nứt nhỏ. Giữa ngực là TRÁI TIM đỏ rực có cuống mạch máu, không phải ngọn lửa.

CÁCH VẼ, bắt buộc, lấy NHÂN VẬT CHÍNH làm chuẩn nét:
- Viền ngoài đen đặc, DÀY và đều, dứt khoát, không đứt quãng. Nét trong mảnh hơn viền ngoài khoảng một nửa, ít nét.
- Mỗi chất liệu đúng 3 mức: sáng, vừa, tối. Ranh giới giữa các mức SẮC, không chuyển bóng mềm, không mờ.
- Bỏ vết sạn, vết bẩn, vết xước, vân li ti. Mỗi mảng lớn chỉ giữ 2 đến 3 vệt to.
- Tóc và vải gom thành lọn lớn, nếp lớn, đầu nhọn. Không vẽ từng sợi.
- Ánh sáng chính từ TRÊN xuống, không hắt mạnh từ một bên.
- Màu vẫn u ám, lạnh, ít bão hòa hơn nhân vật chính; chỉ tăng chênh lệch sáng tối giữa các mảng.

Đủ hai tay hai chân, mỗi tay năm ngón. Mỗi con nằm trọn trong ô, không chạm mép, không lấn ô bên. Ảnh vuông, độ phân giải cao nhất, nền xám trơn #808080, không kẻ ô, không chữ, không bóng đổ, không khói, không hiệu ứng.
```
