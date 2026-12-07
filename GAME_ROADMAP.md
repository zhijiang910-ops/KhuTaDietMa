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
| P07 | Combat Lab | TODO — chưa có xác nhận hoàn thành trong nguồn đã đọc |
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

Thứ tự: lỗi P0 khẩn cấp; P03→04→05→06→09→10→11→12; P07/08 phối hợp P0; P13–19 theo phụ thuộc; P20–24 sau nền tảng. P14 không làm lại.

## 2–6. Các luồng công việc
| ID | Nhóm / nhiệm vụ | Phụ trách / trạng thái | Bước tiếp |
|---|---|---|---|
| ART-HM | Nhân vật Huyền Mặc Idle V2 | Gemini/Claude · UNVERIFIED | Báo cáo G4 có patch trên e58cf11, chưa push; kiểm main, tích hợp riêng, giữ fallback thử nghiệm |
| ART-HM-RUN | Run 8 frame, sau đó Dash/Attack/Hit/Death | Gemini · TODO | Run trước, giữ Master/Idle; không sản xuất hàng loạt khi chưa duyệt |
| SECT | Kỹ năng 4 phái Alpha | Chưa xác minh hiện trạng · REVIEW | Đối chiếu SECT_STATUS; Cửu U là ưu tiên theo chat |
| ART-QUAI | Quái/Boss 51 mục | Codex · DOING | Ma Khuyển Idle đạt tĩnh, Run thử 1 chưa đạt; Khô Cốt/Vong Hồn/Quỷ Bùn chờ; không đổi atlas trước QC |
| UI-21 | Icon và Vạn Tượng Lục | Claude · TECH | TASK_QUEUE ghi DONE; biển Thỉnh Thần/Bí Cảnh/Lịch Luyện còn icon cũ |
| UI-HUD | Combat HUD V6 + tinh chỉnh cuối (HP/MP dài +18%, chữ +10%, Cáo Thị -15% rộng), hàng trên cùng 1 container flex căn tâm Y; thanh tiến độ giữ đủ nhãn tầng + x/y + % (không ẩn; ≥667px đạt -1,5%..+13% so bản cũ, 550×278 còn -18%, giới hạn vật lý) | Claude · CHỜ CHỦ GAME DUYỆT (sau duyệt: KHÓA bố cục HUD) | Pause trước, layout, AUTO, Thần Giáng, cảnh báo thấp máu; giữ art/font pixel | **07/12 HUD Asset V2:** Phù Ấn Trấn Tà (3 mảnh, lõi vàng/xanh/đỏ, ghim Tinh Anh, phong ấn), Ngọc Giản Trừ Tà (9/3-slice, phóng đều), hiệu ứng thưởng V2 chỉ hình (đồng tiền + linh hỏa bay vòng cung, chống bắn trùng, giải phóng khi rời trận). Chờ chủ game nghiệm thu rồi khóa HUD.
| BUG-PAUSE | Pause vẫn nhận sát thương | P0 · UNVERIFIED | Đóng băng simulation, test 60s và resume |
| BUG-HP | HP NaN/102 | P0 · UNVERIFIED | Tái hiện và tìm nguồn, không che lỗi UI |
| UI-BAG | Hành Nang và chi tiết vật phẩm | Claude dự kiến · UNVERIFIED | Lọc đồ đang mặc, bảo toàn ID/save; render dữ liệu thật; phối hợp P09 |
| UI-TOUCH | Vòng vàng khi bấm | UNVERIFIED | Xác định nguồn trước khi sửa; giữ viền trạng thái |
| DS-1/2/4/5/6 | 5 Dị Sự | Claude · TECH | Chủ game chơi thử, cân bằng Alpha, đồ độc quyền và Hỉ Khí còn chờ |
| DS-3 | Dị Sự ải Boss/sprite Huyết Quan | TODO | Backlog |
| MAP | Lịch Luyện/Âm Giới, preview 3 map | UNVERIFIED (UI-LL đọc chữ: REVIEW) | Kiểm asset và trạng thái runtime; không coi ảnh thử là đạt. UI-LL 08/12: cỡ chữ/ô/nút màn Lịch Luyện, chờ chủ game duyệt ảnh trước/sau |
| GOD | Thỉnh Thần/Thần Giáng, 4 Thần đầu | UNVERIFIED | Đối chiếu thiết kế và runtime, art/animation chưa xác nhận |
| UI-FOOD | Thụ Lộc tương tác | UNVERIFIED | Kiểm tích hợp, hiệu năng, lưu lượt ăn |
| BAL | Cân bằng toàn game | TODO | Sau Combat Lab và 4 phái Alpha |
| RELEASE | QA và phát hành Alpha | TODO | P20–24, kiểm thiết bị thật, không mở cấp/phẩm khóa |

## Cách duy trì
Mỗi phiên cập nhật đúng dòng liên quan khi nhận việc, đổi trạng thái, gặp blocker hoặc bàn giao; dùng Task ID và liên kết commit/test trong TASK_QUEUE. Không sao chép log kỹ thuật. Nếu chưa push hoặc chưa kiểm chứng, ghi UNVERIFIED/REVIEW. Khi có xung đột, đối chiếu nguồn chính thức và ghi rõ chênh lệch; không tự sửa quyết định đã khóa. Báo cáo 09:00/21:00 giờ Việt Nam đọc main, đối chiếu thay đổi, nêu việc cần duyệt và bước tiếp theo; không tự sửa code.
