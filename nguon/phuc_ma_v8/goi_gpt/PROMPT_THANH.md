# Thanh tiến độ + thanh máu, nội lực (chủ game duyệt hướng 01/01)
Kèm 107_KHUON_THANH.png (khuôn), 108_MAU_CHAT_DONG.png (chất đồng), 109_MAU_THANH_TRONG_GAME.png (bản dựng thử). Khuôn: `cong_cu/claude/phuc_ma/khuon_thanh.py`.
Chức năng phải đủ: tên ải + x/y + ruột chạy + Linh Hỏa (giữ hình cũ, đứng trên mép); nêm mốc Tinh Anh/phục kích; gặp Trùm đổi ruột đỏ, tên và icon chủng tộc ở ô trái; xong ải lửa chạy hết ống nhảy vào Ấn 敕 (khôi phục, đã mất từ bộ V2); đồng hồ chỉ hiện khi có giờ; Pause thì đứng.

```
Vẽ bộ KHUNG THANH cho game hành động kiếm hiệp u tối. Ảnh 1 là KHUÔN: giữ đúng vị trí, kích thước, hình dáng từng món và đúng chỗ các vùng xanh. Ảnh 2 là MẪU CHẤT LIỆU: bốn vành đồng cổ đã vẽ xong, bộ này phải cùng chất đồng, cùng tông màu, cùng kiểu đinh tán, như một bộ. Ảnh 3 là bố cục trong game để biết từng món nằm ở đâu, KHÔNG vẽ lại cảnh đó.

Ảnh ngang 1536x1024, nền ĐEN TUYỀN #000000. Nhìn thẳng chính diện, mọi cạnh thẳng tắp, không phối cảnh, không nghiêng.

1. (trên cùng) KHUNG THANH TIẾN ĐỘ: thanh đồng dài và mảnh. Bên trái một ô chữ nhật vát góc, ở giữa một ống dài vát góc, giữa hai lỗ là một đinh tán. Đầu phải là một hốc tròn lõm, TRỐNG, màu đồng tối.
2. (hàng hai) KHUNG MÁU VÀ NỘI LỰC: một khung đồng duy nhất, hai lỗ dài bằng nhau: lỗ trên cao, lỗ dưới thấp. Một đinh tán ở mỗi đầu.
3. (dưới trái) ẤN TRÒN: đĩa đồng tròn, lòng son đỏ chu sa, chữ 敕 dập nổi màu vàng đồng, nét dày, đúng chữ như khuôn.
4. (dưới, giữa trái) NÊM MỐC TẮT: miếng đồng nhỏ hình nêm chúc xuống, màu đồng xỉn.
5. (dưới, giữa phải) NÊM MỐC SÁNG: cùng hình nêm đó, mặt vàng kim sáng rõ.
6. (dưới phải) KHUNG ĐỒNG HỒ: bảng đồng nhỏ vát góc có một lỗ chữ nhật, hai móc đồng ngắn ở phía trên để treo.

CHẤT LIỆU: đồng cổ sẫm đúc khối, hơi xỉn, có vết mòn, cạnh ngoài và cạnh trong viền một nét đồng sáng mảnh. Ánh sáng từ trên trái. Cổ trang Đông phương, trang nghiêm, gọn.

VÙNG XANH: là lỗ trống, tô MỘT MÀU XANH LÁ PHẲNG #00FF00, không chuyển sắc, không phát sáng, không hắt xanh sang phần đồng, không có gì nằm đè lên. Game sẽ tự đổ màu máu, nội lực, tiến độ và chữ số vào đó.

YÊU CẦU:
- Trong game khung tiến độ chỉ cao khoảng 32 pixel, khung máu khoảng 38 pixel, ấn khoảng 35 pixel, nêm khoảng 12 pixel: ít chi tiết, mảng to, nhìn nhỏ vẫn rõ.
- Viền đồng quanh lỗ giữ mảnh như khuôn, không làm dày thêm, không lấn vào vùng xanh.
- KHÔNG lửa, KHÔNG hổ, KHÔNG rồng, KHÔNG đầu lâu, KHÔNG bát quái, KHÔNG xích, KHÔNG ngọc, KHÔNG mây, KHÔNG hoa văn chạm dày, KHÔNG quầng sáng, KHÔNG bóng đổ. Ngoài chữ 敕 trên ấn thì KHÔNG chữ, KHÔNG số.
```
