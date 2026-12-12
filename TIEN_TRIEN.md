# Khử Tà Diệt Ma 驅邪滅魔: tóm tắt tiến độ (24/11)

## Trạng thái hiện tại (06/12) · đọc phần này trước
- Quy tắc chung: `AI_RULES.md`. Phân công: `TASK_QUEUE.md`. Quyết định đã duyệt: `DECISIONS.md`. Chi tiết kỹ thuật theo ngày: cuối `CLAUDE.md`.
- Dị Sự (07/12): đủ 5 Dị Sự tự xuất hiện trong Lịch Luyện, thay hẳn Kỳ Ngộ cũ; test `disu_all.js`, `disu_reload.js` đạt (`RANDOM_HORROR_EVENTS.md` mục 15–16). Bước tiếp: chủ game chơi thử, cân bằng sau.
- Dị Sự (07/12, mục 17): xuất hiện 2 lớp, ~24% lượt có 1 Dị Sự, chống thoát vào lại, thưởng chính đồ độc quyền/nguyên liệu/Bí Tịch, hook Dị Sự Lục; test `disu_spawn.js`.
- Dị Sự (07/12, mục 18): mỗi Dị Sự có điều kiện tự nhiên riêng (hạ 20 quái, lặng sóng, đông quái, đi xa, túi nhiều tiền), tổng vẫn ≈24%; sửa cột Đả Tường dưới chân; `diLibView` cho Dị Sự Lục
- Dị Sự (07/12, mục 19): Prompt 14 hoàn thành kỹ thuật; mỗi chặng định sẵn 1 Dị Sự theo seed, mỗi loại ≤30% tổng, AFK không tính giờ; cân bằng để Alpha
- Lịch Luyện V5 (08/12): đủ 6 banner + 9 icon chính thức, xem được 6 map Alpha (Hồi II khóa Khởi Hành), REVIEW chờ chủ game.
- P0 chỉ số/trang bị: phiên P0 đang làm (S0–S3).
- Các mục bên dưới là lịch sử 24–25/11, có thể đã cũ.

### ART-QUAI · bàn giao 07/12
- Nguồn: ZIP đính kèm `ban-giao-toan-bo-quai-khu-ta-diet-ma(1).zip`, atlas tại `ce6d741`. ZIP qua kiểm tra toàn vẹn. 51 mục: 24 thường, 6 Thủ Lĩnh, 15 atlas Tinh Anh/Boss, 6 Idle bổ sung. Mở `DOC-TRUOC.md` và `DANH-SACH-VA-SO-DO.csv` trong ZIP để định vị file.
- Mốc `tham-chieu/main-a-104px-ao-diu.png`: canvas 128×128, bbox alpha (48,14,86,118), cao 104 px. So ngang 1×, phóng 5× nearest-neighbor. Đo riêng thân và phần nhô, đo sọ tới cằm bỏ tóc/mũ/sừng. Quái thường/Tinh Anh giữ nhỏ hơn Main khi vào game. Dùng góc 3/4, màu âm giới, cụm pixel rõ và viền tối. Giữ nguồn nguyên bản.
- Ưu tiên Idle `quai_04_vong_hon` (atlas 73 → mẫu 72 px), `quai_06_oanhon_xa` (67 → 85), `quai_12_quy_bun` (62 → 78). Đây là mẫu có sẵn, chưa phải kết quả phiên này. Vong Hồn: tách tóc đen và nếp áo khỏi nền tối. Khô Cốt: đọc rõ sọ, tay và cung ở 1×. Quỷ Bùn: đọc khối bùn nặng và tay, giữ độ khác biệt với Thủ Lĩnh. Trước mỗi lượt, xác nhận ảnh đầu vào, vùng sửa, canvas, hướng nhìn, nền alpha và chi phí hiển thị. Thử một ứng viên Idle mỗi lần, đối chiếu gốc và Main, chỉ giữ bản tốt hơn, chốt Idle rồi dựng animation.
- So sơ bộ bảng Idle: giữ Âm Binh Thủ Lĩnh (thân 99, toàn hình 127, 36 khung), Man Giáp và Hắc Vũ (36 khung/bộ), cùng Ngưu Đầu, Mã Diện, Hắc/Bạch Vô Thường đã đạt. So tiếp Quỷ Bùn Thủ Lĩnh với bản thường (114,8 px, còn dấu hiệu hình dáng cấp bậc khác mạnh), Khô Cốt với Quái Liêm Hồn Sứ, và Huyền Lang với Ma Khuyển Vương (silhouette gần nhau). Sáu Idle bổ sung: Tinh Anh 97–99 px, ba Boss Sư Đà Lĩnh 174–185 px. Hoàng Nha có đầu ước tính 88 px, cần đo lại phần sọ riêng. Đây là nhận xét từ bảng Idle, nghiệm thu từng bộ và kiểm trong game còn treo.
- PixelLab đã đăng nhập. Vong Hồn thử 1 lượt Creator → Edit image → Pixen, No Background, nguồn `idle-moi.png` 128 × 128, Auto-add Off. Prompt chỉnh đầu/cổ vai, giữ tay, áo, đuôi và neo. Ứng viên trong Gallery đổi viền đuôi và nếp áo ngoài vùng cần sửa, chưa đạt; giữ nguồn. Creator vô hiệu hóa Inpaint; Pixelorama báo thiếu WebGL 2. Cần môi trường Pixelorama có WebGL 2 để khoanh vùng trước khi dùng thêm lượt. Lượt 2 dùng cùng nguồn và canvas, thu hẹp chỉ cằm/mặt bên trong tóc. So PNG 1×: xuất hiện vệt sáng trên đỉnh tóc, đường áo và đuôi vẫn bị vẽ lại. Kết luận hai ứng viên chưa đạt. Giữ bản nguồn, dừng Pixen toàn ảnh. Chưa dựng animation hay sửa asset game.

- Chuẩn nghiệm thu và thứ tự rà soát đầy đủ tại [MONSTER_ART_MASTER.md](MONSTER_ART_MASTER.md). Các số dưới đây là chiều cao toàn Idle, theo thứ tự atlas game → mẫu bàn giao. Main A là tham chiếu chung. Chưa có thông số PixelLab đạt nghiệm thu.

| ID | Cao toàn Idle | Canvas mẫu | Đầu mẫu ước tính | Nguồn Idle mẫu | Trạng thái | Animation mẫu | Lượt |
|---|---:|---|---|---|---|---|---:|
| `quai_04_vong_hon` | 73 → 72 px | 128 × 128 | 26 × 29 px | `sprite-de-sua/quai_04_vong_hon/idle-moi.png` | Đang chỉnh Idle | Chưa dựng | 2 |
| `quai_06_oanhon_xa` | 67 → 85 px | 128 × 128 | 28 × 28 px | `sprite-de-sua/quai_06_oanhon_xa/idle-moi.png` | Chưa xử lý | Chưa dựng | 0 |
| `quai_12_quy_bun` | 62 → 78 px | 128 × 128 | 33 × 30 px | `sprite-de-sua/quai_12_quy_bun/idle-moi.png` | Chưa xử lý | Chưa dựng | 0 |


#### Rà soát tiếp ở 1× và 5×

- Khô Cốt Cung Thủ: atlas 60 × 67 px, mẫu 53 × 85 px (bbox). Mẫu rõ sọ, bàn tay nắm cung và áo ở 1×. Mũ trùm làm đầu nhìn nặng, nhưng phần sọ lộ ra nhỏ hơn cả khối mũ. Giữ mẫu 85 px làm ứng viên Idle để kiểm map và đo sọ riêng. Giữ atlas đang chạy cho tới khi mẫu qua kiểm. Nếu sửa, ưu tiên đường viền mũ và cổ, giữ bàn tay và cung.
- Quỷ Bùn thường: atlas 51 × 62 px, mẫu 66 × 78 px. Cả hai đọc ra dáng khom và tay dài, mẫu 78 px nhấn mạnh sọ/hốc mắt và ngón tay. Cần so trên nền bùn hoặc đá tối, giữ dáng khom. Nếu chỉnh đầu, giảm độ nặng của vòm sọ trong vùng khóa, giữ hàm và vai. Giữ atlas hiện hành trong lúc chờ.
- Dạ Xoa Xích Quỷ (101 px) và Thực Nhân Cốt Yêu Thủ Lĩnh (102 px): tạm giữ; Dạ Xoa đọc bằng dáng đứng và xoa, Cốt Yêu bằng bề ngang, vai và chùy xương. Hai con ở vùng thấp của dải Thủ Lĩnh; ưu tiên kiểm cảm giác cấp bậc trong trận.
- Quỷ Sai (83 px): ưu tiên kiểm độ đọc khi đặt trên map tối, đầu và thân chìm hơn vũ khí trong bản xem 1×. Ngưu Ma Vương và Ma Khuyển Vương (đều 118 px làm tròn): giữ atlas hiện hành, ưu tiên kiểm Ma Khuyển với Huyền Lang Yêu vì dáng đầu sói và cấu trúc áo giáp gần nhau.
- Quái Liêm Hồn Sứ: atlas 94 × 89 px có dáng lao và hai lưỡi móc; mẫu 67 × 97 px chuyển thành sọ lớn, mũ trùm và một lưỡi thấy rõ. Giữ atlas vì mẫu đổi silhouette và cách đọc vũ khí, đồng thời cần thử scale hiện hành trước khi đưa mẫu vào game.
- Lượt rà này dùng 0 lượt PixelLab. So 1× toàn nhóm, phóng 5× riêng Khô Cốt/Quỷ Bùn trên nền kiểm trung tính. Kiểm trên map thực tế và nghiệm thu tích hợp còn treo.


- Kiểm nền thật từ asset game tại `0671c018`: Khô Cốt trên `g_vongxuyen.jpg`, Quỷ Bùn trên `g_hoangtuyen.jpg`, đặt cạnh Main A 104 px, hiển thị 1× và 2×. Ưu tiên mẫu Khô Cốt 85 px vì mắt sọ và tay/cung rõ. Quỷ Bùn 78 px rõ dáng và tay hơn atlas, nhưng mảng sáng của sọ gần tông nền Hoàng Tuyền; giữ atlas trong lúc xét chỉnh tương phản cục bộ. Đây là kiểm Idle tĩnh, chưa kiểm camera, neo hoặc animation trong trận. Không dùng thêm lượt. Từ đây mọi đợt sửa kèm ảnh và video so sánh trước/sau theo yêu cầu chủ game.

- Khô Cốt: mô phỏng Idle trên nền Vong Xuyên ở tầm Vừa/Gần theo công thức camera game. Atlas hiện hành có 92 px alpha × 0,73043 ≈ 67,2 px thế giới; mẫu 85 px tại scale thử 1,0, nếu tái dùng 0,73043 sẽ chỉ còn 62,1 px. Neo mẫu thử (63,5; 126) để mép chân cách điểm neo 2 px, gần mức atlas cũ khoảng 2,2 px thế giới. Mẫu đọc rõ sọ và tay/cung ở tầm Vừa. Clip 10 giây và ảnh so sánh đã xuất. Chromium local thiếu binary nên đây là mô phỏng theo cấu hình, chưa kiểm gameplay. Chưa thay atlas hoặc scale trong game, chưa chốt Run/Attack, 0 lượt PixelLab thêm.

- Chủ game duyệt chỉnh mũ Khô Cốt: hai mẫu đều cao 85 px. Đầu Khô Cốt tính cả mũ khoảng 28 × 28 px, Sơn Tặc bỏ đuôi khăn khoảng 22 × 27 px. Thu 2–3 px bề ngang từ phía sau mũ Khô Cốt; giữ phần mặt, đỉnh mũ, tay/cung, bao tên, thân, neo và chiều cao. Ưu tiên mask mép ngoài phía sau mũ, soi 1× cùng Sơn Tặc. Phiên này chưa có quyền điều khiển trình duyệt để chạy PixelLab; 0 lượt thêm, chưa xuất ứng viên. Khi có ứng viên, xuất ảnh/clip trước–sau.

- Khô Cốt thử 1 lượt PixelLab Creator → Edit image → Pixen, ảnh nguồn `idle-moi.png` 128 × 128, No Background, Auto-add Off, yêu cầu bóp mép trái sau mũ 2–3 px. Đã so PNG 1× và 4× trên Vong Xuyên cạnh Sơn Tặc. Bbox nguồn (37,39,90,124), kết quả (36,36,90,123), cao 87 px thay vì 85. Có 1.964 pixel có nội dung đổi ở hàng 69 trở xuống. Loại ứng viên vì đổi ngoài mũ và lệch neo. Giữ mẫu Idle nguồn; lần tiếp theo cần sửa theo mask. Tổng bộ quái 3 lượt PixelLab, chưa dựng animation và chưa đổi atlas game.

- Quỷ Bùn thử 1 lượt Creator → Edit image → Pixen, 128 × 128, No Background, Auto-add Off, tăng tương phản mảng sọ trên nền Hoàng Tuyền. Bbox giữ (31,46,97,124) và cao 78 px. Mảng sọ tách nền hơn nhưng kết quả đổi khối đầu và viền tay, có 2.013 pixel thay đổi dưới sọ (từ hàng 76), nên chưa chọn thay Idle nguồn. Đã xuất ảnh 1×/4× và video tĩnh. Tổng 4 lượt PixelLab. Kiểm Creator Classic/Pixen/Pro không tìm thấy điều khiển mask. Để tiếp tục chỉnh cục bộ, cần PixelLab Inpaint qua Pixelorama/Aseprite hoặc được chủ game duyệt dùng API/MCP chính thức. Chưa đổi atlas game.

- Chủ game đã duyệt dùng PixelLab API/MCP chính thức. ZIP bàn giao `(2)` qua CRC, Idle Khô Cốt 85 px đồng nhất byte với ZIP `(1)`. Đã khoanh mask 128 × 128, 181 px trắng ở mép sau mũ, bbox (52,40,68,66), lưu `kho-cot-mask-mep-mu.png`. Schema Inpaint v3 đã xác nhận trắng=sửa, đen=giữ. Đọc `/v2/balance` qua cấu hình proxy ghi trong repo trả HTTP 401 và chưa có credential PixelLab trong phiên. Chưa gửi lệnh tạo, tổng 4 lượt. Khi xác thực sẵn sàng, xác minh balance rồi chạy đúng một lượt, kiểm diff ngoài mask, chiều cao và neo, xuất ảnh/clip so với Sơn Tặc.


- QA Huyền Lang Yêu / Ma Khuyển Vương: dải PNG ZIP (2) có 31/31 khung Idle, Run, Attack, Hit, Death trùng RGBA khi bỏ 3 cột đệm bên phải ô Huyền Lang. Đây là cặp duy nhất trùng Idle sau crop alpha trong 45 atlas. Metadata `main` vẫn ghi Huyền Lang w108 scale 0,84, Ma Khuyển w105 scale 1,24, cùng neo (53,107). Idle trong game khoảng 80 và 118 px; mẫu Huyền Lang 102 px làm hai cấp gần nhau hơn. Giữ atlas Huyền Lang hiện hành; khi làm Ma Khuyển, ưu tiên silhouette riêng (vai lệch, bờm gáy gãy, dấu ấn xích lớn) trước khi dựng animation, giữ hướng và nhận diện sói. Đã xem trên nền Hoàng Tuyền ở 1×/2×, không dùng thêm lượt.

- `cap_langvuong` · **Idle đạt** ở vòng nghiệm thu hình tĩnh. PixelLab web Creator → Edit image → Pixen, 1 lượt, No Background, Auto-add Off. Lấy frame native 105 × 104 từ ZIP `(2)`, đặt (+19,+6) lên canvas 144 × 116. Bản mới `ma-khuyen-vuong-idle.png`, PNG alpha nhị phân, bbox (32,15,111,110) giữ nguyên so nguồn đã căn, 95 px nét vẽ × 1,24 ≈ 118 px hiển thị, neo bàn giao dự kiến (72,113) theo offset. Giáp vai sắt bất đối xứng viền ngà, bờm gãy và xích ngực tách cấp rõ khi so 1×/2× trên nền Hoàng Tuyền với Huyền Lang. Ảnh và clip đã xuất. Tổng 5 lượt PixelLab. Chưa dựng animation mới, chưa thay atlas trong game. Khi dựng, dùng Idle mới làm chuẩn, giữ neo và metadata nhịp của atlas đang chạy.

- Khô Cốt thử lần 2 bằng Creator → Edit image → Pro Flash (128 × 128, Remove background, 6 lượt sau khi nạp nguồn). Bbox giữ (37,39,90,124) và cao 85 px, nhưng alpha trong mask mép mũ trùng hoàn toàn ảnh nguồn. Mép sau mũ chưa thu, còn thay màu ngoài vùng sửa. So 1×/4× trên Vong Xuyên cạnh Sơn Tặc, xuất ảnh và clip. Loại bản thử; giữ nguồn, dừng chỉnh toàn ảnh cho Khô Cốt. Tổng bộ quái 11 lượt, atlas game chưa thay.

- `cap_langvuong` · Ma Khuyển Vương: Idle đã đạt, bắt đầu dựng Run. PixelLab Creator → Animate with text → V3; nguồn `ma-khuyen-vuong-idle.png` (144 × 116, cao 95 px; `libfile_660da30904688191859994d4b30fff83`), góc 3/4 hướng phải, nền trong suốt, Frame count 8, palette None, Auto-add Off. Lệnh chạy tại chỗ, giữ mõm, giáp vai, xích, đai đỏ và một đuôi. Giá 3 lượt; tổng QA bộ quái 14. Kết quả có trong Gallery dưới prompt `Fast grounded in-place run loop`; preview báo 9 ô, cần tách frame tham chiếu khỏi 8 frame chuyển động sau khi lấy file. Bản tải chưa có tệp xác minh, còn phải kiểm vòng lặp, chân, neo và so clip với `sprite-de-sua/cap_langvuong/png-tu-atlas-game/run.png` (8 × 70 ms). Run chưa nghiệm thu; giữ atlas game. Lấy kết quả hiện có trước khi cân nhắc thêm lượt.

- `cap_langvuong` · Nghiệm thu Run thử 1: Download as GIF trả 9 ô (144 × 116, 130 ms/ô), gồm ô Idle tham chiếu trùng mặt nạ alpha nguồn và 8 khung chạy. So 1× từng frame (PNG) và phát lặp trên nền `game/assets/map/g_hoangtuyen.jpg` ở đúng 70 ms/khung, rồi chiếu chậm 4× (MP4). Mẫu giữ giáp vai, xích và tạo hình đầu nhưng sải ngắn, chân chồng nhau giữa chu kỳ, nối vòng bật về dáng đứng. Bản game có sải rõ hơn. Run mẫu chưa đạt, Idle vẫn đạt; giữ atlas game. Lần sau kiểm chế độ nhận tham chiếu dáng chạy từ atlas gốc trước khi dùng thêm lượt. Lượt kiểm này 0, tổng 14. Ảnh `ma-khuyen-run-truoc-sau.png` (`libfile_fbd81f5e8ce88191beaabeaa9f25819f`); video `ma-khuyen-run-truoc-sau.mp4` (`libfile_8ae8758399bc8191aaed6df86f91b0d2`, bản 1).

- `cap_langvuong` · Run thử 2: Creator → All tools → Transfer Outfit, Idle đạt 144 × 116 làm Outfit image; đầu vào là frame Run atlas ZIP (2) đã đặt (+19,+6) trên canvas 144 × 116. Remove background bật, Palette None, Auto-add Off; hướng phải 3/4, giữ dáng chân, giáp vai viền ngà, xích, bờm và đai. Thử [3,7] đạt hình tĩnh; làm tiếp [1,2,4] và [5,6,8], 10 lượt/nhóm, 30 tổng. Copy image trả PNG nguyên pixel, alpha 0/255. Nhóm [1,2,4] xuất [4,1,2], đã đối chiếu vùng chân và xếp lại theo 1–8. Không sửa pixel khi đóng strip. Biên dưới từng frame trùng bản gốc, chân giữ sải rõ; overlap mask ở 33 hàng dưới 79,4–99,5%. So 1×, video nền Hoàng Tuyền 2× ở đúng 70 ms/khung và chậm 4×. Giáp, xích và bờm tạo khác biệt rõ nhưng phân bố mảng sáng ở giáp vai/bờm thay đổi giữa nhóm. Thử Reduce colors chung cả 8 frame (nhập đúng 42 màu lấy từ Idle, Dithering None, 0,1 lượt); output đổi thứ tự nạp, phục hồi bằng alpha trùng nguyên vẹn. Đổi palette không giảm chênh sáng giữa frame, nên giữ ứng viên Transfer Outfit chưa ép palette. Chưa nghiệm thu Run, giữ Idle đã đạt và atlas game hiện hành; còn cần chỉnh mảng sáng qua các khung. Khô Cốt chưa có ứng viên mới, giữ mask đã khoanh; chưa gọi thêm lượt. Tổng đợt này 30,1 lượt hiển thị, tổng QA 44,1. Strip ứng viên `ma-khuyen-run-transfer-ung-vien.png` (`libfile_6fbefdbd9e7c8191bae963928299480d`, 1152 × 116, 8 ô 144 × 116, neo dự kiến 72,113), ảnh `ma-khuyen-run-transfer-truoc-sau.png` (`libfile_9029bf1dbd3c8191b328ce2fef8ec182`), video `ma-khuyen-run-transfer-truoc-sau.mp4` (`libfile_37f21d8e3ce88191b6bfb5b05dcef17d`).

- `quai_06_oanhon_xa` · Kiểm lại đường chỉnh mask: PixelLab Editor báo trình duyệt thiếu WebGL 2; Creator không cung cấp WebMCP Inpaint và môi trường chạy chưa có `PIXELLAB_API_KEY`. Chưa chỉnh pixel, 0 lượt thêm. Đã đóng gói đúng PNG nguồn, mask 181 px, ảnh so Sơn Tặc và tiêu chí nghiệm thu vào `kho-cot-goi-chinh-mep-mu.zip` (`libfile_f090525732ec8191a89515ebafc79178`). Khi mở được Inpaint, sửa 2–3 px ở mép sau mũ và kiểm toàn bộ pixel ngoài mask. Bản gốc giữ nguyên.

- `quai_06_oanhon_xa` · Chủ game duyệt chỉnh tay trên bản sao. Idle mới thu 2–3 px ở phần giữa mép sau mũ, vuốt về đỉnh mũ và bao tên. So từng pixel: 72 pixel khác trong mask (38 pixel làm trong suốt để thu viền), 0 ngoài mask; không thêm màu, alpha chỉ 0/255, canvas 128 × 128, bbox vẫn (37,39,90,124), cao 85 px. So 1× và phóng nearest-neighbor trên Vong Xuyên cạnh Sơn Tặc. Giữ ứng viên Idle chỉnh tay `kho-cot-idle-mep-mu-v2.png` (`libfile_6eb2f3c443688191b81162516cf5c4ee`). Ảnh `kho-cot-mep-mu-truoc-sau.png` (`libfile_956c68866a04819181d3def249faa01c`), clip `kho-cot-mep-mu-truoc-sau.mp4` (`libfile_0c86cb945c988191974e974d7029db44`). 0 lượt PixelLab, chưa tích hợp hoặc chỉnh animation.

Dán file này vào đầu cuộc trò chuyện mới. Chi tiết đầy đủ nằm ở `CLAUDE.md`. Khi mâu thuẫn, `CLAUDE.md` và code game là bản đúng.

## Game là gì
Game hành động sinh tồn pixel art, một file `game/index.html` cùng `game/assets/`, vẽ bằng canvas, chạy trên trình duyệt, ưu tiên điện thoại xoay ngang. Chủ game nói tiếng Việt, xưng "tao/mày". Trả lời bằng tiếng Việt.

Game vốn là bản Tây Du, đang chuyển chủ đề sang **khử tà diệt ma** (Âm Giới). Gameplay giữ nguyên, chỉ đổi bối cảnh, tên và phong cách chiêu.

## Đã làm xong
- Bộ Kiếm (Mao Sơn Phái) đầy đủ: đánh thường A/B/C, Q, F, X, C, nội tại Linh Kiếm Hộ Pháp. Có vũ khí dạng lớp riêng, aura cường hóa, bộ đồ Huyền Giáp.
- Thần tướng (Ngộ Không, Na Tra, Bát Giới, Thổ Địa): người chơi tự bấm kỹ năng. Ngộ Không đã làm kỹ chuỗi đòn và animation.
- Hệ thống: tối đa Lv200 và 12 phẩm (mở đến Lv70 và 7 phẩm), cường hóa, Tàng Bảo Các, rương Boss, tạo nhân vật có avatar, Luyện Công, Vượt Ải theo sao.
- **2 map:** Hoang Thôn Nghĩa Địa (làng bỏ hoang phía tây, nghĩa địa phía đông, hàng đèn lồng ở giữa) và Cổ Miếu Hoang (một tượng Phật lớn ở chính điện, lư hương, sư tử đá, đèn đá dọc lối đi). Bố cục map xếp tay, không còn rải ngẫu nhiên. 4 map cũ đã xóa.
- **Quái Âm Giới thay quái Tây Du:** Vong Hồn, Ma Trơi, Âm Binh (có animation PixelLab), Oan Hồn Xạ, Địa Ngục Khuyển, Quỷ Sai. Boss ải vẫn là Ngưu Ma Vương.
- **Âm Giới 18 tầng: dữ liệu và cấu hình đã có** (7 map, 12 boss/mini-boss, quái theo chặng, bậc kích cỡ quái thường < Tinh Anh < mini-boss < trùm), chưa nối vào luồng chơi. Hình 7 trùm đã có: Ngưu Đầu, Mã Diện (PixelLab), Hắc/Bạch Vô Thường (thiết kế ChatGPT, PixelLab chuyển nét pixel), Mạnh Bà, Phán Quan, Diêm Vương (ChatGPT). Brief và master để nhờ ChatGPT vẽ: `nguon/master_amgioi/`.
- Bản chơi thử: https://claude.ai/artifact/66MCZmMfKMjwuYrknQjNU1 (riêng tư, chủ game tự mở Share).
- Code mới nhất ở nhánh `claude/youthful-fermat-6hovsq`.

## Việc còn dở
1. **Hoạt động Âm Giới** chưa nối vào luồng chơi (chỉ có dữ liệu `AM_*`, `amFloor(n)`): 18 tầng địa ngục, 1/3/5 sao, 2 lượt mỗi ngày, chết là thua. Boss mốc: Ngưu Đầu và Mã Diện (tầng 3), Hắc Vô Thường (6), Bạch Vô Thường (9), Mạnh Bà (12), Phán Quan (15), Diêm Vương (18). Phần thưởng chưa chốt.
2. **Boss Âm Giới:** cả 7 trùm đã có hình riêng; còn thiếu hình riêng cho 5 mini-boss (đang dùng hình Quỷ Sai/Ngưu Ma Vương) và 6 quái thường mới.
3. **6 môn phái:** 5 phái đã chơi được (chọn ở màn tạo nhân vật), mỗi phái có cây vũ khí riêng và bộ chiêu Q/F/X dùng VFX gói Wuxia: Mao Sơn (Kiếm), Trảm Yêu Môn (Đao, Xích Diễm), Phục Ma Tự (Trượng, Kim Cương Tự), Huyền Linh Các (Quạt, Bách Hoa Cốc), Truy Hồn Cốc (Cung, U Minh Giáo). **Thiên Cương Môn (Quyền) chưa có bộ chiêu**, vẫn khóa. Số liệu các phái mới là tạm, chưa cân bằng; động tác đánh riêng của từng vũ khí chủ game tự làm.
4. **Đổi chữ theo chủ đề** còn dở: mô tả kỹ năng, thần tướng, quái sự kiện, cốt truyện, tên màn, vật phẩm.
5. **Cân bằng sát thương** để sau. Không tự chỉnh số khi chủ game chưa ra lệnh.
6. Tiến độ sao đang dùng chung giữa các map, chưa tách. Chưa thử trên iPhone thật. Chưa đo hiệu năng Vạn Kiếm trên máy yếu.

## Luật làm việc của chủ game (bắt buộc)
1. Muốn sửa gì phải báo trước, chờ duyệt rồi mới làm. Ngoại lệ: chủ game ra lệnh trực tiếp.
2. Giữ đúng phong cách đồ họa master: chibi đầu to thân ngắn, viền đen mảnh, màu dịu, tô bóng ít.
3. Hình nhân vật và VFX tạo bằng PixelLab hoặc lấy từ gói asset đã mua. Không vẽ VFX bằng code, không ghép hay vá frame. Không co giãn, bóp méo frame nhân vật.
4. **PixelLab (tốn tiền) chỉ dùng khi thật sự cần.** Làm trước bằng cách rẻ: dùng lại asset, chỉnh timing hoặc vị trí, thử trong game. Trước khi gọi phải nói rõ vì sao và dự kiến bao nhiêu lượt.
5. Báo đúng sự thật, kể cả lỗi. Gửi ảnh hoặc video kiểm tra khi xong mỗi phần.
6. Không tạo PR nếu chủ game không yêu cầu. Không ghi tên model vào commit hay code.
7. Repo riêng tư, có asset mua giấy phép. Không công khai repo hay link game.

## Cập nhật 25/11
- Đổi hướng trang phục: phái chỉ quyết định vũ khí và bộ chiêu; trang phục thành món trang bị (Bát Quái Bào = bộ Mao Sơn, Huyền Giáp = bộ Huyền Giáp). Không làm trang phục riêng cho từng phái (tốn 330–480 lượt PixelLab mỗi bộ).
- Màn tạo nhân vật: avatar tự chọn (6 ảnh), ảnh nền chung `assets/ui/nen_tao_nhan_vat.jpg` (đang là ảnh tạm, chủ game sẽ thay).
- PixelLab bị chủ game cấm từ 25/11 (số dư thật ~1.683/4.600 lượt).
- **Âm Giới đã nối vào game (25/11):** ô ở sảnh, 2 lượt/ngày, mốc mỗi trùm, mỗi tầng: diệt âm binh → kẻ canh → rương → cổng lên tầng. Đang mở tầng 1–3 (chặng 1). Số liệu tạm, chưa cân bằng.

- (07/12) Prompt 02 trang bị: `EQUIPMENT_DESIGN.md` + khối dữ liệu `07/12 PROMPT 02` (7 phẩm, 13 mốc, 54 vũ khí, set bonus, Trấn Tà, trait; chưa kích hoạt). Test `test30/equip_p02.js`.
- (07/12) 13 icon mới (6 sảnh 3D + 7 outline) đã tích hợp; test `test30/icon13.js`.
- (12/12) **HỢP NHẤT BẢN CHÍNH THỨC (theo video quay `?test=1` do chủ game gửi 12/12; nhận diện: Art V2 HUD, Trấn Tà Lệnh, Avatar V4, bảng DEV Hoang Thôn).** URL không tham số nay chạy ngay: Art V2 (HUD/thanh tiến độ/Boss), Huyền Mặc V3.18 + Đào Mộc Kiếm (`dev/hm318.js`), VFX ABC V7 (`dev/ms_v7.js`), Q Ngự Kiếm Quyết V1.3 (`dev/q_nkq.js`, icon `ms_q_nkq`; `?qn=0` về Q cũ để đối chiếu, `?qn=3|5` thử nhiều kiếm), Avatar V4 6 bản composite (mặc định theo `prof.avatar`, quay vòng 1..6), Trấn Tà Lệnh V2. Đã gỡ: công tắc `?art=v2/?artoff`, `?test=1`, loader có điều kiện của ttl/hm318/ms_v7/q_nkq, nhánh icon Q theo tham số, thu gọn bảng DEV theo test=1; ảnh đã xóa khỏi repo (vũ khí cũ, NPC, VFX Wuxia, vật City/Forest/Snow) nay không còn gửi yêu cầu 404 (setter ảnh chặn + phát `error`, màn chờ không kẹt). **CHƯA mặc định (nguy cơ mất dữ liệu): bản đồ Hoang Thôn Ngoại Vi→Nội Vi `?ht2=route`** vì chế độ này tắt `persist` (không ghi save) và thay Lịch Luyện; cần chủ game quyết riêng (đổi Lịch Luyện sang 2 ải này + bật lưu). **Khác gameplay cần chủ game duyệt:** Q mới không còn xoáy 1,6 s và Q2; ABC giữ sát thương/nhịp. Xóa 21 file (6 icon sảnh `i_*` đã thay bằng `l_*`, 2 `ah_02`, 13 file bản sao V7 trong `nguon/pipeline_huy_tham_khao/ms_v7_runtime`); game 77,7→77,4 MB, nguon 1637→1637 MB (nguồn sản xuất, công cụ benchmark/kiểm thử và asset nguồn được GIỮ). Rà tham chiếu: 0 URL 404 ở sảnh + Lịch Luyện + chiêu Q/F/C/X (`test30/audit_404.js`, 852×393 và 550×278), 0 lỗi JS. Benchmark Combat Lab 50 quái, 2 vòng (trước = `b159a13` + cờ, sau = mặc định): 956×440 45,4→52 và 55,7→55,1; 852×393 53,5→53,9 và 56,2→58,3; 550×278 60→60; không tụt FPS (heap +1–4 MB). Cache: số `?v=` mới cho ttl.js/avatar (`1212av3`). Chưa kiểm Safari/iPhone thật (không có WebKit ở môi trường); video chủ game cho thấy bản chạy trên Safari iPhone. Tag cục bộ `checkpoint-truoc-hop-nhat-12-12` (đẩy remote bị 403); mốc khôi phục đáng tin: `b159a13`.
