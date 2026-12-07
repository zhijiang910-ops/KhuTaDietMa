# Master tạo hình quái · Khử Tà Diệt Ma

Chuẩn duyệt asset của ART-QUAI. Quy tắc chung tại [AI_RULES.md](AI_RULES.md), tình trạng tại [TIEN_TRIEN.md](TIEN_TRIEN.md). Nguồn kiểm tra là ZIP bàn giao 51 mục, atlas snapshot `ce6d741`. Đọc `DOC-TRUOC.md`, `DANH-SACH-VA-SO-DO.csv` và metadata từng atlas trong ZIP.

## Phong cách và nhận diện

- Pixel art top-down 3/4, linh dị phương Đông, âm giới, đạo thuật trừ tà. Tránh tạo hình tu tiên, anime và chibi.
- Viền đen 1 px tại độ phân giải gốc. Màu trầm, xỉn, ma mị, điểm nhấn riêng từng quái. Đổ bóng bằng cụm pixel rõ, hướng sáng theo Master.
- Loại gradient mượt, anti-aliasing, dither, nhòe và vỡ nét. Sprite nguồn có nền alpha, không gắn aura, VFX, bóng nền hoặc trang trí thừa.
- Giữ trang phục, vũ khí và nét nhận diện. Mỗi quái có mặt và dáng riêng. Thủ Lĩnh cần khác biệt về hình khối và chi tiết. Boss cần silhouette riêng, có phong phạm, nhìn ra trong trận.
- Đặt Idle lên map âm giới thực tế để kiểm độ tương phản, nhất là tóc, viền tối, tay và vũ khí.

## Tỷ lệ

Main A cao 104 px, tương ứng 1,70 m. Ảnh trong ZIP `tham-chieu/main-a-104px-ao-diu.png`, canvas 128 × 128, bbox alpha (48, 14, 86, 118).

| Nhóm | Chiều cao tham khảo |
|---|---:|
| Quái nhỏ | 48–73 px |
| Quái thường hình người | 75–90 px |
| Yêu quái lớn | 95–110 px |
| Thủ Lĩnh | 100–125 px |
| Mini Boss | 120–140 px |
| Boss | 140–170 px |
| Đại Boss | 170–200 px |

Đầu hình người khoảng 20–26 × 23–28 px. Đầu hình thú khoảng 28–38 × 24–30 px. Linh hoạt với quái dị dạng, người giấy, trẻ nhỏ, ma trơi và thú. Đo thân riêng, đo toàn Idle gồm mũ, tóc, sừng, vũ khí riêng. Đo đầu từ đỉnh sọ tới cằm, bỏ tóc, mũ, sừng và vật trang trí.

Ưu tiên chỉnh cục bộ đầu, vai, thân, tay hoặc chân. Giữ phần đã đẹp và tránh thu toàn sprite để sửa đầu. Dải trên dùng để thiết kế hình. Khi tích hợp, kiểm chiều cao Idle/Run đã áp scale game bằng `python3 cong_cu/claude/size_check.py`, theo phân loại và ngưỡng kiểm trong repo.

## Thứ tự xử lý

| Hạng mục | ID | Kiểm tra |
|---|---|---|
| Vong Hồn Áo Trắng | `quai_04_vong_hon` | Sửa đầu và tỷ lệ trước. Giữ tóc, áo và dáng hồn. |
| Khô Cốt Cung Thủ | `quai_06_oanhon_xa` | So đầu, thân, bàn tay và độ rõ của cung. |
| Quỷ Bùn | `quai_12_quy_bun` | So đầu và tỷ lệ thân. So silhouette với Thủ Lĩnh `linh_12_quy_bun`. |
| Dạ Xoa Xích Quỷ | `linh_09_da_xoa` | So chiều cao và thân hình với Main và cùng cấp. |
| Thực Nhân Cốt Yêu | `linh_21_cot_tinh`, đối chiếu `quai_21_cot_tinh` | So chiều cao và thân hình của hai cấp. |
| Quỷ Sai | `cap_quysai` | So chiều cao và thân hình. |
| Ngưu Ma Vương | `cap_nguumavuong` | So chiều cao và thân hình. |
| Ma Khuyển Vương | `cap_langvuong` | So thân hình và silhouette với Huyền Lang Yêu. |
| Quái Liêm Hồn Sứ | `liem-hon-su` và `cap_quailiem` | So Idle mới với atlas cũ trên cùng nền và cỡ. |

Giữ asset đã đạt. Với mỗi con, so bản gốc, ứng viên, Main A và quái cùng loại ở cỡ 1×, ở phóng 5× nearest-neighbor và trên map thực tế. Chỉ chọn ứng viên khi đẹp hơn, đồng bộ hơn và giữ được đặc trưng. Giữ bản gốc nếu ứng viên kém hơn.

## PixelLab và animation

1. Kiểm bộ ảnh có sẵn và Master trước khi dùng lượt. Chọn một Idle thử nghiệm, ưu tiên sửa vùng cần chỉnh trên ảnh hiện có.
2. Trước mỗi lần tạo, kiểm chế độ, vùng chỉnh, ảnh tham chiếu, góc nhìn, hướng, canvas, alpha và chi phí dự kiến. Ghi lượt thực tế. Mở rộng sang con khác sau khi Idle thử đạt. Sau một lần trượt, xem lỗi trước khi đổi thông số. Sau hai lần trượt cùng mục tiêu, xác định nguyên nhân và đổi phương pháp trước lượt tiếp theo. Việc mua credit hoặc nâng gói do chủ game quyết định.
3. Chỉ dựng animation sau khi Idle đạt. Kiểm đầu, thân, chi, mặt, áo, vũ khí, bảng màu và góc nhìn qua từng khung. Phát lặp để bắt trượt chân, nhảy neo, lệch tâm, nhấp nháy màu và lỗi đổi hướng. Giữ số khung, thứ tự và tốc độ phát theo cấu hình hiện hành. Giữ hitbox, tốc độ di chuyển và cơ chế chiến đấu.
4. Xuất PNG alpha ở độ phân giải gốc. Dùng canvas 192 × 192 chỉ với nhóm theo chuẩn này. Boss và atlas đặc biệt theo cấu hình riêng. Kiểm phần chi và vũ khí không bị cắt, neo khớp nguồn. Lưu bản gốc, ứng viên và bản đạt ở đường dẫn riêng. Kiểm tích hợp trước khi thay asset hoạt động.

## Ghi tiến độ

Ghi trong bảng ART-QUAI tại `TIEN_TRIEN.md`: ID, kích thước canvas/thân/tổng thể/đầu khi đo được, tham chiếu, chế độ và thông số PixelLab đã chạy thành công, kết quả Idle và animation, lượt đã dùng, đường dẫn bản gốc/ứng viên/bản đạt. Cập nhật trạng thái sau mỗi mốc nghiệm thu.

**Trạng thái** · Chưa xử lý → Đang chỉnh Idle → Idle đạt → Đang dựng animation → Animation đạt → Sẵn sàng tích hợp → Đã tích hợp.
