# Bộ quái Hoang Thôn (Remake 2.0) · bản 2, 31/12
Thứ tự chủ game chốt: (1) quái map 1, (2) thay map, (3) skill Q F C V, (4) icon skill.
Chủ game 31/12: phải có quái tầm xa (1-2 con) và phải giữ quái nhận diện phương Đông (ví dụ cương thi). Đừng thay bằng quái lạ không ai nhận ra.
Vẽ khung bằng Gemini, đóng gói `cong_cu/claude/phuc_ma/dong_goi_quai.py`, khai báo `game/view/quai_moi.js`.

| Vai | Quái | Loại trong code | Dáng đi | Trạng thái |
|---|---|---|---|---|
| Bầy đông, yếu | Người Giấy | `giaynhan` | giật cục | đã vào game |
| Trâu, áp sát | Cương Thi | `cuongthi` | NHẢY cà tưng, chỉ tiến khi trên không | đã vào game |
| Húc thẳng, có giáp | Ván Quan Tài | `can` | nhảy nặng | chờ 12 khung, tạm rút khỏi map 1 |
| Đếm ngược rồi nổ | Vại Ma | `hoa` | lắc lư | đã vào game: áp sát 120 px thì đếm 5 giây, nổ bán kính 125, 42 sát thương (TẠM) |
| Bắn xa 1 | Ma Nữ | `manu` | lướt | AI đã vào game, hình tạm, chờ 12 khung |
| Bắn xa 2, chùm 3 | Đèn Lồng Ma | `denma` | lướt | AI đã vào game, hình tạm; mẫu cần đổi vì giống Vại Ma |
| Trâu, nện chuông trước mặt | Kẻ Dắt Xác | `datxac` | lê bước | đã vào game, từ ải 2 |
| Tinh Anh | một con trong bầy hóa mạnh | `elite` → `taPool` | theo con gốc | đã vào game |
| Thủ Lĩnh | Thủ Lĩnh Âm Binh (nón lá, cầm thương, cờ đỏ; chủ game chốt 31/12, lấy từ quái cũ) | `tacvuong` | đi bộ | đã vào game, 12 khung mới (khăn quàng rách, nón lá, thương), mắt đỏ, 3 đòn thương |
| Trùm ải 5 | Huyết Thi Vương (chủ game chốt) | `boss` | | tên đã đổi, hình còn là Ngưu Ma Vương cũ, chờ hình mới |

Dáng đi: khai báo `ET[loại].nhip`, công thức một chỗ ở `KT.nhipDi` (`game/core/ai.js`), dùng chung cho tốc độ và hình (`dangDi` trong `index.html`). Quái mới PHẢI chọn dáng đi; linh hồn thì `luot`.
Khung di chuyển của Cương Thi có tư thế nhảy vẽ sẵn: ráp vào thì chọn khung theo pha `u`, chỉ để code lo độ cao.

Mầm Cây Đội Nón: để dành cho map khác. Địa Ngục Khuyển `toc`: gỡ khỏi map 1 khi đủ bộ.

## Tinh Anh (chủ game 31/12: nâng cấp từ quái trong bầy)
To hơn 1,25 lần, viền đỏ, sát khí đỏ, máu và giáp cỡ Tinh Anh. Khai báo `ET[loại].ta`, luật ở `core/ai.js` (`taNang`, `taChieu`, `taChet`). Mọi số TẠM. Vại Ma không hóa Tinh Anh.
- Cương Thi Trăm Năm: nhảy cao đè xuống chỗ người chơi. Hình Nhân Thế Mạng: chết tách 3 con. Kẻ Dẫn Thi: rung chuông gọi 2 cương thi. Oán Nữ: bắn 3 tia. Đèn Dẫn Hồn: bắn 7 tia. Quan Tài Ngàn Cân: chết thì 2 cương thi chui ra.
- Quái phụ do Tinh Anh sinh ra không tính vào số phải diệt, gần như không rơi đồ.
Quái đã có hình mới thì hình cũ gỡ hẳn khỏi game (đã gỡ Ma Trơi, Quỷ Sai).

## Thang độ ngầu (chủ game 31/12)
Quái thường < Tinh Anh < Thủ Lĩnh (chỉ nhỉnh hơn quái thường một chút, vẫn cùng dáng) << Trùm. Chi tiết hoành tráng nhất, cỡ lớn nhất, màu riêng để dành cho Huyết Thi Vương.
Chiều cao từng con: `cong_cu/claude/phuc_ma/bang_cao.json` (mỗi con một chiều cao riêng).

## Đòn của Thủ Lĩnh Âm Binh (số TẠM, `thuLinhDanh` trong `core/ai.js`)
- Đâm thẳng: báo 0,75 giây. Lao thương: người chơi ở xa 195–340 px, báo 0,85 giây rồi lao tới. Ba nhát xòe: khi dưới nửa máu, ba vệt lần lượt 0,70 / 0,95 / 1,20 giây.
- Vệt đâm: hàng 4 của `vfx_quai.webp`, vẽ ở `QM.veVfx`. Choáng thì ngắt được cú lao.

## Tầm đánh từng quái (chủ game 31/12: không áp sát gây rối mắt; ra khỏi tầm thì dí theo)
Khai báo `ET[loại].tam` (khoảng cách ra đòn) và `ET[loại].kc` (khoảng cách gần nhất được đứng), px, số TẠM. Tinh Anh x1,2. Quái mới BẮT BUỘC có `kc`.
| Quái | Ra đòn | Đứng gần nhất |
|---|---|---|
| Người Giấy | 62 | 52 |
| Cương Thi | 70 | 58 |
| Vại Ma | nổ 125 | 60 |
| Kẻ Dắt Xác | nện khi còn 108 | 76 |
| Thủ Lĩnh | 195, lao 340 | 92 |
| Ma Nữ, Đèn Lồng | bắn xa | 105 |
Luật ở `core/ai.js`: `theoHong` (dí tới hai bên hông), `giuKC` (đẩy lùi êm khi quá sát, đứng dưới chân thì trượt sang hông).

## Báo đòn (chủ game 31/12)
Chỉ Thủ Lĩnh, kẻ canh tầng và trùm hiện vùng tấn công đỏ. Quái thường và Tinh Anh không vẽ vùng: đọc đòn qua tư thế lấy đà (Kẻ Dắt Xác giơ chuông, Vại Ma có số đếm trên đầu). Luật ở `hazHien` trong `index.html`.
