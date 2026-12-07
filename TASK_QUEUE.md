# TASK_QUEUE.md · phân công nhiệm vụ
Đăng ký trước khi làm (Task ID, phụ trách, phạm vi file/hàm). Trạng thái: TODO · DOING · BLOCKED · DONE. Nhánh chung `claude/youthful-fermat-6hovsq` → fast-forward `main`. Quy tắc: `AI_RULES.md`.

| ID | Nhiệm vụ | Phụ trách | Phạm vi | Trạng thái | Commit / test / bước tiếp |
|---|---|---|---|---|---|
| DS-1 | Dị Sự Huyết Quan prototype (H1–H10) · nghiệm thu 07/12 | Claude phiên Dị Sự | `game/index.html` khối `06/12 EVENT ENGINE · DỊ SỰ` (diStore, diRun, diStart, diResume, diRand, hqOpen, evGrant), `saveCP`/`resumeCP`/`newRun` (rid) | DONE | test `cong_cu/claude/test30/disu_reload.js`, `disu_huyetquan.js`, `disu_engine.js`; chờ chủ game chơi thử |
| DS-2 | 4 Dị Sự còn lại (Tân Nương, Âm Binh, Đả Tường, Quỷ Thị) | Claude phiên Dị Sự | khối `06/12 EVENT ENGINE · DỊ SỰ` (+ khối `07/12 · 4 DỊ SỰ`), 1 dòng `hurtPlayer`/tốc chạy/`coinDrop` cho Dị Khí | DONE (chờ chủ game chơi thử) | test `test30/disu_all.js` 24/24; bước tiếp: chủ game chơi thử, sau đó cân bằng (BAL) / DS-3 |
| DS-4 | Dị Sự 2 lớp (chặng 5 ải, 24%), 1/lượt, thưởng chính, hook Dị Sự Lục | Claude phiên Dị Sự | khối `06/12 EVENT ENGINE` (`diDeck`, `diElig`, `diDeckClear`, `diLog`, `DISU_CFG.loot`), 1 dòng `finishWave` | DONE 07/12 · test `disu_spawn.js` | Hỉ Khí +12 May mắn chờ P0; đồ độc quyền chưa có chỉ số riêng |
| DS-5 | Điều kiện kích hoạt tự nhiên từng Dị Sự, truy Âm Binh +24, cột Đả Tường, `diLibView` | Claude phiên Dị Sự | khối `06/12 EVENT ENGINE` (`diTrack`, `diDueTick`, `diSpawnTry`, `diLibView`, `dtShuffle`) + test `disu_*` | DONE 07/12 | `RANDOM_HORROR_EVENTS.md` mục 18 |
| DS-6 | Nghiệm thu kỹ thuật Prompt 14 (định sẵn theo seed, AFK, phân bố) | Claude phiên Dị Sự | `diDesig`, `diList`, `diTrack` + `disu_spawn.js` | DONE 07/12 · Prompt 14 xong kỹ thuật, cân bằng chuyển Alpha | `RANDOM_HORROR_EVENTS.md` mục 19 |
| DS-3 | Dị Sự ải Boss; sprite Huyết Quan riêng | chưa giao | | TODO (backlog) | |
| P0 | Chỉ số / trang bị (S0–S3) | Claude phiên P0 | công thức chiến đấu, chỉ số, trang bị | DOING (S0–S3 DONE 07/12, migration BẬT) | S4 phối hợp Prompt 07 (Combat Lab), S6 + P03 Trấn Tà DONE 07/12 (`test30/p03_tranta.js`), S5 Alpha; Prompt 02 DONE 07/12 (`EQUIPMENT_DESIGN.md`, dữ liệu chưa kích hoạt, test `test30/equip_p02.js`) |
| BAL | Cân bằng số liệu toàn game | chưa giao | | TODO | làm tập trung sau |
| ART-QUAI | Đồng bộ Idle và animation quái bằng PixelLab | Codex | Gói bàn giao 51 mục; ưu tiên `quai_04_vong_hon`, `quai_06_oanhon_xa`, `quai_12_quy_bun`; ứng viên riêng | DOING | Ma Khuyển Vương: Idle đạt, Run thử 1 chưa đạt, có ảnh và video so; atlas game giữ nguyên. Ba Idle ưu tiên chờ chỉnh cục bộ. Xem ART-QUAI trong `TIEN_TRIEN.md`. |
| UI-LL | Màn Lịch Luyện dễ đọc (chữ +10/+18%, ô chương/sao/preview/nút cao hơn), giữ bố cục + khung | Claude | `game/index.html` khối `<style id="llRead">` (chỉ `#menu.vaf`) | REVIEW 08/12 | 8 cỡ: 0 tràn chữ, 0 cuộn toàn màn, 0 lỗi trang; ảnh `nguon/tham_chieu/lich_luyen_doc_truoc_sau_{1,2}_08-12.jpg`. Khung đá chỉ còn ~2% chiều cao trống nên hai khung chỉ cao thêm ~2%, phần dư cuộn trong khung |
| UI-SANH | Sảnh responsive: khung hồ sơ PC −11%, cảm ứng −19%, mép trên = mép trái (safe-area), cụm tiền tệ + Cài đặt cùng trục mép trên, cấp thành huy hiệu dưới avatar · 07/12 | Claude | `game/index.html` (`<style id="lbResp">`, `profFit`) | Xong, chờ chủ game duyệt ảnh; duyệt xong ghi chuẩn vào AI_RULES.md |
| UI-21 | Bộ 21 icon UI (sảnh 6, chức năng 6, Vạn Tượng Lục 9) · 07/12 | Claude | `game/assets/ui/icons/{i_,s_}*.webp`, CSS `<style id="ic21">`, `renderTBC`/`vtExtra`/`VT_CATS`, `popNav` (`PNIC`), nền menu `popup/{hanhnang3,khung3,thuloc2,menu_on_*}.webp` đã xóa icon cũ | DONE | Vạn Tượng Lục thay Tàng Bảo Các (khóa `tangbao`, dữ liệu `save.tbc` giữ, thêm `tbc.mon` đếm quái hạ). Biển Thỉnh Thần/Bí Cảnh/Lịch Luyện chưa đổi (icon vẽ sẵn trong ảnh biển) |
| UI-HUD | Tinh chỉnh cuối + nghiệm thu HUD chiến đấu (07/12) | Claude | `game/index.html` (`#hudV6`) | Xong, chờ chủ game duyệt ảnh; sau duyệt khóa bố cục HUD, quay lại nhiệm vụ hệ thống | | 07/12 đã tích hợp HUD Asset V2 (chờ nghiệm thu)


### Bổ sung 08/12 — quyết định chủ game
- UI-HUD: mở lại riêng phần thanh tiến độ/thời gian và Cáo Thị/Dị Sự theo GAME_ROADMAP mục 8; giữ phần art/layout đã đạt. Chưa nghiệm thu yêu cầu mới.
- P07 Combat Lab: TODO, điều kiện trước cân bằng combat P20; đăng ký phạm vi và người phụ trách trước triển khai. Stress test theo GAME_ROADMAP mục 7–8.
