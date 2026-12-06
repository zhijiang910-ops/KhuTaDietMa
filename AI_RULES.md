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
