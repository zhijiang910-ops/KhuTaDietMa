# KTDM — Hướng Dẫn Tích Hợp Trấn Tà Lệnh Cho Claude (Final Production V2)

## 1. Phân định trạng thái bàn giao
- **Hoàn thành mỹ thuật**: ĐẠT (Hắc Ngọc Giản, Bát Quái tròn đồng cổ, Cổ Ấn Vuông `鎮魔 敕邪`, Cổ Họa hòa sương, Avatar Master V4, Combat HUD V2, mộc `敕成`).
- **Hoàn thành animation demo**: ĐẠT (Continuous Shared Element Transition thu giản, khai giản tách trục không kéo giãn kim loại, sprite pool thật, state machine).
- **Sẵn sàng tích hợp**: ĐẠT.
- **Nghiệm thu runtime**: CHƯA — Claude bắt buộc đo FPS thực tế trong game và kiểm tra trên thiết bị mục tiêu (bao gồm Safari/iPhone thật) sau khi tích hợp.

## 2. Asset nào ĐƯỢC DÙNG và KHÔNG ĐƯỢC DÙNG
- **Dùng runtime**:
  - `assets/runtime_2x/` và `assets/runtime_1x/`:
    - `intro_nghi_thuc_linh_lenh/` (`01a_thanh_truc_tren.png`, `01b_thanh_truc_duoi.png`, `01c_than_hac_ngoc_gian.png`, `02_tieu_de_thu_phap_tran_ta_lenh.png`, `03_tranh_map01_hoang_thon_ngoai_vi.png`, `04_co_an_vuong_ban_phap_lenh.png`, `05_huy_hieu_bat_quai_tron.png`, `06_mask_co_hoa_12maps.png`).
    - `combat_hud/` và `reward_fx/`.
  - Avatar V4: Dùng trực tiếp bộ Master V4 đã khóa trong repo game (`assets/avatar_v4_ref/` trong gói này chỉ dùng làm mẫu kiểm thử demo).
- **KHÔNG dùng runtime**:
  - `assets/legacy_unused_runtime/` (bản V1 có khung nhiệm vụ trong pháp lệnh, nút chữ nhật và ấn bát giác cũ).
  - `assets/runtime_*/intro_nghi_thuc_linh_lenh/03b_tranh_map02_hoang_thon_noi_vi_placeholder.png` (chỉ là placeholder demo cho Map 02 Nội Vi).
  - Các file video MP4 trong `qa_evidence/videos/` chỉ để kiểm định trực quan, **tuyệt đối không dùng video/GIF làm animation runtime**.

## 3. Quy tắc tích hợp bắt buộc
1. **Không sao chép dữ liệu giả từ demo**: Nối trực tiếp hệ thống nhiệm vụ, tiền tệ, Linh Hồn, EXP và save thật của game. Không tự cộng EXP nếu nhiệm vụ thật không có EXP.
2. **Tách dữ liệu thưởng khỏi animation**:
   - Đánh dấu nhiệm vụ đang xử lý/đã nhận ngay lập tức để chống kích hoạt trùng.
   - Ghi nhận dữ liệu thưởng vào state/save thật độc lập với animation; animation chỉ nội suy số hiển thị trên HUD.
3. **Continuous Shared Element Transition**:
   - Tách riêng 4 bộ phận (`trục trên`, `trục dưới`, `thân giản`, `huy hiệu Bát Quái tròn`) trong container độc lập với backdrop mờ.
   - Lấy tọa độ thực tế (`getBoundingClientRect()` hoặc layout bounds của engine) cho cả điểm đầu, điểm đích `#ttl-dock` và vị trí huy hiệu bên trái thanh HUD.
   - Không dùng `scaleY` nén toàn bộ composite; giữ tỷ lệ 1:1 hình tròn cho Bát Quái ở mọi frame.
4. **Sprite Pool & Lifecycle**:
   - Pre-allocate pool sprite bay thưởng (tối đa 24 sprite + 6 float text), chỉ chạy loop khi có particle hoạt động.
   - Hủy toàn bộ timer/rAF khi chuyển cảnh, reset hoặc resize viewport.
5. **Điểm cần đối chiếu hệ thống thật & trình chủ game trước khi chốt logic gameplay**:
   - Nghi thức chỉ hiện lần đầu vào map hay mỗi lần vào ải?
   - Cơ chế mở lại xem pháp lệnh khi đang chiến đấu có cho phép không?
   - Có Pause gameplay trong lúc đọc pháp lệnh không?
   - Thời điểm bắt đầu sinh quái / combat (trước hay sau khi chạm « Chạm để lĩnh lệnh »)?

## 4. Bộ asset Khung Tên Nhân Vật, Thanh EXP & Huy Hiệu Cấp Độ (`avatar_hud/`)
- Đã đóng gói đủ 6 layer trống (không bake chữ/số) tại `assets/runtime_2x/avatar_hud/` và `assets/runtime_1x/avatar_hud/`:
  - `01_khung_bang_ten_exp_huyen_thiet.png`: Khung bảng tên & rãnh EXP chạm khắc đồng cổ.
  - `02_thanh_exp_nen.png`, `03_thanh_exp_fill.png`: Nền & fill ống EXP vàng đồng cổ.
  - `04_huy_hieu_cap_do.png`: Huy hiệu cấp độ lục giác đồng cổ trống (1–180).
  - `05_khung_buff.png`, `06_khung_debuff.png`: Khung ô Buff vuông đồng cổ & Debuff tròn chu sa.
