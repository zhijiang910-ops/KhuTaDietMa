# CHARACTER_STATS_DESIGN.md · Chuẩn hóa và tinh giản hệ thống chỉ số nhân vật

Trạng thái: **BẢN THIẾT KẾ. CHƯA SỬA SOURCE. Chờ chủ game duyệt.**
Source đối chiếu: `game/index.html` ở commit `f93ecc8` (HEAD `main`, 06/12). Số dòng `L…` là dòng trong file đó.
Mọi số "đề xuất" là TẠM, chưa cân bằng. Tài liệu không đổi cơ chế kỹ năng; chỗ nào có thể chạm vào cơ chế đều được ghi riêng ở mục 12 để chủ game quyết.

**Lưu ý về nguồn đọc:** `GAME_AUDIT_MASTER.md` **không tồn tại** trong repo (đã kiểm `main` và cả 3 nhánh còn lại). Tao dùng `GAME_SYSTEM_MASTER.md` (đã đọc, mục 1, 3, 6, 7.2) và đối chiếu thẳng với code. Nếu có file audit ở nơi khác, đưa lại để đối chiếu thêm.
Các con số lực chiến mẫu ở mục 9 được tính bằng một mô hình Python riêng (không chạy trong game). Việc đếm nơi sử dụng chỉ số làm bằng grep/regex trên source, chưa chạy kiểm thử trong trận.

---

## 1. Kiểm kê toàn bộ chỉ số đang tồn tại

### 1.1 Bảng gốc `BASE` (L6517): 34 khóa

Cột "Đọc ở" là nơi chiến đấu/hệ thống THỰC SỰ dùng giá trị. "Nguồn" gồm: **T** = thẻ tu luyện trong lượt (`CARDS`, L6520), **Đ** = trang bị (`GK2S`, L11326), **B** = bí tịch (`b:{…}` của `BOOKS/PAS_TOMES/SK_TOMES`), **N** = nội tại/Trúc Cơ Đan.

| # | Khóa | Tên hiện tại | Gốc | Nguồn | Đọc ở (L) | Trần | Tình trạng |
|---|---|---|---|---|---|---|---|
| 1 | `hp` | Khí huyết / Sinh Lực | 100 | T(+12) Đ B N(Trúc Cơ +20, Thiết Cốt ×1,2) | 82 chỗ; `recalc` L6640 | không | HOẠT ĐỘNG |
| 2 | `armor` | Hộ giáp / Phòng Thủ | 0 | T(+2) Đ B N | `hurtPlayer` L6950 `15/(15+armor)` | không | HOẠT ĐỘNG |
| 3 | `dodge` | Né tránh | 0 (+5 ẩn) | T(+3, tối đa 12 lần) Đ | `hurtPlayer` L6948 qua `CS.evasion` | 60 (`recalc` L6646) rồi 50 (`CS_CAP.eva`) | HOẠT ĐỘNG, **trần lệch** |
| 4 | `speed` | Thân pháp / Tốc Chạy | 0 | T(+5) Đ B | L7016, L7019, L8475 | không | HOẠT ĐỘNG |
| 5 | `regen` | Hồi huyết | 0 | T(+1,5) Đ B | L7027: `regen×0,2×dt` | không | HOẠT ĐỘNG, **sai đơn vị nhãn** |
| 6 | `dmgW` | Ngoại Công | 0 | T(+8) Đ(`atk`) B(nhiều) | `pw()` L6651, `gp()` L6652, thorns L6958 | không | HOẠT ĐỘNG |
| 7 | `dmgM` | Pháp Lực / Nội Công | 0 | T(+8, chỉ khi vũ khí `magic`) N(`phulinh` +25) | cùng 3 chỗ như `dmgW` | không | **CHẾT TRÊN THỰC TẾ** (xem 3.1) |
| 8 | `area` | Phạm vi chiêu | 0 | T(+6, tối đa 10 lần) B | `Ar()` L5489 | không | MỘT PHẦN: chỉ skill nào gọi `Ar()` |
| 9 | `aspd` | Tốc Đánh | 0 | T(+7) Đ B | L7216 (đòn thường, trọng số 1), L7219 (tick hồi chiêu skill, **1/3**), L7242 (đòn thường Thần Giáng, **1/2**), L9059 | không | HOẠT ĐỘNG, **3 công thức** |
| 10 | `crit` | Chí mạng % | 5 | T(+3) Đ B N | `hit()` L6876 | 100 (chỉ trong `hit`) | HOẠT ĐỘNG |
| 11 | `critD` | Sát thương bạo % | 150 | T(+12) Đ B | `hit()` L6876: `max(1,25;(critD−crRes×0,5)/100)` | không | HOẠT ĐỘNG |
| 12 | `mp` | Nội Lực | 100 | T(+15) Đ N | 25 chỗ | không | HOẠT ĐỘNG |
| 13 | `mpR` | Hồi nội lực/giây | 6 | T(+1,2) Đ B N(`linhkhi` ×1,6) | L7027 | không | HOẠT ĐỘNG |
| 14 | `rage` | Hiệu suất tích Nộ % | 0 | T(+15, tối đa 8) | `addRage` L6852 | không | HOẠT ĐỘNG |
| 15 | `xp` | Tu vi nhận % | 0 | T(+8) | `collect` L6933 | không | HOẠT ĐỘNG |
| 16 | `luck` | Cơ duyên | 0 | T(+5) | L6908, L6911, L8071, L9289, L10741 (hệ số 0,003–0,004) | không | HOẠT ĐỘNG, **ẩn khỏi bảng 16 chỉ số** |
| 17 | `cdr` | Giảm hồi chiêu % | 0 | T Đ B | `humanSkillCooldown` L7042 (`ult` bị loại) | 40 | HOẠT ĐỘNG |
| 18 | `wDmg` | Uy lực vũ khí % | 0 | T(+10) B | `pw()`, `gp()`, tooltip L9630: **cùng nhóm cộng với `dmgW`** | không | HOẠT ĐỘNG, **TRÙNG** |
| 19 | `bSpd` | Tốc đánh thường % | 0 | T(+10) B (Đ qua alias `GS2K`) | L7216, L9059 | không | HOẠT ĐỘNG, **TRÙNG một phần** |
| 20 | `godDmg` | Uy lực Thần Giáng % | 0 | T(+12) B | `gp()` L6652 | không | HOẠT ĐỘNG |
| 21 | `godCdr` | Giảm hồi Thần Giáng % | 0 | T(+8, tối đa 6) | L6980, L9081, L11157, L11238 | 50 (`recalc`) | HOẠT ĐỘNG |
| 22 | `refund` | Giới hạn hoàn Nộ | 40 | T(+10, tối đa 4) | `addRage` L6850 | không | HOẠT ĐỘNG |
| 23 | `openBoost` | Tăng chiêu mở Thần Giáng | 0 | **không nguồn nào** | L6975 `1+0,5×openBoost` | — | **CHẾT** (luôn 0) |
| 24 | `lifeKill` | Hồi máu khi hạ quái | 0 | T(+1, tối đa 5) | `kill` L6917 | không | HOẠT ĐỘNG |
| 25 | `thorns` | Phản chấn | 0 | T(+12, tối đa 5) | L6958 | không | HOẠT ĐỘNG |
| 26 | `dashCdr` | Giảm hồi Lướt % | 0 | T(+12, tối đa 4) B | L7265, L8804, L9077, L11166 | không | HOẠT ĐỘNG |
| 27 | `boom` | Quái chết nổ (bậc) | 0 | T(+1, tối đa 3) | `kill` L6918 | không | HOẠT ĐỘNG (hiệu ứng thẻ, không phải chỉ số) |
| 28 | `pickup` | Tầm hút vật phẩm % | 0 | T(+30, tối đa 4) | `updOrbs` L7438 | không | HOẠT ĐỘNG (tiện ích) |
| 29 | `acc` | Chính xác (cộng) | 0 | Đ (dòng phụ Vũ khí, Nhẫn) | `CS.accuracy = 100+acc`; `csHitChance` L6639 | — | **CHẾT** (xem 3.1) |
| 30 | `apen` | Xuyên phòng thủ % | 0 | Đ | `hit()` L6878, **chỉ Tinh Anh/Trùm** | 100 (trong `hit`) | HOẠT ĐỘNG |
| 31 | `lsteal` | Hút huyết % | 0 | Đ | `hit()` L6882, chỉ `src==='h'` | không | HOẠT ĐỘNG |
| 32 | `crRes` | Kháng bạo kích | 0 | Đ (dòng phụ Áo, Ngọc bội, Hộ phù, Nón, Đai) | **không có chỗ nào đọc `S.crRes`** | — | **CHẾT** |
| 33 | `ccRes` | Kháng khống chế % | 0 (+10 Quyền/Đao ẩn) | Đ | `addStatus` L11001: chỉ `choang`, `cham` | 65 | HOẠT ĐỘNG |
| 34 | `cpRes` | Kháng tà độc % | 0 | Đ | `addStatus` L11001: chỉ `doc` | 65 | HOẠT ĐỘNG |

### 1.2 Chỉ số ẩn / hằng số chiến đấu không nằm trong `BASE`

| Hằng số ẩn | Giá trị | Vị trí | Ghi chú |
|---|---|---|---|
| Né gốc | 5 | `getComputedCharacterStats` L6635 | không có trong `BASE.dodge` |
| Né cộng Cung/Trượng | +3 | cùng hàm (`agile`) | theo vũ khí |
| Kháng khống chế cộng Quyền/Đao | +10 | cùng hàm (`vang`) | theo vũ khí |
| `ATK_BASE` | 100 | L6650 | "1 điểm Công Kích = +1% sát thương" |
| Đường cong giáp người chơi nhận | `15/(15+armor)` | L6950 | |
| Đường cong giáp quái nhận | `50/(50+armor)` | `hit()` L6878 | khác người chơi |
| Tỉ lệ trúng của quái | kẹp 0,40–1,00 | `csHitChance` L6639 | |
| Sàn hệ số bạo kích | ×1,25 | `hit()` L6876 | |
| Nhiễu sát thương | ±8% | `hit()` | |
| Hệ số cấp chiêu | `1+0,25(l−1)` | `lv` L5486 | |
| Hồi chiêu theo cấp tu luyện | −6%/cấp | `cultSync` | |
| Sàn nhịp đòn thường | 0,85 s | `BASIC_BASE_CD` | |
| Tốc chạy gốc | 210 px/s | L7019 | |
| Bán kính hút gốc | 75 px | L7438 | |
| Thần Giáng kế thừa Công Kích | 70% | `gp()` L6652 | |
| +hp mỗi cấp trong lượt | +2 | `collect` L6933 | đi qua `P.mods.hp` |
| Kháng khống chế nền quái | Tinh Anh 18, Trùm 40 | L6632 | |
| Hệ số may mắn | 0,003–0,004 mỗi điểm | các hàm rơi đồ | |

### 1.3 Chỉ số quy đổi (khóa chuẩn của trang bị, `GSTAT` L11329)
18 khóa: `atk, maxHp, def, hpRegen, maxMp, mpRegen, mspeedPct, evasion, aspdPct, critRate, critDmg, armorPen, accuracy, lifesteal, critResist, ccResist, cursePoisonResist, cdr`. Quy về `BASE` qua `GK2S` (L11326). `GS2K` (L11327) còn giữ alias cũ (`dmgM→atk`, `bSpd→aspdPct`, `ngoaiCong`, `noiCong`, `khangKhong`, `khangDoc`, `khangTa`).

### 1.4 Chỉ số hiển thị (`getComputedCharacterStats`, L6631): 16 chỉ số
Sinh Lực, Hồi Sinh Lực, Nội Lực, Hồi Nội Lực, Công Kích, Phòng Thủ, Chính Xác, Né Tránh, Tốc Đánh, Tốc Chạy, Tỉ lệ bạo kích, Sát thương bạo, Xuyên Phòng Thủ, Giảm Hồi Chiêu, Hút Huyết, Kháng Bạo Kích, Kháng Khống Chế, Kháng Tà Độc (đủ 18 trường dữ liệu; UI chia 8 Cơ Bản + 8 Chiến Đấu, `Chính Xác` và `Kháng Bạo Kích` nằm ở tab 2).
**Không hiện trong 16 chỉ số nhưng vẫn là chỉ số nhân vật:** `luck, xp, area, rage, godDmg, godCdr, refund, lifeKill, thorns, dashCdr, pickup, boom`. Chúng chỉ lộ ở "Chi tiết" cũ (`STAT_GRP` L9501) và bảng thẻ tu luyện.

---

## 2. Phân loại (6 nhóm)

Định nghĩa "Trấn Tà" (tao ngầm hiểu, cần chủ game xác nhận): nhóm chỉ số **kháng hiệu ứng xấu** do quái/bẫy/âm khí gây ra, đối ứng với tên game "Khử Tà".

| Nhóm | Chỉ số (khóa hiện tại) |
|---|---|
| **1. Cơ bản** | `hp`, `regen`, `mp`, `mpR`, `speed` |
| **2. Tấn công** | `dmgW`+`dmgM`+`wDmg` (Công Kích), `crit`, `critD`, `aspd`+`bSpd`, `cdr`, `apen`, `lsteal`, `area`, `acc` |
| **3. Phòng thủ** | `armor`, `dodge` |
| **4. Bổ trợ** | `luck`, `xp`, `dashCdr`, `pickup`, `lifeKill`, `thorns`, `boom` |
| **5. Thần Giáng** | `godDmg`, `godCdr`, `rage`, `refund`, `openBoost` |
| **6. Trấn Tà** | `ccRes`, `cpRes`, `crRes` |

---

## 3. Phát hiện

### 3.1 Chỉ số CHẾT (không có tác dụng trong chiến đấu)
| Chỉ số | Bằng chứng | Hậu quả với người chơi |
|---|---|---|
| `openBoost` | không thẻ/đồ/bí tịch/nội tại nào cộng; chỉ có 1 chỗ đọc L6975 | không ai có, vô hại |
| `crRes` (Kháng Bạo Kích người chơi) | quái **không bao giờ bạo kích** vào người chơi (không có nhánh bạo kích trong `hurtPlayer`); chỗ `crRes` duy nhất trong `hit()` đọc `e.crRes` của QUÁI để giảm bạo kích người chơi, và quái không có chỉ số này | **dòng phụ trang bị vô dụng**, vẫn được tung ở Áo, Ngọc bội, Hộ phù, Nón, Đai (`GSUB`, L11333) và hiện ở tab 2 Thuộc tính |
| `acc` / Chính Xác | `csHitChance` = `(accuracy − né quái)/100`, mà `e.eva=0` ở mọi quái (không `ET` nào đặt né); trần tối thiểu 0,40 không bao giờ chạm | **dòng phụ Vũ khí, Nhẫn vô dụng** (`GSUB.vk`, `GSUB.nhan`) |
| `dmgM` (Pháp Lực) | thẻ `dmgM` chỉ rút khi `WEAPONS[w].magic`; chỉ **một** bộ chiêu có `magic:1`: `phu` (Phù Chú, L6191), không còn là phái nào trong 8 phái; nguồn còn lại là nội tại `phulinh` cũng thuộc `phu` | thẻ "Pháp Lực" không bao giờ xuất hiện cho phái đang chơi |

### 3.2 Chỉ số TRÙNG chức năng
| Cặp | Trùng ở đâu |
|---|---|
| `dmgW` + `dmgM` | `pw()`, `gp()`, thorns, `CS.atk`, `powerOf` đều **dùng tổng**; không có kỹ năng nào đọc riêng từng cái. Chỉ khác ở thẻ lọc theo `magic` và nhãn. |
| `dmgW` + `wDmg` | `pw()` = `1+(dmgW+dmgM)/100+wDmg/100`: **cùng một bucket cộng**, `wDmg` 1% ≡ 1 điểm `dmgW`. Hai thẻ ("Ngoại Công" +8, "Tinh Luyện Binh Khí" +10%) chỉ khác tên và hệ số. |
| `aspd` + `bSpd` | đòn thường: `asp = 1+aspd/100+bSpd/100` (cộng thẳng). Khác duy nhất: `aspd` còn rò sang tick hồi chiêu skill (÷3) và đòn Thần Giáng (÷2), `bSpd` thì không. |
| `cdr` + `dashCdr` + `godCdr` | ba cột giảm hồi chiêu riêng cho ba đối tượng; `cdr` loại `ult` ra ngoài. Không trùng công thức nhưng **người chơi khó phân biệt**. |
| `ccRes` + `cpRes` + `crRes` | cùng loại "kháng", ba chỉ số, trong đó một chết. |

### 3.3 Công thức chồng chéo / không nhất quán
1. **Hai lần kẹp trần Né:** `recalc` kẹp `dodge ≤ 60`, nhưng `CS.evasion = min(50, 5+dodge+…)` và `hurtPlayer` kẹp tiếp 50. Thẻ ghi "tối đa 60%" (L6522), thực tế không bao giờ hơn 50% (và +5 ẩn nên thẻ chỉ đóng góp tối đa 45).
2. **Tốc đánh có 3 công thức** (mục 1.1 #9): đòn thường 1×, hồi chiêu skill 1/3, Thần Giáng 1/2, và L9059 (bảng mô tả) lặp lại công thức đòn thường.
3. **`thorns` dùng `/100` cứng** (L6958) thay vì `ATK_BASE`; hiện bằng nhau nhưng nếu đổi `ATK_BASE` thì lệch.
4. **`pw()` có biến `m` không dùng** (`WEAPONS[…].magic`).
5. **Hồi sinh lực sai nhãn đơn vị:** thẻ ghi "mỗi 5 giây" (L6524), `GSTAT` ghi "Hồi Sinh Lực/giây", code `regen×0,2` mỗi giây = `regen` mỗi **5 giây**. Người chơi đọc đồ ("+0,6 hồi/giây") thấy gấp 5 lần thực tế.
6. **Mô tả Kháng Tà Độc nói "giảm Độc, Nguyền, Chảy Máu, Thiêu"** (L9498) nhưng code chỉ giảm `doc` (người chơi chỉ có trạng thái độc `doc`).
7. **`crit` kẹp 100 chỉ trong `hit()`**, không kẹp trong `S` nên UI có thể hiện "Bạo kích 140%".
8. **`apen` kẹp 100 trong `hit()`**, không có trần thiết kế nào.
9. **Giáp người chơi (`15/(15+armor)`) và giáp quái (`50/(50+armor)`) là hai đường cong khác nhau**: cùng điểm giáp có giá trị khác nhau, UI không nói rõ.
10. **`lifeKill`, `thorns`, `boom`, `pickup`** là hiệu ứng thẻ (perk) nhưng được `powerOf` tính như chỉ số (`lifeKill×50`).
11. **`lsteal`, `apen`, `acc`, `ccRes`, `cpRes`, `crRes`, `bSpd`, `rage`, `refund`, `godCdr`, `luck`, `xp`** đều **không có trong `powerOf`**.

### 3.4 Vấn đề của `powerOf` (L6623)
- Mọi hệ số tuyến tính, **không có trần** (crit ×30/điểm kể cả vượt 100%; cdr ×25 kể cả vượt 40%; né ×25 kể cả vượt 50%).
- Giáp ×30/điểm nhưng giáp thật giảm dần (`15/(15+armor)`): nhồi giáp tăng lực chiến rất nhiều so với sức bền thật.
- Tốc đánh cộng ×20 như điểm phẳng, không nhân với sát thương.
- Có `lv×25`: cấp không tự cho sức mạnh chiến đấu (chỉ qua đồ).
- Không phản ánh tính nhân của sát thương (Công Kích × bạo kích × tốc đánh).
- Kết quả: đồ "nhiều tốc đánh" hay "nhiều né" bị đánh giá quá cao, đồ "kháng", "hút huyết" bị coi bằng 0.

---

## 4. Đề xuất: giữ / gộp / đổi tên / loại bỏ

Quy ước tên mới: **tiếng Việt thuần, giọng linh dị phương Đông**, bỏ thuật ngữ tu tiên (tu vi, nội công, tiên, đan, linh khí…). Tên chỉ là đề xuất.

### 4.1 Danh sách chuẩn 24 chỉ số + 4 dị năng + 1 dự phòng

| Nhóm | Khóa mới | Tên mới | Hành động | Từ khóa cũ |
|---|---|---|---|---|
| Cơ bản | `maxHp` | Khí Huyết | giữ, đổi tên | `hp` |
| Cơ bản | `hpRegen` | Hồi Khí Huyết (/5 giây) | giữ, **sửa nhãn đơn vị** | `regen` |
| Cơ bản | `maxMp` | Dương Khí | đổi tên ("Nội Lực" → "Dương Khí", khớp lời quái "mùi dương khí") | `mp` |
| Cơ bản | `mpRegen` | Hồi Dương Khí (/giây) | đổi tên | `mpR` |
| Cơ bản | `moveSpeed` | Thân Pháp | giữ | `speed` |
| Tấn công | `atk` | **Công Kích** | **GỘP** `dmgW`+`dmgM`+`wDmg` | `dmgW, dmgM, wDmg` |
| Tấn công | `critRate` | Tỉ Lệ Hội Tâm | đổi tên (đã dùng "Hội Tâm" ở thẻ) | `crit` |
| Tấn công | `critDmg` | Sát Thương Hội Tâm | đổi tên | `critD` |
| Tấn công | `aspd` | Tốc Ra Đòn | **GỘP** `bSpd` vào `aspd` | `aspd, bSpd` |
| Tấn công | `cdr` | Giảm Hồi Chiêu | giữ | `cdr` |
| Tấn công | `apen` | Phá Giáp | đổi tên (nhãn "Xuyên Phòng Thủ" dài) | `apen` |
| Tấn công | `lsteal` | Hút Huyết | giữ | `lsteal` |
| Tấn công | `area` | Tầm Chiêu | đổi tên | `area` |
| Phòng thủ | `def` | Hộ Giáp | giữ (đã là tên thẻ) | `armor` |
| Phòng thủ | `evasion` | Né Tránh | giữ, **xóa trần 60 thừa** | `dodge` |
| Bổ trợ | `luck` | Vận Số | đổi tên ("Cơ duyên/Phúc Duyên") và **hiện trong bảng chính** | `luck` |
| Bổ trợ | `expPct` | Kinh Nghiệm | đổi tên ("Tu vi nhận" là từ tu tiên) | `xp` |
| Bổ trợ | `dashCdr` | Giảm Hồi Lướt | giữ | `dashCdr` |
| Thần Giáng | `godDmg` | Uy Thần | đổi tên | `godDmg` |
| Thần Giáng | `godCdr` | Giảm Hồi Thần Giáng | giữ | `godCdr` |
| Thần Giáng | `rageGain` | Tích Nộ | đổi tên | `rage` |
| Thần Giáng | `rageRefund` | Giữ Nộ | đổi tên ("hoàn Nộ") | `refund` |
| Trấn Tà | `ccResist` | Chống Choáng Trói | đổi tên (gộp mô tả: choáng, chậm, trói) | `ccRes` |
| Trấn Tà | `curseResist` | Chống Tà Độc | giữ | `cpRes` |
| | | | | |
| Dị năng (perk, không tính lực chiến) | `lifeOnKill` | Hút Sinh Khi Hạ Quái | giữ, **tách khỏi bảng chỉ số** | `lifeKill` |
| | `thorns` | Phản Chấn | giữ, tách | `thorns` |
| | `boom` | Bạo Liệt | giữ, tách | `boom` |
| | `pickup` | Tầm Hút | giữ, tách (tiện ích) | `pickup` |
| Dự phòng (ẩn) | `accuracy` | Chính Xác | **ẩn, không rơi nữa** (xem 4.2) | `acc` |

Tổng: **34 khóa → 24 chỉ số + 4 dị năng + 1 dự phòng ẩn = 29 khóa.** 5 khóa bị bỏ: `dmgM`, `wDmg`, `bSpd` (gộp), `openBoost` (chết), `crRes` (chết, chuyển sang `ccResist`). 

### 4.2 Xử lý từng chỉ số "chết" hay "trùng"
| Chỉ số | Phương án đề xuất | Phương án thay thế |
|---|---|---|
| `openBoost` | **Xóa** (không ai có) | — |
| `crRes` | **Xóa** khỏi bể dòng phụ và UI; đồ cũ có dòng này đổi sang `ccResist` cùng giá trị (cùng hệ số `GSUBC` 4) | Nếu sau này quái có bạo kích vào người chơi thì mở lại |
| `acc` | **Ngưng rơi** (bỏ khỏi `GSUB`), ẩn khỏi UI; dòng cũ đổi sang `critRate` (`giá trị × 2,5/3` theo `GSUBC`); giữ field `accuracy` trong `getComputedCharacterStats` để dành cho quái có né sau này | Giữ nguyên nếu chủ game dự định làm quái có né (Quỷ Ảnh…) |
| `dmgM` | **Gộp** vào `atk` (đã là tổng trong mọi công thức) | — |
| `wDmg` | **Gộp** vào `atk` với tỉ lệ 1% = 1 điểm (đúng như công thức hiện tại) | Giữ riêng nếu muốn "% nhân" thật sự (phải đổi `pw()` → thay đổi cân bằng, KHÔNG đề xuất) |
| `bSpd` | **Gộp** vào `aspd`; ghi rõ sai khác nhỏ (mục 5.3) | Giữ riêng với tên "Tốc Đòn Thường" nếu chủ game không muốn đổi tick hồi chiêu skill |

---

## 5. Gộp Ngoại Công + Pháp Lực thành Công Kích chung

### 5.1 Kết luận: **KHẢ THI, RỦI RO THẤP, KHÔNG PHÁ CƠ CHẾ KỸ NĂNG ĐÃ FINAL**

Lý do (kiểm bằng code):
1. **Phép gộp đã tồn tại trong công thức từ 30/11 (`ATK_BASE`) và 05/12 (`CS.atk`).** Mọi nơi tính sát thương dùng `(S.dmgW+S.dmgM)`: `pw()` L6651, `gp()` L6652, thorns L6958, tooltip kỹ năng L9630, `powerOf` L6623, `getComputedCharacterStats` L6634.
2. **Không có kỹ năng nào đọc `dmgW` hay `dmgM` riêng.** Mọi chiêu đi qua `pw()` (hoặc `qcP(%)×pw()`); 3 phái Final (Thiên Cương, Mao Sơn, Trảm Yêu Ty) không có đường tắt.
3. **`dmgM` không còn nguồn trên phái đang chơi:** thẻ `dmgM` bị lọc bằng `WEAPONS[w].magic`, và chỉ bộ `phu` (Phù Chú, cũ) có cờ này. Vì vậy tất cả phái hiện tại chỉ rút thẻ `dmgW`.
4. **Đồ trang bị chỉ có `atk`** (→ `dmgW` qua `GK2S`).
5. **Bí tịch dùng `dmgW`** (3 chỗ trong `b:{…}`: `thaicuc`, `pas_1`, `sk_f`).

### 5.2 Việc cần làm khi gộp (không đổi số)
| Chỗ | Việc |
|---|---|
| `CARDS` L6526–6527 | Bỏ thẻ `dmgM`. Đổi nhãn thẻ `dmgW` thành "Công Kích", bỏ bộ lọc `!WEAPONS[w].magic`. |
| `BASE` | Bỏ `dmgM`; `dmgW` đổi tên `atk`. |
| `recalc` L6643 | `if(P.pf.phulinh)s.dmgM+=25` → `s.atk+=25` (nội tại cũ `phu`). |
| `pw()`, `gp()`, thorns, `CS.atk`, `powerOf`, tooltip | `(S.dmgW+S.dmgM)` → `S.atk`. Cùng giá trị. |
| `STATN`, `STAT_MAIN`, `nvDetailHTML` | Chỉ còn 1 dòng Công Kích. |
| `P.mods` (lưu checkpoint `cp.mods`) | **Cần bảng alias khi đọc** (xem mục 11): `resumeCP` gán `P.mods=cp.mods`, `recalc` làm `s[k]+=P.mods[k]`; khóa lạ sẽ ra `NaN`. |
| `WEAPONS[k].magic` | Giữ cờ (không dùng nữa), hoặc xóa. |

### 5.3 Điều cần chủ game biết về `wDmg` và `bSpd` (khác gộp `dmgM`)
- **Gộp `wDmg` → `atk`: không đổi sức mạnh.** Cả hai đi vào cùng tổng `1+(atk)/100+wDmg/100`. Thẻ "Tinh Luyện Binh Khí" +10% sẽ thành "+10 Công Kích".
- **Gộp `bSpd` → `aspd`: đổi nhỏ cho skill chủ động.** `aspd` còn làm nhanh hồi chiêu skill 1/3 và đòn Thần Giáng 1/2; `bSpd` thì không. Nếu gộp, mỗi thẻ "Khoái Kích" +10% làm skill hồi nhanh thêm khoảng +3,3% (và Thần Giáng +5% tốc đánh thường). Ảnh hưởng thật lên Kỹ năng Final: **nhỏ nhưng khác 0**, nên đặt thành **quyết định riêng ở mục 12 (Q2)**.

---

## 6. Chuẩn hóa đơn vị, cộng dồn, trần, thứ tự tính toán

### 6.1 Đơn vị
| Loại | Quy ước | Ví dụ |
|---|---|---|
| Điểm phẳng | số nguyên hoặc 1 chữ số thập phân, không đơn vị | Khí Huyết 100, Hộ Giáp 12 |
| Điểm theo thời gian | ghi rõ mẫu số | Hồi Khí Huyết "/5 giây", Hồi Dương Khí "/giây" |
| Phần trăm cộng thêm | lưu số điểm phần trăm (5 = 5%), **hiện "+5%"** | Tốc Chạy +20%, Tốc Ra Đòn +15% |
| Tổng phần trăm | chỉ dùng cho Sát Thương Hội Tâm (lưu 150, hiện "150%") | |
| Công Kích | **điểm**, 1 điểm = +1% sát thương chiêu (`ATK_BASE=100`) | Công Kích 142 = +42% |
| Kháng | % trên trần 65 | Chống Choáng Trói 30% |

Đổi `Tốc Đánh 120%`/`Chính Xác 100%` (tổng) thành "+20%" để mọi chỉ số cộng thêm đồng dạng.

### 6.2 Công thức cộng dồn (một công thức duy nhất)
```
Hiệu lực(k) = kẹpTrần_k( (Gốc_k + Σ Cộng phẳng_k) × (1 + Σ Nhân % nội tại_k) )
```
- **Cộng phẳng** (thẻ trong lượt, trang bị, bí tịch, Trúc Cơ Đan): **cộng với nhau**.
- **Nhân % nội tại phái** (ví dụ `thietcot` ×1,2 Khí Huyết, Thiên Cương P3 ×1,15 Khí Huyết và Hộ Giáp): **cộng với nhau** rồi nhân một lần (hiện đang nhân tuần tự, kết quả khác khi có ≥2 nguồn; chỉ xảy ra khi người chơi có 2 nguồn nhân cùng chỉ số: hiện không có).
- **Buff tạm** (mục 7) **nhân sau cùng**, không đi vào `S`, không đi vào lực chiến.

### 6.3 Trần
| Chỉ số | Trần đề xuất | Hiện tại | Ghi chú |
|---|---|---|---|
| Né Tránh | 50 | 60 (`recalc`) rồi 50 | bỏ 60; thẻ ghi "tối đa 50" |
| Giảm Hồi Chiêu | 40 | 40 | giữ |
| Chống Choáng Trói | 65 | 65 | giữ |
| Chống Tà Độc | 65 | 65 | giữ |
| Tỉ Lệ Hội Tâm | **100 (kẹp trong `S`)** | 100 chỉ trong `hit` | kẹp sớm để UI không hiện >100 |
| Giảm Hồi Thần Giáng | 50 | 50 | giữ |
| Phá Giáp | 100 **(đã có)**; đề xuất trần thiết kế 60 | 100 | chỉ áp trần mới nếu chủ game duyệt (Q4) |
| Tốc Ra Đòn | chưa có trần chiến đấu | không | xem 6.4 |
| Hút Huyết | chưa có trần chiến đấu | không | |
| Còn lại | không trần | | |

### 6.4 "Trần tính lực chiến" (khác trần chiến đấu)
Để lực chiến không tính phần vượt trần mà **không đổi chiến đấu**, bảng riêng `POWER_CAP` (chỉ dùng trong công thức lực chiến):
`critRate 100, critDmg 400, aspd 100, cdr 40, apen 60, lsteal 20, evasion 50, ccResist 65, curseResist 65, moveSpeed 60`.
Phần vượt hiện thẻ "đã vượt trần X, phần dư không tăng sức mạnh" ở UI (mục 10).

### 6.5 Thứ tự tính toán chuẩn (5 tầng)
```
Tầng 0  GỐC            BASE (Khí Huyết 100, Hội Tâm 5%, ...) + gốc ẩn nay phải hiện rõ (Né +5, Kháng khống chế theo phái)
Tầng 1  CỘNG PHẲNG     + thẻ trong lượt + trang bị + bí tịch + Trúc Cơ Đan
Tầng 2  NHÂN NỘI TẠI   × (1 + Σ% nội tại phái)  (chỉ Khí Huyết, Hộ Giáp, Dương Khí hồi...)
Tầng 3  KẸP TRẦN       theo bảng 6.3 → đây là S (chỉ số HIỆU LỰC) và S.CS
Tầng 4  BUFF TẠM       nhân/cộng tại điểm dùng (Cuồng Huyết Đan ×1,25, cờ Liên kích, buff phái)
Tầng 5  CÔNG THỨC CHIẾN ĐẤU   pw(), hit(), hurtPlayer() ...  (KHÔNG ĐỔI)
```
So với hiện tại (`recalc` L6640): thứ tự đã gần đúng; sai lệch cần sửa là trần Né kẹp ở hai nơi và việc `S.crit` không kẹp.

---

## 7. Chỉ số vĩnh viễn và tạm thời

| Loại | Gồm | Lưu ở | Tính vào lực chiến? | Hiện ở UI |
|---|---|---|---|---|
| **Vĩnh viễn (hồ sơ)** | `BASE`, trang bị đang mặc, bí tịch đã lĩnh ngộ, Trúc Cơ Đan (`save.trucco×20`), cấp chiêu tu luyện (`save.skc`, ảnh hưởng hệ số chiêu chứ không phải chỉ số) | `save` | **CÓ** | Màn Nhân Vật, Hành Nang (lobbyStats) |
| **Theo lượt (run)** | thẻ tu luyện (`P.mods`), +2 Khí Huyết mỗi cấp trong lượt, nội tại phái đang mở trong lượt | `cp.mods`, `cp.stacks` (mất khi hết lượt) | **KHÔNG** (chỉ hiện trong trận) | HUD trận / màn Kỹ Năng trong trận |
| **Tạm thời (buff có hạn)** | Cuồng Huyết Đan +25%, Liên kích (`comboReward`: +4% bạo, +5% sát thương), Lệnh bài/cờ/khiên của phái (`tyVOn` +25% tốc, `psBanner` +20%, `tnCloak` +30 bạo...), khiên (`P.shield`, `P.ward`), Bá Thể, trạng thái xấu | biến `P.*` | **KHÔNG** | Biểu tượng buff đầu thanh |

**Quy tắc đề xuất:**
1. Chỉ số **hồ sơ** (vĩnh viễn) và **trong lượt** phải hiện ở **hai cột tách nhau** trên màn chi tiết (mục 10), tổng hiệu lực = cột 1 + cột 2.
2. Lực chiến **ngoài trận** chỉ tính vĩnh viễn; lực chiến **trong trận** hiển thị riêng "Lực chiến lượt này" (vĩnh viễn + thẻ lượt), không cộng buff tạm.
3. Mọi buff tạm đi qua **một** bộ đọc (`tempMul(stat)`) thay vì rải `P.tyVOn()` ở từng nơi (việc tái cấu trúc, không làm trong đợt này).

---

## 8. Ảnh hưởng tới các phái

| Phái | Trạng thái | Ảnh hưởng của đề xuất |
|---|---|---|
| Thiên Cương, Mao Sơn, Trảm Yêu Ty | **FINAL** | `pw()` và `hit()` cho kết quả **giống hệt** khi gộp `dmgM`/`wDmg` (cùng tổng). Chỉ `bSpd→aspd` có chênh nhỏ ở tick hồi chiêu (Q2). Không sửa kỹ năng, không sửa VFX. |
| Cửu U Tông | đang hoàn thiện | Công thức Hồn Hỏa, Minh Tướng không đọc chỉ số đã gộp; không ảnh hưởng. |
| Phá Sát, Truy Nguyệt, Câu Hồn, Bạch Cốt | chưa Final | Truy Nguyệt/Phá Sát dùng `+3 Né` (`agile`) và Quyền/Đao `+10 kháng khống chế` hiện ẩn trong code: sẽ **đưa vào bảng "nguồn theo vũ khí" hiển thị** (mục 10), số giữ nguyên. |

Các số "ẩn theo vũ khí" cần chuẩn hóa thành bảng dữ liệu để UI và code dùng chung:
```
WEAPON_STAT_BONUS = { cung:{evasion:3}, truong:{evasion:3}, quyen:{ccResist:10}, dao:{ccResist:10} }
```
(giá trị giữ nguyên hiện tại).

---

## 9. Công thức lực chiến mới

### 9.1 Nguyên tắc
1. Lực chiến phản ánh **sức mạnh tổng hợp thật**: Sát thương × Độ bền, không cộng tuyến tính từng chỉ số.
2. **Không tính phần vượt trần** (`POWER_CAP`, mục 6.4).
3. Chỉ dùng chỉ số hồ sơ (vĩnh viễn). Không có `lv×25`.
4. Chỉ để hiển thị và so sánh đồ. **Không ảnh hưởng chiến đấu** (giữ nguyên nguyên tắc hiện tại).

### 9.2 Công thức
```
Công   O = ATKmul × HộiTâmMul × TốcMul × HồiChiêuMul × PháGiápMul
  ATKmul     = (100 + atk)/100
  HộiTâmMul  = 1 + min(critRate,100)/100 × (max(1,25 ; min(critDmg,400)/100) − 1)
  TốcMul     = 1 + (0,5×min(aspd,100) + 0,5×min(aspd,100)/3)/100       // đòn thường 1×, skill 1/3: đúng công thức chiến đấu hiện tại
  HồiChiêuMul= 1 / (1 − 0,5 × min(cdr,40)/100)                          // giả định 50% sát thương đến từ chiêu chủ động
  PháGiápMul = 1 + 0,25 × min(apen,60)/100                              // chỉ tác dụng với Tinh Anh/Trùm

Thủ    D = KhíHuyếtHiệuDụng × GiápMul × NéMul × HútMul × KhángMul × ThânPhápMul
  KhíHuyếtHiệuDụng = maxHp + hpRegen/5 × 30                              // cửa sổ 30 giây
  GiápMul    = (15 + def)/15                                             // nghịch đảo đúng đường cong 15/(15+giáp) trong hurtPlayer
  NéMul      = 1 / (1 − min(evasion,50)/100)
  HútMul     = 1 + 1,5 × min(lsteal,20)/100
  KhángMul   = 1 + 0,15 × (min(ccResist,65) + min(curseResist,65))/100
  ThânPhápMul= 1 + 0,2 × min(moveSpeed,60)/100

Tiện ích U = 1 + 0,0004×(maxMp−100) + 0,02×(mpRegen−6)

LỰC CHIẾN = round( 55 × sqrt( O × D × U ) )
```
Hệ số 55 chỉnh sao Lv1 gốc ≈ lực chiến hiện tại (565 → 571). Mọi hệ số (0,5; 0,25; 1,5; 0,15...) là **TẠM**, hiệu chỉnh khi duyệt.
Không dùng lực chiến để tính chiến đấu; `itemPower` giữ phương pháp hiệu hai trạng thái.

### 9.3 Mẫu so sánh (mô hình Python độc lập, chưa chạy trong game)
| Mẫu | Lực chiến cũ | Lực chiến mới | Nhận xét |
|---|---|---|---|
| A. Lv1 gốc | 565 | 571 | hiệu chuẩn |
| B. Lv30 (hp 400, giáp 20, công 60, hội tâm 12/175, tốc đánh 10, hồi chiêu 8, né 10...) | 4.835 | 2.638 | giảm: cũ cộng tuyến tính nên đồ rẻ lên điểm nhanh |
| C. Lv90 đủ đồ, **chạm trần** mọi chỉ số | 21.445 | 43.289 | tăng: tính đúng tính nhân |
| D. như C nhưng **vượt trần** (hội tâm 160, tốc đánh 250, hồi chiêu 90, phá giáp 200, né 90) | 28.620 | **43.289** | **bằng C** (phần vượt trần không tính); cũ lệch +33% |
| E. Nhồi giáp (hp 100, giáp 400) | 14.790 | 3.005 | cũ coi nhồi giáp ngang đồ Lv90; mới phản ánh đúng: không có sát thương |
| F. Nhồi tốc đánh 300 | 8.790 | 738 | cũ ×20 điểm/%; mới chặn ở trần 100 và vì không có công/độ bền |

Mẫu C và D lệch xa cũ vì mô hình mới có tính nhân. Mức tuyệt đối cần hiệu chỉnh C/B để thang điểm hợp lý với người chơi (đề xuất: sau khi duyệt, chạy 5–10 bộ đồ thật Lv30/60/90 và điều chỉnh hệ số 55).

### 9.4 Hiển thị
- Màn Nhân Vật: "Lực chiến" và tách 2 chỉ số phụ **Công Lực** (√O×đơn vị) và **Thủ Lực** (√D×đơn vị) để người chơi biết mình lệch bên nào.
- So sánh đồ ở Hành Nang: giữ "± lực chiến" (hiệu hai trạng thái) và thêm dòng "chỉ số vượt trần" nếu món đồ đẩy chỉ số qua trần.

---

## 10. Thiết kế giao diện Chi tiết chỉ số nhân vật

### 10.1 Nguyên tắc
- **Dữ liệu một nguồn:** bảng `STAT_DEF[k] = {nhóm, tên, đơn vị, mô tả, trần, cápLựcChiến, ẩn, trongLựcChiến}`. UI, tooltip, lực chiến, `GSTAT`, `STATN` đều đọc từ đây (thay 5 bảng song song hiện có: `STATN`, `GSTAT`, `STAT_MAIN`, `STAT_GRP`, `CARDS`).
- Mỗi chỉ số có ba dòng: **Tác dụng**, **Nguồn** (theo cột), **Công thức**.
- Khung giữ nguyên `khung3.webp` và bố cục 2 bảng của màn Nhân Vật (không thêm màn mới).

### 10.2 Bố cục (màn Nhân Vật, bảng phải "Thuộc Tính")
```
┌ Thuộc Tính ──────────────────────────┐
│ [Lực chiến 43.289]  Công Lực ▮▮▮▮▯  Thủ Lực ▮▮▮▯▯ │  ← mới
│ ─ Tab: Tổng quan │ Chiến đấu │ Trấn Tà │ Thần Giáng │
│ Cơ bản                               │
│  Khí Huyết        1.620   ⓘ          │
│  Hồi Khí Huyết    +0,6/5 giây ⓘ      │
│  Dương Khí        300     ⓘ          │
│  ...                                 │
│ Tấn công                             │
│  Công Kích        342  (+242 %)      │
│  Tỉ Lệ Hội Tâm    45%    (trần 100)  │
│  Tốc Ra Đòn       +40%   ▮▮▮▯▯ 40/100│
│  ...                                 │
└──────────────────────────────────────┘
```
- Hàng chỉ số: **tên – giá trị hiệu lực – thanh trần** (thanh ngắn "40/100" nếu có trần; **đổi màu xám + nhãn "Đã chạm trần"** khi hiệu lực = trần; phần dư hiển thị nhỏ "(+23 vượt trần)").
- Nhấn một hàng (hoặc nhấn giữ như xem chiêu) mở **thẻ chi tiết** (không đổi màn).

### 10.3 Thẻ chi tiết chỉ số (ví dụ Tốc Ra Đòn)
```
Tốc Ra Đòn                        +40%  (trần chiến đấu: không / trần lực chiến 100)
Tác dụng:   Rút ngắn nhịp đòn thường (×1) và làm hồi chiêu chủ động nhanh hơn
            (×1/3); đòn thường của Thần Giáng nhanh hơn ×1/2.
Công thức:  nhịp đòn = chu kỳ gốc ÷ (1 + Tốc Ra Đòn/100)
Nguồn:      Hồ sơ  +25   Trang bị +15 (Áo Hắc Vũ, Nhẫn Bạch Cốt)   Bí tịch +0
            Lượt này +15  (Thẻ Khoái Thủ ×2)                      Tạm thời +0
Tổng:       +40%   → nhịp đòn thường 0,61 s (gốc 0,85 s)
```
Hai cột **Hồ sơ** và **Lượt này** tách riêng (mục 7).

### 10.4 Các tab
| Tab | Nội dung |
|---|---|
| **Tổng quan** | Lực chiến, Công Lực/Thủ Lực, 8 chỉ số lõi (Khí Huyết, Dương Khí, Công Kích, Hộ Giáp, Hội Tâm, Tốc Ra Đòn, Thân Pháp, Né Tránh) |
| **Chiến đấu** | Tấn công đầy đủ (Sát Thương Hội Tâm, Giảm Hồi Chiêu, Phá Giáp, Hút Huyết, Tầm Chiêu) + Phòng thủ + Bổ trợ |
| **Trấn Tà** | Chống Choáng Trói, Chống Tà Độc; ghi rõ "quái hiện không bạo kích nên không có kháng bạo kích" |
| **Thần Giáng** | Uy Thần, Giảm Hồi, Tích Nộ, Giữ Nộ, bảng thần tướng đang dùng (giáp + tốc chạy cộng khi biến thân) |

Dị năng thẻ (`lifeOnKill, thorns, boom, pickup`) hiện ở một dòng **"Dị năng trong lượt"** dưới tab Chiến đấu (không cộng lực chiến).

### 10.5 Nguồn tăng: phân cột và nhãn
Mỗi nguồn có màu nhãn cố định: **Hồ sơ** (xám ngà), **Trang bị** (xanh phẩm), **Bí tịch** (vàng), **Trúc Cơ** (lam), **Thẻ lượt** (cam), **Phái** (màu phái), **Tạm thời** (tím, có đồng hồ đếm). Nguồn bằng 0 thì ẩn.
Với trang bị, liệt kê tối đa 3 món đóng góp nhiều nhất và "+N nguồn khác".

### 10.6 Cảnh báo chỉ số vô dụng
- Dòng phụ trên **đồ cũ** có `crRes`/`acc` sau migration được chuyển (mục 11) nên không còn xuất hiện.
- Nếu một chỉ số hiệu lực **vượt trần** khi trang bị đồ mới, Hành Nang hiện nhãn "vượt trần" cạnh dòng đó.

### 10.7 Kiểm UI
Khi code: soi 8 cỡ màn bắt buộc (550×278, 811×260, 667×375, 852×393, 932×430, 956×440, 1100×620, 1280×720) theo luật 10. Ở màn thấp: tab thành 2 hàng, thẻ chi tiết mở dạng lớp phủ cuộn được, không đè hàng chỉ số.

---

## 11. Bảng đối chiếu chỉ số cũ → mới, vị trí code, ảnh hưởng, migration

| Khóa cũ | Khóa mới | Hành động | Công thức đổi? | Vị trí code cần sửa | Ảnh hưởng chiến đấu | Migration dữ liệu lưu |
|---|---|---|---|---|---|---|
| `hp` | `maxHp` | đổi tên | không | `BASE` L6517, `CARDS`, `STATN`, 82 chỗ `S.hp` | không | alias `hp→maxHp` khi đọc `cp.mods` |
| `armor` | `def` | đổi tên | không | `BASE`, L6950, `CS.def` | không | alias |
| `dodge` | `evasion` | đổi tên, **xóa trần 60** | không (trần thực vốn 50) | L6646, `CARDS` ghi chú | **không** (trần thực đã là 50) | alias; thẻ `dodge` ghi "tối đa 50" |
| `speed` | `moveSpeed` | đổi tên | không | L7016, L7019, L8475 | không | alias |
| `regen` | `hpRegen` | đổi tên, **sửa nhãn "/5 giây"** | không | L6524, `GSTAT` L11329, L7027 | không | alias; **giá trị giữ nguyên** |
| `dmgW` | `atk` | đổi tên | không | `pw` L6651, `gp` L6652, thorns L6958, `CS` L6634, `powerOf`, `GK2S` L11326 | không | alias |
| `dmgM` | `atk` | **gộp** | không (đã cộng chung) | `CARDS` L6527 xóa, `recalc` L6643 | **không** | `cp.mods.dmgM` → cộng vào `atk` |
| `wDmg` | `atk` | **gộp** | không (đã cộng chung, 1%=1 điểm) | `pw`, `gp`, tooltip L9630, `CARDS` | **không** | `cp.mods.wDmg` → `atk` ×1; bí tịch `b:{wDmg:n}` → `b:{atk:n}` |
| `aspd` | `aspd` | giữ tên, đổi nhãn | không | L7216, L7219, L7242, L9059 | không | không |
| `bSpd` | `aspd` | **gộp** | cộng thêm tick skill ⅓ | L7216, L9059 | **nhỏ** (Q2) | `cp.mods.bSpd`, bí tịch `b:{bSpd}` → `aspd` |
| `crit` | `critRate` | đổi tên, **kẹp ≤100 trong S** | không | L6876, `STAT_MAIN` | không | alias |
| `critD` | `critDmg` | đổi tên | không | L6876, `STATN` | không | alias |
| `mp` | `maxMp` | đổi tên (hiển thị "Dương Khí") | không | 25 chỗ | không | alias |
| `mpR` | `mpRegen` | đổi tên | không | L7027 | không | alias |
| `area` | `area` | đổi nhãn "Tầm Chiêu" | không | `Ar()` L5489 | không | không |
| `cdr` | `cdr` | giữ | không | L7042 | không | không |
| `apen` | `apen` | đổi nhãn "Phá Giáp" | không | L6878 | không | không |
| `lsteal` | `lsteal` | giữ | không | L6882 | không | không |
| `acc` | `accuracy` | **ngưng rơi, ẩn UI** | không | `GSUB.vk`, `GSUB.nhan` | không (đang vô dụng) | dòng phụ cũ `accuracy` → `critRate` ×(2,5/3) khi `invList()` chuyển một lần (cờ `save.stat2`) |
| `crRes` | — | **xóa** | không | `GSUB` 5 ô, `STATN`, `nvDetail`, `CS` | **không** (đang vô dụng) | dòng phụ cũ `critResist` → `ccResist` (cùng hệ số) |
| `ccRes` | `ccResist` | đổi nhãn | không | L11001 | không | không |
| `cpRes` | `curseResist` | đổi nhãn | không | L11001 | không | không |
| `luck` | `luck` | đổi nhãn "Vận Số", hiện ở bảng chính | không | UI | không | không |
| `xp` | `expPct` | đổi tên | không | L6933 | không | alias |
| `dashCdr` | `dashCdr` | giữ | không | L7265… | không | không |
| `rage` | `rageGain` | đổi tên | không | L6852 | không | alias |
| `refund` | `rageRefund` | đổi tên | không | L6850 | không | alias |
| `godDmg` | `godDmg` | đổi nhãn "Uy Thần" | không | `gp()` | không | không |
| `godCdr` | `godCdr` | giữ | không | L6980… | không | không |
| `openBoost` | — | **xóa** | không | L6975 (`1+0,5×openBoost` → `1`) | **không** (luôn 0) | không có dữ liệu để chuyển |
| `lifeKill` | `lifeOnKill` | tách thành dị năng | không | L6917, `powerOf` bỏ | không | alias |
| `thorns` | `thorns` | tách thành dị năng, dùng `ATK_BASE` | không | L6958 | không (cùng giá trị) | không |
| `boom` | `boom` | tách thành dị năng | không | L6918 | không | không |
| `pickup` | `pickup` | tách thành dị năng | không | L7438 | không | không |

### 11.1 Các điểm migration cần cẩn thận (bắt buộc kiểm trước khi code)
1. **`P.mods` / `cp.mods`** (L10260, L10265): lưu cùng khóa BASE. Đổi tên khóa → mọi bản lưu cũ phải qua bảng alias, không thì `recalc` làm `s[k]+=…` thành **`NaN`** (vì `k in s` không được kiểm với `mods`, L6641). Bảng alias đề xuất `STAT_ALIAS={hp:'maxHp',dmgW:'atk',dmgM:'atk',wDmg:'atk',bSpd:'aspd',…}` áp ở `resumeCP` và ở mọi chỗ lặp `P.mods`. Thêm kiểm `if(k in s)` ở `recalc` để dữ liệu lạ không gây NaN.
2. **Đồ đã lưu (`gv:2`)**: dùng khóa chuẩn (`atk`, `critResist`, `accuracy`...) trong `mainStats/subStats`. Cần một bước chuyển **một lần** (cờ `save.stat2`, mẫu: `gearResplit`/`gearMigrateAll`) đổi `critResist`→`ccResist`, `accuracy`→`critRate`; gộp dòng phụ trùng (nếu món đã có `ccResist` thì cộng dồn, kẹp bằng `GSUBC`).
3. **Bí tịch (`b:{…}`)**: dữ liệu tĩnh trong code (không lưu trong save, save chỉ lưu số lượng phôi), chỉ cần đổi trong code.
4. **Màn tạo nhân vật / mô tả chiêu** (`SKD`, `qi(lv)`): các chuỗi mô tả viết "Ngoại công", "Nội công", "Công Kích": rà lại toàn file bằng grep trước khi sửa.
5. **Bảng lực chiến lưu sẵn?** Lực chiến không lưu, tính lại mỗi lần (kiểm `lobbyPower`, `#lbCp`, `#cpv`): không có dữ liệu cần chuyển.
6. **Test hồi quy bắt buộc sau khi code** (đã có sẵn công cụ): `test30/sect_smoke.js` (8 phái, 0 lỗi), `test25/hanhnang_so_sanh.js` (xem trước số), `test30/slots7.js`, kịch bản đo `pw()` trước/sau bằng một bộ chỉ số cố định cho 3 phái Final (phải ra **cùng số** khi chỉ gộp `dmgM`/`wDmg`).

### 11.2 Kế hoạch triển khai (nếu được duyệt)
| Bước | Nội dung | Rủi ro | Cách kiểm |
|---|---|---|---|
| **S0** | Thêm `STAT_DEF`, `STAT_ALIAS`, hàm `statKey(k)`; chưa đổi hành vi. Thêm kiểm `k in s` ở `recalc`. | thấp | `sect_smoke` |
| **S1** | Đổi nhãn (tên mới, đơn vị, "/5 giây"), sửa mô tả kháng. Giao diện chi tiết mới. | thấp | 8 cỡ màn |
| **S2** | Gộp `dmgM`, `wDmg` → `atk`; xóa `openBoost`; kẹp `critRate`; bỏ trần né 60. | thấp (cùng số) | so `pw()` trước/sau |
| **S3** | Migration đồ (`critResist`, `accuracy`) + `P.mods` | trung bình | test tải save cũ |
| **S4** | Công thức lực chiến mới + `POWER_CAP` | thấp (chỉ hiển thị) | so mẫu mục 9 |
| **S5** (tuỳ duyệt Q2) | Gộp `bSpd` → `aspd` | nhỏ, đụng skill CD | đo CD trước/sau trên 3 phái Final |
| **S6** | Tách dị năng khỏi bảng chỉ số | thấp | UI |

---

## 12. Câu hỏi cần chủ game quyết

| # | Câu hỏi | Đề xuất của tao |
|---|---|---|
| Q1 | Xóa `crRes` (kháng bạo kích) vì quái không bao giờ bạo kích, hay giữ vì sau này sẽ có quái bạo kích? | **Xóa**, chuyển đồ cũ sang Chống Choáng Trói |
| Q2 | Gộp `bSpd` vào `aspd` làm skill chủ động hồi nhanh thêm ~3,3% mỗi thẻ "Khoái Kích". Chấp nhận khác biệt này (có đụng skill Final), hay giữ `bSpd` riêng ("Tốc Đòn Thường") để không động tới skill? | Giữ riêng nếu "Final" nghiêm ngặt; gộp nếu chấp nhận khác biệt nhỏ. Cần mày chọn |
| Q3 | `acc` (Chính Xác): ngưng rơi, hay giữ vì sẽ làm quái có né? | **Ngưng rơi + ẩn**, giữ trường dữ liệu |
| Q4 | Có đặt trần chiến đấu thật cho Phá Giáp (60) và Tốc Ra Đòn (100)? Hiện chỉ trần lực chiến, **không đổi chiến đấu** | Chưa đặt; ghi nhận số đo thực rồi quyết |
| Q5 | Đồng ý đổi tên theo mục 4 (Dương Khí, Hội Tâm, Vận Số, Kinh Nghiệm...), hay giữ "Nội Lực"? | Đổi theo mục 4, tên cuối do mày quyết |
| Q6 | "Trấn Tà" định nghĩa là nhóm kháng (Chống Choáng Trói, Chống Tà Độc) có đúng ý? | Xác nhận |
| Q7 | Dị năng (`lifeOnKill, thorns, boom, pickup`) tách khỏi bảng chỉ số và **không tính lực chiến** có chấp nhận? | Đồng ý |
| Q8 | Công thức lực chiến mục 9 (căn bậc hai của Công × Thủ): đồng ý hướng; hệ số chỉnh sau khi chạy với 5–10 bộ đồ thật | Đồng ý hướng |
| Q9 | Hiển thị Hồi Khí Huyết "/5 giây" giữ số cũ, hay đổi sang "/giây" (nhân 0,2 mọi giá trị đồ/thẻ, đổi số hiển thị nhưng không đổi hiệu lực)? | Giữ "/5 giây" |
| Q10 | Có cho hiện `Vận Số` (`luck`, ảnh hưởng tỉ lệ rơi) trong bảng chỉ số chính? | Có |

## 13. Không làm trong phạm vi này
- Không đổi hệ số kỹ năng (% Công Kích), công thức `pw()`, `hit()`, `hurtPlayer()`, đường cong giáp.
- Không đổi VFX, asset, kit của 8 phái.
- Không đổi bảng XP, tỉ lệ rơi, cường hóa, bộ trang bị.
- Không sửa source cho tới khi mày duyệt thiết kế và trả lời Q1–Q10.
