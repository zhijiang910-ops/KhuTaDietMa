# Bàn giao skill Phục Ma (31/12, đọc trước, rồi đọc `BO_CHIEU_CHOT.md`)
Nhánh `remake-2.0`. Không đẩy `main`, không gọi PixelLab, không tạo PR.

## F chạy áp sát rồi mới đấm: ĐÃ KIỂM (31/12)
Unit 20/20, p0 14/14, parity quyen_kit lệch 0. Đo bằng `cong_cu_kiem/truot.js` (px dời khi hình không phải khung chạy): F từ 170-200 còn 25 px, là cú lao cuối có chủ ý; giữ phím chạy lúc bấm F từ 77 còn 28. Clip `nguon/tham_chieu/pm_f_ho_quyen_31-12.mp4` (phải, trái, rồi chậm 3 lần), chờ chủ game xem.

## Trượt chân khi chạy
A B: XONG cả hai tay (`bo_gang/D9a_chay_dam_xa.png` clip `cdx`, `D9b_chay_dam_gan.png` clip `cdg`), chân trùng khít 6 khung chạy, đo còn 0 px.
C lúc chạy = nhảy đá (4 dáng `bay` có sẵn, `S.hop` nhấc người), đo 0 px. Quay: `chay_ab.js`, Lướt: `luot.js`.

## Chờ hình
2. Hổ quyền F: XONG, bản 2 có tràng hạt (`F_ho_quyen_2_gpt.png`, 10 khung, bỏ khung 8 đầu tối).
3. Dáng 4 vận sức: `PROMPT_DANG_4.md`: 57, 11, 1. Có thì thêm vào giữa dáng 3 và 5 của `vansuc`.
0. Lướt Phục Ma Bộ: 4 dáng người `PROMPT_LUOT_DANG.md` (70, 1), làm song song hiệu ứng không người `PROMPT_LUOT.md` (45). Trong game mượn dáng bay 1, chạy 1, phanh; vệt gió vẽ bằng code.
4. Ấn + vuốt (`PROMPT_AN_VUOT.md`: 55, 50), hổ hống (`PROMPT_HO_HONG.md`: 56, 25). Chủ game chưa nhận nội dung hai prompt này.

## 6 cơ chế: ĐÃ VÀO GAME (chủ game duyệt 31/12, số TẠM ở `PMN`, `PMHO`)
Phục Hổ Hống (`tc_auto`, `pmHong`), Hàng Ma Ấn (`chusa`), Kim Cang Phá Tà (`tc_pas3_phamacuong`, `pmPha`), Phục Hổ Trảo (`tc_pas4_bachho`, `pmTrao`), Xả Thân Hàng Ma (`tc_pas5`, `pmXa`), bỏ khiên + sát thương theo máu ở cú đá C. Id cũ giữ để không lệch bản lưu. Kiểm: `cong_cu_kiem/noi_tai.js` (10/10). Hình ấn (`qc_mark`), vuốt (`tc_p4_claws`), hống (`pmgam` vẽ code) đang mượn đồ cũ, chờ hình riêng.

## Cân bằng: Phục Ma đang YẾU nhất (`cong_cu_kiem/can_bang.js`, bia đứng yên, 40 giây, đủ chiêu)
ST/giây 8 quái | 1 quái: Mao Sơn 395 | 111, Phá Sát 180 | 77, Truy Nguyệt 132 | 125, Phục Ma 124 | 50. Chủ game (31/12): đang remake nên yếu là bình thường, KHÔNG tăng bây giờ. Ba phái kia còn số cũ, cân bằng một lượt sau khi remake xong; đừng hỏi lại.

## Còn lại
(Xong 31/12: tầm C đánh thường 96 → 78 theo hình, Q đã khớp, gỡ `vfx_f_moc.webp`.) Icon cả bộ; cân bằng so 4 phái qua 5 ải; thử iPhone thật.

## Cách kiểm
- `cong_cu/claude/remake/`: `unit.js` (20/20), `p0_core.js` (14/14), `parity.js <game bản cũ> <game> quyen_kit|ms_kit` (`ms_kit` lệch 0; `quyen_kit` lệch từ 31/12 vì đã xóa hình bản cũ, xem `SOAT_31_12.md`).
- Script chụp: `cong_cu_kiem/` (bản sao từ thư mục tạm, đường dẫn trong đó phải sửa): `f2.js` F phải, `ft.js` F trái, `abc4.js`, `v.js`, `h5.js` hạt châu, `x.js`, `d.js`, `q3.js`; `bang.py <thư mục> <khung,...> 270` ghép bảng ảnh.
- Đóng gói hình: `cong_cu/claude/phuc_ma/dong_goi_gang.py`, đo cỡ đầu `do_dau_moi.py`. Đổi file cùng tên phải tăng `?v=`.

## Cách làm việc với chủ game
Đưa prompt thì in đủ trong tin nhắn cuối và gửi ảnh đính kèm cùng lúc; hình xấu cho ChatGPT vẽ lại, không vá code; tầm đánh = đúng hình; làm từng skill một, nói ngắn.
