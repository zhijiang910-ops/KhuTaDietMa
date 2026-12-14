# GAMEPLAY AUDIT · P01 (chỉ số) · P02 (trang bị) · P07 (Combat Lab) — 13/12/2026
Phạm vi Claude phiên Gameplay. Không đổi công thức, hệ số, giới hạn, tỉ lệ rơi, không đụng Art/Animation/VFX/HUD/Map. Số đo bằng trình duyệt headless (không GPU/iPhone).
Commit gốc kiểm: `25d5e40` (main). Công cụ: `test30/p01_audit.js` (mới), `test30/p07_dps.js` (mới), cùng `stat_s0/s3`, `equip_p02`, `p03_tranta`, `sect_smoke`.

## A. Trạng thái thực tế
| Hạng mục | TASK_QUEUE nói | Kiểm lại bằng code/test 13/12 |
|---|---|---|
| P01 S0–S3 | DONE | **Đúng.** Bản chụp công thức 40 bộ chỉ số + 160 món `gearRoll` trùng bản gốc tuyệt đối (stat_s0 mục A–G ok); `stat_s3` ĐẠT (migration Q38 idempotent, backup, hoàn tác khi lỗi, checkpoint thẻ cũ). Migration BẬT: xác nhận (`statMigV`, `p01_audit` 0 lỗi sau tải lại). |
| P01 S4 (phối hợp Combat Lab) | còn thiếu | **Còn thiếu thật** (xem C/E): Combat Lab chỉ đo hiệu năng, chưa đo sát thương. Phần đo DPS hiện chỉ là script ngoài (`p07_dps.js`), chưa nối Combat Lab. |
| P01 S5 (cân bằng Alpha) | chưa | **Chưa, và chưa nên khóa số.** Đã thu dữ liệu nền (D2) nhưng chưa có vai trò Tank/Buff/Dame (chỉ có DPS đòn thường). |
| P01 S6 + P03 Trấn Tà | DONE | **Đúng.** `p03_tranta` PASS 13/13 (×1 một lần trong `hit()`, `rawDmg(tt=1)`, Hộ Đạo kẹp 20%, bẫy không bị giảm, Nhiếp Hồn cộng dồn phần lẻ). |
| P02 | thiết kế xong, chưa kích hoạt | **Đúng.** `equip_p02` ALL OK; dữ liệu `EQ_*` tồn tại nhưng `makeItem` vẫn chạy hệ `GRAR/GMAIN/GSUB/GSETS` cũ (xem B). |
| P07 | TECH (fixture) | **Đúng.** Chỉ FPS/1% low/P95/khựng/số quái-đạn-VFX. Không đo DPS/TTK/sát thương nhận. |

## B. Đối chiếu thiết kế ↔ runtime
| Hạng mục | Thiết kế đã duyệt | Runtime hiện tại | Sai lệch | Mức | Đề xuất |
|---|---|---|---|---|---|
| 8 ô trang bị | `vk,ao,hai,phu,nhan,boi,non,tay` | `GEAR_SLOTS` đúng 8 ô, `LEGACY_SLOT={}` | không | — | giữ |
| Phẩm | 7 phẩm, 1–5 mở, 6–7 khóa | `TIER_OPEN=5`; `makeItem` kẹp ≤4; 4000 món: 0 rơi phẩm 6–7 | không | — | giữ khóa |
| Số dòng phụ theo phẩm | 0/1/2/3/4 (Phàm→Thiên) | 4000 món: đúng 100% (`over=0, lowRar=0`) | không | — | giữ |
| Hệ số phẩm | `EQ_RAR` chỉ ghi `m` cho phẩm 6–7 (baseline) | `GRAR.m` = 1,00/1,12/1,25/1,42/1,65 | phẩm 1–5 trong `EQ_RAR` không có `m` → 2 nguồn dữ liệu hệ số | P2 | khi kích hoạt P02 dùng MỘT bảng (đề xuất `GRAR`), xóa số trùng |
| Cấp món (itemLevel) | 13 mốc 1,15,30,…,180 | `itemLv()` = `G.level` (cấp TRONG LƯỢT, 1…90 liên tục); 89 giá trị cấp khác nhau trong 4000 món | **lệch lớn:** thiết kế 13 mốc, runtime liên tục | **P2** | quyết định D3 trước khi kích hoạt (xem D) |
| Bộ trang bị | 7 bộ, 13 mốc, hiệu ứng 2/4/6 | `GSETS` 7 bộ theo Lv 1/30/60/90/120/150/180 (khớp mốc gốc); `SETB={}` → toàn bộ hiệu ứng bộ hiển thị "Sắp mở"; `EQ_SETBONUS.active=false` | hiệu ứng bộ chưa tồn tại (đúng kế hoạch) | P2 | chờ Alpha |
| Nâng mốc giữa | `eqUpgradeLevel` giữ hình/dòng/phẩm | hàm có, **không nối vào UI/game** | chưa kích hoạt (đúng) | P2 | sau S5 |
| Dòng chính | 1–2 dòng theo ô | 4000 món: 0 trùng khóa chính/phụ | không | — | giữ |
| Chỉ số đã loại | Chính Xác, Kháng Bạo Kích khỏi pool | 4000 món: 0 dòng `accuracy/critResist`; migration xóa dòng chết (4771/12800 đồ thử có dòng chết) | không | — | giữ |
| Chỉ số mới (16 chuẩn) | `getComputedCharacterStats` 16 chỉ số | 400 bộ ngẫu nhiên: 0 NaN/Infinity/âm | không | — | giữ |
| Trấn Tà | vũ khí 1 tấn công, hộ phù 1 hỗ trợ, Địa 30%/Thiên 60%, không tính lực chiến | khớp (p03: tỉ lệ 0,31/0,56) | không | — | giữ |
| Giới hạn | crit 100, dodge 50, cdr 40, cc/cp 65 | `recalc` kẹp crit/dodge/godCdr; `humanSkillCooldown` kẹp cdr 40; `eCC`/`addStatus` kẹp 0,65; hiển thị `CS_CAP` khớp | không | — | giữ |
| Chỉ số hiển thị = thực tế | — | `lobbyStats()` = `S` của `recalc()` trong 400 bộ (0 khóa lệch) khi không có thẻ/nội tại | không (khác biệt hợp lệ: thẻ tu luyện, nội tại, Liên kích chỉ có trong trận) | — | giữ |
| Công Kích hiển thị | gộp Ngoại+Nội; tách phẳng/% (quyết định 1) | thẻ "Công Kích" ghi `100+atk`, **không cộng `atkPct`**; sát thương thật nhân `1+atk/100+atkPct/100` | số lớn trên thẻ nhỏ hơn hệ số thật khi có Công kích %; phần % chỉ nằm ở dòng mô tả | P3 | quyết định D2 |
| Chỉ số theo cấp nhân vật | — | **Cấp hồ sơ KHÔNG cộng chỉ số chiến đấu** (chỉ mở phẩm, đồ, chiêu); chỉ cộng "+2 Sinh lực mỗi cấp trong lượt" và lực chiến hiển thị `lv×25` | lực chiến tăng theo cấp nhưng sức mạnh thật không đổi | P3 | quyết định D1 |
| Lực chiến | baseline thử nghiệm | `powerOf()` đồng nhất giữa 6 phái (2790 trần, ~11k Thiên Lv90) nhưng DPS thật chênh 6× (D2) | lực chiến không phản ánh DPS thật | P3 | S5 |
| Golden sát thương (stat_s0 H) | ngưỡng 3% | maoson −10,9%, thiencuong −3,5%, tramyeu −5,3% so với golden cũ | golden cũ, từ trước các thay đổi nhịp đánh (BASIC_BASE_CD 0,85; ABC mới). Bản chụp công thức vẫn **giống tuyệt đối** nên không phải lỗi công thức | P3 | ghi lại golden SAU khi chủ game chốt nhịp, không phải bây giờ |

## C. Lỗi kỹ thuật
**Không tìm thấy lỗi P0/P1 trong chỉ số/trang bị/migration** (0 NaN/Infinity, 0 cộng/nhân trùng, 0 lệch hiển thị trong 400 bộ ngẫu nhiên và 4000 món). Vì vậy tao không sửa mã gameplay lần này.
Hạng mục kỹ thuật sửa được ngay nhưng nằm ngoài phạm vi lệnh (không làm):
- **Nhân vật mờ (mục 10 lệnh Art):** nguyên nhân gần như chắc chắn ở `game/dev/hm318.js`: hàm `bake()` thu sprite 256 px về cỡ thiết bị bằng `imageSmoothingEnabled=true` + `'high'` (làm mịn song tuyến/trung bình), tỉ lệ `tw=round(256·rs·dev)` không phải số nguyên của 256 → pixel art bị nhòe. Yêu cầu Nearest Neighbor (`false`) và `swBake` cho kiếm cũng đang làm mịn. Không sửa (Art session) vì đổi filter sẽ đổi cách hiển thị toàn nhân vật; phương án: `imageSmoothingEnabled=false` + chọn hệ số thu cố định (0,5 hoặc 0,75 của 256) và `ZOOM` nguyên. Chưa đo trên iPhone thật.
- Test hạ tầng: `stat_s2.js` cần tham số thư mục game gốc (`GAMEDIR_OLD`), không chạy một mình được.

## D. Dữ liệu nền cho S5 (đo runtime, `p07_dps.js`, đòn thường, cọc 12 s, đồng hồ ảo, Lv hồ sơ 90)
| Phái | DPS trần | Phàm Lv30 (×) | Thiên Lv90 (×) | Lực chiến trần/Phàm/Thiên |
|---|---|---|---|---|
| Mao Sơn | 30 | 35 (1,17) | 84 (2,80) | 2790/4252/11418 |
| Thiên Cương | 74 | 87 (1,18) | 221 (2,99) | 2790/4187/10669 |
| Trảm Yêu | 184 | 232 (1,26) | 401 (2,18) | 2790/4280/11153 |
| Phá Sát | 111 | 137 (1,23) | 375 (3,38) | 2790/4142/11671 |
| Cửu U | 119 | 141 (1,18) | 321 (2,70) | 2790/4171/11358 |
| Truy Nguyệt | 62 | 66 (1,06) | 156 (2,52) | 2790/4163/11063 |
Nhận xét (chưa phải kết luận cân bằng): DPS đòn thường chênh 6× giữa phái (Mao Sơn 30 vs Trảm Yêu 184) trong khi lực chiến cùng ~2790; Sinh lực tăng nhanh hơn sát thương (Phàm Lv30: HP ×3, DPS ×1,2); Thiên Phẩm Lv90 cho 2,2–3,4× DPS. Chiêu chủ động (Q/F/C/X) chưa đo ở đây. Đây là dữ liệu cho chủ game duyệt, không đổi số nào.

## E. Kế hoạch
**Hoàn thành S4 (không engine mới):** (1) nối `p07_dps.js` vào Combat Lab dưới dạng bộ đếm sát thương theo nguồn (đòn thường/Q/F/C/X/Auto) bằng chính `G.dmgDealt` + cờ nguồn trong `hit()`, chỉ bật trong LAB; (2) thêm đo sát thương nhận vào và hồi phục (đã có `hurtPlayer`/`heal`); (3) TTK quái/Boss = thời gian hạ cọc máu cố định; (4) vai trò Tank/Buff/DPS/Dame theo Q13 (Thiên Cương/Cửu U/Trảm Yêu/Mao Sơn); (5) tách rõ nhãn FIXTURE/MÔ PHỎNG/RUNTIME trong xuất JSON. Đo FPS tái dùng sẵn.
**Kích hoạt P02 an toàn (cần duyệt D3, D4 trước):** (a) quyết định cấp món liên tục hay 13 mốc; (b) thêm migration mới có phiên bản riêng + backup + rollback (không dùng `statMigV` cũ); (c) nối `eqMeta/eqUpgradeLevel` vào Hành Nang sau cờ DEV; (d) chạy `stat_s3`, `equip_p02`, `p01_audit` trước/sau; (e) Combat Lab so DPS/HP trước/sau cho 6 phái; (f) chỉ khi không đổi FPS và dữ liệu cũ nguyên vẹn mới mở mặc định.

## F. Regression, save/load, benchmark
- `p01_audit` ĐẠT (400 bộ, 4000 món); `stat_s3` ĐẠT; `equip_p02` ALL OK; `p03_tranta` PASS; `stat_s0` mục A–G ok, mục H golden 3 phái lệch 3,5–10,9% (golden cũ, xem B).
- Save/load: migration idempotent, backup, hoàn tác khi lỗi ghi, dữ liệu hỏng không ném lỗi (stat_s3). Không đổi dữ liệu người chơi.
- Benchmark FPS: **không áp dụng**, không đổi mã game ở lượt này (chỉ thêm test + tài liệu).

## G. Quyết định cần chủ game duyệt
- **D1:** cấp nhân vật có cộng chỉ số chiến đấu hay chỉ mở khóa như hiện tại (lực chiến `lv×25` hiện không phản ánh sức mạnh thật)?
- **D2:** thẻ Công Kích ghi `100+atk` hay `100+atk+atkPct` (hệ số thật)?
- **D3:** cấp món liên tục (hiện) hay 13 mốc (thiết kế P02)? Quyết định này quyết định migration.
- **D4:** cho phép nối `EQ_*` vào `makeItem` sau cờ DEV để thử?
- **D5:** DPS đòn thường chênh 6× giữa phái là có chủ ý (đòn thường chỉ là phần nhỏ DPS) hay cần cân bằng ở S5?
- **D6:** ghi lại golden sát thương sau khi chốt nhịp đánh (hiện lệch 3,5–10,9%).

## H. File/commit
Thêm: `GAMEPLAY_AUDIT_P01_P02_P07.md`, `cong_cu/claude/test30/p01_audit.js`, `p07_dps.js`, cập nhật `TASK_QUEUE.md`, `TIEN_TRIEN.md`, mới `GEMINI_PROMPT_Q_V28.md` (yêu cầu chen ngang của chủ game). Không sửa `game/`.

## I. Cập nhật 14/12: chủ game duyệt D1–D6
- D1 giữ nguyên (cấp chỉ mở khóa). D2 đã sửa: thẻ Công Kích dùng `atkEff` (hệ số thật, không cộng trùng; `p01_audit` kiểm 400 bộ 0 lệch với `1+atk/100+atkPct/100`; hệ số tạm của buff không tính).
- D3: báo cáo `EQUIP_MIGRATION_REPORT.md`, chưa migration. D4: cờ `?eq=p02` (DEV, không ghi save). D5: S5. D6: baseline đã ghi ở `golden_baseline_2026-12-13/`, golden chính thức chưa đổi.
- Lỗi phát hiện thêm khi làm: (a) điều kiện mặc đồ theo PHẨM (`TIER_LV[tier]`), không theo `it.lv` (ghi trong báo cáo migration); (b) `stat_s0 --record` ghi thẳng đè `golden/` nếu không đặt `GOLDEN_DIR` → đã thêm biến môi trường để ghi baseline không đụng golden chính thức.
- Baseline DPS đòn thường ĐÃ TÁI LẬP được (hạt giống đặt trước khi tung đồ, cùng bộ đồ cho cả 6 phái: Phàm Lv30 lực chiến 4240, Thiên Lv90 11062): Mao Sơn 28/35/68, Thiên Cương 75/89/236, Trảm Yêu 184/224/393, Phá Sát 123/154/330, Cửu U 116/153/320, Truy Nguyệt 60/66/167 (trần/Phàm Lv30/Thiên Lv90). Bảng ở mục D dùng đồ ngẫu nhiên nên dao động giữa các lần chạy; **số baseline chính thức nằm ở `golden_baseline_2026-12-13/dps_dongthuong_6phai.json`.**

## J. Cập nhật 14/12 (đợt 2: S4, P02 migration, S5 chuẩn bị)
- **S4 Combat Lab:** thêm nút "Đo DPS (S4)" trong Combat Lab hiện có (`labDpsStart/Next/Tick/End`, khối `14/12 S4`), DEV `?dev=1`, Luyện Công. Giao thức: đòn thường 10 s, từng chiêu Q/F/C/X riêng 6 s, vòng xoay đầy đủ 20 s (MP tự nhiên) cho 1 mục tiêu và 8 cọc; Boss thật (TTK, mất máu/giây); sinh tồn 30 quái (giây tới 10% Máu); DPS lý thuyết (Σ sát thương/lần ÷ hồi chiêu) so với thực tế. Dữ liệu RUNTIME thật (không fixture); phần Buff/Dị Sự/vật thể mô phỏng của stress cũ không dính vào. Xuất qua nút "Xuất kết quả" (khóa `dps`). Test tự động `test30/s4_dps.js` (6 phái, bước logic thuần, ~1 phút/phái).
- **Lỗi LAB cũ phát hiện + sửa:** `labTick` gọi `requestHumanSkill('X'/'Q'/'F'/'C')` nhưng hàm này chỉ nhận khóa `a0..a3/u` (`hudSkill` không nhận chữ cái) ⇒ **Đại chiêu/chiêu trong Stress Test P07 cũ KHÔNG BAO GIỜ được tung**; số FPS stress trước 14/12 đã thiếu tải VFX chiêu. Đã thêm `labKey(letter)` (tìm theo `def.hotkey`) và sửa. Benchmark stress từ nay nặng hơn trước; cần đo lại baseline Combat Lab FPS khi so sánh với số cũ.
- **Luyện Công mặc định bất tử** (`G.trGod`): S4 tắt cờ này ở Boss/sinh tồn để đo sát thương nhận.
- **P02 migration PA A:** xem `EQUIP_MIGRATION_REPORT.md` mục 8 (14/14 test đạt, chưa áp save chính).
- **S5 chuẩn bị:** `S5_BALANCE_PREP.md` (DPS 1 mục tiêu chỉ chênh 1,5–2,1×, Boss TTK 1,4×; chênh 4–6× nằm ở đa mục tiêu/AOE; lực chiến đồng nhất giữa phái; Phá Sát sinh tồn kém nhất).
- **Hạn chế đo:** headless không GPU; 1 hạt giống; chiêu cấp 1; chiêu hai nhịp chỉ đo nhịp 1; V/AUTO chỉ tính gián tiếp qua vòng xoay; chưa tắt nội tại riêng.
