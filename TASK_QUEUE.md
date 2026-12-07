# TASK_QUEUE.md · phân công nhiệm vụ
Đăng ký trước khi làm (Task ID, phụ trách, phạm vi file/hàm). Trạng thái: TODO · DOING · BLOCKED · DONE. Nhánh chung `claude/youthful-fermat-6hovsq` → fast-forward `main`. Quy tắc: `AI_RULES.md`.

| ID | Nhiệm vụ | Phụ trách | Phạm vi | Trạng thái | Commit / test / bước tiếp |
|---|---|---|---|---|---|
| DS-1 | Dị Sự Huyết Quan prototype (H1–H10) | Claude phiên Dị Sự | `game/index.html` khối `06/12 EVENT ENGINE · DỊ SỰ` (diStore, diRun, diStart, diResume, diRand, hqOpen, evGrant), `saveCP`/`resumeCP`/`newRun` (rid) | DOING → nghiệm thu | test `cong_cu/claude/test30/disu_reload.js`, `disu_huyetquan.js`, `disu_engine.js`; chờ chủ game chơi thử |
| DS-2 | 4 Dị Sự còn lại | chưa giao | khối Dị Sự | BLOCKED | chờ DS-1 đạt |
| DS-3 | Dị Sự ải Boss; sprite Huyết Quan riêng | chưa giao | | TODO (backlog) | |
| P0 | Chỉ số / trang bị (S0–S3) | Claude phiên P0 | công thức chiến đấu, chỉ số, trang bị | DOING (S0–S3 DONE 07/12, migration BẬT) | S4 phối hợp Prompt 07 (Combat Lab), S6 phối hợp Prompt 03, S5 Alpha; Prompt 02 EQUIPMENT_DESIGN.md chờ nội dung prompt |
| BAL | Cân bằng số liệu toàn game | chưa giao | | TODO | làm tập trung sau |
| ART-QUAI | Đồng bộ Idle bộ quái bằng PixelLab | Codex | Gói bàn giao 51 mục; ưu tiên `quai_04_vong_hon`, `quai_06_oanhon_xa`, `quai_12_quy_bun`; xuất bản ứng viên riêng | BLOCKED | Đã đăng nhập; Vong Hồn thử 2 lượt Pixen chưa đạt; chỉnh mặt nạ cần Pixelorama có WebGL 2. Xem mục ART-QUAI trong `TIEN_TRIEN.md`. |
