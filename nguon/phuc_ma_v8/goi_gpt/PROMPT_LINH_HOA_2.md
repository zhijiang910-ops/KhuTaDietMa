# Lửa đầu thanh, vẽ lại cho cùng art với khung (01/01)
Bản đầu (viền cứng, đỏ tươi, kiểu hoạt hình) bị chê khác art; đang dùng tạm bản nhuộm về màu ruột. Kèm 115_VI_TRI_ICON_TRUM.png (mẫu nét vẽ), 111_KHUON_LINH_HOA.png (nhịp). Ráp như cũ trong `dong_goi_thanh.py`, LUA=goc.

```
Vẽ lại hoạt ảnh NGỌN LỬA ở đầu thanh tiến độ cho game dark fantasy. Ảnh 1 là thanh trong game: ngọn lửa phải trông như do CÙNG MỘT HỌA SĨ vẽ với khung đồng và ruột cam trong ảnh đó. Ảnh 2 là khuôn 6 khung hình: chỉ lấy VỊ TRÍ, HƯỚNG NGẢ VÀ NHỊP cao thấp, KHÔNG lấy nét vẽ phẳng, viền cứng của nó. KHÔNG vẽ lại thanh.

Ảnh ngang 1536x1024, nền ĐEN TUYỀN #000000, chia 3 cột 2 hàng, mỗi ô 512x512, mỗi ô một khung hình của cùng một ngọn lửa, đọc từ trái sang phải, trên xuống dưới, lặp vòng. Gốc lửa nằm đúng một chỗ trong cả 6 ô.

Ý TƯỞNG: đây không phải ngọn lửa đặt lên thanh, mà là kim loại nóng chảy trong ruột thanh bị gió tạt bùng lên ở đầu ruột. Gốc lửa là khối than hồng đặc, cùng màu cam hổ phách với ruột trong ảnh 1. Từ đó hai ba lưỡi lửa thấp, dài, bị gió kéo ngược về bên trái, ôm sát thanh, không dựng đứng như lửa nến.

NÉT VẼ:
- Vẽ kiểu sơn dầu game dark fantasy: chuyển màu mềm, có chiều sâu, mép lửa tan dần vào bóng tối. TUYỆT ĐỐI KHÔNG viền đậm bao quanh, KHÔNG mảng màu phẳng xếp lớp, KHÔNG kiểu hoạt hình.
- Màu lấy từ ruột thanh: lõi vàng hổ phách sáng ở gốc, thân cam cháy, ngọn nâu đỏ sẫm rồi tắt vào đen. Không đỏ tươi, không vàng chanh, không trắng.
- Dọc thân lửa có vài vệt than sẫm chạy theo chiều gió.

YÊU CẦU:
- Mỗi khung hình dáng lưỡi lửa khác hẳn nhau, không phải một hình nghiêng qua lại.
- Trong game lửa chỉ cao khoảng 30 pixel: khối to, ít lưỡi, không sợi li ti.
- KHÔNG khói, KHÔNG tàn lửa lấm tấm, KHÔNG quầng sáng lớn, KHÔNG củi, KHÔNG mặt người hay thú, KHÔNG chữ, KHÔNG số, KHÔNG đường kẻ ô.
```
