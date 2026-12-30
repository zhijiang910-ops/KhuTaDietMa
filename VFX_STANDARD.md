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

Các luật dưới đây do Claude ĐỀ XUẤT, chờ chủ game duyệt:
1. Một phong cách cho mọi phái, quái, trùm. Không trộn VFX hoạt hình.
2. Không vẽ tay, chân, người trong VFX. Ngoại lệ: quyền khí bay và chưởng trời, găng phải đúng `BANG_GANG`.
3. Không che mặt nhân vật; phần ôm tay phải tách trước/sau.
4. Cỡ so với chiều cao nhân vật: đánh thường tối đa 0,7 lần; chiêu thường 1,2; đại chiêu 2,5.
5. Thời gian: đánh thường tối đa 0,3 giây, trúng đòn 0,2 giây.
6. Mỗi phái một dải màu. Phục Ma: trắng vàng, đồng, cam, đỏ thẫm. Vùng cảnh báo của quái không dùng dải màu của phái.
7. Không chữ giả. Chỉ quẻ bát quái hoặc chữ Hán có thật.
8. Kiểm ở cỡ thật trên điện thoại 852x393 và trên nền tối lẫn nền sáng trước khi nhận.
9. Nguồn nền đen, lưới 3x2; khung 6 thường dính dấu Gemini nên thiết kế để dùng 5 khung.
