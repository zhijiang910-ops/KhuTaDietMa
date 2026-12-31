# Vệt lửa đạp chân lúc Lướt (chủ game 01/01: "đạp một vệt lửa rồi bắn đi")
Đính kèm: 90_SO_DO_DAP_LUA.png. Về thì thay `vfx_luot.webp` (S.gio). Chỗ đạp nằm yên trên đất, đầu vệt chạy theo gót.

Ảnh đính kèm là sơ đồ 4 khung (người để thấy tỉ lệ và vị trí, lửa chỉ vẽ tạm). Vẽ spritesheet hiệu ứng game: võ sĩ ĐẠP CHÂN XUỐNG ĐẤT nổ lửa rồi bắn người đi, để lại một vệt lửa sát mặt đất. KHÔNG vẽ người, chỉ vẽ lửa.

Ảnh ngang 1536x1024, 4 khung, 2 cột 2 hàng, đọc trái sang phải, trên xuống dưới. Lửa đi từ trái sang phải. Lửa ở mỗi khung nằm giữa ô, đáy lửa cùng một mức đất.

1. ĐẠP: lửa nổ ở gót chân (đầu bên PHẢI, sáng trắng nhất) và phụt mạnh RA SAU sang trái thành 4 đến 5 lưỡi nhọn xòe quạt thấp. Dáng nổ gọn, có lực.
2. BẮN ĐI: một vệt lửa DÀI, dẹt, sát đất, liền một dải. Đầu bên PHẢI dày và sáng trắng, thon dần thành mũi nhọn bên TRÁI. Mép trên có vài lưỡi lửa ngả về bên trái như bị gió thổi. Bề dài gấp khoảng 5 lần bề cao.
3. VỆT ĐỨT: vệt lửa vỡ thành 3 đoạn cháy thấp trên mặt đất, đoạn bên trái nhỏ nhất, ngọn lửa ngả về bên trái.
4. TÀN: vài lưỡi lửa thấp tối dần và đốm than nhỏ bay lên.

- Mảng lửa lớn, sắc, gọn, ít chi tiết vụn: thu nhỏ vệt lửa còn 130 px bề ngang vẫn đọc ra ngay là lửa phụt từ gót chân.
- Màu: lõi trắng vàng, thân cam, rìa đỏ thẫm, một nét mảnh XANH NGỌC (#3FE0C0) chạy dọc trong vệt ở khung 2.
- Lửa chỉ nằm THẤP sát đất, không bốc cao thành cột, không vòng tròn, không hình con vật.
- Nền ĐEN TUYỀN #000000. Không chữ, không số, không khung viền, không vạch đất, không khói, không bóng đổ. Hình cách mép ô một khoảng.
