# RUN EAST TEST02 INPAINT POC (F06) — kết quả một lần thử
Không ghi đè TEST01 (khung gốc `../frames/` giữ nguyên). Không tích hợp runtime, không FINAL LOCK.

## Đã làm
- Công cụ: `POST /inpaint-image-pro-flash`, 1 lần gọi duy nhất (seed 7), không retry. Job 6f90a207…, 18 s.
- Crop 96×96 tại x88–184, y90–186 của F06; ảnh ngữ cảnh = cả khung 256×256 + bounding box; `output_method` "Modify current layer", `no_background:false` (mask nằm trọn trong vùng đặc nên alpha không đổi).
- Mask: **195 px** = đúng bàn tay tròn (thành phần da 13×15 px) nở 1 px, nằm trọn trong vùng alpha 255. Không phủ tay áo, Bát Quái, chân.
- Prompt: nắm đấm nhìn nghiêng, ngón co tách rõ + ngón cái, đặt trước ngực, cổ tay quấn vải đen nối tự nhiên, cùng phong cách pixel, viền tối mảnh, không vũ khí.
- Bát Quái F06 (đĩa tròn bên hông trái) vốn đúng thiết kế → KHÔNG đưa vào mask, giữ khóa byte.

## Chi phí thật
Số dư trước **36,5** → sau **31,5** generation (đúng 5, khớp báo giá). USD 12,0 không đổi. Không mua thêm. Còn 31,5.

## Kiểm chứng kỹ thuật (`verify_poc.py`, `verify.json`)
| Hạng mục | Kết quả |
|---|---|
| Byte ngoài mask (crop 96×96 và khung 256×256) | **0 pixel khác** (65 536 px, chỉ trong mask mới đổi) |
| Pixel đổi trong mask | 118/195 |
| Palette | **0 màu ngoài bảng Master** (vùng sửa dùng 14 màu có sẵn) |
| Alpha | chỉ {0,255}; alpha toàn khung **giống hệt** trước/sau → silhouette không đổi |
| Anchor / bbox | bbox (69–156, 45–233) trước = sau; đáy chân 233 = 233 |
| Đường nối | ghép bằng cách chép đúng pixel trong mask vào khung gốc; không có biên crop (crop chỉ để gọi API); rìa mask hòa với viền sẫm của tay áo/dây cổ khi xem 6x, không thấy vết cắt |
| Nhấp nháy khi chạy | silhouette F5→F6→F7 không đổi; chỉ chi tiết bên trong bàn tay F06 thay đổi (118 px trong khung 256²). Xem GIF 8 khung trước/sau. Lưu ý: F05/F07 vẫn còn bàn tay "tròn" cũ nên F06 nay nhìn chi tiết hơn các khung kề (xem đánh giá). |

## Đánh giá mỹ thuật (mắt, 6x: `compare_6x_hand.png`)
- Đạt: bàn tay thành nắm đấm có ngón co, ngón cái, khớp, viền mảnh; nối liền với cổ tay vải đen; đúng tông da Master; tư thế chạy, trang phục, Bát Quái giữ nguyên.
- Hơi lệch: nắm đấm nhỏ hơn khối tròn cũ ~1–2 px và nhích nhẹ; có vài pixel sẫm thừa sát cổ tay (hoàn toàn nằm trong mask, trong palette).
- Chưa làm (ngoài phạm vi POC): tay sau F06 (chưa vẽ vì đang che khuất tự nhiên sau thân), chân F06, F03/F07.

## Ưu / nhược của Inpaint
Ưu: khóa tuyệt đối vùng không sửa (đã kiểm từng byte); rẻ (5 gen với crop ≤96); nhanh (18 s); không đụng silhouette/anchor/chu kỳ; palette tự giữ được ở lần này; chỉnh được từng frame độc lập.
Nhược: không có tham số khung xương/palette → chất lượng và màu trong mask phụ thuộc may rủi, mỗi lần thử tốn 5; mask càng nhỏ càng khó (195 px); không đồng bộ phong cách giữa các frame (F05/F07 vẫn bàn tay cũ → cần sửa cả loạt để nhất quán); chưa chứng minh với vùng lớn/phức tạp như tách chân; không có hoàn tiền khi kết quả xấu.

## Đề xuất (chờ chủ game)
POC đạt yêu cầu kỹ thuật và mỹ thuật cho bàn tay. Nếu duyệt tiếp: F03 (tay xa), F07 (tay), F05/F04 kiểm tra — mỗi frame 5 gen; còn 31,5 gen → đủ cho 6 lần. Chân vẫn rủi ro cao, nên làm sau.
