# GAME_SYSTEM_MASTER — Khử Tà Diệt Ma 驅邪滅魔

**Nguồn kiểm tra:** commit `3cbd3717b661d4d188e1b838afca82f85bb42303` (nhánh `claude/youthful-fermat-6hovsq`, tương đương `main`), ngày 06/12/2026. `game/index.html` = 2.199.340 byte, 12.707 dòng.
**Cách tạo:** các bảng dữ liệu (quái, chiêu, trang bị, cường hóa, thẻ, bí tịch…) được trích **trực tiếp** từ các hằng số trong `game/index.html` bằng cách chạy bản game thật rồi đọc đối tượng, không chép tay. Công thức lấy từ hàm trong code (ghi tên hàm). Tài liệu MD đã đối chiếu: `CLAUDE.md`, `TONG_HOP_TINH_NANG.md`, `TIEN_TRIEN.md`, `MASTER_LOCK.md`, `README.md`, `BAN_GIAO_PHIEN_04-12.md`, `PROMPT_PHIEN_MOI.md`.

**Nhãn trạng thái dùng trong tài liệu:** `ĐÃ TRIỂN KHAI` (có trong code đang chạy) · `ĐANG PHÁT TRIỂN` (có một phần) · `ĐÃ LÊN KẾ HOẠCH` (chỉ có trong tài liệu/lời chủ game, chưa có code) · `CHƯA CÓ` (không tìm thấy ở cả code lẫn tài liệu).

**Quy ước:** mọi số sát thương/hồi chiêu/tỷ lệ của kỹ năng và quái ở bản này đều được `CLAUDE.md` ghi là **TẠM, chưa cân bằng** (chủ game dặn cân bằng làm SAU). Tài liệu này chỉ ghi lại hiện trạng, không đề xuất sửa.

## Mục lục
1. Nhân vật
2. Môn phái
3. Trang bị
4. Hệ thống rơi đồ
5. Quái vật
6. Chiến đấu
7. Vượt ải (Lịch Luyện) và Âm Giới
8. Kinh tế
9. Thần Giáng
10. Hệ thống khác
11. Kỹ thuật
12. Mâu thuẫn giữa tài liệu MD và code
13. Trạng thái tổng hợp từng hệ thống

## 1. Nhân vật
Nguồn: `game/index.html` — `BASE` (dòng ~6517), `recalc()` (~6640), `getComputedCharacterStats()` (~6631), `powerOf()` (~6623), `profNeed()`/`profGain()` (~10307), `LV_MAX/LV_OPEN/TIER_OPEN/TIER_LV` (~11285). Trạng thái: **ĐÃ TRIỂN KHAI**.

### 1.1 Chỉ số gốc (`BASE`) — chung cho mọi môn phái
Mọi môn phái bắt đầu từ cùng một bảng chỉ số gốc; **code không có chỉ số gốc riêng theo môn phái** (môn phái chỉ quyết định vũ khí, bộ chiêu và màu hiệu ứng). Chỉ số thực tế = `BASE` + thẻ tu luyện trong ải (`P.mods`) + trang bị (`equipBonus`) + bí tịch (`bookBonus`) + Trúc Cơ Đan (`save.trucco × 20 hp`).

| Khóa | Ý nghĩa | Giá trị gốc |
|---|---|---|
| hp | Sinh lực tối đa | 100 |
| armor | Hộ giáp (Phòng thủ) | 0 |
| dodge | Né tránh % | 0 |
| speed | Tốc chạy % cộng thêm | 0 |
| regen | Hồi sinh lực | 0 |
| dmgW | Ngoại công (điểm cộng) | 0 |
| dmgM | Nội công/Pháp lực (điểm cộng) | 0 |
| area | Phạm vi chiêu % | 0 |
| aspd | Tốc đánh % | 0 |
| crit | Tỉ lệ bạo kích % | 5 |
| critD | Sát thương bạo kích % | 150 |
| mp | Nội lực tối đa | 100 |
| mpR | Hồi nội lực/giây | 6 |
| rage | Hiệu suất tích Nộ % | 0 |
| xp | Tu vi nhận % | 0 |
| luck | Cơ duyên (may mắn) | 0 |
| cdr | Giảm hồi chiêu % | 0 |
| wDmg | Uy lực vũ khí % | 0 |
| bSpd | Tốc đánh thường % | 0 |
| godDmg | Uy lực Thần Giáng % | 0 |
| godCdr | Giảm hồi Thần Giáng % | 0 |
| refund | Giới hạn hoàn Nộ | 40 |
| openBoost | Tăng chiêu mở Thần Giáng | 0 |
| lifeKill | Hồi máu khi hạ quái | 0 |
| thorns | Phản chấn | 0 |
| dashCdr | Giảm hồi Lướt % | 0 |
| boom | Quái chết nổ (bậc) | 0 |
| pickup | Tầm hút vật phẩm % | 0 |
| acc | Chính xác cộng thêm | 0 |
| apen | Xuyên phòng thủ % | 0 |
| lsteal | Hút huyết % | 0 |
| crRes | Kháng bạo kích % | 0 |
| ccRes | Kháng khống chế % | 0 |
| cpRes | Kháng tà độc % | 0 |

### 1.2 16 chỉ số hiển thị (`getComputedCharacterStats`)
| Chỉ số | Công thức trong code |
|---|---|
| Sinh Lực | `hp` |
| Hồi sinh lực | `regen` |
| Nội Lực | `mp` |
| Hồi nội lực | `mpR` |
| Công Kích | `ATK_BASE(100) + dmgW + dmgM` (Ngoại công và Nội công gộp một chỉ số cho cả 8 phái) |
| Phòng Thủ | điểm = `armor`; % giảm hiển thị = `armor/(armor+15)×100` |
| Chính Xác | `100 + acc` |
| Né Tránh | `min(50, 5 + dodge + (cung/thương: 3))` |
| Tốc Đánh | `100 + aspd` (đòn thường thêm `bSpd`) |
| Tốc Chạy | `100 + speed` |
| Tỉ lệ bạo kích | `crit` |
| Sát thương bạo | `critD` |
| Xuyên Phòng Thủ | `apen` (chỉ áp lên Tinh Anh/Trùm) |
| Giảm Hồi Chiêu | `min(40, cdr)` |
| Hút Huyết | `lsteal` |
| Kháng Bạo Kích | `crRes` |
| Kháng Khống Chế | `min(65, ccRes + (quyền/đao: 10))` |
| Kháng Tà Độc | `min(65, cpRes)` |

Trần: `CS_CAP={eva:50,cdr:40,cc:65,cp:65}`. Trong `recalc()`: `dodge` bị kẹp ≤ 60, `godCdr` ≤ 50.
Trong `recalc()` còn có cộng chỉ số theo nội tại/phái (ví dụ `kiemtam` +12 crit, `thietcot` +8 armor và ×1,2 hp, `phulinh` +25 dmgM, Thiên Cương nội tại Phá Ma Bất Hoại ×1,15 hp và armor, Thần Giáng cộng `armor` của thần tướng).

### 1.3 Cấp, kinh nghiệm, trần cấp
| Thông số | Giá trị | Nguồn |
|---|---|---|
| Trần cấp toàn game `LV_MAX` | 180 | `LV_MAX` (khai báo; không có logic nào khác dùng riêng) |
| Cấp mở ở giai đoạn 1 `LV_OPEN` | 90 (`profGain` dừng ở đây) | `LV_OPEN` |
| Phẩm trang bị mở `TIER_OPEN` | 5 (Phàm, Linh, Huyền, Địa, Thiên) | `TIER_OPEN` |
| Cấp bắt đầu mỗi phẩm `TIER_LV` | 1, 7, 14, 22, 32, 43, 56 (7 phần tử; chỉ 5 phẩm đầu mở) | `TIER_LV` |
| EXP cần để lên cấp L → L+1 (hồ sơ lâu dài) | `round(200 + 60·L + 3·L²)` | `profNeed(lv)` |
| EXP cần để lên cấp TRONG MỘT LƯỢT ải | `round(10 + 7·L + 0,8·L²)` (L = `G.level`, bắt đầu 1) | `xpNeed()` |
| Nguồn EXP hồ sơ | Cuối mỗi ải: `profGain(round(G.xpGain))`; `xpGain` = tổng EXP nhặt (viên `xp`) nhân `(1 + xp%/100)` | `finishWave`, `collect` |
| Mỗi cấp trong lượt | +2 `hp` tối đa (qua `P.mods.hp`), +1 lượt chọn thẻ sau đợt | `collect` |

Ví dụ `profNeed`: Lv1 = 263, Lv10 = 1.100, Lv50 = 10.700, Lv89 = 29.300 (tính từ công thức).

### 1.4 Lực chiến
`powerOf(s, lv)` (chỉ để HIỂN THỊ, không ảnh hưởng chiến đấu — comment trong code):
```
lực chiến = round( hp×2 + armor×30 + dodge×25 + (dmgW+dmgM)×20 + wDmg×20 + crit×30 + (critD−150)×5
                  + aspd×20 + cdr×25 + speed×8 + mp + mpR×15 + area×10 + regen×40 + lifeKill×50 + godDmg×10 + lv×25 ), tối thiểu 0
```
`itemPower(it)` = `powerOf(có món) − powerOf(ô đó trống)` (cùng cấp nhân vật). Hiển thị ở sảnh (`#lbCp`) và trong trận (`#cpv`).

### 1.5 Trúc Cơ Đan (cộng vĩnh viễn)
`TRUCCO={hp:20}`: mỗi viên +20 Sinh lực gốc; giới hạn dùng mở theo số sao Lịch Luyện đã hoàn thành (tối đa 5). Công thức luyện: 2 Tuyết Sâm + 1 Băng Tâm Liên (`RECIPE`).

## 2. Môn phái
Nguồn: `SECTS` (~6423), `SECT_WEAPON`, `SECT_OPEN`, `SECT_HIDDEN`, `WEAPONS` (~5899), `HUMAN_SKILL_KEYS`, `humanSkillCooldown`, `SECT_STATUS.json`.

### 2.1 Danh sách môn phái
| Khóa code | Tên | Vũ khí hiển thị | Khóa kit (`WEAPONS`) | Sở trường | Màu | Trạng thái mở |
|---|---|---|---|---|---|---|
| maoson | Mao Sơn Phái 茅山派 | Kiếm & Phù chú | kiem | Tầm xa, phù chú | Xanh đậm, vàng | Mở |
| tramyeu | Trảm Yêu Ty 斬妖司 | Trọng Đao | dao | Cận chiến, bạo kích | Đỏ, đen, vàng đồng | Mở |
| phucma | Phá Sát Doanh 破煞營 | Trường Thương | truong | Cận chiến, xuyên phá | Đỏ sẫm, đồng | Mở |
| thiencuong | Thiên Cương Môn 天罡門 | Quyền Cước | quyen | Cận chiến, tank | Trắng, đỏ sẫm | Mở |
| huyenlinh | Cửu U Tông 九幽宗 | Hồn Phiên | quat | Độc sư, triệu hồi & hồi phục | Lục u, đen | Mở |
| truyhon | Truy Nguyệt Các 追月閣 | Cung Tiễn | cung | Tầm xa, xạ thủ | Bạc nguyệt, xanh lam | Mở |
| cauhon | Câu Hồn Điện 勾魂殿 | Song Liềm Xích | liem | Cận chiến, tầm xa | Đen huyền, tím điện | ẨN khỏi màn tạo nhân vật (`SECT_HIDDEN`) |
| bachcot | Bạch Cốt Uyên 白骨淵 | Cốt Liêm | cotliem | Cận chiến, phá giáp | Đen tuyền, xương ngà | ẨN khỏi màn tạo nhân vật (`SECT_HIDDEN`) |

`SECT_OPEN` = ["maoson", "thiencuong", "tramyeu", "phucma", "huyenlinh", "truyhon", "cauhon", "bachcot"]. Khóa code giữ tên cũ qua `SECT_ALIAS` (doanhon→tramyeu, phucma→phasat, huyenlinh→cuuu, truyhon→truynguyet). Trạng thái khóa nội dung từng phái: `SECT_STATUS.json` (FINAL_LOCKED: Mao Sơn, Thiên Cương, Trảm Yêu Ty).

### 2.2 Quy tắc chung về chiêu thức
| Mục | Quy tắc trong code |
|---|---|
| Phím | Q, F, C, X (chủ động), V (hộ thể/buff), L hoặc nút Lướt (`HUMAN_SKILL_KEYS`: KeyQ→a0, KeyF→a1, KeyC→a3, KeyX→ult). Đánh thường tự động. |
| Hồi chiêu thực | `cd × (1 − min(40,cdr)/100) × (1 − 0,06 × (cấp chiêu − 1))` — tuyệt kỹ (`ult`) không nhận `cdr` (`humanSkillCooldown`). |
| Hồi giữa 2 đòn thường | `max(def.cd, 0,85) / (1 + aspd/100 + bSpd/100 + …)` (`BASIC_BASE_CD=0,85`). |
| Hệ số cấp chiêu | `lv(l) = 1 + 0,25·(l−1)`; cấp 1–5. |
| Sát thương chiêu (kit cũ) | `power × lv(l) × pw()`. |
| Sát thương chiêu (kit mới, Quyền…) | `qcP(%) × pw()` với `qcP(p)=p/100×QC_ATK`, `QC_ATK=20` → **100% ATK = 20 power**. |
| `pw()` | `(1 + (dmgW+dmgM)/100 + wDmg/100) × (đan Cuồng Huyết ? 1,25 : 1)` + một số nhân đặc thù nội tại (huyetchien, kiemy, Trảm Yêu nội tại 4…). |
| Tiêu hao nội lực | `def.mp` (Mao Sơn nội tại Ngự Phong khi đủ 3 Linh Kiếm: ×0,85). |
| Tu luyện chiêu (Kỹ Năng, mới 05–06/12) | Cấp 1→5 chiêu chủ động/tự động/hộ thể; mở theo Cấp nhân vật `SKC_GATE=[0,1,5,15,25,40]`; giá `SKC_COST={2:{lt:80,tv:0},3:{lt:200,tv:1},4:{lt:420,tv:0},5:{lt:800,tv:3}}` (lt = Linh Thạch, tv = Tín Vật Môn Phái). Cấp 3+ Bá Thể trong lúc thi triển; Cấp 5 thêm −20% sát thương nhận. |


### 2.3 Bộ chiêu chi tiết từng vũ khí (`WEAPONS[kit].kit`)
Các cột: `id` · `kind` (basic = đánh thường, active = chủ động, auto = tự kích hoạt, passive = nội tại, ult = tuyệt kỹ) · `hotkey` · `cd` (giây) · `mp` · `power` (hệ số kit cũ; **kit mới ghi % ATK trong `desc`/`SKD`, không có `power`**) · `range` (px). Mô tả đầy đủ từng chiêu nằm trong `desc` của code; dưới đây chỉ ghi các thông số số học. Chiêu dạng kit mới (Mao Sơn, Thiên Cương, Trảm Yêu, Phá Sát, Cửu U, Truy Nguyệt…) có hệ số % ATK nằm trong chuỗi mô tả và bảng `SKD` (xem 2.4).

#### Kiếm (`kiem`) — phái: maoson — Tầm xa, ngự kiếm, phù chú
| id | Tên | kind | phím | cd | mp | power | tầm | bật sẵn |
|---|---|---|---|---|---|---|---|---|
| k0 | Ngự Kiếm Linh Phù Quyết | basic | — | 0.05 | — | — | 270 |  |
| k1 | Du Long Ngự Kiếm Phù | active | Q | 5.5 | 16 | 16 | 275 |  |
| k2 | Bát Quái Tỏa Ma Trận | active | C | 9.5 | 20 | 28 | 320 |  |
| ms_pas2_chusaphu | Linh Kiếm Cộng Hưởng | passive | — | — | — | — | — | có |
| ms_pas3_nguloi | Ngũ Lôi Dẫn Pháp | passive | — | — | — | — | — |  |
| ms_pas4_nguphong | Ngự Phong Đạo Thể | passive | — | — | — | — | — |  |
| ms_pas5_palm | Ngũ Lôi Chưởng Tâm | passive | — | — | — | — | — | có |
| linhphu | Tam Thanh Linh Phù | passive | — | — | — | — | — | có |
| k6 | Bát Quái Vạn Kiếm Quy Tông | ult | X | 24 | 35 | 8 | 560 |  |
| k3 | Linh Kiếm Hộ Thân | auto | — | 6 | 0 | 0 | 0 |  |
| k_ward | Huyền Thiên Kim Quang Chú | active | V | 15 | 18 | — | 0 |  |
| k_bind | Tam Thanh Định Thân Phù | active | F | 7.5 | 18 | 20 | 310 |  |

#### Đao (`dao`) — phái: tramyeu — Trọng đao, huyết xích cận chiến
| id | Tên | kind | phím | cd | mp | power | tầm | bật sẵn |
|---|---|---|---|---|---|---|---|---|
| d0 | Huyết Đao Khai Cốt | basic | — | 0.05 | — | — | 130 |  |
| d1 | Trảm Yêu Sắc Lệnh | active | Q | 7 | 14 | 16 | 210 |  |
| d2 | Cự Quỷ Thủ | active | F | 20 | 24 | 20 | 260 |  |
| d3 | Huyết Vực Nhị Trảm | active | C | 9 | 18 | 22 | 275 |  |
| d_buff | Thị Huyết Cuồng Y | active | V | 18 | 20 | — | 0 |  |
| ty_pas1 | Đoạt Phách Thực Huyết | passive | — | — | — | — | — | có |
| ty_pas2 | Thiết Tỏa Đoạn Gân | passive | — | — | — | — | — | có |
| ty_pas3 | Liệt Cốt Xé Thịt | passive | — | — | — | — | — |  |
| ty_pas4 | Huyết Nộ Cuồng Chiến | passive | — | — | — | — | — |  |
| ty_pas5 | Song Đao Hợp Kích · Trảm Tuyệt | passive | — | — | — | — | — |  |
| d6 | Huyết Cốt Lao Ngục | ult | X | 24 | 35 | 40 | 300 |  |
| ty_auto | Đoạn Cốt Phi Luân | auto | — | 8 | 0 | 0 | 190 |  |

#### Quyền (`quyen`) — phái: thiencuong — Đỡ Đòn / Khống Chế
| id | Tên | kind | phím | cd | mp | power | tầm | bật sẵn |
|---|---|---|---|---|---|---|---|---|
| y0 | Kim Cang Quyền | basic | — | 0.05 | — | — | 85 |  |
| y1 | Hàng Ma Chưởng | active | Q | 5 | 15 | 32 | 340 |  |
| y2 | Toái Địa Thiên Cước | active | F | 9 | 20 | 42 | 200 |  |
| y3 | Mãnh Hổ Vô Ảnh Cước | active | C | 12 | 22 | 22 | 190 |  |
| y_bell | Kim Cang Hộ Thể | active | V | 14 | 15 | — | 0 |  |
| chusa | Chu Sa Trấn Hồn | passive | — | — | — | — | — | có |
| tc_pas2_thattinh | Thất Tinh Hộ Thể | passive | — | — | — | — | — |  |
| tc_pas3_phamacuong | Phá Ma Bất Hoại | passive | — | — | — | — | — | có |
| tc_pas4_bachho | Bạch Hổ Phản Chấn | passive | — | — | — | — | — |  |
| tc_pas5 | Huyền Vũ Bất Động Giáp | passive | — | — | — | — | — |  |
| tc_auto | Bắc Đẩu Hổ Khiếu | auto | — | 8.5 | 0 | 0 | 210 |  |
| y6 | Quỷ Môn Trấn Ngục Ấn | ult | X | 26 | 35 | 96 | 300 |  |

#### Trường Thương (`truong`) — phái: phucma — Cận chiến, Đà xung phong, tàn ảnh xuyên phá
| id | Tên | kind | phím | cd | mp | power | tầm | bật sẵn |
|---|---|---|---|---|---|---|---|---|
| p0 | Ngân Thương Tam Tuyệt | basic | — | 0.05 | — | — | 160 |  |
| p1 | Bá Vương Xuyên Vân Thương | active | Q | 7 | 16 | 36 | 220 |  |
| p2 | Thiểm Ảnh Xuyên Tâm Thương | active | F | 9 | 18 | 40 | 260 |  |
| p4 | Vạn Thương Liệt Địa | active | C | 10 | 20 | 28 | 250 |  |
| p_buff | Bất Khuất Chiến Kỳ | active | V | 20 | 18 | — | 0 |  |
| ps_pas1 | Phá Quân Đà | passive | — | — | — | — | — | có |
| ps_pas2 | Phá Giáp Thương | passive | — | — | — | — | — | có |
| ps_pas3 | Tàn Ảnh Đột Kích | passive | — | — | — | — | — |  |
| ps_pas4 | Thiết Kỵ Tốc Phong | passive | — | — | — | — | — |  |
| ps_pas5 | Chí Tôn Thương Ảnh | passive | — | — | — | — | — |  |
| ps_auto | Tàn Ảnh Liên Kích | auto | — | 7 | 0 | 0 | 260 |  |
| p6 | Phá Thiên Thiết Kỵ Nhất Kích | ult | X | 22 | 40 | 40 | 320 |  |

#### Vạn Hồn Phiên (`quat`) — phái: huyenlinh — Hồn Hỏa, triệu hồi, Lệ Quỷ Tím
| id | Tên | kind | phím | cd | mp | power | tầm | bật sẵn |
|---|---|---|---|---|---|---|---|---|
| q0 | Cửu U Tam Chiêu | basic | — | 0.05 | — | — | 170 |  |
| q1 | U Minh Quỷ Thủ | active | Q | 6 | 16 | 17 | 320 |  |
| q2 | Khai Phiên Triệu Hồn | active | F | 12 | 20 | 0 | 0 |  |
| q3 | Phong Hồn Ấn | active | C | 9 | 22 | 44 | 320 |  |
| q_ward | Cửu U Hộ Hồn Trận | active | V | 14 | 18 | — | 0 |  |
| cu_pas1 | Hồn Quang Thực Hỏa | passive | — | — | — | — | — | có |
| cu_pas2 | Vạn Hồn Hồi Lưu | passive | — | — | — | — | — | có |
| cu_pas3 | Lệ Quỷ Tím | passive | — | — | — | — | — |  |
| cu_pas4 | Minh Tướng Uy | passive | — | — | — | — | — |  |
| cu_pas5 | Hút Hồn Đoạt Phách | passive | — | — | — | — | — |  |
| cu_auto | Thao Thiết Thôn Phệ | auto | — | 8.5 | 0 | 0 | 220 |  |
| q6 | Vạn Hồn Phiên · Hấp Hồn Trận | ult | X | 24 | 35 | 48 | 320 |  |

#### Ngân Cung (`cung`) — phái: truyhon — Xạ thủ thả diều, Nguyệt Kính khúc xạ
| id | Tên | kind | phím | cd | mp | power | tầm | bật sẵn |
|---|---|---|---|---|---|---|---|---|
| c0 | Lưu Tinh Tam Liên Tiễn | basic | — | 0.05 | — | — | 380 |  |
| c1 | Vạn Tinh Truy Kích | active | Q | 6 | 16 | 10 | 380 |  |
| c2 | Đạp Nguyệt Lập Kính | active | F | 10 | 18 | 9 | 280 |  |
| c3 | Thiên Ngoại Truy Hồn Tiễn | active | C | 8 | 20 | 42 | 520 |  |
| c_buff | Quang Hàn Nguyệt Luân | active | V | 20 | 18 | — | 0 |  |
| tn_pas1 | Viễn Xạ Tinh Quang | passive | — | — | — | — | — | có |
| tn_pas2 | Nguyệt Huyền | passive | — | — | — | — | — | có |
| tn_pas3 | Kính Quang Phân Tiễn | passive | — | — | — | — | — |  |
| tn_pas4 | Thanh Phong Bộ | passive | — | — | — | — | — |  |
| tn_pas5 | Cộng Minh Nguyệt Quang | passive | — | — | — | — | — |  |
| tn_auto | Truy Tung Tiễn | auto | — | 4 | 0 | 0 | 450 |  |
| c6 | Thiên Nguyệt Chiết Tiễn | ult | X | 22 | 40 | 40 | 320 |  |

#### Song Liềm Xích (`liem`) — phái: cauhon — Hai thế: cận chiến song liềm, tầm xa quăng xích liềm
| id | Tên | kind | phím | cd | mp | power | tầm | bật sẵn |
|---|---|---|---|---|---|---|---|---|
| l0 | Song Liềm Khép Xích / Xích Liềm Đổi Vai | basic | — | 0.05 | — | — | 340 |  |
| l1 | Hoán Thế Song Liềm | active | Q | 1.5 | 0 | 0 | 0 |  |
| l2 | Bạo Xích Song Luân / Đoạt Mệnh Câu Hồn | active | F | 7.5 | 20 | 20 | 340 |  |
| l3 | Tử Thần Ảnh Bộ / Cắm Neo Cắt Xích | active | C | 8.5 | 22 | 20 | 340 |  |
| ch_buff | Ám Ảnh Du Hồn | active | V | 26 | 18 | — | 0 |  |
| ch_pas1 | Song Thế Liên Hoàn | passive | — | — | — | — | — | có |
| ch_pas2 | Xích Neo Đổi Vai | passive | — | — | — | — | — | có |
| ch_pas3 | Câu Hồn Đoạt Mệnh | passive | — | — | — | — | — |  |
| ch_pas4 | Tử Thần Vô Thường | passive | — | — | — | — | — |  |
| l6 | Tử Thần Giáng Trảm / Vô Thường Tỏa Hồn Trận | ult | X | 15 | 35 | 40 | 300 |  |

#### Cốt Liêm (`cotliem`) — phái: bachcot — Cận chiến, phá giáp, cộng dồn Toái Cốt
| id | Tên | kind | phím | cd | mp | power | tầm | bật sẵn |
|---|---|---|---|---|---|---|---|---|
| b0 | Cốt Liêm Tam Trảm | basic | — | 0.05 | — | — | 124 |  |
| b1 | Toái Cốt Tiên | active | Q | 6 | 14 | 17 | 300 |  |
| b2 | Cốt Thứ Phá Địa | active | F | 10 | 20 | 22 | 240 |  |
| b3 | Xoáy Cốt Trấn | active | C | 9 | 22 | 24 | 150 |  |
| b_buff | Cốt Giáp | active | V | 22 | 18 | — | 0 |  |
| bc_pas1 | Liệt Cốt | passive | — | — | — | — | — | có |
| bc_pas2 | Hấp Cốt | passive | — | — | — | — | — | có |
| bc_pas3 | Cốt Thể | passive | — | — | — | — | — |  |
| bc_pas4 | Bạo Cốt | passive | — | — | — | — | — |  |
| b6 | U Minh Cốt Liêm | ult | X | 22 | 35 | 40 | 320 |  |

Vũ khí khai báo trong `WEAPONS` nhưng **không thuộc phái nào đang dùng**: `thuong` (Thương), `con` (Côn), `phu` (Phù Chú). (Trạng thái: tồn tại trong code, **không có phái chơi**; CLAUDE.md ghi đây là bộ cũ Thương/Côn/Phù Chú.)

### 2.4 Mô tả chiêu và hệ số % ATK theo `SKD` (bảng thông tin Kỹ Năng)
`SKD[id]` là bảng dữ liệu của màn Kỹ Năng. Cột `d` là các dòng sát thương `[nhãn, %Công, số lần, %Máu tối đa, theo cấp]`; `a` vùng; `n` số mục tiêu; `t` cơ chế. Đây là dữ liệu hiển thị cho người chơi, lấy từ code.

#### Kiếm
| id | Tên | Tóm tắt | Dòng sát thương | Vùng | Mục tiêu | Cơ chế |
|---|---|---|---|---|---|---|
| k0 | Ngự Kiếm Linh Phù Quyết | Từ xa phóng phi kiếm và hoàng phù theo chuỗi A → B; vũ khí +6 mở thêm đòn C. | A · phi kiếm/90/1; B · hoàng phù/100/1; C · vũ khí +6/135/1 | Đạn thẳng, tầm 276 px | Mỗi phát 1 mục tiêu | A, B trúng: hồi 2 Nội lực mỗi phát · C (vũ khí +6) khắc 1 tầng Linh Phù Ấn · Tự đánh kẻ gần nhất trong tầm |
| k1 | Du Long Ngự Kiếm Phù | Phóng kiếm lượn chữ S, cắm xoáy chém tại đích rồi bay về tay. | Bay đi/80/1/0/1; Xoáy tại đích (2 nhịp)/45/2/0/1; Bay về/75/1/0/1 | Đường bay cong 275 px · Xoáy tròn 105 px | Xuyên mọi quái trên đường bay; xoáy trúng mọi quái trong vòng | Nhịp xoáy đầu khắc 1 tầng Linh Phù Ấn · Xoáy gom quái về tâm 30 px · Tung Q gọi Linh Kiếm Hộ Thân · Hồi chiêu chỉ bắt đầu khi dùng Thức 2 hoặc hết 1,6 giây |
| k2 | Bát Quái Tỏa Ma Trận | Khai trận Bát Quái từ xa; lưới hồ quang giật và làm chậm quái trong trận 3,5 giây. | Khai trận/140/1/0/1; Lưới điện (mỗi 0,5 giây)/48/6/0/1; Phi kiếm (mỗi 0,65 giây, ước tính)/45/5/0/1 | Elip 155 × 96 px, đặt cách người tối đa 155 px | Khai trận: mọi quái trong elip · Lưới điện: tối đa 6 quái mỗi nhịp | Khai trận: Choáng 0,5 giây (Tinh Anh 0,25 · Trùm miễn) · Khai trận khắc Linh Phù Ấn · Làm chậm 60% suốt 3,5 giây · Mỗi nhịp lưới điện: tê 0,12 giây |
| ms_pas2_chusaphu | Linh Kiếm Cộng Hưởng | Linh Kiếm chém kẻ đang có ấn mạnh hơn và hồi chiêu nhanh hơn. |  | Theo Linh Kiếm Hộ Thân | Mỗi nhát 1 mục tiêu | Nhát Linh Kiếm trúng kẻ có ấn: +25% sát thương · Giảm ngay 0,4 giây hồi chiêu Q và F |
| ms_pas3_nguloi | Ngũ Lôi Dẫn Pháp | Cứ 4 lần kích nổ ấn, một tia Thiên Lôi giáng xuống kẻ gần nhất. | Thiên Lôi/135/1 | Kẻ địch gần nhất trong 280 px | 1 mục tiêu | Đếm 4 lần kích nổ ấn hoặc 4 nhát Linh Kiếm chí mạng · Xuyên 25% giáp · Tê liệt 0,4 giây |
| ms_pas4_nguphong | Ngự Phong Đạo Thể | Đủ 3 Linh Kiếm bay quanh người thì mạnh hơn và chạy nhanh hơn. |  | Bản thân | Không áp dụng | Điều kiện: đủ 3 thanh Linh Kiếm bay quanh người · Di chuyển để lại vệt gió Thanh Đồng |
| ms_pas5_palm | Ngũ Lôi Chưởng Tâm | Tích tầng Dương Lôi; đủ 5 tầng, đòn thường phóng hồ quang nhảy. | Hồ quang (mỗi kẻ)/70/3 | Nhảy trong 170 px | Tối đa 3 kẻ địch | Kích nổ ấn hoặc tung chiêu chủ động: +1 tầng Dương Lôi (5 giây) · Mỗi tầng +4% tốc đánh, tối đa 5 tầng · Đủ 5 tầng: đòn thường kế tiếp tiêu hết tầng, phóng hồ quang |
| linhphu | Tam Thanh Linh Phù | Khắc Linh Phù Ấn lên địch; kích nổ ấn gây nổ lan và hồi Nội lực. | Nổ ấn (mỗi tầng, tối đa 3)/30/3 | Nổ lan tròn 95 px | Mọi quái trong 95 px | Khắc ấn: đòn C đánh thường, Q, C, nổ F (tối đa 3 tầng, 6 giây) · Kích nổ: Linh Kiếm trúng kẻ đủ 3 tầng, hoặc X trúng kẻ có ấn · Hồi 3 Nội lực mỗi tầng |
| k6 | Bát Quái Vạn Kiếm Quy Tông | Pháp luân Bát Quái bắn phi kiếm theo làn rồi phóng Cự Kiếm xuyên thẳng. | Phi kiếm (6 đợt)/40/6/0/1; Cự Kiếm/320/1/0/1 | Làn phi kiếm 700 px · Cự Kiếm thẳng 780 px | Không giới hạn: xuyên mọi quái, mỗi quái trúng Cự Kiếm 1 lần | Cự Kiếm: đẩy lùi 150, Choáng 0,3 giây · Cự Kiếm kích nổ Linh Phù Ấn của kẻ bị chém · Phi kiếm làm quái khựng nhẹ (tối đa 25 px mỗi lần) · Nội tại 3: tung X gọi 1 tia Thiên Lôi |
| k3 | Linh Kiếm Hộ Thân | Ba thanh Linh Kiếm bay quanh người chém quái chạm phải, hết giờ phóng ra đâm. | Chém khi bay vòng (mỗi nhát)/55/1; Phóng cuối (mỗi thanh)/90/3 | Bay quanh người · phóng tới kẻ gần nhất trong 320 px | 3 thanh; mỗi quái nhận 1 nhát mỗi 0,35 giây | Tự bật mỗi 3 lần kích nổ Linh Phù Ấn, hoặc khi tung Q, V · Chặn đạn của quái thường · Bay 5 giây, hồi nội 6 giây |
| k_ward | Huyền Thiên Kim Quang Chú | Xóa khống chế, dựng khiên Kim Quang và gọi đủ 3 Linh Kiếm. | Nổ sấm khi khiên vỡ/60/1 | Quanh người · nổ khi khiên vỡ | Nổ trúng mọi quái quanh người | 3,5 giây: +25% tốc chạy, +20% né tránh · Gọi đủ 3 Linh Kiếm, +35% tốc chém · Khiên vỡ: đẩy lùi và dán Ấn Bùa · Tự bật khi Máu dưới 35% |
| k_bind | Tam Thanh Định Thân Phù | Ba lá bùa tự đuổi kẻ nguy hiểm nhất phía trước, định thân rồi nổ. | Bùa trúng/60/3/0/1; Nổ Chu Sa Lôi/150/1/0/1 | Quạt 310 px phía trước · Nổ tròn 115 px | Tối đa 3 mục tiêu (bùa dư dồn vào mục tiêu chính); nổ trúng mọi quái trong 115 px | Định Thân 1,3 giây (Tinh Anh 1,1 · Trùm 0,75) · Đòn Mao Sơn đầu tiên trúng kẻ bị Định Thân (hoặc hết giờ) kích nổ bùa · Nổ khắc Linh Phù Ấn lên mọi kẻ trúng · Ưu tiên Trùm, Tinh Anh |

#### Đao
| id | Tên | Tóm tắt | Dòng sát thương | Vùng | Mục tiêu | Cơ chế |
|---|---|---|---|---|---|---|
| d0 | Huyết Đao Khai Cốt | Chuỗi 3 nhát đao, mỗi nhát cộng tầng Chảy Máu. | A · chém ngang/100/1; B · chém ngược/115/1; C · xé thịt/160/1 | Cận chiến: quạt bán kính 130–160 px | Mọi quái trong vùng chém | A, B +1 Chảy Máu · C +2 · B đẩy lùi nhẹ · C khựng 40 ms · Nội tại 5: nhát C gọi tay Cự Quỷ chém phối hợp |
| d1 | Trảm Yêu Sắc Lệnh | Ném lệnh bài Trảm Yêu; nhặt lại để xoay lốc huyết đao. | Nổ lệnh bài/140/1/0/1; Lốc khi nhặt/160/1/0/1 | Ném tối đa 210 px · Nổ tròn 95 px · Lốc tròn 155 px | Mọi quái trong vòng | Nổ: choáng 0,25 giây, +2 Chảy Máu · Lệnh bài cắm 4,5 giây; đi vào 78 px quanh bệ để nhặt · Nhặt: +1 Chảy Máu, hoàn 50% hồi chiêu Q |
| d2 | Cự Quỷ Thủ | Cổng quỷ mở sau vai, tay Cự Quỷ bổ đao vào kẻ gần trong 7 giây. | Nhát bổ mục tiêu chính (≈7 nhát)/110/7/0/1; Kẻ khác trong vùng chém (mỗi nhát)/70/1/0/1 | Quạt ±60°, bán kính 285 px trước mặt | Mọi quái trong quạt | Bổ khi bấm F rồi mỗi 1,10 giây (có quái trong 285 px) · Mỗi nhát +1 Chảy Máu, khựng 35 ms · Kẻ trong 260 px đủ 5 tầng Chảy Máu: lao chém 150% · 7 giây cố định, không kéo dài |
| d3 | Huyết Vực Nhị Trảm | Phóng móc xương quỷ; trúng thì xích giữ kẻ địch và mở Thức 2. | Móc xương/130/1/0/1 | Phóng thẳng 275 px | Kẻ đầu tiên trúng | Choáng 0,4 giây, +2 Chảy Máu · Xích giữ 2,4 giây (Nội tại 2: −25% Giáp) · Trượt: thu về, hồi chiêu chạy ngay |
| d_buff | Thị Huyết Cuồng Y | Cuồng y thị huyết: đánh nhanh hơn, hút máu, bùa đen phản đòn. | Bùa phản (mỗi lá)/60/1 | Vòng lửa dưới chân · bùa bay tới kẻ trong 200 px | 1 mục tiêu mỗi lá | 6 giây · gỡ khống chế, miễn 0,8 giây · Bị đánh cận chiến hoặc chém nhát C: bắn 1 lá bùa (mỗi 0,5 giây), đẩy lùi · Không có khiên, không giảm sát thương |
| ty_pas1 | Đoạt Phách Thực Huyết | Hạ quái hoặc cắt máu Trùm thì hồi máu và đánh nhanh hơn. |  | Bản thân | Không áp dụng | Mỗi quái bị hạ · Mỗi 15% Máu Trùm bị cắt |
| ty_pas2 | Thiết Tỏa Đoạn Gân | Chảy Máu làm chậm; kẻ bị móc hoặc bị nhốt mất giáp. |  | Kẻ địch bị ảnh hưởng | Không giới hạn | Áp dụng suốt thời gian Chảy Máu |
| ty_pas3 | Liệt Cốt Xé Thịt | Chảy Máu nhảy liên tục; đủ 5 tầng thì vỡ động mạch. | Vỡ động mạch (5 tầng)/180/1 | Trên kẻ đủ 5 tầng | 1 mục tiêu | Chảy Máu nhảy mỗi 0,5 giây: 6% Công mỗi tầng · Đủ 5 tầng: vỡ động mạch, xóa tầng · Cự Quỷ Thủ đang hoạt động thì lao tới chém |
| ty_pas4 | Huyết Nộ Cuồng Chiến | Càng mất máu càng mạnh. |  | Bản thân | Không áp dụng | Không giảm sát thương nhận vào · Trong Thị Huyết Cuồng Y: miễn đẩy lùi và khựng |
| ty_pas5 | Song Đao Hợp Kích · Trảm Tuyệt | Đánh cặp cùng tay quỷ và xử trảm kẻ yếu máu. |  | Mọi nhát chém | Không giới hạn | Trong 7 giây Cự Quỷ Thủ: nhát C đánh thường kéo nhát chém phối hợp · Không kéo dài, không giảm hồi chiêu F |
| d6 | Huyết Cốt Lao Ngục | Dựng lao ngục huyết cốt, nhốt quái thường bên trong. |  | Elip 185 × 104 px, tầm đặt 300 px | Giữ mọi quái thường bên trong (Trùm không bị nhốt) | 3,5 giây; Nội tại 2: kẻ bị nhốt −25% Giáp · Bấm X lần nữa (hoặc hết giờ) để giáng Thức 2 · Hồi chiêu bắt đầu sau Thức 2 |
| ty_auto | Đoạn Cốt Phi Luân | Luân đao xương quay quanh người cắt mọi kẻ đến gần. | Luân đao (mỗi 0,4 giây)/58/8 | Quay quanh người bán kính 150 px | Mọi quái trong 190 px | 3,5 giây, hồi 8 giây · Mỗi kẻ đang Chảy Máu bị cắt: hồi 0,5% Máu tối đa |

#### Quyền
| id | Tên | Tóm tắt | Dòng sát thương | Vùng | Mục tiêu | Cơ chế |
|---|---|---|---|---|---|---|
| y0 | Kim Cang Quyền | Song quyền A → B; vũ khí +6 mở đòn C húc gối quét rộng kèm khiên. | A · đấm/50/1; B · đấm/65/1; C · húc gối (vũ khí +6)/130/1/3 | Cận chiến trước mặt · C quét ~200°, bán kính 135 px | A, B: 1 mục tiêu · C: mọi quái trong vùng quét | C khắc Ấn Chu Sa · C tạo Khiên Kim Cang 3% Máu tối đa (cộng dồn 12%, 4 giây) · C quét trúng từ 2 quái: khựng 2 khung |
| y1 | Hàng Ma Chưởng | Đẩy sóng chưởng thẳng trước mặt, xuyên nhiều kẻ và làm chúng suy yếu. | Sóng chưởng/160/1/0/1 | Thẳng ~308 px (560 px/giây × 0,55 giây), rộng ~68 px | Xuyên 5 quái | Choáng 0,35 giây, đẩy lùi · Suy Yếu: quái −20% sát thương 3 giây · Khắc 1 tầng Ấn Chu Sa |
| y2 | Toái Địa Thiên Cước | Bật nhảy giáng gót xuống đất trước mặt, choáng và khiêu khích quái. | Giáng gót/210/1/6/1 | Tròn 150 px tại điểm đáp | Mọi quái trong vòng | Choáng 0,8 giây, đẩy lùi · Khiêu Khích 2,5 giây (trừ Trùm) · Làm Chậm 30% 2 giây · Kích nổ Ấn Chu Sa: Phá Giáp 25% 4 giây, hồi 5% Máu tối đa |
| y3 | Mãnh Hổ Vô Ảnh Cước | Lao vọt áp sát; đụng quái thì nhận khiên và mở Thức 2. |  | Lao thẳng tối đa 225 px | Dừng ở quái đầu tiên chạm phải | Bất tử 0,2 giây khi lao · Đụng quái: hoàn 1,5 giây hồi chiêu · Chỉ khi trúng quái mới mở Thức 2 (2,8 giây) |
| y_bell | Kim Cang Hộ Thể | Chụp Kim Chung: khiên lớn, giảm sát thương và phản đòn. |  | Quanh người, 6 giây | Phản đòn mọi kẻ đánh trúng | Xóa khống chế · giảm 30% sát thương nhận · Miễn đẩy lùi và hất tung · phản 25% sát thương · Hết giờ hoặc khiên vỡ: sóng đẩy lùi nhẹ · Tự bật khi Máu dưới 35% |
| chusa | Chu Sa Trấn Hồn | Khắc Ấn Chu Sa; F, Thức 2 của C và X kích nổ ấn. | Nổ ấn (mỗi tầng, tối đa 3)/35/3 | Trên kẻ bị kích nổ | Mỗi kẻ có ấn | Khắc ấn: Q, đòn C đánh thường, Bạch Hổ Phản Chấn (tối đa 3 tầng, 6 giây) · Nổ ấn: hồi Nội lực, Thiêu Đốt · Kích nổ bằng F hoặc C Thức 2: hồi 4% Máu, làm mới Khiên |
| tc_pas2_thattinh | Thất Tinh Hộ Thể | Chịu đòn hoặc đánh trúng đủ số lần thì vòng Bắc Đẩu lóe sáng. |  | Dưới chân | Không áp dụng | Cứ 5 đòn phải nhận · hoặc 4 đòn đánh thường trúng |
| tc_pas3_phamacuong | Phá Ma Bất Hoại | Thân thể bất hoại: thêm Máu và Giáp. |  | Bản thân | Không áp dụng | Đòn C đánh thường, F, C Thức 2 và X cộng thêm sát thương theo Máu tối đa |
| tc_pas4_bachho | Bạch Hổ Phản Chấn | Đang có khiên mà bị đánh, Bạch Hổ cào phản đòn quanh người. | Vuốt Bạch Hổ/80/1/3 | Tròn 110 px quanh người | Mọi quái trong vòng | Điều kiện: đang có Khiên hoặc Kim Cang Hộ Thể · Hồi nội 0,8 giây · Khắc Ấn Chu Sa lên kẻ vừa đánh |
| tc_pas5 | Huyền Vũ Bất Động Giáp | Mọi khiên dày hơn; có khiên thì đứng vững và bung sóng phản chấn. | Sóng phản chấn (+15% Khiên hiện tại)/65/1 | Tròn 145 px quanh người | Mọi quái trong vòng | Mọi Khiên nhận được +20% · Có Khiên: miễn đẩy lùi hoàn toàn · Bị đánh: bung sóng (hồi 1,2 giây) |
| tc_auto | Bắc Đẩu Hổ Khiếu | Hổ gầm Bắc Đẩu: sóng vàng lan quanh người, kéo quái vào và nhận khiên. | Hổ Khiếu/120/1/6 | Vòng lan 90 → 220 px quanh người | Mọi quái trong vòng | Quái thường: kéo vào 35 px, Choáng 0,6 giây, khiêu khích · Tinh Anh, Trùm: chậm 20% tốc chạy và tốc đánh 2,5 giây · Tự bật khi có quái trong 210 px (hồi 8,5 giây) |
| y6 | Quỷ Môn Trấn Ngục Ấn | Hút gom tà ma rồi giáng cự chưởng trấn sập, để lại Vùng Trấn Áp. | Cự chưởng/480/1/12/1 | Hút gom tròn 220 px · Chưởng sập tròn 165 px | Không giới hạn (mọi quái trong hố) | Choáng 0,8 giây · quái dưới 30% Máu chịu thêm 30% · Kích nổ Ấn Chu Sa trong 165 px · Vùng Trấn Áp 4 giây: quái chậm 25% tốc chạy, tốc đánh · Đứng trong vùng: hồi 2% Máu tối đa mỗi giây |

#### Trường Thương
| id | Tên | Tóm tắt | Dòng sát thương | Vùng | Mục tiêu | Cơ chế |
|---|---|---|---|---|---|---|
| p0 | Ngân Thương Tam Tuyệt | Chuỗi ba đòn thương: quét, đâm, đâm xuyên; mỗi nhịp tích Đà. | A · quét/95/1; B · đâm/110/1; C · đâm xuyên/155/1 | Cận chiến trước mặt | A quét nhiều quái · B, C đâm thẳng | Mỗi nhịp trúng +10 Đà · Nội tại 2: nhịp C −22% giáp 4 giây |
| p1 | Bá Vương Xuyên Vân Thương | Nổ siêu âm rồi lao thẳng cùng rồng thương. | Lao thương/230/1/0/1 | Lao thẳng 220 px | Mọi kẻ trên đường | Bất tử 0,22 giây khi lao · Phá giáp (Nội tại 2), để lại tàn ảnh (Nội tại 3) · Giảm 1 giây hồi Auto 2 |
| p2 | Thiểm Ảnh Xuyên Tâm Thương | Chớp biến mất, đâm xuyên một đường rồi hiện ra ở cuối. | Đâm xuyên/285/1/0/1; Vòng chấn cuối đường/75/1/0/1 | Đường đâm 260 px · Vòng chấn tròn 110 px | Mọi kẻ trên đường và trong vòng | Xuyên 30% giáp · Để lại tàn ảnh (Nội tại 3) |
| p4 | Vạn Thương Liệt Địa | Xé đất rồi phóng 6 đợt mưa thương dọc đường. | Mưa thương (mỗi đợt)/55/6/0/1 | Dọc đường dài 250 px | Mọi kẻ trong đường | 6 đợt liên tiếp · Mỗi đợt trúng +Đà |
| p_buff | Bất Khuất Chiến Kỳ | Cắm chiến kỳ: đánh nhanh, chạy nhanh, cứng cáp hơn. |  | Bản thân, 6 giây | Không áp dụng | Gỡ khống chế · Miễn đẩy lùi |
| ps_pas1 | Phá Quân Đà | Tích Đà khi chạy và đánh; đủ 100 Đà thì đòn kế bùng mạnh. |  | Bản thân | Không áp dụng | Chạy +6 Đà/giây · Đòn thường trúng +10 · chiêu trúng +15 |
| ps_pas2 | Phá Giáp Thương | Đòn mạnh phá giáp mục tiêu. |  | Mục tiêu trúng đòn | Mỗi kẻ trúng | Kích hoạt khi nhịp C đánh thường, Q, F trúng |
| ps_pas3 | Tàn Ảnh Đột Kích | Lướt và chiêu để lại tàn ảnh tự đâm. | Tàn ảnh đâm/70/1 | Tại chỗ để lại tàn ảnh | Kẻ trước tàn ảnh | Lướt, Q, F để lại 1 tàn ảnh · 0,15 giây sau đâm · Hồi 1,5 giây |
| ps_pas4 | Thiết Kỵ Tốc Phong | Tốc chạy cộng thêm chuyển thành sức công. |  | Bản thân | Không áp dụng | Không giảm sát thương nhận |
| ps_pas5 | Chí Tôn Thương Ảnh | Đủ 4 tàn ảnh thì phóng sóng Chí Tôn. | Sóng Chí Tôn/90/1 | Phía trước | Mọi kẻ trên đường sóng | Mỗi 4 tàn ảnh · Chiêu kế +30% bạo kích, −1,5 giây hồi Lướt · Hồi 5 giây |
| ps_auto | Tàn Ảnh Liên Kích | Hai tàn ảnh lao chéo xuyên kẻ gần nhất. | Tàn ảnh lao chéo/85/2 | Hai đường chéo xuyên kẻ gần nhất | Mọi kẻ trên 2 đường | Chém chữ thập tại giao điểm · Hồi 7 giây |
| p6 | Phá Thiên Thiết Kỵ Nhất Kích | Mở lãnh địa thiết kỵ: rồng thương xuyên liên tục rồi bùng nổ. | Rồng thương (9 lượt)/70/9/0/1; Quét vòng/140/1/0/1; Bùng nổ/280/1/0/1 | Lãnh địa tròn 200 px tại điểm chọn | Mọi kẻ trong lãnh địa | Bùng nổ: Choáng 0,6 giây |

#### Vạn Hồn Phiên
| id | Tên | Tóm tắt | Dòng sát thương | Vùng | Mục tiêu | Cơ chế |
|---|---|---|---|---|---|---|
| q0 | Cửu U Tam Chiêu | Ba nhịp quét phiên; nhịp C Thao Thiết cắn rơi Hồn Quang. | A · quét phiên/95/1; B · quét ngược/110/1; C · Thao Thiết cắn/150/1 | Cận chiến quạt trước mặt | Mọi quái trong vùng quét | Lệ Quỷ Tím: nhịp C 195% · Nhịp C trúng rơi 1 Hồn Quang |
| q1 | U Minh Quỷ Thủ | Quỷ thủ trồi lên một vùng, cào liên tục và làm chậm. | Quỷ thủ (mỗi 0,5 giây)/40/7/0/1 | Vùng tròn 125 px, tầm đặt 320 px | Mọi quái trong vùng | 3,5 giây · làm chậm 35% · Lệ Quỷ Tím: trói chân 1 giây |
| q2 | Khai Phiên Triệu Hồn | Triệu Minh Tướng chiến đấu cạnh bạn 8 giây. | Minh Tướng chém (mỗi giây)/90/8/0/1 | Chém diện rộng 90 px quanh mục tiêu | Mọi quái trong 90 px | Khi triệu rơi 3 Hồn Quang · Lệ Quỷ Tím: Minh Tướng to hơn, +22% sát thương |
| q3 | Phong Hồn Ấn | Hạ ấn hồn tại điểm chọn, nổ sau một nhịp. | Ấn hồn nổ/220/1/0/1 | Tròn 140 px tại điểm chọn (Lệ Quỷ Tím: 195 px) | Mọi quái trong vòng | Nổ sau 0,35 giây · Rơi Hồn Quang theo số kẻ trúng (tối đa 3) · Lệ Quỷ Tím: hút quái vào tâm |
| q_ward | Cửu U Hộ Hồn Trận | Mở hộ hồn trận: hồi máu liên tục và giảm sát thương. |  | Quanh người, 6 giây | Không áp dụng | Xóa khống chế · −15% sát thương nhận |
| cu_pas1 | Hồn Quang Thực Hỏa | Hồn Quang tự bay về, tích Hồn Hỏa và hồi máu. |  | Hút trong 180 px | Không áp dụng | Hồi nội 0,5 giây |
| cu_pas2 | Vạn Hồn Hồi Lưu | Mỗi Hồn Quang giảm hồi chiêu. |  | Bản thân | Không áp dụng | Tối đa 1,5 giây mỗi đợt |
| cu_pas3 | Lệ Quỷ Tím | Đủ 100 Hồn Hỏa thì hóa Lệ Quỷ Tím. |  | Bản thân | Không áp dụng | Hết giờ Hồn Hỏa về 0 |
| cu_pas4 | Minh Tướng Uy | Vật triệu hồi đánh nhanh và xuyên giáp. |  | Minh Tướng và vật triệu hồi | Không áp dụng | Áp dụng mọi vật triệu hồi |
| cu_pas5 | Hút Hồn Đoạt Phách | Trong Lệ Quỷ Tím hoặc vùng X: rút máu Trùm, hạ quái nổ hồn. | Nổ hồn khi hạ quái/95/1 | Quanh xác quái | Mọi quái quanh xác | Đánh Trùm rút thêm 2% Máu hiện tại (tối đa 120% Công, hồi 1 giây) |
| cu_auto | Thao Thiết Thôn Phệ | Thao Thiết cắn xuống chỗ đông quái nhất. | Thao Thiết cắn/175/1 | Tròn 120 px tại chỗ đông quái | Mọi quái trong 120 px | Kéo nhẹ quái vào · Rơi 2 Hồn Quang |
| q6 | Vạn Hồn Phiên · Hấp Hồn Trận | Cắm Vạn Hồn Phiên khổng lồ, hút hồn mọi quái trong vùng. | Hút hồn (mỗi 0,5 giây)/35/10/0/1 | Tròn 240 px, tầm đặt 320 px | Mọi quái trong vùng | 5 giây · Mỗi giây sóng Cam Lộ hút quái vào 20 px, rơi 1 Hồn Quang · Đứng trong vùng: hồi 2% Máu mỗi giây |

#### Ngân Cung
| id | Tên | Tóm tắt | Dòng sát thương | Vùng | Mục tiêu | Cơ chế |
|---|---|---|---|---|---|---|
| c0 | Lưu Tinh Tam Liên Tiễn | Chuỗi ba phát tên: đơn, đôi, xuyên. | A · 1 mũi/100/1; B · 2 mũi/68/2; C · tên xuyên/150/1 | Tầm bắn 380 px | A, B: 1 mục tiêu mỗi mũi · C xuyên 3 | Tên bay càng xa càng mạnh (Nội tại 1, tối đa +30%) |
| c1 | Vạn Tinh Truy Kích | Bắn quạt bảy mũi tên phía trước. | Mỗi mũi/52/7/0/1 | Quạt 56° phía trước | 7 mũi, mỗi mũi xuyên 2 | Mũi qua Nguyệt Kính được khúc xạ |
| c2 | Đạp Nguyệt Lập Kính | Dựng Nguyệt Kính: tên bay qua kính mạnh hơn và tách mũi. | Mũi tách (mỗi mũi)/60/2 | Kính tại điểm chọn (tối đa 280 px) | Mọi tên bay qua kính | Kính giữ 6 giây · Nội tại 3: tách thêm 1 mũi truy dấu 50% |
| c3 | Thiên Ngoại Truy Hồn Tiễn | Bắn tia xuyên tâm thẳng một đường dài. | Tia xuyên tâm/210/1/0/1 | Tia thẳng 520 px | Không giới hạn (xuyên vô hạn) | Xuyên 30% giáp · Lệch kính dưới 18°: tự nắn vào Nguyệt Kính |
| c_buff | Quang Hàn Nguyệt Luân | Áo choàng nguyệt quang: bắn nhanh, chạy nhanh, tự bắn. | Tự bắn (mỗi 0,6 giây)/65/9 | Bản thân | Tự bắn kẻ gần nhất | Gỡ khống chế, đẩy quái sát người ra |
| tn_pas1 | Viễn Xạ Tinh Quang | Tên bay càng xa càng mạnh. |  | Mọi mũi tên | Không áp dụng | Tăng dần theo quãng bay |
| tn_pas2 | Nguyệt Huyền | Lướt xong, đòn thường kế tiếp nảy thêm. |  | Đòn thường kế tiếp | Thêm 2 mục tiêu | Kích hoạt sau mỗi lần Lướt |
| tn_pas3 | Kính Quang Phân Tiễn | Tên khúc xạ qua kính tách thêm mũi truy dấu. |  | Tại Nguyệt Kính | 1 mũi thêm | Áp dụng mọi tên qua kính |
| tn_pas4 | Thanh Phong Bộ | Lướt xong đánh nhanh hơn. |  | Bản thân | Không áp dụng | Kích hoạt sau mỗi lần Lướt |
| tn_pas5 | Cộng Minh Nguyệt Quang | Tên nảy hoặc khúc xạ đủ số lần thì cộng minh. |  | Bản thân | Không áp dụng | Mỗi 6 lần tên nảy hoặc khúc xạ · Hồi 8 giây |
| tn_auto | Truy Tung Tiễn | Cứ 8 phát bắn, tự phóng 3 mũi tên truy dấu. | Mũi truy dấu/75/3 | Kẻ trong 450 px | 3 mũi | Không tự kích lại chính nó |
| c6 | Thiên Nguyệt Chiết Tiễn | Rải 5 Nguyệt Kính; tên chính nảy qua từng kính rồi bắn cú cuối. | Mũi tách (2 mỗi kính)/45/10/0/1; Cú cuối/350/1/0/1 | 5 Nguyệt Kính quanh điểm chọn | Tên chính nảy qua 5 kính | Cú cuối xuyên 60% giáp · 2,5 giây, vẫn di chuyển được |

#### Thân pháp Lướt (theo vũ khí)
| khóa | Tóm tắt | Cơ chế |
|---|---|---|
| __dash_kiem | Lướt đi, để lại hình nhân thế mạng nổ tại chỗ cũ. | Bất tử trong lúc lướt · Hình nhân đứng 0,6 giây rồi nổ, đẩy lùi · Giữ nút để ngắm hướng lướt |
| __dash_quyen | Đạp đất lướt đi, để lại bùa nổ làm chậm tại chỗ cũ. | Làm Chậm 35% 1,5 giây · Khắc Ấn Chu Sa · Giảm 25% sát thương nhận 0,5 giây |
| __dash_dao | Lướt xuyên qua kẻ địch, làm mới vết Chảy Máu. | Xuyên kẻ đang Chảy Máu: làm mới vết máu · Có kẻ bị xuyên: hoàn 25% hồi Lướt |
| __dash_truong | Lướt để lại tàn ảnh và gọi Auto 2. | Kích hoạt tàn ảnh và Tàn Ảnh Liên Kích |
| __dash_quat | Lướt bóng hồn đi theo hướng chọn. | Giữ nút để ngắm hướng lướt |
| __dash_cung | Lướt đi và tự bắn một mũi truy dấu. | Nội tại 2: đòn thường kế nảy 2 lần · Nội tại 4: +20% tốc đánh 2 giây |

Hồi chiêu Lướt cơ bản theo vũ khí (`dashBase`): quạt 4 s, cốt liêm 3,2 s, đao 3,5 s, quyền 2,5 s, kiếm 2,5 s, vũ khí khác 1,4 s; nhân `(1 − dashCdr/100)`. Thời gian lướt 0,17 s (Mao Sơn 0,09 s).

Thứ tự nội tại hiển thị (`PAS_ORD`): {"quyen": ["tc_pas3_phamacuong", "chusa", "tc_pas2_thattinh", "tc_pas4_bachho", "tc_pas5"], "kiem": ["linhphu", "ms_pas2_chusaphu", "ms_pas3_nguloi", "ms_pas4_nguphong", "ms_pas5_palm"], "dao": ["ty_pas1", "ty_pas2", "ty_pas3", "ty_pas4", "ty_pas5"], "truong": ["ps_pas1", "ps_pas2", "ps_pas3", "ps_pas4", "ps_pas5"], "quat": ["cu_pas1", "cu_pas2", "cu_pas3", "cu_pas4", "cu_pas5"], "cung": ["tn_pas1", "tn_pas2", "tn_pas3", "tn_pas4", "tn_pas5"]}

## 3. Trang bị
Nguồn: `SLOTS`, `GEAR_SLOTS`, `GSETS`, `GSLOT`, `GRAR`, `GMAIN`, `GSUB`, `GSUBC`, `GLEG`, `gearRoll`, `makeItem` (~11283–11375), `FORGE_*` (~11376+), `forgeItem`, `reforgeItem`. Trạng thái: **ĐÃ TRIỂN KHAI** (hệ 16 chỉ số, gv=2).

### 3.1 Ô trang bị
| Khóa ô | Tên | Chỉ số gốc cũ `SLOTS.base` |
|---|---|---|
| vk | Vũ Khí | [["dmgW", 6], ["dmgM", 6]] |
| ao | Áo | [["hp", 16], ["armor", 2]] |
| phu | Hộ phù | [["cdr", 3], ["mpR", 1]] |
| hai | Giày | [["speed", 4], ["dodge", 1.5]] |
| nhan | Nhẫn | [["critD", 8]] |
| boi | Ngọc bội | [["critD", 12], ["mpR", 0.8]] |
| non | Nón | [["hp", 6], ["armor", 1.5]] |
| tay | Đai lưng | [["hp", 8], ["armor", 1]] |

`GEAR_SLOTS` = ['vk', 'ao', 'hai', 'phu', 'nhan', 'boi', 'non', 'tay'] → **8 ô trong code** (Vũ khí, Áo, Giày, Hộ phù, Nhẫn, Ngọc bội, Nón, Đai lưng). `LEGACY_SLOT` = {}. Giao diện Hành Nang hiển thị lưới 4×2. (Mâu thuẫn với tài liệu: xem mục 12.)
Ô thứ 9+: **CHƯA CÓ**. Khảm ngọc (gem socket): **CHƯA CÓ** — không tìm thấy trong code lẫn tài liệu.

### 3.2 Phẩm (rarity) và thứ tự
| Thứ tự | Tên (code `GRAR`) | Màu | Số dòng phụ | Hệ số `m` | Cấp tối thiểu để mặc (`TIER_LV`) | Giá phân giải `TIERS.v` |
|---|---|---|---|---|---|---|
| 0 | Phàm Phẩm | #D0D0D0 | 0 | 1 | 1 | 1 |
| 1 | Linh Phẩm | #62E28A | 1 | 1.12 | 7 | 3 |
| 2 | Huyền Phẩm | #60BCFC | 2 | 1.25 | 14 | 8 |
| 3 | Địa Phẩm | #C684FF | 3 | 1.42 | 22 | 20 |
| 4 | Thiên Phẩm | #FFA848 | 4 | 1.65 | 32 | 50 |

`TIERS` còn 2 phẩm KHÓA (`TIER_OPEN=5`): Thánh phẩm (`m`=7, v=120), Hỗn Độn (`m`=10, v=300) — ĐÃ LÊN KẾ HOẠCH/khóa, không rơi. Thiên Phẩm có thêm 1 đặc hiệu ngẫu nhiên (`GLEG`).

Đặc hiệu Thiên Phẩm (`GLEG`):
- `critMp`: Đòn bạo kích hồi 3 Nội Lực [CD 2s]
- `lowShield`: Sinh Lực dưới 30%: nhận khiên 15% Sinh Lực tối đa trong 5 giây [CD 20s]
- `sealDmg`: +15% sát thương kích nổ ấn

### 3.3 Phân bố cấp và bộ trang bị (`GSETS`)
| Chỉ số bộ | Mã | Tên | Cấp mở (`lv`) |
|---|---|---|---|
| 0 | hanh-gia | Hành Giả | 1 |
| 1 | huyet-sa | Huyết Sa | 30 |
| 2 | han-thiet | Hàn Thiết | 60 |
| 3 | hac-vu | Hắc Vũ | 90 |
| 4 | vong-xuyen | Vong Xuyên | 120 |
| 5 | bach-cot | Bạch Cốt | 150 |
| 6 | diem-la | Diêm La | 180 |

Tên món = `<Tên bộ> <hậu tố>`: Bào (áo), Ngoa (giày), Yêu Đai (đai lưng), Hộ Phù, Giới (nhẫn), Ngọc Bội, Quan (nón). Riêng: bộ Huyết Sa áo tên `Huyền Giáp`, bộ Hàn Thiết áo tên `Bát Quái Bào`. Vũ khí: `SLOTS.vk.names` = Thanh Phong Kiếm, Hàn Thiết Kiếm, Long Tuyền Kiếm, Tử Điện Kiếm, Trảm Yêu Kiếm, Thái A Kiếm.
Chọn bộ khi rơi (`gearSetOf(heroLv())`): a = bộ cao nhất có `lv ≤ cấp hồ sơ`; **50% bộ a, 30% bộ a−1, 20% bộ a−2** (kẹp ≥ 0). Phẩm bị kẹp `min(phẩm, tierOfLv(cấp hồ sơ), 4)`.
Cấp của món (`it.lv`) = `itemLv()` = `max(1, G.level)` (cấp TRONG LƯỢT ải đang chơi), hoặc `max(1, cấp hồ sơ)` nếu không có lượt; rương Âm Giới truyền `G.level + rand(0..9)`.

### 3.4 Dòng chính / dòng phụ và giá trị
Giá trị mỗi dòng = `trần(Cấp 1, Phàm) × hệ số phẩm m × hệ số cấp × U`, với `U = 0,8 + 0,2·rand()` (tức 80–100% trần); làm tròn: số lẻ 1 chữ số hoặc nguyên (`gRound`). Hệ số cấp `gLvK`: chỉ số phẳng (atk, maxHp, def, hpRegen, maxMp, mpRegen) `1 + 0,05(lv−1)`; chỉ số phần trăm `1 + 0,012(lv−1)`.

**Dòng chính theo ô (`GMAIN`, trần ở Cấp 1 Phàm):** mỗi phần tử ngoài là một "kiểu" (Nhẫn/Ngọc bội: 50/50 chọn kiểu):
| Ô | Kiểu 0 | Kiểu 1 |
|---|---|---|
| vk | [["atk", 8]] | — |
| ao | [["maxHp", 30], ["def", 3]] | — |
| hai | [["mspeedPct", 5]] | — |
| nhan | [["atk", 5]] | [["critRate", 3]] |
| phu | [["cdr", 2.5], ["mpRegen", 0.6]] | — |
| non | [["maxHp", 18], ["def", 2]] | — |
| tay | [["maxHp", 22], ["hpRegen", 0.4]] | — |
| boi | [["maxMp", 20], ["mpRegen", 1]] | [["maxHp", 24]] |

**Bể dòng phụ theo ô (`GSUB`; lấy KHÔNG LẶP, bỏ khóa trùng dòng chính; số dòng = `sub` của phẩm):**
| Ô | Bể dòng phụ |
|---|---|
| vk | critRate, critDmg, armorPen, aspdPct, accuracy, lifesteal |
| ao | hpRegen, def, critResist, ccResist, cursePoisonResist |
| hai | evasion, aspdPct, ccResist, cdr, maxHp, def |
| nhan | critRate, critDmg, armorPen, accuracy, lifesteal, aspdPct |
| boi | cdr, maxMp, cursePoisonResist, ccResist, critResist, lifesteal |
| phu | cdr, mpRegen, maxMp, critResist, ccResist, cursePoisonResist, maxHp |
| non | def, maxHp, critResist, ccResist, cursePoisonResist, hpRegen |
| tay | hpRegen, def, maxHp, ccResist, critResist, aspdPct |

**Trần dòng phụ Cấp 1 Phàm (`GSUBC`):** critRate 2.5, critDmg 10, armorPen 3, aspdPct 3, accuracy 3, lifesteal 1.5, hpRegen 0.6, maxHp 18, def 2, critResist 4, ccResist 4, cursePoisonResist 5, evasion 2, cdr 2.5, maxMp 12, mpRegen 0.5

Ví dụ tính (từ công thức): Áo Thiên Phẩm Cấp 50: maxHp = 30 × 1,65 × (1+0,05×49) × [0,8..1,0] = 136,6–170,8 (dòng chính `maxHp 30`, `def 3`).

### 3.5 Cường hóa (`forgeItem`)
| Mốc muốn lên | Thành công % | Giữ cấp % | Rớt 1 cấp % | Hư hỏng % | Huyền Thiết (`FORGE_COST`) | Đồng Tệ (`FORGE_COIN`) | Linh Hồn (`forgeSoulNeed`) | Bùa hộ khí (`forgeWardNeed`, tùy chọn) |
|---|---|---|---|---|---|---|---|---|
| +0 → +1 | 100 | 0 | 0 | 0 | 1 | 15 | 0 | 0 |
| +1 → +2 | 100 | 0 | 0 | 0 | 1 | 25 | 0 | 0 |
| +2 → +3 | 80 | 20 | 0 | 0 | 2 | 40 | 0 | 0 |
| +3 → +4 | 80 | 20 | 0 | 0 | 2 | 60 | 0 | 0 |
| +4 → +5 | 50 | 40 | 10 | 0 | 3 | 90 | 0 | 1 |
| +5 → +6 | 50 | 40 | 10 | 0 | 3 | 130 | 2 | 1 |
| +6 → +7 | 20 | 60 | 20 | 0 | 4 | 180 | 0 | 1 |
| +7 → +8 | 20 | 54 | 20 | 6 | 5 | 250 | 0 | 2 |
| +8 → +9 | 8 | 56 | 25 | 11 | 6 | 340 | 5 | 2 |
| +9 → +10 | 6 | 54 | 26 | 14 | 8 | 460 | 0 | 2 |
| +10 → +11 | 5 | 52 | 27 | 16 | 10 | 600 | 0 | 2 |
| +11 → +12 | 4 | 50 | 28 | 18 | 12 | 800 | 0 | 2 |

`FORGE_MAX`=12, **`FORGE_OPEN`=9** (chỉ cường hóa tới +9; +10…+12 KHÓA). Sửa món hỏng: 3 Huyền Thiết + 40 Đồng Tệ, đưa về +0. Mỗi cấp tăng **4% dòng chính** (`forgeBaseFactor = 1 + 0,04·cấp`). Bùa hộ khí dùng `save.ngoctt` (Ngọc Trấn Tà): khi thất bại ở rớt/hỏng thì giữ nguyên cấp.
Mốc thưởng +3/+6/+9 (`FORGE_MILESTONES`, `FORGE_PERKS`, lấy mốc cao nhất đạt được, `rank = min(3, floor(cấp/3))`):
| Ô | Chỉ số | +3 | +6 | +9 |
|---|---|---|---|---|
| ao | hp | 4 | 6 | 8 |
| hai | dashCdr | 3 | 4.5 | 6 |
| phu | mpR | 0.25 | 0.375 | 0.5 |
| nhan | crit | 1 | 1.5 | 2 |
| boi | crit | 1 | 1.5 | 2 |
| non | armor | 0.5 | 0.75 | 1 |
| tay | hp | 3 | 4.5 | 6 |
| gantay | bSpd | 2 | 3 | 4 |

Vũ khí: +3 đòn thường bỏ qua 5% giáp (`SWORD_FORGE_PIERCE`), +6 mở đòn C, +9 thêm hiệu ứng (kiếm).

### 3.6 Tẩy luyện (reforge dòng phụ, `reforgeItem`)
Tung lại **toàn bộ dòng phụ** (giữ dòng chính và kiểu chính). Phàm Phẩm không có dòng phụ nên không tẩy được. Chi phí: `1 + floor(phẩm/2)` Huyền Thiết và `25 + 25×phẩm` Đồng Tệ.

### 3.7 Khảm ngọc, hợp nhất
- Khảm ngọc: **CHƯA CÓ**.
- **Hợp Nhất trang bị (`ĐÃ TRIỂN KHAI`, Luyện Khí → Ngũ Quỷ Trận):** đặt đúng **5** món chưa mặc và chưa cường hóa (+0) → nhận **1 món mới** phẩm `min(TIER_OPEN−1, phẩmTrungBình+1)` với `phẩmTrungBình = floor(tổng phẩm 5 món / 5)`; nếu cả 5 là Vũ khí thì ra Vũ khí, ngược lại ô ngẫu nhiên; cấp món mới = cấp hồ sơ. Phí: `30 + 25 × phẩmTrungBình` Đồng Tệ + 1 Huyền Thiết. Có chế độ hợp nhất Bí Tịch (`fuseCat=book`, có thêm phí Linh Hồn `feeHon`; công thức bí tịch chi tiết nằm trong `renderLVK`, không chép ở đây).
- Bộ trang bị (set bonus): đếm số món cùng bộ trong 6 ô (`itemSetHTML`), mốc hiệu ứng 4 và 6 món hiện ghi **"Sắp mở"** (`SETB` chưa có số) — **ĐÃ LÊN KẾ HOẠCH**, chưa áp chỉ số.

## 4. Hệ thống rơi đồ
Nguồn: `kill()`, `dropOrb`, `collect`, `hitBrk`, `chestRoll`, `CHEST_T`, `openAmLoot`, `routeStageTick`, `rollTier`, `chestTier`, `brkTier`, `gainBook`, `ltDrop`, `coinDrop`, `soulDrop`. **Không tìm thấy cơ chế bảo底 (pity) nào trong code.** Quái thường, Tinh Anh và Trùm **không rơi trang bị trực tiếp**; trang bị đến từ thùng/rương/Âm Giới/cửa hàng.

### 4.1 Trọng số phẩm của các hàm tung
| Hàm | Công thức trọng số 7 phẩm (sau đó kẹp ≤ phẩm 4) |
|---|---|
| `rollTier(st, boss)` | `[60,28,9,2.5,0.4,0.08,0.02]_i × (1+0,55·(st−1))^i`; trùm/`boss` và st≥2: phẩm 0 = 0 |
| `chestTier(L)` | `[100,30,8,2,0.5,0.12,0.03]_i × (1+L·0,02)^i`, L = `S.luck` |
| `brkTier(L)` | `[100,24,5,1,0.2,0.04,0.008]_i × (1+L·0,02)^i` |
| `wPick(T.tw)` (rương Boss) | theo mảng `tw` của `CHEST_T` (bảng dưới) |

`st` = `G.stage`. Phẩm 5–6 (Thánh, Hỗn Độn) khi tung ra sẽ bị kẹp về phẩm 4; ngoài ra `makeItem` kẹp thêm theo cấp hồ sơ.

### 4.2 Rương Boss Lịch Luyện (`CHEST_T`, theo sao ★1–★5)
| Sao | Số món `gear` | Xác suất mỗi món `gp` | Trọng số phẩm `tw` (7 phẩm) | Bí tịch `book` | Huyền Thiết `thiet` |
|---|---|---|---|---|---|
| 1 | 1–1 | 0.8 | [70, 25, 5, 0, 0, 0, 0] | 0.06 | 4 |
| 2 | 1–2 | 0.85 | [50, 35, 12, 3, 0, 0, 0] | 0.08 | 4 |
| 3 | 1–2 | 0.9 | [30, 40, 22, 7, 1, 0, 0] | 0.1 | 4 |
| 4 | 1–3 | 0.95 | [15, 35, 32, 14, 4, 0, 0] | 0.12 | 4 |
| 5 | 2–3 | 1 | [5, 25, 38, 22, 10, 0, 0] | 0.15 | 4 |

Ngoài ra rương luôn cho 1 lượt dược liệu (+1 nếu hoàn thành kèo phụ): mỗi lượt `45% + luck×0,3%` ra 1 Băng Tâm Liên, nếu không ra 1–2 Tuyết Sâm (50/50). Nhận rương tốn `CHEST_STA = 15` thể lực; thiếu thể lực thì giữ 1 rương chờ (`save.bossChest`). Lần đầu nhận mở Truy Phong Kiếm.

### 4.3 Rương cuối mỗi ải (Lịch Luyện, `routeStageTick`)
Tiền thưởng `round((15 + 8·ải) × rand(0,88..1,18))` xu trong lượt; hồi 22% Sinh lực + 28% Nội lực; 42% +1 Tuyết Sâm; **25% một món `makeItem(stage, rollTier(stage,false))`**; 16% một phôi bí tịch (`gainBook`).

### 4.4 Thùng/bình phá được (`BRK`, `hitBrk`)
| Loại | HP | Máu `dr[0]` | Mana `dr[1]` | Trang bị `dr[2]` | Bẫy `trap` |
|---|---|---|---|---|---|
| jar | 1 | 0.28 | 0.24 | 0.015 | 0.05 |
| vase | 1 | 0.28 | 0.3 | 0.018 | 0.05 |
| barrel | 2 | 0.35 | 0.28 | 0.025 | 0.07 |
| crates | 3 | 0.55 | 0.45 | 0.045 | 0.09 |
| cotbang | 12 | 0 | 0 | 0 | 0 |
| ruong | 3 | 0.45 | 0.4 | 0.1 | 0.15 |

Mỗi thùng vỡ: rơi viên máu với xác suất `dr[0] + luck×0,3%`, viên mana `dr[1] + luck×0,3%`, **trang bị `dr[2] + luck×0,04%` (tối đa 2 món/đợt, phẩm từ `brkTier`)**, đan (Hộ Thể/Cuồng Huyết 50/50) với xác suất rương 14%, thùng gỗ 5%, loại khác 2% (+ luck×0,1%). Số thùng: khởi đầu 3, thêm 1 (đôi khi cụm 1–3) mỗi 16–24 s nếu còn <5 thùng. Danh sách loại thùng theo map: `BRK_MAP`.

### 4.5 Rơi khi hạ quái (`kill`)
| Vật phẩm | Điều kiện / xác suất | Giá trị |
|---|---|---|
| EXP (viên `xp`) | luôn | `e.xp` của quái |
| Xu trong lượt (`coin`) | `22% + luck×0,4%` (Tinh Anh: luôn) | Thường `1 + (30%: +1)`, Tinh Anh `12`; nhân `1 + 0,4·(stage−1)` |
| Viên máu (`hp`) | `5% + luck×0,1%` (Tinh Anh: luôn) | hồi 2% Sinh lực tối đa |
| Viên mana (`mp`) | `6% + luck×0,1%` | hồi 4% Nội lực tối đa |
| Tuyết Sâm | Tinh Anh (không phải trùm): `12% + luck×0,4%` (Lịch Luyện đường Trại cướp ải 3–4: 40%) | +1 |
| Nộ (`rage`) | mỗi quái | Tinh Anh +10, thường +1,6 |
| Đồng Tệ (`COIN`) | thường 15% x1; Tinh Anh 3; Trùm 10 (không rơi ở Luyện Công) | cộng thẳng `save.ngoc` |
| Linh Hồn (`SOUL`) | Tinh Anh 1; Trùm 3 | cộng thẳng `save.linhhon` |
| Linh Thạch (`ltDrop`) | thường 8% x1; Tinh Anh 2; Trùm 6 | `save.linhthach` |
| Tín Vật Môn Phái | Trùm: +1 | `save.tv[phái]` |

Nổ xác (`S.boom`): xác suất `10% × bậc` phát nổ 62 px, sát thương `14×pw()`.

### 4.6 Rương báu Âm Giới (`openAmLoot`)
| Đối tượng canh tầng | Có trang bị | Thêm món thứ 2 | Y phục Huyền Giáp/Bát Quái Bào | Bí tịch |
|---|---|---|---|---|
| Trùm | 100% + luck×0,3% | 50% | 35% | 15% |
| Mini-boss | 70% | 10% | 12% | 6% |
| Quỷ Sai/khác | 50% | 10% | 4% | 6% |

Cộng: xu `round((40 + 25·tầng) × rand(0,8..1,2) × (trùm ? 1,8 : 1))`, 1 viên đan Hộ Thể/Cuồng Huyết dùng ngay, 60% thêm 1 bình (hp/mp 50/50, tối đa `POTMAX=9`). Phẩm từ `chestTier(luck)`, cấp món `G.level + rand(0..9)`. Y phục: `OUTFIT_TIER = {Huyền Giáp:[1,3], Bát Quái Bào:[3,6]}` (phẩm kẹp trong khoảng, không rơi nếu cấp hồ sơ chưa đủ).

### 4.7 Cửa hàng giữa ải/Chợ (`rollMarket`, `mkPrice`)
4 món mỗi lần; phẩm `min(cap, rollTier(stage,false) + (món thứ 4: +1))`, `cap = min(3, 1 + floor(stage/2))`. Giá: `round(PRICE[phẩm] × (1 + 0,15·(stage−1)))`, `PRICE = [25, 60, 130, 260, 520, 1000, 2000]`. Làm mới: `10 × (1 + số lần đã làm mới)` xu.

### 4.8 Bí tịch rơi (`gainBook`)
Khi nhận bí tịch: 58% cơ bản (`BOOKS`), 26% nội tại (`PAS_TOMES`), 16% chiêu thức (`SK_TOMES`); mỗi lần +1 phôi (tối đa `BOOKMAX=10` tầng cho cơ bản). Nguồn: rương Boss (xác suất `book` bảng 4.2), rương ải 16%, rương Âm Giới (trùm 15%, khác 6%).

## 5. Quái vật
Nguồn: `ET` (~6245–6268 và các dòng `ET.x=` rải rác), `ESPR` (hình/hệ số vẽ), `AM_BOSSES`, `AM_ZONES`, `AM_ENC`, `ROUTE_MOBS`, `spawnEnemy` (~6703). Trạng thái: **ĐÃ TRIỂN KHAI**. Số liệu HP/sát thương ghi `TẠM` trong CLAUDE.md.

### 5.1 Công thức tăng trưởng (`spawnEnemy`)
```
Quái thường/Tinh Anh: hp = d.hp × (1 + 0,32·(n−1)) × diff.hp × (1 + 0,45·(sg−1))
Trùm (boss):         hp = d.hp × diff.hp × (1 + 0,9·(sg−1))
Sát thương (mọi loại): dmg = d.dmg × (1 + 0,11·(n−1)) × diff.dmg × (1 + 0,2·(sg−1))
n = G.wave (1–10), sg = G.stage, diff = STARS[sao] hoặc amDiff(tầng)
Tốc độ: spd = d.spd × rand(0,9..1,1);  Giáp: armor = d.armor (cố định)
Lịch Luyện sao ≥3: Tinh Anh (không phải trùm) có Cương Khí: shield = 0,35 × hp (bị phá thì choáng 1,6 s)
Lịch Luyện sao 5: trùm bước pha 2 khi hp < 50% (bossPhase2)
```
| Sao | hp × | dmg × | spawn × |
|---|---|---|---|
| ★1 | 1 | 1 | 1 |
| ★2 | 1.4 | 1.2 | 1.08 |
| ★3 | 1.9 | 1.45 | 1.16 |
| ★4 | 2.5 | 1.75 | 1.24 |
| ★5 | 3.3 | 2.1 | 1.32 |

`DIFF`: {"normal": {"n": "Thường", "d": "Thử đao, đến đi tự do", "hp": 1, "dmg": 1, "spawn": 1}, "hard": {"n": "Khó", "d": "Máu quái ×1.5, sát thương ×1.3", "hp": 1.5, "dmg": 1.3, "spawn": 1.15}} (độ khó Thường/Khó; hiện trận Lịch Luyện dùng `STARS[sao]`, `DIFF` còn trong `sel.diff`).
Âm Giới (`amDiff(f)`): `hp = 1 + 0,14·(f−1)`, `dmg = 1 + 0,07·(f−1)`, `spawn = 1`; `G.stage = 1 + floor((f−1)/3)`, `G.wave = min(9, 2+f)`. Canh tầng: quái Tây Du/Quỷ Sai canh tầng `hp ×2,6` (tầng ≥16: ×1,5), `dmg ×1,15`; **mini-boss `hp ×4`**; trùm giữ chỉ số `ET`.

### 5.2 Bảng quái (`ET`) — chỉ số gốc
| Khóa | Tên | Phân loại | HP | Tốc độ | Sát thương (chạm) | Giáp | Bán kính | EXP | AI |
|---|---|---|---|---|---|---|---|---|---|
| tieu | Vong Hồn Áo Trắng | Thường | 16 | 88 | 6 | 0 | 13 | 1 | chase |
| hoa | Ma Trơi | Thường | 14 | 112 | 15 | 0 | 12 | 1 | bomber |
| can | Âm Binh | Thường | 46 | 72 | 13 | 10 | 16 | 2 | thrust |
| xa | Oan Hồn Xạ | Thường | 28 | 76 | 9 | 0 | 14 | 2 | ranged |
| toc | Địa Ngục Khuyển | Thường | 22 | 150 | 10 | 0 | 14 | 2 | charger |
| elite | Quỷ Sai | Tinh Anh | 330 | 66 | 18 | 15 | 28 | 16 | slammer |
| boss | Ngưu Ma Vương | Trùm | 7000 | 84 | 22 | 20 | 46 | 0 | boss |
| daxoa | Dạ Xoa | Thường | 60 | 98 | 14 | 5 | 16 | 3 | thrust |
| nguctot | Ngục Tốt Khiên Xích | Thường | 95 | 56 | 14 | 28 | 17 | 3 | chase |
| quybun | Quỷ Bùn Vong Xuyên | Thường | 70 | 42 | 12 | 0 | 15 | 3 | chase |
| thuyquy | Thủy Quỷ | Thường | 30 | 84 | 9 | 0 | 13 | 2 | chase |
| dieutu | Điếu Tử Quỷ | Thường | 26 | 98 | 8 | 0 | 12 | 2 | chase |
| cuongthi | Tiểu Cương Thi | Thường | 55 | 70 | 12 | 0 | 15 | 2 | chase |
| cuongthi2 | Cương Thi Hỉ Phục | Thường | 62 | 72 | 13 | 0 | 15 | 3 | chase |
| quailiem | Quỷ Liềm Ác Đồ | Tinh Anh | 300 | 118 | 17 | 8 | 26 | 14 | charger |
| tac | Âm binh gác trại | Thường | 40 | 92 | 12 | 0 | 14 | 2 | chase |
| tacdao | Âm binh cầm đao | Thường | 62 | 76 | 15 | 8 | 16 | 3 | thrust |
| tacxa | Oan hồn cung thủ | Thường | 32 | 74 | 10 | 0 | 14 | 2 | ranged |
| tacvuong | Quỷ Tướng | Tinh Anh | 520 | 72 | 22 | 18 | 30 | 30 | slammer |
| soi | Ma khuyển | Thường | 26 | 160 | 11 | 0 | 14 | 2 | charger |
| langvuong | Ma Khuyển Vương | Tinh Anh | 600 | 92 | 24 | 14 | 30 | 30 | charger |
| coc | Cọc gỗ | Thường | 1000000000 | 0 | 0 | 0 | 16 | 0 | dummy |
| nguudau | Ngưu Đầu | Trùm | 7000 | 84 | 22 | 20 | 46 | 0 | boss |
| madien | Mã Diện | Trùm | 7000 | 84 | 22 | 20 | 46 | 0 | boss |
| huyetsat | Huyết Sát Ma Tướng | Mini-boss | 330 | 66 | 18 | 15 | 36 | 16 | slammer |
| hacvo | Hắc Vô Thường | Trùm | 7000 | 84 | 22 | 20 | 46 | 0 | boss |
| nghiethoa | Nghiệt Hỏa Quỷ Vương | Mini-boss | 330 | 66 | 18 | 15 | 36 | 16 | slammer |
| bachvo | Bạch Vô Thường | Trùm | 7000 | 84 | 22 | 20 | 46 | 0 | boss |
| thietlao | Thiết Lao Ma Tướng | Mini-boss | 330 | 66 | 18 | 15 | 36 | 16 | slammer |
| manhba | Mạnh Bà | Trùm | 7000 | 84 | 22 | 20 | 46 | 0 | boss |
| vongxuyenqt | Vong Xuyên Quỷ Tướng | Mini-boss | 330 | 66 | 18 | 15 | 36 | 16 | slammer |
| phanquan | Phán Quan | Trùm | 7000 | 84 | 22 | 20 | 46 | 0 | boss |
| diemvuong | Diêm Vương | Trùm | 7000 | 84 | 22 | 20 | 58 | 0 | boss |
| giaynhan | Trát Chỉ Hình Nhân | Thường | 16 | 88 | 6 | 0 | 13 | 1 | chase |
| huyetthi | Huyết Trì Ác Quỷ | Thường | 60 | 98 | 14 | 5 | 16 | 3 | thrust |
| hoaquy | Nghiệt Hỏa Quỷ | Thường | 14 | 112 | 15 | 0 | 12 | 1 | bomber |
| hanquy | Hàn Băng Oán Tù | Thường | 95 | 56 | 14 | 28 | 17 | 3 | chase |
| minhlai | Minh Phủ Sai | Thường | 46 | 72 | 13 | 10 | 16 | 2 | thrust |
| tuanson | Tuần Sơn Tiểu Yêu | Thường | 16 | 88 | 6 | 0 | 13 | 1 | chase |
| huyenlang | Huyền Lang Yêu | Thường | 22 | 150 | 10 | 0 | 14 | 2 | charger |
| cottinh | Thực Nhân Cốt Yêu | Thường | 95 | 56 | 14 | 28 | 17 | 3 | chase |
| mangiap | Man Giáp Tê Yêu | Thường | 95 | 56 | 14 | 28 | 17 | 3 | chase |
| dieuyeu | Hắc Vũ Điểu Yêu | Thường | 22 | 150 | 10 | 0 | 14 | 2 | charger |
| huyettang | Huyết Yêu Tăng | Thường | 60 | 98 | 14 | 5 | 16 | 3 | thrust |
| linhambinh | Thủ Lĩnh Âm Binh Thương | Tinh Anh | 330 | 66 | 18 | 15 | 28 | 16 | thrust |
| linhcuongthi | Thủ Lĩnh Cương Thi Quan | Tinh Anh | 330 | 66 | 18 | 15 | 28 | 16 | chase |
| linhtannuong | Thủ Lĩnh Tân Nương | Tinh Anh | 330 | 66 | 18 | 15 | 28 | 16 | chase |
| linhdaxoa | Thủ Lĩnh Dạ Xoa Xích Quỷ | Tinh Anh | 330 | 66 | 18 | 15 | 28 | 16 | thrust |
| linhquybun | Thủ Lĩnh Quỷ Bùn | Tinh Anh | 330 | 66 | 18 | 15 | 28 | 16 | chase |
| linhcottinh | Thủ Lĩnh Thực Nhân Cốt Yêu | Tinh Anh | 330 | 66 | 18 | 15 | 28 | 16 | chase |

AI: `chase` đuổi cận; `thrust` đâm; `ranged` bắn xa; `charger` lao; `bomber` lao nổ; `slammer` nện; `boss` AI trùm riêng (`bossAI`); `dummy` cọc gỗ Luyện Công (HP 1e9). Chạm người chơi: sát thương `e.dmg` (×1,5 nếu đang lao/xung kích), hồi chạm 0,9 s (`e.contact`).
Quy tắc kích cỡ (CLAUDE.md, `cong_cu/claude/size_check.py`): quái thường ≤85% chiều cao main (104 px), Tinh Anh ≤92%, mini-boss/trùm phải lớn hơn main. Công cụ kiểm trong game: Luyện Công → "Kiểm quái".

### 5.3 Trùm / mini-boss Âm Giới (`AM_BOSSES`, `AM_ENC`, `AM_SIZE`)
| Tầng | Loại | Quái canh tầng | Cặp? |
|---|---|---|---|
| 3 | boss | nguudau (Ngưu Đầu), madien (Mã Diện) | có |
| 4 | mini | huyetsat (Huyết Sát Ma Tướng) |  |
| 5 | mini | huyetsat (Huyết Sát Ma Tướng) |  |
| 6 | boss | hacvo (Hắc Vô Thường) |  |
| 7 | mini | nghiethoa (Nghiệt Hỏa Quỷ Vương) |  |
| 8 | mini | nghiethoa (Nghiệt Hỏa Quỷ Vương) |  |
| 9 | boss | bachvo (Bạch Vô Thường) |  |
| 10 | mini | thietlao (Thiết Lao Ma Tướng) |  |
| 11 | mini | thietlao (Thiết Lao Ma Tướng) |  |
| 12 | boss | manhba (Mạnh Bà) |  |
| 13 | mini | vongxuyenqt (Vong Xuyên Quỷ Tướng) |  |
| 14 | mini | vongxuyenqt (Vong Xuyên Quỷ Tướng) |  |
| 15 | boss | phanquan (Phán Quan) |  |
| 18 | boss | diemvuong (Diêm Vương) |  |

Tầng không có trong bảng (1, 2, 16, 17…): canh tầng bằng "Quỷ Sai/Linh gác tầng" (`AM_LINH_GUARDS`: {"1": ["linhambinh"], "2": ["linhcuongthi"], "16": ["linhdaxoa", "linhtannuong"], "17": ["linhcottinh"]}; tầng còn lại `elite`). Kích cỡ: mini-boss r36, hình ×1,2; trùm r46, hình ×1,45 (`AM_SIZE`). Chỉ số `hp/dmg` trùm Âm Giới nằm trong các dòng `ET.<khóa>` (xem bảng 5.2).

### 5.4 Quái xuất hiện theo chặng Âm Giới (`AM_ZONES`)
| Chặng | Tầng | Map | Pool quái | Số Tinh Anh mỗi tầng | Loại Tinh Anh |
|---|---|---|---|---|---|
| z1 | 1–2 | am_hoangtuyen | tieu, tieu, tieu, can, xa, giaynhan, cuongthi | [0, 0] | elite |
| z1b | 3–3 | am_quanmon | tieu, tieu, tieu, can, xa, tuanson, tacdao | [1] | elite |
| z2 | 4–6 | am_biangan | can, xa, toc, nguctot, nguctot, toc, cuongthi2, dieuyeu | [1, 1, 1] | elite |
| z3 | 7–9 | am_nghiepkinh | can, xa, toc, daxoa, daxoa, tieu, huyenlang, hoaquy, hoa | [1, 2, 2] | ['elite', 'quailiem'] |
| z4 | 10–11 | am_uongtu | can, nguctot, nguctot, dieutu, dieutu, can, hanquy, huyetthi | [2, 2] | elite |
| z5 | 12–14 | am_vongxuyen | thuyquy, thuyquy, quybun, quybun, xa, thuyquy, cottinh, cuongthi2 | [2, 2, 3] | elite |
| z6 | 15–17 | am_diemla | can, can, daxoa, daxoa, xa, daxoa, minhlai, mangiap, huyettang | [3, 3, 4] | ['elite', 'quailiem'] |
| z7 | 18–18 | am_luanhoi | can, xa, daxoa, can, huyettang, hoaquy, dieuyeu | [4] | elite |

Số quái thường mỗi tầng = `min(64, 14 + 3·tầng)`; Tinh Anh `F.elites`; khi còn ≤2 quái thường thì canh tầng xuất hiện.

### 5.5 Quái theo map Lịch Luyện (`ROUTE_MOBS`, mỗi map 5 hàng = 5 ải; khóa lặp nhiều → trọng số cao)
**amdia** — ĐANG CHẠY
- ải 1: tieu, tieu, tieu, cuongthi, cuongthi, giaynhan
- ải 2: tieu, tieu, cuongthi, cuongthi, giaynhan, hoa
- ải 3: tieu, tieu, cuongthi, cuongthi, giaynhan, hoa, can, danglung
- ải 4: tieu, tieu, cuongthi, cuongthi, giaynhan, hoa, can, toc, danglung
- ải 5: tieu, tieu, cuongthi, cuongthi, giaynhan, hoa, can, toc, danglung
**mieu** — ĐANG CHẠY
- ải 1: tieu, tieu, tieu, giaynhan, giaynhan, cuongthi2
- ải 2: tieu, tieu, giaynhan, cuongthi2, cuongthi2, xa
- ải 3: tieu, tieu, giaynhan, cuongthi2, cuongthi2, xa, xa, can
- ải 4: tieu, tieu, giaynhan, cuongthi2, cuongthi2, xa, xa, can, dieutu, thachtuong
- ải 5: tieu, tieu, giaynhan, cuongthi2, cuongthi2, xa, xa, can, dieutu, thachtuong
**tuyetson** — ĐANG CHẠY
- ải 1: tuyetmothi, tuyetmothi, tuyetmothi, tuyetmothi, tieu, tieu, giaynhan
- ải 2: tuyetmothi, tuyetmothi, tuyetmothi, tuyetmothi, giaynhan, giaynhan, xa
- ải 3: tuyetmothi, tuyetmothi, tuyetmothi, tuyetmothi, xa, xa, toc, bangtiquychu
- ải 4: tuyetmothi, tuyetmothi, tuyetmothi, tuyetmothi, xa, xa, toc, toc, bangtiquychu, hanquy
- ải 5: tuyetmothi, tuyetmothi, tuyetmothi, tuyetmothi, xa, xa, toc, toc, bangtiquychu, hanquy
**hacphong** — CHƯA có map (chỉ khai báo dữ liệu)
- ải 1: tacdao, tacdao, tacdao, huyenlang
- ải 2: tacdao, tacdao, can, huyenlang, tacno
- ải 3: tacdao, tacdao, can, huyenlang, tacno, phongky
- ải 4: tacdao, tacdao, can, can, huyenlang, tacno, phongky
- ải 5: tacdao, tacdao, can, can, huyenlang, tacno, phongky
**huyetsa** — CHƯA có map (chỉ khai báo dữ liệu)
- ải 1: can, can, xa, sadu
- ải 2: can, xa, xa, huyetthi, sadu
- ải 3: can, xa, huyetthi, sadu, sadon
- ải 4: can, xa, huyetthi, huyetthi, sadu, sadon
- ải 5: can, xa, huyetthi, huyetthi, sadu, sadon
**tanlo** — CHƯA có map (chỉ khai báo dữ liệu)
- ải 1: hoaquy, hoaquy, nguctot, chuthiet
- ải 2: hoaquy, nguctot, mangiap, chuthiet, lohoa
- ải 3: hoaquy, nguctot, mangiap, chuthiet, lohoa
- ải 4: hoaquy, hoaquy, nguctot, mangiap, chuthiet, lohoa
- ải 5: hoaquy, hoaquy, nguctot, mangiap, chuthiet, lohoa
**hankhe** — CHƯA có map (chỉ khai báo dữ liệu)
- ải 1: thuyquy, thuyquy, tieu, chailuoi
- ải 2: thuyquy, quybun, tieu, chailuoi
- ải 3: thuyquy, quybun, tieu, chailuoi, quydo
- ải 4: thuyquy, quybun, quybun, chailuoi, quydo
- ải 5: thuyquy, quybun, quybun, chailuoi, quydo
**hacvu** — CHƯA có map (chỉ khai báo dữ liệu)
- ải 1: dieuyeu, dieuyeu, daxoa, trinhsat
- ải 2: dieuyeu, daxoa, cottinh, trinhsat
- ải 3: dieuyeu, daxoa, cottinh, trinhsat, cotduc
- ải 4: dieuyeu, daxoa, daxoa, cottinh, trinhsat, cotduc
- ải 5: dieuyeu, daxoa, daxoa, cottinh, trinhsat, cotduc
Khóa quái dự kiến CHƯA có `ET`/sprite (tuyetmothi, bangtiquychu, danglung, thachtuong, tacno, phongky, sadu, sadon, chuthiet, lohoa, chailuoi, quydo, trinhsat, cotduc) bị thay bằng `ROUTE_SUB` (`tuyetmothi→tieu`) hoặc bỏ qua (`rmFix`).

### 5.6 Thông số nhịp trận Lịch Luyện (`director`, `startWave`)
| Thông số | Giá trị |
|---|---|
| Số "đợt" n của ải sw | `n = (sw==5) ? 10 : min(9, (stage−1)·2 + sw)` |
| Thời lượng `WAVE_DUR` (n=1..9) | [22, 26, 30, 32, 35, 38, 40, 42, 45] |
| Mục tiêu hạ gục `wTarget` | `round(WAVE_DUR[n−1] × ((0,9+0,5n)·spawn + (5+n)/9,5) × 0,62)`; n=10 (trùm): vô hạn |
| Tốc sinh quái | `(0,9 + 0,5n) × diff.spawn` quái/giây; n=10 ×0,45; đường Ven núi ải 3–4 ×0,8 |
| Trần số quái cùng lúc | `min(150, 40 + 11n)` |
| Đàn quái | mỗi 8–11 s: `5+n` quái từ rìa |
| Phục kích | khi hạ gục ≥55% `wTarget` (n<10): 2 phía mỗi phía `round(4 + 1,5n)` quái |
| Tinh Anh theo n (`ELITES`) | [0, 0, 0, 0, 1, 1, 2, 2, 3, 0, '(chỉ số n=1..10)'] |
| Bảng quái chung `WAVE_TYPES` (cũ) | xem mục 5.5; bảng theo map thay thế |


## 6. Chiến đấu
Nguồn: `hit()` (~6864), `hurtPlayer()` (~6945), `updEnemy`, `addStatus`, `eCC`, `csHitChance`, `kill`. Trạng thái: **ĐÃ TRIỂN KHAI**.

### 6.1 Sát thương người chơi → quái (`hit(e, dmg, o)`) — thứ tự nhân
```
1. d = dmg (đã có power×lv×pw() hoặc qcP(%)×pw() từ chiêu)
2. Né quái (e.eva>0, nguồn src==h): trúng nếu rand ≤ csHitChance = clamp((chínhXác − néQuái)/100, 0,40, 1,0); hiện quái chưa có né (eva=0)
3. o.far và khoảng cách >140: ×1,3 (nội tại bachchien)
4. e.vuln>0: ×1,2   |  e.tanHon: ×1,18   |  Thiên Phẩm sealDmg: ×1,15 với kích nổ ấn   |  o.exec: ×(1+hệ số) dưới ngưỡng máu
5. Ấn bùa Kiếm (swordMark, ngoài Mao Sơn): ×1,10 một lần
6. Bạo kích: rand×100 < min(100, max(0, crit + thưởng liên kích + (Truy Nguyệt V: +30) − kháng bạo kích quái)) hoặc cờ chắc chắn bạo kích
   nếu bạo kích: d ×= max(1,25 ; (critD − crRes×0,5)/100)
7. d ×= 1 + thưởng liên kích %dmg/100 (comboReward)
8. Giáp: arm = max(0, giáp quái − (phá giáp? brk:0)) × (1 − o.pierceArmor) × (Tinh Anh/Trùm có apen: (1 − apen/100)); d ×= 50/(50 + arm)
9. Nhiễu: d = max(1, d × rand(0,92 ; 1,08))
10. Cương Khí (shield) quái: trừ shield trước; vỡ thì choáng 1,6 s
11. Hút huyết: heal(d × lsteal/100) với src==h
```
Thưởng Liên kích (`comboReward`, CLAUDE.md/TONG_HOP): mốc 25 tích Nộ nhanh hơn 5%, mốc 100 thêm 4 điểm % bạo kích, mốc 300 thêm 5% sát thương; đếm giữ 2,2 s rồi tụt trong 2,4 s.

### 6.2 Sát thương quái → người chơi (`hurtPlayer(d, src)`)
```
1. Bất tử (P.inv>0, hidden, đang biến thân) → bỏ qua
2. Né: tỉ lệ trúng = clamp((chínhXácQuái 100 − (né người chơi + 20 nếu Mao Sơn V)) /100, 0,40, 1,0); né → "NÉ!" và inv 0,2 s
3. d ×= 15/(15 + armor)  ;  tối thiểu 1
4. ×0,8 nếu Cấp chiêu 5 đang thi triển (saDR) ; ×0,7 Phá Sát Chiến Kỳ ; ×0,85 Bạch Cốt pas3 dưới 40% Máu / V; ×0,8 nếu quái bị Suy Yếu; ×0,75 Thiên Cương Lướt 0,5 s; ×(1−0,03/tầng) Thiên Cương P3; ×0,85 Cửu U V; ...
5. Khiên ward: chuông ×0,7 + phản 25% sát thương gốc; trừ vào ward.hp
6. Khiên shield: trừ tiếp
7. P.hp −= d ; P.inv = 0,45 s ; rung màn ; +Nộ (2 + 0,15d)
8. Phản chấn thorns: rawDmg(src, thorns × (1 + (dmgW+dmgM)/100))
```
Chạm quái: hồi 0,9 s mỗi quái; quái lao/xung kích ×1,5 và đẩy lùi 400. Bẫy hiểm địa Âm Giới: ví dụ Nghiệt Kính `max(10, 10%·hp tối đa)`, Uổng Tử "karma" mất 10% máu + chậm (số của gói ChatGPT, chưa cân).

### 6.3 Trạng thái (`STX`, `addStatus`)
| Khóa | Tên | Có lợi? |
|---|---|---|
| god | Thần Giáng | có |
| toc | Thần tốc: +60% tốc chạy | có |
| don | Độn thổ: miễn thương | có |
| doc | Trúng độc: mất máu theo giây | không |
| choang | Choáng: không đi, không đánh | không |
| cham | Chậm: giảm tốc chạy | không |
| hothe | Hộ Thể Đan: miễn độc, choáng, chậm | có |
| cuong | Cuồng Huyết Đan: +25% sát thương | có |

Trạng thái quái: choáng (`e.stun`), chậm (`slowT/slowF`), phá giáp (`brk/brkT`, `vuln`), cháy (`burnT/burnD`), độc (`poisT/poisD`), chảy máu (`bleedT/bleedD`), trói chân (`rootT`), đóng băng (`frzT`), suy yếu (`weakT`), khiêu khích (`tauntT`), định thân (`msBindT`).
Kháng khống chế quái (`eCC`): `1 − min(0,65, ccResist/100)`; nền Tinh Anh 18%, Trùm 40%. Choáng: Tinh Anh nhận 50% thời gian, Trùm miễn (`!e.boss`); trói/đóng băng: Trùm miễn, Tinh Anh 50%. Người chơi: `addStatus` choáng/chậm nhân `(1 − kháng khống chế)`, độc nhân `(1 − kháng tà độc)`; Bá Thể (Cấp chiêu 3+, ward `kbi`) chặn khống chế.
Chồng hiệu ứng: Ấn (Linh Phù Ấn/Chu Sa) tối đa 3 tầng, 6 s; Cổ Độc 5 tầng; Chảy Máu Trảm Yêu 5 tầng/5 s; Toái Cốt Bạch Cốt 5 tầng/6 s (+4%/tầng sát thương nhận).

### 6.4 Trần/ngưỡng
| Mục | Giá trị |
|---|---|
| Né tránh người chơi | ≤50% (hiển thị) và ≤60% (`recalc`) |
| Giảm hồi chiêu | ≤40% |
| Kháng khống chế/tà độc | ≤65% |
| Tỉ lệ trúng của quái | ≥40% (`csHitChance` kẹp 0,40–1,00) |
| Bạo kích | ≤100% |
| Sát thương bạo tối thiểu | ×1,25 |
| Cấp thẻ chỉ số (CARDS cột max) | xem 7.4 |


## 7. Vượt ải (Lịch Luyện) và Âm Giới
Nguồn: `ROUTE`, `ROUTE_MAPS`, `STARS`, `startWave`, `finishWave`, `recordBossVictory`, `CARDS`, `cardPool`, `rollCards`, `rollRar`, `openBreak`, `AM_*`, `amEnterFloor`, `amStartRun`.

### 7.1 Lịch Luyện (Vượt Ải)
| Thông số | Giá trị (code) |
|---|---|
| Số map đang chơi | 3: amdia, mieu, tuyetson (`ROUTE_MAPS`) |
| Số ải mỗi lượt | 5 ải; rẽ nhánh sau ải 2 (đường Ven núi/Trại cướp) |
| Ải cuối | Ngưu Ma Vương (`ET.boss`: hp 7000, giáp 20, spd 84, dmg 22) |
| Sao | ★1–★5; hạ trùm mở sao kế (`rprog().star`, dùng CHUNG giữa các map) |
| Hệ số sao | xem bảng 5.1 |
| Thể lực | tối đa 100 (trần Điểm Tâm 115), hồi 1 điểm/15 phút (`STA`); nhận rương Boss −15 |
| Checkpoint | `saveCP` ở mỗi ải/phiên nghỉ; có "Tiếp tục ải đang dở" |
| Thẻ Tu Luyện sau mỗi ải | `G.picks = 1 + số lần lên cấp trong đợt`; 3 thẻ/lần; đổi thẻ miễn phí 3 lần, lần 4/5/6 giá 50/100/150 Đồng Tệ + 1/2/3 Linh Hồn (`SOUL.reroll`) |


### 7.2 Thẻ Tu Luyện (`CARDS`) — `[khóa, tên, chữ, giá trị gốc, đơn vị, mô tả, nhóm, số tầng tối đa]`
| Khóa | Tên | Giá trị gốc | Đơn vị | Nhóm | Tối đa tầng | Mô tả |
|---|---|---|---|---|---|---|
| hp | Khí Huyết Tu Luyện | 12 |  | Chỉ số | 99 | Khí huyết tối đa |
| armor | Thiết Bố Sam | 2 |  | Chỉ số | 99 | Giáp, giảm sát thương nhận vào |
| dodge | Thân Pháp Né Tránh | 3 | % | Chỉ số | 12 | Tỷ lệ né đòn (tối đa 60%) |
| speed | Khinh Công | 5 | % | Chỉ số | 10 | Tốc độ di chuyển |
| regen | Căn Cốt | 1.5 |  | Chỉ số | 99 | Hồi khí huyết mỗi 5 giây |
| dmgW | Ngoại Công | 8 |  | Chỉ số | 99 | Sát thương vũ khí |
| dmgM | Pháp Lực | 8 |  | Chỉ số | 99 | Sát thương pháp thuật |
| area | Khí Tràng | 6 | % | Chỉ số | 10 | Phạm vi chiêu thức |
| aspd | Khoái Thủ | 7 | % | Chỉ số | 99 | Tốc độ đánh |
| crit | Hội Tâm | 3 | % | Chỉ số | 99 | Tỷ lệ chí mạng |
| critD | Bạo Kích | 12 | % | Chỉ số | 99 | Sát thương chí mạng |
| mp | Nội Lực | 15 |  | Chỉ số | 99 | Nội lực tối đa |
| mpR | Nội Tức | 1.2 | /giây | Chỉ số | 99 | Hồi nội lực |
| xp | Ngộ Tính | 8 | % | Chỉ số | 99 | Kinh nghiệm nhận được |
| luck | Phúc Duyên | 5 |  | Chỉ số | 99 | May mắn: rơi đồ và thẻ hiếm |
| wDmg | Tinh Luyện Binh Khí | 10 | % | Vũ khí | 99 | Sát thương mọi chiêu của hệ vũ khí đang dùng |
| bSpd | Khoái Kích | 10 | % | Vũ khí | 99 | Tốc độ đánh thường |
| rage | Nộ Khí Xung Thiên | 15 | % | Nộ và thần giáng | 8 | Hiệu suất tích Nộ |
| godCdr | Thần Thông Tốc Hồi | 8 | % | Nộ và thần giáng | 6 | Giảm hồi chiêu thần giáng (tối đa 50%) |
| godDmg | Thần Uy | 12 | % | Nộ và thần giáng | 99 | Sát thương khi thần giáng |
| refund | Bất Diệt Thần Hồn | 10 |  | Nộ và thần giáng | 4 | Giới hạn hoàn Nộ khi hạ quái trong lúc thần giáng |
| lifeKill | Hấp Huyết | 1 |  | Đặc biệt | 5 | Hồi khí huyết mỗi lần hạ quái |
| thorns | Phản Chấn | 12 |  | Đặc biệt | 5 | Sát thương phản lại kẻ chạm vào mình |
| dashCdr | Lăng Ba Vi Bộ | 12 | % | Đặc biệt | 4 | Giảm hồi chiêu lướt né |
| boom | Bạo Liệt | 1 |  | Đặc biệt | 3 | 10% mỗi cấp: quái chết phát nổ |
| pickup | Linh Khí Thu Nạp | 30 | % | Đặc biệt | 4 | Tầm hút linh khí và tiền |

Độ hiếm thẻ (`RAR`): Thường ×1, Hiếm ×1.6, Sử thi ×2.4, Truyền thuyết ×3.5. Giá trị thẻ chỉ số = `giá trị gốc × RAR[hiếm].m`, làm tròn.
Xác suất độ hiếm (`rollRar`, w = số đợt `G.wave`, L = `S.luck`): `p3 = 1 + 0,35w + 0,08L` (Truyền thuyết); `p2 = p3 + 5 + 1,1w + 0,15L`; `p1 = p2 + 22 + 1,6w + 0,25L` (các ngưỡng cộng dồn trên thang 100; còn lại Thường).
Trọng số bốc thẻ (`cardPool`): chỉ số thường 8, vũ khí 10, đặc biệt 6, khác 7; học chiêu chưa có 26; tinh thông chiêu đã có (<cấp 5) 11; nội tại chưa bật 16; tuyệt kỹ chưa học (đợt ≥3) 18 (Truyền thuyết cố định), tinh thông tuyệt kỹ 8. Mỗi lần bốc 3 thẻ không trùng.
**Reset thẻ:** thẻ chỉ số (`P.mods`, `P.stacks`) và chiêu học trong lượt chỉ có hiệu lực trong lượt/tuyến hiện tại; `newRun` tạo `P` mới. Checkpoint lưu thẻ để tiếp tục.

### 7.3 Nhiệm vụ trong ải (`QDEF`, 3 nhiệm vụ mỗi ải, không trùng loại)
| Loại | Mục tiêu `n(st)` | Thưởng xu `r(st)` |
|---|---|---|
| Hạ yêu binh | 40 + 20·st | 12 + 6·st |
| Hạ tinh anh | 2 + floor(st/2) | 20 + 8·st |
| Đập vỡ bình/thùng | 2 | 10 + 4·st |
| Đạt liên kích | 30 + 20·st | 15 + 6·st |
| Không trúng đòn (giây) | 12 + 3·st | 18 + 6·st |
| Thần Giáng (lần) | 1 | 15 + 5·st |
| Hoàn thành đợt | 2 | 14 + 5·st |
| Đạt cấp | cấp hiện tại + 3 | 15 + 5·st |


### 7.4 Âm Giới 18 tầng
| Thông số | Giá trị |
|---|---|
| Số tầng | 18 (đang mở hết: `AM_OPEN`=18) |
| Lượt mỗi ngày | 2 (đặt lại 0h giờ Việt Nam) — hiện `AM_TEST=true` nên KHÔNG giới hạn lượt (phát hành phải đặt false) |
| Sao 1/3/5 | `AM_RULES.stars=[1,3,5]` — **chọn sao CHƯA có** trong luồng đang chạy |
| Chết | mất lượt, giữ mốc, giữ trang bị đã nhận trong rương; không nhận Tiên ngọc/EXP kết thúc |
| Mốc | lưu `cp` sau mỗi trùm (tầng 3,6,9,12,15); thông quan tầng 18 → mốc về 1 |
| Luồng 1 tầng | diệt quái thường → còn ≤2 thì canh tầng xuất hiện → hạ hết → rương → cổng → bảng tu luyện → tầng kế |
| Phần thưởng thông quan | `round(G.coins×0,5 + 40·tầng + 60)` Đồng Tệ + EXP hồ sơ `round(xpGain)` |
| Độ khó | xem 5.1 |


## 8. Kinh tế
Nguồn: `save.*`, `COIN`, `SOUL`, `POT`, `PRICE`, `FORGE_*`, `TIERS.v`, `RECIPE`, `DT`, `STA`, `CM`.

| Tiền/Vật liệu | Khóa save | Nguồn nhận | Nơi tiêu |
|---|---|---|---|
| Xu trong lượt (tiền đồng) | `G.coins` | nhặt viên `coin`, thưởng nhiệm vụ, rương ải/Âm Giới | Tạp hóa (bình), Chợ (trang bị), đổi thẻ (không), reset mỗi lượt |
| Đồng Tệ (đổi tên từ Tiên ngọc) | `save.ngoc` | rơi quái (COIN), kết thúc Âm Giới, phân giải đồ (`TIERS.v`) | cường hóa, sửa, tẩy luyện, Chiêu Mộ, đổi thẻ lần 4–6 |
| Linh Hồn | `save.linhhon` | Tinh Anh 1, Trùm 3 | cường hóa +6 (2), +9 (5), đổi thẻ lần 4–6 |
| Ngọc Trấn Tà (tiền nạp) | `save.ngoctt` | CHƯA có nguồn nhận | bùa hộ khí cường hóa |
| Huyền Thiết | `save.mat.thiet` | rương Boss (mỗi lần 4) | cường hóa, sửa, tẩy luyện |
| Tuyết Sâm | `save.mat.duoc` | rương Boss/ải, Tinh Anh rơi | luyện đan |
| Băng Tâm Liên | `save.mat.hiem` | rương Boss | Trúc Cơ Đan |
| Linh Thạch | `save.linhthach` | quái 8%/Tinh Anh 2/Trùm 6; tặng 300 một lần | tu luyện chiêu |
| Tín Vật Môn Phái | `save.tv[phái]` | Trùm +1 | tu luyện chiêu Cấp 3, 5 |
| Thể lực | `save.sta` | hồi 1/15 phút, Điểm Tâm | nhận rương Boss −15 |

**Điểm Tâm (Thụ Lộc):** 3 khung 07:00, 14:00, 21:00 giờ VN, cửa sổ 2 giờ, 5 miếng bánh = +15 thể lực mỗi khung, trần 115 (`DT={slots:[7,14,21],win:2,amt:15,bites:5}`).
**Mua bán:** bình Khí Huyết 15 xu (hồi 40% máu), bình Nội Lực 12 xu (hồi 50% nội lực), tối đa 9 bình mỗi loại (`POT`, `POTMAX`), cooldown uống 1,2 s. Giá Chợ: xem 4.7. **Bán trang bị: không có;** chỉ có Phân giải: nhận Đồng Tệ = `TIERS[phẩm].v` (Phàm 1, Linh 3, Huyền 8, Địa 20, Thiên 50) — nút Phân giải ở Hành Nang hiện bị ẩn/"Sắp mở" (CLAUDE.md 30/11), chỉ còn phân giải đồ chờ xử lý (`data-pds`).
**Luyện đan (`RECIPE`):**
| Đan | Nguyên liệu | Hiệu ứng | Giới hạn |
|---|---|---|---|
| Cuồng Huyết Đan | 3 Tuyết Sâm | Đan chiến trận: kích hoạt tại Tạp hóa lúc nghỉ giữa ải, tăng +25% sát thương trong 45 giây khi bước vào ải kế tiếp. | mang tối đa 5 |
| Trúc Cơ Đan | 2 Tuyết Sâm, 1 Băng Tâm Liên | Đan cố bản vĩnh viễn: cộng thẳng +20 Sinh lực tối đa cho nhân vật. Mỗi mức sao Lịch Luyện hoàn thành mở thêm 1 giới hạn dùng. | mở theo sao Lịch Luyện hoàn thành, tối đa 5 |

Đan Hộ Thể: giải độc/choáng/chậm và miễn 60 s (rơi từ rương/thùng; không có công thức luyện). Cuồng Huyết: +25% sát thương 45 s.

## 9. Thần Giáng
Nguồn: `GODS` (~6207), `CM`, `tryTransform`, `enterGod`, `revert`, `castGod`, `gp()`, `gods()`. Trạng thái: **ĐÃ TRIỂN KHAI (bản thử)**.

| Khóa | Tên | Phẩm | Hệ số `mult` | Thời gian (s) | Hồi (s) | Giáp | Tốc | Đánh thường (cd/tầm) | Kỹ năng |
|---|---|---|---|---|---|---|---|---|---|
| wukong | Tôn Ngộ Không | SSS | 3 | 20 | 60 | 15 | 0.2 | 0.42/145 | Bạt Mao Triệu Hầu (Q, cd 9); Cân Đẩu Trấn Địa (F, cd 5); Như Ý Xuyên Thiên (X, cd 6); tuyệt kỹ Định Hải Trấn Thiên (R, cd 11) |
| nezha | Na Tra | SS | 2.6 | 17 | 50 | 10 | 0.3 | 0.32/165 | Phong Hỏa Luân (Q, cd 7); Càn Khôn Quyển (F, cd 3.2); Hỏa Thuật (X, cd 4) |
| bajie | Trư Bát Giới | S | 2.2 | 15 | 40 | 35 | 0.05 | 0.34/115 | Hút Quái (Q, cd 5); Chấn Địa (F, cd 4); Hồi Phục (X, cd 8) |
| tudi | Thổ Địa | C | 1.3 | 8 | 20 | 10 | 0.1 | 0.5/460 | Địa Thứ (Q, cd 3); Chui Đất (F, cd 6); Làm Chậm (X, cd 7) |

- Kích hoạt: cần Nộ (`P.rage`) = 100 và hết hồi (`godCd`); bấm nút Thần Giáng; 0,7 s biến thân; vào thần: nổ 260 bán kính, `30×gp()`, đẩy lùi 250, choáng 0,6 s. Thời gian thần = `dur`; hết hoặc bấm lại thì hồi `cd × (1 − godCdr/100)`.
- Sát thương thần: `gp() = mult × (1 + 0,7×(h−1)) × (1 + godDmg/100) × (Cuồng Huyết ? 1,25 : 1)`, với `h = 1 + (dmgW+dmgM)/100 + wDmg/100` (kế thừa 70% thưởng sát thương người phàm).
- Khi thần: cộng `armor` của thần. Chiêu thần do người chơi bấm Q/F/X/R; đánh thường thần tự động.
- Nộ (`addRage(v)`): người phàm cộng `v × (1 + (S.rage + thưởng liên kích)/100)` (tối đa 100); không tích khi đang hồi Thần Giáng hoặc đang biến thân. Nguồn `v`: hạ Tinh Anh +10, hạ quái thường +1,6, bị đánh `2 + 0,15×sát thương`. Khi đang là thần: hạ quái hoàn `min(0,6·v, refund còn lại)`, tổng hoàn tối đa `S.refund` (gốc 40).
**Chiêu Mộ (`CM`):** giá 30 Đồng Tệ mỗi lần; các thần có trọng số {"wukong": 1, "nezha": 1, "bajie": 1, "tudi": 1} (đều 1 = tỉ lệ ngang nhau); trùng thì +1 Mảnh Thần Giáng, đủ 3 mảnh đổi tự chọn thần; thần khởi đầu `wukong`; `test:true` (bản thử). Trần chỉ số/uy lực: không có cơ chế nâng cấp thần ngoài `godDmg`, `godCdr`, `rage`, `refund`, `openBoost` từ thẻ.
ĐÃ LÊN KẾ HOẠCH (TONG_HOP): thang phẩm A/S/SS/SSS/UR, số kỹ năng cố định theo phẩm, danh sách dự kiến 50 Hóa Thân (20A/13S/9SS/5SSS/3UR), thần thú Sơn Hải Kinh — **chưa có trong code**; code hiện có 4 thần (SSS, SS, S, C).

## 10. Các hệ thống khác
| Hệ thống | Trạng thái | Chi tiết (nguồn) |
|---|---|---|
| Hành Nang (kho đồ) | ĐÃ TRIỂN KHAI | `INV_MAX=120` món + hàng chờ `save.pend`; tab Tất cả/Vũ khí/Áo/Phù/Khác; thẻ chi tiết (`gearTipHTML`), nút Mặc/Tháo, Sắp xếp (`sortInv`); nút Phân giải "Sắp mở" |
| Tàng Bảo Các | ĐÃ TRIỂN KHAI | 4 tab Vũ Khí/Trang Bị/Bí Tịch/Đan Dược; `save.tbc`; ghi nhận món đã sở hữu (`tbcNote`, `tbcMark`) |
| Luyện Đan | ĐÃ TRIỂN KHAI | 2 công thức (mục 8) |
| Luyện Khí (rèn) | ĐÃ TRIỂN KHAI | cường hóa +0…+9, tẩy luyện, sửa, Hợp Nhất (`renderLVK`) |
| Kỹ Năng/Tịch Quyển | ĐÃ TRIỂN KHAI | 2 tab (Tổng quan / Nâng cấp), tu luyện chiêu Cấp 1→5, Bí Tịch cơ bản (6, `BOOKS`) + nội tại (`PAS_TOMES`) + chiêu (`SK_TOMES`) |
| Bang Hội | ĐÃ LÊN KẾ HOẠCH | ô ở sảnh `st:()=>"Chưa mở"`; không có máy chủ |
| Nhiệm vụ trong ải | ĐÃ TRIỂN KHAI | `QDEF` (mục 7.3) |
| Nhiệm vụ ngày, thành tựu, bảng xếp hạng | CHƯA CÓ | chỉ có ghi chú "ý tưởng chưa chốt" trong TONG_HOP |
| Kỳ ngộ NPC (kẻ cướp, thương nhân, Sơn Trại/Hổ Huyệt → Quỷ Môn Trại/Ma Khuyển Huyệt) | ĐÃ TRIỂN KHAI (ảnh NPC đã xóa 06/12) | `NPCS`, `evTick` |
| Chiêu Mộ | ĐÃ TRIỂN KHAI (bản thử) | mục 9 |
| Raid 3–4 người, cứu đồng đội, đấu giá, PvP | ĐÃ LÊN KẾ HOẠCH | TONG_HOP mục 3; cần máy chủ |
| Nón Ẩn/Hiện hình | ĐÃ LÊN KẾ HOẠCH | ô Nón đã có (8 ô); nút Ẩn/Hiện hình Nón mà TONG_HOP ghi "đã chốt" không tìm thấy trong code |
| Con rối 5 tọa độ + 12 bộ giáp + tủ Ngoại Hình | ĐÃ TRIỂN KHAI | `PUPPET_SPEC`, `PUP_SKINS`, `openWardrobe` |
| Kiểm quái (Luyện Công) | ĐÃ TRIỂN KHAI | 06/12 |
| VFX Studio (dev) | ĐÃ TRIỂN KHAI (dev `?dev=1`) | `game/dev/` |
| Hướng dẫn lần đầu | ĐÃ TRIỂN KHAI | `TUT` (có nút Bỏ qua) |
| Main A 108 px / sheet tách eo | ĐÃ LÊN KẾ HOẠCH | `nguon/master_nhan_vat/main_a_108px/`, chưa vào game |


### 10.1 Bí tịch (`BOOKS`, `PAS_TOMES`, `SK_TOMES`, mỗi tầng cộng vĩnh viễn)
| Khóa | Tên | Mô tả | Chỉ số mỗi tầng | Tối đa |
|---|---|---|---|---|
| dichcan | Dịch Cân Kinh | +8 Sinh lực tối đa | {"hp": 8} | 10 |
| kimchung | Kim Chung Tráo | +2 Hộ giáp | {"armor": 2} | 10 |
| thaicuc | Thái Cực Chân Kinh | +3 Công Kích | {"dmgW": 3} | 10 |
| batquai | Bát Quái Bộ Pháp | +3% Thân pháp, +1% Né tránh | {"speed": 3, "dodge": 1} | 10 |
| ngucam | Ngũ Cầm Hí | +0,4 Hồi huyết/5 giây | {"regen": 0.4} | 10 |
| thanhtam | Thanh Tâm Quyết | +1% Giảm hồi chiêu, +0,8 Hồi nội lực | {"cdr": 1, "mpR": 0.8} | 10 |
| pas_0 | Tâm Pháp Nhất Thức | +12 Sinh lực, +1% Uy lực vũ khí | {"hp": 12, "wDmg": 1} | 5 |
| pas_1 | Tâm Pháp Nhị Thức | +3 Công Kích | {"dmgW": 3} | 5 |
| pas_2 | Tâm Pháp Tam Thức | +1,5% Chí mạng, +4% Bạo thương | {"crit": 1.5, "critD": 4} | 5 |
| pas_3 | Tâm Pháp Tứ Thức | +2% Tốc đánh, +1% Giảm hồi chiêu | {"aspd": 2, "cdr": 1} | 5 |
| sk_q | Bí Quyển Thức Q | +3% Uy lực chiêu thức hệ vũ khí | {"wDmg": 3} | 3 |
| sk_f | Bí Quyển Thức F | +2,5% Phạm vi chiêu, +2 Công Kích | {"area": 2.5, "dmgW": 2} | 3 |
| sk_c | Bí Quyển Thức C | +3% Tốc đánh, +2% Chí mạng | {"aspd": 3, "crit": 2} | 3 |
| sk_v | Bí Quyển Hộ Thể V | +3 Hộ giáp, +2,5% Giảm hồi Lướt | {"armor": 3, "dashCdr": 2.5} | 3 |
| sk_x | Tuyệt Học Trấn Phái X | +5% Uy lực Thần Giáng, +1,5% Giảm hồi chiêu | {"godDmg": 5, "cdr": 1.5} | 3 |
| sec_truyphong | Truy Phong Thân Pháp | Mở Truy Phong sau Lướt · +2% Tốc đánh thường/tầng | {"bSpd": 2, "speed": 1.5} | 3 |
| sec_hoiphong | Hồi Phong Thân Pháp | Mở Hồi Phong sau Lướt · +2% Thân pháp & Phạm vi/tầng | {"speed": 2, "area": 2} | 3 |

Sách cơ bản tối đa `BOOKMAX=10` tầng; nội tại (`PAS_TOMES`) và chiêu thức (`SK_TOMES`) theo cột "Tối đa".

### 10.2 Truy Phong Kiếm và Bí Tịch Lướt (`SEC`)
| Khóa | Tên | Mô tả |
|---|---|---|
| truyphong | Truy Phong Kiếm | Biến thể đánh thường. Sau Lướt, nếu có quái trong tầm, nhát thường kế là cú chém tăng tầm có dư ảnh, rồi nối tiếp chuỗi chém. |
| hoiphong | Hồi Phong | Sau khi Lướt, Hoành Tảo kế tiếp (trong 2,5 giây) quét gần trọn vòng, rộng hơn 50% và mạnh hơn 20%. |


## 11. Kỹ thuật
| Hệ thống | Vị trí trong `game/index.html` (số dòng xấp xỉ ở commit này) | Ghi chú |
|---|---|---|
| Hằng chỉ số gốc | `BASE` ~6517 | mọi phái dùng chung |
| Hồ sơ nhân vật | `prof()` ~10306, `save.prof={lv,exp,gender,sect,avatar,name,weapon…}` | `SECT_ALIAS` chuyển khóa cũ |
| Lưu game | `save = JSON.parse(localStorage["tdst"])` ~4762; `persist()` ghi lại | khóa chính `tdst`; phụ `tdst_set`, `tdst_tr`, `tdst_cbg`, `tdst_ra`, `tdst_cw`, `tdst_dev`, `tdst_vrc` |
| Khóa `save.*` chính | `prof, inv, eq, pend, mat, pot, dan, trucco, books, gods, sta, dt, dtb, route, cp, bossChest, am, tbc, skc, linhthach, tv, ngoc, linhhon, ngoctt, forgeSeen, slot7, slot8, skin, gearLook, wins…` | đọc trực tiếp trong code |
| Trang bị | `SLOTS, GSETS, GMAIN, GSUB, GRAR, gearRoll, makeItem, forgeItem` ~11283–11470 | đối tượng món: `{id,slot,tier,st,name,lv,mainStats,subStats,mainType,specialEffect,rarity,gv:2,forge,damaged,base,aff}` |
| Quái | `ET` ~6245; `ESPR` hình; `CH`/`CHM` atlas; `spawnEnemy` ~6703 | đối tượng quái trong trận: `{type,ai,x,y,r,hp,mhp,spd,dmg,armor,xp,elite,boss,…}` |
| Chiến đấu | `hit` ~6864, `hurtPlayer` ~6945, `kill` ~6907 | công thức mục 6 |
| Kit chiêu | `WEAPONS` ~5899; `SKD` bảng thông tin Kỹ Năng; `PAS_ORD` | mỗi chiêu `{id,name,kind,hotkey,cd,mp,power,range,desc,cast()}` |
| Âm Giới | `AM_RULES, AM_ZONES, AM_ENC, AM_BOSSES, amFloor, amEnterFloor` ~6273–6420, ~10895 | map `MAPS.am_*` |
| Lịch Luyện | `ROUTE_MOBS` ~6480, `MAPS`, `STARS`, `startWave`, `finishWave` | map ảnh nền trong `assets/map/` |
| Con rối | `PUPPET_SPEC` ~5400, `PUP_SKINS` | 12 webp `assets/sprites/player/` |
| Tải tài nguyên | `SHARED_ASSETS`, `SECT_ASSETS[sect]`, `loadSectAssets` | CLAUDE.md "QUY TẮC KIẾN TRÚC TẢI TÀI NGUYÊN" |
| Tệp cân bằng riêng | **KHÔNG có**: mọi số cân bằng nằm trực tiếp trong `game/index.html` (hằng số ở các mục trên) | không có JSON/CSV cân bằng riêng |
| Dữ liệu ngoài code | `SECT_STATUS.json` (trạng thái khóa phái); `nguon/trang_bi_am_gioi/trang-bi-mau.json` (mô tả mẫu bộ trang bị gốc ChatGPT); `game/quai-*-atlas.js` (atlas quái) | atlas quái là dữ liệu hình ảnh, không phải cân bằng |


## 12. Mâu thuẫn giữa tài liệu MD và code (ghi cả hai phiên bản)
| Chủ đề | Tài liệu nói | Code nói (ưu tiên) | Nguồn tài liệu |
|---|---|---|---|
| Cấp tối đa và số phẩm | Lv200, 12 phẩm, mở tới Lv70 và 7 phẩm (`TIEN_TRIEN.md`, CLAUDE.md mục "Hiện trạng 23/11") | `LV_MAX=180`, `LV_OPEN=90`, `TIER_OPEN=5` (CLAUDE.md 06/12 đã cập nhật) | `TIEN_TRIEN.md` |
| Số ô trang bị | 6 ô; Nón thứ 7 "đã chốt, chưa triển khai" (`TONG_HOP_TINH_NANG.md` §1, §2) | **8 ô**: Vũ khí, Áo, Giày, Hộ phù, Nhẫn, Ngọc bội, Nón, Đai lưng (`GEAR_SLOTS`); nút Ẩn/Hiện Nón không tìm thấy | `TONG_HOP_TINH_NANG.md` |
| Tên phẩm trang bị | Phàm, Linh, **Bảo, Tiên, Thần** (CLAUDE.md 25/11) / "Bạch, Lục, Lam, Hoàng, Tử" (CLAUDE.md) | `GRAR`: Phàm, Linh, **Huyền, Địa, Thiên** Phẩm (màu #D0D0D0, #62E28A, #60BCFC, #C684FF, #FFA848) | CLAUDE.md |
| Hệ số phẩm | CLAUDE.md cũ: đồ phẩm cao mạnh hơn nhiều (hệ số cũ 1→5) | `GRAR.m` = 1,00/1,12/1,25/1,42/1,65 | CLAUDE.md 05/12 |
| Bảng cường hóa | Bảng TONG_HOP: +5 50%, +6 40%, +7 25%, +8 15%, +9 8% (đã chốt thiết kế, "chưa sửa code"); Huyền Thiết 4/5/7/10/14 và Tinh Hoa Rèn (đề xuất) | `FORGE_ODDS` (tỉ lệ thành công lên mốc): +1,+2 = 100%; +3,+4 = 80%; +5,+6 = 50%; +7 = 20%; +8 = 20% (có 6% hỏng); +9 = 8% (11% hỏng); Huyền Thiết `[1,1,2,2,3,3,4,5,6,8,10,12]`; không có "Tinh Hoa Rèn" | `TONG_HOP_TINH_NANG.md` |
| Mốc +3/+6/+9 | Bảng riêng theo ô (Y phục +4/+6/+8 HP; Hài 3/4,5/6% Lướt; Hộ phù 0,25/0,375/0,5; Nhẫn 1/1,5/2 crit; Đai 3/4,5/6 HP; Găng 2/3/4% tốc đánh) | `FORGE_PERKS` khớp; thêm `non` (armor 0,5/0,75/1); ô `gantay` chỉ còn tham chiếu cho đồ cũ | TONG_HOP |
| Nội công/Ngoại công | Từng là % (+X%) | Điểm cộng thẳng, `ATK_BASE=100` (CLAUDE.md 30/11); Công Kích gộp (05/12) | CLAUDE.md cũ |
| Số phái chơi được | "5/6 phái chơi được, Thiên Cương khóa" (`TIEN_TRIEN.md`) | 8 phái trong `SECTS` (2 ẩn); trạng thái mở/khóa từng phái xem bảng 2.1 (`SECT_OPEN`); Thiên Cương đã mở | `TIEN_TRIEN.md` |
| Âm Giới | "Âm Giới chưa nối vào luồng chơi, chỉ có dữ liệu" (`TIEN_TRIEN.md`) | Đã nối; 18 tầng mở; luồng rương + cổng | `TIEN_TRIEN.md` |
| Lực chiến tăng theo trang bị | — | `powerOf` không tính chỉ số mới (accuracy, lifesteal, resist…): chỉ tính các khóa liệt kê trong 1.4 | — |
| Phân giải trang bị | TONG_HOP: có phân giải; CLAUDE.md 05/12–06/12: tạm ẩn | nút Phân giải ở Hành Nang chỉ báo "Sắp mở"; vẫn có phân giải đồ chờ | CLAUDE.md |
| Boss ải Lịch Luyện | "Tuyết Sơn, Ngưu Ma Vương" (TONG_HOP) | 3 map (Hoang Thôn, Cổ Miếu, Tuyết Sơn Cổ Đạo); vẫn boss `Ngưu Ma Vương` | TONG_HOP |
| Cao 108 px (Main A) | `MASTER_LOCK.md`: ô 160×128, master cũ | Gói Main A 108 px chỉ ở `nguon/`, chưa vào game | `MASTER_LOCK.md` |


## Giới hạn của tài liệu này
- Mô tả từng chiêu (hiệu ứng, thời điểm sát thương theo giây, hệ số từng nhịp) nằm trong chuỗi `desc` và hàm `cast()` của `WEAPONS` và bảng `SKD`; bảng 2.3 chỉ ghi `cd/mp/power/tầm`. Hệ số % ATK từng nhịp của kit mới đã in ở 2.4 (`SKD.d`) và là nguồn tin cậy cho số liệu hiển thị cho người chơi; một số nhịp chỉ nằm trong `cast()` (không nằm trong `SKD`).
- Không đọc từng dòng `cast()` của 60+ chiêu; nếu cần số chính xác một nhịp cụ thể phải đọc hàm đó.
- Chưa đo bằng kiểm thử tự động từng công thức (chỉ đọc code và trích hằng).

## 13. Trạng thái tổng hợp từng hệ thống
| Hệ thống | Trạng thái |
|---|---|
| Nhân vật, chỉ số, cấp, lực chiến | ĐÃ TRIỂN KHAI |
| 8 môn phái (6 hiện trong màn tạo, 2 ẩn) | ĐÃ TRIỂN KHAI; số chiêu TẠM, chưa cân bằng |
| Tu luyện chiêu Cấp 1→5 | ĐÃ TRIỂN KHAI |
| Trang bị 8 ô, 5 phẩm, 16 chỉ số, 7 bộ | ĐÃ TRIỂN KHAI; số TẠM |
| Cường hóa +0…+9, tẩy luyện, sửa | ĐÃ TRIỂN KHAI |
| Cường hóa +10…+12, phẩm 6–7 | ĐÃ LÊN KẾ HOẠCH (khóa) |
| Hiệu ứng bộ trang bị mốc 4/6 | ĐÃ LÊN KẾ HOẠCH ("Sắp mở") |
| Khảm ngọc | CHƯA CÓ |
| Cơ chế bảo底 rơi đồ | CHƯA CÓ |
| Lịch Luyện 3 map × 5 ải + sao ★1–★5 | ĐÃ TRIỂN KHAI |
| Lịch Luyện map 4–8 (Hắc Phong…Hắc Vũ) | ĐANG PHÁT TRIỂN (mới khai báo quái, chưa có map) |
| Âm Giới 18 tầng | ĐÃ TRIỂN KHAI (thử nghiệm không giới hạn lượt) |
| Chọn sao ★1/★3/★5 ở Âm Giới | ĐÃ LÊN KẾ HOẠCH |
| Thần Giáng 4 thần, Chiêu Mộ | ĐÃ TRIỂN KHAI (thử) |
| Thang phẩm thần A/S/SS/SSS/UR, 50 Hóa Thân | ĐÃ LÊN KẾ HOẠCH |
| Bang Hội, Raid, PvP, đấu giá, online | ĐÃ LÊN KẾ HOẠCH |
| Nhiệm vụ ngày, thành tựu, bảng xếp hạng | CHƯA CÓ |
| Cân bằng toàn game | CHƯA LÀM (chủ game dặn làm sau) |

## Cập nhật 14/12/2026 (phiên Gameplay)
- **Công Kích hiển thị** = `atkEff` = `100·(1+atk/100+atkPct/100)` (đúng hệ số của `pw()`), thẻ Nhân Vật dùng số này.
- **Cấp món P02:** runtime vẫn liên tục (`itemLv()=G.level` trong lượt); 13 mốc chỉ ở cờ DEV `?eq=p02`; migration PA A đã viết (`eqMigrate`) nhưng chưa áp save chính; điều kiện mặc đồ vẫn theo phẩm `TIER_LV`.
- **Combat Lab:** ngoài Stress Test có "Đo DPS (S4)" (runtime thật). Luyện Công mặc định bất tử (`G.trGod`). `requestHumanSkill` chỉ nhận `a0..a3/u`, dùng `labKey(letter)` trong LAB.
- **Baseline sát thương (chưa phải golden chính thức):** `cong_cu/claude/test30/golden_baseline_2026-12-13/`. Golden chính thức `golden/` chưa đổi, chỉ khóa sau khi chốt nhịp đánh + S5. Phân tích DPS: `S5_BALANCE_PREP.md`.
