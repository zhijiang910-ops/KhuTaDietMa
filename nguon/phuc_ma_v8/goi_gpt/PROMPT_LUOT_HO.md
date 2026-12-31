# Lướt hóa hổ (ý chủ game 02/01). Kèm 101_MAU_HO_LUOT.png
Ráp (bản 2, chủ game chốt thứ tự: hổ lướt gây sát thương -> hổ tan -> người hiện ra): 0-0,03 giây lửa trùm (khung 1), người ẩn; 0,03-0,20 hổ phóng (khung 2, 3), quái bị thân hổ xuyên trúng 60% ATK như hiện tại; 0,20-0,25 hổ rã (khung 4); 0,25-0,30 lửa cuộn thành cụm đứng (khung 5); 0,30 người thật của game hiện giữa cụm lửa, lửa bung ra hai bên rồi tắt (khung 6) tới ~0,42. Bất tử kéo tới lúc người hiện. Lửa bám vị trí thật của người suốt lúc ẩn; bấm chiêu hay đánh trong lúc ẩn thì hiện ra ngay. Mọi thời gian là số TẠM. BỎ vệt lửa gót chân `S.gio` và 4 dáng lướt. Hổ dài ~150 px, cụm lửa đứng cao ~105 px bằng người. Hướng trên dưới nghiêng tối đa 35 độ. Quãng ~130 px giữ nguyên. Icon đổi theo sang hổ.

```
Vẽ spritesheet hiệu ứng game 2D: nhân vật hóa thành MÃNH HỔ LỬA lao vút sang phải rồi tan ra, cuộn lại thành một cụm lửa đứng để nhân vật bước ra. Ảnh kèm là con hổ mẫu: vẽ ĐÚNG CON HỔ NÀY, đúng chất lửa, đúng đuôi xanh ngọc.

Ảnh ngang 1536x1024, nền ĐEN TUYỀN #000000, đúng 6 hình xếp 3 cột 2 hàng, mỗi ô 512x512, theo thứ tự trái sang phải, trên xuống dưới. Hổ luôn nhìn NGANG, đầu hướng sang PHẢI, cùng một con, cùng cỡ ở ô 2, 3, 4, thân dài khoảng 430 px. Chân hổ và chân cụm lửa luôn ở cùng một độ cao, cách mép dưới ô 110 px.

1. TỤ: một cụm lửa đứng cao khoảng 300 px đang vặn sang phải, đầu hổ và hai chân trước vừa thò ra khỏi lửa, phần sau còn là lửa.
2. PHÓNG: thân duỗi dài hết cỡ như ảnh mẫu, hai chân trước vươn tới, hai chân sau đạp ra sau. Rõ và sáng nhất.
3. CO CHÂN: vẫn đang lao, lưng cong lên, bốn chân gom dưới bụng, bờm và đuôi kéo dài ra sau.
4. HỔ TAN: hổ khựng lại, thân sau và chân đã rách thành các dải lửa, các dải lửa bắt đầu cuốn ngược về giữa thân. Mặt hổ còn nhận ra nhưng đã mờ dần vào lửa.
5. CUỘN LẠI: không còn hổ. Lửa cuộn xoắn thành một cụm ĐỨNG ở chính giữa ô, cao khoảng 300 px, rộng khoảng 170 px, một sợi xanh ngọc quấn quanh. Lửa đặc, che kín bên trong.
6. BUNG RA: cụm lửa đứng đó tách ra hai bên như hai cánh màn, Ở GIỮA TRỐNG HOÀN TOÀN (nền đen, rộng khoảng 130 px) để game đặt nhân vật vào. Hai bên chỉ còn các dải lửa mảnh và một sợi xanh ngọc, sắp tắt.

YÊU CẦU:
- Trong game hổ chỉ dài khoảng 150 pixel và lướt qua rất nhanh: hình bóng phải gọn, mảng lửa lớn, nhìn một cái là ra hổ đang phóng.
- Hổ đủ đầu, hai tai tròn, bốn chân, một đuôi. Không giống sói, không giống sư tử, không giống báo.
- Lõi trắng vàng, thân cam, rìa đỏ thẫm. Xanh ngọc #3FE0C0 chỉ ở đuôi hổ và sợi lửa quấn ở ô 5, 6, khoảng 10 phần trăm.
- KHÔNG vẽ người hay bóng người trong lửa, KHÔNG vạch sáng dưới đất, KHÔNG bóng, KHÔNG khói xám, KHÔNG chữ, KHÔNG số, KHÔNG đường kẻ ô. Không hình nào chạm mép ô hay chạm ô bên cạnh.
```
