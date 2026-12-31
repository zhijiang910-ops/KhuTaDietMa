# Phục Hổ Hống, chiêu tự động, bản 2 (31/12, bỏ sơ đồ khối vì AI chép y)
Đính kèm: `25_MAU_DAU_HO_F.png`
```
Vẽ spritesheet hiệu ứng game 2D: tiếng GẦM của mãnh hổ lửa. Ảnh 1 là con hổ lửa của game: vẽ ĐÚNG CON HỔ NÀY, đúng chất lửa này, nhưng NHÌN THẲNG CHÍNH DIỆN và chỉ có cái đầu.

Ảnh ngang 1536x1024, nền ĐEN TUYỀN #000000, đúng 6 hình xếp 3 cột 2 hàng, mỗi ô 512x512. Mỗi hình nằm chính giữa ô, cách mép ô ít nhất 25 px, không hình nào chạm hình nào.

HÀNG 1, ĐẦU HỔ GẦM nhìn thẳng, cùng một con, cùng tâm, hai bên đối xứng, có hai tai tròn, có tràng hạt đồng vòng dưới cổ như ảnh 1:
1. Lửa đang tụ thành đầu hổ, ngang khoảng 260 px, còn mờ, miệng ngậm hé, hai mắt sáng trước.
2. GẦM, to và rõ nhất, ngang khoảng 420 px: miệng há hết cỡ, bốn nanh dài, mũi nhăn, vằn trán đậm, mắt trắng rực, bờm lửa bị hất ngược ra sau.
3. Đang tan: đầu hổ rã thành dải lửa bay lên và ra hai bên, chỉ còn nhận ra mắt, nanh và vài hạt đồng.

HÀNG 2, VÒNG CHẤN lan trên MẶT ĐẤT, không có hổ. Nhìn chéo từ trên xuống nên là vòng bầu dục nằm ngang, bề cao bằng 0,62 bề ngang:
4. Vòng lửa nhỏ, dày, sáng nhất, ngang khoảng 200 px.
5. Vòng lan rộng, ngang khoảng 350 px, mép ngoài là lửa bị thổi dạt ra, chỗ dài chỗ ngắn, kéo theo vài viên đá vụn.
6. Vòng rất rộng, ngang khoảng 460 px, mảnh, đứt vài chỗ, sắp tắt.
Bên trong cả ba vòng RỖNG hoàn toàn, thấy nền đen.

YÊU CẦU:
- Đầu hổ dữ và oai, mảng lửa lớn, ít chi tiết vụn: thu nhỏ còn 90 px vẫn nhận ra hổ đang gầm. Không giống sư tử, không giống mặt nạ, không hoạt hình dễ thương.
- Màu: lõi trắng vàng, thân cam, rìa đỏ thẫm, một nét mảnh XANH NGỌC #3FE0C0 chạy dọc mép trong vòng chấn.
- KHÔNG người, KHÔNG thân hổ, KHÔNG chân hay vuốt hổ, KHÔNG tia sao ở mũi như ảnh 1, KHÔNG răng cưa đều như bánh răng, KHÔNG chữ, KHÔNG số, KHÔNG đường kẻ ô, KHÔNG khói xám.
```
