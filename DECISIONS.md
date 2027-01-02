# DECISIONS.md · quyết định gameplay ĐÃ DUYỆT (chỉ mục ngắn)
Mỗi dòng: ngày · quyết định · nơi có chi tiết. Không hỏi lại các mục ở đây. Quyết định mới thêm vào cuối nhóm tương ứng.

## Chung
- 25/11 · Không tự chỉnh số cân bằng; số chưa cân bằng dùng baseline TẠM, cân bằng tập trung sau · `CLAUDE.md` luật 7
- 26/11 · Chỉ hỗ trợ màn hình ngang · `CLAUDE.md` luật 9
- 29/11 · Hit-stop ngoại lệ (Quyền và các mục ghi trong `CLAUDE.md`) · `CLAUDE.md` luật 5
- 02/12 · Phái `FINAL_LOCKED` (Mao Sơn, Thiên Cương, Trảm Yêu, Phá Sát, Truy Nguyệt) không sửa asset/logic khi chưa có lệnh · `SECT_STATUS.json`
- 05/12 · Ẩn tạm Câu Hồn Điện, Bạch Cốt Uyên (`SECT_HIDDEN`) · `CLAUDE.md`
- 06/12 · Cấp mở Lv90 (trần 180), 8 ô trang bị (Nhẫn và Ngọc bội tách) · `CLAUDE.md`
- 31/12 · KHUNG BỘ CHIÊU mỗi phái (Remake 2.0): 4 chủ động (Q F C X), 1 buff (V), 4 nội tại, 1 Lướt, 1 trigger tự động. Phục Ma: Phục Hổ Hống tính là nội tại nên 5 nội tại, không có trigger. Không thêm trigger chồng lên nhau
- 31/12 · Mỗi phái MỘT cơ chế riêng: Phục Ma = 108 hạt châu; ẤN chỉ của Mao Sơn, các phái khác không dùng ấn. Phục Ma đã bỏ hẳn ấn

## Dị Sự (Event Engine) · chi tiết `RANDOM_HORROR_EVENTS.md` mục 13–15
- 06/12 · Dị Sự thay HOÀN TOÀN Kỳ Ngộ cũ; 5 Dị Sự được duyệt (Quỷ Tân Nương, Huyết Quan, Âm Binh Mượn Đường, Quỷ Đả Tường, Quỷ Thị); không thêm asset mới giai đoạn đầu
- H1 · Tỉ lệ mỗi cơ hội: 28% Dị Sự / 20% Thương Nhân / 18% Kẻ Cướp (từ đợt 2) / 34% không gì; tối đa 1 Dị Sự/ải, 3/lượt
- H2 · Bỏ thưởng Thổ Địa cũ; Dị Sự ải Boss để backlog
- H3 · Hiến tế Huyết Quan: mỗi bậc −20% Sinh lực tối đa trừ thẳng HP (bỏ qua khiên/giảm sát thương, không Nộ, không hiệu ứng nhận đòn), tối đa 3 bậc, HP còn ≥30%, thiếu thì khóa, xác nhận 1 lần
- H4 · Thi Biến triệu Huyết Trì Ác Quỷ, có thưởng riêng khi hạ
- H5 · Quái Dị Sự: bộ đếm riêng, không tiến độ ải/nhiệm vụ/rơi đồ thường; thưởng qua Engine. GIỮ Liên kích, Nộ, nội tại khi hạ quái của các phái (không sửa Final)
- H6 · Bộ đếm + phiên Dị Sự (id, runId, seed, trạng thái) lưu ngay khi xuất hiện, không rollback theo checkpoint; tải lại giữa chừng: mất phiên, không hoàn lượt, không cược lại, không nhân đôi thưởng
- H7 · Kết quả cố định theo seed (lượt + ải + số lần gặp), khóa khi xác nhận hiến tế, RNG Dị Sự tách khỏi RNG chiến đấu
- H8 · Rương Diêm La làm placeholder quan tài (sẽ thay sprite riêng)
- H9 · Tiền thưởng vào `G.coins`, Linh Hồn vào kho; giao dịch thưởng chỉ một lần kể cả tải lại
- H10 · Huyết Quan: 3 map Lịch Luyện, ải 2–5, cấp ≥8, tối đa 2/lượt (baseline thử nghiệm)
- 06/12 · Hệ số thưởng ×(1 + 0,25 × bậc) chỉ cho tiền và Linh Hồn, không nhân tỉ lệ rơi đồ/Phôi
- 06/12 · Chưa mở rộng 4 Dị Sự còn lại khi Huyết Quan chưa đạt; chưa cân bằng chính thức
- 07/12 · Nghiệm thu Huyết Quan. Tải lại khi Dị Sự chưa xong: HP về như checkpoint, không hoàn lượt/cược lại; ĐÃ nhận thưởng thì không hoàn HP/tiền đã trả (`diHpDebt`)
- 07/12 · Triển khai 4 Dị Sự còn lại theo thiết kế mục 3 + baseline tạm; Dị Khí có hiệu lực (chi tiết `RANDOM_HORROR_EVENTS.md` mục 16)
- (07/12) Dị Sự xuất hiện 2 lớp: điều kiện tự nhiên + hạn mức theo chặng 5 ải vượt thật (24%, cố định theo hạt giống save), tối đa 1/lượt, không giới hạn ngày; thưởng chính = đồ độc quyền, nguyên liệu cường hóa, Phôi Bí Tịch (Dị Khí phụ); Hỉ Khí +12 May mắn chờ P0. Chi tiết `RANDOM_HORROR_EVENTS.md` mục 17.
- 07/12 · Dị Sự xuất hiện qua điều kiện đặc trưng tự nhiên (trig) trong chặng đủ tư cách + dự phòng 75 giây ở 2 ải cuối chặng, tổng ≈24%; Âm Binh +24 là nhiệm vụ ẩn nohit, không sửa game (`RANDOM_HORROR_EVENTS.md` mục 18)
- 07/12 · Nghiệm thu mục 18: Dị Sự định sẵn theo seed mỗi chặng (`diDesig`), fallback chỉ cho chặng trúng 24% và chỉ tính giờ chơi thật (bỏ AFK 5 giây); Prompt 14 hoàn thành kỹ thuật, ngưỡng cân bằng chuyển Alpha (`RANDOM_HORROR_EVENTS.md` mục 19)

## 07/12 Prompt 02 trang bị
- Dữ liệu 7 phẩm/13 mốc/54 vũ khí/hiệu ứng bộ 2-4-6/trait chỉ là config chưa kích hoạt (Trấn Tà ĐÃ kích hoạt 07/12: dòng `item.tt` ở vũ khí Địa/Thiên 30%/60% và hộ phù, `ttMul` trong `hit()`/`rawDmg(tt)`, Hộ Đạo trong `hurtPlayer`, Nhiếp Hồn trong `soulDrop`; mặc định đề xuất Q24/Q32/Q33 được dùng, số TẠM, tắt bằng `TT_ON=false`), nối vào drop khi Alpha duyệt hệ số.
- Không thêm migration; "2 dòng chính" chỉ ghi nhận, không đổi dòng chính hiện có (tránh lệch cân bằng).
- Alpha 4 phái đại diện: Mao Sơn, Thiên Cương, Trảm Yêu Ty, Truy Nguyệt (có thể đổi, đảo ngược được).


## 08/12 · Định hướng game và HUD — chủ game đã chốt
- Action Roguelike, không phát triển theo cơ chế MMORPG; Lịch Luyện cơ chế vừa phải, Bí Cảnh có chiều sâu hơn. Boss chơi solo được, phối hợp mang lại lợi thế.
- 12 map chính; Alpha ưu tiên 6 map, mở tối đa Lv90. Định hướng 8 Bí Cảnh, ưu tiên 3 Bí Cảnh đầu. Không giới hạn thiết kế thế giới theo sprite quái hiện có.
- Mobile First: hiệu năng và khả năng quan sát ưu tiên hàng đầu; không thêm icon cố định chỉ vì có chức năng mới.
- Thanh tiến độ là trung tâm thông tin chiến đấu; thanh thời gian mặc định ẩn, chỉ xuất hiện hỗ trợ khi gameplay cần thời hạn, không lặp nội dung.
- Cáo Thị tối đa hiển thị 3 nhiệm vụ; Dị Sự thay thế tạm thời cùng vị trí, kết thúc khôi phục tiến độ nhiệm vụ.
- Combat Lab phải có trước khi cân bằng combat.
Chi tiết triển khai: `GAME_ROADMAP.md` mục 8. Thông số baseline chưa khóa.

## UI Lịch Luyện — điều hướng Hồi (08/12, LOCKED)
Chủ game chọn phương án 3: bỏ chữ Sa Bàn, thay bằng thanh điều hướng Hồi với mũi tên trái/phải, tên Hồi, Hồi I–IV và sao chinh phục của Hồi đang xem (tối đa15). Giữ 3 ô map ngang mỗi Hồi, 12 map/4 Hồi theo WORLD_STORY_MASTER.md; Hồi chưa mở có khóa, không cho vào map khóa. Chuyển Trúc Cơ +HP sang chi tiết thưởng sao, không xóa quyền lợi. Giữ khung mỹ thuật ngoài và chức năng hiện tại; không đại tu UI. Alpha 2 Hồi đầu/6 map, các Hồi sau khóa. Đây là quyết định bố cục, chưa triển khai runtime; tích hợp trong nhiệm vụ UI Lịch Luyện hiện có, không tạo task trùng.

## Mỹ thuật — ART DIRECTION LOCK (08/12, LOCKED)
- Chủ game duyệt Hybrid và sáu nhóm Master theo ART_PRODUCTION_MASTER.md mục 14. Gameplay và icon vật phẩm Native Pixel Art; icon chức năng UI bán hiện thực; minh họa Dark Eastern Fantasy; sidebar ivory; giữ master UI, skill, VFX. Không redraw hàng loạt. Bộ Lịch Luyện giữ 5 icon chủng tộc, làm lại 4 icon chức năng. Chi tiết và QC tại tài liệu art; không đổi runtime.

## 30/12: Khóa 7 luật VFX Remake 2.0 (chủ game duyệt)
Nhân vật toon viền đen, VFX tả thực cho cả game. Nội dung đầy đủ ở `VFX_STANDARD.md` mục "7 LUẬT ĐÃ KHÓA". Luật 7: người làm phải chủ động đề xuất khi art sai hoặc chưa hợp, và sửa ngay thứ làm game tệ đi.

## 30/12: Chiêu thức chỉ mang dấu môn phái (chủ game)
Luật 8 trong `VFX_STANDARD.md`. Phục Ma dùng đầu hổ. Bàn tay chưởng trời X đã đổi sang đầu hổ (30/12).

## 31/12: Remake không bám bản cũ (chủ game)
"nói chung là remake mà, bộ kỹ năng skill cũng sẽ đổi hết từ từ, mày đừng có bám theo cái cũ nữa". Vai quái, cách đánh, thành phần map, bộ chiêu được thiết kế lại thẳng cho Remake, không cần xin phép vì khác bản cũ. Vẫn giữ: báo rõ đã đổi gì, số liệu mới ghi TẠM, không merge main khi chưa duyệt. Test parity với bản cũ chỉ còn dùng cho phần lõi trận đấu; chỗ cố ý đổi thì tách bằng cờ `__rngParity`.

## 31/12/2026 · Đo trước, đạt mới vào game (chủ game)
Ảnh quái, nhân vật mới: PHẢI đo ra số trước, đạt hết mới đóng gói và đưa vào game. Không kết luận bằng cảm giác. Công cụ `cong_cu/claude/phuc_ma/do_quai.py` (tỉ lệ đầu 38-46 %, độ nét, chừa mép, chân lệch, cỡ giữa các khung, khung đòn trùng nhau, độ sáng, viền); `dong_goi_quai.py` từ chối nếu chưa đạt. Báo cáo cho chủ game phải kèm số đo.
Chuẩn tỉ lệ đầu lấy từ: nhân vật chính 39,6 %, Cương Thi 42,4 %, Kẻ Dắt Xác 42,5 %, Người Giấy 39,5 %. Thủ Lĩnh Âm Binh bản đầu 32,8 % = KHÔNG ĐẠT, chờ vẽ lại (đang để tạm trong game).
Bề ngang so với chiều cao (đo trên khung đứng, không tính áo choàng): vai 30-41 % (Cương Thi 31, nhân vật chính 34, Người Giấy 39), eo 18-27 % (nhân vật chính 19, Cương Thi 26, Người Giấy 26). Mẫu Thủ Lĩnh 31/12: vai 45, eo 28 = KHÔNG ĐẠT (chủ game thấy thân hơi to), chờ sửa.

### Khuôn người theo loài (chủ game 31/12: người, thú, linh hồn phải khác nhau)
| Loài | Đầu | Vai | Eo | Cao trong game | Dáng |
|---|---|---|---|---|---|
| Xác sống nhỏ, hình nhân (Cương Thi, Người Giấy, Kẻ Dắt Xác) | 38-46 % | 30-41 % | 18-27 % | 75-96 px | đầu to, lùn |
| Lính xương, võ tướng (Thủ Lĩnh Âm Binh) | 34-39 % | 32-40 % | 16-24 % | 100-135 px | cao gầy, chân rõ |
| Linh hồn (Ma Nữ, Điếu Tử, Vong Hồn) | 28-36 % | 22-34 % | 12-24 % | 85-115 px | dài mảnh, không chân, đuôi áo tan |
| Thú | không đo đầu | | | 55-80 px | thấp, dài ngang từ 1,1 lần cao |
| Đồ vật thành tinh (Vại Ma, Ván Quan Tài, Đèn Lồng) | không đo đầu | | | 75-100 px | giữ hình đồ vật |
| Trùm | 22-32 % | 45-65 % | 28-48 % | 200-220 px | khổng lồ, đầu nhỏ so với thân |
Thay cho khoảng chung 38-46 % ở trên. Đo: `LOAI=<xac_song|linh_xuong|linh_hon|thu|do_vat|trum> VAI=px EO=px python3 do_quai.py ...`.

### Mỗi quái một chiều cao riêng (chủ game 31/12)
Người, thú, linh hồn, đồ vật không được cao bằng nhau; chiều cao phải có lý do ngoài đời. Bảng chuẩn `cong_cu/claude/phuc_ma/bang_cao.json`: khai chiều cao TRƯỚC khi soạn prompt, cách con gần nhất trong map từ 5 px, thú bốn chân 50-68 px (thay 55-80 ở trên). `do_quai.py` kiểm cả hai. Tinh Anh to hơn con gốc 1,25 lần (trước 1,35) để không vượt Thủ Lĩnh.

### Đầu loài gốc người theo đầu nhân vật chính (chủ game 31/12, THAY cột "Đầu %" ở bảng khuôn loài)
Người, xác sống, lính xương, người chết thành ma: đầu (kể cả mũ, tóc) trong game bằng đầu main 41,6 px hoặc nhỏ hơn vài px: 35-43 px. Con cao hơn là do thân và chân dài, đầu KHÔNG to theo. **(Cập nhật 02/01/2027: theo `AI_RULES.md` mục KHÓA ART. Thú, trùm không còn "tự do": chó nhỏ hơn đầu người 3-5 px, trùm 24-30% chiều cao, Thủ Lĩnh to hơn người một chút.)** Hình nhân, thú, đồ vật, trùm, con cần đầu to: tự do, theo thiết kế. Tinh Anh phóng cả con 1,25 lần là ngoại lệ có chủ ý.
Đo: Cương Thi 39, Kẻ Dắt Xác 42,5, Thủ Lĩnh mẫu 2 36 px (đạt).

### Số sát thương chung mọi phái (chủ game duyệt 02/01)
Mỗi quái một số: đòn liền nhau cộng dồn; cháy, độc, chảy máu gộp thành một số nhỏ riêng. Số chồng nhau thì chỉ vẽ số quan trọng hơn (cú mạnh, Trùm, Tinh Anh). Chữ BẠO KÍCH chỉ cho cú từ 240% công trở lên, mỗi 0,5 giây tối đa một chữ. Code `game/view/so_dam.js`, kiểm `cong_cu/claude/remake/so_dam.js`. Chỉ để nhìn, sát thương thật không đổi.
