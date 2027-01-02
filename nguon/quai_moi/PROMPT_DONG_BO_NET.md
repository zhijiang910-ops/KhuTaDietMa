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

## 0. Hung Thi thêm độ ngầu (THỬ MỘT LẦN trước khi vẽ 25 khung; hơn thì thay mẫu khóa, kém thì giữ) · kèm HUNG_THI_NET_CHOT.png (1), DOANH_CAU_CHOT.png (2)
Chủ game 02/01: bản khóa đúng nét nhưng bớt ngầu. Lấy lại bằng mảng đen, tương phản và hình bóng, KHÔNG bằng vân vụn.
```
Ảnh 1 là trùm "Hung Thi Tướng Quân", nét vẽ ĐÃ KHÓA: viền ngoài đen dày, nét trong ít, mảng màu phẳng ranh giới sắc. Ảnh 2 chỉ để xem cách dùng mảng đen lớn cho nặng nề. Hãy SỬA ảnh 1 cho dữ tợn và ngầu hơn, GIỮ NGUYÊN nét vẽ, thiết kế, tư thế, tỉ lệ, cỡ đầu, số ngón.

Chỉ được tăng độ ngầu bằng năm cách này:
1. MẢNG ĐEN LỚN: đổ bóng đen đặc, mép sắc nhọn, dưới mũ, dưới cằm, nách, dưới giáp vai, trong lòng áo choàng, giữa hai chân. Khoảng một phần ba người chìm trong bóng đen.
2. KIM LOẠI SẮC: mép giáp, cánh mũ, giáp vai có vệt sáng bạc mảnh, gọn, gắt. Thêm 3 đến 4 vết chém TO, sâu trên giáp vai và giáp ngực.
3. ÁNH ĐỎ TỪ TIM: giữa ngực là TRÁI TIM đỏ rực có cuống mạch máu, không phải ngọn lửa. Ánh đỏ hắt thành mảng phẳng sắc mép lên mép giáp ngực, xích và mặt trong cánh tay.
4. MẶT DỮ HƠN: gờ mày hạ thấp, hốc mắt đen sâu, mắt đỏ nhỏ và gắt, má hóp, hàm há rộng hơn, nanh dài hơn.
5. HÌNH BÓNG GAI GÓC: cánh mũ, gai tay, móng vuốt, lọn bờm, mép áo choàng rách đều nhọn và dài hơn một chút.

CẤM: vân da, gân nhỏ, vết nứt li ti, vết bẩn, chuyển bóng mềm, thêm đồ mới, viền phát sáng quanh người. Ảnh vuông, độ phân giải cao nhất, trọn người kể cả tà áo, cách mép ít nhất 50 px, nền xám trơn #808080, không bóng đổ, không khói, không hiệu ứng.
```

## 1. Hung Thi: MẪU NÉT ĐÃ KHÓA `HUNG_THI_NET_CHOT.png` (viền 167% main, chủ game chốt bản 2 ngày 02/01; đóng gói nâng sáng nhẹ vì đang 45 so với main 62; cỡ trùm chỉnh bằng code, không bắt vẽ lại đầu hay vai)
Đổi nét từng tấm khung, gửi MỘT tấm, đo `do_net.py <ảnh> 200 2x2` đạt rồi mới gửi tấm sau: A_sach, B, C, D_sach, E_sach, F, G_sach (chỉ khung 1), chet. Kèm: `HUNG_THI_NET_CHOT.png` (1), tấm khung cũ (2), `MASTER_GANG.png` (3).
```
Ảnh 1 là trùm "Hung Thi Tướng Quân", MẪU ĐÃ KHÓA về nét vẽ, đầu, mặt, tỉ lệ và màu. Ảnh 2 là tấm 4 khung động tác cũ của chính con này, nét vẽ cũ đã BỎ, chỉ dùng để lấy DÁNG. Ảnh 3 là nhân vật chính, chỉ để so độ dày viền, không vẽ nó vào.

Vẽ lại ảnh 2 thành tấm mới: ĐÚNG 4 dáng đó, đúng thứ tự, đúng chỗ đứng trong lưới 2x2, nhưng con trùm trong cả 4 ô phải là con ở ảnh 1.

1. Cả 4 ô cùng một con y hệt ảnh 1: đầu to như ảnh 1, mũ cánh, lá bùa vàng trước trán, hai mắt đỏ, trái tim đỏ giữa ngực, xích, giáp, áo choàng, tay đột biến. Cỡ đầu, cỡ người bằng nhau ở mọi ô. Chân đứng cùng một đường đất trong mỗi hàng.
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
