# Thiết kế Run Start / Run Stop cho Run East TEST01 — CHƯA generation, CHƯA tiêu credit
Điều kiện tiên quyết: chủ game chốt timing loop (600/640/720) và duyệt/sửa lỗi mục "cần sửa" của TEST01 — Start/Stop phải khớp pha chân của khung nối.

## Nguyên tắc chung
Nguồn: Master khóa (SHA f865d2bb…1a76), công cụ animate-with-skeleton-v3, 256×256, east, side, no_background, seed ghi lại; khung xương từ estimate-skeleton của Master + khung Run đã duyệt (0,1 gen mỗi ảnh). Kiểm bắt buộc sau tạo: đủ 2 tay, bảng màu Master, Bát Quái đúng 1 hình dạng (đĩa tròn), chân không chồng thành khối. Không đổi tốc độ gameplay; Start/Stop là animation phủ, KHÔNG chặn di chuyển.

## Run Start (Idle → Run), 4 khung, 40–60 ms/khung, tổng ~200 ms
- S1: từ Idle Master: hạ trọng tâm ~2–3 px sprite, người nghiêng trước nhẹ, tay co.
- S2: đạp chân sau, chân trước nhấc (không dừng hẳn), tay đối bước.
- S3: bước đầu tiên, chân trước chạm theo đúng tư thế **F2** (contact) của loop.
- S4: tư thế **F3** (tiếp đất giữa) để vào loop tại F4 (hoặc F3 + 1 khung). Mục tiêu: foot không trượt: chân chống dịch −31 px sprite/khung ở 90 ms (hoặc theo timing được chọn).
- Quy tắc nối: khung cuối Start = khung đứng trước F4 của Run; Run phát từ F4 trở đi, không bắt đầu lại từ F1.
- Ước tính: 4 khung = 2 generation (bằng cỡ 3f) + 0,1 ước lượng khung xương ≈ 2,1 gen.

## Run Stop (Run → Idle), 5 khung, 50–70 ms/khung, tổng ~280 ms
- P1: bắt đầu từ pha chống F3 (chân trước tiếp đất, trọng tâm trước).
- P2–P3: chân trước cắm, thân ngả sau nhẹ (brake), chân sau kéo lên, tay thu về.
- P4: chân sau bước nối ngang (nhỏ), độ trượt cho phép ≤ 10 px sprite tổng (quán tính nhẹ được gameplay cho phép).
- P5: đúng khung Idle Master (khớp từng pixel với Idle khóa) để Idle bắt đầu không giật.
- Ước tính 5 khung = 3 generation + 0,1 ≈ 3,1 gen.

## Tổng chi phí dự kiến
≈ 5,2 generation cho một lần tạo mỗi clip (cộng thêm 3–6 gen nếu phải làm lại). Số dư hiện tại 36,5/40 (sau Run). Chưa gọi API, đợi duyệt.

## Rủi ro đã biết
Tay sau bị che/mất (đã gặp ở Run); Bát Quái đổi hình; chân chồng khối tối ở pha qua nhau. Cách giảm: prompt nhắc cụ thể "both hands visible", chốt Bát Quái "round bronze disc on left hip", chọn khung xương tay sau lộ ra ngoài thân; kiểm 1 clip trước khi làm clip kia.
