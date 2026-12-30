# Bộ quái Hoang Thôn (Remake 2.0)
Thứ tự chủ game chốt 30/12: (1) đủ 4-6 quái cho 1 map, (2) thay map, (3) skill Q F C V, (4) icon skill.
Chỉ thay HÌNH của loại có sẵn, giữ chỉ số và cách đánh. Vẽ khung bằng Gemini, đóng gói `cong_cu/claude/phuc_ma/dong_goi_quai.py`, khai báo `game/view/quai_moi.js`.

| Quái mới | Thay | Vai | Cao trong game | Trạng thái |
|---|---|---|---|---|
| Vại Ma | Ma Trơi `hoa` | lao tới nổ | 84 | ĐÃ VÀO GAME, chờ duyệt |
| Mầm Cây Đội Nón | Vong Hồn `tieu` | đông, yếu, áp sát | 72 | chờ 12 khung (`MAM_CAY_DOI_NON_mau.png`) |
| Xác Đeo Chuông | Tiểu Cương Thi `cuongthi` | trâu hơn, nện chuông | 96 | ĐÃ VÀO GAME, chờ duyệt |
| Ván Quan Tài | Âm Binh `can` | có giáp, húc thẳng | 98 | chờ 12 khung (`VAN_QUAN_TAI_mau.png`) |
| (chưa có) | Địa Ngục Khuyển `toc` | nhanh, lao vút | ~70 | chờ ý tưởng |
| (chưa có) | Quỷ Sai `elite` | Tinh Anh, nện đất | ~112 | chờ ý tưởng |

Trát Chỉ (`giaynhan`) và Đăng Lung (`danglung`) còn hình cũ: đề xuất gỡ khỏi map này khi đủ bộ, CẦN chủ game duyệt vì đổi thành phần quái. Trùm Huyết Thi Vương làm cùng lúc thay map.

## Kiểm trong game 30/12
Map 1 chạy thật: 6 quái thường (tieu, cuongthi, giaynhan, hoa, can, toc) + Tinh Anh `elite` + trùm Huyết Thi Vương = 8. `danglung` nằm trong bảng nhưng chưa có loại quái này nên game tự bỏ. Đã đổi hình: `hoa`, `cuongthi` (2/8).
