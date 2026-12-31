# VFX chiêu F: cú đấm xé gió, không khí cháy thành lửa (chủ game chọn 31/12)
Đính kèm: `15_PHONG_CACH_VFX.png`

```
Vẽ spritesheet hiệu ứng cho chiêu "Liên Hoàn Phục Ma Quyền" trong game kiếm hiệp âm giới. Ý tưởng: nắm đấm nhanh và nặng tới mức XÉ GIÓ, nén không khí nổ thành sóng chấn động, ma sát làm không khí BỐC CHÁY. Chỉ vẽ luồng quyền phong, KHÔNG vẽ bàn tay, găng hay nhân vật (nhân vật có sẵn trong game, đứng bên trái ô).

Hàng 1 (3 khung, loạt đấm sang PHẢI, lặp vòng được): các luồng gió nén hình mũi nhọn lao sang phải, đầu luồng là mặt sóng chấn động cong sáng trắng vàng, thân là vệt gió xé sắc, rìa bén lửa cam đỏ. Mỗi khung một luồng lớn ở giữa và 2 đến 3 luồng nhỏ trên dưới, đổi chỗ giữa các khung cho cảm giác đấm dồn dập.
Hàng 2 (3 khung, cú MÓC NGƯỢC kết liễu): luồng gió xé cong từ dưới lên; bùng nổ mạnh nhất, không khí vỡ tung thành sóng chấn động và cột lửa hất lên trời; rồi tan thành vệt gió và tàn lửa.

Bạn tự do sáng tạo cho đẹp và uy lực, ưu tiên ĐƠN GIẢN: mảng lớn, dáng rõ, thu nhỏ vẫn đọc được lực đấm. Lửa là do gió cháy ra, không phải quả cầu lửa.

Kỹ thuật: ảnh ngang 1536x1024, 6 khung, 3 cột 2 hàng, mỗi ô 512x512, không hình nào chạm mép ô. Nền ĐEN TUYỀN #000000. Màu và độ sắc nét theo ảnh đính kèm (chỉ lấy màu và nét, không chép hình): lõi trắng vàng, thân cam, rìa đỏ thẫm; không xanh tím, không khói dày, không chữ, không khung viền.
```
