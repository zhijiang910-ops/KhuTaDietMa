# EQUIP_MIGRATION_REPORT.md · Migration cấp trang bị sang 13 mốc P02 (BÁO CÁO ẢNH HƯỞNG, 14/12/2026)
**Trạng thái: CHỈ ĐO LƯỜNG. Chưa có migration chính thức. Save chính không bị đụng.** Quyết định D3 của chủ game: ưu tiên 13 mốc theo P02; lập báo cáo trước; chưa migration.
Công cụ: `cong_cu/claude/test30/eq_mig_report.js` (2000 bộ 8 món ngẫu nhiên, phẩm 0–4, cấp 1–90, cùng hạt giống giữa trước/sau chỉ khác cấp). Dữ liệu thô: số trong bảng dưới. Môi trường headless; **không có save thật của người chơi nên phân bố cấp thật chưa biết** (xem G).

## 1. Hiện trạng runtime (đọc từ code)
- `makeItem(st,tier,lv)`: `lv = itemLv() = G.level` (cấp **trong lượt**, 1…90 liên tục). Test 4000 món: 89 giá trị cấp khác nhau.
- `it.lv` dùng cho **cường độ chỉ số** (`gLvK`: dòng phẳng ×(1+0,05·(lv−1)), dòng % ×(1+0,012·(lv−1)); `lineCap` cho dòng phụ) và hiển thị. **Không dùng để giới hạn việc mặc đồ.**
- **Điều kiện mặc đồ hiện tại = cấp theo PHẨM:** `equip()` chỉ kiểm `heroLv() >= TIER_LV[it.tier]` (Phàm 1, Linh 7, Huyền 14, Địa 22, Thiên 32). Chữ "Yêu cầu Cấp X" trong tooltip cũng lấy theo phẩm.
- Bộ đồ (`GSETS`, tên món): chọn theo **cấp hồ sơ** lúc rơi (`gearSetOf(heroLv())`), không theo `it.lv`.
- Thiết kế P02: 13 mốc `1,15,30,45,60,75,90,105,120,135,150,165,180` (giai đoạn này mở tới 90 ⇒ **7 mốc dùng được: 1,15,30,45,60,75,90**). Mốc giữa (15/45/75/...) là **nâng cấp cấp món**, giữ hình/phẩm/dòng.

## 2. Ba phương án migration
| PA | Làm gì | Ảnh hưởng chỉ số | Rủi ro |
|---|---|---|---|
| **A. Chỉ gán nhãn (khuyến nghị)** | Đồ cũ giữ NGUYÊN chỉ số đã tung (`mainStats/subStats`); thêm trường `lvStat` = cấp cũ (để tooltip/lực chiến đúng) và `itemLevel` = mốc ≤ cấp cũ (floor) chỉ làm **nhãn hiển thị và điều kiện mốc sau này**; `setId/appearanceId/baseLv` suy từ tên bộ + mốc | **0%** (lực chiến, Sinh lực, Công kích giữ y nguyên) | Thấp: chỉ thêm trường, đọc có mặc định, hoàn tác bằng xóa trường |
| B. Snap xuống (floor) | Tính lại cường độ theo mốc ≤ cấp cũ | Lực chiến **−5,4% TB (p5 −11,3%, tệ nhất −15,1%)**; Sinh lực −9,2% TB (p5 −20,9%); Công kích −12,5% TB (p5 −31,3%) | **Nerf toàn bộ đồ cũ**, 92,2% món đổi cấp |
| C. Snap gần nhất | Tính lại theo mốc gần nhất | Lực chiến −0,1% TB nhưng **−8,9%…+8,2%** (p5 −5,6%, p95 +5,2%); Công kích −16,7%…+13,2% (p5/p95) | Món thì mạnh lên món thì yếu đi, khó giải thích với người chơi |
| (D. Snap lên, ceil) | Tính lại theo mốc ≥ cấp cũ | Lực chiến **+5,4% TB (tới +17,8%)**; Sinh lực +9,4%; Công kích +13,3% (p95 +40%) | **Buff trái thiết kế**, vượt cap phẩm |

(Bảng B/C/D lấy từ `eq_mig_report.js`, 2000 bộ; "đổi cấp" = 92,2% vì chỉ 7,8% bộ ngẫu nhiên có cấp trùng đúng mốc.)

**Kết luận:** chỉ PA A đảm bảo "không ảnh hưởng save chính, không đổi chỉ số, không đổi lực chiến". B/C/D thay đổi sức mạnh thật của đồ đang có → phải trình duyệt riêng.

## 3. Điều kiện sử dụng (cần quyết định riêng, D3b)
- Hiện: mặc theo phẩm. P02: có `itemLevel` 13 mốc. Nếu muốn **mặc theo `itemLevel`**: đồ cũ có `it.lv` cao hơn cấp hồ sơ sẽ bị khóa sau migration (chưa đo tỉ lệ vì thiếu save thật). Khuyến nghị: **giữ điều kiện theo phẩm** ở giai đoạn Alpha; `itemLevel` chỉ làm nhãn + ngưỡng nâng mốc (`eqUpgradeLevel`), không khóa mặc.
- Nâng mốc giữa (15/45/75): hàm `eqUpgradeLevel` đã có; chi phí/tăng sức mạnh **chưa chốt** (S5), không bật.

## 4. Save cũ / tương thích
- Mọi trường mới đọc có mặc định (`eqMeta`), không bắt buộc. `gearMigrate` (gv:2, Q38) đã bất biến; **migration mới phải có phiên bản riêng** (đề xuất `eqMigV`), sao lưu trước (3 bản + 1 bản trước migration, đúng Q21), chạy lại không đổi, hoàn tác khi ghi lỗi, test như `stat_s3`.
- Không đụng: cường hóa (`forge`), dòng phụ, `tt` Trấn Tà, đồ đang mặc (`save.eq`), `save.inv`.
- Hợp đồng bất biến cần test: số món, id, `mainStats/subStats`, `forge`, `tier`, `eq` trước = sau; lực chiến trước = sau (PA A).

## 5. Cờ DEV đã nối (đối chứng + rollback)
`?eq=p02` (13/12–14/12): `makeItem` chỉ nhận **13 mốc** (≤ cấp rơi, mốc lớn nhất), gắn `setId/appearanceId/baseLv`; **bật cờ thì `persist()` không ghi** (save chính nguyên vẹn, kể cả `tdst`). Không cờ: hệ cũ như trước. Test `test30/eq_dev_flag.js` ĐẠT: cờ → chỉ {1,15,30,45,60,75,90}, 800/800 món có meta, không ghi save; không cờ → 90 giá trị cấp (hệ cũ). Lưu ý: cờ chỉ ảnh hưởng đồ **mới rơi**; chưa có UI nâng mốc, chưa đổi hiển thị "Yêu cầu Cấp".

## 6. Quy trình đề xuất kích hoạt (sau duyệt)
1. Chủ game duyệt PA A + giữ điều kiện mặc theo phẩm.
2. Viết `eqMigrate()` (PA A) sau cờ DEV; chạy trên **bản sao** save; test bất biến (mục 4).
3. Combat Lab so DPS/HP trước/sau cho 6 phái (đã có baseline `golden_baseline_2026-12-13`).
4. Mở mặc định chỉ khi: 0 thay đổi chỉ số, FPS không đổi, hoàn tác thử thành công.

## 7. Giới hạn
Không có save thật nên phân bố `it.lv` trong kho người chơi chưa biết (trong lượt `G.level` thường thấp hơn 90, nên tỉ lệ đồ cấp cao có thể ít hơn mô phỏng đều 1–90). Số B/C/D vì thế là **cận trên**; PA A không phụ thuộc.
