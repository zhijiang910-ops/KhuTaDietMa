# Master Main A · tỷ lệ và tọa độ tay chân

Dùng cùng sprite `main-a-108px-dau-30px.png` đã duyệt. Mọi tọa độ trong tài liệu này đo trên Idle gốc 128×128 px, gốc (0, 0) ở góc trên bên trái, x tăng về bên phải, y tăng xuống dưới. Các khoảng x/y trong bảng tính đến cả hai đầu. Các mốc giải phẫu nằm dưới áo chỉ là ước lượng ở góc nhìn Idle.

| Bộ phận | Mốc trên sprite 128×128 | Ràng buộc |
|---|---|---|
| Chiều cao toàn thân | 108 px, hàng y=10 đến y=117 | Đáy bbox alpha là y=118. |
| Đầu và tóc ôm sọ | Cao 30 px, y≈12–41 | Đo tới cằm, bỏ búi và dây buộc. |
| Vai tay gần | Tâm vai khoảng (61, 47) | Vai phải nối liên tục với cổ và ống tay. |
| Khuỷu tay gần | Khoảng (57, 62) | Vai tới khuỷu khoảng 16 px theo ảnh chiếu. |
| Cổ tay gần | Khoảng (58, 72) | Khuỷu tới cổ tay khoảng 10 px theo ảnh chiếu. |
| Bàn tay gần | Khoảng 9×8 px, x≈55–63, y≈72–79 | Tính cả viền. Tâm bàn tay Idle khoảng (59, 75). Giữ tay nối liền cổ tay. |
| Bàn tay xa | Phần lộ khoảng 3×7 px, x≈79–81, y≈67–73 | Bị thân và áo che ở Idle. |
| Hông | Cao độ khoảng y=67–70 | Đọc theo đai áo. |
| Gối | Cao độ khoảng y=95–99 | Khuất dưới vạt áo. |
| Cổ chân | Cao độ khoảng y=109–111 | Giữ hai cẳng chân tách rõ. |
| Giày gần (bên trái ảnh) | Hộp bao khoảng 10×13 px, x≈53–62, y≈105–117 | Pixel thấp nhất y=117. |
| Giày xa (bên phải ảnh) | Hộp bao khoảng 13×13 px, x≈69–81, y≈104–116 | Pixel thấp nhất y=116, lùi 1 px theo góc nhìn. |
| Điểm tham chiếu dưới chân | (≈66, 118) | Căn điểm chạm sàn chung. |

Giữ vị trí bàn tay, cổ chân và hướng bàn chân khi đổi y phục trên cùng pose. Thay đổi độ rộng ống tay hoặc vạt áo theo thiết kế; giữ tỷ lệ tay chân. Mốc hông, gối và vai là gợi ý dựng pose, không phải đường cắt sprite. Vẽ cổ, vai và tay nối tự nhiên với thân.

Tâm bàn tay (59, 75) là mốc hình học của Idle, không phải socket vũ khí cố định. Khi làm animation, đo socket và hướng cầm trên từng khung của sheet thân. Không chép tọa độ của canvas Idle 128×128 sang atlas animation 160×128 mà chưa đối chiếu điểm neo.
