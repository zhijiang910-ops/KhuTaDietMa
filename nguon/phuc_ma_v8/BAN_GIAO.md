# Bàn giao skill Phục Ma (31/12, đọc trước, rồi đọc `BO_CHIEU_CHOT.md`)
Nhánh `remake-2.0`. Không đẩy `main`, không gọi PixelLab, không tạo PR.

## F chạy áp sát rồi mới đấm: ĐÃ KIỂM (31/12)
Unit 20/20, p0 14/14, parity quyen_kit lệch 0. Đo bằng `cong_cu_kiem/truot.js` (px dời khi hình không phải khung chạy): F từ 170-200 còn 25 px, là cú lao cuối có chủ ý; giữ phím chạy lúc bấm F từ 77 còn 28. Clip `nguon/tham_chieu/pm_f_buoc_chan_31-12.mp4` (phải rồi trái), chờ chủ game xem.

## Trượt chân còn lại: A B C lúc đang chạy (214-251 px trong 3,3 giây)
Cần 12 dáng chạy đấm (`PROMPT_CHAY_DAM.md`): bản 2 dùng hình chạy thật: 64 + 65 (tấm A, tay XA), 64 + 66 (tấm B, tay GẦN). BỎ đề xuất tấn bộ 4 dáng: F không cần nữa, còn A B thì bước nhích nhỏ không theo kịp tốc độ chạy.

## Chờ hình
1. Chạy đấm 12 dáng, bản 2 (ở trên); bản 1 hỏng vì sơ đồ ghép còn mảnh vụn.
2. Hổ quyền F: kiểu ĐÃ NHẬN `62_MAU_HO_QUYEN_CHOT.png` (chọn tấm 2 trong 2 tấm chủ game gửi; tấm 1 khung 6 tràn ô). Chủ game sửa: lửa gồng chỉ ở tay GẦN (tay đấm), bỏ lốc lửa quấn người ở khung 2 → mẫu mới `63_MAU_HO_QUYEN_2.png`. Trong game đã bỏ dáng tóc dựng (`vansuc` 1), gồng 0,38 → 0,28 giây. Chờ tấm lửa riêng: `PROMPT_HO_QUYEN_TACH.md`. Có thì thay `vfx_f_ho.webp`, khung 1-3 ghép vào lúc gồng, vẽ sau người.
3. Dáng 4 vận sức: `PROMPT_DANG_4.md`: 57, 11, 1. Có thì thêm vào giữa dáng 3 và 5 của `vansuc`.
4. Ấn + vuốt (`PROMPT_AN_VUOT.md`: 55, 50), hổ hống (`PROMPT_HO_HONG.md`: 56, 25). Chủ game chưa nhận nội dung hai prompt này.

## Chờ chủ game duyệt cơ chế (đề xuất, số TẠM; trong game còn bản tank cũ)
- Tự động: Phục Hổ Hống (3 quái áp sát hoặc Tinh Anh/Trùm, hồi 9 giây, 120%, choáng 0,6) thay `tc_auto`.
- Nội tại: Hàng Ma Ấn (C, dậm chân, Lướt khắc, tối đa 3; F, X nổ 35%/tầng), Kim Cang Phá Tà (quái có ấn: xuyên 20% giáp, +10% bạo kích), Phục Hổ Trảo (bạo kích kèm vuốt +40%, mỗi con 0,5 giây), Xả Thân Hàng Ma (dưới 40% máu: +15% sát thương, hút máu 5%). Bách Bát Liên Châu đã xong.
- Kèm theo: bỏ khiên và sát thương theo máu ở cú đá C (`y0`).

## Còn lại
(Xong 31/12: tầm C đánh thường 96 → 78 theo hình, Q đã khớp, gỡ `vfx_f_moc.webp`.) Icon cả bộ; cân bằng so 4 phái qua 5 ải; thử iPhone thật.

## Cách kiểm
- `cong_cu/claude/remake/`: `unit.js` (20/20), `p0_core.js` (14/14), `parity.js <game bản cũ> <game> quyen_kit|ms_kit` (lệch 0).
- Script chụp: `cong_cu_kiem/` (bản sao từ thư mục tạm, đường dẫn trong đó phải sửa): `f2.js` F phải, `ft.js` F trái, `abc4.js`, `v.js`, `h5.js` hạt châu, `x.js`, `d.js`, `q3.js`; `bang.py <thư mục> <khung,...> 270` ghép bảng ảnh.
- Đóng gói hình: `cong_cu/claude/phuc_ma/dong_goi_gang.py`, đo cỡ đầu `do_dau_moi.py`. Đổi file cùng tên phải tăng `?v=`.

## Cách làm việc với chủ game
Đưa prompt thì in đủ trong tin nhắn cuối và gửi ảnh đính kèm cùng lúc; hình xấu cho ChatGPT vẽ lại, không vá code; tầm đánh = đúng hình; làm từng skill một, nói ngắn.
