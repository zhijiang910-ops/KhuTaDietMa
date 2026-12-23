# Run East TEST02 — PHASE 01: khả năng chỉnh sửa của PixelLab (CHƯA generation, 0 credit)
Nguồn: `pl_openapi.json`, tài liệu MCP/Pro Flash của PixelLab, `GET /pro-flash/capabilities`, `GET /pro-flash/cost`, `GET /balance` (đều miễn phí). Không gọi lệnh tạo ảnh nào. Số dư: 36,5/40 generation (trial), USD 12 không động tới.

## Kết luận
**Công cụ chỉnh sửa cục bộ có tồn tại và đủ dùng**, nên KHÔNG phải dừng. Công cụ phù hợp: **Inpaint Pro Flash** (`POST /inpaint-image-pro-flash`). Công cụ KHÔNG phù hợp: tạo lại animation / edit-animation / skeleton (đều vẽ lại cả khung).

## Đối chiếu từng yêu cầu
| Yêu cầu | Kết quả |
|---|---|
| Chỉnh sửa cục bộ bằng mask | **CÓ.** Mask nhị phân cùng cỡ ảnh: trắng = vẽ, đen = giữ. Mỗi pixel mask phải đúng đen/trắng thuần (loại bỏ khử răng cưa), cỡ ảnh nguồn 32–256, bội số 4, không bao giờ co giãn. |
| Regenerate từng frame | **CÓ**, 1 ảnh/lần gọi, đặt `seed` cố định, không đụng các khung khác. |
| Khóa các vùng không chỉnh | **CÓ, đảm bảo từng byte.** Tài liệu: "mọi pixel ngoài mask được chép từ nguồn byte-for-byte, bước chép đó là bước CUỐI, sau cả xóa nền và xử lý palette". Mặt, tóc, tà áo, thân, anchor ngoài mask không thể đổi. Cần kiểm lại bằng so sánh pixel sau khi sinh. |
| Khóa tư thế / khung xương | **KHÔNG có tham số khung xương cho inpaint.** Tư thế được giữ gián tiếp vì phần ngoài mask giữ nguyên; trong mask model tự vẽ theo mô tả + bối cảnh. (Khung xương chỉ có ở animate-with-skeleton-v3, nhưng nó vẽ lại cả khung → bị loại.) |
| Dùng Master làm tham chiếu trang phục | **Gián tiếp.** Inpaint chỉ có `context_image` + `bounding_box` (cảnh xung quanh, nguồn phải nằm gọn trong ảnh ngữ cảnh, tối đa 3x mỗi chiều, pixel gốc). Không có "reference style" thật. Cách dùng: truyền chính khung 256×256 làm ngữ cảnh khi cắt vùng nhỏ để mô hình thấy toàn thân; trang phục dựa vào phần ảnh còn lại + mô tả. Không nạp Master vào inpaint (khác tư thế, sẽ nhiễu). |
| Giữ palette | **KHÔNG đảm bảo trong vùng mask** (inpaint Pro Flash không có tham số palette). Phần ngoài mask giữ 100%. Mình sẽ kiểm màu vùng mới bằng script; màu ngoài bảng Master = loại, KHÔNG tự sửa pixel, KHÔNG tự retry (đúng lệnh). |
| Giữ canvas / anchor | **CÓ.** Output luôn đúng cỡ ảnh nguồn; đầu ra "Modify current layer, only changes" cho lớp chỉ chứa vùng mask (trong suốt chỗ khác). |
| Gói trial dùng được? | **CÓ.** Tài liệu ghi Pro Flash inpaint "không bị khóa tier"; `inpaint_image` (bản kia) cần tier 1 nên trên trial không dùng. |

## Chi phí (hỏi API, miễn phí; giá theo cỡ ẢNH NGUỒN, không theo mask)
| Cỡ ảnh nguồn | Generation / lần |
|---|---|
| ≤ 96 px | 5 |
| 100–208 px | 6 |
| 212–256 px | **9** |
→ Sửa trên cả khung 256×256 tốn 9; **cắt vùng cần sửa ra ảnh nhỏ (≤96 px) rồi dán lại chỉ tốn 5**, vẫn khóa byte bên ngoài mask, và dùng khung 256 làm `context_image` để mô hình hiểu toàn thân. Dán lại vùng đã sinh là ghép nguyên pixel mask vào khung gốc (không vẽ thêm).
Chi phí kiểu cắt vùng, dự kiến 1 lần/clip: tay/hông (96×96 quanh x88–184, y88–184) = 5; hai chân (≤120×96, x60–180, y150–246) = 6.

## Phạm vi dự kiến theo TEST02 và ngân sách 36,5
| Frame | Việc | Vùng | Chi phí |
|---|---|---|---|
| F01 F02 F08 | giữ nguyên | — | 0 |
| F03 | khôi phục bàn tay xa (hiện là cục tròn 49 px, bbox 141–149 × 133–144) | tay/hông 96² | 5 |
| F04 | **kiểm trước**: cẳng tay đen kết thúc vào túi hông; chỉ sửa nếu thật sự mất, được phép che khuất | tay/hông 96² | 0–5 |
| F05 | như F04 | tay/hông 96² | 0–5 |
| F06 | tay sau + hình tay + Bát Quái | tay/hông 96² | 5 |
| F06 | tách hai chân | chân | 6 |
| F07 | hình tay + Bát Quái (đang bị tay che) | tay/hông 96² | 5 |
| F07 | tách hai chân | chân | 6 |
| **Tổng** | | | **22 (chỉ tay/hông F03, F06, F07 = 15) đến 32 (đủ F04, F05)** |
Còn lại 36,5 − 32 = 4,5 → đủ một mức đệm nhỏ, nhưng KHÔNG đủ cho retry lớn. Chạy theo thứ tự ưu tiên, dừng và báo sau mỗi mẻ.

## Rủi ro đã biết
1. **Tách hai chân** (F06/F07) là việc khó nhất: lệnh cấm "thêm viền sáng/màu mới" nghĩa là chỉ được vẽ lại bằng màu quần/giày hiện có. Hai chân đang chồng thành khối tối cùng tông; inpaint có thể không đọc ra ranh giới. Khả năng thành công thấp hơn phần tay; đề xuất làm sau cùng, hoặc chấp nhận để nguyên nếu tay/Bát Quái đạt.
2. Màu trong vùng mask có thể lệch palette → cách xử lý đã nêu: loại, không sửa.
3. Mô hình có thể vẽ lại cả phần giáp tay/tay áo kề bàn tay → mask chỉ bao đúng bàn tay (+ viền 1–2 px) chứ không phủ tay áo.
4. Bát Quái hiện không nhất quán (túi chữ nhật F4/F5 vs đĩa tròn): giữ "vị trí gắn trên đai" là khóa tuyệt đối; chỉ sửa hình dạng cho khớp F1–F3/F6/F8 (đĩa tròn đồng). Quyết định có sửa F4/F5 (túi chữ nhật) nằm ngoài phạm vi chủ game đã ghi cho F04/F05 (chỉ kiểm tay) — cần chủ game xác nhận.
5. Chưa chứng minh bằng thử nghiệm: mọi kết luận ở trên lấy từ tài liệu API. Lần sinh đầu tiên sẽ kiểm chứng "byte nguyên" bằng so sánh pixel.

## Cần chủ game phê duyệt trước khi sinh
(1) Dùng Inpaint Pro Flash theo cách cắt vùng ≤96 px (5 gen/lần) hay trên khung 256 (9 gen/lần); (2) có sửa hình Bát Quái F4/F5 không; (3) có thử tách chân không; (4) mẻ đầu đề xuất: F03, F06, F07 vùng tay/hông (15 gen), xem kết quả rồi mới tiếp.
