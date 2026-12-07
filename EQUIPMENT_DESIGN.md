# EQUIPMENT_DESIGN.md · Prompt 02 (07/12/2026)

Tài liệu chính thức về trang bị. Kế thừa `CHARACTER_STATS_DESIGN.md` (Q36–Q38, STAT_DEF). Dữ liệu nằm ở khối `07/12 PROMPT 02 · TRANG BỊ` trong `game/index.html` (chỉ dữ liệu + hàm thuần, **chưa nối vào drop/tạo đồ**). Hệ số có cờ `baseline` là số TẠM, chờ Alpha (S5).

## 1. Cấu trúc món đồ
- 8 ô giữ nguyên: `vk, ao, hai, phu, nhan, boi, non, tay`.
- Mỗi món: dòng chính (`mainStats`, hiện 1–2 dòng theo ô, xem §7) + 0–6 dòng phụ (`subStats`) theo phẩm.
- Tách 4 khái niệm, không dùng lẫn: `itemId` (món cụ thể), `itemLevel` (`it.lv`, 13 mốc), `setId` (đếm hiệu ứng bộ), `appearanceId` (hình/icon/sheet). Còn riêng: phẩm (`rarity`), cường hóa (`forge`), nội tại độc quyền (`specialEffect`/trait).
- `eqMeta(it)` trả `{itemId,itemLevel,setId,appearanceId,rarity,enh}`. Dùng chỉ số chuẩn hóa `STAT_DEF`, không tái dùng chỉ số đã bỏ (`accuracy`, `critResist` bị loại khỏi mọi bể).

## 2. Bảy phẩm
| # | Phẩm | Dòng phụ | hpPct/dòng | Trạng thái |
|---|---|---|---|---|
| 1 | Phàm | 0 | 0,5% | mở |
| 2 | Linh | 1 | 1% | mở |
| 3 | Huyền | 2 | 1,5% | mở |
| 4 | Địa | 3 | 2% | mở |
| 5 | Thiên | 4 | 3% | mở |
| 6 | Thánh | 5 | 4% | KHÓA (hệ số 1,90 baseline) |
| 7 | Hỗn Độn | 6 | 5% | KHÓA (hệ số 2,20 baseline) |

Bể dòng phụ 5 phẩm mở giữ nguyên Q36. Phẩm 6–7 dùng bể mở rộng `EQ_SUBX` (thêm khóa hợp lệ theo ô, không `accuracy/critResist`); `eqSubPool(slot,rar)`. Kiểm: mọi ô ≥6 dòng không trùng dòng chính. `makeItem` kẹp phẩm ≤5 (`TIER_OPEN`), nên 6–7 không rơi (test 0/4000). Trần hpPct theo Q37.

## 3. Bảy bộ, 13 mốc
Hành Giả 1/15 · Huyết Sa 30/45 · Hàn Thiết 60/75 · Hắc Vũ 90/105 · Vong Xuyên 120/135 · Bạch Cốt 150/165 · Diêm La 180. Giai đoạn này mở tới Lv90, thiết kế tối đa Lv180.
- Mốc giữa (15/45/75/105/135/165) = **nâng cấp cấp món**, không phải hình mới: giữ `appearanceId`, icon, sheet, animation, phẩm, cường hóa, dòng phụ; không tung lại. `eqUpgradeLevel(it,to)` trả bản sao chỉ đổi `lv` (+ghi `baseLv`, `appearanceId`), từ chối mốc không hợp lệ hoặc thấp hơn. **Chưa nối vào game**; chi phí/tăng sức mạnh chờ Alpha.
- `appearanceId = setId.slot@mốc-gốc` (`eqAppearanceId`).

## 4. Hiệu ứng bộ 2/4/6
`EQ_SETBONUS`: cấu trúc `{2,4,6}` mỗi bộ, giá trị `null`, `active:false`. Cho trộn bộ; món nâng mốc giữa tính vào bộ gốc (`eqSetCount`). Hệ số/nội tại chưa chốt (Alpha). Giao diện hiện tại (`SETB`, mốc 2/4) giữ nguyên.

## 5. Quy hoạch 54 vũ khí
6 phái chính (Mao Sơn kiếm, Thiên Cương quyền, Trảm Yêu Ty đao, Phá Sát Doanh thương, Cửu U Tông phiên, Truy Nguyệt Các cung) × (7 thường + 2 boss) = 42 + 12. Thường tại Lv 1/30/60/90/120/150/180; mốc giữa dùng lại sprite mốc gốc (`eqWeaponAt`). Phái ẩn (Câu Hồn, Bạch Cốt) không tính. Dữ liệu: `EQ_WEAPONS` (`weaponSprite`, `appearanceId`, `animationProfileId`, `src`, `phase`).

| Giai đoạn | Phạm vi | Số |
|---|---|---|
| Alpha | 4 phái đại diện (Mao Sơn, Thiên Cương, Trảm Yêu Ty, Truy Nguyệt): 4 thường (Lv1–90) + 2 boss | 24 (16+8) |
| Lv90 | 6 phái, 4 thường + 2 boss | 36 |
| Lv180 | 6 phái đủ | 54 |

Kiểm kê hình hiện có: `assets/wpn` chỉ còn `cukiem, cungluc, dhcotdao, kiem03` (các hình khác bị xóa 06/12, `WPN` vẫn tham chiếu nên 404). Chỉ `kiem03`, `dhcotdao`, `cungluc` dùng tạm được (Mao Sơn kiếm, Trảm Yêu đao, Truy Nguyệt cung); Thiên Cương, Phá Sát, Cửu U chưa có hình. Alpha không cần chờ đủ hình: dùng chung hình tạm, thiếu thì vẽ nhân vật không cầm vũ khí. Không tạo lại thứ đang dùng được.

## 6. Ngoại hình / animation
- Animation dùng chung theo **họ vũ khí** (`animationProfileId = anim.<họ>`), tách khỏi `weaponSprite` và `appearanceId`.
- Vũ khí là **lớp riêng** (con rối: `HAND_PIVOT` + socket), nên một sprite dùng lại cho mọi phẩm và mốc giữa; phẩm/cường hóa thể hiện bằng aura/VFX, **không** tạo sheet theo phẩm hay cường hóa. Không rig xương/biến dạng mesh; không đổi renderer. Pipeline hiện đã tách được lớp vũ khí nên không có giới hạn cần vòng tránh.
- Tải lười theo phái (quy tắc SECT_ASSETS), không nạp mọi vũ khí cùng lúc.

## 7. Dòng chính / phụ theo ô
Giữ quyết định P0: Áo có `maxMp`, Nón có `mpRegen`, Đai có `hpPct`. Phân biệt phẳng/phần trăm bằng `GSTAT`. "2 dòng chính" hiện chỉ có ở ô có 2 chỉ số chính (Áo, Nón, Phù, Đai, Ngọc bội mẫu 1); Vũ khí, Giày, Nhẫn có 1 dòng chính: **giữ nguyên, không đổi** vì đổi sẽ lệch cân bằng và migration; ghi nhận để Alpha quyết. Hỗ trợ build tank (Áo/Nón/Đai), DPS (Vũ khí/Nhẫn), cận chiến/tầm xa (aspd, cdr, evasion). Hệ số cuối chờ Alpha.

## 8. Nguồn trang bị độc quyền
Lịch Luyện: đồ thường + bộ. Âm Giới/Raid: vũ khí boss. Dị Sự: đồ độc quyền (`excl`), vật liệu cường hóa, Bí Tịch. Không có phẩm thứ 8. Mỗi họ có 2 vũ khí boss cho 2 lối chơi (`style` A/B), không nhất thiết mạnh hơn. `EQ_TRAIT` chỉ là khung dữ liệu (`id,name,desc,trigger,cooldown,params`), chi tiết thuộc Prompt 11.

## 9. Trấn Tà (Prompt 03)
`EQ_TRANTA`: vũ khí tối đa 1 dòng tấn công, Hộ phù tối đa 1 dòng hỗ trợ, ô khác 0; không tính Lực Chiến; không nhân đôi hệ dòng phụ (`eqTrantaMax`). Chưa tạo dòng nào.

## 10. Tương thích
Hành Nang/Nhân Vật: không đổi. Vạn Tượng Lục: vũ khí thường, vũ khí boss, đồ Dị Sự là 3 loại riêng; mốc nâng giữa **không** tính là ngoại hình sưu tầm mới (cùng `appearanceId`). Cường hóa, tẩy luyện, dung hợp, drop, thưởng, Combat Lab: không đổi hành vi. Không làm Prompt 07/09/10/11/12.

## 11. Save / migration
Giữ Q38 (đã duyệt, `statMigV`, bản sao lưu premig, idempotent). Prompt này **không thêm migration**: mọi trường mới (`setId, appearanceId, baseLv`) chỉ sinh khi gọi `eqUpgradeLevel`, đọc có mặc định bằng `eqMeta`. Đồ cũ không đổi phẩm/cường hóa/dòng phụ. Migration mới trong tương lai cần phiên bản riêng, sao lưu, rollback và test idempotent.

## 12. Kiểm thử / hiệu năng
`cong_cu/claude/test30/equip_p02.js` (13 mốc, 7 phẩm khóa 6–7, 54 vũ khí, nâng mốc giữ hình, tải lại, 0 lỗi). Cùng `stat_s0/s2/s3`, `sect_smoke`. Không tải thêm tài nguyên, không thêm vòng vẽ; chi phí bằng 0 ở trận. 404 ảnh vũ khí/NPC là hậu quả lệnh xóa 06/12, ngoài phạm vi (đã ghi §5).

## 13. Lịch
S4 phối hợp Prompt 07 (Combat Lab), S6 phối hợp Prompt 03, S5 Alpha cân bằng hệ số/hiệu ứng bộ/nội tại boss/chi phí nâng mốc.
