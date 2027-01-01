# Thử hướng 3D render thành sprite 2D (01/01/2027, chủ game: "Ok làm thử")
Lý do: 6 phái × ~60 khung × áo × vũ khí thì vẽ từng khung không kham nổi; khung lệch đầu, lệch màu. Trên Phục Ma lệch rõ nhất là cụm đập găng (khung 32-35).
Các bước: (1) ChatGPT vẽ bảng 3 mặt; (2) chủ game tạo model trên web ảnh → 3D, tải GLB; (3) Claude gắn xương, làm chạy + 1 cú đấm, render viền mực bằng Blender (`pip install bpy`, 5.3.1 chạy được trên Python 3.13, Cycles CPU); (4) đặt cạnh bản vẽ tay ở cỡ game.
Đạt khi nhìn ở cỡ thật không lạc với quái và map. Không đạt: dùng 3D làm khung tư thế cho ChatGPT vẽ đè. Không đụng game trong lúc thử.

## Prompt 1: bảng 3 mặt (kèm ANH_1, ANH_2)
Tao gửi 2 ảnh cùng MỘT nhân vật. Vẽ lại đúng nhân vật này thành bảng thiết kế để dựng model 3D. Khổ ngang 1536x1024, nền xám trơn #808080, không bóng đổ.

Ba hình toàn thân xếp ngang, cách xa nhau, không chạm nhau, cùng chiều cao, đỉnh đầu và lòng bàn chân nằm trên cùng hai đường ngang:
1. Chính diện, nhìn thẳng mặt.
2. Nhìn ngang hoàn toàn, mặt quay sang phải.
3. Sau lưng.

TƯ THẾ giống hệt nhau ở cả ba hình: đứng thẳng, cân đối hai bên. Hai tay duỗi thẳng, dang xuống khoảng 45 độ so với thân, không chạm thân hay vạt áo. Bàn tay nắm hờ. Hai chân thẳng, cách nhau một khoảng thấy rõ nền xám ở giữa, mũi chân hướng ra trước. Đầu nhìn thẳng, mặt bình thản, miệng ngậm.

GIỮ ĐÚNG: tỉ lệ chibi đầu to thân ngắn như ảnh 1, mặt, tóc nâu buộc đuôi ngựa dây đỏ, áo nâu không tay vắt chéo viền đỏ và kem, đai đỏ khóa vàng tròn, vạt áo ngắn viền vàng, quần nâu phồng có sọc đỏ, vải quấn ống chân, dép hở ngón.

KHÁC ẢNH GỐC:
- THÁO HẲN đôi găng đồng và vòng cổ tay. Hai tay để trần từ vai tới nắm đấm, chỉ quấn một lớp vải nâu mỏng quanh cổ tay.
- Đuôi ngựa buông gọn phía sau, không bay, không dính vào lưng.
- Vạt áo và đầu đai buông thẳng, sát người, không bay.

CÁCH TÔ: màu phẳng, tối đa 2 mức sáng tối cho mỗi mảng, ánh sáng đều từ phía trước. Không vệt bóng loáng, không viền sáng, không bóng đổ lên người. Nét mực bên trong mảnh và gọn. Ba hình phải cùng màu và cùng chi tiết, mặt trước có gì thì mặt bên và mặt sau khớp đúng vị trí.

Cấm: chữ, số, mũi tên, khung, vũ khí, hiệu ứng, nền cảnh, hình phụ, góc xéo.

---
# ĐỔI: thử 3D trên MAO SƠN trước (chủ game 01/01/2027: "3D sau khi hoàn thành t làm ở mao sơn rồi định hướng")
Lý do hợp: Mao Sơn phải vẽ lại từ đầu cho cùng kiểu Phục Ma, kiếm và bùa để rời khỏi model, tóc búi dễ dựng hơn đuôi ngựa.
## Prompt Mao Sơn 1: bảng 3 mặt (ảnh 1 `ANH_1_PHUC_MA_DUNG.png`, ảnh 2 `MS_2_AO_MAO_SON.png`)
Vẽ bảng thiết kế nhân vật để dựng model 3D. Khổ ngang 1536x1024, nền xám trơn #808080, không bóng đổ.

Ảnh 1 là nhân vật đã có trong game: lấy đúng KIỂU VẼ và TỈ LỆ CƠ THỂ của ảnh này (chibi đầu to thân ngắn, nét mực đậm, cách tô), không lấy mặt, tóc hay quần áo. Ảnh 2 là nhân vật cần vẽ: lấy THIẾT KẾ của ảnh này (mặt, tóc, quần áo, màu), không lấy tỉ lệ cao gầy và không lấy kiểu ô vuông pixel. Hai người phải trông như ra từ cùng một họa sĩ, đứng cạnh nhau cao bằng nhau.

NHÂN VẬT: đạo sĩ trẻ phái Mao Sơn, khoảng 20 tuổi, mặt thanh, mắt sắc, bình tĩnh. Tóc đen búi gọn trên đỉnh đầu, cài trâm gỗ và vòng đồng, mái ngắn rẽ hai bên. Áo đạo bào xanh ngọc xám, cổ vắt chéo lót trắng ngà, viền ngà. Tay áo tới khuỷu, cẳng tay quấn vải đen. Đai đỏ sẫm khóa sắt. Vạt áo dài tới trên đầu gối, xẻ cao hai bên hông và giữa, buông thẳng. Quần đen phồng nhét vào ủng vải đen. Miếng đồng thái cực nhỏ nằm dẹt trên đai bên hông trái.

Ba hình toàn thân xếp ngang, cách xa nhau, không chạm nhau, cùng chiều cao, đỉnh đầu và lòng bàn chân nằm trên cùng hai đường ngang:
1. Chính diện, nhìn thẳng mặt.
2. Nhìn ngang hoàn toàn, mặt quay sang phải.
3. Sau lưng.

TƯ THẾ giống hệt nhau ở cả ba hình: đứng thẳng, cân đối hai bên. Hai tay duỗi thẳng, dang xuống khoảng 45 độ so với thân, không chạm thân hay vạt áo. Bàn tay trần nắm hờ, KHÔNG cầm gì. Hai chân thẳng, cách nhau một khoảng thấy rõ nền xám ở giữa, mũi chân hướng ra trước. Đầu nhìn thẳng, miệng ngậm.

CÁCH TÔ: màu phẳng, tối đa 2 mức sáng tối cho mỗi mảng, ánh sáng đều từ phía trước. Không vệt bóng loáng, không viền sáng, không bóng đổ lên người. Ba hình phải cùng màu và cùng chi tiết, mặt trước có gì thì mặt bên và mặt sau khớp đúng vị trí.

Cấm: chữ, số, mũi tên, khung, kiếm, bùa, vũ khí, dây tua bay, tóc bay, hiệu ứng, nền cảnh, hình phụ, góc xéo, ô vuông pixel.
