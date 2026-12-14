# S5_BALANCE_PREP.md · Chuẩn bị cân bằng Alpha (14/12/2026) — CHỈ PHÂN TÍCH, KHÔNG ĐỔI HỆ SỐ
Nguồn số liệu: Combat Lab "Đo DPS (S4)" (`labDpsStart`, runtime thật, cọc/Boss/quái thật) + `s5_decompose.js`. Baseline ghi ở `cong_cu/claude/test30/golden_baseline_2026-12-13/` (`s4_dps_combat_lab_6phai*.json`, `s5_phan_ra_dps_dongthuong.json`). Điều kiện: cùng hạt giống 777, cùng 8 món Thiên Phẩm Lv90 (hoặc không đồ), chiêu cấp 1, Lv hồ sơ 90, đồng hồ ảo, headless (không GPU). **Chưa phải golden chính thức; Mao Sơn còn đổi animation/nhịp đánh nên chưa khóa.**

## 1. Kết luận chính: "DPS chênh 6 lần" KHÔNG phải do hệ số sát thương đòn đơn mục tiêu
| Cách đo | Chênh lệch giữa 6 phái |
|---|---|
| Đòn thường, **1 mục tiêu**, không đồ | 22–48 DPS (**2,2×**) |
| Đòn thường, 1 mục tiêu, Thiên Lv90 | 64–99 DPS (**1,5×**) |
| Vòng xoay đầy đủ, 1 mục tiêu, Thiên Lv90 | 153–326 (**2,1×**) |
| **Boss thật, TTK** (Thiên Lv90) | 26,5–36,9 s (**1,4×**) |
| Đòn thường, **8 mục tiêu**, không đồ | 32–140 (**4,4×**) |
| Vòng xoay, **8 mục tiêu**, không đồ | 123–775 (**6,3×**) |
Số "6×" cũ (p07_dps: 28 vs 184) đo trên bố cục Luyện Công nhiều cọc, nên phản ánh **AOE/số mục tiêu trúng**, không phải sát thương một đòn. Đơn mục tiêu các phái khá sát nhau.

## 2. Phân rã nguyên nhân (đòn thường, Thiên Lv90, 1 mục tiêu)
| Phái | lần ra đòn/giây | hit/lần | sát thương/hit | tầm | ghi chú |
|---|---|---|---|---|---|
| Mao Sơn | 1,53 | 3,0 | 13,9 | 270 | 3 đạn nhỏ/lần; `tc` thấp, AOE thấp (đa mục tiêu 2) |
| Thiên Cương | 1,60 | 1,0 | 47,0 | 85 | 1 hit lớn; 8MT: 2,5 mục tiêu/lần |
| Trảm Yêu | 1,60 | 1,17 | 60,6 | 130 | hit lớn + quét: 8MT 2,3 mục tiêu/lần |
| Phá Sát | 1,60 | 0,96 | 54,7 | 160 | thương xuyên: 1,7 mục tiêu/lần |
| Cửu U | 1,60 | 0,96 | 50,8 | 170 | **3,5 mục tiêu/lần** (lan) → 8MT cao nhất (330) |
| Truy Nguyệt | 1,60 | 1,33 | 39,6 | 380 | tầm xa nhất, **1 mục tiêu/lần** (không AOE) → 8MT thấp nhất |
- **Tốc độ đánh KHÔNG phải nguyên nhân:** mọi phái bị chặn cùng một chu kỳ `BASIC_BASE_CD=0,85 s` (1,2 lần/s không đồ; 1,53–1,6 có Tốc đánh 37,7%). Mao Sơn 1,53 vì kiểm tra nhịp animation dài hơn.
- **Nguyên nhân thật theo mức ảnh hưởng:** (1) **số mục tiêu mỗi đòn** (AOE: Cửu U 3,5, Trảm Yêu 2,3, Thiên Cương 2,5, Mao Sơn 2, Phá Sát 1,7, Truy Nguyệt 1); (2) **sát thương/hit** (13,9 Mao Sơn → 60,6 Trảm Yêu, 4,4×, nhưng Mao Sơn bù bằng 3 hit/lần); (3) tầm đánh (85 → 380) không tính vào DPS nên không phản ánh giá trị; (4) nội tại/Auto 2 và hiệu ứng ấn (Mao Sơn, Thiên Cương, Cửu U): vòng xoay thực tế / lý thuyết = 0,78 (Thiên Cương, tank) đến 2,0 (Truy Nguyệt) — **tức "DPS lý thuyết" cộng dồn từng chiêu không tiên đoán được DPS thật**, vì chiêu kích hoạt nội tại/ấn của nhau.
- **Chưa tách riêng ảnh hưởng của nội tại** (cần thêm chế độ tắt từng nội tại trong Lab). Đề xuất bổ sung ở S4.

## 3. Đánh giá công thức lực chiến hiện tại (`powerOf`, BASELINE)
Công thức: `hp×2 + armor×30 + dodge×25 + atk×20 + atkPct×20 + crit×30 + (critD−150)×5 + aspd×20 + cdr×25 + speed×8 + mp + mpR×15 + area×10 + regen×40 + lifeKill×50 + godDmg×10 + cấp×25`.
- Hệ quả đo được: **mọi phái cùng đồ ⇒ cùng lực chiến (2790 / 11062)** dù boss TTK chênh 1,4× và DPS 8 mục tiêu chênh 6×. Lực chiến không có khái niệm vai trò, AOE, tầm.
- **Cùng một bộ đồ:** lực chiến ×3,96 (2790→11062) nhưng Sinh lực ×10 (100→1011), mất máu khi đánh Boss ÷7 (16,9→2,4 HP/s), TTK Boss ÷2,6 (81→31 s), DPS đơn mục tiêu vòng xoay ×2,2. **Phòng thủ tăng nhanh hơn tấn công** nên lực chiến (đang coi hp ×2) đánh giá thấp phòng thủ so với tác dụng thật. (Số định lượng, chưa kết luận hệ số.)
- `lv×25` đóng góp lực chiến nhưng không cộng chỉ số (quyết định D1: giữ), nên lực chiến hiển thị tăng theo cấp mà sức mạnh thật không đổi: cần quyết định có tách `lv×25` khỏi lực chiến hiển thị không (P3).

## 4. Rủi ro và điểm lạ đo được
- **Quái thường/Boss không scale theo trang bị:** đồ Thiên Phẩm Lv90 làm 30 quái thường chết gần như không chạm người chơi (mất ≈0 HP/s; Thiên Cương/Cửu U còn 100% máu), nên **độ khó thực tế do đồ quyết định gần như hoàn toàn**; cân bằng S5 cần chọn mức đồ tham chiếu theo từng chặng.
- **Phá Sát không đồ:** 30 quái đưa Máu xuống 10% sau 6,8 s (mất 12–17 HP/s) trong khi các phái khác còn 58–100% sau 25 s: **ngoại lệ sinh tồn lớn nhất** (phái thương có `psD` nhưng không khiên/hộ thể tự bật). Cần xem ở S5.
- Thiên Cương không đồ không hạ nổi Boss trong 120 s (DPS 42) dù tank tốt: vai trò "đỡ đòn" chưa có DPS đủ để thắng.
- Mao Sơn: `hit/lần`=3 và `sát thương/hit`=13,9 ⇒ mọi hiệu ứng theo-hit (Ấn, nổ) kích hoạt gấp 3 lần phái khác; chưa tách trong đo này.

## 5. Phương pháp cân bằng đề xuất (chờ duyệt, KHÔNG đổi số)
1. **Chốt nhịp đánh/animation Mao Sơn trước**, rồi ghi golden chính thức.
2. Chọn **mốc đồ tham chiếu** theo chặng (Phàm Lv30 → Thiên Lv90) và **mục tiêu TTK Boss** (ví dụ 25–40 s với đồ tham chiếu) thay vì cân bằng theo DPS thô.
3. Phân biệt 3 chỉ tiêu: DPS 1 mục tiêu (hiện 1,5–2,1× → chấp nhận), DPS đa mục tiêu (4–6× → cần quyết định giá trị AOE), sinh tồn (Phá Sát lệch).
4. Với mỗi phái: tắt nội tại để tách đóng góp (cần thêm công tắc trong Combat Lab).
5. Thay `lực chiến` đồng nhất bằng bộ 3 chỉ số vai trò (Công, Thủ, Hỗ trợ) hoặc ghi chú "chỉ để hiển thị" cho tới S5.
6. Mọi chỉnh sửa đi qua `CHARACTER_STATS_DESIGN.md` mục 6.7 (bảng ⚠) và cần duyệt.
