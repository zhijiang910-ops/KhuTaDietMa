# KHỬ TÀ DIỆT MA 2.0 — MASTER HANDOFF
Ngày 30/12/2026 · Một tài liệu điều phối toàn bộ remake · Dành cho Claude
Repo: zhijiang910-ops/KhuTaDietMa

## 0. Yêu cầu thực hiện
Tiếp tục dự án hiện hữu, không khởi động dự án mới từ đầu, không tạo thêm prototype rời và không yêu cầu chủ game gửi prompt riêng cho từng hệ thống. Dùng bản audit tổng ngày 29/12/2026 làm hiện trạng. Tài liệu này hợp nhất những quyết định mới hơn trong cuộc trò chuyện và thứ tự triển khai. Không biến việc đối chiếu source thành một đợt audit kéo dài mới. Ghi các sai lệch thực tế vào một backlog duy nhất và xử lý trong milestone tương ứng.

**Lệnh triển khai:** Claude đọc tài liệu này, kiểm tra HEAD/nhánh đang làm và trạng thái code, chốt milestone đang dang dở, triển khai lần lượt các mốc dưới đây trên nhánh remake riêng. Mỗi mốc có test, ảnh/video/đường dẫn bản chơi được và kết quả trước/sau. Không tự push/merge vào main đang chạy, không xóa dữ liệu hay asset gốc. Nếu có lỗi, sửa và test lại trong mốc đó. Không bàn giao PASS giả hoặc chỉ có ảnh concept.

### QUY TẮC CHECKPOINT BẮT BUỘC — chủ game chốt 30/12/2026
Áp dụng cho mọi AI (Claude, ChatGPT/Codex, Gemini) tiếp quản dự án. Không đợi duyệt, không đợi hoàn thành toàn bộ và không đợi hết phiên mới lưu.
- Sau mỗi phần việc có tiến triển đáng kể (kể cả thử nghiệm chưa đạt), commit và push checkpoint lên nhánh làm việc riêng. Trước khi đổi phương pháp hoặc dừng phiên, lưu toàn bộ phần việc có thể bàn giao ngay.
- Checkpoint phải có source và asset cần thiết để tái tạo, commit rõ nội dung; ghi trạng thái PASS/FAIL/WIP, kết quả test thực tế, lỗi còn lại, file/phiên bản đang dùng và bước tiếp theo trong tài liệu bàn giao hoặc changelog. WIP không được gọi là PASS; không merge main khi chưa được duyệt.
- Khi tiếp quản: đọc HEAD, tài liệu bàn giao, changelog, trạng thái QA và checkpoint gần nhất trước khi làm; tiếp tục đúng phương pháp đã chốt, giữ bản đã được duyệt, ghi lại bài học có thể tái sử dụng. Không bỏ qua checkpoint để làm lại từ đầu.
- Không commit thông tin đăng nhập, API key hay dữ liệu bí mật. Nếu asset lớn cần lưu ngoài Git thì ghi vị trí/tên/phiên bản và cách lấy lại, không phụ thuộc phiên chat.
- Mục đích: tránh mất tiến triển chưa push khi hết hạn thuê bao/hạn mức hoặc phiên bị gián đoạn (bài học từ phiên Claude Phục Ma V8).

## 1. Quyết định hiện hành và thứ tự ưu tiên nguồn
1. Mục tiêu: action roguelike mobile-first, màn hình ngang, phát triển dài hạn có cấp độ, PvE trước rồi PvP; không biến game thành MMORPG.
2. Remake 2.0: giữ hệ thống và dữ liệu gameplay cũ đang tốt; đổi hoàn toàn lớp mỹ thuật, HUD, VFX, animation, nhân vật, map và hình ảnh quái. Giữ tên và cơ chế skill cũ phù hợp; Không cố bảo toàn giao diện cũ.
3. Vào game chọn môn phái ngay. Thiếu niên trong concept là master cơ thể/trang phục đơn giản, không phải giai đoạn nhập môn kéo dài hay class tân thủ thứ năm.
3b. (30/12, chủ game chốt) CHỈ làm nhân vật NAM. Không vẽ, không làm động tác, không kiểm nhân vật nữ.
3c. (30/12, chủ game chốt) Nhân vật làm bằng SPRITESHEET vẽ từng khung, KHÔNG dùng rig xương, KHÔNG cắt ghép tay chân từ khung khác. ChatGPT vẽ MỌI khung từ một master (prompt: `nguon/phuc_ma_v8/goi_gpt/PROMPT_GPT.md`); Claude soạn prompt, kiểm khung, tách nền, nối vào game. Thay cho mọi chỗ ghi "chung rig" trong tài liệu này.
4. Các phái mới chốt: Mao Sơn Phái (phi kiếm + phù chú, DPS xa), Phục Ma (quyền cước, DPS gần), Thiên Cương Môn (song giản, tanker), Vạn Linh Cốc (độc + buff/hồi máu, hỗ trợ). Các tên/phái cũ cung và thương không thuộc đội hình khởi đầu này.
5. Định hướng kit mỗi phái: 3 chủ động + 2 kích hoạt tự động + 4–5 nội tại + nhóm nội tại tăng chỉ số. Không tự thêm 12 chiêu chủ động hoặc 5 nút active bắt buộc. Giữ cơ chế/names của chiêu cũ tương thích, lập bảng mapping trước khi bỏ/chuyển slot những chiêu không tương thích.
6. Art: tham chiếu master chibi toon + hand-painted 3.5–4 đầu, 3D→2D, chung rig, thay bộ trang phục/vũ khí. File V06 là bản thử kỹ thuật, KHÔNG coi là tạo hình cuối duyệt. Claude phụ trách animation, rig, sprite sheet và tích hợp; ChatGPT hỗ trợ thiết kế, VFX, gameplay, UI, phản biện QA. Không phát triển V07 tại ChatGPT.
7. Bản legacy MAIN được bảo toàn; khóa FINAL_LOCKED và tài liệu pixel-art cũ áp dụng cho legacy, không cấm remake trên nhánh riêng. Quyết định mới thay supersede các lock cũ về mỹ thuật/đội hình/phần hiển thị, không tự thay số cân bằng.
8. Giữ nguồn gốc số liệu từ runtime (không chép thông số từ tài liệu cũ mâu thuẫn). Mọi tham số cân bằng trước alpha là BASELINE TẠM.
9. Ưu tiên nguồn: quyết định mới của chủ game > tài liệu quyết định hiện hành trong remake > runtime đã xác minh > tài liệu cũ. Nếu mâu thuẫn ảnh hưởng save/logic cần đưa vào bảng quyết định DUY NHẤT, không hỏi theo từng bước.

## 2. Bảng quyết định tất cả hệ thống
Ký hiệu: G = giữ logic/dữ liệu; T = giữ cơ chế, tái cấu trúc; M = làm mới lớp trình bày/chức năng mới; L = lùi lại; C = cách ly, không xóa khi chưa chứng minh an toàn.

| Nhóm | Hiện trạng (audit 29/12 hoặc source) | Quyết định | Mốc |
|---|---|---|---|
| Nhân vật, cấp, EXP, Trúc Cơ | Có runtime; cấp mở theo cấu hình cũ | G; kiểm số và preserve profile | 1 |
| Chỉ số, lực chiến, caps | P01 còn S4/S5, test logic đạt một phần | G/T; thống nhất công thức, không đổi cap tùy ý | 1/5 |
| Combat damage, HP, crit, armor, status, Nộ/nội lực | Có trong hit/hurtPlayer/addStatus | T; tách simulation, event và trình bày | 1 |
| Movement, dash, hitbox, collision | Có nhiều hệ va chạm | T; 1 chuẩn tọa độ world/hitbox; input không bị chờ animation | 1 |
| Enemy AI, spawn, director, boss | Có Combat AI Core, dữ liệu ET/AM | G/T; AI giữ, mới hình và animation | 2/4 |
| Kỹ năng, đánh thường, skill cast | Có các kit legacy, data WEAPONS/SKD | G/T; runtime dùng event, 3 active + 2 auto theo mapping | 2/3 |
| Mao Sơn | Kit cũ hoạt động; Q NKQ, F Tam Thanh Linh Phù có bản runtime | G/T + M VFX/animation | 2 |
| Phục Ma quyền | Logic quyền legacy thuộc thiencuong | G/T + M art; mapping key mới riêng | 3 |
| Thiên Cương Môn song giản | Class mới; không phải kit thiencuong quyền cũ | M; dùng chung combat core, design tank riêng | 3 |
| Vạn Linh Cốc | Class mới | M; design độc, buff và hồi máu; target PvE/đồng đội | 3 |
| Kỹ năng nâng cấp, thẻ biến đổi, bí tịch | Tu luyện 1→5, thẻ giữa ải, BOOKS/PAS_TOMES/SK_TOMES có | G/T; hệ nâng cấp riêng run và vĩnh viễn, mapping phái | 2/3 |
| Trang bị 8 ô, phẩm, bộ, affix | P02 có config, một phần qua DEV flag | G/T; xác định chính xác flag hiện hành và keep, không kích hoạt hàng loạt config thử | 1/4 |
| Cường hóa, tẩy luyện, sửa đồ, phân giải | Có một phần runtime; mốc khóa/feature ẩn | G/T; unimplemented giữ backlog | 4 |
| Trấn Tà, dòng đồ | P03 runtime đã bật, số tạm | G; test bonus đúng nguồn | 1/4 |
| Drop, rương, tài nguyên, cửa hàng, kinh tế | Có bảng rơi, giá/odds tạm | G/T; event + giao dịch thưởng một lần | 4/5 |
| Dị Sự | 5 loại, kỹ thuật đã nghiệm thu | G/T; giữ seed, uniqueness, giới hạn, chống farm reload; thay UI/art | 4 |
| Cáo Thị/nhiệm vụ, thành tựu, Thụ Lộc/Sự Kiện | Có một phần; roadmap nhiều TODO | G/T phần chạy được, L phần chưa có | 4/5 |
| Lịch Luyện, checkpoint, sao, boss chest | 3 map Hồi I hoạt động ở baseline; 12 map thiết kế | G/T hệ thống; M map assets | 2/4 |
| Bí Cảnh/Âm Giới | 18 tầng ở chế độ thử; các flag/caps cần đối chiếu | G/T; không mở rộng trước alpha | 4 |
| Thỉnh Thần/Thần Giáng | Có phần thử; motif Tây Du lệch chủ đề | T/C; preserve dữ liệu, không xóa quyền lợi; art/nội dung quyết định tập trung | 4/6 |
| Hành Nang, nhân vật, kỹ năng, sảnh, UI điều hướng | Có runtime | T data/state + M UI/HUD | 2/4 |
| World/map/actor art, quái, boss, skill icons, VFX | Nhiều asset cũ gắn renderer | M, không dùng sprite cũ làm art cuối | 2/3/4 |
| Âm thanh/SFX | Có hook sfx | T tách sự kiện; M âm thanh mới nếu cần, tránh gọi trong sim | 2/4 |
| Save, migration, schema | Save 23 khóa theo audit; có migration một phần | T; version, backup, idempotent; không overwrite legacy | 1 |
| Performance, Safari/iPhone | Có dynRes/CAPS/lazy load và lab; chưa đo thật đủ | T; đo thực tế, atlas/lazy cache theo skin | 1/2/5 |
| Test, QA, Công cụ DEV | Có test JS/Python, Combat Lab, golden, VFX studio | G/T; CI, smoke, regression, deterministic replay | 1–5 |
| PvP, server, guild, raid online/đấu giá | Chưa có runtime hoàn chỉnh | L triển khai; chuẩn bị core event/tick/seed/input từ mốc 1 | 6 |
| Stub phái đã xóa, renderer trùng, UI cũ, asset mồ côi, ảnh base64 | Audit có danh sách ứng viên | C; cách ly hoặc adapter, chỉ cleanup sau tests không tham chiếu | 1/5 |

## 3. Kiến trúc và quy tắc bảo toàn
- Tách core simulation khỏi renderer, HUD, audio, storage, input. Không mang DOM hoặc gọi fx/sfx trực tiếp vào sim mới; xuất event có ID, tick/time, actor/target/skill, payload.
- Dữ liệu skill, item, stats, enemy, encounter, card, drop, progression từ source thật; các công thức phải có 1 nguồn chính. Xây registry theo stable ID, display name là trường riêng.
- Core dùng step cố định (đề xuất 60 Hz, xác minh phù hợp trước khi khóa), seed RNG riêng combat/loot/event; nếu thay dt/RNG làm lệch baseline thì ghi sai lệch và điều chỉnh để giữ hành vi. Không khóa frontend/engine mới khi chưa chứng minh cần thiết. Giữ HTML5/engine hiện hữu trong lát cắt đầu.
- Khuyến nghị phương án B: port/đóng gói core đang chạy sang module mới, lớp hiển thị mới. Chỉ chuyển phương án C (lõi mới nhưng giữ contract/data/tests) nếu parity spike cho thấy không thể tách hợp lý. Không viết lại toàn bộ core vì tiện.
- Save migration: schema version, backup original, load/save roundtrip và chạy migration 2 lần giống nhau; key legacy không bị đổi nghĩa. Cho người chơi mới tách profile remake; user cũ cần quy tắc chuyển đổi/hoàn quyền lợi.
- Đặc biệt: legacy thiencuong = quyền; legacy phucma là alias phasat (thương). KHÔNG gán key phucma cũ sang quyền, KHÔNG biến save thiencuong cũ thành song giản chỉ vì trùng tên. Dùng ID mới độc lập (ví dụ remake_phucma_quyen, remake_thiencuong_songgian, remake_vanlinh_doc), migration có bảng explicit. Các ID ví dụ là đề xuất kỹ thuật, không phải tên hiển thị mới.
- Dữ liệu của Phá Sát/Truy Nguyệt và phái bị loại khỏi roster alpha phải archive/ẩn, không xóa khỏi legacy. Các asset đỏ/mồ côi chỉ loại khỏi build remake sau kiểm tra reference và rollback.
- Không chỉnh power/cd/chỉ số/tỉ lệ drop tùy ý để demo đẹp. Chỉ tối ưu art và fix lỗi sai logic có test. Mọi thay đổi gameplay có chủ đích ghi rationale + before/after.

## 4. Roadmap thực thi — một backlog, các mốc có cổng nghiệm thu
Mốc 0 — tiếp quản một lần (không audit lại 24 prompt)
- Kiểm tra repo/HEAD, lưu baseline code, tạo nhánh remake-2.0 riêng nếu đang chưa có; không đè main.
- Dùng audit_remake2 nếu còn trong workspace, đối chiếu file khóa/mâu thuẫn bằng source tại mốc HEAD. Tạo CHANGELOG, task queue chung và trạng thái VERIFIED / TECH / PASS / BLOCKED. Không tự coi TODO trong tài liệu cũ là chưa có code.
- Lập danh sách quyết định còn thiếu tại mục 7, gộp hỏi một lượt khi cần, không chặn công việc độc lập.
- PASS: có bản legacy chơi được, baseline save/test và target branch rõ.

Mốc 1 — nền tảng + Combat Core + save
- Tách hit/hurtPlayer/addStatus/later, movement/projectile/collision/AI scheduling tối thiểu, damage/status/resources, các hệ stats/gear. Tận dụng data và test cũ. Đối chiếu một đánh thường + Mao Sơn Q với cùng scenario và input/seed.
- Fix lỗi P0 (pause vẫn nhận dmg, HP NaN, double reward, camera/input, checkpoint); chạy test cũ có liên quan, phân loại test fail do legacy vs regression. Bổ sung CI smoke và parity tests.
- Save schema/version, registry stable ID, lazy load, resource budget; thiết lập telemetry FPS, memory, input latency, số quái.
- PASS: scenario baseline cho cùng outcomes (hoặc sai lệch được giải thích/duyệt), không lệch hit count/cooldown, không NaN, pause/death/save phục hồi đúng. Không kiểm thử giả bằng animation demo.

Mốc 2 — lát cắt chơi thật Mao Sơn trên nền mới
- Dùng 1 map legacy có thể chạy, 1 boss đã có dữ liệu, toàn vòng chọn phái → chơi → thẻ/nâng cấp → hoàn thành → reward/save. Mục đích kiểm chứng kiến trúc/art/UX trong game thật, KHÔNG phải site/đấu trường prototype rời.
- Claude hoàn thiện master concept, animation chung và bộ trang phục Mao Sơn, 4 hướng camera consistent, pivot/socket chuẩn; không coi V06 là approved art. Tích hợp trực tiếp pipeline mới; cả idle/run_start/run/run_stop/hit/death/dash/attack/cast.
- Đánh thường và Ngự Kiếm Quyết Q làm chuẩn: giữ mechanics đang chạy. Source q_nkq.js có Q28 timeline 540ms, launch 340ms, ring open 190, gather 110, ready 235, fade 430–620. Kiểm đoạn runtime hiện hành (có Q fallback DEV và biến thể thử đa kiếm); không copy timeline cũ khác hoặc tự kích hoạt ?qn=3/5. VFX độc lập với damage event, không bake vào sprite; phi kiếm quay về không sát thương theo Q chính thức.
- Port các kỹ năng còn lại theo mapping 3 active + 2 auto, F cũ nếu chọn slot giữ tên/cơ chế, không tự đổi thông số. HUD mới tối giản, nút phù hợp, thanh tiến độ, đọc tốt ngang mobile.
- PASS: chơi thật một run end-to-end, Q animation/VFX đúng event/hitbox, run-stop không khóa input, không 2 kiếm/tay swap/xuyên nền, camera/pivot đồng nhất. Test trên desktop + iPhone/Safari thật nếu có; nếu chưa thiết bị thật ghi UNVERIFIED, không tự PASS mobile.

Mốc 3 — hoàn thiện 4 môn phái
- Port Phục Ma từ logic quyền legacy; bảo toàn chiêu cũ tương thích. Mở class Thiên Cương Môn (tank song giản) và Vạn Linh Cốc (độc/hỗ trợ) theo thiết kế kit được duyệt; 3 active, 2 auto, 4–5 passive + stat passives.
- Một shared body rig và animator/state/event contract, action đặc thù vũ khí riêng. Trang phục/weapon manifest, không nhân lại các clip logic chung. Mọi chiêu có cast/active/recovery nếu phù hợp, hit/marker từ sim; direction, socket, range, UI tooltip trùng data.
- Mỗi class test: solo được content PvE, vai trò khác biệt (không tank/healer bắt buộc trong solo), auto có trigger/cooldown rõ, boss chịu hiệu ứng theo quy tắc, weapon không lỗi.
- PASS: 4 class chọn vào game được, chạy cùng lát cắt; test tên, mô tả, cooldown, status, kit build; clip và VFX đạt duyệt.

Mốc 4 — nối toàn hệ thống và mỹ thuật nội dung Alpha
- Tiếp nối trang bị, bồi dưỡng, tu luyện skill, thẻ giữa ải, bí tịch, drop/rương, Dị Sự, Cáo Thị, Hành Nang, boss, Lịch Luyện, Bí Cảnh; không làm lại các công thức đã tương thích.
- Hoàn thiện UI ngoài chiến đấu (sảnh, chọn phái, nhân vật, kỹ năng, kho, tiến trình, reward, settings). Dữ liệu thật, không mock. Quái/boss mới đồng bộ master; render theo chuẩn manifest/atlas. Map mới, va chạm và vị trí spawn đúng; cảnh báo đòn boss đọc được.
- Quy mô alpha lịch sử 6 map/2 Hồi, 3 Bí Cảnh đầu (roadmap cũ); chỉ xác nhận lịch sản xuất sau khi lát cắt đạt, không tự tăng số map. Bảo toàn Lv90 mở theo config hiện tại; không mở mốc cao hơn trái quyết định.
- PASS: progression/save/reward xuyên phiên; không farm reward bằng reload, map khóa không vào được, economy config không còn mock, quest/events có test. Các hệ chưa hoàn thành hoặc disabled có nhãn chính xác.

Mốc 5 — cân bằng + QA Alpha + phát hành
- Combat Lab dùng source thật, build set/level standard. Đo DPS single-target/AOE, TTK, EHP, healing per cycle, uptime/chi phí, khả năng solo và cùng team, không đánh giá bằng chỉ số dmg thô. Duyệt ngưỡng rồi mới tuning.
- Stress scenario 20/35/50/70/100 quái đã có trong roadmap; ghi frame time, FPS, memory, tải atlas, input, lỗi console, device/browser/resolution. Target 60 fps mong muốn, định ngưỡng thiết bị tối thiểu sau khi đo; không cam kết số khi chưa có thực nghiệm.
- QA logic, UI/mobile/touch, regression, new player, save migration, recovery khi refresh, artifact references. Chạy test/CI theo mốc; đánh dấu thiết bị thật chưa test. Không xóa legacy hoặc phát hành main trước duyệt.
- PASS: P0/P1 blocking hết, gameplay clip, báo cáo test baseline vs mới, known issues, rollback, alpha build link.

Mốc 6 — PvP/online (sau PvE đủ ổn)
- Từ event/tick/seed/registry core ở mốc 1, xây authoritative simulation/server, validate input và skill, snapshot/reconciliation, RNG/timing, anti-cheat, disconnect/reconnect, latency và PvP coefficient riêng.
- Team/arena/season/rank/guild/raid online theo thiết kế sau, không triển khai song song khi PvE chưa qua alpha. Không để PvP sửa tắt logic PvE.
- PASS: replay xác định cùng input, server từ chối input bất hợp lệ, trạng thái kết toán nhất quán, test latency/mất kết nối, không nhân đôi resource.

## 5. Gom 24 prompt cũ vào các mốc mới (không tạo vòng audit mới)
| Prompt cũ | Nội dung | Milestone |
|---|---|---|
| P01 | Chỉ số nhân vật | 1/5 |
| P02 | Trang bị | 1/4 |
| P03 | Trấn Tà | 1/4 |
| P04 | Chi tiết kỹ năng | 2/3 |
| P05 | Công thức combat | 1 |
| P06 | Kiến trúc config | 1 |
| P07 | Combat Lab | 1/5 |
| P08 | Migration save | 1 |
| P09 | Hành Nang | 4 |
| P10 | Cường hóa | 4 |
| P11 | Vũ khí Boss | 4 |
| P12 | Drop và phần thưởng | 4/5 |
| P13 | Thẻ biến đổi kỹ năng | 2/3 |
| P14 | Dị Sự | 4 (reuse) |
| P15 | Tinh Anh | 4 |
| P16 | Cơ chế Boss | 2/4 |
| P17 | Lịch Luyện | 2/4 |
| P18 | Báo cáo chiến đấu | 5 |
| P19 | Vạn Tượng Lục | 4 |
| P20 | Cân bằng Alpha | 5 |
| P21 | Nhiệm vụ/thành tựu | 4/5 |
| P22 | Thử thách | 4/5 |
| P23 | Onboarding | 2/4 |
| P24 | QA Alpha | 5 |

## 6. Quy chuẩn sản xuất và nghiệm thu chung
- Art reference master được chủ game duyệt là chuẩn; asset V06 chỉ tham khảo kỹ thuật. Không sản xuất hàng loạt outfit/clip trước pass master mới trên game thật. Không lấy image/GIF concept làm asset đã tích hợp.
- Manifest mỗi skin: cell/scale/pivot theo hướng, fps/timing từng clip, frame list/crop, sockets hand main/off/weapon back/tip/cast, depth order (tay trước/sau), bounds, loop/hold cuối, state transition. Không flip nếu đổi tay/vũ khí sai. Chạy 4 hướng độc lập nếu cần; input 8 hướng có map hướng rõ. Chốt scale cuối cùng theo camera thực tế của game, không nhập số sprite từ game khác.
- Animation: wind-up, contact, recovery, cancel/buffer theo luật cũ, run start/stop, hit priority, death hold. Không khóa điều khiển chỉ vì animation chưa hết. VFX: riêng từng layer, event spawn/impact/cleanup, pool/atlas, không che mục tiêu/telegraph, hitbox không chạy từ sprite.
- QA: đầu vào và seed cố định, state transitions, mỗi effect proc đúng 1 lần, damage từng nhịp, target chết/cancel/mất mục tiêu, reload/pause, save migration, orientation/touch, mobile perf. Test lại các hệ phụ thuộc sau mỗi thay đổi.
- Mỗi lần bàn giao: các file/chức năng thay đổi, commit/branch/base, demo tích hợp, ảnh/video test, số test pass/fail/skip, lỗi chưa giải quyết, quyết định chưa duyệt, bước kế tiếp thực tế. Trạng thái TECH khác art PASS và QA PASS.

## 7. Quyết định còn thiếu — hỏi một lượt, chỉ khi đến gate liên quan
Đã chốt: mục tiêu, roster, vai trò, loại kỹ năng, art pipeline, Claude làm animation, giữ hệ thống cũ. Không hỏi lại.
- Mapping 3 active/2 auto cho từng kit: xác định skill legacy nào giữ nguyên, skill nào đổi loại hoặc archive. Ưu tiên thao tác Q Mao Sơn và giữ dữ liệu cũ; những slot còn lại không tự đổi cơ chế. Cần batch duyệt trước mốc 3.
- Save của class cũ không còn roster: giữ ở legacy, chuyển class theo lựa chọn hay bù quyền lợi? Không tự chuyển hoặc xóa; profile mới vẫn phát triển được trước khi quyết định.
- Thỉnh Thần motif Tây Du: reskin theo tín ngưỡng trừ tà hay loại khỏi alpha? Bảo toàn dữ liệu, defer quyết định nội dung trước mốc 4.
- Chốt quy mô content alpha và thiết bị tối thiểu dựa trên slice/benchmark. Các con số 6 map/3 Bí Cảnh/Lv90 là mục tiêu roadmap cũ, không mở rộng tùy ý.
- Các ứng viên loại bỏ từ audit (đánh đỏ) phải được đối chiếu danh sách thực, không xóa nhầm; cleanup an toàn chỉ sau regression.

## 8. Nguồn và giới hạn kiểm chứng của bàn giao này
- AUDIT_MASTER_REPORT.md ngày 29/12/2026 (main @6418e6f): audit tổng, phân loại kiến trúc, 5 test logic đã chạy. 107/112 test test30 chưa được chạy trong audit, iPhone/Safari chưa verify. Audit sử dụng phân loại hàm heuristic và không đọc từng dòng index.
- Repo main tại thời điểm đối chiếu 30/12: game/index.html blob efc8c047b0ba77ef42d0fbfd6e93d2b06df7478e (xác minh truy cập, không rerun toàn bộ runtime); DECISIONS.md blob c81a2f322d8780b06f8cfda9d11b5a760d72493b; GAME_ROADMAP.md blob cb7d1f594d509b6d25028e65c80bad7d1755ecc5; SECT_STATUS.json blob 0eff129781a1dbb0b4f8a2987fadce92978a6bef; GAME_SYSTEM_MASTER.md blob df95ff74d0eac58d8d9833aa577333d0ddd563b2; game/dev/q_nkq.js blob a1f6f3f211f9bbf6518baec1dcc192489817943c.
- Đối chiếu thiết kế mới trong cuộc trò chuyện. Không có cam kết source runtime đã pass toàn bộ, không sửa repo trong bản bàn giao. Những mục chưa verify sẽ được test đúng milestone, không mở audit riêng.
