# CLAUDE INTEGRATION GUIDE — MAO SƠN SKILL Q EAST V2.8

- **Trạng thái**: `OWNER_APPROVED_FOR_CLAUDE_INTEGRATION`
- **Quyết định chốt của chủ game**:
  1. **Character Animation**: Skill Q East V2.8 (5 frames, `256×256` RGBA, `root_anchor = (129, 235)`, runtime `120 px` Nearest Neighbor).
  2. **Timing chính thức**: **Timing A — `540 ms`** (`Q-F01: 90 ms`, `Q-F02: 100 ms`, `Q-F03: 130 ms`, `Q-F04: 110 ms`, `Q-F05: 110 ms`).
  3. **Pháp trận tiến hóa theo Thẻ Tu Luyện**: **Scale `100% → 140%`** (`1 kiếm: 1.00`, `2 kiếm: 1.10`, `3 kiếm: 1.20`, `4 kiếm: 1.30`, `5 kiếm: 1.40`), tái sử dụng duy nhất 1 texture `q_optA_m1_summon_ring_512.png`.

## 1. Cấu trúc tệp bàn giao
- `01_CHARACTER_Q_EAST_V2_8/`: 5 PNG nguồn `Q-F01..Q-F05`, spritesheet `huyen_mac_q_east_v2_8_spritesheet.png` (`1280×256`), và Master Idle đối chiếu.
- `02_WEAPON_DAO_MOC_KIEM/`: `dao_moc_kiem_v1_master_112x31.png`.
- `03_VFX_Q_V1_3_ABAA/`: Đủ 4 lớp VFX V1.3 (`m1_summon_ring`, `m2_sword_gather`, `m3_flying_sword_wake`, `m4_pierce_impact`).
- `04_ICON_SKILL_Q/`: `icon_q_concept01_thanh_dong_pha_khi_512.png`.
- `05_CONFIG_JSON/maoson_q_east_v2_8_runtime_config.json`: File cấu hình duy nhất khóa toàn bộ timing, scale pháp trận, socket tay phải đo thực tế, pivot VFX/vũ khí và thứ tự render lớp.
- `06_REFERENCE_PREVIEWS/`: GIF/MP4 mẫu chuẩn Timing A (`1 / 3 / 5` kiếm) và 2 bảng đối chiếu độ sắc nét / scale pháp trận.

## 2. Yêu cầu kỹ thuật bắt buộc khi tích hợp
1. **Tách độc lập state nhân vật và entity phi kiếm**:
   - Nhân vật phát `Q-F01..Q-F05` trong `540 ms`, sau đó **lập tức trả quyền điều khiển** về `Idle` hoặc `Run` tại `540 ms`. Không khóa nhân vật đứng chờ kiếm bay về.
   - Phi kiếm là projectile entity độc lập: xuất hiện từ tâm pháp trận (`~68–235 ms`), tụ lực trong `F03`, **chỉ phóng sau khi vào `Q-F04`** (`320–340 ms`).
2. **Đồng bộ spawn sát thương & hitbox**:
   - Giữ nguyên tốc độ bay, tầm đánh và sát thương gameplay hiện có; không thay đổi hitbox theo scale pháp trận (`1.00 → 1.40` chỉ là visual scale).
   - Nếu logic cũ đang spawn projectile ngay tại `t = 0 ms`, đồng bộ lại mốc spawn sang đầu `Q-F04` (`320–340 ms`) để khớp hình ảnh phát Kiếm Chỉ.
3. **Quỹ đạo xuyên mục tiêu & hồi kiếm**:
   - Impact `m4_pierce_impact` chỉ kích hoạt ở chiều đâm tới khi mũi kiếm tiếp xúc mục tiêu (giới hạn alpha chồng lớp khi 3–5 kiếm); **tuyệt đối không tạo impact ở chiều thu hồi**.
   - Khi hồi kiếm, nội suy đường cong Bezier cao trên đỉnh đầu (đảm bảo toàn bộ chiều dài thanh kiếm `72 px` không xuyên đầu/tóc/tay/thân) và bám động theo `player.pos + back_sword_socket` nếu người chơi đã di chuyển sau `F05`.
4. **Render độ sắc nét `120 px` Nearest Neighbor**:
   - Bật `ctx.imageSmoothingEnabled = false` riêng cho lớp nhân vật, quái và Đào Mộc Kiếm; vẽ ở tọa độ pixel nguyên (`Math.round`). Không áp filter làm mờ toàn cục lên map, VFX hoặc HUD.
