# DI_SU_DESIGN.md · Hệ thống Dị Sự (Event Engine) + 5 Dị Sự đầu tiên

Trạng thái: **BẢN THIẾT KẾ, CHƯA CODE. Chờ chủ game duyệt.**
Nguồn code đã đọc: `game/index.html` (hàm `evWave/evTick/openEv/closeEv/evKill/evHurt/evFail/evWin`, `openShop`, `openRob/robChoice`, `enterArena`, `saveCP/resumeCP`, `ROUTE_MOBS`, `buildMapTraps`, `AM_ZONES`, `NPCS`, `EVC`, `#kyngo`, `#tnshop`).
Mọi số trong tài liệu là **TẠM**, nằm trong config `DISU_CFG`, chưa cân bằng. Không đổi kỹ năng môn phái, không đổi công thức chiến đấu.

---

## 1. Hệ thống kỳ ngộ NPC hiện có (đã kiểm tra)

| Thành phần | Hiện trạng | Dùng lại cho Dị Sự? |
|---|---|---|
| Ô sự kiện `G.ev` | MỘT ô duy nhất mỗi trận. Trường: `kind` (`undefined`=thử thách, `shop`, `rob`), `npc`, `x,y`, `life`, `on`, `asked`, `type`, `c` (thử thách + phần thưởng), `t`, `k`, `target`, `fail/won`. | Có: giữ nguyên ý "một sự kiện đang hoạt động", thêm `kind:'disu'`. |
| Sinh sự kiện | `evTick(dt)` mỗi trận: đếm `G.evT` (70–110 s), tung xúc xắc 20% thương nhân / 18% kẻ cướp (từ ải 2) / còn lại NPC thử thách. Không sinh khi `G.wave>=10`, `G.arena`, `G.am`. `evWave(n)` đặt `G.ev=null` đầu mỗi ải; ải 10 có Thổ Địa. | Có: thêm nhánh xúc xắc thứ tư "Dị Sự". |
| Vị trí | `evSpot(d)`: điểm cách người chơi d px trong map. Mũi tên chỉ hướng `drawNpcArrow`, vẽ NPC `drawNpc` (có bóng, nhãn tên, dấu "!" "?"). | Có: dùng nguyên, thêm màu mũi tên riêng cho Dị Sự. |
| Hộp thoại | `#kyngo` (ảnh NPC, lời thoại, "Thử thách", "Phần thưởng", 2 nút). `evLabels()` đổi nhãn. Kẻ cướp đã dùng nó với 3 thẻ `.rcard` (3 trường hợp). | Có, nhưng cần **2–3 nút lựa chọn** thay vì 2. Thêm `#kyngo .opts` (danh sách nút). |
| Tiến độ | Dòng nhiệm vụ `renderQuests()` (`G.ev.txt`, `prog`). | Có: dùng cho đồng hồ/tiến độ Dị Sự. |
| Hook | `evKill(en)` trong `kill()`, `evHurt()` trong `hurtPlayer()`. | Có: mở rộng thành bus sự kiện `diHook('kill'|'hurt'|'tick'|'wave')`. |
| Phần thưởng | `evWin`: tiền, bình thuốc, `makeItem`, `gainBook`. | Có: hàm `diGrant(reward)` dùng chung, đọc từ config. |
| Đấu trường | `enterArena(kind)` + `exitArena()` hoán đổi map/quái/đồ rơi rồi trả về. Đã có rương `openTacLoot`. | Có cho Dị Sự cần map con (Quỷ Đả Tường dùng đấu trường nhỏ). |
| Checkpoint | `saveCP(phase,next)` chỉ lưu khi `G.route` và phase `ready/rest/boss`. **`G.ev` KHÔNG được lưu**; tải lại ải thì mất sự kiện đang dở. | Cần mở rộng: xem mục 5. |
| Âm Giới | `G.am`: `evTick` thoát sớm (`if(G.arena\|\|G.am)return`), không có kỳ ngộ. | Giai đoạn 2 (tuỳ chọn): bật Dị Sự riêng cho Âm Giới. |
| Khóa dữ liệu | `save` lưu qua `persist()` (localStorage). Có `save.tbc` (Tàng Bảo Các) ghi nhận đồ đã có. | Thêm `save.disu`. |

**Kết luận:** hệ thống đã có khung đúng (một ô sự kiện + NPC + hộp thoại + hook kill/hurt), nhưng mỗi loại (`shop`, `rob`, thử thách) được viết cứng bằng `if (e.kind===...)` rải rác trong `evTick/openEv/closeEv`. Event Engine mới sẽ **gom thành một bộ điều phối theo dữ liệu**, giữ nguyên 3 loại cũ (không sửa hành vi), và Dị Sự là loại thứ tư.

---

## 2. Kiến trúc Event Engine

### 2.1 Nguyên tắc
1. **Dữ liệu trước, code sau.** Mỗi Dị Sự là một đối tượng trong `DISU_DEFS` (định nghĩa), mọi số cân bằng nằm trong `DISU_CFG`. Thêm Dị Sự = thêm một mục dữ liệu + (nếu cần cơ chế mới) một "mô-đun cơ chế" nhỏ.
2. **Máy trạng thái (state machine).** Mỗi Dị Sự là chuỗi `phase`: `omen` (điềm báo) → `offer` (hộp thoại lựa chọn) → `play` (cơ chế chơi) → `resolve` (kết quả) → `cleanup`. Engine chỉ chuyển pha; cơ chế riêng chạy trong `play`.
3. **Không đụng chiến đấu.** Dị Sự chỉ dùng API sẵn có: `spawnEnemy`, `hit()` do người chơi gây, `fx`, `part`, `notice`, `addStatus`, `makeItem/addItems/gainBook`, `G.coins`. Không sửa `pw()`, `hit()`, `hurtPlayer()`, kit môn phái.
4. **Tương thích ngược.** `shop`, `rob`, thử thách NPC cũ giữ nguyên đường chạy. Engine bọc ngoài: nếu `G.ev.kind==='disu'` thì rẽ vào engine mới.

### 2.2 Cấu trúc dữ liệu

```js
// ĐỊNH NGHĨA (tĩnh, một nơi)
const DISU_DEFS = {
  quytannuong: {
    id:'quytannuong', name:'Quỷ Tân Nương', han:'鬼新娘',
    npc:'quytannuong',                    // khóa NPCS/placeholder
    when:{ maps:['amdia','mieu','tuyetson'], waves:[2,8], minLv:5, weight:10, once:true },
    omen:{ text:'Tiếng kèn hỉ vọng từ sương...', arrow:'#ff6a5a', life:40 },
    mech:'bride',                         // tên mô-đun cơ chế
    choices:[ {id:'accept',...}, {id:'refuse',...}, {id:'burn',...} ],
    // chi tiết từng Dị Sự ở mục 3
  }, ...
};

// CÂN BẰNG (mọi số thưởng/phạt, một nơi)
const DISU_CFG = {
  global:{ firstDelay:[60,90], gap:[90,140], maxPerWave:1, maxPerRun:3, luckBias:0 },
  quytannuong:{ coin:[40,18], rewardTier:1.0, curse:{dmgTaken:1.15,dur:60}, ... },
  ...
};

// TRẠNG THÁI CHẠY (trong G.ev)
G.ev = { kind:'disu', id, phase, x,y, t0, life, choice, st:{}/*riêng cơ chế*/, prog, fail, won };
```

### 2.3 Giao diện mô-đun cơ chế

```js
DISU_MECH.bride = {
  start(e){},            // vào pha play
  tick(e,dt){},          // mỗi khung (trong evTick)
  onKill(e,enemy){},     // từ kill()
  onHurt(e,dmg){},       // từ hurtPlayer()
  onWaveEnd(e){},        // từ finishWave (nếu Dị Sự kéo qua ải)
  draw(e,c){},           // vẽ lớp riêng (đặt cạnh drawNpc)
  save(e){return {...}}, load(e,data){}  // checkpoint
};
```
Engine gọi qua `diHook(name,...args)` (một dòng trong `kill`, `hurtPlayer`, `evTick`, `finishWave`), nên chỗ chạm vào code cũ rất ít.

### 2.4 Hàm dùng chung
- `diSpawnEligible()`: lọc `DISU_DEFS` theo map (`curMap()`), ải (`G.sw`), cấp (`G.level`), chưa gặp (`once`), cách lần trước đủ lâu, đủ trọng số; trả về một Dị Sự hoặc `null`.
- `diOffer(e)`: dựng hộp thoại từ `choices` (mô tả, hậu quả hiển thị, chi phí).
- `diGrant(r)`: phát thưởng từ bảng `r` = `{coin, soul, pot, gearTier, gearChance, book, dan, mat, buff}`; tái dùng `makeItem/addItems/gainBook/useDan/pots()`.
- `diCurse(c)` / `diBlessing(b)`: "Dị Khí" tạm thời (buff/debuff có thời lượng) dùng `addStatus` hoặc cờ `G.diMods` đọc ở **một** chỗ nhỏ (xem 2.5).
- `diEnd(e,result)`: ghi `save.disu`, dọn quái/vật thể thuộc Dị Sự (`en._di===e.id`), `G.ev=null`, đặt `G.evT`.

### 2.5 "Dị Khí" (hệ buff/debuff của Dị Sự) mà KHÔNG sửa công thức chiến đấu
Hậu quả/phần thưởng dạng buff được thực hiện bằng các cơ chế **đã có**:
- Tăng sát thương nhận: dùng cờ `G.diMods.dmgTaken` nhân ở **một** dòng đầu `hurtPlayer` (cùng chỗ đã có `cuShare`, `tcFort`...). Đây là thao tác bao ngoài, không đổi công thức giáp.
- Tăng tỉ lệ rơi đồ/Linh Hồn: nhân tại `makeItem` chọn phẩm (`rollTier(st,…, luck)`) bằng `S.luck` tạm thời.
- Chậm/độc/choáng lên người chơi: `addStatus(k,T,v)` sẵn có.
- Hồi máu/nội lực: gán trực tiếp `P.hp/P.mp`.
Mọi `diMods` đặt về rỗng khi hết hạn, khi `diEnd`, khi chết, khi kết thúc ải.

### 2.6 Đồ họa và âm thanh (tái dùng/placeholder)
- NPC Dị Sự: `NPCIMG` hiện **không có ảnh** (`assets/npc/` đã xóa 06/12) → dùng `drawChar(LOOK.tudi)` có sẵn như bản dự phòng của `drawNpc`; mỗi Dị Sự tô một màu quầng/nhãn. Placeholder này cho phép kiểm thử ngay.
- Quái: dùng lại `ET` có sẵn (bảng ở từng Dị Sự).
- VFX: `fx ring`, `part`, `spawnGhostMist`, `hdSpr` quầng sáng, `drawStatusIcons`, vòng `status_detonate_ready`, ảnh trạng thái chung `assets/vfx/status/*`. Không tạo ảnh mới trong pha 1.
- Âm thanh: `sfx('taiji_open'|'sword_wave'|…)` sẵn có.

---

## 3. Năm Dị Sự đầu tiên

Quy ước: "Lịch Luyện" = chế độ Vượt Ải (`G.route`, 5 ải/map, ải 10 là trùm). Số liệu trong ngoặc là giá trị TẠM đặt ở `DISU_CFG`.

### 3.1 Quỷ Tân Nương 鬼新娘 — *cơ chế: Rước Dâu (hộ tống / chọn phe)*
- **Bối cảnh:** kiệu hoa ma đỏ lững lờ giữa sương; cô dâu (đứng trong kiệu) cầu xin người chơi "đưa nàng đến nhà chồng".
- **Điều kiện xuất hiện:** map `amdia`, `mieu` (Hoang Thôn, Cổ Miếu); ải 2–8; cấp ≥ 5; chỉ 1 lần/lượt; trọng số 10.
- **Lựa chọn (3):**
  1. **Rước dâu** — nhận lời. Kiệu đi theo hành lang cố định tới điểm đích cách ~900 px (tốc độ chậm). Người chơi phải đi cạnh kiệu (≤ 220 px) và bảo vệ kiệu (kiệu có `hp` = %Máu tối đa người chơi × 1,5). Quái Dị Sự (Cương Thi Hỉ Phục, Cương Thi, Điếu Tử Quỷ) xuất hiện theo đợt dọc đường (`cuongthi2`, `cuongthi`, `dieutu`).
  2. **Từ chối** — không có gì xảy ra, nhưng cô dâu "oán": gắn **Dị Khí** *Oán Hỉ* 45 s (nhận +15% sát thương).
  3. **Đốt kiệu** — tiêu 1 lần "Chu Sa" tượng trưng bằng chi phí tiền (15% tiền đang mang, tối thiểu): kiệu nổ, 6 Cương Thi Hỉ Phục bò ra; hạ hết thì thưởng khá, nhưng không có thưởng "Hỉ Bao".
- **Hậu quả:**
  - Rước dâu thất bại (kiệu vỡ hoặc người chơi rời xa > 450 px quá 8 s): kiệu hóa 1 **Quỷ Tân Nương** (Tinh Anh, dùng hình `cuongthi2` ×1,2, máu ×2,2); cũng gắn Oán Hỉ.
  - Đốt kiệu: không có hậu quả sau trận.
- **Phần thưởng (config):**
  - Rước dâu thành công: Hỉ Bao = tiền (45+20×ải) + 1 Linh Hồn + 55% rơi 1 trang bị phẩm tối thiểu Linh + Dị Khí *Hỉ Khí* 90 s (+12% tỉ lệ rơi, hồi 1,5% Máu/5 s).
  - Đốt kiệu: tiền (30+14×ải), 25% 1 trang bị.
  - Từ chối: 0.
- **Điều kiện kết thúc:** kiệu tới đích (thắng); kiệu vỡ/rời xa (thua); hết `life` 150 s; người chơi chết (hủy). Sang ải kế khi đang rước: **bắt buộc kết thúc** (thất bại nhẹ, không phạt thêm) để không vắt qua checkpoint.
- **Cơ chế khác biệt:** hộ tống thực thể di chuyển + bám khoảng cách.
- **Tái dùng:** `ET.cuongthi2/cuongthi/dieutu`; kiệu = `drawChar` + khung vẽ hình chữ nhật đỏ bằng canvas (placeholder); vòng `ring` đỏ quanh kiệu.

### 3.2 Huyết Quan 血棺 — *cơ chế: Cược Máu (đánh đổi rủi ro/thưởng)*
- **Bối cảnh:** quan tài đen khắc chữ máu nằm lẻ loi; nắp rung nhẹ.
- **Điều kiện:** mọi map Lịch Luyện; ải 3–9; cấp ≥ 8; tối đa 2 lần/lượt; trọng số 8.
- **Lựa chọn (3):**
  1. **Mở quan** — mở ngay: tung xúc xắc kết quả theo bảng `outcomes` (xem dưới).
  2. **Hiến máu** — hiến 20% Máu hiện tại (`P.hp`, sàn 30% Máu tối đa, không thể giết) → nâng "mức cược" lên 1 bậc (tối đa 3 bậc, mỗi bậc mất thêm 20% máu); mỗi bậc đẩy bảng kết quả sang phía tốt hơn **và** xác suất xấu tăng (đánh đổi, không phải nâng tuyệt đối).
  3. **Bỏ đi** — không làm gì, quan tài chìm xuống đất, không hậu quả.
- **Bảng kết quả `outcomes` (trọng số theo bậc cược 0/1/2/3):**
  | Kết quả | B0 | B1 | B2 | B3 |
  |---|---|---|---|---|
  | **Quan rỗng** (mất công) | 35 | 25 | 18 | 12 |
  | **Hồn quan** (1 Quỷ Liềm Ác Đồ + 4 Vong Hồn, hạ hết có thưởng nhỏ) | 30 | 28 | 25 | 22 |
  | **Thi biến** (1 Cương Thi Hỉ Phục Tinh Anh ×1,6 + Dị Khí *Thi Độc*: độc 3 s) | 20 | 22 | 25 | 28 |
  | **Châu báu** (thưởng lớn, xem dưới) | 15 | 25 | 32 | 38 |
- **Phần thưởng:** Quan rỗng 0; Hồn quan tiền (25+10×ải) + 1 Linh Hồn; Thi biến (hạ xong) tiền (40+15×ải) + 35% trang bị; Châu báu tiền (70+28×ải) + 2 Linh Hồn + 65% trang bị phẩm ≥ Huyền + 30% Phôi Bí Tịch. Mỗi bậc cược nhân phần thưởng ×(1 + 0,25×bậc).
- **Hậu quả:** máu đã hiến KHÔNG hoàn lại (chữa bằng thuốc/thể lực bình thường); Thi biến thua (người chơi chết) = chết bình thường, không phạt thêm.
- **Điều kiện kết thúc:** nhận kết quả + hạ hết quái sinh ra; hoặc "Bỏ đi"; hoặc `life` 90 s hết.
- **Cơ chế khác biệt:** đánh đổi tài nguyên (máu) để dịch xác suất; 1 quyết định có tính toán.
- **Tái dùng:** `ET.quailiem/tieu/cuongthi2`, `fx ring`, `part` đỏ sẫm, thanh Máu có sẵn.

### 3.3 Âm Binh Mượn Đường 陰兵借道 — *cơ chế: Né/Nhường Đường (không chiến đấu)*
- **Bối cảnh:** đoàn Âm Binh diễu hành qua map theo một hành lang ngang, cờ vàng, trống rền. Hô: "Âm binh mượn đường, kẻ sống tránh ra!"
- **Điều kiện:** map `mieu`, `tuyetson`, `amdia`; ải 4–9; cấp ≥ 10; trọng số 7; không sinh khi đang có trùm.
- **Lựa chọn (3):**
  1. **Nhường đường** — rời khỏi hành lang (vùng 2 dải ngang cao 140 px, đoàn quân đi qua trong 14 s). Chỉ thành công nếu **không bị chạm** (đoàn quân gây "ép đẩy" nhẹ + chậm, không gây sát thương).
  2. **Chặn đường** — đứng giữa hành lang, giao chiến: đoàn quân là 12 Âm Binh Thương/Tac (`ambinh`, `tac`, `tacdao`) + 1 Tướng dẫn đầu (Quỷ Tướng mini). Hạ dẹp mới qua.
  3. **Dâng lễ** — nộp 10% tiền (tối thiểu 20): đoàn quân đi vòng qua, không giao chiến, tặng lộc.
- **Hậu quả:** Nhường đường mà bị chạm ≥ 2 lần: đoàn quân "nổi giận" → quái 6 Âm Binh quay lại truy kích 25 s (không thưởng). Chặn đường mà thua (chết): chết bình thường.
- **Phần thưởng:** Nhường đường thành công: 1 Linh Hồn + 40% bình thuốc + Dị Khí *Âm Phù* 60 s (chỉ **+10% tốc chạy**, an toàn với cân bằng); Chặn đường thắng: tiền (60+22×ải) + 2 Linh Hồn + 50% trang bị phẩm ≥ Linh; Dâng lễ: 1 Linh Hồn + 20% bình thuốc.
- **Điều kiện kết thúc:** đoàn quân đi hết map (thắng/hòa); hạ hết đoàn (chặn đường); người chơi chết; hết `life`.
- **Cơ chế khác biệt:** né vùng nguy hiểm di chuyển (kỹ năng định vị, không đánh).
- **Tái dùng:** `ET.ambinh/tac/tacdao/tacvuong`; dải hành lang vẽ bằng cờ + hạt; `addStatus('cham')` cho "ép đẩy".

### 3.4 Quỷ Đả Tường 鬼打牆 — *cơ chế: Mê Cung Ảo (tìm lối thoát)*
- **Bối cảnh:** sương dày khép lại, người chơi đi mãi vẫn quay về chỗ cũ.
- **Điều kiện:** map `amdia`, `tuyetson`; ải 2–7; cấp ≥ 6; trọng số 8; không sinh khi đang có trùm. Chạy ngay (không NPC): kích hoạt khi người chơi đi qua vùng sương "điềm báo" (hoặc tự kích khi `evT` về 0).
- **Cơ chế:** map thu hẹp thành **đấu trường nhỏ** (hình tròn bán kính 520 px quanh người chơi, rìa là tường sương). Có 3 "Cột Bùa" (`pillar`) rải ngẫu nhiên; người chơi chạm lần lượt đúng thứ tự (đánh dấu bằng ký hiệu 1-2-3 mờ, xáo trộn mỗi lần chạm sai) để mở lối. Quái (Vong Hồn, Ma Trơi) xuất hiện liên tục buộc người chơi vừa chiến đấu vừa di chuyển. Chạm sai thứ tự: đặt lại về cột 1 + xáo trộn + 1 đợt 3 quái (`tieu/hoa`).
- **Lựa chọn (qua hộp thoại đầu):**
  1. **Tìm lối ra** — chơi cơ chế trên.
  2. **Phá sương** — đánh đủ 25 quái trong 40 s (chế độ "slay" có sẵn `EVC.slay`-kiểu); không cần cột bùa, thưởng thấp hơn.
  3. **Thắp nến chỉ đường** — tiêu 1 bình thuốc (nếu có) hoặc 12% tiền: hiện 1 gợi ý thứ tự cho cả 3 cột; mất 1 nửa thưởng.
- **Hậu quả:** hết 70 s mà chưa thoát: "Mê hồn" Dị Khí 30 s (làm chậm 20%) rồi sương tan (không chết, không mất đồ).
- **Phần thưởng:** Tìm lối ra: tiền (35+15×ải) + 1 Linh Hồn + 35% bình thuốc + cơ hội nhỏ (12%) Phôi Bí Tịch; Phá sương: tiền (25+10×ải); Thắp nến: một nửa của Tìm lối ra.
- **Điều kiện kết thúc:** chạm đủ 3 cột (thắng); hạ đủ quái (nhánh 2); hết 70 s (thua nhẹ); chết.
- **Cơ chế khác biệt:** giải đố thứ tự + di chuyển dưới áp lực chiến đấu, **không NPC**.
- **Tái dùng:** `enterArena`/vùng giới hạn bán kính (dùng vòng rìa mới đơn giản: kẹp vị trí người chơi trong bán kính, không đổi map thật), `ET.tieu/hoa/cuongthi`, `fx ring`, sương `spawnGhostMist`.

### 3.5 Quỷ Thị 鬼市 — *cơ chế: Chợ Quỷ (giao dịch đổi vật)*
- **Bối cảnh:** chợ ma hiện ra lúc nửa đêm: sạp đèn lồng xanh, thương nhân không mặt. Thương nhân cũ chỉ bán bằng tiền; Quỷ Thị **đổi vật, không nhận tiền thường**.
- **Điều kiện:** mọi map Lịch Luyện; ải 3–9; cấp ≥ 8; tối đa 1 lần/lượt; trọng số 6; kèm điều kiện: người chơi đang có ≥ 2 Linh Hồn **hoặc** ≥ 1 món đồ phẩm ≥ Linh trong túi (nếu không, không sinh để khỏi rỗng).
- **Giao dịch (5 sạp, tung ngẫu nhiên 3 mỗi lần):**
  1. **Đổi Linh Hồn lấy trang bị:** 3 Linh Hồn → 1 trang bị phẩm tối thiểu Huyền (tuỳ cấp).
  2. **Đổi trang bị lấy Linh Hồn:** 1 trang bị phẩm Phàm/Linh trong túi → 1–2 Linh Hồn (phân giải đổi).
  3. **Đổi máu lấy thuốc:** hiến 25% Máu hiện tại → 2 bình thuốc.
  4. **Bùa Cược:** trả 40% tiền đang mang → 1 trong 3 phần thưởng ẩn (hộp bí ẩn: tiền gấp 2 / 1 Phôi Bí Tịch / 1 trang bị Địa).
  5. **Mua lộc:** 1 Linh Hồn → Dị Khí *Quỷ Lộc* 120 s (+15% tỉ lệ rơi Đồng Tệ).
- **Hậu quả:** mỗi sạp mua xong biến mất (một lần). Rời đi sớm: không phạt. Giữ chợ quá `life` 60 s: chợ tan.
- **Phần thưởng:** chính là hàng trao đổi (xem trên); không có thưởng thêm.
- **Điều kiện kết thúc:** chọn "Rời chợ", hết `life`, hoặc chuyển ải.
- **Cơ chế khác biệt:** **giao dịch vật đổi vật** + đánh đổi Linh Hồn/máu thay vì tiền.
- **Tái dùng:** khung `#tnshop`/`renderShop` (sửa nhẹ: mỗi dòng nhận một "giá" bằng vật thay vì xu), icon `drop_soul_orb`, `makeItem`, `pots()`.

### 3.6 Bảng tóm tắt

| Dị Sự | Cơ chế | Rủi ro | Giá để tham gia | Nhịp chơi | Kết thúc |
|---|---|---|---|---|---|
| Quỷ Tân Nương | Hộ tống kiệu | Trung bình | Thời gian/quái dọc đường | ~60–90 s | Tới đích / kiệu vỡ |
| Huyết Quan | Cược máu | Có thể cao | Máu hiện tại | ~20–60 s | Mở xong + hạ quái |
| Âm Binh Mượn Đường | Né/nhường hoặc chặn | Thấp (né) – cao (chặn) | Tiền/né đúng | ~25–50 s | Đoàn qua hết / bị hạ |
| Quỷ Đả Tường | Giải thứ tự cột bùa | Trung bình | Thời gian 70 s | ~50–70 s | 3 cột / hết giờ |
| Quỷ Thị | Đổi vật | Thấp | Linh Hồn, máu, đồ | ~30 s | Rời chợ |

---

## 4. Tích hợp với Lịch Luyện

- **Nơi sinh:** trong `evTick(dt)` thêm nhánh: khi đến hạn `G.evT` và **không** có `G.ev`: nếu `DISU_CFG.global.enabled` và `diSpawnEligible()` trả về một Dị Sự (xác suất tổng `DISU_CFG.global.chance`, mặc định 28%) thì tạo Dị Sự, ngược lại chạy xúc xắc cũ (thương nhân, kẻ cướp, thử thách NPC). Không thay đổi tỉ lệ/hành vi cũ khi tắt cờ.
- **Giới hạn:** tối đa 1 Dị Sự/ải (`maxPerWave`), tối đa 3/lượt Lịch Luyện (`maxPerRun`), cách nhau tối thiểu `gap` giây; không sinh ở ải 1 và ải trùm (10); không sinh khi `G.arena`, `G.clearing`, người chơi đang trong menu.
- **Mốc ải:** Dị Sự gắn `G.sw` (ải) lúc sinh; `finishWave` gọi `diHook('waveEnd')` để chốt (kết thúc bắt buộc) trước khi sang bảng tu luyện, nên không bao giờ vắt qua `saveCP('rest')`.
- **Âm Giới (giai đoạn 2, tuỳ chọn):** `evTick` hiện thoát sớm trong Âm Giới. Có thể bật Dị Sự riêng cho Âm Giới bằng `DISU_DEFS[x].when.am = [tầng...]` sau khi Lịch Luyện ổn; không làm ở giai đoạn đầu.
- **Quái Dị Sự** gắn cờ `en._di = id` để: không tính vào nhiệm vụ "hạ yêu binh" (chỉ tính theo cấu hình), hạ xong tự dọn, không rơi đồ thường (thưởng đi qua `diGrant`).

## 5. Checkpoint và lưu dữ liệu

Hiện tại `saveCP` chỉ chạy ở các pha `ready/rest/boss` và **không lưu `G.ev`**. Thiết kế giữ nguyên nguyên tắc "không lưu sự kiện dở giữa ải":

1. **Không lưu Dị Sự đang chạy.** Tải lại ải = mất Dị Sự đang dở (giống thử thách NPC hiện tại). Không bắt chủ game duyệt thêm checkpoint giữa ải.
2. **Lưu hậu quả bền vững** vào `save.cp.di`: danh sách **Dị Khí còn hạn** (id, thời gian còn lại tính theo giây trận, giá trị), cộng bộ đếm `diCount` (số Dị Sự đã gặp trong lượt) và `diSeen` (id các Dị Sự `once` đã gặp). `saveCP` thêm một trường `di:{mods,count,seen}`; `resumeCP` đọc lại (thiếu trường thì mặc định rỗng → tương thích bản lưu cũ).
3. **Lưu vĩnh viễn** vào `save.disu`: `{seen:{id:số lần}, last:{id:thời điểm}, best:{...}}` phục vụ thống kê và (tuỳ chọn) ghi vào Tàng Bảo Các (`save.tbc`) cho tên Dị Sự đã gặp. Ghi qua `persist()`.
4. **Chết / bỏ trận:** xóa `G.diMods`, `G.ev`. Phần thưởng đã nhận (vào `G.coins`, túi đồ, `save.linhhon`) đi theo luật hiện có (đồ vào túi được giữ; tiền trong trận mất như luật lượt chết hiện tại).
5. **Chống trục lợi (save scumming):** cờ `once` + `maxPerRun` nằm trong `cp.di` nên tải lại checkpoint không nhân đôi; kết quả xúc xắc (Huyết Quan) dùng hạt giống `hash(id lượt + ải)` lưu trong `cp.di.seed` để tải lại không đổi kết quả.

## 6. Kế hoạch triển khai (chia pha, mỗi pha commit + kiểm riêng)

| Pha | Nội dung | Kiểm |
|---|---|---|
| **P0 · Khung Engine** | `DISU_DEFS/DISU_CFG`, `diSpawnEligible`, `diHook` (4 điểm chạm: `evTick`, `kill`, `hurtPlayer`, `finishWave`), hộp thoại nhiều lựa chọn (`#kyngo .opts`), `diGrant`, `diEnd`, `G.diMods`, `save.disu`, mở rộng `saveCP/resumeCP` (`cp.di`). Mô-đun cơ chế rỗng. Cờ `DISU_CFG.global.enabled`. | Bật cờ, ép sinh một Dị Sự placeholder; 3 loại kỳ ngộ cũ chạy y như trước (so sánh trước/sau). |
| **P1 · Quỷ Thị + Huyết Quan** | Hai Dị Sự cơ chế ít thực thể (UI + quyết định). | Test kịch bản từng lựa chọn, phần thưởng, thanh toán. |
| **P2 · Âm Binh Mượn Đường** | Hành lang, đoàn quân, nhường/chặn/dâng lễ. | Test chạm, thưởng, hủy khi chết. |
| **P3 · Quỷ Đả Tường** | Vùng giới hạn, cột bùa, đặt lại, nến. | Test 3 nhánh, hết giờ. |
| **P4 · Quỷ Tân Nương** | Kiệu hộ tống, AI đợt quái, bám khoảng cách. | Test thành công/thất bại/sang ải. |
| **P5 · Cân bằng & thu thập** | Điền `DISU_CFG`, màn thống kê (nếu duyệt), chụp UI 8 cỡ màn, `sect_smoke`/`route_run` hồi quy. | 8 cỡ màn (luật 10), `pack_check`. |

Mỗi pha: viết test trong `cong_cu/claude/test30/` (ép sinh Dị Sự bằng `window.__diForce='id'`, chọn lựa chọn bằng `window.__diPick`), soi 550×278, 811×260, 852×393, 956×440, 1280×720 theo luật 10.

## 7. Cách thêm Dị Sự mới (mở rộng bằng dữ liệu)

1. Thêm một mục vào `DISU_DEFS` (tên, NPC, `when`, `choices`, `mech`).
2. Thêm các số thưởng/phạt vào `DISU_CFG[id]`.
3. Nếu dùng lại cơ chế có sẵn (`escort`, `gamble`, `evade`, `maze`, `trade`, `slay`, `duel`) thì **không cần code**, chỉ dữ liệu.
4. Nếu cần cơ chế mới: viết một mô-đun `DISU_MECH.<tên>` theo giao diện mục 2.3.
5. Thêm ảnh NPC/VFX nếu có (không bắt buộc, có placeholder).

Danh sách cơ chế dùng chung dự kiến: `escort` (Tân Nương), `gamble` (Huyết Quan), `evade` (Âm Binh), `maze` (Đả Tường), `trade` (Quỷ Thị), `slay`, `duel` (tái dùng từ kỳ ngộ cũ).

## 8. Rủi ro và điểm cần chủ game quyết

1. **Xác suất tổng:** Dị Sự 28% mỗi lần `evTick` chạm hạn có hợp lý? (làm giảm thương nhân/kẻ cướp/thử thách NPC). Mặc định đề xuất: Dị Sự chiếm 28%, các loại cũ chia phần còn lại theo tỉ lệ cũ.
2. **Quỷ Tân Nương/Huyết Quan hình ảnh:** chưa có ảnh riêng; đề xuất placeholder trước, ảnh thật (ChatGPT) sau. Có muốn dùng PixelLab không? (hiện CẤM theo luật 7, không đề xuất).
3. **Đổi vật (Quỷ Thị):** chấp nhận cơ chế phân giải đồ → Linh Hồn (nút Phân giải đang tạm ẩn ở Hành Nang) hay không? Nếu không, bỏ sạp 2.
4. **Huyết Quan hiến máu:** cho phép hiến khi Máu thấp? Đề xuất sàn 30% Máu tối đa (không thể tự giết).
5. **Âm Giới:** có bật Dị Sự ở Âm Giới (giai đoạn 2) không?
6. **Thống kê/Tàng Bảo Các:** có ghi danh sách Dị Sự đã gặp vào Tàng Bảo Các không?
7. **Số liệu:** toàn bộ số ở tài liệu là TẠM; chủ game dặn cân bằng làm sau, nên P5 chỉ điền bảng `DISU_CFG`, không tự chỉnh công thức.
8. **Giới hạn kỹ thuật cần biết:** `G.ev` chỉ có MỘT ô, nên Dị Sự và kỳ ngộ NPC loại trừ nhau (không đồng thời). Đây là chủ ý để tránh chồng nhiều hộp thoại trên màn nhỏ.

**Không làm** trong phạm vi này: đổi kỹ năng môn phái, công thức sát thương/giáp/hồi chiêu, bảng XP, tỉ lệ rơi nền, hệ cường hóa; không tạo ảnh mới bằng PixelLab; không đụng 3 phái FINAL_LOCKED (Mao Sơn, Thiên Cương, Trảm Yêu) ngoài việc đọc trạng thái chung.
