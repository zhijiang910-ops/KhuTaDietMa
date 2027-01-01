# Bộ vành nút HUD dùng chung mọi phái, có rãnh đổ màu phái (chủ game duyệt 02/01)
Kèm 105_KHUON_VANH_NUT.png (khuôn) và 106_MAU_CUM_NUT.png (cụm nút hiện tại). Ráp: tách nền đen theo hình tròn, phần xanh lá tách thành lớp rãnh riêng (ảnh trắng xám), game nhuộm bằng `--sect-glow-rgb`. Thay `ui_btn_ring_skill`, `ui_btn_ring_ult`, `ui_btn_ring_basic` trong `game/assets/ui/hud/`. Dải vành trong game chỉ dày ~5 px CSS nên hoa văn phải to.

```
Vẽ bộ VÀNH NÚT KỸ NĂNG cho game hành động kiếm hiệp u tối. Ảnh 1 là KHUÔN: giữ đúng vị trí, đúng kích thước, đúng độ dày vành và đúng chỗ các rãnh xanh. Ảnh 2 là cụm nút trong game, để biết vành sẽ bọc quanh icon như thế nào. Chỉ vẽ vành, KHÔNG vẽ icon.

Ảnh vuông 1254x1254, nền ĐEN TUYỀN #000000, chia 2 cột 2 hàng, mỗi ô 627x627, mỗi ô một vành tròn hoàn hảo, nhìn thẳng chính diện, tâm đúng giữa ô. LÒNG VÀNH TRỐNG HOÀN TOÀN, màu đen tuyền.

1. (trên trái) VÀNH THƯỜNG A: bốn rãnh cong, giữa hai rãnh là một mấu đồng nhỏ.
2. (trên phải) VÀNH THƯỜNG B: ba rãnh cong dài, giữa hai rãnh là một mấu đồng nhỏ.
3. (dưới trái) VÀNH ĐẠI CHIÊU: dày và nặng hơn, bốn chốt đồng lớn nhô ra ở trên, dưới, trái, phải, mỗi chốt có một rãnh hình thoi, bốn rãnh cong nằm giữa các chốt.
4. (dưới phải) VÀNH NHỎ: mảnh nhất, trơn, chỉ một rãnh mảnh chạy trọn vòng.

CHẤT LIỆU: đồng cổ sẫm đúc khối, hơi xỉn, có vết mòn, cạnh ngoài và cạnh trong viền một nét đồng sáng rõ để tách khỏi nền đen. Ánh sáng từ trên trái. Cổ trang Đông phương, trang nghiêm, không máy móc hiện đại.

RÃNH: khắc chìm vào đồng, đáy rãnh tô MỘT MÀU XANH LÁ PHẲNG #00FF00, không chuyển sắc, không phát sáng, không hắt xanh sang phần đồng bên cạnh. Game sẽ tự thay màu xanh này bằng màu của từng phái.

YÊU CẦU:
- Trong game vành chỉ rộng khoảng 45 pixel, dải vành dày khoảng 5 pixel: ít chi tiết, hoa văn to, nhìn xa vẫn thấy rõ rãnh và mấu.
- Cả bốn vành cùng chất liệu, cùng tông màu, như một bộ.
- KHÔNG lửa, KHÔNG hổ, KHÔNG rồng, KHÔNG đầu lâu, KHÔNG hình bát quái, KHÔNG xích, KHÔNG ngọc, KHÔNG quầng sáng, KHÔNG bóng đổ, KHÔNG chữ, KHÔNG số, KHÔNG đường kẻ ô. Không màu xanh lá ở bất cứ chỗ nào ngoài rãnh.
```
