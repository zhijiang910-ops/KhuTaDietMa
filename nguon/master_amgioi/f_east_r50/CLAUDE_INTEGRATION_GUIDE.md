# CLAUDE INTEGRATION GUIDE — KTDM MAO SƠN SKILL F (RUNTIME R50)

- **Gói bàn giao:** `KTDM_MAOSON_F_EAST_RUNTIME_R50.zip` (tách trực tiếp từ `KTDM_MAOSON_F_EAST_CLAUDE_HANDOVER_FINAL.zip`, đủ 100% tài nguyên tích hợp mà không cần gói BACKUP hay QA REVIEW).
- **Trạng thái:** `APPROVED FOR RUNTIME INTEGRATION`
- **Lưu ý khóa:** **CHƯA đánh dấu `FINAL LOCKED`** cho đến khi chủ game nghiệm thu gameplay thực tế và benchmark hiệu năng trên iPhone.

## 1. Tài nguyên trong gói (100% khớp SHA-256 với gói FINAL gốc)
- **Nhân vật (`01_CHARACTER_F_EAST_TEST02/`):**
  - 5 frame `F01.png`–`F05.png` (`256×256` RGBA, `root_anchor = (129, 235)`) và spritesheet `huyen_mac_f_east_test02_spritesheet_1280x256.png`.
  - Hiển thị runtime **`120 px`** bằng **`Nearest Neighbor`** (`157×157`, `runtime_anchor = (79, 144)`).
  - **Cấm** sửa pixel, nén lossy, resize hoặc đổi filtering của nhân vật.
- **6 Spritesheet VFX Runtime `R50` (`02_VFX_R50_SPRITESHEETS/`):**
  - `a01_8f_256x256_r50_spritesheet.png` (`8f`, `256×256`, pivot `(128, 128)`, `12 FPS`, display `58 px`)
  - `a02_8f_256x256_r50_spritesheet.png` (`8f`, `256×256`, pivot `(128, 128)`, `12 FPS`, display `48 px`)
  - `a03_6f_256x256_r50_spritesheet.png` (`6f`, `256×256`, pivot `(128, 128)`, `12 FPS`, display `44 px`)
  - `a04_8f_320x180_r50_spritesheet.png` (`8f`, `320×180`, pivot `(295, 90)`, `14 FPS`, display `72 px`)
  - `a05_12f_256x256_r50_spritesheet.png` (`12f`, `256×256`, pivot `(128, 128)`, `16 FPS`, display `64 px`)
  - `a06_8f_256x256_r50_spritesheet.png` (`8f`, `256×256`, pivot `(128, 128)`, `10 FPS`, **display `75% = 33 px`**)
- **Icon Skill F (`03_ICON_SKILL_F/`):** `07_icon_f_tam_thanh_linh_phu_512.png` & `07b_icon_f_tam_thanh_linh_phu_circular_transparent_512.png`.
- **Cấu hình (`04_CONFIG_JSON/`):** `skill_f_tam_thanh_linh_phu_runtime_config.json` và `timeline_socket_pivot.json`.

## 2. Quy tắc tích hợp bắt buộc
- **Timing A — `600 ms`:** `[100, 120, 150, 110, 120] ms` (`F01→F05`), trả điều khiển tại `600 ms`.
- **Xuất phù:** Tại **`370 ms`** (đầu `F04`), từ socket nguồn `(218, 93)` (runtime `120 px`: `(134.2, 57.2)`).
- **Tách timeline:** 3 lá Hoàng Phù (`A03 + A04`), va chạm (`A05`) và Linh Ấn (`A06`, `33 px`) chạy độc lập với trạng thái nhân vật.
- **Không thay đổi gameplay:** Giữ nguyên sát thương, MP, cooldown, hitbox, tầm đánh và thời gian tồn tại hiện hành.
