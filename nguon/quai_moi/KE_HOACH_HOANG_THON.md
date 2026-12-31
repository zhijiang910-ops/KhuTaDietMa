# Bộ quái Hoang Thôn (Remake 2.0) · bản 2, 31/12
Thứ tự chủ game chốt: (1) quái map 1, (2) thay map, (3) skill Q F C V, (4) icon skill.
Chủ game 31/12: phải có quái tầm xa (1-2 con) và phải giữ quái nhận diện phương Đông (ví dụ cương thi). Đừng thay bằng quái lạ không ai nhận ra.
Vẽ khung bằng Gemini, đóng gói `cong_cu/claude/phuc_ma/dong_goi_quai.py`, khai báo `game/view/quai_moi.js`.

| Vai | Quái | Loại trong code | Dáng đi | Trạng thái |
|---|---|---|---|---|
| Bầy đông, yếu | Người Giấy | `giaynhan` | giật cục | mẫu ĐÃ CHỐT, chờ 12 khung (đang dùng hình cũ) |
| Trâu, áp sát | Cương Thi | `cuongthi` | NHẢY cà tưng, chỉ tiến khi trên không | mẫu ĐÃ CHỐT, chờ 12 khung (đang dùng hình cũ) |
| Húc thẳng, có giáp | Ván Quan Tài | `can` | nhảy nặng | chờ 12 khung |
| Đếm ngược rồi nổ | Vại Ma | `hoa` | lắc lư | đã vào game: áp sát 120 px thì đếm 5 giây, nổ bán kính 125, 42 sát thương (TẠM) |
| Bắn xa 1 | Ma Nữ | `manu` | lướt | AI đã vào game, hình tạm, chờ 12 khung |
| Bắn xa 2, chùm 3 | Đèn Lồng Ma | `denma` | lướt | AI đã vào game, hình tạm; mẫu cần đổi vì giống Vại Ma |
| Tinh Anh, nện đất | Kẻ Dắt Xác (cầm chuông) | `elite` | lê bước | đã vào game |
| Trùm ải 5 | Huyết Thi Vương | boss | | làm cùng map |

Dáng đi: khai báo `ET[loại].nhip`, công thức một chỗ ở `KT.nhipDi` (`game/core/ai.js`), dùng chung cho tốc độ và hình (`dangDi` trong `index.html`). Quái mới PHẢI chọn dáng đi; linh hồn thì `luot`.
Khung di chuyển của Cương Thi có tư thế nhảy vẽ sẵn: ráp vào thì chọn khung theo pha `u`, chỉ để code lo độ cao.

Mầm Cây Đội Nón: để dành cho map khác. Địa Ngục Khuyển `toc`: gỡ khỏi map 1 khi đủ bộ.
