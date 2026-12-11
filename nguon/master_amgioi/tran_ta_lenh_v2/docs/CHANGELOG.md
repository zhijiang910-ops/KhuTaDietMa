# CHANGELOG — KTDM Trấn Tà Lệnh Final Production Pack V2

## V2.0.0 — Final Production Fix & QA
- **Continuous Shared Element Transition (`closeIntroToHud`)**: Loại bỏ hoàn toàn `scaleY(0.14)`, fade-out nguyên tấm và cắt đứt overlay. Tách 4 lớp cấu trúc (`01a_thanh_truc_tren`, `01b_thanh_truc_duoi`, `01c_than_hac_ngoc_gian`, `05_huy_hieu_bat_quai_tron`) trong container độc lập `#edict-actor` để vừa thu nhỏ, vừa bay theo quỹ đạo cong và khớp từng pixel vào thanh Trấn Tà Lệnh nhỏ dưới Avatar, sau đó mới mở dòng nhiệm vụ.
- **Khai giản (`openIntro`)**: Thay `scaleY(0.16)` bằng tách hai trục đồng cổ + mở `clip-path` thân giản; giữ Bát Quái tròn 1:1 và chi tiết kim loại không biến dạng.
- **State Machine & Lifecycle**: Áp dụng `IDLE → OPENING → READING → MORPHING → DOCKED` + `TimerRegistry` + `sessionId`. Reset và đổi viewport giữa animation hủy sạch timer/rAF/particle mà không lệch state.
- **Logic thưởng & Sprite Pool thật**: Khóa nhiệm vụ ngay khi kích hoạt (`pending → processing → done`), tách dữ liệu thưởng gốc khỏi hiển thị, hỗ trợ Tiền + Linh Hồn + EXP có điều kiện (chỉ bay EXP khi nhiệm vụ có `expRew > 0`), pre-allocate pool 24 sprite + 6 nhãn nổi, dừng vòng lặp rAF khi không còn hiệu ứng.
- **Cấu hình động theo Map & 6 Avatar V4**: Đồng bộ địa danh, tranh Cổ Họa, cốt truyện và pháp lệnh theo map (ghi rõ placeholder cho Nội Vi); bổ sung đủ 6 Avatar Master V4 và bộ test tên dài tiếng Việt / Lv.1 / Lv.180 / EXP 0%–100%.
- **Đồng bộ tài liệu & tách Legacy**: Gỡ bỏ `tasks_box` và thông số cũ khỏi `layout_spec.json` / `motion_spec.json`, thêm `manifest.json`, tách asset V1 sang `assets/legacy_unused_runtime/`.
