# Quy chuẩn VFX (mới nghiên cứu, chưa sản xuất)

**Luật của chủ game trong `CLAUDE.md` đứng trên file này**, nhất là luật cấm hitstop (trừ các đòn Quyền đã duyệt), cấm PixelLab và không vẽ VFX bằng code. Kỹ thuật nào chạm các luật đó thì phải hỏi trước.

| Kỹ thuật | Nguồn đã đọc | Cách làm | Giới hạn |
|---|---|---|---|
| Flipbook | sakuga `*.flipbook.json`, `web/sakuga-player.js frameAt()` | File kèm ghi lưới ô, số khung, fps 30, pivot, kiểu trộn, `contact_frame`, `loop_range` | Chọn khung theo thời gian thật, không theo số lần vẽ |
| Đồng bộ va chạm | sakuga `Runtime/SakugaShot.cs HitDelay` | Lùi giờ phát sao cho `contact_frame` trùng sự kiện `hit` | Cần sự kiện `hit` chuẩn trong clip |
| Trộn cộng sáng | sakuga `Shaders/SakugaFlipbook.shader` | Nhân sẵn alpha, One / OneMinusSrcAlpha; alpha 0 thành cộng sáng | Nền sáng dễ cháy trắng |
| Hạt | godot-visual-effects: explosion, charging | Độ bùng 0,2-0,6; sống 0,5 giây; hãm mạnh | Giới hạn số hạt trên điện thoại |
| Vệt vũ khí | godot-visual-effects `trail/` | Dãy điểm cách 5 px, sống 0,5 giây, tối đa 100 điểm | Lấy mẫu theo bước cố định |
| Tàn ảnh | `ghost_trail/fading_sprite.gd` | Chép khung hiện tại, mờ dần 0,5 giây | Tốn lượt vẽ |
| Méo hình | `shockwave/displacement_shader.gdshader` | Dời UV theo mặt nạ | Cần WebGL, game đang dùng canvas 2D |
| Hitstop | sakuga `Runtime/SakugaHitStop.cs` | Thời gian còn 5 %, tổng dừng tối đa 0,15 giây mỗi giây | **Đang bị luật game cấm** |
| Rung màn hình | make-pro `camera/ShakingCamera.gd` | Biên độ 6, tắt dần 0,8 giây | Có tùy chọn tắt |

Thứ tự một đòn: lấy đà, vệt chém, khung va chạm trùng `hit`, tia và mảnh vụn, tan.

## Hướng VFX Remake 2.0 (30/12)
**Chủ game chọn:** nhân vật toon viền đen, VFX tả thực (lửa nhiều lớp, đồng cổ, không viền đen). Ảnh mẫu `nguon/phuc_ma_v8/goi_gpt/15_PHONG_CACH_VFX.png`. Nền map vẽ chi tiết nên VFX tả thực hợp map; đã thử đè lên map Hoang Thôn.

### 8 LUẬT ĐÃ KHÓA (tên cũ: 7 LUẬT ĐÃ KHÓA) (chủ game duyệt 30/12), áp cho mọi phái, quái, trùm
1. Cả game một kiểu VFX tả thực, không trộn hoạt hình.
2. Không vẽ tay chân người trong hiệu ứng. Riêng quyền khí và chưởng trời được vẽ bàn tay, găng; mang dấu môn phái theo luật 8, KHÔNG chép hoa văn của `BANG_GANG`.
3. Không che mặt nhân vật.
4. Cỡ tối đa so với chiều cao người: đánh thường 0,7 lần; chiêu 1,2 lần; đại chiêu 2,5 lần.
5. Mỗi phái một màu riêng. Vùng cảnh báo đòn của quái không trùng màu phái.
6. Ảnh nào cũng thử trên map thật và cỡ điện thoại (852x393) rồi mới nhận.
7. **Người làm phải chủ động góp ý, không đợi chủ game hỏi.** Thấy art sai, không hợp, hoặc có cách làm game đẹp và hay hơn thì đề xuất chỉnh sửa hoặc loại bỏ. Thấy thứ gì làm game tệ đi thì nói và sửa ngay lúc đó, không để dồn lại sau.
8. (30/12, chủ game) **Hình trong chiêu thức chỉ mang dấu MÔN PHÁI, không mang dấu vũ khí hay trang phục.** Vũ khí sẽ đổi, bộ chiêu đi theo nhân vật cả quá trình. Phục Ma (`thiencuong`) = **đầu hổ** (theo huy hiệu phái). Bát quái trên găng chỉ là hoa văn của món vũ khí khởi đầu, không đưa vào chiêu; bát quái là dấu của Mao Sơn.

9. (31/12, chủ game) **VFX do ChatGPT vẽ, Claude chỉ viết yêu cầu, đo và ráp, không tự dựng VFX mới bằng code.** VFX quái thường nhẹ, càng đơn giản càng tốt; Thủ Lĩnh ở mức vừa, không cầu kỳ. VFX quái cùng NÉT với VFX nhân vật chính (sợi mịn, không pixel vuông), khác màu và nhẹ hơn; quái đi bầy phải giới hạn số hiệu ứng cùng lúc.

### Ghi chú kỹ thuật (chưa phải luật)
- Phần ôm tay hoặc thân tách hai lớp trước/sau. Hoa văn dùng dấu môn phái (luật 8) hoặc vân mây, không chữ giả.
- Thời lượng gợi ý: đánh thường tối đa 0,3 giây, trúng đòn 0,2 giây.
- Phục Ma: trắng vàng, đồng, cam, đỏ thẫm. Nguồn nền đen, lưới 3x2; khung 6 hay dính dấu Gemini nên thiết kế để dùng 5 khung.
