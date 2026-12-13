# PROMPT GEMINI · MAO SƠN SKILL Q — NGỰ KIẾM QUYẾT (V2.8 + VFX V1.3) · ĐỐI CHIẾU TIMING VÀ PHÁP TRẬN
Trạng thái: DRAFT chờ chủ game duyệt. Không LOCKED. (Soạn bởi Claude 13/12 theo mục 9 của lệnh chủ game; đối chiếu số liệu với game thật bên dưới.)

## 0. Bối cảnh bắt buộc
Game "Khử Tà Diệt Ma", HD Pixel Art, Dark Wuxia top-down 3/4. Nhân vật Huyền Mặc (Mao Sơn), hướng EAST. Phương pháp duy nhất: **spritesheet**. KHÔNG Spine, rig, skeletal, cắt ghép/kéo giãn tay chân, KHÔNG tạo công cụ/editor mới, KHÔNG đổi gameplay, KHÔNG regenerate hình, KHÔNG tự LOCKED.

## 1. Đầu vào GIỮ NGUYÊN (không vẽ lại, không chỉnh pixel)
- Master Huyền Mặc E1–E7: canvas 256×256 RGBA, cao ~195 px (cả búi tóc), root anchor (129,235), 25 màu, binary alpha, Nearest Neighbor. Hiển thị game 120 px.
- Q V2.8: 5 PNG (F01 nâng tay phải chuẩn bị · F02 kết kiếm chỉ · F03 vận pháp tụ lực · F04 phát kiếm chỉ · F05 thu thế). Tay phải làm kiếm quyết xuyên suốt.
- VFX Q V1.3 (ring triệu hồi, gather, wake/trail, impact), Đào Mộc Kiếm V1 (112×31), icon Q.
- Vũ khí và VFX là lớp tách riêng khỏi nhân vật.

## 2. Việc cần làm (chỉ dựng, so sánh, xuất; không sáng tác mới)
**A. Dựng animation nhân vật + VFX** theo trình tự: triệu hồi pháp trận → tụ lực → phát kiếm chỉ (đúng F04) → phi kiếm lao đi → xuyên mọi quái trên đường → lượn vòng cung trở về sau lưng.
Ràng buộc: vòng triệu hồi đủ rõ, không quá nhanh · kiếm chỉ phóng SAU động tác ra lệnh F04 · trail bám mũi kiếm · impact đúng vị trí và thời điểm mũi kiếm chạm quái · kiếm xuyên hết mục tiêu rồi mới đổi hướng · kiếm về tự nhiên (không teleport, không xuyên đầu/thân nhân vật) · KHÔNG phát sinh sát thương ở chiều thu hồi · nhân vật KHÔNG đứng chờ kiếm về. **Hai timeline độc lập**: nhân vật (5 frame) và phi kiếm/VFX.

**B. So sánh timing, đặt cạnh nhau trong cùng một GIF và MP4 (60 FPS, không nội suy frame):**
- Phương án 540 ms: 90 / 100 / 130 / 110 / 110.
- Phương án 680 ms: 120 / 130 / 170 / 140 / 120.
Chỉ ghi nhận xét khách quan (mốc F04, mốc phi kiếm rời tay, khoảng thở giữa các frame). Không tự chốt.

**C. Pháp trận theo số kiếm (chỉ đổi scale vòng pháp trận, giữ nguyên kích thước từng thanh kiếm, màu, độ sáng):**
1 kiếm 100% · 2 kiếm 110% · 3 kiếm 120% · 4 kiếm 130% · 5 kiếm 140%.
Không nhân bản pháp trận, không thêm particle, không che quái, không đổi hitbox/phạm vi sát thương.
So sánh thêm **5 kiếm với pháp trận 100% và 140%** cạnh nhau.

**D. Kiểm tra:** triệu hồi · phóng kiếm · impact · xuyên quái · quỹ đạo hồi kiếm. Test **1, 3, 5 kiếm**. Độ sắc nét nhân vật khi hiển thị **120 px, Nearest Neighbor** (không làm mịn). Preview trên **nền trung tính** và **map Hoang Thôn**.

## 3. Cách xuất
- Ảnh/GIF/MP4 phải **xuất trực tiếp từ renderer thật** (không vẽ minh họa, không dựng bằng phần mềm video thay cho renderer).
- Xuất: timeline chi tiết (ms từng mốc cho nhân vật và cho phi kiếm), socket tay/kiếm, pivot, quỹ đạo kiếm (tọa độ theo thời gian).

## 4. Bàn giao: MỘT ZIP duy nhất
`MAOSON_Q_V28_TIMING_FORMATION_REVIEW.zip`:
- MASTER/ (Master PNG) · Q_V28/ (5 PNG) · SPRITESHEET/ · WEAPON/ (Đào Mộc Kiếm) · VFX/ (toàn bộ PNG) · ICON/
- JSON/: timing 540, timing 680, socket, pivot, quỹ đạo, scale pháp trận 1–5
- PREVIEW/: GIF + MP4 so timing, GIF + MP4 1/3/5 kiếm, so 5 kiếm 100% vs 140%, nền trung tính, map Hoang Thôn, ảnh 120 px NN
- MANIFEST.json: tên file, phiên bản, hướng, timing, **mọi file ghi rõ "chưa duyệt"**; không trộn bản lỗi/thử/chính thức.
Sau đó chủ game QA rồi gửi cho Claude để tích hợp.

## 5. Cấm
Không regenerate · không sửa Q V2.8 / VFX V1.3 · không đổi gameplay, sát thương, hitbox · không công cụ mới · không LOCKED · không chuyển sang Skill F khi Q chưa duyệt.

---
## Phụ lục — số liệu GAME THẬT để Gemini khỏi phỏng đoán (Claude đo từ code, `game/dev/q_nkq.js`)
- Q hiện chạy trong game: phóng 585 ms → xuyên 235 ms → hồi theo đường Bézier (cung). Sát thương mỗi kiếm chỉ ở chiều đi, mỗi quái 1 lần; chiều hồi không sát thương.
- Số kiếm: `?qn=1|3|5` (DEV).
- Animation nhân vật Q trong game hiện đang DÙNG TẠM khung ATK1 (chưa có Q riêng) → V2.8 sẽ thay.
- Hiển thị: 120 px = Master 256 px thu ×0,47 (không phải số nguyên) → khi nướng sprite runtime phải dùng Nearest Neighbor để không mờ (xem `ART_DIRECTION_V2_AUDIT.md`).
