# Bàn giao phiên 04/12 (dán vào phiên chat mới)

Bối cảnh đầy đủ nằm trong `CLAUDE.md` ở gốc repo, phiên mới tự đọc file đó. File này chỉ tóm tắt việc của phiên vừa rồi và những việc còn treo.

## Repo, nhánh, link
- Repo: `zhijiang910-ops/KhuTaDietMa` (tên cũ `HoaThan`, remote cũ vẫn đẩy được).
- Nhánh làm việc: `claude/youthful-fermat-6hovsq`. Mỗi lần xong và đã kiểm thì đẩy cả nhánh này và `main` (fast-forward, không force).
- Link game: https://zhijiang910-ops.github.io/KhuTaDietMa/ (đẩy `main` là GitHub Pages tự đăng thư mục `game/`).
- Commit mới nhất: `d85fea7` (Trảm Yêu Ty v2).

## Đã làm trong phiên này
1. **Số phiên bản ép tải bản mới:**
   - Workflow Pages thay `__BUILD__` trong `game/index.html` bằng `<commit>-<số lượt chạy>` và ghi `game/version.json`.
   - Trang tự tải lại một lần khi thấy bản mới.
   - Xem phiên bản: ở sảnh, bấm bánh răng (Cài đặt). Đừng xóa chuỗi `__BUILD__`.
2. **Mao Sơn X, cổng 3D mới** (gói `MaoSon_Portal3D_Upgrade_Lossless`, cache `?v=0412msp3d`):
   - Vành `ms_x_portal_rim` không xoay, chỉ phồng nhẹ và lật ngang khi ngắm trái.
   - Lõi `ms_x_portal_core` xoay trong lòng cổng.
   - Chưa soi hướng ngắm trái và 7 cỡ màn khác.
3. **Trảm Yêu Ty v2 "Hắc Huyết Bạch Cốt"** (gói 19 ảnh + 4 ảnh giữ lại, cache `?v=0412ty19`). Viết lại toàn bộ bộ chiêu; chi tiết ở cuối `CLAUDE.md`.
   - **Nội tại:** Huyết Văn 1–3 tầng thành Ấn Trảm (+18% sát thương nhận, chậm 25%). Sát Uy 0–100 hiện trên thanh Nội lực.
   - **Đánh thường:** A/B/C 100/110/180%.
   - **Lướt:** xuyên kẻ có Ấn Trảm thì hoàn 25% hồi Lướt.
   - **Q:** ném lệnh bài, nhặt lại thì quét 360° và hoàn 50% hồi chiêu.
   - **C:** C1 phóng móc xích. Trúng thì mở C2: kéo người tới, chém đoạn đầu. Trượt thì bắt đầu hồi chiêu ngay.
   - **F:** khe nứt sau vai 10 giây, tay Cự Quỷ chém kèm lửa.
   - **V:** khiên, +25% tốc đánh và tốc chạy, 6 vật quay quanh người.
   - **X:** X1 pháp trường 6 cột. X2 giáng lệnh bài: quái thường dưới 15% Máu chết ngay, kích nổ mọi Ấn Trảm.
   - Đã kiểm: 7 phái chạy thử không lỗi trang, không ảnh tải trễ. Gói xuất sạch đủ 24 file.
   - Phái đã khóa lại `FINAL_LOCKED`.

## Việc còn treo, chờ chủ game quyết
- Trảm Yêu Ty:
  - Mọi số sát thương và hồi chiêu là TẠM (gói không ghi).
  - Sát Uy chưa có tác dụng gì: cần chủ game nói nó dùng để làm gì.
  - Vệt chém A/B đúng 72 px theo gói nên rất nhỏ trên màn: hỏi có phóng to không.
  - C1 bấm nhanh móc kẻ gần nhất. Móc chỉ dừng ở biên bản đồ, chưa chạm vật cản trên map.
- Chưa soi: 550×278, 811×260 (chỉ đo vị trí thanh Sát Uy), hướng ngắm trái, iPhone thật.
- Còn treo từ trước: cân bằng toàn game (chủ game dặn làm SAU). Ngân sách `boot` của `pack_check.sh` vượt từ trước, không do đợt này.

## Luật bắt buộc (tóm tắt, đầy đủ trong CLAUDE.md)
- Tiếng Việt, xưng tao/mày; báo đúng sự thật kể cả lỗi.
- **CẤM PixelLab** trừ khi chủ game cho phép từng việc.
- **KHÔNG sửa phái `FINAL_LOCKED`** (Mao Sơn, Thiên Cương, Trảm Yêu Ty) khi chưa có lệnh rõ. Muốn sửa thì mở khóa tạm, sửa xong khóa lại.
- Đóng gói bằng `python3 scripts/export_clean.py --sect <phái>`.
- Sửa UI xong phải tự chụp và soi 8 cỡ màn: 550×278, 811×260, 667×375, 852×393, 932×430, 956×440, 1100×620, 1280×720.
- Thay ảnh mà giữ nguyên tên file thì phải đổi số `?v=`.
- Không `shadowBlur`, không `ctx.filter` trong vòng vẽ.
- Không ghi tên model vào commit; không tạo PR nếu chủ game không bảo.

## Công cụ kiểm thử hay dùng
- `NODE_PATH=$(npm root -g) node cong_cu/claude/test30/sect_smoke.js 956x440 [phái]`: 7 phái tung hết chiêu, báo lỗi và ảnh tải trễ.
- `bash cong_cu/claude/pack_check.sh`: kiểm ngân sách tải.
- `cong_cu/claude/test28/sectclip.js`: quay từng chiêu ở Luyện Công.
- `cong_cu/claude/rec_lib.js`: thư viện chung, có đồng hồ ảo `__step`.
