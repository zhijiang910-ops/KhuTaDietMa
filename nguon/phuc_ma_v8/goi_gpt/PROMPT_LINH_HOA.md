# Lửa đầu thanh tiến độ, 6 khung (01/01)
Chủ game chê lửa cũ giả (một ảnh tĩnh bị lắc). Vẽ mới, không dùng lửa có sẵn trong kho. Kèm 111_KHUON_LINH_HOA.png, 112_LUA_TREN_THANH.png. Khuôn: `cong_cu/claude/phuc_ma/khuon_linh_hoa.py` (gốc lửa 350,395 trong ô 512).
Ráp: tách nền đen theo độ sáng, khóa gốc lửa, chạy vòng ~10 khung/giây thay `progress_flame.webp` trong `.p.fm`, bỏ hai keyframe `hb2s/hb2t`; lửa nằm trên ruột, sau chữ số và tấm biển.

```
Vẽ hoạt ảnh NGỌN LỬA cháy ở đầu thanh tiến độ của game kiếm hiệp trừ tà u tối. Ảnh 1 là KHUÔN 6 khung hình: giữ đúng vị trí, kích thước, hướng ngả và dáng các lưỡi lửa của từng ô. Khuôn chỉ là hình phẳng để chỉ dáng, hãy vẽ lại thành lửa đẹp và sống động. Ảnh 2 cho biết lửa nằm ở đâu trong game: nó cháy ở đầu phần đã đầy, thanh chạy từ trái sang phải nên các lưỡi lửa bị gió tạt ngược về bên trái. KHÔNG vẽ lại thanh.

Ảnh ngang 1536x1024, nền ĐEN TUYỀN #000000, chia 3 cột 2 hàng, mỗi ô 512x512, mỗi ô một khung hình của CÙNG MỘT ngọn lửa. Thứ tự từ trái sang phải, trên xuống dưới.

DIỄN BIẾN, phát lặp vòng liên tục, khung 6 nối mượt về khung 1:
1. Lửa bắt đầu dâng, lưỡi giữa vươn lên.
2. Lưỡi giữa cao nhất, cong và ngả về trái.
3. Lưỡi sau đuổi lên, hai đầu nhọn gần nhau.
4. Lưỡi sau cao nhất, một mảnh lửa nhỏ vừa đứt khỏi ngọn.
5. Lửa hạ thấp, lưỡi trước nhú lên, mảnh lửa bay xa hơn và nhỏ lại.
6. Lửa gọn lại, mảnh lửa tắt, lưỡi giữa chuẩn bị dâng tiếp.

CHẤT LỬA:
- Lửa vẽ tay kiểu game hành động, lưỡi lửa mềm, cong như roi, đầu nhọn, có khe hở giữa các lưỡi. Mỗi khung hình dáng lưỡi phải khác hẳn nhau, không phải một hình nghiêng qua nghiêng lại.
- Ba lớp màu rõ: gốc và lõi vàng kem sáng, thân cam hổ phách, mép và ngọn đỏ son sẫm. Lõi sáng nằm thấp, sát gốc.
- Gốc lửa liền khối, bám chắc như đang cháy ra từ than hồng, không tròn như quả cầu, không có củi.

YÊU CẦU:
- Gốc lửa nằm ĐÚNG MỘT CHỖ trong cả 6 ô, chỉ phần ngọn thay đổi. Cỡ lửa và màu sắc đồng nhất giữa các ô.
- Trong game lửa chỉ cao khoảng 35 pixel: hình to, rõ, ít chi tiết, không sợi li ti.
- KHÔNG khói, KHÔNG quầng sáng mờ quanh lửa, KHÔNG tàn lửa lấm tấm (chỉ một mảnh lửa ở khung 4 và 5), KHÔNG mặt người hay thú, KHÔNG chữ, KHÔNG số, KHÔNG đường kẻ ô.
```
