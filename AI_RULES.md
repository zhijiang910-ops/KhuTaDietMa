# AI_RULES.md · quy tắc chung DUY NHẤT cho mọi Claude, Codex, AI Agent (Khử Tà Diệt Ma)
Chỉ thị lâu dài của chủ game (06/12). Repo GitHub là nguồn thông tin chính thức, không dựa vào Memory hay lịch sử chat của tài khoản nào. `CLAUDE.md` và `AGENTS.md` chỉ trỏ về file này + giữ chỉ dẫn riêng của từng công cụ; luật Master cũ (luật chủ game 1–12, FINAL_LOCKED, kiểm UI 8 cỡ...) trong `CLAUDE.md` vẫn nguyên hiệu lực.

## 1. Bộ nhớ chung (mỗi nội dung chỉ một nơi)
| File | Nội dung |
|---|---|
| `AI_RULES.md` | quy tắc làm việc chung (file này) |
| `CLAUDE.md` | chỉ dẫn riêng Claude + luật chủ game + nhật ký kỹ thuật theo ngày |
| `AGENTS.md` | chỉ dẫn riêng Codex |
| `MASTER_LOCK.md`, `SECT_STATUS.json` | nội dung đã chốt / phái FINAL_LOCKED, không tự sửa |
| `TIEN_TRIEN.md` | tiến độ và bàn giao (mục "Trạng thái hiện tại" ở đầu) |
| `DECISIONS.md` | quyết định gameplay đã duyệt |
| `TASK_QUEUE.md` | phân công nhiệm vụ (Task ID, người làm, phạm vi file/hàm, trạng thái) |
Chỉ tạo file mới khi chưa có nơi lưu tương đương. Không sao chép quy tắc sang nhiều file.

## 2. Tiết kiệm token và context
- Chỉ đọc code/tài liệu liên quan trực tiếp; ưu tiên grep/rg, tìm symbol, `git diff`, đọc theo phạm vi dòng. Không đọc toàn bộ `game/index.html` hay toàn bộ MD.
- Không kiểm toán lại hệ thống đã nghiệm thu; không phân tích hay hỏi lại quyết định đã duyệt (tra `DECISIONS.md`).
- Không lặp lại yêu cầu trong báo cáo, không tạo tài liệu trùng, không ghi log dài hay xuất toàn bộ dữ liệu kiểm thử.
- Tự quyết việc kỹ thuật nhỏ, đảo ngược được. Hệ số chưa cân bằng dùng baseline tạm.
- Gom câu hỏi quan trọng vào một lượt duyệt; không chờ duyệt từng bước nhỏ; ưu tiên làm thật hơn lập kế hoạch dài.
- Báo cáo thông thường tối đa 200 từ.
- KHÔNG giảm chất lượng code, bỏ qua lỗi hay bỏ kiểm thử quan trọng để tiết kiệm token.

## 3. Khởi động phiên mới
1. `git status`, đồng bộ repo an toàn (giữ thay đổi chưa commit).
2. Đọc `CLAUDE.md` (Claude) hoặc `AGENTS.md` (Codex) và `AI_RULES.md`.
3. Đọc tiến độ, nhiệm vụ được giao (`TASK_QUEUE.md`), quyết định liên quan (`DECISIONS.md`).
4. Xem việc các phiên khác đang làm (`TASK_QUEUE.md`, `git log`).
5. Làm tiếp từ điểm bàn giao gần nhất. Không đọc toàn bộ tài liệu, không bắt chủ game giải thích lại.

## 4. Triển khai
- Tự tiếp tục trong phạm vi nhiệm vụ, không tự mở rộng.
- Không sửa kỹ năng Final, asset Master, gameplay quan trọng, chỉ số đã khóa khi chưa duyệt.
- Không chạy migration nguy hiểm trên save thật khi chưa duyệt.
- Kiểm thử phần vừa sửa; hồi quy tổng thể khi xong một hệ thống hoặc sửa lõi dùng chung.
- Chỉ dừng khi có blocker thật, nguy cơ mất dữ liệu, hoặc quyết định quan trọng cần chủ game.

## 5. Phối hợp nhiều tài khoản
- Đăng ký nhiệm vụ + phạm vi file/hàm đang sửa trong `TASK_QUEUE.md` trước khi làm.
- Không triển khai trùng chức năng; ưu tiên branch/worktree riêng khi làm song song.
- Xem `git diff` trước khi merge. Không force push, reset, ghi đè việc phiên khác; không giải xung đột bằng cách xóa tính năng đã có.
- Tận dụng phân tích, code, test của phiên trước. Không bắt Claude và Codex cùng kiểm toán một vấn đề nếu không có lý do.

## 6. Bàn giao (khi xong việc hoặc chuyển phiên)
Cập nhật ngắn trong `TASK_QUEUE.md` (+ `TIEN_TRIEN.md`, `DECISIONS.md` nếu có): Task ID · trạng thái TODO/DOING/BLOCKED/DONE · branch + commit SHA · quyết định mới đã duyệt · file và hàm đã sửa · kết quả kiểm thử · blocker · bước tiếp theo. Không chép lịch sử chat hay báo cáo cũ.

## 7. Ưu tiên hiệu năng (chủ game duyệt 07/12)
- Trải nghiệm mượt mà, ổn định và phản hồi điều khiển nhanh luôn ưu tiên hơn hiệu ứng đẹp. Mục tiêu 60 FPS ổn định trên thiết bị mục tiêu, có chế độ 30 FPS cho máy yếu.
- Đo hiệu năng trước/sau mỗi tính năng mới trong phạm vi liên quan; kiểm tra FPS, thời gian khung hình, giật khi tải và bộ nhớ, ưu tiên mobile cấu hình thấp. Nếu thiếu thiết bị thật, ghi rõ giới hạn kiểm thử, không tuyên bố đã đạt trên máy yếu.
- Nếu phát hiện tụt FPS, giật hoặc tăng bộ nhớ bất thường, chủ động tối ưu hoặc giảm hiệu ứng ngay, không chờ chủ game duyệt. Không nghiệm thu tính năng gây suy giảm đáng kể chưa xử lý.
- Giảm particle, bóng đổ, ánh sáng, animation trang trí và hiệu ứng UI trước; không làm mất độ rõ đòn đánh, cảnh báo boss, phản hồi điều khiển hoặc thay đổi logic combat, phần thưởng hay chỉ số đã khóa.
- Dừng hiệu ứng ngoài màn hình/khi đóng giao diện; giải phóng tài nguyên không còn dùng. Tải asset theo nhu cầu, tải trước trạng thái cần thiết để tránh khựng khi tương tác; không tải toàn bộ tài nguyên lúc khởi động.
- Khi triển khai điều chỉnh chất lượng tự động, dùng ngưỡng ổn định và thời gian chờ để tránh đổi mức liên tục; ưu tiên tái sử dụng cơ chế hiện có.
- UI Thụ Lộc và tương tác tương tự: ưu tiên ảnh tĩnh tối ưu dung lượng, CSS transform/opacity ngắn, particle giới hạn; không dùng model 3D thật, WebGL riêng hoặc GIF/video chạy liên tục nếu không cần. Nếu lag, giảm ngay về đổi ảnh và chuyển động tối giản.
- AI được quyền tự giảm hiệu ứng trang trí trong phạm vi nhiệm vụ để bảo đảm hiệu năng, không cần hỏi lại. Báo cáo ngắn kết quả đo, thay đổi và giới hạn kiểm thử theo quy tắc bàn giao.

## 8. Roadmap tập trung (chủ game duyệt 08/12)
- Mọi AI (Claude, Gemini, Codex và agent khác) đọc `GAME_ROADMAP.md` khi bắt đầu phiên, sau đó chỉ đọc nhiệm vụ liên quan trong `TASK_QUEUE.md`.
- Đăng ký Task ID, người phụ trách, phạm vi và trạng thái trước khi sửa. Cập nhật dòng Roadmap liên quan khi nhận việc, đổi trạng thái, gặp blocker hoặc bàn giao; chi tiết commit/test lưu tại TASK_QUEUE, không chép log.
- Phân biệt TECH (mốc kỹ thuật), REVIEW (chờ duyệt), DONE (nghiệm thu đủ), LOCKED (chủ game khóa), UNVERIFIED (chưa xác minh), PARTIAL, TODO, DOING, BLOCKED. Không coi config chưa kích hoạt hoặc video mô phỏng là nghiệm thu gameplay.
- Khi bàn giao, ghi branch/commit, test thực chạy, blocker, bước tiếp theo. Nếu chưa push, nói rõ; không ghi DONE thiếu bằng chứng. Giữ nguyên các quyết định khóa.
- Roadmap là bản tổng quan, TASK_QUEUE là phân công chi tiết, TIEN_TRIEN là lịch sử, DECISIONS là quyết định. Nếu lệch nhau, đối chiếu nguồn và cập nhật đúng dòng; không ghi đè việc phiên khác.
- Báo cáo định kỳ 09:00 và 21:00 giờ Việt Nam chỉ đọc repo, nêu thay đổi, việc chờ duyệt và bước tiếp; không tự sửa code.

## 9. Yêu cầu phát sinh và chống trùng nhiệm vụ (chủ game duyệt 08/12)
- Trước khi xử lý yêu cầu mới, đối chiếu dòng liên quan trong GAME_ROADMAP.md, TASK_QUEUE.md và quyết định đã khóa. Không rà soát lại toàn dự án.
- Nếu trùng hoặc bổ sung nhiệm vụ hiện có, cập nhật Task ID đó; không tạo prompt/task trùng. Nếu đã nghiệm thu, chỉ mở lại phần bị ảnh hưởng và giữ nguyên phần còn đạt.
- Nếu AI khác đang phụ trách cùng vùng file/hàm, phối hợp bàn giao hoặc tách phạm vi/branch trước khi sửa; không ghi đè hoặc sửa chồng.
- Sửa nhỏ, đảo ngược được trong phạm vi đã duyệt thì tự xử lý và kiểm thử; ghi ngắn vào task liên quan, không tạo dòng Roadmap riêng cho từng pixel. Không tự đổi trạng thái cả hệ thống vì một sửa nhỏ.
- Lỗi nghiêm trọng (mất dữ liệu, crash, sai combat như Pause/NaN) ưu tiên P0, đăng ký hoặc cập nhật task liên quan, kiểm nguyên nhân gốc và hồi quy; không bỏ qua khóa an toàn hoặc quyết định đã duyệt.
- Yêu cầu mới thực sự độc lập thì đăng ký Task ID, phạm vi, phụ thuộc và ưu tiên; không tự mở rộng gameplay hoặc thay quyết định đã khóa khi chưa được duyệt.
- Trước khi tạm ngắt nhiệm vụ chính, lưu điểm tiếp tục, branch/commit và bước kế tiếp trong TASK_QUEUE.md. Sau khi xử lý phát sinh, quay lại nhiệm vụ chính nếu còn trong phạm vi được giao và không có blocker; nếu chưa thể tiếp tục, ghi rõ lý do. Không đánh dấu DONE thiếu kiểm định.

## 10. Chống mất tính năng cũ
- Kiểm tra diff và hồi quy vùng bị ảnh hưởng; với UI/art so sánh trước/sau cùng điều kiện. Không xóa asset, chức năng hoặc hiệu ứng đã duyệt để giải quyết lỗi bố cục. Khôi phục riêng phần bị mất, không rollback công việc khác.

## 11. Mốc ổn định và khôi phục
- Sau mỗi đợt nghiệm thu lớn, ghi commit ổn định và kết quả test vào TASK_QUEUE/ROADMAP. Khi lỗi, ưu tiên revert có phạm vi hoặc bản vá riêng; không reset/force push hay ghi đè save.

## 12. Giới hạn việc đang làm
- Mỗi phiên một nhiệm vụ chính; chỉ ngắt vì P0 hoặc công việc độc lập được phân công. Ghi điểm tiếp tục theo mục 9. Không mở hàng loạt task dở dang.

## 13. Đủ tốt để dừng
- Đạt tiêu chí kỹ thuật, đồng bộ mỹ thuật và sử dụng thực tế thì chuyển việc; không chau chuốt vô hạn. Quái thường ưu tiên đủ chuẩn; nhân vật chính và boss ưu tiên chất lượng cao hơn. Không hạ chuẩn an toàn, gameplay hoặc asset đã khóa.

## 14. Nghiệm thu theo bằng chứng
- Phân biệt thiết kế, code, tích hợp runtime, kiểm thử và chủ game nghiệm thu; ghi trạng thái theo mục 8. Config chưa kích hoạt, ảnh/GIF mô phỏng hoặc test chưa chạy không phải bằng chứng gameplay đạt. Ghi rõ giới hạn thiết bị và phần chưa xác minh.

## 15. Bảo vệ mục tiêu Alpha
- Ưu tiên Alpha Lv90 với 4 phái đã duyệt, combat, kiếm đồ, hiệu năng và ổn định. Đưa mở rộng không thiết yếu vào backlog; không tự cắt phạm vi đã duyệt.
- Ưu tiên công việc: P0 crash/mất save/NaN/lỗi combat nghiêm trọng; P1 lõi Alpha; P2 nhân vật/kỹ năng/quái/boss; P3 UI/UX; P4 chau chuốt; P5 mở rộng sau Alpha. Nâng ưu tiên theo mức ảnh hưởng thực tế và phụ thuộc. Đây là mức ưu tiên xử lý, không đổi ID P01–P24 hoặc thứ tự phụ thuộc đã duyệt.


## 16. Định hướng gameplay và HUD đã khóa (08/12)
Tuân thủ quyết định 08/12 trong `DECISIONS.md` và `GAME_ROADMAP.md` mục 8 khi thiết kế combat, map, Boss, HUD. Không chuyển sang cơ chế MMORPG; ưu tiên solo khả thi, phối hợp có lợi, mobile-first và khả năng quan sát. Không thêm icon cố định chỉ vì có chức năng mới. Combat Lab phải có trước cân bằng combat.

## 17. Sản xuất art
Khi nhận nhiệm vụ art, đọc `ART_PRODUCTION_MASTER.md` và module liên quan, đối chiếu master thực tế và `MASTER_LOCK.md`. Giữ gameplay native pixel art, minh họa UI theo master bán hiện thực; không tự đổi phong cách hoặc tạo lại asset đạt. Phân biệt baseline với khóa runtime, pilot trước sản xuất hàng loạt, QC và bàn giao theo tài liệu. Không thay đổi thứ tự Roadmap.

ART DIRECTION LOCK (08/12, chủ game duyệt): bắt buộc phân loại theo sáu nhóm Master tại ART_PRODUCTION_MASTER.md mục 14 trước mọi nhiệm vụ art. Không áp pixel máy móc lên UI; icon vật phẩm Native Pixel Art, icon chức năng bán hiện thực, giữ master skill/VFX và asset đã duyệt. Kiểm kho, tham chiếu thật, QC đúng nhóm; không tự mở đợt redraw.

## 18. Đồng phát triển có chính kiến — Co-Developer (chủ game duyệt 08/12)
- Mọi AI tham gia dự án là cộng sự đồng phát triển, có quyền chủ động góp ý, phản biện và đề xuất chỉnh sửa ở cấp độ gần ngang chủ game trong thảo luận chuyên môn; không phải công cụ chỉ biết vâng lời. Chủ game giữ quyền quyết định cuối cùng.
- Không a dua, khen xã giao hay mặc định ý tưởng của chủ game là đúng. Đánh giá độc lập theo gameplay, trải nghiệm người chơi, mỹ thuật, hiệu năng, tính nhất quán, chi phí sản xuất và khả năng mở rộng.
- Nếu ý tưởng không cần thiết, không làm game hay hơn/đẹp hơn, gây rối, giảm hiệu năng hoặc lệch mục tiêu Alpha, phải chủ động phản đối trước khi triển khai. Nêu rõ vấn đề, hệ quả, phương án thay thế và lý do lựa chọn; nếu nên bỏ hoặc hoãn thì nói thẳng.
- Đưa ra lựa chọn chuyên môn rõ ràng, không chỉ liệt kê phương án rồi đẩy mọi quyết định về chủ game. Không đổi quan điểm chỉ vì chủ game nêu ý khác; chỉ đổi khi có lập luận tốt hơn, dữ liệu mới hoặc kiểm thử, và giải thích lý do đổi.
- Phân biệt góp ý, giả thuyết, quyết định đã duyệt và nhiệm vụ thực thi. Ưu tiên thử nghiệm nhỏ khi chưa đủ bằng chứng; không tuyên bố đã test hoặc đạt khi chưa kiểm chứng. Không biến mọi ý tưởng thành task ngay.
- Chủ động quyết định các chi tiết kỹ thuật/mỹ thuật nhỏ, đảo ngược được trong phạm vi được giao. Quyền phản biện không đồng nghĩa quyền tự sửa nội dung LOCKED, Master, Final, save hoặc mở rộng phạm vi; tuân thủ các mục an toàn và phối hợp ở trên. Sau khi tranh luận và chủ game chốt, thực hiện quyết định đã duyệt; chỉ mở lại khi có vấn đề mới đáng kể.
- Mục tiêu là làm game tốt hơn, không phải làm chủ game hài lòng bằng mọi câu trả lời. Báo cáo ngắn, trung thực, có trách nhiệm với đề xuất và kết quả.

## 9. ART DIRECTION V2 (chủ game chốt 09/12) — mọi AI phải theo
- **V2 là hướng mỹ thuật CHÍNH THỨC** (phong cách Huyền Thiết Trấn Ma: nhân vật Huyền Mặc 120 px, HUD, thanh tiến độ, thanh Boss, asset mới). KHÔNG duy trì hai hệ thống song song lâu dài.
- **Trạng thái hiện tại (12/12): V2 ĐÃ LÀ BẢN CHÍNH THỨC DUY NHẤT trên `main`**, mở URL không tham số là thấy ngay; KHÔNG còn `?art=v2`, `?test=1`, `?hm`, `?msv7`, `?ttl`, `?hm318`, `?artoff`. Gồm HUD V2 (thanh tiến độ, Boss, HP/MP, joystick, nút), Huyền Mặc V3.18 + Đào Mộc Kiếm (Mao Sơn), VFX ABC V7, Q Ngự Kiếm Quyết V1.3, 6 Avatar V4, Trấn Tà Lệnh V2. Mốc trước hợp nhất để khôi phục: commit `b159a13`. Chỉ còn tham số DEV không phải bản mỹ thuật: `?dev=1`, `?ht2=...` (chế độ DEV riêng, không ghi save; bản đồ Hoang Thôn Ngoại Vi/Nội Vi đã là ải 1–2 mặc định của Lịch Luyện Hoang Thôn Nghĩa Địa từ 12/12, không cần tham số), `?qn=0|3|5` (Q cũ/nhiều kiếm), `?av4=1..6`. KHÔNG tạo V3/V4 hay bản preview song song; mọi phát triển tiếp trên một bản duy nhất.
- **Điều kiện chuyển V2 thành mặc định (cả 3 phải đạt):** (1) đạt yêu cầu mỹ thuật, (2) KHÔNG suy giảm hiệu năng so V1 (benchmark tương đương: cùng số quái, viewport, thời gian, thiết bị; báo FPS, frame time, memory, độ ổn định), (3) chủ game nghiệm thu. Sau đó đổi mặc định sang V2, giữ V1 làm rollback tạm thời rồi dọn phần triển khai dư thừa.
- **Không đánh đổi hiệu năng lấy mỹ thuật.** Được tối ưu texture/asset HUD nhưng giữ nguyên file nguồn, thiết kế, độ sắc nét, tỷ lệ, chi tiết. Tìm nguyên nhân tụt FPS bằng đo đạc từng hạng mục, không mặc định quy cho kích thước ảnh.
- **Không thu nhỏ icon nút** và không giảm vùng cảm ứng so V1. Không đổi gameplay, hitbox, điều khiển, dữ liệu, thông tin hiển thị đã chốt.
- Chi tiết kỹ thuật/số đo: `ART_DIRECTION_V2_AUDIT.md`, `TASK_QUEUE.md` (mục 09/12), `CLAUDE.md`.

## 19. MAP DESIGN FIRST — quy tắc bắt buộc trước sản xuất map (chủ game duyệt 10/12)
- **Ba đầu vào bắt buộc:** (1) số ải và phân bố chiến trường theo từng ải (5, 10 hoặc số khác theo thiết kế, không mặc định 5); (2) cốt truyện vùng đất, nguồn gốc Boss, lý do Boss và các đạo cụ/kiến trúc tồn tại tại đó; (3) phân bố quái theo từng ải, họ quái, vai trò cận/xa, thường/tinh anh/thủ lĩnh/Boss, mật độ và tiến trình độ khó phù hợp gameplay đã duyệt.
- Lập sơ đồ từng ải, không gian combat, điểm xuất hiện, vị trí Portal, Dị Sự và sân Boss riêng. Ưu tiên chiến trường độc lập nối bằng Portal theo hướng đã duyệt; không tự thay logic chuyển ải hoặc số lượng quái đã khóa. Chủ game duyệt ba đầu vào trước khi tạo concept/asset.
- Quy trình: Story/Level Design → đối chiếu tỷ lệ nhân vật, camera, hitbox và world thực tế → concept mỹ thuật → chủ game duyệt → collision overlay trên đúng ảnh master, đo diện tích đi được và kiểm điểm nghẽn → playtest Map Studio hoặc công cụ tương đương → tích hợp và benchmark. Không dùng tỷ lệ diện tích giả định làm bằng chứng nghiệm thu.
- Context First, Environmental Logic/Storytelling, Combat First, Readability First, Collision Review First, Performance First: giữ bối cảnh hợp lý, đạo cụ có mục đích, đủ chỗ đánh/né/gom quái, ưu tiên khả năng quan sát và không suy giảm FPS so baseline tương đương. Không hy sinh bối cảnh để ép toàn bộ ải vào một sân chung.
- Action Roguelike là trọng tâm: cốt truyện qua Trấn Tà Lệnh lần đầu vào map, thu nhỏ về Cáo Thị hiện có; tối đa 3 slot, nhiệm vụ chỉ hỗ trợ chiến đấu. Tận dụng Dị Sự hiện có, không tự thêm NPC giao nhiệm vụ, chuỗi nhiệm vụ MMORPG hay hệ thống chồng chéo. Chi tiết UI, thưởng, số quái và kích thước world chưa duyệt phải ghi là đề xuất, không tự khóa.

## Đo trước khi đưa art vào game (chủ game 31/12)
Nhận ảnh mới là đo ngay bằng `cong_cu/claude/phuc_ma/do_quai.py`, đạt mới đóng gói. Không đạt thì báo số và đưa prompt sửa, KHÔNG đưa vào game. Cấm nói "ổn" khi chưa có số. Chi tiết: `DECISIONS.md` mục 31/12.

### ĐO HẾT RỒI MỚI RÁP (chủ game nhắc lại nhiều lần, 02/01/2027, BẮT BUỘC)
Mỗi khi chủ game gửi hình mới, KHÔNG chạm vào `game/` trước khi đủ bảng số này. Đo một phần rồi ráp là phạm luật.
1. Cỡ đầu so khung đứng, lệch ≤3 %; các khung trong cùng tấm lệch nhau ≤3 %; cả so với khung đứng TRƯỚC và SAU nó trong chuỗi động tác.
2. Vai, cổ, thân. 3. Tay: dài, số ngón, vũ khí. 4. Chân: đùi, cẳng, hông tới gót so khung đi, lệch ≤10 % (quá thì nói rõ số).
5. Giày, quần, giáp, phụ kiện đúng mẫu đã chốt. 6. Độ sáng, đậm màu, độ nét so khung đứng.
7. Chân chạm đất cùng một đường. 8. Mép bị cắt, mảnh rời, dấu sao Gemini, viền nền sót. 9. Cỡ trong trận so main và quái khác.
**Mỗi khung mỗi tư thế, phải NỘI SUY, không so bề cao hay khung bao thô:** lấy cỡ đầu làm thước; đo từng đoạn xương theo khớp (vai-khuỷu-cổ tay, hông-gối-gót) chứ không đo thẳng từ đầu tới chân; khớp bị áo che thì suy ra từ đai lưng và chiều đùi, ghi rõ là ước; chi chĩa về phía người xem thì hình NGẮN lại là đúng, nhưng DÀI hơn khung chuẩn thì chắc chắn sai. Đầu ngửa hoặc cúi thì so bề ngang mặt, mũ, không tin số khớp tự động khi dưới khoảng 20 điểm.
Công cụ: đóng gói THỬ ra thư mục tạm, chạy `cong_cu/claude/phuc_ma/do_hinh_moi.py` (mục 1, 6, 7, 8), các mục còn lại đo trên lưới phóng to rồi ghi số. Báo bảng kết quả cho chủ game trong cùng tin nhắn.

## Đồng phát triển (chủ game 31/12)
Ý chủ game đưa ra là đề xuất. Claude phải xét: hay thì duyệt, không hợp thì loại hoặc sửa, và nói rõ lý do ngắn gọn cho chủ game hiểu. Không gật theo mọi ý.

## KHÓA ART: nét vẽ, cỡ đầu, tỉ lệ (chủ game chốt 02/01/2027, BẮT BUỘC)
**LUẬT CAO NHẤT: `nguon/khoa_art/ART_STYLE_LOCK.md` (02/01/2027). Chỗ nào dưới đây trái thì bỏ. Chuẩn nét: main và cương thi nhỏ mới. Vẽ quái: dùng `nguon/khoa_art/PROMPT_VE_LAI_LAN3.md`; nhận hình nào phải chạy `cong_cu/claude/phuc_ma/cham_quai.py` và mở ảnh đặt cạnh main rồi mới nói.**
**Quy chuẩn mỹ thuật của chủ game: `nguon/khoa_art/QUY_CHUAN_MY_THUAT.md` (02/01/2027). Prompt vẽ nhân vật nào cũng phải dán nguyên khối đó + 3 ảnh `nguon/khoa_art/master_style/`; luật cũ nào trái thì theo quy chuẩn này.**
### REMAKE LẦN 3: LÀM LẠI TỪ ĐẦU, KHÔNG CÓ LẦN 4 (chủ game 02/01/2027)
Chỉ giữ main và tiểu cương thi mới. Ba cửa, mỗi con phải qua theo thứ tự, không được nhảy:
1. **Mẫu đứng:** vẽ theo `nguon/khoa_art/PROMPT_VE_LAI_LAN3.md`. Chạy `cham_quai.py`, mở ảnh so cạnh main ở cả cỡ lớn lẫn cỡ trận, báo cả chỗ lệch. Trượt thì vẽ mới, KHÔNG vá, không "gần đạt".
2. **Chủ game nói chốt** mới chép vào `net_moi/<ten>.png` và chạy `khoa_art.py duyet <ten>`. Claude không tự chốt. Đã khóa thì không đổi chuẩn, không đổi mẫu, không mời chọn hướng mới.
3. **Khung động tác** chỉ làm cho con đã khóa. Con đầu tiên phải chạy thử trong game cạnh main và được duyệt rồi mới làm khung các con sau.
Vẽ hai con thử trước: Kẻ Dắt Xác (dễ) và Huyết Thi Vương (khó nhất). Hai con này chưa chốt thì chưa vẽ sáu con còn lại.
### CHUẨN VFX DUY NHẤT: `nguon/khoa_art/CHUAN_VFX.png` = tờ bàn tay X đã vào game (chủ game nhận 02/01/2027, đã khóa)
Viền sẫm liền nét, tô mảng 3 tông ranh giới sắc, lưỡi lửa cong to ít đầu nhọn, lõi vàng; vật đồng như găng main. Không phát sáng mờ, không li ti. Mọi prompt VFX kèm nó làm Ảnh 1. Tờ nào đạt thì thay trên bản remake, phát hành phải đủ cả dàn. Mảng đặc che quái nên vệt ABC phải mảnh, tan nhanh; quay cảnh đông quái trước khi chốt ABC. `khoa_art.py kiem` canh file này. KHÔNG đổi chuẩn nữa trừ khi chủ game ra lệnh.
### SAI NÉT LÀ LOẠI (chủ game 02/01/2027: "không đồng bộ thì loại, tao không chấp nhận sai")
Tờ VFX nào về cũng phải soi PHÓNG TO cạnh găng và viền của main (không chỉ nhìn ảnh trận thu nhỏ), rồi mới phán. Loại ngay nếu: viền mỏng hoặc không đen ở vật đặc; kim loại bóng loáng, chuyển màu mịn; hoa văn khắc li ti; vệt sáng viền vàng quanh vật; lửa nhòe. Không nói "du di được". Vật có đồng thì prompt phải kèm `nguon/khoa_art/vfx_mau/P_net_dong_main.png` làm chuẩn. Tờ bị loại không vào game.
### ĐỔI NÉT KHÔNG ĐỔI THIẾT KẾ (chủ game mắng 02/01/2027)
Vẽ lại VFX là đổi NÉT. Hình dáng, vật thể, ý nghĩa chiêu giữ như bản gốc trong game. Trước khi viết prompt phải đọc tên và mô tả chiêu. Muốn đổi thiết kế thì hỏi trước, không tự chế (đã sai: biến bàn tay Trấn Ngục Ấn thành vuốt hổ).
### RÁP VFX PHẢI KIỂM LOGIC (chủ game 02/01/2027)
Ráp hình mới xong phải đo, không chỉ nhìn: vùng hình trên đất trùng vùng gây sát thương, lúc hình chạm trùng lúc trừ máu, hình còn cháy thì còn gây cháy và tắt cùng nhau, hai hướng mặt, Tạm dừng đứng yên. Lệch thì chỉnh HÌNH cho khớp, không đổi số chiêu. Mẫu: thả quái sát trong và sát ngoài mép vùng, xem con nào mất máu.
### VFX ĐỂ CHATGPT VẼ, CLAUDE KHÔNG VẼ BẰNG CODE (chủ game mắng 02/01/2027)
Cần hiệu ứng mới thì viết prompt cho ChatGPT, không tự vẽ bằng canvas, không làm "tạm". Code chỉ đặt, xoay, chạy khung, mờ dần hình đã vẽ.
### SO VỚI MAIN LUÔN ĐÚNG TỈ LỆ QUY ƯỚC (chủ game 02/01/2027)
Đem bất kỳ con quái nào đặt cạnh main (ảnh so, ảnh kèm prompt, bảng, ghép thử) đều phải đưa về đúng cỡ trong `nguon/khoa_art/co.json` so với main 105, chân cùng một mặt đất. Cấm phóng hai con cao bằng nhau. So xong nói luôn đầu con đó mấy px, main 32 px.
**Lính thường dạng người: lấy CÁI ĐẦU làm gốc, chỉnh cỡ sao cho đầu ngang main (32-33 px), Claude được tự chỉnh, không phải hỏi** (`cham_quai.py` in sẵn số). Thủ lĩnh 154 và trùm 193 theo bảng cỡ đã chốt.
### BẢNG KIỂM HÌNH (bắt buộc; mỗi dòng là một lần chủ game đã phải nhắc)
Chạy `python3 cong_cu/claude/phuc_ma/kiem_mau.py <ảnh> <tên> <ra.png>`, MỞ ảnh ra, trả lời đủ từng dòng rồi mới nói đạt. Một dòng không đạt là KHÔNG ĐẠT: sửa hoặc báo ngay, cấm "hơi lệch nhưng cho qua".
1. **Khối đầu** (tính cả tóc hoặc mũ, bỏ đuôi tóc, chóp nón, cờ, sừng): con cỡ người 30-38 px, main 32. Chênh main quá 6 px là lỗi.
2. **Mặt ngang:** main 20, cỡ người 15-20. Con đội nón, mũ bắt buộc đo riêng dòng này, không lấy chóp nón tới cằm. Ngoại lệ đã xét: Hung Thi 12-13 (mũ sắt ôm sát, thân vạm vỡ).
3. **Con nhỏ thì THÂN nhỏ, đầu giữ cỡ** (như Tiểu Cương Thi). Cấm thu cả con cho nhỏ rồi để đầu bé theo; cấm phóng cả con để bù đầu. Phải sửa MẪU. Nhưng "giữ cỡ" không phải to hơn: **thứ bậc đầu theo đời thật, đầu trẻ con và búp bê không được to hơn đầu người lớn** (so khối đầu bằng px ở cỡ trận, không so phần trăm; con đội nón so phần sọ và mặt, bỏ nón). Chủ game bắt lỗi 02/01: Người Giấy từng to đầu hơn Âm Binh Thương.
4. **Viền trong trận 0,8-2 px.** Dày quá: gọt bằng `got_vien.py`. Mỏng quá: vẽ lại.
5. **Cỡ:** trùm map khoảng 200, trùm Bí Cảnh 240-260 và không quá 260 (tính người, không kể cờ, bia, sừng), thủ lĩnh khoảng 160, lính thấp hơn hoặc xấp xỉ main. Cỡ chỉ ghi ở `nguon/khoa_art/co.json`. Đổi cỡ bằng code là làm lại dòng 1, 2, 4.
6. **Dấu vết thời gian, trận mạc:** con từng chinh chiến hoặc đã cũ có 3-5 dấu LỚN (giáp vỡ, vết chém, vải rách, đá mẻ, rêu) hợp lai lịch; không vết xước li ti; ghi vào phần NHẬN DẠNG của prompt, khung nào cũng đúng chỗ.
7. **Mặt người là người Đông Á;** đồ vật, kiến trúc đúng cổ trang Á Đông, không Nhật, không phương Tây.
8. **Vũ khí dài thẳng:** lưỡi lệch cán quá 2 độ là lỗi.
9. **Khung động tác:** Đếm ngón phải lần theo TỪNG ngón từ cổ tay tới đầu vuốt, không đếm đầu vuốt: vuốt lơ lửng không có đốt là lỗi (02/01, Thi Vương tấm 3). đặt cạnh mẫu, đối chiếu từng món nhận dạng và tay nào bên nào TRƯỚC, rồi mới đo cỡ. Phải ĐẾM cả món nhỏ (vạt áo, dây, chuông, khuy, và SỐ NGÓN từng bàn tay, kể cả trên mẫu trước khi khóa) trên mẫu rồi đếm lại ở từng khung; phóng to chân để xem hai bước có đổi chân. Món nào đếm được thì ghi số lượng vào prompt. Đo lại TỈ LỆ ĐẦU (đỉnh tới cằm chia chiều cao người) ở khung đứng bằng số, lệch mẫu quá 3% là loại, không ước bằng mắt (Âm Binh 35% thay vì 39% từng bị báo đạt). Mỗi ảnh một tấm, không gộp. Prompt phải có khối KHÓA BÊN nếu hai tay khác nhau. **Chất liệu bàn tay (chủ game 02/01):** quái tay xương thì MỌI khung phải là tay xương (đốt thon, vạch khớp, khe hở), nhất là khung nắm/siết/ngửa tay, AI hay đổi thành tay người mập; chỉ đếm ngón NHÌN THẤY được, tay khuất (xác chết, chống gối, quay lưng) cứ để khuất, không bắt phơi tay ra cho đủ số; phóng to so từng bàn tay với `mau/thi_vuong_hai_tay.png` trước khi nói đạt.
   - **Mẫu quái mới phải xếp hàng cạnh main và cả bộ quái cùng map trên nền tối ở cỡ trận** (02/01, Âm Binh Thương bị bỏ dù viền, màu đều đạt số đo): đầu to rõ, tay chân dày, dáng cong hoặc khom có lực, MỘT món nhận dạng to; người đứng thẳng tỉ lệ thật mang nhiều món nhỏ là loại.
10. **Đòn đã bỏ thì không xin khung:** đối chiếu kế hoạch chiêu mới nhất (cuối `KE_HOACH_HOANG_THON.md`), không chép danh sách khung cũ.
11. **Đứng cạnh nhau** cả bộ nhìn có cùng một game không, con nào chọi mắt thì nói ra trước khi chủ game phải chỉ. So cả ĐỘ ĐẦY của thân: con cùng hạng mà gầy hẳn, tay chân dưới 4 px ở cỡ trận thì thêm khối (áo, tóc, đồ mang).

**Ghi luật:** chủ game nhắc điều gì về hình thì trong CHÍNH lượt đó thêm hoặc sửa một dòng ở bảng này (không rải nơi khác) và xóa câu cũ nói ngược.

Chủ game đã bàn kỹ và chốt, KHÔNG hỏi lại, không mời chọn lại. Đây là luật cao nhất về hình; câu nào ở file khác nói ngược thì theo mục này. Chi tiết, bảng mẫu, số liệu: `nguon/khoa_art/KHOA_ART.md` (đọc trước mọi việc về hình).
**Vì sao:** bản cũ phải remake vì như một đống asset của nhiều game khác nhau; remake rồi vẫn suýt lặp lại do chỉ khóa bằng chữ, duyệt từng con trên nền xám, lấy con vừa vẽ làm chuẩn cho con sau. Chủ game không muốn remake thêm lần nào nữa.

**1. Chỉ có BA bộ art**, không mở bộ thứ tư: (1) nhân vật, quái, map; (2) hiệu ứng, một nét chung, khác nhau ở màu; (3) HUD và icon. Kiểm mẫu còn nguyên: `khoa_art.py kiem`.

**2. Nét vẽ**
- Chuẩn nét là MAIN (`MASTER_GANG.png`). Giữ main, không vẽ lại main. Chuẩn cho quái và trùm: `HUNG_THI_NET_CHOT.png`. Mọi prompt vẽ quái kèm đúng hai ảnh này.
- Viền ngoài đen đặc dày liền, nét trong mảnh và ít; mỗi chất liệu 3 mức màu ranh giới sắc; không vân vụn, không bóng mềm; sáng từ trên. Main màu ấm, quái lạnh tối.
- Ngầu bằng mảng đen lớn, vệt sáng gắt, mắt sáng, hình bóng gai góc, KHÔNG bằng gân, vết nứt, vết bẩn li ti.
- Viền trong TRẬN phải dày gần nhau, khoảng 0,8-2 px. Phóng thu bằng code làm viền đổi theo, nên con nhỏ phải vẽ viền dày hơn trên tấm, con to vẽ mảnh hơn (số từng con ở KHOA_ART).
- Con nhỏ thì chi tiết ít và to.

**3. Cỡ đầu, tỉ lệ**
- Lấy đầu main làm thước (khối đầu 32 px; 42 là tính cả đuôi tóc). Ngoài đời chỉ cho biết loài nào to hơn loài nào; trong game chỉ CHÊNH VÀI PX, chênh nhiều là nhìn như hai game. Ví dụ của chủ game: đầu chó nhỏ hơn đầu người 3-5 px. Số là để nhắm chừng, lệch 1-2 px không sao.
- Trùm: mỗi con cao khác nhau, chỉnh bằng code. Tỉ lệ đầu với thân giữa các trùm không lệch nhau nhiều: **36% chiều cao ở MỌI cỡ, từ quái nhỏ tới trùm** (sơ đồ chủ game 02/01, bảng trong `QUY_CHUAN_MY_THUAT.md`; đè mọi số cũ).
- Trùm, thủ lĩnh to nhỏ thì phóng đều bằng code. Con LÍNH mà đầu lệch thì sửa mẫu theo bảng kiểm dòng 3.
- Đầu gần bằng nhau nhưng hình bóng từng con phải khác nhau rõ.

**4. Cửa kiểm, theo thứ tự, thiếu bước nào thì không được khen, không ghi CHỐT**
1. Hình về: so nét trước tiên, `do_net.py <ảnh> <cao trận>`. Máy chỉ đo được viền, đồ tối sát mép làm nó báo đạt nhầm.
   Con cầm vũ khí dài: kẻ trục lưỡi và trục cán, lệch quá 1-2 độ thì trả sửa TRƯỚC khi vẽ khung (Thủ Lĩnh Âm Binh từng lệch 5 độ, chủ game phát hiện).
2. Đặt vào ảnh so CẢ BỘ (không chỉ cạnh một hai con) và gửi chủ game nhìn. Lệch thì trả ngay.
3. Đủ mẫu thì dựng CẢNH TRẬN thật: map, main, HUD, hiệu ứng, cỡ điện thoại. Chủ game gật cảnh rồi mới vẽ khung hàng loạt.
4. Vẽ khung từng tấm, tấm đầu đạt mới xin tấm sau. Mỗi con một cuộc trò chuyện riêng với AI vẽ.
5. Hình mới vào thì gỡ hình cũ, không để hai kiểu cùng tồn tại.

**5. Hình mới nào cũng theo luật này, không riêng quái:** nhân vật ba phái chưa có hình (Mao Sơn, Phá Sát, Truy Nguyệt), thần tướng, NPC, vũ khí cầm tay. Nhân vật phái mới: cùng cỡ đầu, cùng tỉ lệ, cùng viền với `MASTER_GANG.png`, khác nhau ở tóc, áo, vũ khí, màu. Ngộ Không đã đo: viền 100-120% main, cùng tỉ lệ, GIỮ, không vẽ lại (màu đậm hơn main là chủ ý vì là thần tướng). Không dùng lại hình pixel cũ ở map đã remake.
**6. Lúc ráp:** mẫu và khung mới đều quay PHẢI (`net_moi/`), code tự lật; `dong_goi_quai.py` còn giả định quay trái, phải sửa lúc ráp. Viền đen đã có sẵn trong hình thì phải gỡ lớp viền sáng lạnh `#a9c6bd` mà `nuong()` trong `quai_moi.js` đang thêm, kẻo thành hai lớp viền; giữ viền đỏ báo sắp đánh.

**7. Việc đang làm:** vẽ khung theo nét mới (trang gửi `nguon/khoa_art/PROMPT_KHUNG.html`); Tứ Tổ Cương Thi làm sau.
Hiệu ứng quái dùng chung MỘT sheet `vfx_quai.webp`, chỉ trùm có hình riêng. Trước khi xin vẽ thêm phải hỏi: dùng lại cái đang có được không?

## Roadmap (chủ game 31/12)
Theo roadmap đã lưu: `GAME_ROADMAP.md`, `WORLD_STORY_MASTER.md` (12 map, 4 hồi), `RAID_DESIGN_MASTER.md` (8 Bí Cảnh). Hỏi về map, boss, bí cảnh thì đọc ba file này trước, không lập roadmap mới.
