# Bàn giao Main A · Khử Tà Diệt Ma

Đọc `CLAUDE.md` trong repo `zhijiang910-ops/KhuTaDietMa` trước khi tích hợp. Dùng `master_main_a_nam_idle.png` trong gói này làm nguồn chuẩn cho Main nam A. Đây là bản chỉnh nhẹ cổ tay áo và mũi giày xa. Mắt dùng bản đã chốt. 

## Sprite chuẩn

- Main nam A, đạo bào chàm viền ngà, tóc búi gốc, góc 3/4 nghiêng phải, hai tay trống.
- Canvas Idle 128×128 px, PNG RGBA, alpha chỉ gồm 0 và 255. Bbox alpha theo dạng (trái, trên, phải, dưới) là (48, 10, 86, 118), hai cạnh phải và dưới không bao gồm trong vùng ảnh. Dáng nhìn thấy rộng 38 px và cao 108 px.
- Đầu cao 30 px, tính phần mặt và tóc ôm đầu, bỏ búi và dây buộc. Mốc tham chiếu dưới chân khoảng (66, 118). Giữ điểm neo khi đổi trang phục trên cùng tư thế.
- Xem `MASTER_KICH_THUOC_TAY_CHAN.md` để lấy tọa độ và số đo tay chân. Ảnh thước là bản trước chỉnh tương phản với cùng hình dáng và tọa độ. 

## Prompt dùng lại khi tạo asset

Dùng đúng ảnh `master_main_a_nam_idle.png` làm tham chiếu nhận diện. Tạo sprite 2D pixel art võ hiệp âm phủ trên lưới gốc, viền tối mảnh, ánh sáng trên trái và 3–5 bậc màu phẳng mỗi chất liệu. Khi thiết kế y phục, giữ mặt, tóc, tỷ lệ, góc nhìn và khớp tay chân theo pose tham chiếu. Dựng đầu, cổ, vai, áo như một hình liền. Xuất PNG RGBA nền trong suốt, không bóng đất, vũ khí, vệt chém hay chữ. Đưa Idle đặt cạnh Main gốc ở 1× và 5× nearest-neighbor để duyệt trước khi làm animation.

## Khi tích hợp vào game

- Gói có một Idle để làm master. Chưa có sheet chạy, đánh, trúng đòn, gục, Main nữ hoặc dữ liệu socket mới.
- Đọc metadata atlas hiện tại trước khi chuyển sang animation. Nếu dùng nhánh sprite từng khung cũ, kiểm tra ô 160×128, điểm neo, số thứ tự frame và đường chân. Không chép tọa độ tuyệt đối từ canvas Idle 128×128 qua atlas.
- Giữ các đòn dùng chung tư thế trỏ về cùng đoạn thân. Vũ khí và VFX dùng ảnh riêng. Kiểm tra điểm nắm theo từng frame có vũ khí, kể cả thứ tự tay che trước/sau cán.
- Bài thử đầu tiên gồm Idle, chạy và trọn một đòn đánh. Xem ở 1×, kiểm trượt chân, cổ–vai liền, tay không xuyên áo, kiếm bám tay và khung chạm đúng với thời điểm tính sát thương.
- Dùng file này để cập nhật chuẩn sản xuất. Đợi có các khung animation đã duyệt trước khi thay toàn bộ sheet đang chạy.
