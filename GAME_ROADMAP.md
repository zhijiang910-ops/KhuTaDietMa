# GAME ROADMAP — Khử Tà Diệt Ma

Cập nhật 08/12/2026. Mục tiêu Alpha: Lv90, Mao Sơn, Thiên Cương, Trảm Yêu Ty, Cửu U Tông (theo quyết định chủ game trong chat; đối chiếu DECISIONS khi triển khai).

Đây là bảng tổng quan, không thay thế [TASK_QUEUE](TASK_QUEUE.md), [TIEN_TRIEN](TIEN_TRIEN.md), [DECISIONS](DECISIONS.md) hoặc [MASTER_LOCK](MASTER_LOCK.md). Nguồn repo main đã đọc: TASK_QUEUE blob 28dc3e9b, TIEN_TRIEN blob f1dd84f1. Các báo cáo ngoài repo được đánh dấu UNVERIFIED. Không suy diễn phần trăm hoàn thiện game.

Trạng thái: TODO chưa giao/chưa xác nhận bắt đầu; DOING đang làm; PARTIAL một phần; TECH đạt mốc kỹ thuật; REVIEW chờ duyệt; BLOCKED vướng; DONE nghiệm thu đủ; LOCKED chủ game khóa; UNVERIFIED báo cáo chưa đối chiếu repo. TECH không đồng nghĩa DONE.

## 1. Hệ thống — 24 prompt
3/24 đạt mốc kỹ thuật hoặc nền tảng (01,02,14), không phải 3 prompt hoàn tất toàn bộ.

| ID | Hệ thống | Trạng thái / bước tiếp |
|---|---|---|
| P01 | Chỉ số nhân vật | DOING — S0–S3 xong, migration bật; S4/S5 còn; S6 xong 07/12 |
| P02 | Trang bị | TECH — config xong, chưa kích hoạt gameplay |
| P03 | Trấn Tà | DONE kỹ thuật 07/12 — runtime BẬT (`TT_ON`), số TẠM; chờ Alpha cân bằng, Khắc Ấn Rèn Đúc/vũ khí boss chưa làm |
| P04 | Chi tiết kỹ năng | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P05 | Công thức combat | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P06 | Kiến trúc config | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P07 | Combat Lab | TECH 08/12 — Stress Test DEV trong Luyện Công (20/35/50/70/100 quái, seed, save cách ly, xuất kết quả); chưa đo điện thoại thật |
| P08 | Migration save | PARTIAL — migration chỉ số đã bật; chưa đóng prompt |
| P09 | Hành Nang | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P10 | Cường hóa | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P11 | Vũ khí Boss | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P12 | Drop và phần thưởng | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P13 | Thẻ biến đổi kỹ năng | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P14 | Dị Sự | TECH — DS-6 xong, chờ chơi thử/cân bằng |
| P15 | Tinh Anh | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P16 | Cơ chế Boss | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P17 | Tuyến Lịch Luyện | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P18 | Báo cáo chiến đấu | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P19 | Vạn Tượng Lục | PARTIAL — UI-21 và hook collection có, chưa nghiệm thu toàn bộ |
| P20 | Cân bằng Alpha | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P21 | Nhiệm vụ/thành tựu | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P22 | Thử thách | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P23 | Onboarding | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
| P24 | QA Alpha | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |

Ưu tiên 08/12 (PLAYABLE BUILD): P0 → HUD → Combat Lab → bản test điện thoại, sau đó mới thay đổi gameplay. Thứ tự: lỗi P0 khẩn cấp; P03→04→05→06→09→10→11→12; P07/08 phối hợp P0; P13–19 theo phụ thuộc; P20–24 sau nền tảng. P14 không làm lại.

## 2–6. Các luồng công việc
| ID | Nhóm / nhiệm vụ | Phụ trách / trạng thái | Bước tiếp |
|---|---|---|---|
| ART-HM | Nhân vật Huyền Mặc Idle V2 | Gemini/Claude · UNVERIFIED | Báo cáo G4 có patch trên e58cf11, chưa push; kiểm main, tích hợp riêng, giữ fallback thử nghiệm |
| ART-HM-RUN | Run 8 frame, sau đó Dash/Attack/Hit/Death | Gemini · TODO | Run trước, giữ Master/Idle; không sản xuất hàng loạt khi chưa duyệt |
| SECT | Kỹ năng 4 phái Alpha | Chưa xác minh hiện trạng · REVIEW | Đối chiếu SECT_STATUS; Cửu U là ưu tiên theo chat |
| ART-QUAI | Quái/Boss 51 mục | Codex · DOING | Ma Khuyển Idle đạt tĩnh, Run thử 1 chưa đạt; Khô Cốt/Vong Hồn/Quỷ Bùn chờ; không đổi atlas trước QC |
| UI-21 | Icon và Vạn Tượng Lục | Claude · TECH | TASK_QUEUE ghi DONE; biển Thỉnh Thần/Bí Cảnh/Lịch Luyện còn icon cũ |
| UI-HUD | Combat HUD V6 (07/12) + mở lại 08/12: tiến độ = trung tâm (Boss/Thủ Lĩnh dùng cùng thanh), 1 dòng thông báo/đồng hồ có điều kiện, Cáo Thị ≤3 dòng, Dị Sự thay Cáo Thị cùng chỗ, khung ô thuốc + vùng Buff/Debuff + icon chủng tộc (chờ ảnh) | Claude · REVIEW | Chủ game test điện thoại bằng `?dev=1` (Combat Lab) |
| UI-TTL | Trấn Tà Lệnh V2 + Avatar HUD V4 (DEV `?ttl=1&av4=N`) | Claude · TECH REVIEW 11/12 | Chủ game thử iPhone, duyệt 4 quyết định gameplay; cần bộ Avatar Master V4 khóa + cách gán với nhân vật |
| BUG-PAUSE | Pause vẫn nhận sát thương | P0 · DONE 08/12 | Không tái hiện: test 10 s mô phỏng + 3 s thật, trạng thái không đổi (`p0_pause_touch.js`) |
| BUG-HP | HP NaN/102 | P0 · DOING | Chưa tái hiện (6 phái); đã gắn bẫy `nanTrap` ghi dòng code gây NaN, hiện ở bảng Đo hiệu năng |
| UI-BAG | Hành Nang và chi tiết vật phẩm | Claude dự kiến · UNVERIFIED | Lọc đồ đang mặc, bảo toàn ID/save; render dữ liệu thật; phối hợp P09 |
| UI-TOUCH | Vòng vàng khi bấm | UNVERIFIED | Xác định nguồn trước khi sửa; giữ viền trạng thái |
| DS-1/2/4/5/6 | 5 Dị Sự | Claude · TECH | Chủ game chơi thử, cân bằng Alpha, đồ độc quyền và Hỉ Khí còn chờ |
| DS-3 | Dị Sự ải Boss/sprite Huyết Quan | TODO | Backlog |
| MAP | Lịch Luyện/Âm Giới, preview 3 map | UNVERIFIED (UI-LL đọc chữ: REVIEW) | Kiểm asset và trạng thái runtime; không coi ảnh thử là đạt. UI-LL 08/12: cỡ chữ/ô/nút màn Lịch Luyện, chờ chủ game duyệt ảnh trước/sau |
| GOD | Thỉnh Thần/Thần Giáng, 4 Thần đầu | UNVERIFIED | Đối chiếu thiết kế và runtime, art/animation chưa xác nhận |
| UI-FOOD | Thụ Lộc tương tác | UNVERIFIED | Kiểm tích hợp, hiệu năng, lưu lượt ăn |
| BAL | Cân bằng toàn game | TODO | Sau Combat Lab và 4 phái Alpha |
| RELEASE | QA và phát hành Alpha | TODO | P20–24, kiểm thiết bị thật, không mở cấp/phẩm khóa |


## 7. Baseline thiết kế bổ sung — chủ game đồng ý ghi roadmap 08/12
Trạng thái PLANNED: định hướng đã thống nhất, số liệu thử nghiệm chưa khóa, không phải lệnh triển khai ngay. Giữ Action Roguelike, mobile-first, solo khả thi, phối hợp có lợi; Lịch Luyện cơ chế vừa phải, Bí Cảnh sâu hơn nhưng không đòi chuỗi thao tác kiểu MMORPG, đội hình bắt buộc hoặc lỗi nhỏ gây wipe.

- P17/P16 — Thế giới: 12 map, 4 hồi, 5 ải/map; Alpha Lv90 ưu tiên 6 map: Hoang Thôn Nghĩa Địa, Cổ Miếu Hoang, Tuyết Sơn Cổ Đạo, Vạn Cổ Miêu Cương, Tàn Lô Huyết Phường, Long Mạch Hoàng Lăng (mở Lv1/15/30/45/60/75, hoàn thành nhiệm vụ và map trước ở 1★). Cốt truyện Tứ Cực Trấn Ma/Huyết Đỉnh Giáo là bản thiết kế cần chi tiết hóa. Không giới hạn sáng tạo theo sprite hiện có. Boss 3 map đầu là placeholder, không khóa Ngưu Ma Vương ở đó.
- P16/P17 — Bí Cảnh: dự kiến 8, ưu tiên Thập Bát Tầng Địa Ngục, Hỏa Diệm Sơn, Sư Đà Lĩnh; Tiểu Lôi Âm Tự tiếp theo. Địa Ngục mở Lv30, nhóm tầng 1–3/4–6/7–9/10–12/13–15/16–18 dự kiến Lv30/60/90/120/150/180; Alpha ưu tiên 9 tầng đầu, không xóa tầng đã có. Hỏa Diệm Sơn Lv60, Sư Đà Lĩnh Lv90. Cơ chế Tứ Quan Hồi Hồn: phá 4 quan tài trong cửa sổ phối hợp khoảng 5s sau quan đầu, thất bại hồi boss có giới hạn, không yêu cầu đồng frame. Lịch Luyện đơn giản hơn Raid.
- P03/P12/P17/ART-QUAI — Lập bảng từng ải cho 6 map và 3–4 Bí Cảnh trước: đối chiếu asset quái thực có, ghi quái thiếu, cấp/rank/họ (Quỷ tộc, Linh thể, Thi quái, Tà vật, Yêu tộc), icon họ và Trấn Tà tương ứng; phân bổ đội hình, boss, nguyên liệu cường hóa/luyện đan, cấp trang bị/vũ khí, phẩm và tỷ lệ drop. Không tự mở phẩm khóa. Chưa xác minh danh sách asset đầy đủ.
- P17/P07/P20 — Spawn Director: tách quota kill và số sống đồng thời. 3 map đầu, ải 1–4 quota 120/160/200/240; 140/180/220/260; 160/200/240/280. Thời gian mục tiêu tương ứng 60/75/90/90s; 70/80/90/100s; 75/90/100/110s; boss 60–90/75–105/90–120s. Clear sớm được, không ép chờ. Cap sống 24/32/40/48; 26/34/42/50; 28/36/44/52; boss +12/14/16 adds. Density Budget theo kích thước sprite; spawn cụm 4–12, kiểm tra 0.5–1s, bổ sung dưới 70% cap, nghỉ 2–4s; quota spawn hữu hạn, dọn hết quái bắt buộc; adds/Dị Sự không tính quota. Sao x1/1.08/1.16/1.24/1.32 quota, không tăng cap máy móc. Test 20–80 quái, spatial grid/pool, 60 FPS mục tiêu/30 máy yếu, không giảm thưởng vì thiết bị.
- P05/P06/P15 — Ranged Attack Token: quái thường chỉ khai hỏa khi thấy được trong vùng nhìn hữu dụng, có windup 0.45–0.8s, đạn thường không homing; tầm đánh theo world units được kiểm chứng với camera nhỏ nhất, không tạo lợi thế theo thiết bị. Ném 35–45%, cung 50–65%, pháp 45–60% bán kính nhìn hữu dụng (baseline). 3 map đầu cap ranged 6/8/10, khai hỏa đồng thời 2/3/3, đạn 10/14/18, khống chế 1/2/2. Tinh Anh/Boss kỹ năng nguy hiểm có vùng đỏ/đường báo; không spam CC hoặc bắn khuất không cảnh báo.
- P05/P12/P20 — Hồi phục: Huyết Châu 5/15% HP, Linh Châu 8/25% MP, nhặt hồi ngay; drop HP/MP theo rank thường 1/2%, tinh anh 8/12%, thủ lĩnh 40/40%, hung linh 100/100% (roll riêng, chống vận rủi nhẹ). Thuốc nhỏ/lớn HP 20/40% CD30s, MP25/50% CD20s, chung CD theo nhóm, dự kiến 5+5/lượt, mua/luyện; AUTO HP35% MP25% tùy chỉnh, chỉ trừ khi dùng, không chạy lúc Pause/chết. Đánh thường/Dash không khóa vì hết MP; kiểm mana từng phái. Hai icon thuốc bên trái HP/MP, giữ joystick/thanh V6.
- P25 — DESTRUCTIBLE_ENVIRONMENT (TODO): vật thể phá bằng đòn/AoE, không chặn di chuyển, không AUTO đi farm bình. Hoang Thôn: hũ sành, quan tài mục, thùng, đồ cúng; Cổ Miếu: bình sứ, lư hương, hòm kinh/công đức; Tuyết Sơn: thùng tuyết, túi hành lý, tinh thể băng, hòm thương nhân. Raid: hũ tro/hồn đăng, bình hỏa linh, hòm quân nhu, hòm tà kinh. Quota vật thể 3 map 48/56/58 mỗi lượt (80% thường,20% đặc biệt), Tàng Bảo Vật 15%/run tối đa 1 thay thế vị trí. Loot theo thứ tự rỗng/HP/MP/tiền trận/cường hóa/luyện đan/phôi bí tịch/gear: thường 30/18/22/20/4/4/1/1%; đặc biệt 10/15/15/25/12/12/6/5%; hiếm 0/5/5/20/20/20/10/20%. Phẩm Phàm/Linh/Huyền/Địa/Thiên có điều kiện trúng gear: thường 60/30/9/.9/.1%; đặc biệt 40/35/20/4.5/.5%; hiếm 15/35/35/13/2%. Quái bất ngờ 3–5% thay kết quả rỗng, chung cap, không quota. Sprite tĩnh, 1–4 đòn, vỡ ngắn 200–400ms, seed/ledger chống reload farm. Vật thể cơ chế boss tách loot, không hồi phục vô hạn.
- P26 — ALCHEMY_SYSTEM_DESIGN (TODO): tái sử dụng Luyện Đan hiện có, 4 nhóm Hồi Phục/Chiến Đấu/Trấn Tà/Bồi Nguyên; Alpha 12 loại (4 thuốc, Huyết Lực +8% atk, Kim Cương +12% def, Ngưng Thần -10% MP, Trảm Quỷ/Trấn Hồn/Diệt Yêu +8% đúng họ, Cố Mệnh +20HP và Dưỡng Linh +10MP tối đa 5 viên mỗi loại). Giữ tiến độ Trúc Cơ Đan cũ khi migration. 1 buff chiến đấu +1 Trấn Tà mỗi run, tiêu hao khi bắt đầu thành công, giữ khi resume; không bắt buộc để clear. 100% chế thành công, batch, không timer/nghề mới. Nguyên liệu dự kiến Tuyết Sâm, Băng Tâm Liên, Huyết Linh Chi, Tịnh Hồn Thảo, Ngũ Độc Quả, Hỏa Linh Chi, Long Huyết Thảo, U Minh Hoa; công thức/giá cân bằng sau. Chuẩn bị trong màn chọn map, ghi nhớ cấu hình, không thêm menu chính.
- UI-HUD/P04/P05/P06/P15/P16 — Status Effect Engine chung, stack/timer/source/pause/save/CC. Mobile một hàng tối đa 5 ô trên HP/MP, PC 8; ưu tiên debuff/CC, gom buff đan và +N, chi tiết trong Pause. Không đặt dưới avatar, không đẩy Cáo Thị. CC có tín hiệu nhỏ trên sprite, chống chain CC (baseline 100%/50%/miễn ngắn trong cửa sổ 5s); không che vùng đỏ. Thuốc tức thời dùng số hồi, khiên trên HP, Thần Giáng dùng icon hiện có.
- UI-HUD/P21/P14 — Cáo Thị giữ art/vị trí V6; tối đa hiển thị 3 nhiệm vụ đầu, không giới hạn nhận chỉ vì HUD (đề xuất ưu tiên). Nhiệm vụ dư xem danh sách/Pause; hoàn thành thì đưa nhiệm vụ kế tiếp lên. Dị Sự xuất hiện: ẩn Cáo Thị, thay bằng khung mục tiêu Dị Sự riêng cùng vị trí/ngân sách chiều cao, không popup giữa màn hình, không chặn input hoặc tự Pause. Kết thúc thành công/thất bại: thông báo ngắn rồi khôi phục Cáo Thị và tiến độ thật; nhiệm vụ ẩn vẫn theo dõi theo điều kiện gốc. Resume đúng trạng thái. Đề xuất ưu tiên khung cơ chế Boss > Dị Sự > nhiệm vụ thường, chỉ một khung tại một thời điểm; không giấu cảnh báo nguy hiểm hoặc mục tiêu có hạn giờ cần thiết. Kiểm mobile, không reflow HUD. Thay baseline cũ 1 nhiệm vụ + Dị Sự chung panel.
- UI-HUD/P07/P16/P24 — Adaptive Combat HUD: ưu tiên telegraph, boss/quái/đạn/vật thể cơ chế, điều khiển và CC; thu gọn buff/nhiệm vụ, hoãn thông báo loot, giảm opacity nền nút khi che nguy hiểm, không di chuyển hitbox/joystick/kỹ năng. Vật thể cơ chế spawn trong vùng nhìn tiếp cận được; cảnh báo mép màn hình khi cần. VFX bản thân giảm theo mức chất lượng, giữ 100% thông tin nguy hiểm. Mục tiêu diện tích HUD 25% thường/30% cao trào (đo thực tế). Stress test 550×278 và các viewport mobile: 50 quái/10 ranged, boss AoE, 4 vật thể, 5 nhiệm vụ +1 Dị Sự, 8 buff/4 debuff, AUTO thuốc, Ultimate/Thần Giáng; kiểm FPS, khả năng né/nhìn cơ chế, không thu nhỏ chữ/nút máy móc. Không khóa layout trước runtime QA.

## 8. Quyết định LOCKED — 08/12, chủ game duyệt
- Action Roguelike, không phát triển theo cơ chế MMORPG; Lịch Luyện cơ chế vừa phải, Bí Cảnh có chiều sâu hơn. Boss chơi solo được, phối hợp mang lại lợi thế.
- 12 map chính; Alpha ưu tiên 6 map, mở tối đa Lv90. Định hướng 8 Bí Cảnh, ưu tiên 3 Bí Cảnh đầu. Không giới hạn thiết kế thế giới theo sprite quái hiện có.
- Mobile First: hiệu năng và khả năng quan sát ưu tiên hàng đầu; không thêm icon cố định chỉ vì có chức năng mới.
- Thanh tiến độ là trung tâm thông tin chiến đấu; thanh thời gian mặc định ẩn, chỉ xuất hiện hỗ trợ khi gameplay cần thời hạn, không lặp nội dung.
- Cáo Thị tối đa hiển thị 3 nhiệm vụ; Dị Sự thay thế tạm thời cùng vị trí, kết thúc khôi phục tiến độ nhiệm vụ.
- Combat Lab phải có trước khi cân bằng combat.
Nguồn quyết định: DECISIONS.md. Các số liệu cân bằng ở mục 7 vẫn là baseline.

UI-HUD: mở lại phần bị ảnh hưởng, giữ art V2/V6 và hitbox; dùng cùng thanh cho tiến độ ải/HP đối thủ trọng điểm/hoàn thành, thông báo ngắn gần thanh; thanh thời gian phụ chỉ hiện khi cần, không reflow, đồng bộ Pause. Nghiệm thu runtime trước khi khóa bố cục.
P07: Combat Lab là điều kiện trước cân bằng P20; preset stress test mục 7, save cách ly, đo FPS/frame time, kiểm mobile thật và phân biệt fixture với gameplay thật.


## Backlog rà soát sau khi hoàn thành các ưu tiên — 08/12
Chủ game yêu cầu ghi nhớ mục 2 và 3 của bản rà soát, chưa triển khai hoặc tự chốt. Không chen ngang các nhiệm vụ ưu tiên hiện tại.
- Thông số chưa khóa: quota/mật độ quái, thời gian clear, tầm xa và số quái khai hỏa, HP/MP và lượng thuốc, ngưỡng AUTO/CD, vị trí/kích thước/số icon trạng thái, CC/cộng dồn/chống khóa điều khiển, số lượng và loot vật thể phá hủy, công thức/nguyên liệu/giá trị đan, cơ chế/độ khó/thời gian Boss, bonus bộ 2/4/6, nội tại/drop vũ khí Boss, hệ số Trấn Tà, tỷ lệ triệu hồi/bảo hiểm/nâng sao Thần Giáng. Giữ baseline, cân bằng sau test.
- Các điểm lệch tài liệu cần xác minh lại trước khi chỉnh: Alpha Cửu U Tông vs Truy Nguyệt; tổng prompt 24 vs 26; trạng thái nghiệm thu HUD; quy tắc Dị Sự cũ 3/lượt vs mới 1/lượt; MASTER_LOCK nhân vật cũ vs Huyền Mặc chưa nghiệm thu; thống kê P03 và thông tin lịch sử cấp/phẩm/phái trong TIEN_TRIEN. Không coi các điểm này là lỗi runtime đã xác minh; đối chiếu bản mới nhất và quyết định đã khóa khi xử lý.

## Tài liệu lưu thiết kế thế giới và Bí Cảnh
- [WORLD_STORY_MASTER.md](WORLD_STORY_MASTER.md): giữ tên 12 map, 4 hồi, boss và roster Alpha đã bàn.
- [RAID_DESIGN_MASTER.md](RAID_DESIGN_MASTER.md): giữ tên 8 Bí Cảnh, boss, phân tầng và roster 3–4 Bí Cảnh đầu.
Không sáng tác lại tên khi tiếp tục P16/P17. Phân biệt LOCKED với BASELINE; phần chưa khôi phục đầy đủ cần đối chiếu, không tự điền. Chỉ lưu tài liệu, không đổi thứ tự ưu tiên.


## Ưu tiên PLAYABLE FIRST — Combat AI Core (08/12, chủ game duyệt triển khai sớm)
- Phạm vi Alpha 0.1: Lv45, 3 map Lịch Luyện, 9 tầng Địa Ngục, Mao Sơn/Thiên Cương/Trảm Yêu Ty/Cửu U Tông; giữ roadmap dài hạn. Ba đợt: hoàn thiện sảnh/HUD; combat, trang bị/drop, quái, class, Dị Sự; 4 Thần Giáng và popup. Combat AI Core được ưu tiên tích hợp sớm song song UI nếu phạm vi code không xung đột.
- Tái sử dụng P05/P06/P15/P17/P07, không tạo engine trùng. Spawn Director và Density Budget theo mục 7; Aggro Range tách Attack Range; kiểm tầm đánh, hitbox thực tế và đường nhìn khi cần; windup/recovery; đòn hụt nếu né khỏi vùng trúng. Ranged Attack Token theo mục 7; thêm melee token baseline 3/4/5 theo 3 map, separation, chọn hướng tiếp cận, tránh vật cản nhẹ; không khóa người chơi bằng bao vây. CC protection, Monster Power Budget và phân bổ quái theo ải; hệ số chưa khóa. Boss dùng cơ chế riêng có telegraph. Không scale sức mạnh theo trang bị người chơi hoặc giảm thưởng theo thiết bị.
- Kiểm tra runtime hiện có trước khi sửa, giữ save/checkpoint/Pause, quota và Dị Sự riêng; Combat Lab + test gameplay thật trước cân bằng. P0 luôn ưu tiên. Không coi ghi roadmap là đã tích hợp code.

## Cách duy trì
Mỗi phiên cập nhật đúng dòng liên quan khi nhận việc, đổi trạng thái, gặp blocker hoặc bàn giao; dùng Task ID và liên kết commit/test trong TASK_QUEUE. Không sao chép log kỹ thuật. Nếu chưa push hoặc chưa kiểm chứng, ghi UNVERIFIED/REVIEW. Khi có xung đột, đối chiếu nguồn chính thức và ghi rõ chênh lệch; không tự sửa quyết định đã khóa. Báo cáo 09:00/21:00 giờ Việt Nam đọc main, đối chiếu thay đổi, nêu việc cần duyệt và bước tiếp theo; không tự sửa code.
- HT-A2 (10/12): Ải 2 Nội Vi Hoang Thôn tích hợp DEV TEST độc lập, TECH PASS (chưa DONE/LOCKED). Chuẩn kỹ thuật cho các ải sau ở `HT_A2_TECH_STANDARD.md`. Chưa làm: lớp che khuất trong suốt thật, loot/HP chính thức của vật phá, sprite rương gỗ thật, 4 ải còn lại.
- HT-A1 (10/12): Ải 1 Ngoại Vi Hoang Thôn tích hợp DEV TEST, TECH/REVIEW (chưa DONE/LOCKED); chuỗi Ngoại Vi → Portal → Nội Vi chạy được (`?dev=1&ht2=route`). Còn thiếu: lớp che khuất trong suốt thật, EventPath/EventSpawn riêng, thống nhất tỉ lệ cổng Ngoại/Nội Vi, kiểm iPhone thật. Chi tiết `HT_A2_TECH_STANDARD.md`.


## Backlog Mao Sơn — tu luyện và quy mô Lịch Luyện (11/12)
Chủ game duyệt nguyên tắc số ải theo bối cảnh, cốt truyện và gameplay; 5/7/10 là mốc tham khảo, Hoang Thôn giữ 5 ải. Không kéo dài map chỉ để phát thẻ. Phân chia 11 map còn lại bàn sau; thay định hướng cứng 5 ải/map ở baseline, chưa đổi runtime.
- P13/P17/P20: hoãn thiết kế chi tiết thẻ/Bí Tịch/cân bằng. Phương án thảo luận: build tự do, thẻ nhiều tầng, 24 thẻ chung + 12 riêng/phái dự kiến, ưu tiên thẻ đúng hướng, thẻ khởi đầu, reroll giới hạn; chưa khóa số lượng, tầng, tỷ lệ hay nguồn phát. Build có bản sắc sớm trước boss, không bảo đảm cực hạn. Q Mao Sơn đề xuất gốc 1 kiếm, nâng 3–5 qua thẻ; kiểm mật độ và sát thương để không lấn át F/C/X.
- Ưu tiên hiện tại: Mao Sơn playable pilot, animation/VFX/icon trước; Thiên Cương và các phái khác tạm hoãn trong luồng art này. Không mở khóa gameplay FINAL_LOCKED hoặc đổi phạm vi Alpha dài hạn. Các cơ chế Mao Sơn V2 còn là thiết kế thử nghiệm, cần duyệt trước tích hợp.

- (12/12) [CANCELLED 12/12] **Mao Sơn VFX V7 (TECH REVIEW, DEV `?dev=1&msv7=1`):** chỉ mỹ thuật ABC (A kiếm khí, B bùa + phù văn Chu Sa, C thủ ấn → kiếm giáng); gameplay không đổi, VFX cũ giữ để rollback; có VFX Editor trong DEV. Chờ chủ game nghiệm thu; phụ thuộc: Huyền Mặc V3.18, Đào Mộc Kiếm V1, 15 frame ABC (chưa có trong repo).
- (12/12) [CANCELLED 12/12] **Spine R&D TẠM DỪNG (quyết định chủ game):** giữ pipeline HD Pixel Art Sprite Sheet hiện tại; không mua Editor, không rig, không chuyển renderer, không thay V3.18, không làm Master HD Illustration V4. Kết quả nghiên cứu lưu ở `nguon/pipeline_huy_tham_khao/SPINE_RND.md`. Ưu tiên: Mao Sơn hoàn chỉnh và chơi được (ABC V7 + Đào Mộc Kiếm, Q Ngự Kiếm Quyết prototype, yêu cầu animation Q cho Gemini, kiểm định gameplay/socket/timing/VFX/hiệu năng).
- (12/12) **PIPELINE SẢN XUẤT ANIMATION/VFX MỚI: CANCELLED (không phải tạm hoãn; quyết định chủ game).** Hủy: Spine, Rig, HD Illustration/Master V4, Q Prototype, Mao Sơn VFX V7 + VFX Editor, công cụ quay/đóng gói bộ tham chiếu VFX. Game quay lại pipeline Sprite Sheet như trước. Khôi phục theo phạm vi commit (không rollback toàn repo): `git revert` ab0e578 (V7: gỡ 6 điểm móc trong `game/index.html`, gỡ `game/dev/ms_v7.js`, `game/assets/vfx_v7/`); các công cụ/tài liệu (nguon/pipeline_huy_tham_khao/SPINE_RND.md, MAO_SON_Q_ANIMATION_BRIEF.md, `test_vfx/`, ms_v7*, ảnh nguồn V7, video Q) chuyển vào `nguon/pipeline_huy_tham_khao/` chỉ để THAM KHẢO, không tích hợp, không phát triển tiếp. GIỮ NGUYÊN gameplay, HUD, Avatar, Trấn Tà Lệnh, map, Art V2, VFX Studio (DEV) và Huyền Mặc V2 test đã làm. Không đề xuất pipeline thay thế. Sửa lỗi VFX cũ Mao Sơn: nổ `ms_burst` của đòn C đặt tại thân quái (trước: tại mũi kiếm, lệch ~40 px); kiếm A găm bay từ vị trí đạn tới quái (trước: hiện thẳng tại quái, nhảy ~35 px). Test đo lệch: `cong_cu/claude/test30/ms_hit_align.js`.
- (12/12) **BẢN TEST TỔNG THỂ · MỘT LINK `?test=1` (TECH REVIEW, chưa LOCKED; chủ game ra lệnh tích hợp tài nguyên đã duyệt/tạm duyệt, cập nhật quyết định CANCELLED trước đó cho phần V3.18/V7/Q).** `?test=1` tự mở rộng thành `ht2=route&art=v2&hm318=1&msv7=1&ttl=1&av4=1&qn=1` (ghi đè từng phần: `&qn=1|3|5`, `&av4=1..6`, `&hm318=0`, `&msv7=0`, `&qn=0`). Gồm: Art V2 HUD (thanh tiến độ/Boss/HP-MP/joystick/nút), Huyền Mặc V3.18 + Đào Mộc Kiếm V1 (`game/dev/hm318.js`, atlas 25 khung `assets_v2/huyen_mac_v318/`, dựng bằng `cong_cu/claude/hm318_build.py`: idle 1450 ms, run 120 ms/khung, ATK1/2/3 = Kiếm chỉ/Phù tiễn/Ngự kiếm bám đúng nhịp đòn gameplay 0,5/0,48/0,7 s, kiếm là lớp riêng theo socket/draw order từng khung), VFX ABC V7 (khôi phục `?msv7=1`), Q Ngự Kiếm Quyết V1.3 (`game/dev/q_nkq.js`, tài nguyên `assets_v2/q_nkq/`, icon `ms_q_nkq`, qn = 1/3/5 kiếm), Avatar V4 composites 1024→512 (6 avatar, thay bản 256 tham chiếu; avatar 2 và 5 là thiết kế MỚI), Trấn Tà Lệnh V2, Hoang Thôn Ngoại Vi→Portal→Nội Vi (`ht2=route`). Gói Combat_HUD_V228129 và HT_A1_REVIEW (master) trùng bản đã tích hợp, không đổi. **KHÁC gameplay Q hiện tại (cần chủ game duyệt riêng):** Q test = ra kiếm 585 ms → xuyên 235 ms → thu hồi vòng cung (~1,5 s), sát thương mỗi kiếm qcP(80), mỗi quái 1 lần ở chặng đi, KHÔNG xoáy giữ 1,6 s và KHÔNG Q2; qn=3/5 nhân sát thương theo số kiếm (chỉ DEV). **Placeholder:** animation Q dùng khung ATK1 (chưa có animation Q riêng); chiêu khác (C/F/X...) dùng khung ATK1 làm khung ra đòn; V3.18 chỉ vẽ trong thế giới (sảnh, Nhân Vật, xem trước vẫn dùng sprite cũ); Linh Kiếm Hộ Thân (Auto 2) vẫn dùng kiếm cũ. Chưa kiểm: iPhone/GPU thật. Test: `cong_cu/claude/test30/test_all.js`, `hm318_shot.js`, `nkq_shot.js`, `all_bench.js`. Benchmark headless Combat Lab 50 quái 2 vòng × 3 cỡ: FPS V1/test 956×440 54,3→53,6 và 56,4→58,5; 852×393 58,3→56 và 56,8→58,8; 550×278 60/60; không thấy FPS regression trong nhiễu; 1 khung dài 150 ms ở 956×440 vòng 1 của bản test không lặp lại; DOM +~100 node, heap +0–4 MB.
- (12/12) **HỢP NHẤT BẢN CHÍNH THỨC (theo video quay `?test=1` do chủ game gửi 12/12; nhận diện: Art V2 HUD, Trấn Tà Lệnh, Avatar V4, bảng DEV Hoang Thôn).** URL không tham số nay chạy ngay: Art V2 (HUD/thanh tiến độ/Boss), Huyền Mặc V3.18 + Đào Mộc Kiếm (`dev/hm318.js`), VFX ABC V7 (`dev/ms_v7.js`), Q Ngự Kiếm Quyết V1.3 (`dev/q_nkq.js`, icon `ms_q_nkq`; `?qn=0` về Q cũ để đối chiếu, `?qn=3|5` thử nhiều kiếm), Avatar V4 6 bản composite (mặc định theo `prof.avatar`, quay vòng 1..6), Trấn Tà Lệnh V2. Đã gỡ: công tắc `?art=v2/?artoff`, `?test=1`, loader có điều kiện của ttl/hm318/ms_v7/q_nkq, nhánh icon Q theo tham số, thu gọn bảng DEV theo test=1; ảnh đã xóa khỏi repo (vũ khí cũ, NPC, VFX Wuxia, vật City/Forest/Snow) nay không còn gửi yêu cầu 404 (setter ảnh chặn + phát `error`, màn chờ không kẹt). **CHƯA mặc định (nguy cơ mất dữ liệu): bản đồ Hoang Thôn Ngoại Vi→Nội Vi `?ht2=route`** vì chế độ này tắt `persist` (không ghi save) và thay Lịch Luyện; cần chủ game quyết riêng (đổi Lịch Luyện sang 2 ải này + bật lưu). **Khác gameplay cần chủ game duyệt:** Q mới không còn xoáy 1,6 s và Q2; ABC giữ sát thương/nhịp. Xóa 21 file (6 icon sảnh `i_*` đã thay bằng `l_*`, 2 `ah_02`, 13 file bản sao V7 trong `nguon/pipeline_huy_tham_khao/ms_v7_runtime`); game 77,7→77,4 MB, nguon 1637→1637 MB (nguồn sản xuất, công cụ benchmark/kiểm thử và asset nguồn được GIỮ). Rà tham chiếu: 0 URL 404 ở sảnh + Lịch Luyện + chiêu Q/F/C/X (`test30/audit_404.js`, 852×393 và 550×278), 0 lỗi JS. Benchmark Combat Lab 50 quái, 2 vòng (trước = `b159a13` + cờ, sau = mặc định): 956×440 45,4→52 và 55,7→55,1; 852×393 53,5→53,9 và 56,2→58,3; 550×278 60→60; không tụt FPS (heap +1–4 MB). Cache: số `?v=` mới cho ttl.js/avatar (`1212av3`). Chưa kiểm Safari/iPhone thật (không có WebKit ở môi trường); video chủ game cho thấy bản chạy trên Safari iPhone. Tag cục bộ `checkpoint-truoc-hop-nhat-12-12` (đẩy remote bị 403); mốc khôi phục đáng tin: `b159a13`.
