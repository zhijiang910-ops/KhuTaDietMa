# Vệt lửa Lướt thêm đuôi xanh (chủ game 01/01)
Đính kèm: 1) vfx_qfcv/LUOT_DAP_LUA_gpt.png 2) vfx_qfcv/X_VONG_LUA_gpt.png. Về đúng bố cục thì chép đè tấm đó, chạy dong_goi_dap_lua.py, tăng ?v=.

CHỈNH SỬA ảnh 1, không vẽ lại từ đầu. Ảnh 2 CHỈ để lấy màu và chất của lửa xanh ngọc quấn trong lửa đỏ, không vẽ cái vòng đó. Ảnh 1 là spritesheet 4 khung vệt lửa phụt từ gót chân. Chỉ thêm ĐUÔI LỬA XANH NGỌC vào phần đuôi bên TRÁI của ngọn lửa.

THÊM:
- Khung 1 (trên trái): các mũi lửa nhọn xa gốc nhất chuyển từ đỏ sang XANH NGỌC (#3FE0C0) ở khoảng 1/3 chiều dài phía đầu mũi. Thêm 2 sợi lửa xanh mảnh luồn giữa các lưỡi lửa.
- Khung 2 (trên phải): khoảng 1/3 vệt lửa phía đuôi trái là lửa XANH NGỌC, có lõi xanh nhạt gần trắng, chuyển mềm từ cam sang xanh. Đầu nhọn cuối cùng là màu xanh. Hai lưỡi lửa ở mép trên cũng có ngọn xanh. Đường xanh mảnh chạy dọc trong vệt đang có thì giữ, làm rõ hơn một chút và nối liền vào đuôi xanh.
- Khung 3 (dưới trái): đoạn lửa nhỏ nhất bên trái thành lửa xanh ngọc, hai đoạn kia chỉ có ngọn xanh ở mép trái.
- Khung 4 (dưới phải): lưỡi lửa bên trái và 2 đốm than thành màu xanh ngọc.

GIỮ NGUYÊN TUYỆT ĐỐI:
- Khung ảnh 1536x1024, đúng 4 khung, đúng vị trí, đúng cỡ, đúng hình dáng từng ngọn lửa. Không dời, không phóng.
- Đầu bên PHẢI của mỗi ngọn lửa: lõi trắng vàng, thân cam, rìa đỏ như cũ. Lửa đỏ cam vẫn là chính, xanh chiếm khoảng 1/3 về phía đuôi.
- Xanh phải là LỬA phát sáng cùng chất với lửa đỏ, không phải nét vẽ, không phải khói, không ngả sang xanh lá hay xanh dương.
- Nền ĐEN TUYỀN #000000. Không chữ, không số, không khung, không khói, không vạch đất.
