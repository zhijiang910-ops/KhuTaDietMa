# TASK_QUEUE.md · phân công nhiệm vụ
Đăng ký trước khi làm (Task ID, phụ trách, phạm vi file/hàm). Trạng thái: TODO · DOING · BLOCKED · DONE. Nhánh chung `claude/youthful-fermat-6hovsq` → fast-forward `main`. Quy tắc: `AI_RULES.md`.

| ID | Nhiệm vụ | Phụ trách | Phạm vi | Trạng thái | Commit / test / bước tiếp |
|---|---|---|---|---|---|
| DS-1 | Dị Sự Huyết Quan prototype (H1–H10) · nghiệm thu 07/12 | Claude phiên Dị Sự | `game/index.html` khối `06/12 EVENT ENGINE · DỊ SỰ` (diStore, diRun, diStart, diResume, diRand, hqOpen, evGrant), `saveCP`/`resumeCP`/`newRun` (rid) | DONE | test `cong_cu/claude/test30/disu_reload.js`, `disu_huyetquan.js`, `disu_engine.js`; chờ chủ game chơi thử |
| DS-2 | 4 Dị Sự còn lại (Tân Nương, Âm Binh, Đả Tường, Quỷ Thị) | Claude phiên Dị Sự | khối `06/12 EVENT ENGINE · DỊ SỰ` (+ khối `07/12 · 4 DỊ SỰ`), 1 dòng `hurtPlayer`/tốc chạy/`coinDrop` cho Dị Khí | DONE (chờ chủ game chơi thử) | test `test30/disu_all.js` 24/24; bước tiếp: chủ game chơi thử, sau đó cân bằng (BAL) / DS-3 |
| DS-4 | Dị Sự 2 lớp (chặng 5 ải, 24%), 1/lượt, thưởng chính, hook Dị Sự Lục | Claude phiên Dị Sự | khối `06/12 EVENT ENGINE` (`diDeck`, `diElig`, `diDeckClear`, `diLog`, `DISU_CFG.loot`), 1 dòng `finishWave` | DONE 07/12 · test `disu_spawn.js` | Hỉ Khí +12 May mắn chờ P0; đồ độc quyền chưa có chỉ số riêng |
| DS-5 | Điều kiện kích hoạt tự nhiên từng Dị Sự, truy Âm Binh +24, cột Đả Tường, `diLibView` | Claude phiên Dị Sự | khối `06/12 EVENT ENGINE` (`diTrack`, `diDueTick`, `diSpawnTry`, `diLibView`, `dtShuffle`) + test `disu_*` | DONE 07/12 | `RANDOM_HORROR_EVENTS.md` mục 18 |
| DS-3 | Dị Sự ải Boss; sprite Huyết Quan riêng | chưa giao | | TODO (backlog) | |
| P0 | Chỉ số / trang bị (S0–S3) | Claude phiên P0 | công thức chiến đấu, chỉ số, trang bị | DOING (S0–S3 DONE 07/12, migration BẬT) | S4 phối hợp Prompt 07 (Combat Lab), S6 phối hợp Prompt 03, S5 Alpha; Prompt 02 EQUIPMENT_DESIGN.md chờ nội dung prompt |
| BAL | Cân bằng số liệu toàn game | chưa giao | | TODO | làm tập trung sau |
| ART-QUAI | Đồng bộ Idle bộ quái bằng PixelLab | Codex | Gói bàn giao 51 mục; ưu tiên `quai_04_vong_hon`, `quai_06_oanhon_xa`, `quai_12_quy_bun`; xuất bản ứng viên riêng | BLOCKED | Đã đăng nhập; Vong Hồn thử 2 lượt Pixen chưa đạt; chỉnh mặt nạ cần Pixelorama có WebGL 2. Xem mục ART-QUAI trong `TIEN_TRIEN.md`. |
| UI-21 | Bộ 21 icon UI (sảnh 6, chức năng 6, Vạn Tượng Lục 9) · 07/12 | Claude | `game/assets/ui/icons/{i_,s_}*.webp`, CSS `<style id="ic21">`, `renderTBC`/`vtExtra`/`VT_CATS`, `popNav` (`PNIC`), nền menu `popup/{hanhnang3,khung3,thuloc2,menu_on_*}.webp` đã xóa icon cũ | DONE | Vạn Tượng Lục thay Tàng Bảo Các (khóa `tangbao`, dữ liệu `save.tbc` giữ, thêm `tbc.mon` đếm quái hạ). Biển Thỉnh Thần/Bí Cảnh/Lịch Luyện chưa đổi (icon vẽ sẵn trong ảnh biển) |
