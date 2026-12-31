# Bàn giao skill Phục Ma (31/12, đọc trước, rồi đọc `BO_CHIEU_CHOT.md`)
Nhánh `remake-2.0`. Không đẩy `main`, không gọi PixelLab, không tạo PR.

## WIP, chưa kiểm xong
Commit này đổi F (`pmLien` trong `game/index.html`, `game/view/hero_pm.js`): quái ngoài tầm thì chạy hẳn tới (khung chạy) rồi mới đấm, nhịp đang chạy không ra lửa (`pc.bo`). Mới `node --check` file hình. CHƯA chạy lại đủ unit, p0, parity và chưa soi ảnh sau bước cuối. Việc đầu tiên: kiểm lại rồi quay clip cho chủ game xem còn giật không. Clip `nguon/tham_chieu/pm_f_buoc_chan_31-12.mp4` có thể vẫn là bản cũ, quay lại.

## Lỗi chủ game báo, chưa dứt
- F và A B trượt chân khi di chuyển; bản vá đầu thì giật khung. Chủ game muốn khung bước nhẹ hoặc khung trung gian.
- Hai hướng vẽ: `PROMPT_TAN_BO.md` (4 dáng nhích chân, đề xuất dùng, chủ game CHƯA xem) hoặc `PROMPT_CHAY_DAM.md` (12 dáng, đã đưa). Chủ game đã thử gửi ChatGPT bản 12 dáng nhưng ghép nhầm: ảnh 60 (tay GẦN) với prompt tay XA. Đúng là 59 đi với prompt tấm 1 (tay xa), 60 đi với tấm 2 (tay gần).
- A B lúc chạy vẫn trượt, chưa sửa.

## Chờ hình
1. Tấn bộ 4 dáng: 61, 1, 11.
2. Dáng 4 vận sức: `PROMPT_DANG_4.md`: 57, 11, 1. Có thì thêm vào giữa dáng 3 và 5 của `vansuc`.
3. Hổ quyền F: `PROMPT_VFX_HO_QUYEN.md`: 53, 25, 58. Bản có người để chốt kiểu, duyệt rồi mới xin tấm lửa riêng.
4. Ấn + vuốt (`PROMPT_AN_VUOT.md`: 55, 50), hổ hống (`PROMPT_HO_HONG.md`: 56, 25). Chủ game chưa nhận nội dung hai prompt này.

## Chờ chủ game duyệt cơ chế (đề xuất, số TẠM; trong game còn bản tank cũ)
- Tự động: Phục Hổ Hống (3 quái áp sát hoặc Tinh Anh/Trùm, hồi 9 giây, 120%, choáng 0,6) thay `tc_auto`.
- Nội tại: Hàng Ma Ấn (C, dậm chân, Lướt khắc, tối đa 3; F, X nổ 35%/tầng), Kim Cang Phá Tà (quái có ấn: xuyên 20% giáp, +10% bạo kích), Phục Hổ Trảo (bạo kích kèm vuốt +40%, mỗi con 0,5 giây), Xả Thân Hàng Ma (dưới 40% máu: +15% sát thương, hút máu 5%). Bách Bát Liên Châu đã xong.
- Kèm theo: bỏ khiên và sát thương theo máu ở cú đá C (`y0`).

## Còn lại
Soát tầm C, Q = đúng hình; gỡ khung `moc` và `vfx_f_moc.webp` không dùng; icon cả bộ; cân bằng so 4 phái qua 5 ải; thử iPhone thật.

## Cách kiểm
- `cong_cu/claude/remake/`: `unit.js` (20/20), `p0_core.js` (14/14), `parity.js <game bản cũ> <game> quyen_kit|ms_kit` (lệch 0).
- Script chụp: `cong_cu_kiem/` (bản sao từ thư mục tạm, đường dẫn trong đó phải sửa): `f2.js` F phải, `ft.js` F trái, `abc4.js`, `v.js`, `h5.js` hạt châu, `x.js`, `d.js`, `q3.js`; `bang.py <thư mục> <khung,...> 270` ghép bảng ảnh.
- Đóng gói hình: `cong_cu/claude/phuc_ma/dong_goi_gang.py`, đo cỡ đầu `do_dau_moi.py`. Đổi file cùng tên phải tăng `?v=`.

## Cách làm việc với chủ game
Đưa prompt thì in đủ trong tin nhắn cuối và gửi ảnh đính kèm cùng lúc; hình xấu cho ChatGPT vẽ lại, không vá code; tầm đánh = đúng hình; làm từng skill một, nói ngắn.
