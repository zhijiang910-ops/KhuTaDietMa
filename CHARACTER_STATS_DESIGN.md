# CHARACTER_STATS_DESIGN.md · Chuẩn hóa và tinh giản hệ thống chỉ số nhân vật

Trạng thái: **BẢN THIẾT KẾ v4 (cập nhật theo quyết định Q11, Q23–Q29). S0 ĐÃ LÀM (mã chuẩn bị, không đổi hành vi, xem mục 14). Chờ duyệt trước khi sang S1.**
Source đối chiếu: `game/index.html` ở commit `f93ecc8` (HEAD `main`, 06/12). Số dòng `L…` là dòng trong file đó.
Mọi số "đề xuất" là TẠM, chưa cân bằng. Tài liệu không đổi cơ chế kỹ năng; chỗ nào có thể chạm vào cơ chế đều được ghi riêng ở mục 12 để chủ game quyết.

**Lưu ý về nguồn đọc:** `GAME_AUDIT_MASTER.md` **không tồn tại** trong repo (đã kiểm `main` và cả 3 nhánh còn lại). Tao dùng `GAME_SYSTEM_MASTER.md` (đã đọc, mục 1, 3, 6, 7.2) và đối chiếu thẳng với code. Nếu có file audit ở nơi khác, đưa lại để đối chiếu thêm.
Các con số lực chiến mẫu ở mục 9 được tính bằng một mô hình Python riêng (không chạy trong game). Việc đếm nơi sử dụng chỉ số làm bằng grep/regex trên source, chưa chạy kiểm thử trong trận.

---

## 0. Nhật ký quyết định của chủ game (v2) và cách đã áp dụng

| # | Quyết định | Cách áp dụng trong tài liệu |
|---|---|---|
| 1 | Gộp Ngoại Công, Pháp Lực, Uy lực vũ khí thành nhóm Công kích; **bắt buộc hồi quy sát thương phái Final**; phân biệt Công kích phẳng và Công kích % | Mục 5. Hai khóa dữ liệu `atk` (phẳng) và `atkPct` (%); công thức cộng chung **giữ nguyên** nên số y hệt. Quy trình hồi quy ở mục 5.4 |
| 2 | Không gộp `bSpd` vào `aspd`; giữ hành vi hiện tại; sau Alpha tách Tốc đánh / Giảm hồi chiêu kỹ năng / Giảm hồi Thần Giáng độc lập | `aspd` và `bSpd` giữ nguyên 2 khóa và hành vi. Lộ trình tách ở mục 6.6 (**chờ cân bằng Alpha**) |
| 3 | Loại Chính Xác và Kháng Bạo Kích khỏi pool trang bị Lv90; migration không trùng dòng, không vượt roll, không mất vật phẩm | Mục 11.2: thuật toán migration đồ có chứng minh bất biến |
| 4 | Bỏ `openBoost` nếu xác nhận không có nguồn/cơ chế phụ thuộc | **Đã xác nhận** (mục 3.1): chỉ có 2 lần xuất hiện trong toàn file (khai báo `BASE` và 1 chỗ đọc L6975); không thẻ, đồ, bí tịch, nội tại nào cộng. Bỏ được, hiệu lực giữ nguyên (hệ số `ob=1`) |
| 5 | Tên dễ hiểu, không Việt hóa quá mức | Mục 4: dùng đúng tên chủ game liệt kê. Bỏ các tên đề xuất cũ (Dương Khí, Hội Tâm, Vận Số...) |
| 6 | **Trấn Tà không phải nhóm kháng**. Là nhóm thuộc tính chuyên biệt trên trang bị (Tru Tà, Trảm Quỷ, Trấn Hồn, Diệt Yêu, Phá Thi, Phá Tà + bổ trợ thiết kế sau), tách khỏi Phòng thủ và dòng phụ thường; **chưa triển khai** | Mục 2 và 4.3: Trấn Tà chỉ được ghi là nhóm dự trữ, **không có khóa, không có công thức, không có ô** trong bảng 26 chỉ số. Kháng khống chế và Kháng tà độc **trở về nhóm Phòng thủ** |
| 7 | Sửa mô tả sai đơn vị Hồi sinh lực và Kháng Tà Độc theo hành vi thực tế, không đổi sức mạnh | Mục 3.3 (mục 5, 6) và bảng 4.1: chỉ đổi chữ |
| 8 | Một nguồn giới hạn chỉ số; thay đổi ảnh hưởng sức mạnh phải đánh dấu và chờ duyệt | Mục 6.3 (`STAT_DEF` là nguồn duy nhất của trần) và **mục 6.7: bảng dấu ⚠ mọi thay đổi có thể ảnh hưởng sức mạnh thật** |
| 9 | Công thức lực chiến chỉ là baseline thử nghiệm; kiểm chứng bằng Combat Lab với 4 vai trò (Tank, Buff, DPS cận chiến, Dame tầm xa) | Mục 9: đánh dấu BASELINE, đặc tả Combat Lab, tiêu chí chấp nhận |
| 10 | Bốn dị năng cần mô tả rõ nguồn, tác dụng, cộng dồn; **chưa tự loại bỏ** | Mục 4.2: bảng mô tả đầy đủ (đọc từ code). Không loại bỏ, không tách khỏi lực chiến cho tới khi duyệt |
| 11 | Migration bắt buộc có alias cho `cp.mods` và khóa cũ, backup save, kiểm NaN, dữ liệu thiếu, chạy nhiều lần, bảo toàn trang bị | Mục 11: giao thức migration + bộ kiểm thử |
| 12 | Cập nhật tài liệu theo các quyết định trên | Tài liệu này |

**Thay đổi lớn so với bản đầu:** (a) **giữ nguyên khóa chạy (runtime key)** của đa số chỉ số (`hp, armor, dodge, speed, regen, mp, mpR, crit, critD...`) thay vì đổi sang `maxHp`, `def`..., để giảm rủi ro NaN khi đọc bản lưu cũ. Chỉ 3 khóa đổi: `dmgW→atk`, `dmgM→atk` (gộp), `wDmg→atkPct`. (b) Số chỉ số tăng từ 24 lên **26** vì hai quyết định: giữ `bSpd` (quyết định 2) và giữ `atkPct` riêng khỏi `atk` (quyết định 1).

**Quyết định bổ sung (v3):**

| # | Quyết định | Cách áp dụng |
|---|---|---|
| Q4 | Giữ nguyên giới hạn chiến đấu hiện tại; chờ Alpha mới cân bằng Xuyên phòng thủ, Tốc đánh... | Không đặt trần mới (6.7 mục h). Chỉ `cap.power` (không đụng chiến đấu) |
| Q12 | Giữ công thức Công kích hiện tại; tách **dữ liệu** phẳng/%; chưa chuyển sang nhân | Mục 5.2 (đã đúng hướng) |
| Q13 | 4 phái đại diện Combat Lab: Mao Sơn (Dame xa), Trảm Yêu Ty (DPS cận), Thiên Cương (Tank cận), Cửu U Tông (Buff xa) | Mục 9.2 |
| Q14 | 5 `enemyFamily`: Quỷ tộc, Linh thể, Yêu tộc, Thi quái, Tà vật; **tách khỏi `enemyRank`**. Trấn Tà Alpha có 6 thuộc tính | Mục 4.3 (đề xuất, **chưa triển khai**) |
| Q15 | Trấn Tà là **dòng riêng** (không chiếm dòng chính/phụ), chỉ Vũ khí và Hộ phù, tối đa 1 dòng/món; tỉ lệ và phẩm yêu cầu chưa chốt | Mục 4.3.3 |
| Q16 | Chưa tính Trấn Tà vào lực chiến chung | Mục 4.3.5, 9.1 |
| Q17 | Giữ `lifeKill, thorns, boom, pickup` làm dị năng trong trận; không vào pool trang bị thường; có thể làm vũ khí Boss sau; không tính lực chiến hồ sơ | Mục 4.2, 9.1 |
| Q18 | Giữ tên **Tốc đánh thường** (`bSpd`) và **Tốc đánh** (`aspd`); tooltip mô tả đúng hành vi; chưa gộp | Mục 4.1 (ghi chú tooltip) |
| Q19 | Ngừng tạo Chính Xác và Kháng Bạo Kích trên **mọi trang bị, mọi cấp**; kiểm toàn bộ nguồn tạo và tẩy luyện; migration không trùng dòng, không mất vật phẩm | Mục 11.2 (đã kiểm nguồn, **phát hiện mới về kích thước pool**) |
| Q20 | Neo lực chiến theo nhân vật **Lv1 không trang bị**; hệ số vẫn baseline thử nghiệm | Mục 9.1 |
| Q21 | Giữ 3 bản backup gần nhất + 1 bản trước migration; kiểm giới hạn dung lượng | Mục 11.3 (đã đo) |
| Q22 | Developer chỉnh tham số trong Combat Lab, **tách khỏi save chính** | Mục 9.2 |
| — | Chưa triển khai Trấn Tà, chưa đổi công thức chiến đấu, chưa cân bằng. **S0 được phép chuẩn bị nhưng không đổi hành vi chiến đấu hoặc dữ liệu trang bị thực tế khi chưa duyệt** | Mục 11.5 |

**Quyết định bổ sung (v4):**

| # | Quyết định | Cách áp dụng |
|---|---|---|
| Q11 | Giữ 2 dòng chính và 0/1/2/3/4/5/6 dòng phụ cho 7 phẩm; Thiên Phẩm Áo, Nón, Đai **không** được chỉ có 3 dòng phụ. Đề xuất thêm Hồi sinh lực (Áo), Hồi nội lực (Nón), Sinh lực % (Đai); đối chiếu `GMAIN/GSUB`; không phù hợp thì báo phương án thay. Giữ cấp, phẩm, cường hóa, roll tương đối; chấp nhận tăng sức mạnh, chưa tăng hệ số roll | Mục 11.2: **Áo: Hồi sinh lực đã nằm sẵn trong bể Áo nên không dùng được, đề xuất `maxMp`**; Nón `mpRegen` dùng được; Đai `Sinh lực %` dùng được nhưng là **stat mới chưa tồn tại** (`hpPct`). Đã chạy thử migration trên 4.771 món (mục 14) |
| Q23 | Bonus Trấn Tà tấn công cộng chung trong nhóm, nhân một lần; sau phòng thủ và chí mạng, trước khi trừ HP và hút sinh lực; kiểm pipeline không áp hai lần hay bỏ sót DoT/triệu hồi/Thần Giáng | Mục 4.3.6: đã liệt kê **mọi** đường gây sát thương lên quái (chỉ 3 hàm trừ HP) |
| Q24 | Giữ 5 họ; mỗi quái một `enemyFamily` chính; gửi lại 6 dòng chưa thống nhất | Mục 4.3.1b |
| Q25 | Hộ Đạo: chỉ từ yêu ma, không giảm bẫy môi trường/tự mất máu/đánh đổi sinh lực; baseline 5%, trần riêng thử nghiệm 20% | Mục 4.3.7 (đã kiểm: bẫy gọi cùng `hurtPlayer`, cần thẻ nguồn) |
| Q26 | Nhiếp Hồn baseline +10% Linh Hồn rơi từ quái; không áp cho nhiệm vụ, rương, phân giải, nguyên liệu đổi vũ khí Boss; xử lý phần lẻ | Mục 4.3.8 |
| Q27 | Chỉ Vũ khí và Hộ phù; tỉ lệ thử nghiệm theo phẩm (Phàm 0, Linh 0, Huyền 0, Địa 30%, Thiên 60%, Thánh 100%, Hỗn Độn 100% (khóa)); vũ khí Boss cố định theo thiết kế riêng | Mục 4.3.3 |
| Q28 | Đồ cũ nhận Trấn Tà qua **Khắc Ấn tại Rèn Đúc** trong tương lai; không tự cấp khi migration; chưa chốt chi phí | Mục 4.3.3 |
| Q29 | Combat Lab hỗ trợ Solo và đo hỗ trợ nhóm bằng đồng minh giả lập; không multiplayer | Mục 9.2 |
| S0 | Được phép: STAT_DEF, alias, backup (đọc save thật, thử trên bản sao), test hồi quy, kiểm NaN và dữ liệu thiếu. **Cấm:** đổi công thức chiến đấu, sửa skill Final, chạy migration trên save thật, triển khai Trấn Tà | Mục 14 (báo cáo) |

Mọi hệ số, tỷ lệ và trần mới chỉ là **baseline thử nghiệm**, chưa cân bằng chính thức.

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

## 2. Phân loại

6 nhóm theo yêu cầu. **Trấn Tà đã định nghĩa lại theo chủ game:** nhóm thuộc tính chuyên biệt trên trang bị, chưa triển khai.

| Nhóm | Trạng thái | Nội dung |
|---|---|---|
| 1. Cơ bản | đang chạy | Sinh lực, Hồi sinh lực, Nội lực, Hồi nội lực, Tốc chạy |
| 2. Tấn công | đang chạy | Công kích, Công kích %, Tỷ lệ chí mạng, Sát thương chí mạng, Tốc đánh, Tốc đánh thường, Giảm hồi chiêu, Xuyên phòng thủ, Hút sinh lực, Phạm vi chiêu |
| 3. Phòng thủ | đang chạy | Phòng thủ, Né tránh, Kháng khống chế, Kháng tà độc |
| 4. Bổ trợ | đang chạy | May mắn, Kinh nghiệm, Giảm hồi Lướt (+ 4 dị năng, mục 4.2) |
| 5. Thần Giáng | đang chạy | Uy lực Thần Giáng, Giảm hồi Thần Giáng, Hiệu suất tích Nộ, Giới hạn hoàn Nộ |
| 6. **Trấn Tà** | **CHƯA TRIỂN KHAI** (đã có đề xuất Alpha ở 4.3) | 6 thuộc tính Alpha: Tru Tà, Trảm Quỷ, Trấn Hồn, Diệt Yêu, Hộ Đạo, Nhiếp Hồn. **Dòng riêng** trên Vũ khí và Hộ phù. Tách khỏi Phòng thủ và khỏi dòng phụ thông thường. Không nằm trong bảng 26 chỉ số |

Những gì tài liệu này **cam kết** với Trấn Tà: (1) không tái sử dụng tên `Kháng khống chế`, `Kháng tà độc` cho nhóm này; (2) khi bảng chỉ số có chỗ hiển thị, dành riêng một nhóm "Trấn Tà" trống (ẩn khi chưa có dữ liệu); (3) khóa dữ liệu tương lai dùng tiền tố riêng (đề xuất `tt_`) để không đụng 26 chỉ số; (4) không đưa vào pool dòng phụ, không tính lực chiến, không có migration. Các câu hỏi thiết kế còn thiếu ở mục 12.2.

---

## 3. Phát hiện (bản cập nhật)

Mục 3.1–3.4 (bản đầu, giữ nguyên) nằm ngay bên dưới phần cập nhật này. Điểm cập nhật sau phản hồi:

- **`openBoost` ĐÃ XÁC NHẬN bỏ được.** Kiểm lại toàn file: `grep -c openBoost` = 2 (một ở `BASE`, một ở L6975 `const ob=1+0.5*S.openBoost`). Không có thẻ (`CARDS`), trang bị (`GK2S`), bí tịch (`b:{}`), nội tại, thần tướng hay `P.mods` nào đặt khóa này. Bỏ khóa và sửa L6975 thành `ob=1` cho **cùng kết quả** hiện tại.
- **`crRes` và `acc` chỉ bị loại khỏi pool trang bị Lv90 và khỏi UI.** Khóa dữ liệu `crRes`, `acc` tạm giữ ẩn để đọc bản lưu cũ (quyết định 3 chỉ yêu cầu loại khỏi pool).
- **Mô tả sai cần sửa (chỉ đổi chữ, quyết định 7):**
  1. Hồi sinh lực: nhãn hiện "/giây" nhưng thực tế `regen×0,2` mỗi giây, tức `regen` mỗi 5 giây. Nhãn đúng: **"Hồi sinh lực (mỗi 5 giây)"**; giá trị giữ nguyên.
  2. Kháng Tà Độc: mô tả hiện "Giảm Độc, Nguyền, Chảy Máu, Thiêu" nhưng code chỉ áp lên trạng thái người chơi `doc`. Nhãn đúng: **"Kháng tà độc: giảm thời gian và sát thương của trạng thái Độc lên người chơi (tối đa 65%)"**.
  3. Thẻ Né tránh ghi "tối đa 60%": thực tế hiệu lực tối đa 50% (đã gồm 5 gốc ẩn). Nhãn đúng: "tối đa 50%". (Không đổi sức mạnh vì trần 50 đã là trần thực.)


### Chi tiết 3.1–3.4 (bản đầu)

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

## 4. BẢNG CHỈ SỐ ĐỀ XUẤT CUỐI CÙNG

### 4.1 Bảng đầy đủ: 26 chỉ số đang chạy + 1 chỉ số đề xuất mới (`hpPct`)

Cách đọc: **Phạm vi**: **HS** = hồ sơ (vĩnh viễn, tính ở sảnh), **TR** = trong lượt (thẻ tu luyện, mất khi hết lượt). **Nguồn**: **T** thẻ tu luyện lượt, **Đ** trang bị, **B** bí tịch, **N** nội tại/Trúc Cơ Đan. Khóa "cũ" chỉ khác khi có ghi chú. **Trạng thái**: GIỮ / GỘP / ĐỔI NHÃN / CHỜ CÂN BẰNG.
Số cộng thẻ lấy từ `CARDS` (L6520), trần lấy từ code hiện tại (xem cột Giới hạn).

| # | Tên hiển thị | Khóa (code) | Đơn vị | Tác dụng | Công thức (đang chạy) | Nguồn tăng | Giới hạn | Phạm vi | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|
| **Cơ bản** | | | | | | | | | |
| 1 | Sinh lực | `hp` | điểm | Máu tối đa | `100 + Σphẳng`, rồi nhân nội tại (Thiết Cốt ×1,2; Thiên Cương P3 ×1,15) | T +12 · Đ (main Áo/Ngọc bội/Nón/Đai, sub) · B · N (Trúc Cơ +20/viên; +2 mỗi cấp trong lượt) | không | HS + TR | GIỮ |
| 2 | Hồi sinh lực | `regen` | điểm **mỗi 5 giây** | Hồi máu theo thời gian | `P.hp += regen×0,2×dt` | T +1,5 · Đ · B | không | HS + TR | GIỮ, **sửa nhãn đơn vị** |
| 3 | Nội lực | `mp` | điểm | Nội lực tối đa (xài chiêu) | `100 + Σphẳng` | T +15 · Đ · N | không | HS + TR | GIỮ |
| 4 | Hồi nội lực | `mpR` | điểm/giây | Hồi nội lực | `P.mp += mpR×dt`; Linh Khí (cũ) ×1,6 | gốc 6 · T +1,2 · Đ · B · N | không | HS + TR | GIỮ |
| 5 | Tốc chạy | `speed` | % cộng thêm | Tốc di chuyển | `210 × (1 + speed/100)` px/s | T +5 (≤10 lần) · Đ · B | không | HS + TR | GIỮ |
| **Tấn công** | | | | | | | | | |
| 6 | Công kích | `atk` (cũ `dmgW`, `dmgM`) | điểm (**phẳng**) | +1 điểm = +1% sát thương chiêu (`ATK_BASE`=100) | Hệ số sát thương `pw() = 1 + (atk + atkPct)/100` (phẳng và % **cộng chung một nhóm**, xem 5.2) | T +8 · Đ (main Vũ khí/Nhẫn) · B · N | không | HS + TR | **GỘP** `dmgW`+`dmgM`; ⚠ không đổi số |
| 7 | Công kích % | `atkPct` (cũ `wDmg`) | % | +1% = +1% sát thương chiêu, **cùng nhóm cộng với Công kích** | như dòng 6 | T +10 · B | không | HS + TR | **GỘP tên**: `wDmg`→`atkPct`; hiện thành dòng riêng "Công kích %" |
| 8 | Tỷ lệ chí mạng | `crit` | % | Xác suất bạo kích | `P = min(100, crit + thưởng Liên kích − kháng bạo kích quái)`; gốc 5 | T +3 · Đ · B · N | **100** (hiện chỉ kẹp trong `hit()`; đề xuất kẹp cả trong `S`, không đổi sức mạnh) | HS + TR | GIỮ |
| 9 | Sát thương chí mạng | `critD` | % (tổng, gốc 150) | Hệ số khi bạo kích | `d ×= max(1,25 ; (critD − kháng bạo quái×0,5)/100)` | T +12 · Đ · B | không | HS + TR | GIỮ |
| 10 | Tốc đánh | `aspd` | % cộng thêm | Nhịp đòn thường **và** tốc hồi chiêu skill (×1/3) và đòn Thần Giáng (×1/2) | đòn thường `max(cd ; 0,85)/(1+(aspd+bSpd)/100)`; tick hồi chiêu skill `×(1+aspd/300)`; đòn Thần Giáng `×(1+aspd/200)` | T +7 · Đ · B | không | HS + TR | GIỮ nguyên hành vi; **CHỜ CÂN BẰNG ALPHA** (tách chức năng, 6.6) |
| 11 | Tốc đánh thường | `bSpd` | % | Chỉ nhịp đòn thường (**tên giữ, Q18**) | `asp = 1 + aspd/100 + bSpd/100` (chỉ đòn thường) | T +10 · B · (Đ qua alias cũ `GS2K`) | không | HS + TR | GIỮ nguyên hành vi; **CHỜ CÂN BẰNG ALPHA** |
| 12 | Giảm hồi chiêu | `cdr` | % | Giảm hồi chiêu skill chủ động (không áp cho đại chiêu X) | `cd × (1 − min(40,cdr)/100) × (1 − 0,06×(cấp tu luyện−1))` | Đ · B | **40** | HS | GIỮ |
| 13 | Xuyên phòng thủ | `apen` | % | Bỏ qua một phần giáp, **chỉ với Tinh Anh/Trùm** | `giáp quái ×= (1 − min(100,apen)/100)`; rồi `d ×= 50/(50+giáp)` | Đ | 100 (trong `hit`) | HS | GIỮ |
| 14 | Hút sinh lực | `lsteal` | % | Hồi máu theo sát thương gây ra bởi đòn của người chơi (`src==='h'`) | `heal(d × lsteal/100)` | Đ | không | HS | GIỮ (đổi nhãn từ "Hút huyết") |
| 15 | Phạm vi chiêu | `area` | % | Mở rộng vùng của chiêu có gọi `Ar()` | `Ar() = 1 + area/100 + (thương ý 0,2)` | T +6 (≤10 lần) · B | không | HS + TR | GIỮ (tác dụng không đồng đều giữa chiêu) |
| **Phòng thủ** | | | | | | | | | |
| 16 | Phòng thủ | `armor` | điểm | Giảm sát thương nhận | `d ×= 15/(15 + armor)` | T +2 · Đ · B · N (Thiết Cốt +8; Thiên Cương P3 ×1,15; Thần Giáng +giáp thần) | không | HS + TR | GIỮ |
| 17 | Né tránh | `dodge` | % | Né đòn của quái | `evasion = min(50, 5 + dodge + (Cung/Trượng +3))`; `P(trúng) = clamp((100 − evasion)/100 ; 0,40 ; 1,00)` | T +3 (≤12 lần) · Đ · B | **50** (đề xuất bỏ trần 60 thừa trong `recalc`; sức mạnh không đổi) | HS + TR | GIỮ |
| 18 | Kháng khống chế | `ccRes` | % | Rút ngắn **Choáng** và **Chậm** lên người chơi | `thời gian ×= 1 − min(65, ccRes + (Quyền/Đao +10))/100` | Đ | **65** | HS | GIỮ (đã **bỏ khỏi nhóm Trấn Tà**) |
| 19 | Kháng tà độc | `cpRes` | % | Giảm thời gian và sát thương của trạng thái **Độc** lên người chơi | `thời gian, sát thương ×= 1 − min(65,cpRes)/100` | Đ | **65** | HS | GIỮ, **sửa mô tả** |
| **Bổ trợ** | | | | | | | | | |
| 20 | May mắn | `luck` | điểm | Tăng tỉ lệ rơi đồ/nguyên liệu/rương | cộng 0,003–0,004 vào xác suất mỗi điểm (từng nơi) | T +5 | không | TR | GIỮ (đổi nhãn "Cơ duyên"→"May mắn"; hiện trong bảng chính) |
| 21 | Kinh nghiệm | `xp` | % | Tăng EXP nhận | `EXP ×= 1 + xp/100` | T +8 | không | TR | GIỮ (đổi nhãn từ "Tu vi nhận") |
| 22 | Giảm hồi Lướt | `dashCdr` | % | Giảm hồi chiêu Lướt | `dashCd = base × (1 − dashCdr/100)` | T +12 (≤4 lần) · B | không | HS + TR | GIỮ |
| **Thần Giáng** | | | | | | | | | |
| 23 | Uy lực Thần Giáng | `godDmg` | % | Tăng sát thương khi biến thân | `gp = mult × (1 + 0,7×(h−1)) × (1 + godDmg/100)` (h = hệ số Công kích) | T +12 · B | không | HS + TR | GIỮ |
| 24 | Giảm hồi Thần Giáng | `godCdr` | % | Rút hồi chiêu Thần Giáng | `cd × (1 − min(50,godCdr)/100)` | T +8 (≤6 lần) | **50** | TR | GIỮ; **CHỜ CÂN BẰNG ALPHA** (tách 3 chức năng) |
| 25 | Hiệu suất tích Nộ | `rage` | % | Tích Nộ nhanh hơn | `Nộ += v × (1 + (rage + thưởng Liên kích)/100)` | T +15 (≤8 lần) | không | TR | GIỮ |
| 26 | Giới hạn hoàn Nộ | `refund` | điểm Nộ (gốc 40) | Trần Nộ hoàn lại khi hạ quái trong lúc Thần Giáng | `hoàn tối đa = refund` | T +10 (≤4 lần) | không | TR | GIỮ |
| 27 | Sinh lực % (**MỚI, đề xuất**) | `hpPct` | % | Nhân Sinh lực tối đa; chỉ xuất hiện làm dòng phụ Đai (Q11) | Nhân nội tại: `hp ×= (1 + hpPct/100)` ở tầng 2 của `recalc` (cùng chỗ Thiết Cốt ×1,2) | Đ (dòng phụ Đai) | không (baseline cap dòng phụ 3%) | HS | **CHỜ CÀI (S2)**; chưa tồn tại trong `BASE`, `recalc`, `GSTAT`; baseline thử nghiệm |

**Tooltip bắt buộc cho hai chỉ số tốc đánh (Q18, chưa gộp):**
- *Tốc đánh* (`aspd`): "Tăng tốc độ đòn thường. Đồng thời làm kỹ năng chủ động hồi chiêu nhanh hơn (hiệu lực bằng 1/3) và đòn thường của Thần Giáng nhanh hơn (hiệu lực bằng 1/2)."
- *Tốc đánh thường* (`bSpd`): "Chỉ tăng tốc độ đòn thường. Không ảnh hưởng hồi chiêu kỹ năng hay Thần Giáng."
Hai chỉ số cộng chung khi tính nhịp đòn thường: `nhịp = max(chu kỳ ; 0,85) / (1 + (Tốc đánh + Tốc đánh thường)/100)`.

**Đã xóa/ẩn (không nằm trong 26):** `dmgM` (gộp vào #6), `openBoost` (xóa, đã xác nhận), `crRes` và `acc` (ngừng tạo trên mọi trang bị, mọi cấp (Q19), ẩn khỏi UI; khóa giữ ẩn để đọc bản lưu cũ, xóa hẳn khi chủ game duyệt sau migration ổn định).

### 4.2 Bốn dị năng (mô tả đầy đủ, **chưa loại bỏ**)

**Quyết định Q17:** giữ `lifeKill`, `thorns`, `boom`, `pickup` làm **dị năng trong trận** (nguồn: thẻ tu luyện). **Không đưa vào pool trang bị thường.** Có thể dùng cho vũ khí Boss về sau (chưa thiết kế). **Không tính vào lực chiến hồ sơ** vì chỉ tồn tại trong trận. Hiển thị tách khỏi 26 chỉ số.

| Dị năng | Khóa | Nguồn cấp | Tác dụng (đọc từ code) | Cộng dồn | Giới hạn | Phạm vi |
|---|---|---|---|---|---|---|
| Hồi sinh khi hạ quái | `lifeKill` | Thẻ **Hấp Huyết** +1/lần, tối đa 5 lần | Mỗi quái bị hạ (`kill`, L6917): `heal(lifeKill)`, hồi **lượng phẳng** (không %), im lặng (không hiện số) | tuyến tính theo số lần rút thẻ (1–5 máu mỗi quái) | thẻ tối đa 5; **không có trần chỉ số** | TR |
| Phản chấn | `thorns` | Thẻ **Phản Chấn** +12/lần, tối đa 5 lần | Khi bị đánh (`hurtPlayer`, L6958), phản lại kẻ chạm vào: `thorns × (1 + (atk+atkPct)/100)` (hiện đang dùng `/100` cứng, sẽ đổi sang `ATK_BASE`, cùng giá trị) | tuyến tính 12→60 | thẻ tối đa 5 | TR |
| Bạo liệt | `boom` | Thẻ **Bạo Liệt** +1/lần, tối đa 3 lần | Khi hạ quái (L6918), xác suất `10%×boom` (10/20/30%) nổ vòng bán kính 62 gây `14×pw()` sát thương + lửa; **chỉ ở dạng nhân vật (không Thần Giáng)** | xác suất cộng tuyến tính | thẻ tối đa 3 (tối đa 30%) | TR |
| Tầm hút | `pickup` | Thẻ **Linh Khí Thu Nạp** +30%/lần, tối đa 4 lần | Bán kính hút vật phẩm `75 × (1 + pickup/100)` px (75 → 165 px) | tuyến tính | thẻ tối đa 4 | TR |

Lực chiến: `powerOf` hiện tính `lifeKill×50` (sẽ bỏ khỏi baseline theo Q17); baseline mục 9 **không tính cả bốn**.

### 4.3 Trấn Tà (Alpha): ĐỀ XUẤT, **CHƯA TRIỂN KHAI**

Mọi thứ dưới đây là thiết kế để chủ game duyệt. Không có dòng code nào được viết, không có migration, không đụng 26 chỉ số.

#### 4.3.1 `enemyFamily` tách khỏi `enemyRank` (Q14)
| Trục | Ý nghĩa | Giá trị | Hiện trạng |
|---|---|---|---|
| `enemyRank` | **Bậc** quái (độ mạnh, luật cỡ/UI/rơi) | Thường · Tinh Anh · Mini-boss · Trùm | **đã có**, nằm rải trong `ET` (`elite`, `boss`, `mini`...) |
| `enemyFamily` | **Họ** quái (loại sinh vật, để Trấn Tà nhắm vào) | `quy` Quỷ tộc · `linh` Linh thể · `yeu` Yêu tộc · `thi` Thi quái · `ta` Tà vật | **chưa có**; thêm field `ET[k].family` (mặc định rỗng = không thuộc họ nào) |
Hai trục độc lập: một Tinh Anh có thể thuộc bất kỳ họ nào; một họ có đủ bậc. Mỗi loại quái **thuộc đúng một họ** (đề xuất; cần quyết nếu muốn đa họ).

**Phân họ đề xuất cho quái hiện có** (chờ chủ game duyệt từng dòng, các dòng ❓ là chỗ mơ hồ):
| Họ | Quái (khóa) |
|---|---|
| **Quỷ tộc** (quỷ có hình, thuộc Âm phủ) | `elite` Quỷ Sai, `can` Âm Binh, `tac`, `tacdao` Âm binh, `tacvuong` Quỷ Tướng, `daxoa`, `linhdaxoa`, `nguctot`, `hanquy`, `minhlai`, `thuyquy`, `dieutu`, `huyetthi`, `quailiem`, `linhambinh`, mini-boss `huyetsat`, `nghiethoa`, `thietlao`, `vongxuyenqt`; trùm Âm phủ `nguudau`, `madien`, `hacvo`, `bachvo`, `manhba`, `phanquan`, `diemvuong` |
| **Linh thể** (hồn không thân xác) | `tieu` Vong Hồn, `hoa` Ma Trơi, `xa` Oan Hồn Xạ, `tacxa` Oan hồn cung thủ, `hoaquy` Nghiệt Hỏa Quỷ ❓ |
| **Yêu tộc** (thú, yêu vật) | `toc` Địa Ngục Khuyển ❓, `soi` Ma khuyển ❓, `langvuong` Ma Khuyển Vương ❓, `tuanson`, `huyenlang`, `cottinh`, `linhcottinh`, `mangiap`, `dieuyeu`, `huyettang`, `boss` Ngưu Ma Vương |
| **Thi quái** | `cuongthi`, `cuongthi2` Cương Thi Hỉ Phục, `linhcuongthi`, `linhtannuong` ❓ (Tân Nương: thi hay quỷ) |
| **Tà vật** (vật bị ám) | `giaynhan` Trát Chỉ Hình Nhân, `quybun` Quỷ Bùn Vong Xuyên ❓, `linhquybun` ❓ |
`coc` (cọc gỗ Luyện Công): **không thuộc họ nào** (đề xuất thêm cờ cọc test để Lab chọn họ giả lập).
Tên "Địa Ngục Khuyển", "Ma khuyển" gợi Yêu tộc nhưng thuộc Âm phủ (có thể Quỷ tộc). Quỷ Bùn có thể là Linh thể hoặc Tà vật. Cần chủ game chốt.

#### 4.3.2 Sáu thuộc tính Trấn Tà Alpha (Q14)
| Thuộc tính | Tác dụng (đề xuất của chủ game) | Nhắm vào | Ô dự kiến |
|---|---|---|---|
| **Tru Tà** | Tăng sát thương lên **mọi yêu ma** | cả 5 họ | Vũ khí |
| **Trảm Quỷ** | Tăng sát thương lên **Quỷ tộc** | `quy` | Vũ khí |
| **Trấn Hồn** | Tăng sát thương lên **Linh thể, Thi quái và Tà vật** | `linh`, `thi`, `ta` | Vũ khí |
| **Diệt Yêu** | Tăng sát thương lên **Yêu tộc** | `yeu` | Vũ khí |
| **Hộ Đạo** | **Giảm sát thương nhận** từ yêu ma | cả 5 họ | Hộ phù |
| **Nhiếp Hồn** | Tăng **lượng Linh Hồn nhận được** | tiền tệ `linhhon` | Hộ phù |
Giá trị cụ thể theo Q25–Q27 (Hộ Đạo 5%/trần 20%, Nhiếp Hồn +10%); các thuộc tính tấn công chưa có khoảng giá trị (chờ Alpha).

#### 4.3.3 Quy tắc ô, tỉ lệ xuất hiện và nguồn nhận (Q15, Q27, Q28)
- **Dòng riêng**, **không** chiếm dòng chính (`mainStats`) hay dòng phụ (`subStats`): lưu ở trường mới `item.tt = {k, v}` (một dòng duy nhất), không đi qua `GSUB`, không tính vào số dòng phụ theo phẩm.
- Chỉ **Vũ khí** và **Hộ phù**; tối đa **một dòng mỗi món**. Vũ khí chỉ rút thuộc tính tấn công (Tru Tà, Trảm Quỷ, Trấn Hồn, Diệt Yêu); Hộ phù chỉ rút Hộ Đạo hoặc Nhiếp Hồn.
- **Tỉ lệ xuất hiện thử nghiệm theo phẩm (Q27, baseline):**
| Phẩm | Phàm | Linh | Huyền | Địa | Thiên | Thánh (khóa) | Hỗn Độn (khóa) |
|---|---|---|---|---|---|---|---|
| Có dòng Trấn Tà | 0% | 0% | 0% | **30%** | **60%** | 100% | 100% |
Số dòng phụ tương ứng 0/1/2/3/4/5/6 theo 7 phẩm (hiện mở 5 phẩm đầu: 0–4). Hai phẩm cuối vẫn khóa nên chưa có hiệu lực.
- **Vũ khí Boss:** thuộc tính Trấn Tà **cố định** theo thiết kế riêng từng vũ khí (chưa thiết kế); không đi qua bảng tỉ lệ trên.
- **Đồ cũ (Q28):** không tự cấp Trấn Tà khi migration. Đồ cũ đủ điều kiện (Vũ khí, Hộ phù) có thể **bổ sung Trấn Tà qua chức năng Khắc Ấn tại Rèn Đúc trong tương lai**; chưa triển khai, **chưa chốt chi phí**, chưa chốt phẩm tối thiểu để khắc.
- Tooltip hiển thị Trấn Tà ở **dòng riêng, màu riêng**. Không có `item.tt` = không có Trấn Tà = hệ số ×1.

#### 4.3.1b Sáu dòng phân họ chưa thống nhất (gửi duyệt, Q24)
Đã chốt: 5 họ, mỗi quái **một** `enemyFamily` chính, độc lập `enemyRank`. Sáu dòng sau cần chủ game xác nhận (cột "Đề xuất" là phương án của tao):
| # | Quái (khóa) | Vì sao mơ hồ | Đề xuất | Họ còn lại có thể |
|---|---|---|---|---|
| 1 | Địa Ngục Khuyển (`toc`) | tên "Địa Ngục" gợi Âm phủ, hình là chó | **Yêu tộc** | Quỷ tộc |
| 2 | Ma khuyển (`soi`) | Yêu tộc hay quỷ thú của trại Ma Khuyển Huyệt | **Yêu tộc** | Quỷ tộc |
| 3 | Ma Khuyển Vương (`langvuong`, Tinh Anh) | thủ lĩnh bầy Ma khuyển | **Yêu tộc** (theo bầy) | Quỷ tộc |
| 4 | Nghiệt Hỏa Quỷ (`hoaquy`) | tên có "Quỷ" nhưng là lửa ma lao nổ như Ma Trơi | **Linh thể** | Quỷ tộc |
| 5 | Thủ Lĩnh Tân Nương (`linhtannuong`, Tinh Anh) | cô dâu ma: quỷ hay xác | **Thi quái** (đi cùng Cương Thi Hỉ Phục) | Quỷ tộc |
| 6 | Quỷ Bùn Vong Xuyên (`quybun`) và Thủ Lĩnh Quỷ Bùn (`linhquybun`) | thân bùn nước, hình người nửa chìm | **Tà vật** | Linh thể |
Mọi dòng còn lại trong bảng 4.3.1 coi là đã thống nhất theo gợi ý. Cọc gỗ không thuộc họ nào.

#### 4.3.6 Pipeline Trấn Tà tấn công: kiểm toàn bộ đường sát thương lên quái (Q23)
**Công thức:** `bonus = 1 + (Tru Tà + thuộc tính nhắm đúng họ)/100` (cộng chung trong nhóm), `d ×= bonus` **một lần** cho mỗi lần gây sát thương.
**Vị trí:** trong `hit()` (L6862–6906), **sau** bước Giáp (`d*=50/(50+arm)`), **sau** bạo kích và nhiễu ±8% (`d=max(1,d*rnd(.92,1.08))`) và dòng xử trảm (`tyEx`), **trước** `if(e.shield>0)` (Cương Khí quái), trước `e.hp-=d` và trước hút sinh lực (`heal(d*lsteal/100)`): nên **hút sinh lực nhìn thấy sát thương đã cộng Trấn Tà**.
**Đã kiểm: chỗ duy nhất trừ HP quái là 3 hàm** (đã tìm mọi `X.hp-=` trong file):
| Hàm | Dòng | Dùng cho | Qua `hit()`? | Đề xuất Trấn Tà |
|---|---|---|---|---|
| `hit(e,dmg,o)` | L6862 | mọi chiêu chủ động, đòn thường, Thần Giáng (`GOD()` đặt `src:'g'`), nổ ấn, triệu hồi gọi `circ/arc/line/shoot` | có (65 chỗ gọi trực tiếp; `circ`, `arc`, `line` gọi `hit` **một lần mỗi quái mỗi lượt**) | **ÁP DỤNG** (chốt chặn duy nhất, không thể áp hai lần vì mỗi lần gây sát thương là một lần gọi) |
| `rawDmg(e,d)` | L6906 | **DoT** (Chảy máu, Độc, Thiêu: 3 chỗ), Chảy máu Trảm Yêu (`tyBl`), **phản chấn** (`thorns`), **phản đòn khiên chuông** (Thiên Cương) | **không** (bỏ qua giáp, bạo kích, khiên quái) | **CHƯA ĐỊNH** (Q32): bỏ sót nếu không xử lý |
| `trapHurtEnemy` | L5188 | bẫy hiểm địa Âm Giới gây sát thương quái | không | **KHÔNG áp dụng** (môi trường, không phải người chơi) |
**Hệ quả nếu chỉ sửa `hit()`:** DoT, phản chấn, phản đòn khiên sẽ **không** nhận Trấn Tà (bỏ sót). Phương án đề xuất (chờ Q32): thêm tham số `tt` cho `rawDmg` để các DoT/phản đòn **do người chơi gây ra** nhân cùng hệ số, còn bẫy thì không.
**Thần Giáng:** `hit` với `src:'g'` đi qua cùng chốt chặn, nên Trấn Tà (gắn trên trang bị) áp cả khi biến thân; nếu chủ game muốn tắt khi Thần Giáng phải thêm điều kiện (Q32).
**Triệu hồi** (Linh Kiếm, Cự Quỷ Thủ, Minh tướng...): gây sát thương qua `hit()` (đã kiểm Linh Kiếm `msLkUpdate`) nên được tính; không có đường riêng.
**Không áp hai lần:** Trấn Tà đọc từ `item.tt` của trang bị đang mặc (một lần mỗi `recalc`), không lưu trong `o` của chiêu, không có chỗ nào gọi `hit()` lồng nhau cho cùng một lần trúng.

#### 4.3.7 Hộ Đạo (Q25)
- **Tác dụng:** giảm sát thương **nhận từ yêu ma**: baseline **5%**, trần thử nghiệm riêng **20%**, tách khỏi trần Phòng thủ.
- **Phạm vi:** chỉ sát thương có nguồn quái (chạm, đạn, vùng sát thương của quái). **Không** áp cho bẫy môi trường, **không** áp cho mất máu tự thân/đánh đổi sinh lực.
- **Đã kiểm `hurtPlayer`:** hàm này nhận **cả bẫy lẫn quái**; có 9 chỗ gọi: **4 bẫy** (L5205, L5219, L5232, L5245: `hurtPlayer(…, null)`), quái chạm (L7330), đạn quái (L7364), vùng sát thương quái (L7357, `h.src` có thể null), nổ Nghiệt Hỏa (L7286, **`null` dù là quái**). Vì vậy **không thể** phân biệt bằng `src==null`: cần thẻ nguồn rõ ràng (`origin:'trap'` cho 4 bẫy; mặc định là quái) → **việc cần làm khi triển khai**.
- **Thứ tự:** áp **sau Phòng thủ** (`15/(15+armor)`), trước các hệ số giảm theo kỹ năng; cộng với trần riêng 20%.
- **Mất máu không đi qua `hurtPlayer`:** trạng thái Độc (`P.hp-=o.v*dt`, L11005) đã chịu Kháng tà độc; **không áp Hộ Đạo** để tránh giảm hai lần (đề xuất, chờ Q33). Không có đường mất máu tự thân/đánh đổi nào trong code hiện tại (đã kiểm các phép gán `P.hp`), nên điều kiện này chỉ là ràng buộc cho tương lai.

#### 4.3.8 Nhiếp Hồn (Q26)
- **Tác dụng:** baseline **+10%** Linh Hồn **rơi từ quái** (`soulDrop`: hiện Tinh Anh 1, Trùm 3, không rơi ở Luyện Công).
- **Không áp dụng:** nhiệm vụ, rương, phân giải, nguyên liệu đổi vũ khí Boss, thưởng thông quan.
- **Phần lẻ:** tích lũy **phần lẻ** vào `save.linhhonFrac` (cộng dồn, không dùng ngẫu nhiên): ví dụ Tinh Anh rơi 1 × 1,10 = 1,10 → nhận 1, giữ 0,10; mười lần Tinh Anh thì nhận thêm 1. Làm tròn xuống phần nguyên rồi cộng phần lẻ lần sau (kết quả xác định, kiểm thử lặp lại được).

#### 4.3.4 Lời cam kết kỹ thuật
Tên `Kháng khống chế`, `Kháng tà độc` **không** thuộc Trấn Tà (nằm Phòng thủ). Khóa dữ liệu tương lai dùng tiền tố `tt_` (Alpha: `tt_truta`, `tt_trangquy`, `tt_tranhon`, `tt_dietyeu`, `tt_hodao`, `tt_nhiephon`) để không đụng 26 chỉ số. Sát thương của Trấn Tà là một hệ số **riêng**, đặt ở vị trí cố định trong `hit()` (Q23 chọn vị trí); khi chưa có `item.tt` hệ số = 1 nên không đổi sát thương hiện tại.

#### 4.3.5 Lực chiến (Q16)
**Không tính Trấn Tà vào lực chiến chung.** Về sau có thể có "độ phù hợp theo map" (so Trấn Tà đang mang với họ quái chiếm đa số của map/chặng đó, dùng `ROUTE_MOBS`/`AM_ZONES` + `family`), hiển thị ở màn chọn map, không cộng vào lực chiến.

### 4.4 Từ điển nhãn hiển thị (theo quyết định 5)
Giữ đúng tên chủ game liệt kê: Sinh lực, Nội lực, Công kích, Phòng thủ, **Tỷ lệ chí mạng**, **Sát thương chí mạng**, May mắn, Kinh nghiệm, Tốc đánh, **Hút sinh lực**, Xuyên phòng thủ. Các tên còn lại giữ tên đang dùng: Hồi sinh lực, Hồi nội lực, Tốc chạy, Công kích %, Tốc đánh thường, Giảm hồi chiêu, Phạm vi chiêu, Né tránh, Kháng khống chế, Kháng tà độc, Giảm hồi Lướt, Uy lực Thần Giáng, Giảm hồi Thần Giáng, Hiệu suất tích Nộ, Giới hạn hoàn Nộ.
Khi sửa nhãn cần đồng bộ: `STATN`, `GSTAT` (L11329), `STAT_MAIN`, `STAT_GRP`, `CARDS`, `nvStatsHTML`, `nvDetailHTML`, mô tả `SKD`, mô tả bí tịch (`d:'+3 Công Kích'`...).

---

## 5. Công kích: phẳng, %, và hồi quy bắt buộc

### 5.1 Vì sao gộp an toàn (xác nhận lại bằng code)
`pw()` L6651, `gp()` L6652, thorns L6958, tooltip kỹ năng L9630, `CS.atk` L6634, `powerOf` L6623 đều dùng **tổng** `(dmgW + dmgM)` và `wDmg` đứng chung nhóm cộng. Không kỹ năng nào đọc riêng từng chỉ số. `dmgM` không còn nguồn trên phái đang chơi (chỉ Phù Chú cũ có cờ `magic`).

### 5.2 Phân biệt Công kích phẳng và Công kích % (quyết định 1)
- **Công kích (`atk`, phẳng, đơn vị điểm):** từ thẻ (+8), trang bị, bí tịch. Gộp `dmgW` và `dmgM`.
- **Công kích % (`atkPct`, đơn vị %):** từ thẻ "Tinh Luyện Binh Khí" (+10%) và bí tịch. Đổi tên từ `wDmg`.
- **Công thức (không đổi, để số y hệt):** `hệ số = 1 + atk/ATK_BASE + atkPct/100`. Hiện hai thành phần **cộng chung một nhóm**, nên 10 điểm phẳng ≡ 10% (vì `ATK_BASE=100`).
- **Việc UI:** hiển thị hai dòng riêng ("Công kích 142", "Công kích % +10%"), mô tả nguồn riêng; trong chi tiết chỉ rõ "cùng nhóm cộng".
- ⚠ **Nếu về sau muốn "phẳng" và "%" thật sự khác nhau** (ví dụ nhân `(1+atk/100)×(1+atkPct/100)`), đó là **thay đổi sức mạnh thực**, phải chờ cân bằng Alpha và duyệt riêng. Tài liệu này **không** làm việc đó.

### 5.3 Việc cần làm (không đổi số)
| Chỗ | Việc |
|---|---|
| `CARDS` L6526-6527 | gộp thành một thẻ "Công kích" (+8); bỏ bộ lọc `magic`; giữ thẻ "Tinh Luyện Binh Khí" nhưng khóa `atkPct` |
| `BASE` | bỏ `dmgM`; `dmgW`→`atk`; `wDmg`→`atkPct` |
| `recalc` L6643 | `phulinh`: `s.dmgM+=25` → `s.atk+=25` |
| `pw`, `gp`, thorns, `CS`, `powerOf`, tooltip | `(S.dmgW+S.dmgM)` → `S.atk`; `S.wDmg` → `S.atkPct` |
| bí tịch `b:{...}` | `dmgW`→`atk`, `wDmg`→`atkPct` (3+2 chỗ) |
| `GK2S` / `GS2K` | `atk:'atk'`; thêm alias `dmgW,dmgM→atk`, `wDmg→atkPct` |
| `STATN`, `STAT_MAIN`, `nvDetailHTML` | hai dòng |

### 5.4 Hồi quy bắt buộc cho phái Final (Thiên Cương, Mao Sơn, Trảm Yêu Ty)
Yêu cầu: sát thương **bằng nhau tuyệt đối** trước và sau thay đổi.
1. **Kiểm đơn vị hàm:** với 40 bộ chỉ số (ngẫu nhiên có seed + cực trị) gọi `pw()` và `gp()` trên bản cũ (khóa `dmgW/dmgM/wDmg`) và bản mới (`atk/atkPct`), yêu cầu `|Δ| = 0`.
2. **Kiểm trận giả lập có seed:** đồng hồ ảo `__step` + `Math.random` thay bằng PRNG có seed; mỗi phái Final chạy kịch bản cố định 20 giây trước mộc nhân (A/B/C, Q, F, C, X, V đều thi triển theo thứ tự cố định), 3 cấu hình chỉ số: (a) gốc, (b) +80 `dmgW`, (c) +40 `dmgW` + 20 `dmgM` + 30 `wDmg`. Ghi nhật ký **từng nhát** (thời điểm, sát thương, bạo kích).
3. **Tiêu chí:** nhật ký hai bản **trùng từng nhát**; tổng sát thương khác nhau 0. Bất kỳ khác biệt nào = lỗi, dừng.
4. **Kiểm migration:** tải `cp.mods` cũ chứa `dmgW/dmgM/wDmg`, sát thương sau tải bằng sát thương trước.
5. Công cụ: `cong_cu/claude/test30/stat_regress.js` (sẽ viết khi được duyệt); chạy kèm `sect_smoke.js` (0 lỗi trang).

---

## 6. Chuẩn hóa đơn vị, cộng dồn, trần, thứ tự, và nguồn giới hạn duy nhất

### 6.1 Đơn vị
Điểm phẳng không đơn vị; "mỗi 5 giây" ghi rõ (Hồi sinh lực); % cộng thêm hiển thị "+X%"; Sát thương chí mạng hiển thị tổng (150%); Công kích hiển thị điểm. Hồi nội lực "/giây".

### 6.2 Công thức cộng dồn
`Hiệu lực(k) = kẹpTrần( (Gốc + Σ cộng phẳng) × (1 + Σ nhân nội tại) )`; buff tạm (mục 7) nhân sau cùng, ngoài `S`. Hiện đã đúng thứ tự (L6640): giữ nguyên.

### 6.3 **Nguồn giới hạn duy nhất (`STAT_DEF`)** (quyết định 8)
Hiện giới hạn nằm rải rác: `CS_CAP` (L6629), `recalc` (`dodge≤60`, `godCdr≤50`), `hit()` (`crit≤100`, `apen≤100`), `addStatus`/`hurtPlayer` (`0,65`, `50`), nhãn thẻ ("tối đa 60%"), `GSTAT`. Đề xuất một bảng:
```
STAT_DEF[k] = { key, label, group, unit, desc, cap:{combat, power}, ui:{show, order}, sources:[...], inPower }
```
Mọi nơi (kẹp trong `recalc`, `getComputedCharacterStats`, `hit`, UI, tooltip thẻ, lực chiến) **đọc từ `STAT_DEF[k].cap`**. Phân biệt:
- `cap.combat`: trần có tác dụng trong chiến đấu (hiện đã có: Né 50, Giảm hồi chiêu 40, Kháng khống chế 65, Kháng tà độc 65, Giảm hồi Thần Giáng 50, Tỷ lệ chí mạng 100, Xuyên phòng thủ 100). **Bắt đầu bằng giá trị đúng như hiện tại.**
- `cap.power`: trần chỉ để tính lực chiến (mục 9), không đổi chiến đấu.

Bước đầu **không đổi bất kỳ trần chiến đấu nào**: chỉ gom về một chỗ (thay trần Né 60 thừa bằng 50 vì 50 mới là trần thực). Mọi đề xuất đặt trần mới đều ở mục 6.7 với dấu ⚠.

### 6.4 Thứ tự tính toán 5 tầng
Gốc (hiện cả gốc ẩn: Né +5, theo vũ khí) → cộng phẳng → nhân nội tại → kẹp trần (`STAT_DEF`) → buff tạm (tại điểm dùng) → công thức chiến đấu (`pw`, `hit`, `hurtPlayer`: **không đổi**).

### 6.5 Gốc ẩn theo vũ khí đưa thành dữ liệu hiển thị
`WEAPON_STAT_BONUS = { cung:{dodge:3}, truong:{dodge:3}, quyen:{ccRes:10}, dao:{ccRes:10} }`; giá trị giữ nguyên, chỉ hiện trong cột "Nguồn: Phái/Vũ khí" của UI.

### 6.6 Lộ trình tách Tốc đánh / Giảm hồi chiêu kỹ năng / Giảm hồi Thần Giáng (**sau cân bằng Alpha**, quyết định 2)
Hiện trạng ba chức năng đang dính nhau qua `aspd`:
| Chức năng đích | Hiện tại đang chịu ảnh hưởng của | Cần tách |
|---|---|---|
| Nhịp đòn thường | `aspd` (1×) và `bSpd` (1×) | giữ |
| Tốc hồi chiêu **kỹ năng** | `cdr` (cộng thẳng vào thời gian hồi) **và** `aspd` (tick ×1/3, L7219) | bỏ rò từ `aspd`; chỉ còn `cdr` |
| Tốc hồi chiêu **Thần Giáng** | `godCdr` (và đòn thường Thần Giáng chịu `aspd` ×1/2, L7242) | bỏ rò từ `aspd`; chỉ còn `godCdr` cho hồi chiêu, `aspd` cho đòn thường |
Sau khi tách, `bSpd` có thể gộp vào `aspd` mà không ảnh hưởng skill (khi đó mới thực hiện gộp mà quyết định 2 đang chờ). **Tách này đổi tốc hồi chiêu thật của phái Final nên đánh dấu ⚠ và để sau Alpha.** Đến lúc đó phải cân lại giá trị `cdr` hoặc số thẻ để bù. Không làm trong đợt này.

### 6.7 ⚠ Bảng thay đổi có thể ảnh hưởng sức mạnh thực: chờ duyệt riêng

| # | Thay đổi | Ảnh hưởng sức mạnh? | Trạng thái |
|---|---|---|---|
| a | Gộp `dmgM`, `wDmg` vào `atk`/`atkPct` (giữ cộng chung) | **Không** (đã chứng minh, hồi quy 5.4) | Duyệt (QĐ 1) |
| b | Bỏ trần Né 60 trong `recalc` | **Không** (trần thực đã 50) | Làm cùng gói |
| c | Kẹp `crit ≤ 100` trong `S` | **Không** (đã kẹp trong `hit`) | Làm cùng gói |
| d | Xóa `openBoost` | **Không** (luôn 0) | Duyệt (QĐ 4) |
| e | Đổi nhãn/mô tả (Hồi sinh lực, Kháng tà độc, tên) | **Không** | Duyệt (QĐ 5, 7) |
| f | Loại `crRes`, `acc` khỏi pool Lv90 (đồ **mới** không còn dòng vô dụng) | Không đổi sức mạnh đồ đang có; đồ mới bớt dòng chết | Duyệt (QĐ 3) |
| g | **Migration đồ cũ**: đổi dòng `crRes`/`accuracy` sang dòng có tác dụng (11.2) | **CÓ: tăng sức mạnh** (dòng chết thành dòng sống) | ✅ **Chủ game chấp nhận (Q11)**; chưa chạy, chờ duyệt bảng cuối |
| h | Đặt trần chiến đấu mới (Xuyên phòng thủ 60, Tốc đánh 100...) | **CÓ** | ⚠ **KHÔNG làm** (Q4: giữ nguyên giới hạn hiện tại, chờ Alpha) |
| i | Tách `aspd` khỏi hồi chiêu skill/Thần Giáng (6.6) | **CÓ** | ⚠ **sau Alpha** |
| j | Gộp `bSpd` vào `aspd` | **CÓ** (tick hồi chiêu skill) | ⚠ **sau khi làm i** |
| k | Đổi Công kích phẳng/% sang nhân | **CÓ** | ⚠ **KHÔNG làm** (Q12: giữ công thức hiện tại) |
| n | Trấn Tà (hệ số mới trong `hit()`) | khi chưa có `item.tt` = ×1, **không đổi**; khi có là **CÓ** | ⚠ **CHƯA TRIỂN KHAI** |
| o | Gỡ `accuracy`, `critResist` khỏi `GSUB` làm cạn bể Áo, Nón, Đai | **CÓ** nếu không thêm dòng | ✅ **Giải quyết bằng Q11**: thêm `maxMp`/`mpRegen`/`hpPct` (4 dòng/ô) |
| l | Công thức lực chiến mới | **Không** (chỉ hiển thị) nhưng đổi thứ hạng đồ hiển thị | Baseline thử nghiệm (QĐ 9) |
| m | `thorns` dùng `ATK_BASE` thay `/100` cứng | **Không** (cùng giá trị) | Làm cùng gói |

---

## 7. Chỉ số vĩnh viễn và tạm thời (không đổi so với bản đầu)
Hồ sơ (vĩnh viễn): `BASE`, trang bị, bí tịch, Trúc Cơ Đan. Theo lượt: thẻ tu luyện (`P.mods`, `cp.mods`), +2 Sinh lực mỗi cấp trong lượt, nội tại phái. Tạm thời có hạn: Cuồng Huyết Đan ×1,25, thưởng Liên kích, cờ/bùa/khiên của phái. Chỉ **hồ sơ** vào lực chiến ngoài trận; buff tạm không vào lực chiến. UI tách hai cột "Hồ sơ" và "Lượt này".

---

## 8. Ảnh hưởng tới các phái
Phái Final: không đổi sát thương (hồi quy 5.4). Cửu U Tông (đang hoàn thiện) và 4 phái chưa Final: không bị đụng kỹ năng. Không đổi VFX, kit, hệ số `%ATK`, `pw`/`hit`/`hurtPlayer`.

---

## 9. Lực chiến: BASELINE THỬ NGHIỆM + đặc tả Combat Lab (quyết định 9)

### 9.1 Baseline (chỉ để thử nghiệm, chưa thay lực chiến đang hiện)
```
LỰC CHIẾN = round( 55 × sqrt( O × D × U ) )          // các hệ số bên dưới là THAM SỐ THỬ NGHIỆM
O = (1 + (atk + atkPct)/100) × HộiTâm × TốcĐánh × HồiChiêu × PháGiáp
  HộiTâm  = 1 + min(crit,100)/100 × (max(1,25; min(critD,400)/100) − 1)
  TốcĐánh = 1 + (0,5×(aspd + bSpd) + 0,5×aspd/3)/100            (cap.power: aspd,bSpd ≤ 100)
  HồiChiêu= 1/(1 − 0,5×min(cdr,40)/100)
  PháGiáp = 1 + 0,25×min(apen,60)/100
D = (hp + regen×0,2×30) × (1 + armor/15)/(1 − min(evasion,50)/100) × (1 + 1,5×min(lsteal,20)/100)
    × (1 + 0,15×(min(ccRes,65)+min(cpRes,65))/100) × (1 + 0,2×min(speed,60)/100)
U = 1 + 0,0004×(mp − 100) + 0,02×(mpR − 6)
```
**Neo (Q20):** hằng số `C` được định sao cho **nhân vật Lv1 không trang bị, không Trúc Cơ Đan** (chỉ `BASE`) có lực chiến = **570** (`C = 570/√(O₀·D₀·U₀) ≈ 55`). Mọi hệ số khác vẫn là baseline thử nghiệm. Không có `lv×25` (cấp không tự cho sức mạnh), không tính dị năng (Q17), không tính Trấn Tà (Q16), không tính phần vượt `cap.power`. `cap.power` (đề xuất): `crit 100, critD 400, aspd 100, bSpd 100, cdr 40, apen 60, lsteal 20, evasion 50, ccRes 65, cpRes 65, speed 60`.
Mẫu so sánh cũ/mới (mô hình Python độc lập, chưa chạy trong game): Lv1 gốc 565→571; Lv30 4.835→2.638; Lv90 chạm trần 21.445→43.289; Lv90 vượt trần 28.620→43.289 (bằng chạm trần, đúng ý "không tính phần vượt"); nhồi giáp 14.790→3.005; nhồi tốc đánh 8.790→738.
**Baseline chưa được coi là đúng.** Thang điểm và hệ số phải được kiểm chứng bằng Combat Lab trước khi thay lực chiến hiển thị.

### 9.2 Combat Lab (đặc tả, chưa code)
Mục tiêu: đo **sức mạnh thật** của một bộ chỉ số và so với lực chiến baseline.

**Bốn vai trò (Q13, chủ game đã chốt):**
| Vai trò | Phái | Trạng thái phái | Chỉ số trọng yếu |
|---|---|---|---|
| Dame tầm xa | Mao Sơn | Final | Công kích, Tỷ lệ chí mạng, Tốc đánh, Phạm vi chiêu |
| DPS cận chiến | Trảm Yêu Ty | Final | Công kích, Sát thương chí mạng, Tốc đánh, Hút sinh lực |
| Tank cận | Thiên Cương | Final | Sinh lực, Phòng thủ, Kháng khống chế, khiên |
| Buff tầm xa | Cửu U Tông | **đang hoàn thiện** (kit có thể đổi, kết quả Lab của vai trò này chỉ mang tính tạm) | Giảm hồi chiêu, Nội lực, Tốc chạy |

**Tham số do developer chỉnh, tách khỏi save chính (Q22):** Lab chạy ở chế độ riêng (`?lab=1`), dùng không gian lưu **`tdst_lab_*`** hoặc bộ nhớ RAM, **không bao giờ đọc/ghi `tdst`** (save chính), không đụng backup. Tham số baseline (hệ số mục 9.1, `cap.power`, neo 570, chỉ số của từng bộ mẫu) nằm trong một đối tượng cấu hình `LAB_PARAMS` nhập/xuất JSON; thay đổi chỉ có hiệu lực trong Lab. Nút xuất CSV. Không có đường nào từ Lab ghi ngược vào game thường.

**Kịch bản cố định (mỗi vai trò, mỗi bộ chỉ số, seed cố định):**
1. **Sát thương:** 60 giây đứng trước mộc nhân có máu vô hạn, chiêu thi triển theo vòng lặp ưu tiên cố định → **DPS đo được** (trung bình, p10, p90).
2. **Sức chịu đựng:** 60 giây trước 1 đợt quái chuẩn (bảng quái cố định theo ải Lịch Luyện 5 và Âm Giới tầng 6) → **thời gian sống** và **sát thương nhận/giây**.
3. **Dọn đợt:** thời gian hạ hết một đợt 30 quái chuẩn.
4. **Trùm:** DPS lên Trùm Tinh Anh có 40% kháng khống chế nền (kiểm `apen`).
Lab dựa trên `rec_lib.js`, đồng hồ ảo `__step`, PRNG có seed; xuất bảng CSV: bộ chỉ số, vai trò, DPS, thời gian sống, thời gian dọn đợt, lực chiến baseline.

**Bộ chỉ số mẫu:** 8 mức đồ cho mỗi vai trò (Lv1, 30, 60, 90 × thường/tối ưu theo vai trò), thêm 4 bộ "nhồi" (nhồi giáp, nhồi tốc đánh, nhồi chí mạng vượt trần, nhồi hút sinh lực) để thử khả năng chống gian lận lực chiến.

**Tiêu chí chấp nhận baseline (đề xuất, chờ duyệt):**
- Tương quan hạng (Spearman) giữa lực chiến và `sức mạnh đo = sqrt(DPS × thời gian sống)` ≥ 0,90 **trong từng vai trò**.
- Hai bộ cùng "sức mạnh đo" ±15% thì lực chiến ±20%.
- Bộ "nhồi" không được xếp trên bộ cân bằng cùng cấp.
- Phần vượt trần không làm lực chiến tăng.
Nếu không đạt: chỉnh hệ số/`cap.power`, hoặc dùng hệ số khác theo vai trò (Q9).
Combat Lab **không sửa chiến đấu**, chỉ đo.

---

## 10. Giao diện chi tiết chỉ số (cập nhật)
Giữ thiết kế bản đầu (mục 10.1–10.7) với các điều chỉnh sau:
- **Tab:** *Tổng quan, Chiến đấu, Phòng thủ, Bổ trợ và Thần Giáng.* **Không có tab Trấn Tà** cho tới khi chủ game thiết kế (khi có sẽ thêm tab riêng, ẩn khi rỗng).
- **Hai dòng Công kích** hiển thị tách ("Công kích", "Công kích %") với ghi chú "cùng nhóm cộng".
- **Tốc đánh và Tốc đánh thường** hiển thị hai dòng, mỗi dòng ghi rõ phạm vi tác dụng (thẻ chi tiết).
- **Dị năng** nằm một khối "Dị năng trong lượt" (4.2), không cộng lực chiến trong hiển thị cho tới khi duyệt Q7.
- **Thẻ chi tiết mỗi chỉ số**: dòng Tác dụng, Công thức, Nguồn (Hồ sơ / Trang bị / Bí tịch / Trúc Cơ / Thẻ lượt / Phái / Tạm thời), Giới hạn, trạng thái "đã chạm trần" (thanh xám + "phần dư không tăng sức mạnh").
- Ngôn ngữ: giữ tên mục 4.4; không dùng thuật ngữ tu tiên mới.

---

## 11. Migration

### 11.1 Bảng khóa cũ → mới (đã rút gọn: chỉ 3 khóa đổi)

| Khóa cũ | Khóa mới | Thao tác | Vị trí code | Ảnh hưởng chiến đấu | Migration |
|---|---|---|---|---|---|
| `dmgW` | `atk` | đổi khóa | `BASE`, `CARDS`, L6651/6652/6958, `CS`, `GK2S`, `b:{}` | không | alias |
| `dmgM` | `atk` | gộp | `CARDS` L6527, `recalc` L6643 | không | alias, cộng dồn vào `atk` |
| `wDmg` | `atkPct` | đổi khóa | `BASE`, `CARDS`, `pw`, `gp`, `b:{}`, L9630 | không | alias |
| `openBoost` | — | xóa | `BASE`, L6975 | không | bỏ khóa, không có dữ liệu |
| `crRes` | ẩn | ngưng pool | `GSUB` (5 ô), `STATN`, UI | không (đang vô dụng) | xem 11.2 |
| `acc` | ẩn | ngưng pool | `GSUB` (2 ô), UI | không (đang vô dụng) | xem 11.2 |
| mọi khóa còn lại | giữ | — | — | — | không cần |

### 11.2.0 Kiểm toàn bộ nguồn tạo `accuracy` / `critResist` (Q19)

**Kết luận: mọi đường đều đi qua MỘT cổng duy nhất: `gearRoll` → bể `GSUB`.**
| Nguồn tạo dòng phụ | Hàm | Dùng `GSUB`? | Ghi chú |
|---|---|---|---|
| Rơi đồ (quái, rương, bình/thùng, Âm Giới), cửa hàng, Thương nhân, Chợ | `makeItem` → `gearRoll` | có | khóa 1 chỗ là đủ |
| Nút TEST phát đồ, Hợp Nhất | `gearReroll` → `gearRoll` | có | |
| **Tẩy luyện** (Luyện Khí) | `reforgeItem` → `gearRoll` (không `keep`) | có | tung lại toàn bộ dòng phụ từ bể mới |
| Chuyển đồ kiểu cũ (`base/aff`) sang khung mới | `gearMigrate` → `gearRoll(..., {keep})` | có (`keep` chỉ giữ khóa còn trong pool) | alias `GS2K` còn ánh xạ `acc→accuracy`, `crRes→critResist`: sau khi gỡ khỏi `GSUB` thì dòng này bị bỏ chứ không tạo mới |
| Tách ô 7/8 (`gearResplit`) | `gearResplit` → `gearRoll(..., {keep: dòng phụ cũ})` | có | idem |
| Nơi khác ghi tay `subStats` | tìm bằng grep | **không có** | đã kiểm: không đường nào gán `accuracy`/`critResist` ngoài `gearRoll` |
Hiển thị còn nhắc hai khóa này ở `getComputedCharacterStats` (L6636-6637), `GSTAT` (L11329) và thẻ Thuộc tính (L9483, L9496): giữ để đọc đồ cũ cho tới khi migration xong, ẩn khỏi UI.

**⚠ PHÁT HIỆN MỚI: gỡ hai khóa khỏi `GSUB` làm cạn bể dòng phụ của 3 ô.** `gearRoll` rút `R.sub` dòng (Thiên Phẩm = 4) từ bể trừ dòng chính; khi bể ít hơn số dòng cần, **dòng bị bớt im lặng**:
| Ô | Bể sau trừ dòng chính (hiện) | Sau khi gỡ | Thiên Phẩm cần 4 dòng |
|---|---|---|---|
| Vũ khí | 6 | 5 | đủ |
| Nhẫn | 5–6 | 4–5 | đủ |
| **Áo** | 4 (`hpRegen, critResist, ccResist, cursePoisonResist`) | **3** | **THIẾU 1 dòng** |
| Ngọc bội | 5–6 | 4–5 | đủ |
| Hộ phù | 5 | 4 | đủ |
| **Nón** | 4 | **3** | **THIẾU 1 dòng** |
| **Đai** | 4 | **3** | **THIẾU 1 dòng** |
Hệ quả nếu **không có dòng thay thế**: đồ Thiên Phẩm mới ở Áo, Nón, Đai chỉ có 3 dòng phụ (yếu hơn đồ cũ), và đồ cũ đủ 4 dòng không thể được chuyển mà giữ nguyên số dòng. Vì vậy **Q11 (dòng thay thế) không thể bỏ**: hoặc thêm dòng thay thế cho các ô này, hoặc chấp nhận giảm số dòng phụ tối đa, hoặc hạ số dòng phụ yêu cầu. Đây là quyết định ảnh hưởng sức mạnh nên chờ chủ game.

### 11.2 Migration trang bị (bất biến bắt buộc)
Hiện có dòng phụ `critResist` (ô Áo, Ngọc bội, Hộ phù, Nón, Đai) và `accuracy` (ô Vũ khí, Nhẫn). Bất biến cần giữ:
1. **Không mất vật phẩm:** số món, `id`, ô, phẩm, cấp, `main`, tên **không đổi** sau migration; số dòng phụ mỗi món không đổi.
2. **Không trùng dòng phụ:** sau migration không có hai dòng cùng khóa trên một món, và không trùng khóa dòng chính.
3. **Không vượt khoảng roll:** giá trị mới nằm trong `[0,80 ; 1,00] × trần × hệ số phẩm × hệ số cấp` của khóa mới.

**Thuật toán** (cho mỗi món, mỗi dòng phụ có khóa `L ∈ {critResist, accuracy}`):
1. Tính phần roll `r = v / (capL × m_phẩm × k_cấp)` (nằm trong 0,80–1,00 vì do `gearRoll` tạo).
2. Khóa đích `R = REPL[ô]` (bảng thay thế cố định, bên dưới). **`R` được chọn nằm NGOÀI pool cũ của ô và khác dòng chính**, nên món không thể đã có `R` (vì mỗi món chỉ có tối đa một dòng `L`, và `R` không từng nằm trong pool) → **bảo đảm không trùng bằng cấu trúc**.
3. Giá trị mới `v' = r × capR × m_phẩm × k_cấp`, làm tròn theo `gRound`; **kẹp vào `[0,80 ; 1,00]×…`** nếu làm tròn đẩy ra ngoài.
4. Thay đúng dòng đó bằng `(R, v')`; thứ tự dòng giữ nguyên.
5. Đưa `R` vào `GSUB[ô]` thay `L` (pool giữ nguyên kích thước) để đồ mới cũng không còn `L`.

**Q11 (v4): thêm dòng vào bể của 3 ô thiếu và đối chiếu `GMAIN`/`GSUB`** (đã kiểm bằng mã thật trong `STAT_S0`):
| Ô | Dòng chính | Bể dòng phụ hiện có | Yêu cầu của chủ game | Kết quả đối chiếu | Dòng thêm (đề xuất) |
|---|---|---|---|---|---|
| **Áo** | maxHp + def | hpRegen, def, **critResist**, ccResist, cursePoisonResist | thêm **Hồi sinh lực** | ❌ **`hpRegen` đã nằm sẵn trong bể Áo**: thêm lần nữa sẽ trùng | **`maxMp` (Nội lực)** (phương án thay thế, không nằm trong bể, không là dòng chính, có tác dụng). Phương án khác: `mpRegen`, `evasion` |
| **Nón** | maxHp + def | def, maxHp, **critResist**, ccResist, cursePoisonResist, hpRegen | thêm **Hồi nội lực** | ✅ `mpRegen` không có trong bể và không là dòng chính; **có tác dụng** (`P.mp += mpR×dt`) | **`mpRegen`** |
| **Đai** | maxHp + hpRegen | hpRegen, def, maxHp, ccResist, **critResist**, aspdPct | thêm **Sinh lực %** | ⚠ không trùng khóa (flat `maxHp` khác `hpPct`), nhưng **`hpPct` chưa tồn tại trong code** (`BASE`, `recalc`, `GSTAT` đều chưa có). Dòng chỉ có tác dụng sau khi S2 cài công thức nhân `hp ×= 1+hpPct/100` | **`hpPct`** (baseline cap 3%, cùng thang cấp của dòng %) |
Các ô còn lại (Vũ khí, Nhẫn, Ngọc bội, Hộ phù) **không cần thêm dòng** vì sau khi gỡ dòng chết bể vẫn đủ cho Thiên Phẩm (4 dòng). Với đồ cũ có dòng chết ở các ô này, dòng được đổi sang **khóa còn trống đầu tiên trong bể** theo thứ tự ưu tiên (`ORDER` trong `STAT_S0`): ví dụ Vũ khí/Nhẫn → `critRate`, `critDmg`, `lifesteal`...; Ngọc bội → `maxMp`, `cursePoisonResist`...; Hộ phù → `maxHp`, `maxMp`....
**Sau khi thêm, số dòng phụ khả dụng (đã đo bằng mã thật, sau trừ dòng chính):** Áo 4, Nón 4, Đai 4 → **Thiên Phẩm đủ 4 dòng** (đạt yêu cầu "không chấp nhận 3 dòng"). Toàn bộ: Vũ khí 5, Giày 6, Hộ phù 4, Ngọc bội 4–5, Nhẫn 4–5.
**Cảnh báo phẩm khóa (5 và 6 dòng phụ):** với 7 phẩm tương ứng 0–6 dòng phụ, khi mở Thánh (5 dòng) và Hỗn Độn (6 dòng) bể hiện tại **không đủ** (nhiều ô chỉ có 4–5 dòng). Đây là việc cho lúc mở hai phẩm đó (cần mở rộng bể), **không ảnh hưởng 5 phẩm đang mở**.
**Nguyên tắc giá trị (Q11):** giữ **tỷ lệ roll tương đối** `U = v/(trần_cũ×hệ số phẩm×hệ số cấp)` ∈ [0,80; 1,00], giá trị mới = `U × trần_mới × hệ số phẩm × hệ số cấp` (cùng hệ số phẩm và cấp), **chưa tăng hệ số roll** (khoảng [0,80; 1,00] giữ nguyên, kẹp nếu làm tròn lệch). Cấp, phẩm, cường hóa (`it.forge`), dòng chính và số dòng phụ của món **không đổi**. Đồ tăng sức mạnh vì dòng chết thành dòng hữu dụng: **chấp nhận** (Q11).
Kiểm bằng tự động: duyệt mọi món trong 3000 mẫu `gearRoll` mỗi ô/phẩm/cấp, áp migration, kiểm 3 bất biến.

**Trường hợp dữ liệu thiếu:** món không có `gv` hoặc không có `subStats` giữ nguyên, qua đường `gearMigrateAll` hiện có trước, rồi mới áp bước này.

### 11.3 Giao thức migration an toàn (quyết định 11)
1. **Phiên bản:** thêm `save.statV` (thiếu = 1). Migration chỉ chạy khi `statV < 2`.
2. **Backup (Q21):** giữ **3 bản backup gần nhất** (xoay vòng, khóa `tdst_bak_<n>`) **và 1 bản trước migration** (`tdst_bak_premig`, **không bị xoay vòng xóa**). Tổng tối đa 4 bản. **Giới hạn dung lượng đã đo:** save mẫu có 120 trang bị Lv60 = **29.448 ký tự** (≈238 ký tự/món; save rỗng 227 ký tự). Ước lượng save thực tế tối đa 80.000 ký tự thì 4 bản ≈ 320.000 ký tự, còn xa mức 5 triệu ký tự của `localStorage` (Chromium/Safari). Quy tắc an toàn: trước mỗi backup kiểm kích thước; nếu `QuotaExceededError`, xóa bản xoay vòng cũ nhất rồi thử lại; nếu vẫn lỗi **không migrate** (chế độ tương thích, chỉ alias khi đọc) và báo trong `save.statLog`. Bản `premig` được ưu tiên giữ. Backup chỉ chạm khóa `tdst*`, không đụng `tdst_lab_*`.
3. **Alias khi đọc (`STAT_ALIAS`):** `dmgW→atk`, `dmgM→atk`, `wDmg→atkPct`; áp ở `resumeCP` cho `cp.mods`, `P.mods`, `cp.stacks`, và mọi nơi lặp khóa chỉ số. **Giữ alias đọc vĩnh viễn** (an toàn nếu có save cũ xuất hiện lại).
4. **Chống NaN:** `recalc` chỉ cộng khi `k in s` và `Number.isFinite(v)`; khóa lạ bị bỏ kèm ghi log (`window.__statLog`); sau `recalc` kiểm toàn `S` hữu hạn, nếu không: rơi về `BASE + trang bị`, ghi `__statErr`.
5. **Dữ liệu thiếu:** `cp.mods`, `cp.stacks`, `gv`, `subStats` thiếu hoặc kiểu sai → thay giá trị rỗng; không ném lỗi.
6. **Chạy nhiều lần (idempotent):** migration lần 2 không đổi gì (bảo đảm bởi `statV` và vì dòng đã chuyển không còn `L`); có test chạy 3 lần liên tiếp so hash.
7. **Bảo toàn trang bị:** so số món, tập `id`, ô đang mặc, `main`, phẩm, cấp trước/sau (3 bất biến 11.2); sai bất kỳ → **rollback** về backup, không đặt `statV`.
8. **Ghi nhật ký** `save.statLog` (số dòng đã chuyển, số món chạm, thời điểm).
9. **Rollback thủ công:** nút/lệnh `__statRestore()` để khôi phục backup khi chủ game báo lỗi.

### 11.4 Bộ kiểm thử migration (khi được duyệt)
`test30/stat_migrate.js`: (1) save mẫu cũ có đủ dmgW/dmgM/wDmg/crRes/accuracy; (2) save trống; (3) save thiếu `gv`; (4) save có khóa lạ; (5) save có `NaN`, chuỗi, `null` trong `mods`; (6) chạy migration 3 lần; (7) 3000 món × 8 ô × 5 phẩm × cấp 1–90; (8) so `pw()` trước/sau 5.4; (9) lực chiến hiển thị không `NaN`; (10) tải `cp` cũ và tiếp tục chạy `sect_smoke.js` 8 phái.

### 11.5 Kế hoạch triển khai (cập nhật 07/12)
| Bước | Nội dung | Ảnh hưởng sức mạnh | Trạng thái |
|---|---|---|---|
| S0 | `STAT_DEF`, `STAT_ALIAS`, kiểm NaN, backup, test hồi quy (không đổi hành vi, không ghi dữ liệu trang bị thực, migration chưa chạy) | không | **XONG** (mục 14, 51/51) |
| S1 | Nhãn/mô tả đúng hành vi (QĐ 5, 7), thẻ chi tiết chỉ số ở màn Nhân Vật | không | **XONG, đã nghiệm thu** (mục 15) |
| S2 | Gộp `dmgW/dmgM→atk`, `wDmg→atkPct`; xóa `openBoost`; trần Né 50; kẹp `crit`; thêm `hpPct` (giá trị 0) | **không** (hồi quy 5.4) | **XONG 07/12** (mục 16) |
| S3 | **[CODE XONG 07/12, migration thật TẮT, chờ nghiệm thu]** Ngừng tạo Chính Xác/Kháng Bạo Kích; thêm dòng bể Áo (`maxMp`, Q31)/Nón (`mpRegen`)/Đai (`hpPct`, Q30); migration đồ cũ (11.2) | ⚠ có (dòng chết thành dòng sống, đã chấp nhận) | **Chuẩn bị + thử trên BẢN SAO save được phép; migration trên save thật chờ báo cáo + duyệt riêng** |
| S4 | Lực chiến baseline (song song, chưa thay) + Combat Lab (`?lab=1`) | không | chờ S2 |
| S6 (mới, ✓ 07/12 runtime) | Trấn Tà: `enemyFamily`, dòng riêng `item.tt` (Vũ khí, Hộ phù), hệ số trong `hit()`, Hộ Đạo, Nhiếp Hồn | ⚠ có khi có đồ Trấn Tà; không có `item.tt` thì ×1 | chờ Q24, Q27, Q32, Q33 và kết quả Lab |
| S5 | **Sau Alpha:** tách Tốc đánh / Giảm hồi chiêu / Giảm hồi Thần Giáng, gộp `bSpd` | ⚠ có | sau cân bằng Alpha |

**Thứ tự đề xuất:** S0 ✓ → S1 ✓ → (duyệt Q30, Q31) → S2 → S3 (migration thật chỉ chạy sau duyệt riêng) → S4 → S6 → S5.
**Phụ thuộc:** S3 cần S2 (khóa `atk`, `atkPct`, `hpPct`, bảng alias) và Q31. S4 cần S2 (đọc khóa mới). S6 cần S4 để hiệu chỉnh số, cần bảng phân họ quái (Q24) và quyết định Q32, Q33. S5 cần số liệu Lab và Alpha.
**Lý do thêm S6:** Trấn Tà là cơ chế gameplay mới (đồ có dòng riêng, hệ số sát thương mới, giảm sát thương nhận, thưởng Linh Hồn). Tách riêng để S1–S3 chỉ là dọn dẹp/đồng bộ chỉ số, không trộn với cơ chế mới.

## 12. Câu hỏi: trạng thái Q1–Q10 và quyết định còn thiếu

### 12.1 Q1–Q10 (bản đầu) và trạng thái sau phản hồi

| # | Câu hỏi bản đầu | Quyết định của chủ game | Trạng thái |
|---|---|---|---|
| Q1 | Xóa Kháng Bạo Kích? | Loại khỏi pool trang bị Lv90; migration đồ cũ an toàn (11.2) | **ĐÃ QUYẾT** (còn Q11 về dòng thay thế) |
| Q2 | Gộp `bSpd` vào `aspd`? | **Không**, giữ hành vi; sau Alpha tách 3 chức năng độc lập | **ĐÃ QUYẾT** (thực hiện sau Alpha) |
| Q3 | Chính Xác: ngưng rơi hay giữ? | Loại khỏi pool trang bị Lv90 | **ĐÃ QUYẾT** |
| Q4 | Đặt trần chiến đấu mới (Xuyên phòng thủ 60, Tốc đánh 100)? | Chưa trả lời riêng; quyết định 8: mọi thay đổi ảnh hưởng sức mạnh chờ duyệt | **CHƯA ĐẶT, GIỮ NGUYÊN** (mục 6.7 h) |
| Q5 | Đổi tên (Dương Khí...)? | Giữ tên dễ hiểu, không Việt hóa quá mức; đã liệt kê 11 tên | **ĐÃ QUYẾT** |
| Q6 | Trấn Tà là nhóm kháng? | **Không.** Nhóm thuộc tính chuyên biệt trên trang bị, chưa triển khai | **ĐÃ QUYẾT** (còn câu hỏi thiết kế 12.2) |
| Q7 | Tách dị năng khỏi bảng chỉ số và lực chiến? | "Chưa tự loại bỏ"; cần mô tả rõ (4.2) | **CHƯA QUYẾT** (tách UI/lực chiến) |
| Q8 | Công thức lực chiến √(Công×Thủ)? | Chỉ là baseline thử nghiệm; kiểm bằng Combat Lab 4 vai trò | **ĐÃ QUYẾT hướng** (chờ kết quả Lab) |
| Q9 | Hồi sinh lực: giữ "/5 giây" hay đổi "/giây"? | Sửa mô tả theo hành vi thực tế (giữ số, ghi "mỗi 5 giây") | **ĐÃ QUYẾT** |
| Q10 | Hiện "Vận Số/May mắn" trong bảng chính? | Tên "May mắn" nằm trong danh sách giữ tên | **ĐÃ QUYẾT** (hiện; vị trí do UI) |

### 12.2 Quyết định còn thiếu (nguyên văn bản gửi lần trước, thêm cột "Quyết định của chủ game")

| # | Câu hỏi | Đề xuất của tao | Ghi chú | Quyết định của chủ game |
|---|---|---|---|---|
| Q11 | **Dòng thay thế khi migration** `critResist`/`accuracy` của đồ cũ (bảng REPL 11.2): chấp nhận dòng sống thay cho dòng chết (tăng sức mạnh nhẹ), hay phải **không tăng sức mạnh** (ví dụ chuyển thành dòng đã khóa không tác dụng, hoặc quy đổi sang chỉ số có giá trị tương đương đã định)? | Chấp nhận bảng REPL (chỉ số nền, giá trị nhỏ) | Ảnh hưởng sức mạnh: ⚠ | **CHƯA QUYẾT** (xem phát hiện mới ở 11.2.0) |
| Q12 | Công kích % (`atkPct`) và Công kích phẳng (`atk`): **giữ cộng chung** (số y hệt, an toàn) hay chuyển sang **nhân** để "phẳng" và "%" khác nhau thật? | Giữ cộng chung ở giai đoạn này | Chuyển sang nhân là đổi sức mạnh ⚠ | **ĐÃ QUYẾT:** giữ công thức hiện tại; tách dữ liệu phẳng/%; chưa chuyển sang nhân |
| Q13 | Ánh xạ 4 vai trò Combat Lab với phái nào (nhất là **Buff**)? | Tank=Thiên Cương, DPS cận=Trảm Yêu Ty, Dame xa=Mao Sơn, Buff=Cửu U hoặc Phá Sát (chủ game chọn) | Combat Lab cần sớm chốt | **ĐÃ QUYẾT:** Mao Sơn (Dame xa), Trảm Yêu Ty (DPS cận), Thiên Cương (Tank cận), Cửu U Tông (Buff xa) |
| Q14 | **Trấn Tà**: mỗi thuộc tính (Tru Tà, Trảm Quỷ, Trấn Hồn, Diệt Yêu, Phá Thi, Phá Tà) tác dụng lên **họ quái** nào? Cần danh mục họ quái (quỷ, hồn, yêu, thi, tà...) gắn vào từng loại quái trong `ET` | chờ chủ game | Chưa làm | **ĐÃ QUYẾT hướng:** 5 `enemyFamily` (Quỷ tộc, Linh thể, Yêu tộc, Thi quái, Tà vật) tách khỏi `enemyRank`; 6 thuộc tính Trấn Tà Alpha. Còn cần duyệt bảng phân họ (4.3.1) |
| Q15 | Trấn Tà nằm ở **ô trang bị nào** (ô riêng? một dòng đặc biệt cố định? giới hạn số dòng)? Nguồn lấy từ đâu (rơi, rèn, bộ)? | chờ chủ game | Chưa làm | **ĐÃ QUYẾT một phần:** dòng riêng; chỉ Vũ khí và Hộ phù; tối đa 1 dòng/món. **Chưa chốt** tỉ lệ xuất hiện và phẩm chất yêu cầu |
| Q16 | Trấn Tà tính vào **lực chiến** thế nào, và có nằm trong 26 chỉ số hay là hệ riêng? | hệ riêng, tính lực chiến sau | Chưa làm | **ĐÃ QUYẾT:** chưa tính Trấn Tà vào lực chiến chung |
| Q17 | **Dị năng** (4.2): tiếp tục chỉ có từ thẻ, hay cho lên trang bị/bí tịch? Có tính lực chiến không (hiện `lifeKill×50`)? | giữ nguồn thẻ; không tính lực chiến | Chưa tự loại bỏ | **ĐÃ QUYẾT:** giữ 4 dị năng trong trận; không vào pool trang bị thường; không tính lực chiến hồ sơ; có thể dùng cho vũ khí Boss sau |
| Q18 | Tên hai chỉ số tốc đánh: "Tốc đánh" / "Tốc đánh thường" có đủ rõ cho người chơi (khi `aspd` còn rò sang skill) hay thêm chú thích? | thêm chú thích trong thẻ chi tiết | Chờ Alpha tách | **ĐÃ QUYẾT:** giữ tên Tốc đánh thường (`bSpd`) / Tốc đánh (`aspd`); tooltip mô tả đúng; chưa gộp |
| Q19 | "Pool trang bị **Lv90**": áp từ khi mở Lv90 hay áp ngay bây giờ cho mọi đồ rơi? | áp ngay (đồ mới không còn dòng chết) | Cần xác nhận thời điểm | **ĐÃ QUYẾT:** ngừng tạo Chính Xác, Kháng Bạo Kích ở mọi cấp. Còn **Q11** để giải quyết bể dòng phụ cạn |
| Q20 | Thang lực chiến mới: neo lực chiến Lv1 gốc ≈ 570 (như cũ) hay đổi thang? | giữ neo 570 | Tùy kết quả Lab | **ĐÃ QUYẾT:** neo theo Lv1 không trang bị; hệ số vẫn baseline |
| Q21 | Backup save: giữ bao nhiêu bản, có nút xuất/nhập cho người chơi? | 2 bản tự động, không nút | | **ĐÃ QUYẾT:** 3 bản gần nhất + 1 bản trước migration; đã đo dung lượng (11.3) |
| Q22 | Các giá trị tham số baseline lực chiến (0,5; 0,25; 1,5; 0,15; 0,2...) do tao đặt, cần **chủ game cho phép chỉnh sau Lab** | đồng ý | | **ĐÃ QUYẾT:** developer chỉnh tham số trong Combat Lab, tách khỏi save chính |

### 12.3 Trả lời của chủ game cho Q11 và Q23–Q29 (v4)

| # | Quyết định | Trạng thái |
|---|---|---|
| Q11 | Giữ 2 dòng chính, 0–6 dòng phụ/7 phẩm; thêm dòng Hồi sinh lực (Áo), Hồi nội lực (Nón), Sinh lực % (Đai); chấp nhận tăng sức mạnh, chưa tăng hệ số roll | **ĐÃ QUYẾT hướng.** Phát hiện: Hồi sinh lực đã có sẵn ở bể Áo → đề xuất thay `maxMp` (**Q31**); Sinh lực % cần stat mới (**Q30**) |
| Q23 | Cộng chung trong nhóm, nhân một lần, sau phòng thủ và chí mạng, trước trừ HP và hút sinh lực | **ĐÃ QUYẾT.** Còn Q32 (DoT, phản chấn, Thần Giáng) |
| Q24 | Giữ 5 họ, mỗi quái một họ chính | **ĐÃ QUYẾT.** 6 dòng chờ duyệt (4.3.1b) |
| Q25 | Hộ Đạo từ yêu ma; không giảm bẫy/tự mất máu; 5% baseline, trần thử 20% | **ĐÃ QUYẾT.** Còn Q33 (thẻ nguồn, Độc) |
| Q26 | Nhiếp Hồn +10% Linh Hồn rơi từ quái; không áp nhiệm vụ/rương/phân giải/nguyên liệu Boss; xử lý phần lẻ | **ĐÃ QUYẾT** (4.3.8) |
| Q27 | Chỉ Vũ khí và Hộ phù; tỉ lệ theo phẩm; vũ khí Boss cố định | **ĐÃ QUYẾT** (4.3.3) |
| Q28 | Đồ cũ nhận Trấn Tà qua Khắc Ấn tại Rèn Đúc (tương lai) | **ĐÃ QUYẾT**, chi phí chưa chốt |
| Q29 | Combat Lab Solo + đo hỗ trợ nhóm bằng đồng minh giả lập | **ĐÃ QUYẾT** (9.2) |

### 12.4 Quyết định còn thiếu (mới)

| # | Câu hỏi | Đề xuất của tao |
|---|---|---|
| Q30 ✅ ĐÃ DUYỆT 07/12 | **`hpPct` (Sinh lực %)** là chỉ số mới: có đồng ý đưa vào bảng 4.1 làm chỉ số thứ 27, công thức `hp ×= 1+hpPct/100` ở tầng nhân nội tại, cap dòng phụ baseline 3%? Có hiển thị trong Thuộc tính không? | Đồng ý; cài ở S2 (chỉ khi bảng được duyệt); hiển thị ở tab Cơ bản; baseline 3% |
| Q31 ✅ ĐÃ DUYỆT 07/12 (`maxMp`) | **Áo**: `hpRegen` đã nằm trong bể Áo nên "thêm Hồi sinh lực" không khả thi. Chọn dòng thay thế: `maxMp` (đề xuất), `mpRegen` hay `evasion`? | `maxMp` |
| Q32 | **Trấn Tà tấn công có áp cho `rawDmg`** (DoT Chảy máu/Độc/Thiêu do người chơi gây, phản chấn, phản đòn khiên chuông) hay chỉ `hit()`? Có áp trong **Thần Giáng** không? | Áp cho DoT và phản đòn do người chơi gây (thêm tham số `tt`); không áp bẫy; áp cả Thần Giáng |
| Q33 | **Hộ Đạo**: (a) đồng ý thêm tham số nguồn cho `hurtPlayer` (bẫy `origin:'trap'`, mặc định là quái); (b) Độc (`P.hp-=…`) không áp Hộ Đạo vì đã có Kháng tà độc? | Đồng ý cả hai |
| Q34 | **Lực chiến**: neo Lv1 không trang bị = 570 có giữ không? (chưa thay lực chiến đang hiện; chỉ baseline trong Lab) | Giữ |
| Q35 | **Combat Lab hỗ trợ nhóm**: số liệu đo là gì (sát thương đồng minh gây thêm, sát thương/hồi máu được chặn, thời gian sống đồng minh)? Đồng minh giả lập có kỹ năng hay chỉ cọc? | Ba chỉ số trên; đồng minh là bot DPS đứng yên có máu |
| Q36 | Dự trữ mở rộng bể dòng phụ khi mở Thánh/Hỗn Độn (5 và 6 dòng phụ): làm cùng lúc mở phẩm hay đặt chỗ từ bây giờ? | Cùng lúc mở phẩm |

## 14. BÁO CÁO S0 (chuẩn bị, không đổi hành vi)

Ngày: 07/12. Phạm vi: đúng danh sách được phép (STAT_DEF, alias, backup, test hồi quy, kiểm NaN/dữ liệu thiếu). **Không** đổi công thức chiến đấu, **không** sửa skill Final, **không** chạy migration trên save thật, **không** triển khai Trấn Tà.

### 14.1 Đã thêm
| Mục | Vị trí | Nội dung |
|---|---|---|
| Khối mã S0 | `game/index.html`, ngay trước `window.TDST=` (134 dòng, **chỉ thêm, không xóa/sửa dòng cũ**) | Đối tượng `STAT_S0` gán `window.STAT_S0`; **không có dòng nào của game gọi nó** (`recalc`, `hit`, `hurtPlayer`, `resumeCP`, `invList` không đổi) |
| `STAT_DEF` | trong `STAT_S0` | 26 chỉ số + 4 dị năng + ẩn (`acc`, `crRes`) + xóa (`openBoost`) + đề xuất (`hpPct`), có trần chiến đấu hiện hành và `cap.power` baseline |
| Alias | `ALIAS`, `aliasKey`, `legacyKey`, `normMods`, `denormMods` | `dmgW, dmgM → atk`, `wDmg → atkPct`; bỏ NaN/Infinity/chuỗi/null/khóa lạ; chạy lại không đổi |
| Kiểm NaN | `auditNaN`, `auditS` | trả danh sách đường dẫn hỏng, không ném lỗi |
| Backup | `backup`, `restore`, `listBackups` | 3 bản xoay vòng + 1 bản `premig`; nhận **đối tượng lưu trữ do bên gọi đưa vào** (test dùng bản sao); xử lý `QuotaExceededError`; không bao giờ xóa save chính |
| Migration trên bản sao | `migrateGearLines`, `verifyGearMigration`, `proposedPools`, `ORDER`, `ADD` | thuần (nhận món, trả bản sao); kiểm 6 bất biến |
| Test | `cong_cu/claude/test30/stat_s0.js` + `golden/stat_{maoson,thiencuong,tramyeu}.json` | chạy `NODE_PATH=$(npm root -g) node cong_cu/claude/test30/stat_s0.js` |
| Hỗ trợ test | `cong_cu/claude/rec_lib.js` thêm `EV:s=>eval(s)` vào `TDST` **chỉ khi chạy test** (rec_lib tự chèn; game thật không có) | để test đọc hằng số nội bộ |

### 14.2 Kết quả
**ĐẠT: 51/51 kiểm tra, 0 lỗi** (`node cong_cu/claude/test30/stat_s0.js`, 8 nhóm A–H):
| Nhóm | Nội dung | Kết quả |
|---|---|---|
| A | `STAT_S0` có mặt; game **không gọi** nó (chỉ 3 lần xuất hiện: khai báo, gán `window`) | đạt |
| B | Mọi khóa `BASE` có trong `STAT_DEF` | đạt |
| C | Trần `STAT_DEF` khớp trần đang chạy: Né 50, Giảm hồi chiêu 40, Kháng khống chế 65, Kháng tà độc 65, Giảm hồi Thần Giáng 50, `recalc` kẹp dodge 60 | đạt |
| D | Hoán đổi `dmgW ↔ dmgM`: `pw()` và `gp()` bằng nhau **tuyệt đối** (60 mẫu × 3 phái Final); gộp `wDmg` vào điểm phẳng lệch tối đa ~1e-16 (nên giữ `atkPct` riêng) | đạt |
| E | Alias cộng dồn đúng; bỏ NaN, Infinity, chuỗi, null, khóa lạ; null/undefined/mảng/chuỗi không ném lỗi; chạy lại không đổi | đạt |
| F | Backup trên bản sao: 3 bản xoay vòng, bản `premig` không bị xoay mất, khôi phục được, bản hỏng không khôi phục, hết dung lượng thì save chính vẫn nguyên | đạt |
| G | Migration trên bản sao: **4.771 món có dòng chết** (trong 12.800 món sinh ra, 8 ô × 5 phẩm × 4 cấp), gồm 1.683 Thiên Phẩm: 0 lỗi, 0 vi phạm bất biến (bảo toàn id/ô/phẩm/cấp/cường hóa/dòng chính/số dòng phụ, không trùng, đúng bể, đúng khoảng roll), chạy lần 2 không đổi, dữ liệu thiếu/hỏng giữ nguyên | đạt |
| H | **Ảnh chụp công thức** của bản S0 trùng bản gốc **tuyệt đối** cho 3 phái Final: 40 bộ chỉ số × (`S`, `CS`, `pw()`, `gp()`, lực chiến) + 160 món `gearRoll` + `CARDS`/`GSUB`/`GSUBC`/`GMAIN`/`BASE` (84–86 KB mỗi phái). Chạy lại **bản gốc** cho ảnh chụp giống hệt, nên harness đáng tin | đạt |
Mô phỏng sát thương 20 giây trong thời gian thực **chưa xác định tuyệt đối** (cùng bản gốc chạy hai lần lệch 0,02–0,53%); vì vậy sát thương chỉ so trong ngưỡng 3% (kết quả S0 so bản gốc: Mao Sơn 0,02%, Thiên Cương 0,12%, Trảm Yêu 0,53%), còn bằng chứng "không đổi công thức" dựa vào ảnh chụp công thức tuyệt đối ở trên. Save thật (`localStorage.tdst`) trước và sau toàn bộ kiểm thử **giống hệt**.

### 14.3 Những gì S0 KHÔNG làm (đúng điều kiện chủ game)
- Không chạy migration; save thật được chụp `localStorage.tdst` trước/sau toàn bộ kiểm thử: **giống hệt**.
- Không wiring `STAT_S0` vào game; không đổi `BASE`, `CARDS`, `GSUB`, `recalc`, `pw`, `hit`, `hurtPlayer`, UI.
- Không triển khai Trấn Tà, Hộ Đạo, Nhiếp Hồn, `hpPct`, `enemyFamily`.
- Không đổi hệ số, tỉ lệ, trần nào (mọi con số mới là baseline trong tài liệu).

### 14.4 Phát hiện trong S0
1. **Gộp `wDmg` vào điểm phẳng không bit-identical:** `(dmgW + wDmg)/100` ≠ `dmgW/100 + wDmg/100` ở mức 1 ulp (~1e-16) vì số học dấu phẩy động. Vì vậy thiết kế **giữ `atkPct` làm khóa riêng**, cộng cùng nhóm đúng như công thức hiện tại (Q12). Hoán đổi `dmgW ↔ dmgM` thì **tuyệt đối bằng nhau** (đã chứng minh).
2. **Harness golden phải gieo lại bộ ngẫu nhiên sau khi vào Luyện Công**, nếu không số khung đã chạy trước đó làm kết quả lệch ±2%; đã sửa (`__rs`) và xác nhận tính xác định bằng chạy lại bản gốc.
3. **Bể dòng phụ:** sau gỡ `critResist`/`accuracy`, Vũ khí còn 5, Hộ phù 4, Ngọc bội 4–5, Nhẫn 4–5; Áo/Nón/Đai chỉ còn 3 nếu không thêm dòng (đã giải quyết bằng Q11).
4. **Sáu bất biến migration đạt trên 4.771 món có dòng chết**, gồm 1.683 món Thiên Phẩm.

### 14.5 Điều kiện để sang S1
Chủ game duyệt: bảng 4.1 (kể cả `hpPct`, Q30), Q31–Q36, và 6 dòng phân họ (4.3.1b). S1 chỉ đổi nhãn/mô tả và giao diện, không đổi sức mạnh.

## 15. BÁO CÁO S1 (nghiệm thu 07/12)

**Phạm vi đã duyệt:** nhãn/mô tả (QĐ 5, 7) và giao diện chi tiết chỉ số. Không đổi công thức, số liệu, kỹ năng Final, dữ liệu trang bị; migration chưa chạy.

### 15.1 File đã sửa
| File | Nội dung |
|---|---|
| `game/index.html` | `STATN` và `GSTAT` (chỉ nhãn); mô tả thẻ Né tránh (`CARDS`, chỉ chữ); `nvStatsHTML` viết lại, thêm `NV_INFO`, `nvInfoHTML`, biến `nvInfo`/`NVV`; 3 chỗ trong handler click; một khối CSS `s1stats`; `renderNV` đặt lại `nvInfo`. **Không đụng** `recalc`, `pw`, `gp`, `hit`, `hurtPlayer`, `BASE`, `GSUB`, `GMAIN`, `powerOf` |
| `cong_cu/claude/test30/stat_s0.js` | snapshot `CARDS` chỉ so số (khóa, giá trị, đơn vị, trần), không so chuỗi mô tả |
| `cong_cu/claude/test30/golden/snap_*.json` (3 file) | trường `CARDS` rút còn số, suy ra từ chính dữ liệu bản gốc đã ghi |
| `CHARACTER_STATS_DESIGN.md` | báo cáo này |

### 15.2 So sánh hành vi trước/sau S1
| Mục | Trước | Sau |
|---|---|---|
| Hồi sinh lực (nhãn) | "HP/giây" (sai đơn vị) | "mỗi 5 giây" (đúng `regen×0,2`) |
| Kháng tà độc (mô tả) | "Độc, Nguyền, Chảy Máu, Thiêu" | chỉ Độc (đúng hành vi) |
| Né tránh (thẻ) | "tối đa 60%" | "tối đa 50% kể cả 5% gốc" |
| Tên | Cơ duyên, Tu vi nhận, Hút huyết, Tỉ lệ bạo kích, Sát thương bạo kích | May mắn, Kinh nghiệm, Hút sinh lực, Tỷ lệ chí mạng, Sát thương chí mạng |
| Thẻ trong tab | Chính Xác, Kháng Bạo Kích (hai chỉ số vô dụng) | thay bằng May mắn và Tốc đánh thường; mỗi tab vẫn 8 thẻ |
| Chạm thẻ chỉ số | không có phản ứng | mở màn chi tiết: Tác dụng, Công thức, Giới hạn, Nguồn, Lượt này; có nút Quay lại; tab ẩn khi đang mở chi tiết |
| Tooltip Tốc đánh / Tốc đánh thường | không có | đúng nguyên văn Q18 |
| Số liệu chỉ số, sát thương, lực chiến | | **giống hệt** (ảnh chụp công thức trùng tuyệt đối) |

### 15.3 Kết quả kiểm thử
- **Hồi quy `stat_s0.js` trên bản S1: 51/51 đạt.** Ảnh chụp công thức 3 phái Final trùng bản gốc tuyệt đối (40 bộ chỉ số, 160 món `gearRoll`, `BASE`, `GSUB`, `GSUBC`, `GMAIN`, số liệu thẻ). Sát thương mô phỏng 20 giây lệch Mao Sơn 0,64%, Thiên Cương 0,59%, Trảm Yêu 0,02% (mô phỏng chưa xác định tuyệt đối, bản gốc tự chạy lại cũng lệch cỡ đó). Save thật không đổi.
- **Chụp và đo 8 cỡ màn** (550×278, 811×260, 667×375, 852×393, 932×430, 956×440, 1100×620, 1280×720): mỗi tab đủ 8 thẻ, 0 thẻ tràn ngang, 0 lỗi trang, chạm thẻ rồi Quay lại và đổi tab hoạt động. Đã mở ảnh để soi ở 550×278 và 852×393; sáu cỡ còn lại kiểm bằng số đo (chưa mở từng ảnh).
- **Lỗi phát sinh:** (1) vùng đọc chi tiết ở màn thấp chỉ 91–116 px do tab chiếm chỗ: đã vá bằng cách ẩn tab khi mở chi tiết (nay 151–161 px ở 811×260 và 550×278). (2) Bảng gợi ý GPU của trình duyệt headless (`#gpuTip`) chặn chuột trong kiểm thử: lỗi của môi trường test, không phải của game; test đã ẩn nó. (3) Golden `CARDS` có chuỗi mô tả nên báo lỗi giả khi đổi chữ: đã chuyển sang so số.
- **Hạn chế còn lại:** chi tiết ở 550×278 và 811×260 vẫn phải cuộn (chạm nội dung kéo xuống) vì chiều cao màn thấp; Công kích % và Hồi sinh lực hiển thị gộp trong mô tả thẻ chứ chưa là thẻ riêng; thẻ May mắn luôn 0 ở sảnh (chỉ tăng bằng thẻ trong trận).

## 16. BÁO CÁO S2 (07/12)

**Quyết định đã duyệt:** Q30 (hpPct chỉ số thứ 27, mặc định 0, nhân một lần ở tầng nội tại, baseline tối đa 3% mỗi dòng phụ — không phải trần tổng, hiển thị tab Cơ bản), Q31 (Áo dùng `maxMp`), thêm S6, thứ tự S0→S1→S2→S3→S4→S6→S5.

### 16.1 Thay đổi (`game/index.html`)
| Hạng mục | Nội dung |
|---|---|
| Khóa chuẩn | `BASE`: `dmgW`+`dmgM` → `atk`; `wDmg` → `atkPct`; thêm `hpPct:0`; xóa `openBoost`. Bảng `AKEY/AK/akObj` quy khóa cũ về khóa chuẩn |
| Dữ liệu cũ | `P.mods` và `P.stacks` (checkpoint) đọc qua `akObj` khi tải; `recalc` cộng `P.mods` qua `AK`; bí tịch `b:{...}` đổi khóa; `GK2S`/`GS2K`/`STATN`/`GSTAT` có khóa mới (khóa cũ giữ để hiển thị đồ cũ) |
| Công thức | `pw`, `gp`, gai phản đòn, `powerOf`, `getComputedCharacterStats`, `QC` ước tính: `S.atk`, `S.atkPct` (công thức giữ nguyên: `1 + atk/ATK_BASE + atkPct/100`) |
| Thẻ tu luyện | hai thẻ Ngoại công/Pháp lực gộp thành một thẻ "Công Kích" (+8, không còn lọc theo hệ phép) |
| `hpPct` | `recalc` và `lobbyStats`: `hp ×= 1 + hpPct/100` sau mọi cộng phẳng (cùng chỗ nhân nội tại), một lần; hiện trong mô tả thẻ Sinh Lực; chưa có nguồn nào cộng nên luôn 0 |
| `openBoost` | xóa; chiêu Gầm của Thần Giáng dùng hệ số 1 (trước đây `1+0,5×0`) |
| Trần | `dodge` kẹp 50 (trước 60; hiệu lực chiến đấu vốn đã là 50); `crit` kẹp 0..100 (trước kẹp ở `hit()`) |
| Không đụng | kỹ năng/VFX các phái, `hit`, `hurtPlayer`, `BASE.hp`... , nguồn trang bị (`GSUB`, `GMAIN`: S3) |

### 16.2 Kiểm tra tương tác Q30 (Sinh lực %)
- Cộng phẳng (đồ, bí tịch, thẻ, Trúc Cơ Đan) vào trước, rồi nhân `1+hpPct/100`: đo hp=100+100 phẳng, hpPct 3 → ×1,03 đúng.
- Nội tại Thiết Cốt (×1,2) và Phá Ma Bất Hoại của Thiên Cương (×1,15) là phép nhân độc lập: tích số cuối không đổi thứ tự (nhân giao hoán), không cộng dồn giữa chúng.
- Buff tạm, hồi phục, khiên, kỹ năng theo %Máu tối đa (khiên Kim Cang, Trận Trấn Áp... đọc `S.hp`): đều lấy `S.hp` đã gồm hpPct, nên tăng tương ứng — **hiện không có nguồn hpPct nên số giữ nguyên**; sau S3 nguồn này mới xuất hiện, khi đó khiên theo %Máu tối đa của Thiên Cương sẽ tăng tỉ lệ với hpPct (đúng thiết kế, cần ghi vào Lab).
- `P.hp = min(P.hp, S.hp)` giữ nguyên: Máu hiện tại không tăng theo hpPct khi vào trận (chỉ trần tăng).

### 16.3 Hồi quy
- `stat_s0.js`: 60/60 `ok`, KẾT QUẢ ĐẠT. Ảnh chụp công thức 3 phái Final (40 bộ chỉ số sinh bằng khóa CŨ rồi dịch, so với golden ghi từ bản gốc): S, CS, pw, gp, lực chiến, 160 món gearRoll, CARDS (đã gộp), GSUB/GSUBC trùng tuyệt đối. Khác biệt duy nhất được phép: `dodge` > 50 (kẹp 50 thay 60) làm lực chiến các mẫu đó khác nên bỏ so lực chiến mẫu đó; `crit` ≤ 35 trong mẫu nên không bị kẹp ảnh hưởng.
- Float: `atk/atkPct` cùng nhóm lệch tối đa 2,2e-16 (ulp), không bit-identical nên `atkPct` giữ khóa riêng như thiết kế.
- Sát thương mô phỏng 20 giây lệch 0,13%–2,12% (Mao Sơn chạy lại 0,95% và 2,12%: nhiễu mô phỏng, công thức đã chứng minh trùng).
- `sect_smoke`: 7 phái, 0 lỗi trang (chỉ 404 ảnh đã xóa từ trước).

### 16.4 Backlog (không chặn S2)
1. Công kích % và Hồi sinh lực chưa có thẻ riêng ở Thuộc tính.
2. Màn chi tiết ở 550×278, 811×260 vẫn phải cuộn.
3. May mắn ở sảnh luôn 0 (chỉ tăng bằng thẻ trong trận).
4. S4 phối hợp Combat Lab theo Prompt 07, không xây Lab trùng.
5. Cần chủ game cho biết Prompt 07 / Combat Lab hiện ở đâu (trong repo chưa thấy).

## 17. BÁO CÁO S3 (07/12)

**Trạng thái:** mã nguồn xong và kiểm thử trên bản sao. **Migration trên save thật CHƯA chạy**: cờ `STAT_MIG_ON=false`. Chờ nghiệm thu rồi mới bật.

### 17.1 Thay đổi
| Hạng mục | Nội dung |
|---|---|
| Bể dòng phụ (`GSUB`) | gỡ `accuracy`, `critResist` khỏi mọi ô; Áo + `maxMp` (Q31); Nón + `mpRegen`; Đai + `hpPct` (Q30). `GSUBC.hpPct=3` (baseline ở Cấp 1 Phàm Phẩm, nhân theo phẩm và cấp như mọi dòng %; **không** phải trần cứng 3% cuối cùng, xem 17.5) |
| Nguồn tạo đồ | chỉ có `gearRoll`; `makeItem`, `gearReroll`, tẩy luyện, `gearMigrate`/`gearResplit` đều đi qua nó nên không còn nơi nào tạo Chính Xác/Kháng Bạo Kích. `accuracy`, `critResist` còn trong `GSUBC/GSTAT/GS2K` chỉ để đọc đồ cũ |
| Migration (`gearLinesMigrate(sv)`) | quét `inv` (gồm đồ đang mặc), `pend` (hàng chờ), `bossChest`, `cp` (checkpoint); mỗi món qua `STAT_S0.migrateGearLines` + `verifyGearMigration`, ghi tại chỗ (không thêm/xóa món); gọi từ `invList()` chỉ khi `STAT_MIG_ON` và `!save.statMig`, kèm `backup('premig')` |
| Thẻ trong trận (checkpoint) | **lỗi phát hiện khi kiểm lại S2:** checkpoint lưu chỉ số thẻ (`CARDS.indexOf`), gộp thẻ Công kích làm lệch các thẻ sau nó 1 vị trí. Đã sửa: lưu thêm khóa `ck`; checkpoint cũ (không có `ck`) quy theo bảng chỉ số cũ (`dmgM`→`atk`, sau đó lùi 1). Đã thử đủ 26 chỉ số cũ |

### 17.2 Kiểm tra theo yêu cầu (07/12)
1. **Xác suất rút thẻ Công kích:** mỗi vũ khí trước/sau có đúng 31 thẻ, cùng trọng số (Công kích trọng số 8, giới hạn cộng dồn 99, +8). Rút 4000 lượt cùng seed cho cả Kiếm và vũ khí phép (Phù Chú): chuỗi thẻ trùng từng lần, số lần ra Công kích 376/376. Tốc độ tăng sức mạnh trong trận không đổi.
2. **Sát thương cùng seed, không nhiễu:** bỏ mô phỏng thời gian thực. Cùng seed, gọi `hit()` 300 nhát trước mộc nhân, 3 phái Final × 3 cấu hình chỉ số (gốc; +80 Ngoại công; hỗn hợp Ngoại/Nội/Tinh luyện + chí mạng + tốc đánh), so bản gốc trước S0 với bản hiện tại: **9/9 chuỗi trùng từng nhát** (ví dụ tổng 28739,69 = 28739,69). Công cụ `cong_cu/claude/test30/stat_s2.js <thư mục game gốc>`.
3. **Pool 7 phẩm:** 5 phẩm đang mở đủ (số dòng trống nhỏ nhất 4, phẩm cao nhất cần 4). **Với 7 phẩm chưa đủ:** nếu Phẩm 6 và 7 có 5 và 6 dòng phụ thì mọi ô chỉ còn 4–6 dòng trống (Áo, Nón, Đai, Hộ phù, Ngọc bội: 4–5). Bộ tạo đồ tự giới hạn theo bể nên không lỗi và không trùng, nhưng phẩm khóa sẽ thiếu dòng. Việc mở rộng bể thuộc **Q36**, cần chủ game quyết trước khi mở phẩm 6–7.
4. **Dị Sự sau merge:** `disu_engine.js` 0 lỗi trang; dòng tải checkpoint đã gộp giữ `diRun` (`cp.di`) và `akObj` (bộ đếm lượt, lưu `cp.di`, thua, bỏ qua, truy sát đều đạt).

### 17.3 Migration trên BẢN SAO save (`stat_s3.js`)
Bản sao: 1.600 món tạo bằng **bể cũ** (có dòng chết), phân bố: túi 960, hàng chờ 320, rương Boss 40, checkpoint 40, 8 món đang mặc (mỗi ô một món Thiên Phẩm); 8 ô × 5 phẩm × 4 cấp (1, 30, 60, 90) × cường hóa 0–6.
| Chỉ tiêu | Kết quả |
|---|---|
| Món có dòng chết / đã chuyển | 501 / 501 (túi 353, hàng chờ 112, rương Boss 20, checkpoint 16); còn dòng chết sau chuyển: 0 |
| Lỗi | 0 món lỗi; dữ liệu hỏng/thiếu (null, số, thiếu trường, giá trị NaN) không ném lỗi |
| Bảo toàn | id, ô, phẩm, cấp, cường hóa, tên, loại dòng chính, **số dòng phụ**, dòng chính, và các dòng phụ không chết: giữ nguyên 100%; 607 món không có dòng chết không đổi một byte |
| Vật phẩm | danh sách id ở túi, hàng chờ, rương, checkpoint và đồ đang mặc: không đổi, không nhân đôi |
| Lặp lại | chạy lần 2, lần 3: 0 món đổi, toàn bộ save giống hệt lần 1 |
| Tỷ lệ roll | giữ tương đối (kẹp về 0,8–1,0 của khoảng roll mới) |
| Save thật | không bị ghi (so sánh trước/sau), không `save.statMig` |

### 17.4 Thống kê dòng phụ trước/sau (bản sao)
| Dòng | Trước | Sau |
|---|---|---|
| Chính Xác | 113 | 0 |
| Kháng Bạo Kích | 388 | 0 |
| Nội lực tối đa (`maxMp`) | 92 | 229 |
| Hồi nội lực (`mpRegen`) | 0 | 82 |
| Sinh lực % (`hpPct`) | 0 | 76 |
| Kháng khống chế | | 449 |
| Kháng tà độc | | 326 |

### 17.5 Mức thay đổi sức mạnh (⚠ có thật, đã được chấp nhận ở Q11)
Đo lực chiến khi mặc riêng từng món (sau trừ trước), 960 món trong túi: **289/960 món đổi** (các món không có dòng chết không đổi).
- Trung bình +19,0 lực chiến mỗi món (tính cả món không đổi); lớn nhất +266, nhỏ nhất 0.
- Theo phẩm [trung bình, lớn nhất]: Phàm 0; Linh 8,3/196; Huyền 23,1/240; Địa 29,0/266; Thiên 34,6/234.
- Theo ô: Vũ khí 37,3/234; Nhẫn 22,1/219; Hộ phù 26,4/266; Áo 28,2/107; Ngọc bội 9,2/150; Nón 16,3/66; Đai 12,4/59; Giày 0 (giày không có dòng chết).
- Phần lớn tăng đến từ `maxMp`/`mpRegen` (lực chiến tính Nội lực ×1 và Hồi nội lực ×15), vì Chính Xác và Kháng Bạo Kích trước đó đóng góp 0 lực chiến.
- Bộ 8 món đang mặc: 2.634 → 2.934 (+11,4%).
- **`hpPct`:** Sinh lực khi mặc Đai có dòng này tăng trung bình 6%, tối đa 10,1% (57 món đổi). Lý do: baseline 3 nhân phẩm (đến ×1,65) và cấp (đến ×2,07 ở Lv90). **Nếu chủ game muốn "tối đa 3% mỗi dòng" là TRẦN CỨNG ở mọi phẩm và cấp, cần quyết định (Q37 bên dưới), vì khi đó phẩm/cấp cao sẽ không còn khác biệt ở dòng này.**
- Chưa cân bằng: toàn bộ hệ số là baseline thử nghiệm.

### 17.6 Quyết định mới cần chủ game
| # | Câu hỏi | Đề xuất |
|---|---|---|
| Q37 | `hpPct` 3% là baseline nhân theo phẩm/cấp (đến ~10% ở Thiên Phẩm Lv90) hay trần cứng 3% cuối? | Nhân theo phẩm/cấp (như dòng % khác), cap tổng hiệu lực xét ở Lab |
| Q38 | Bật migration thật khi nào, theo cách nào (tự chạy lần đầu vào game sau backup `premig`, hay nút bấm)? | Tự chạy một lần sau backup, có thông báo |
| Q36 | Mở rộng bể dòng phụ cho Phẩm 6–7 | Quyết trước khi mở phẩm khóa |

### 17.7 Backlog
Công kích % và Hồi sinh lực chưa có thẻ riêng (UI); màn chi tiết 550×278 và 811×260 cuộn; May mắn ở sảnh luôn 0; Combat Lab (Prompt 07): chưa xác nhận tiến độ, chưa xây Lab thứ hai; ở S4 sẽ kiểm công cụ Luyện Công hiện có rồi phối hợp.

## 13. Không làm trong phạm vi này
Không sửa source; không đổi hệ số kỹ năng, `pw`, `hit`, `hurtPlayer`, đường cong giáp; không đổi VFX/asset/kit; không đổi XP, rơi đồ, cường hóa; không triển khai Trấn Tà; không tách tốc đánh/hồi chiêu (chờ Alpha); không đặt trần mới ảnh hưởng sức mạnh.

### 17b. Xử lý nghiệm thu có điều kiện S3 (Q36–Q38)
- **Q36:** giữ bể dòng phụ đủ cho 5 phẩm đang mở; Thánh Phẩm/Hỗn Độn vẫn khóa. Mở rộng bể lên 5–6 dòng chuyển sang Prompt 02 (EQUIPMENT_DESIGN.md). Không thêm chỉ số mới.
- **Q37:** hpPct có trần riêng mỗi dòng (`HPP_CAP`): Phàm 0,5 · Linh 1 · Huyền 1,5 · Địa 2 · Thiên 3 · Thánh 4 · Hỗn Độn 5 (hai phẩm cuối khóa). Tăng theo cấp, đạt trần ở Lv90, không vượt; không áp lên tổng hpPct nhân vật; migration giữ tỉ lệ roll tương đối. Đo 960 món: max Linh 1, Huyền 1,5, Địa 2, Thiên 3; lực chiến TB +17,8/món (289/960 món đổi); Sinh lực khi mặc Đai tối đa +2,9%.
- **Q38:** `statMigAuto` chạy một lần khi vào game, không nút: backup premig (lỗi = không làm gì), cờ `statMigV`, kiểm toàn vẹn trên bản sao trước khi ghi (id/số món/ô đang mặc/không dòng chết/không NaN), đọc lại sau ghi, lỗi thì khôi phục backup; chạy lại không đổi. **Vẫn TẮT (`STAT_MIG_ON=false`)** cho tới khi chủ game duyệt bật trên save thật. Chấp nhận tăng sức mạnh do đổi dòng chết thành dòng có ích, không hạ chỉ số khác.
- **Combat Lab cần kiểm:** tương tác hpPct, maxMp, mpRegen với sát thương, khiên, hồi phục và tần suất dùng skill.
- Test: stat_s0, stat_s3 (gồm 5 ca statMigAuto), disu_engine, sect_smoke đạt; stat_s2 cần chạy lại sau thay đổi này.

### 17c. NGHIỆM THU S3 (duyệt chủ game)
Q36 giữ bể 5 phẩm, mở rộng phẩm 6–7 ở Prompt 02 (chưa mở khóa). Q37 trần hpPct 0,5/1/1,5/2/3/4/5%, cân bằng tổng hiệu lực tại Combat Lab. Q38 **BẬT** `STAT_MIG_ON=true` (migration tự động một lần, backup premig, `statMigV`, idempotent, rollback). Chấp nhận tăng lực chiến, không hạ chỉ số khác. Test sau bật: stat_s0, stat_s2 (từng nhát trùng bản gốc), stat_s3, disu_engine đạt; sect_smoke không lỗi trang. Tiếp theo: Prompt 02 (EQUIPMENT_DESIGN.md); S4 phối hợp Prompt 07, S6 phối hợp Prompt 03, S5 để Alpha.
