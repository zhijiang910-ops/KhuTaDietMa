# BÁO CÁO KIỂM ĐỊNH QA — KTDM TRẤN TÀ LỆNH FINAL PRODUCTION V2

## 1. Môi trường kiểm thử thực tế
- **Trình duyệt thực thi**: Google Chrome Headless (Chromium) điều khiển qua Chrome DevTools Protocol (CDP) trên Linux VM.
- **3 Viewport kiểm thử**: `956×440` (scale 1.0), `852×393` (scale 0.89), `550×278` (scale 0.63).
- **Giới hạn môi trường (BẮT BUỘC GHI RÕ)**: **Chưa kiểm thử trên Safari / iPhone vật lý thực tế** và **chưa đo FPS runtime trong game engine thật**. Claude và chủ game cần nghiệm thu trực tiếp trên thiết bị iOS/Android mục tiêu sau khi tích hợp.

## 2. Trạng thái bàn giao
- Hoàn thành mỹ thuật: **ĐẠT**
- Hoàn thành animation demo: **ĐẠT**
- Sẵn sàng tích hợp: **ĐẠT**
- Nghiệm thu runtime (trong game thật & Safari/iPhone): **CHƯA THỰC HIỆN (chờ Claude tích hợp)**

## 3. Kết quả 14 hạng mục test tự động (14/14 PASS)

| STT | Hạng mục kiểm thử | Kết quả | Chi tiết đo thực tế |
|---:|---|---|---|
| 1 | Khai giản và đóng cổ ấn | **PASS** | phase=READING, actorVisible=True, dockVisible=False, baguaDiffMid=0.00px, baguaDiffEnd=0.00px |
| 2 | Thu giản liên tục về HUD (Shared Element) | **PASS** | phase=DOCKED, noDuplicate=True, continuousVisible=True, baguaCircle1to1=True |
| 3 | Xem chuyển động ở tốc độ 1x và 0.25x | **PASS** | 1x=24 frames (277,858B), 0.25x=63 frames (504,672B) |
| 4 | Mở và thu gọn nhiệm vụ nhiều lần | **PASS** | 6 toggles=[True, False, True, False, True, False] |
| 5 | Hoàn thành 1 nhiệm vụ (không cộng EXP ảo) | **PASS** | coins=3474/3474, souls=128, exp=72/72 (expected 3474, 128, 72) |
| 6 | Hoàn thành 3 nhiệm vụ đồng thời | **PASS** | coins=3494/3494, souls=148/148, exp=90/90, fxRaf=False |
| 7 | Bấm nhanh nút hoàn thành 10 lần liên tiếp | **PASS** | coins=3494, souls=148, exp=90 (zero double-award) |
| 8 | Reset khi phần thưởng đang bay | **PASS** | coins=3450/3450, particles=0, timers=0, fxRaf=False |
| 9 | Reset khi pháp lệnh đang thu nhỏ | **PASS** | phase=DOCKED, dockVisible=True, actorVisible=False, edictRaf=False |
| 10 | Thay đổi viewport trong animation (956x440 -> 550x278) | **PASS** | phase=DOCKED, dockVisible=True, actorVisible=False |
| 11 | Chuyển map & đồng bộ địa danh/tranh/cốt truyện/pháp lệnh | **PASS** | NoiVi='HOANG THÔN — NỘI VI' (placeholderTag=True), NgoaiVi='HOANG THÔN — NGOẠI VI' (distinctIllus=True) |
| 12 | Kiểm tra đủ 6 Avatar Master V4 (không kéo giãn) | **PASS** | 6/6 valid 1:1=[True, True, True, True, True, True] |
| 13 | Tên dài tiếng Việt, Lv.1/180, EXP 0%/100% tại 3 viewport | **PASS** | noProgressOverlap_3viewports=[True, True, True] |
| 14 | Lặp 6 chu kỳ kiểm tra DOM leak & callback tồn dư | **PASS** | DOM=154->154, fxPoolNodes=30->30, timers=0, particles=0 |

## 4. Kiểm tra chữ Hán trên dấu ấn & tách biệt biểu tượng
- **Huy hiệu trục trên**: `05_huy_hieu_bat_quai_tron.png` — hình tròn đồng cổ 1:1, 8 quẻ cân đối, viên chu sa khảm chìm không phát sáng, giữ tỷ lệ tròn tuyệt đối trong suốt chuyển động (`aspectDiff < 1.0px`).
- **Cổ Ấn Vuông Ban Pháp Lệnh**: `04_co_an_vuong_ban_phap_lenh.png` — ấn vuông chu sa cổ khắc 4 chữ triện **鎮魔 敕邪** (*Trấn Ma Sắc Tà*).
- **Dấu Mộc Hoàn Thành Nhiệm Vụ**: `reward_fx/fx_stamp_moc.png` — mộc chữ nhật nhỏ giữ nguyên từ Master khóa, khắc 2 chữ Hán **敕成** (*Sắc Thành*).

## 5. Bằng chứng kèm theo trong gói
- Video thu giản liên tục tốc độ thường (`1x`): `qa_evidence/videos/thu_gian_continuous_1x.mp4`
- Video thu giản liên tục tốc độ chậm (`0.25x`): `qa_evidence/videos/thu_gian_continuous_025x_slowmo.mp4`
- Bảng đối chiếu 3 viewport: `qa_evidence/viewports/00_3_Viewports_Preview_Sheet.png` (và 6 ảnh riêng lẻ cho từng viewport).