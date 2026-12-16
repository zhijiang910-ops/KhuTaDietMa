# QA SUMMARY REPORT — KTDM MAO SƠN SKILL F (RUNTIME R50)

- **Trạng thái:** `APPROVED FOR RUNTIME INTEGRATION` (chưa `FINAL LOCKED` — chờ nghiệm thu gameplay & benchmark iPhone).
- **Xác minh Checksum:** 100% ảnh nhân vật (`5 PNG + spritesheet`), `6 spritesheet VFX R50` và `2 Icon F` khớp SHA-256 tuyệt đối với gói `KTDM_MAOSON_F_EAST_CLAUDE_HANDOVER_FINAL.zip` (không nén lossy, không resize, không đổi pixel).
- **Cấu hình đã chốt:**
  - Nhân vật: TEST 02 (`256×256`, 25 màu Master, `root_anchor = (129, 235)`, `socket = (218, 93)`, `120 px` Nearest Neighbor).
  - Timing A: `600 ms` (`100/120/150/110/120 ms`), xuất phù tại `370 ms`, VFX chạy độc lập.
  - VFX: Bộ `R50` (tổng VRAM lý thuyết `12.26 MB`, giảm `75.0%` so với `SOURCE 49.03 MB`), **Linh Ấn `A06` = `75%` (`33 px`)** (che thân quái `18.1%`, che mặt `0%`, đọc rõ ở 25 quái + Q/F đồng thời + Boss cảnh báo sát thương trên cả `956×440` và `550×278`).
