# Lướt hóa hổ (ý chủ game 02/01). Kèm 101_MAU_HO_LUOT.png
Ráp: 0-0,03 giây lửa trùm (khung 1), người ẩn; 0,03-0,20 hổ phóng (khung 2, 3); hết quãng người hiện ra NGAY, hổ tách khỏi người lao thêm ~40 px rồi rã (4, 5, 6) tới ~0,5 giây. BỎ vệt lửa gót chân `S.gio` và 4 dáng lướt, không chồng thêm hiệu ứng. Hổ dài ~150 px. Hướng trên dưới: chỉ nghiêng tối đa 35 độ. Quãng ~130 px và bất tử giữ nguyên, thời gian 0,17 -> 0,20 giây là số TẠM, thử rồi mới chốt. Người chơi luôn phải biết mình đang ở đâu: tâm hổ = vị trí thật của người. Icon đổi theo sang hổ.

```
Vẽ spritesheet hiệu ứng game 2D: nhân vật hóa thành MÃNH HỔ LỬA lao vút sang phải rồi tan thành lửa. Ảnh kèm là con hổ mẫu: vẽ ĐÚNG CON HỔ NÀY, đúng chất lửa, đúng đuôi xanh ngọc.

Ảnh ngang 1536x1024, nền ĐEN TUYỀN #000000, đúng 6 hình xếp 3 cột 2 hàng, mỗi ô 512x512, theo thứ tự trái sang phải, trên xuống dưới. Hổ luôn nhìn NGANG, đầu hướng sang PHẢI, cùng một con, cùng cỡ ở mọi ô, thân dài khoảng 430 px. Bàn chân chạm đất luôn ở cùng một độ cao, cách mép dưới ô 110 px.

1. TỤ: một cụm lửa đứng cao khoảng 260 px đang vặn sang phải, đầu hổ và hai chân trước vừa thò ra khỏi lửa, phần sau còn là lửa.
2. PHÓNG: thân duỗi dài hết cỡ như ảnh mẫu, hai chân trước vươn tới, hai chân sau đạp ra sau. Rõ và sáng nhất.
3. CO CHÂN: vẫn đang lao, lưng cong lên, bốn chân gom dưới bụng, bờm và đuôi kéo dài ra sau.
4. BẮT ĐẦU RÃ: thân duỗi ra trở lại, nửa sau đã rách thành các dải lửa chảy ngược về trái, đầu và hai chân trước còn rõ.
5. TAN: chỉ còn mắt, nanh và vài nét của đầu hổ giữa các dải lửa thưa.
6. TÀN: vài sợi lửa đỏ và một sợi xanh ngọc mảnh, sắp tắt.

YÊU CẦU:
- Trong game hổ chỉ dài khoảng 150 pixel và lướt qua rất nhanh: hình bóng phải gọn, mảng lửa lớn, nhìn một cái là ra hổ đang phóng.
- Hổ đủ đầu, hai tai tròn, bốn chân, một đuôi. Không giống sói, không giống sư tử, không giống báo.
- Lõi trắng vàng, thân cam, rìa đỏ thẫm. Xanh ngọc #3FE0C0 chỉ ở đuôi, khoảng 10 phần trăm.
- KHÔNG người, KHÔNG vạch sáng dưới đất, KHÔNG bóng, KHÔNG khói xám, KHÔNG chữ, KHÔNG số, KHÔNG đường kẻ ô. Không hình nào chạm mép ô hay chạm ô bên cạnh.
```
