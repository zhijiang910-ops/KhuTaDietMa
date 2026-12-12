# MAO SƠN · Q "NGỰ KIẾM QUYẾT" — YÊU CẦU ANIMATION CHO GEMINI (12/12, DRAFT chờ chủ game duyệt)

Trạng thái: **chuẩn bị**. Không có animation Q riêng trong game; không thay đổi gameplay. Mọi số dưới đây lấy từ code hiện tại (`msQCast/msQPos/msQTick/msQTp` trong `game/index.html`) và video thật `nguon/tham_chieu/ms_q_brief/` (ms_q.mp4, ms_q2.mp4, contact sheet kèm theo). Hướng **East** (nhìn phải); West lật ngang trong game.

## 1. Chiêu hiện tại là gì (đã có trong game, đừng làm lại)
Tên trong game: **Du Long Ngự Kiếm Phù** (id `k1`, phím Q, cd 5,5 s, 16 nội lực, tầm 275). Chủ game gọi là "Ngự Kiếm Quyết".
Chuỗi gameplay (giữ nguyên):
| Thời điểm (s) | Sự kiện | Sát thương (theo lực chiến) |
|---|---|---|
| 0,00 | Bấm Q: nhân vật vào tư thế "attack" (`P.avAnim`, 0,24 s), kiếm rời tay tại (P.x, P.y−40) | — |
| 0,00–0,24 | Kiếm bay vòng cung chữ S tới đích (tối đa 275 px, tối thiểu 120 px) | 80% công, mọi quái trên đường bay (hitbox r46, mỗi quái 1 lần) |
| 0,24–1,84 | Kiếm cắm đứng tại đích, xoáy (bán kính 105) | 45% công tại 0,30 s và 0,48 s, gom quái 30 px vào tâm, dán Ấn Bùa |
| 1,84–2,08 | Kiếm bay cong về tay | 75% công, mọi quái trên đường về |
| 0,24–1,84 | **Q2** (bấm Q lần nữa): nhân vật dịch chuyển tới tâm xoáy, chém vòng 360° bán kính 115, kích nổ mọi Ấn Bùa | bất tử 0,25 s |
Hồi chiêu chỉ đếm sau Q2 hoặc khi kiếm về tay; kiếm về tay mà đã trúng quái thì hoàn 1 s.

## 2. Vấn đề hiện tại về animation (quan sát từ video, không phải ý kiến mỹ thuật)
1. Nhân vật dùng khung "attack" của đòn đánh thường cho Q (0,24 s). Không có khung riêng cho **cử chỉ ngự kiếm**.
2. Trong 1,6 s kiếm xoáy ở xa, nhân vật đứng **idle** như không làm gì. Không có tư thế "giữ kiếm từ xa".
3. Lúc kiếm bay về (1,84–2,08 s) không có khung **đón kiếm** ở tay.
4. Q2 (thuấn di) không có khung xuất hiện/ra đòn riêng; hiện chỉ có chớp VFX và vòng chém.
5. Kiếm bay là ảnh vũ khí đang cầm (cùng art, chỉ phóng ×1,5), nên **vũ khí phải có socket tay và hình tách khỏi thân** để biến mất khỏi tay lúc rời đi và hiện lại lúc đón.

## 3. Khung animation đề xuất (hướng East, cùng chuẩn HD Pixel Art, nhân vật 120 px, giữ root anchor)
Đây là danh sách yêu cầu để Gemini xem xét, không phải thiết kế áp đặt. Mỗi mục ghi thời lượng gameplay buộc phải khớp.
| Mã | Mô tả | Thời lượng buộc | Ghi chú gameplay |
|---|---|---|---|
| Q_01 Cast | Kiếm chỉ, kiếm rời tay hướng trước | **0,24 s** (kiếm phải rời tay trước mốc 0,05 s) | Điểm xuất kiếm (P.x, P.y−40); socket tay phải |
| Q_02 Hold | Giữ thế ngự kiếm (loop nhẹ) | 1,6 s (0,24–1,84) | Vòng lặp; không di chuyển root; có thể thở nhẹ |
| Q_03 Catch | Đón kiếm về tay | 0,24 s (1,84–2,08) | Kiếm chạm tay ở cuối 2,08 s |
| Q2_01 Vanish | Biến mất (chớp) | ≤0,08 s | Nhân vật bất tử 0,25 s |
| Q2_02 Strike | Xuất hiện + chém vòng 360° | 0,25 s | Nhân vật ở tâm xoáy |
Ràng buộc: cũng phải tương thích với việc người chơi **di chuyển, bị đánh, lướt** trong lúc kiếm xoáy (hiện nhân vật vẫn tự do di chuyển; Q_02 không được khóa chân). Cần quyết với chủ game: Q_02 có phải khung riêng chồng lên chạy (upper-body) hay chỉ chạy khi đứng yên.

## 4. Thông số kỹ thuật cần giữ
- Tư thế gốc = khung idle hướng East; nhân vật 120 px; canvas theo master V3.18 (chưa có trong repo).
- 60 FPS runtime; khung mô phỏng không nội suy.
- Vũ khí = lớp riêng, socket tay phải, không vẽ sẵn trong thân (hiện game vẽ vũ khí theo socket từng khung; cần bảng socket cho 5 khung trên).
- VFX (vệt chữ S, xoáy, bùa) là lớp độc lập, không vẽ trong sprite.

## 5. Chưa có / cần chủ game cung cấp
- Huyền Mặc V3.18 và Đào Mộc Kiếm V1 **không có trong repo** nên chưa thể đo socket thật. Bản thử dùng Huyền Mặc V2 120 px (`?hm=B`) và kiếm mặc định.
- "15 frame ABC" mới chưa có; ABC hiện dùng 8+7+10 khung cũ.

## 6. Tham chiếu
- `nguon/tham_chieu/ms_q_brief/ms_q.mp4`, `ms_q2.mp4` (iso 60 FPS, đồng hồ ảo), `ms_q.jpg`, `ms_q2.jpg` (contact sheet có timestamp).
- Bộ tham chiếu đầy đủ: `KTDM_MAO_SON_VFX_REFERENCE.zip` (tạo lại bằng `cong_cu/claude/test_vfx/build_pack.py`).
- Chuẩn thời gian buộc: mục 1 ở trên (không đổi trong lúc làm mỹ thuật).
