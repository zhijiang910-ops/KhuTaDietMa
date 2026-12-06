# RANDOM_HORROR_EVENTS.md · Dị Sự ngẫu nhiên (Prompt 14)

Trạng thái: **KIỂM TOÁN + THIẾT KẾ. CHƯA SỬA SOURCE. Chờ chủ game duyệt.**
Kiểm toán trên commit `14cafc5` (nhánh `claude/youthful-fermat-6hovsq`), file `game/index.html` (2,2 MB, một file).
Tài liệu này kế thừa và cập nhật `DI_SU_DESIGN.md` (bản thiết kế trước, commit `f93ecc8`). Khi hai file lệch nhau, **file này là bản mới hơn**.
Mọi số trong tài liệu là **TẠM**, gom về một bảng `DISU_CFG`, chưa cân bằng (luật chủ game: không tự chỉnh số cân bằng).

> **Giả định cần chủ game xác nhận:** tin nhắn Prompt 14 tao nhận được chỉ có phần cuối (Giai đoạn F và mục 9). Phần đầu (tên 5 Dị Sự, định nghĩa "P0", các giai đoạn A–E) không có trong phiên. Tao dùng **5 Dị Sự đã đề xuất trong `DI_SU_DESIGN.md`** (Quỷ Tân Nương, Huyết Quan, Âm Binh Mượn Đường, Quỷ Đả Tường, Quỷ Thị) và hiểu **"P0" là các việc ưu tiên số 0 đang chờ triển khai** (chủ yếu chuẩn hóa chỉ số theo `CHARACTER_STATS_DESIGN.md` v3). Nếu Prompt 14 gốc ghi khác, gửi lại phần đầu để tao sửa.

---

## 1. Hiện trạng source

### 1.1 Hệ thống sự kiện trong trận (đã đọc code)

| Thành phần | Dòng (index.html) | Hiện trạng thật |
|---|---|---|
| `G.ev` | khắp nơi (31 chỗ) | **Một ô sự kiện duy nhất** mỗi trận. `kind`: `undefined` (thử thách NPC), `'shop'`, `'rob'`. Trường `npc,x,y,life,on,asked,type,c,t,k,target,fail,won,prog,txt`. |
| `evWave(n)` | 11712 | Đầu mỗi ải đặt `G.ev=null`; ải trùm (n=10) có Thổ Địa thử thách "máu ≥30%". |
| `evTick(dt)` | 11714, gọi ở 6995 | Thoát sớm khi `G.arena` hoặc `G.am` (Âm Giới không có kỳ ngộ). Đếm `G.evT` (70–110 s), xúc xắc: 20% thương nhân, 18% kẻ cướp (từ ải 2), còn lại thử thách NPC (`slay/nohit/bounty`). Không sinh khi `G.wave>=10`. Viết cứng bằng `if(kind===...)`. |
| `evSpot(d)` | 11713 | Điểm cách người chơi d px, kẹp trong map. |
| `openEv/closeEv` | 11727, 11730 | Mở hộp `#kyngo` (2 nút `#evNo/#evYes`), rẽ sang `openShop`/`openRob`. `G.paused=true` khi mở. |
| `evKill/evHurt/evFail/evWin` | 11735–11738 | Hook từ `kill()` (6908) và `hurtPlayer()` (6956). Thưởng: tiền trận `G.coins`, bình thuốc, `makeItem`, `gainBook`. |
| `drawNpc/drawNpcArrow` | 11747, 11752 | Vẽ NPC trong danh sách `ents` (8409, cờ `isNpc`), mũi tên chỉ hướng màu theo `kind`. |
| `NPCS`, `NPCIMG` | 11693, 11706 | 13 NPC. **Ảnh `assets/npc/` đã bị xóa 06/12** → mọi NPC rơi về hình vẽ code `drawChar(LOOK.tudi)` (404 trong console, không lỗi trang). |
| `EVC` | 11708 | 3 loại thử thách: `slay`, `nohit`, `bounty`. |
| Thương nhân | `openShop/renderShop/buyShop/closeShop` 10682–10697 | Hộp `#tnshop`, 5 hàng giảm giá, trả bằng `G.coins`. |
| Kẻ cướp | `openRob/robChoice` 10700–10725 | 3 trường hợp ngẫu nhiên (móc túi / đấu tại chỗ / sào huyệt) dùng `#kyngo` + thẻ `.rcard`. |
| Đấu trường | `enterArena/arenaTick/arenaChest/openTacLoot/exitArena` 10726–10760 | Hoán đổi map/quái/vật thể, rồi trả lại nguyên trạng. Dùng cho Quỷ Môn Trại, Ma Khuyển Huyệt. |
| Checkpoint | `saveCP/resumeCP` 10258–10264 | Chỉ khi `G.route`, pha `ready/rest/boss`. **Không lưu `G.ev`.** |
| Rương + cổng mỗi ải | `routeStageTick`, `spawnWavePortals` 6723–6760 | Hết ải: rương `G.waveChest` → `finishWave()` → bảng tu luyện → cổng `G.wavePortals` → `startWave`. |
| Bẫy map | `buildMapTraps/updMapTraps` 5170+ | Vạc dầu, bàn chông, hoa bỉ ngạn, Nghiệt Kính (chỉ map Âm Giới). |
| Bảng nhiệm vụ | `renderQuests` 11770, `#quests` | **Bị ẩn hoàn toàn từ 30/11** (`html body #quests{display:none!important}`, dòng 2971). Tiến độ kỳ ngộ (`e.txt`, `e.prog`) hiện **không ai thấy**. |

### 1.2 Phát hiện quan trọng khi kiểm toán
1. **Tiến độ sự kiện đang vô hình.** Vì `#quests` bị ẩn, người chơi nhận thử thách "Hạ 37 yêu binh trong 25 giây" mà không thấy đồng hồ/tiến độ. Dị Sự cần **một dải trạng thái riêng** (mục 2.6), không dựa vào `#quests`.
2. **NPC không có ảnh.** Cả 13 NPC đang là hình vẽ code dự phòng; Dị Sự không nên phụ thuộc ảnh NPC.
3. **Đã có sprite quái hợp chủ đề:** `cuongthi2` = **"Cương Thi Hỉ Phục"** dùng ảnh `quai/quai_03_tan_nuong.webp` (cô dâu ma), `giaynhan` = `quai_14_giay_nhan.webp` (người giấy), `dieutu` (Điếu Tử Quỷ), `vonghon`, `hoa` (Ma Trơi), `ambinh`, `tac/tacdao`, `quailiem`, `huyetthi`.
4. **Không có hệ "Dị Khí"/buff tạm từ sự kiện.** Buff hiện có: `addStatus` (trạng thái xấu lên người chơi), `P.mods` (thẻ tu luyện), `S.luck`.
5. **Kỳ ngộ không lưu qua checkpoint**, nên thoát/tải lại giữa ải là mất sự kiện (đúng như thiết kế cũ, không phải lỗi).
6. **Âm Giới không có kỳ ngộ** (`evTick` thoát ở dòng 11714).
7. `curMap()==='tuyet'` trong `evTick`: map `tuyet` đã bị đổi thành `tuyetson`, nên 4 NPC Tuyết Sơn (`ungkhach, balao, thoren, thosan`) **không bao giờ xuất hiện**. Lỗi cũ, ngoài phạm vi; chỉ ghi nhận.

---

## 2. Kiến trúc Event Engine

### 2.1 Nguyên tắc
1. **Dữ liệu trước:** mỗi Dị Sự là một mục trong `DISU_DEFS`; mọi số thưởng/phạt ở `DISU_CFG`. Thêm Dị Sự mới = thêm dữ liệu (+ một mô-đun cơ chế nếu cần).
2. **Máy trạng thái:** `omen` (điềm báo, mũi tên, sương) → `offer` (hộp lựa chọn) → `play` (cơ chế) → `resolve` (thưởng/phạt) → `cleanup`.
3. **Không đụng chiến đấu:** chỉ dùng API sẵn có (`spawnEnemy`, `fx`, `part`, `notice`, `addStatus`, `makeItem`, `addItems`, `gainBook`, `G.coins`, `pots()`). Không sửa `hit()`, `pw()`, công thức giáp, kit môn phái, 3 phái FINAL_LOCKED.
4. **Tương thích ngược:** `shop`, `rob`, thử thách NPC chạy y như cũ. Engine chỉ thêm `G.ev.kind==='disu'`. Cờ tắt toàn bộ `DISU_CFG.global.enabled=false` → game giống hệt hiện tại.
5. **Một sự kiện tại một thời điểm** (giữ ô `G.ev` duy nhất), tránh chồng hộp thoại trên màn 550×278.

### 2.2 Dữ liệu

```js
const DISU_DEFS={
 quytannuong:{name:'Quỷ Tân Nương',han:'鬼新娘',mech:'escort',
  when:{maps:['amdia','mieu'],waves:[2,8],minLv:5,weight:10,once:1},
  omen:{say:'Tiếng kèn hỉ vọng ra từ sương...',col:'#ff5a5a',life:40},
  choices:['escort','refuse','burn']},
 huyetquan:{...mech:'gamble'}, ambinh:{...mech:'evade'},
 daotuong:{...mech:'maze'}, quythi:{...mech:'trade'}};

const DISU_CFG={global:{enabled:false,chance:0.28,firstDelay:[60,90],gap:[90,140],maxPerWave:1,maxPerRun:3},
 quytannuong:{...}, huyetquan:{...}, ...};   // mọi số TẠM

// trạng thái chạy
G.ev={kind:'disu',id,phase,x,y,life,choice,st:{},prog,txt,fail,won};
G.diMods=[{id,k,v,until}];                  // Dị Khí đang có
```

### 2.3 Giao diện mô-đun cơ chế
```js
DISU_MECH.escort={start(e){},tick(e,dt){},onKill(e,en){},onHurt(e,d){},onWaveEnd(e){},draw(e,c,layer){},end(e,res){}};
```
Engine gọi qua `diHook(tên,...)`. Các cơ chế dự kiến (dùng lại được cho Dị Sự sau): `escort`, `gamble`, `evade`, `maze`, `trade`.

### 2.4 Hàm dùng chung
| Hàm | Việc |
|---|---|
| `diEligible()` | Lọc theo map (`curMap()`), ải (`G.sw`), cấp (`G.level`), `once`, `gap`, `maxPerRun`, không có trùm, không `G.arena/G.am/G.clearing`, `G.waveChest`, `G.wavePortals`. Bốc theo trọng số. |
| `diStart(id)` | Tạo `G.ev`, đặt vị trí bằng `evSpot`, thông báo điềm báo. |
| `diOffer(e)` | Hộp lựa chọn 2–3 nút (mục 2.6). |
| `diGrant(r)` | Phát thưởng: `{coin,soul,pot,gear:{chance,minTier},book,mat,buff}`. Dùng lại `makeItem/addItems/gainBook/pots()/save.linhhon`. |
| `diMod(k,v,T)` | Thêm Dị Khí; `diModTick` hết hạn thì xóa. |
| `diEnd(e,res)` | Ghi `save.disu`, dọn quái `en._di===e.id` (`burst` + `dead`), `G.ev=null`, đặt `G.evT`. |
| `diForce(id,choice)` | Chỉ cho test: `window.__diForce`, `window.__diPick`. |

### 2.5 Dị Khí (buff/debuff tạm) mà không đổi công thức chiến đấu
| Loại | Cách làm (một chỗ chạm duy nhất) |
|---|---|
| Nhận thêm sát thương | Nhân `d` ở đầu `hurtPlayer` khi có mod `dmgTaken` (cùng chỗ các hệ số `cuShare`, `tcFort` đang có). Đây là lớp bọc ngoài, không đổi giáp. |
| Tăng rơi đồ/xu | Cộng vào `S.luck` tạm (đã dùng trong `rollTier`, `chestTier`) và nhân `COIN` ở `coinDrop`. |
| Chậm/độc lên người | `addStatus` sẵn có. |
| Hồi máu theo thời gian | Cộng `P.hp` trong `diModTick`. |
| Tốc chạy | Nhân ở chỗ tính tốc chạy người chơi (một dòng). |
Mọi Dị Khí bị xóa khi: hết hạn, chết, bỏ trận, kết thúc lượt Lịch Luyện.

### 2.6 Giao diện
- **Hộp lựa chọn:** dùng khung `#kyngo` có sẵn, thêm vùng `#kyngo .diopts` chứa 2–3 thẻ lựa chọn (tên, giá phải trả, hậu quả có thể, phần thưởng có thể). Ẩn 2 nút cũ khi `kind==='disu'`. Cách này giống thẻ `.rcard` của kẻ cướp nên nhìn đồng bộ.
- **Dải trạng thái Dị Sự (mới):** một dải nhỏ dưới thanh ải (`#diBar`): tên Dị Sự + tiến độ + đồng hồ. Không dùng `#quests` (đang ẩn). Đây cũng là chỗ hiển thị tiến độ cho 3 loại kỳ ngộ cũ nếu chủ game muốn (quyết định D7).
- **Biểu tượng Dị Khí:** viên nhỏ cạnh thanh Máu (kiểu `#uhPill`) có tên + giây còn lại.
- **Điềm báo trên map:** vòng sương đỏ/lục quanh điểm Dị Sự (`spawnGhostMist`, `hdSpr`), mũi tên `drawNpcArrow` màu riêng (đỏ thẫm `#b0283a`).

---

## 3. Thiết kế chi tiết 5 Dị Sự

Chung: chỉ ở **Lịch Luyện** (`G.route`, map `amdia`, `mieu`, `tuyetson`), không ở ải 1, ải trùm, Âm Giới (giai đoạn đầu). "Ải" = `G.sw` 1–5 (mỗi ải nhiều đợt `G.wave`). Giá trị theo ải `s` (1–5).

### 3.1 Quỷ Tân Nương 鬼新娘 · cơ chế `escort` (hộ tống)
- **Bối cảnh:** kiệu hoa đỏ lơ lửng trong sương, tiếng kèn hỉ; cô dâu không mặt xin "đưa ta về nhà chồng".
- **Xuất hiện:** `amdia`, `mieu`; ải 2–4; cấp ≥5; 1 lần/lượt; trọng số 10.
- **Lựa chọn:**
  1. **Rước dâu:** kiệu đi chậm (60 px/s) theo đường thẳng tới đích cách ~900 px. Người chơi phải ở trong 220 px quanh kiệu. Kiệu có máu riêng (150% Máu tối đa người chơi), quái đánh kiệu. 3 đợt Cương Thi / Cương Thi Hỉ Phục / Điếu Tử Quỷ phục kích dọc đường.
  2. **Từ chối:** Dị Khí *Oán Hỉ* 45 s (nhận +15% sát thương).
  3. **Đốt kiệu:** trả 15% tiền trận (tối thiểu 20): kiệu nổ, 6 Cương Thi Hỉ Phục bò ra; hạ hết là xong.
- **Thất bại:** kiệu vỡ, hoặc rời xa >450 px quá 8 s → kiệu hóa **Quỷ Tân Nương** (Tinh Anh, ảnh `cuongthi2` ×1,2, máu ×2,2) + *Oán Hỉ*. Hạ được Tân Nương vẫn nhận thưởng an ủi.
- **Kết thúc:** tới đích / kiệu vỡ / hết 150 s / chết / hết ải (bắt buộc dừng, coi như thất bại nhẹ, không phạt).

### 3.2 Huyết Quan 血棺 · cơ chế `gamble` (cược máu)
- **Bối cảnh:** quan tài đen khắc chữ máu, nắp rung.
- **Xuất hiện:** mọi map Lịch Luyện; ải 2–5; cấp ≥8; tối đa 2 lần/lượt; trọng số 8.
- **Lựa chọn:**
  1. **Mở quan:** tung kết quả theo bậc cược hiện tại.
  2. **Hiến máu:** mất 20% Máu hiện tại (không xuống dưới 30% Máu tối đa) để nâng bậc cược +1 (tối đa 3), rồi quay lại hộp lựa chọn.
  3. **Bỏ đi:** quan tài chìm xuống, không có gì.
- **Bảng kết quả (trọng số theo bậc 0/1/2/3):** Quan rỗng 35/25/18/12 · Hồn quan (Quỷ Liềm Ác Đồ + 4 Vong Hồn) 30/28/25/22 · Thi biến (Huyết Thi Tinh Anh ×1,6 + độc 3 s) 20/22/25/28 · Châu báu 15/25/32/38.
- **Chống tải lại để quay lại kết quả:** hạt giống `hash(seed lượt, ải, số lần gặp)`, lưu trong `cp.di`.
- **Kết thúc:** nhận kết quả + hạ hết quái sinh ra / Bỏ đi / hết 90 s.

### 3.3 Âm Binh Mượn Đường 陰兵借道 · cơ chế `evade` (né/nhường đường)
- **Bối cảnh:** đoàn âm binh cầm cờ vàng diễu ngang map, tiếng trống: "Âm binh mượn đường, kẻ sống tránh ra!"
- **Xuất hiện:** `mieu`, `tuyetson`, `amdia`; ải 3–5; cấp ≥10; trọng số 7.
- **Lựa chọn:**
  1. **Nhường đường:** một hành lang ngang (cao 140 px) hiện vạch cảnh báo 2 s, đoàn quân đi qua trong 14 s. Ở trong hành lang = bị đẩy lùi + chậm (không mất máu). Thành công nếu bị chạm ≤1 lần.
  2. **Chặn đường:** 12 Âm Binh (`ambinh/tac/tacdao`) + 1 Quỷ Tướng dẫn đầu (`tacvuong`). Hạ hết là thắng.
  3. **Dâng lễ:** trả 10% tiền trận (tối thiểu 20), đoàn quân vòng qua, tặng lộc nhỏ.
- **Hậu quả:** Nhường đường mà bị chạm ≥2 lần → 6 Âm Binh quay lại truy kích 25 s, không thưởng.
- **Kết thúc:** đoàn quân đi hết / hạ hết đoàn / chết / hết ải.

### 3.4 Quỷ Đả Tường 鬼打牆 · cơ chế `maze` (thoát mê trận)
- **Bối cảnh:** sương khép lại, đi mãi vẫn về chỗ cũ.
- **Xuất hiện:** `amdia`, `tuyetson`; ải 2–4; cấp ≥6; trọng số 8. **Không có NPC**: điềm báo là một vệt sương, người chơi bước vào thì kích hoạt (hoặc tự kích sau 20 s nếu đứng gần).
- **Cơ chế:** vòng tường sương bán kính 520 px quanh người chơi (kẹp vị trí trong vòng, KHÔNG đổi map). 3 Cột Bùa đánh số mờ 1-2-3; chạm đúng thứ tự để mở lối. Chạm sai: về lại cột 1, xáo số, sinh 3 quái (`tieu/hoa`). Quái nhỏ sinh đều trong lúc tìm.
- **Lựa chọn (hộp đầu):**
  1. **Tìm lối ra:** chơi cơ chế trên.
  2. **Phá sương:** hạ 25 quái trong 40 s, không cần cột.
  3. **Thắp nến chỉ đường:** trả 1 bình thuốc hoặc 12% tiền trận: số trên cột hiện rõ; thưởng còn một nửa.
- **Thất bại:** hết 70 s → *Mê Hồn* 30 s (chậm 20%), sương tan. Không chết, không mất đồ.

### 3.5 Quỷ Thị 鬼市 · cơ chế `trade` (đổi vật)
- **Bối cảnh:** sạp đèn lồng xanh, thương nhân không mặt; không nhận tiền thường.
- **Xuất hiện:** mọi map Lịch Luyện; ải 2–5; cấp ≥8; 1 lần/lượt; trọng số 6; chỉ sinh khi người chơi có ≥2 Linh Hồn hoặc ≥1 trang bị chưa mặc trong túi.
- **5 sạp (mỗi lần bày ngẫu nhiên 3):**
  1. 3 Linh Hồn → 1 trang bị phẩm ≥ Huyền (theo cấp).
  2. 1 trang bị Phàm/Linh chưa mặc → 1–2 Linh Hồn.
  3. Hiến 25% Máu hiện tại → 1 bình thuốc (hoặc 2 nếu túi trống).
  4. Bùa Cược: trả 40% tiền trận → hộp ẩn 1 trong 3 (tiền ×2 / Phôi Bí Tịch / trang bị Địa Phẩm).
  5. 1 Linh Hồn → Dị Khí *Quỷ Lộc* 120 s (+15% Đồng Tệ rơi).
- **Kết thúc:** "Rời chợ" / hết 60 s / hết ải. Mỗi sạp mua một lần.

### 3.6 So sánh nhanh

| Dị Sự | Cơ chế | Rủi ro | Giá tham gia | Thời lượng | Có NPC |
|---|---|---|---|---|---|
| Quỷ Tân Nương | Hộ tống | Trung bình | Thời gian, đánh phục kích | 60–150 s | Có (kiệu) |
| Huyết Quan | Cược | Thấp → cao (tùy bậc) | Máu | 20–90 s | Không (quan tài) |
| Âm Binh Mượn Đường | Né / chặn / nộp | Thấp → cao | Vị trí, tiền | 15–50 s | Không (đoàn quân) |
| Quỷ Đả Tường | Giải thứ tự | Trung bình | Thời gian | 30–70 s | Không |
| Quỷ Thị | Đổi vật | Thấp | Linh Hồn, máu, đồ | ≤60 s | Có (thương nhân) |

---

## 4. Sơ đồ luồng từng Dị Sự

### 4.0 Engine chung
```mermaid
flowchart TD
 A[evTick: G.evT hết] --> B{"Bật cờ, đủ điều kiện, trúng tỉ lệ?"}
 B -- không --> C[Xúc xắc cũ: thương nhân / cướp / thử thách]
 B -- có --> D[omen: sương + mũi tên + thông báo]
 D --> E{"Người chơi tới gần 70 px?"}
 E -- hết life --> Z[diEnd: bỏ qua]
 E -- có --> F[offer: hộp 2-3 lựa chọn, tạm dừng]
 F --> G[play: DISU_MECH.tick/onKill/onHurt]
 G --> H{thắng / thua / hết giờ / chết / hết ải}
 H --> I[resolve: diGrant hoặc diMod phạt]
 I --> Z
```

### 4.1 Quỷ Tân Nương
```mermaid
flowchart TD
 O[Kiệu hoa trong sương] --> Q{Chọn}
 Q -->|Rước dâu| R[Kiệu đi 900px, 3 đợt phục kích]
 R --> R1{Kiệu tới đích?}
 R1 -- có --> W1[Hỉ Bao + Hỉ Khí]
 R1 -- kiệu vỡ / rời xa 8s --> L1[Quỷ Tân Nương Tinh Anh + Oán Hỉ]
 L1 --> L2{Hạ được?}
 L2 -- có --> W2[Thưởng an ủi]
 L2 -- không/chết --> X[Kết thúc]
 Q -->|Từ chối| P1[Oán Hỉ 45s] --> X
 Q -->|Đốt kiệu, trả 15% tiền| B1[6 Cương Thi Hỉ Phục] --> B2[Hạ hết: thưởng đốt kiệu] --> X
```

### 4.2 Huyết Quan
```mermaid
flowchart TD
 O[Quan tài máu] --> Q{Chọn}
 Q -->|Hiến máu -20% Máu| U[Bậc cược +1, tối đa 3] --> Q
 Q -->|Bỏ đi| X[Kết thúc]
 Q -->|Mở quan| T{Tung theo bậc}
 T --> T1[Quan rỗng] --> X
 T --> T2[Hồn quan: quái] --> K[Hạ hết] --> W[Thưởng nhỏ]
 T --> T3[Thi biến: Tinh Anh + độc] --> K2[Hạ] --> W2[Thưởng vừa]
 T --> T4[Châu báu] --> W3[Thưởng lớn]
```

### 4.3 Âm Binh Mượn Đường
```mermaid
flowchart TD
 O[Trống trận, cờ vàng] --> Q{Chọn}
 Q -->|Nhường| N[Vạch cảnh báo 2s, đoàn quân 14s]
 N --> N1{Bị chạm ≤1?}
 N1 -- có --> W1[Lộc Âm Phù]
 N1 -- không --> P[6 Âm Binh truy kích 25s, không thưởng]
 Q -->|Chặn| C[12 Âm Binh + Quỷ Tướng] --> C1{Hạ hết?} -- có --> W2[Thưởng lớn]
 Q -->|Dâng lễ 10% tiền| D[Đoàn vòng qua] --> W3[Lộc nhỏ]
```

### 4.4 Quỷ Đả Tường
```mermaid
flowchart TD
 O[Vệt sương] --> E[Bước vào: tường sương 520px] --> Q{Chọn}
 Q -->|Tìm lối ra| M[3 cột bùa 1-2-3]
 M --> M1{Chạm đúng?}
 M1 -- sai --> M2[Về cột 1, xáo số, 3 quái] --> M
 M1 -- đủ 3 --> W1[Thoát: thưởng đầy đủ]
 Q -->|Phá sương| S[Hạ 25 quái trong 40s] --> W2[Thưởng thấp]
 Q -->|Thắp nến: 1 bình hoặc 12% tiền| H[Số hiện rõ] --> M
 M --> T{Hết 70s} --> F[Mê Hồn 30s, sương tan]
```

### 4.5 Quỷ Thị
```mermaid
flowchart TD
 O[Chợ đèn xanh] --> C{Đủ điều kiện sinh?} -- không --> X[Không sinh]
 C -- có --> S[3 sạp ngẫu nhiên]
 S --> B[Đổi từng sạp, mỗi sạp 1 lần]
 B --> S
 S -->|Rời chợ / hết 60s / hết ải| X2[Chợ tan]
```

---

## 5. Bảng lựa chọn và hậu quả

| Dị Sự | Lựa chọn | Giá phải trả | Thắng khi | Thua khi | Hậu quả thua |
|---|---|---|---|---|---|
| Tân Nương | Rước dâu | Thời gian, giữ khoảng cách | Kiệu tới đích | Kiệu vỡ / rời xa 8 s | Tinh Anh Quỷ Tân Nương + *Oán Hỉ* 45 s (+15% nhận sát thương) |
| Tân Nương | Từ chối | 0 | — | — | *Oán Hỉ* 45 s |
| Tân Nương | Đốt kiệu | 15% tiền trận (≥20) | Hạ 6 quái | Chết | Chết bình thường |
| Huyết Quan | Hiến máu | 20% Máu hiện tại (sàn 30% tối đa) | — | — | Máu không hoàn |
| Huyết Quan | Mở quan | (máu đã hiến) | Châu báu / hạ quái | Chết khi Thi biến | Độc 3 s ở Thi biến |
| Huyết Quan | Bỏ đi | 0 | — | — | Không |
| Âm Binh | Nhường | Di chuyển | Chạm ≤1 | Chạm ≥2 | 6 Âm Binh truy kích 25 s |
| Âm Binh | Chặn | Chiến đấu | Hạ 13 quái | Chết | Chết bình thường |
| Âm Binh | Dâng lễ | 10% tiền (≥20) | Luôn | — | Không |
| Đả Tường | Tìm lối | 70 s | 3 cột đúng | Hết giờ | *Mê Hồn* 30 s (chậm 20%) |
| Đả Tường | Phá sương | 40 s | 25 quái | Hết giờ | *Mê Hồn* 30 s |
| Đả Tường | Thắp nến | 1 bình hoặc 12% tiền | 3 cột đúng | Hết giờ | *Mê Hồn* 30 s |
| Quỷ Thị | 5 sạp | Linh Hồn / đồ / máu / tiền | Mỗi giao dịch | — | Không |

Không lựa chọn nào làm **mất trang bị, mất cấp, mất Linh Hồn đã lưu** hay giết người chơi trực tiếp.

## 6. Bảng phần thưởng (TẠM, `s` = ải 1–5)

| Dị Sự / kết quả | Tiền trận | Linh Hồn | Trang bị | Khác |
|---|---|---|---|---|
| Tân Nương · rước thành công | 45 + 20s | 1 | 55%, phẩm ≥ Linh | *Hỉ Khí* 90 s: +12 May mắn, hồi 1,5% Máu mỗi 5 s |
| Tân Nương · hạ Tân Nương (thua kiệu) | 25 + 10s | 0 | 20% | — |
| Tân Nương · đốt kiệu | 30 + 14s | 0 | 25% | — |
| Huyết Quan · Hồn quan | 25 + 10s | 1 | — | — |
| Huyết Quan · Thi biến | 40 + 15s | 0 | 35% | — |
| Huyết Quan · Châu báu | 70 + 28s | 2 | 65%, phẩm ≥ Huyền | 30% Phôi Bí Tịch |
| Huyết Quan · hệ số bậc | ×(1 + 0,25×bậc) cho mọi dòng trên | | | |
| Âm Binh · nhường thành công | — | 1 | — | 40% bình thuốc; *Âm Phù* 60 s: +10% tốc chạy |
| Âm Binh · chặn thắng | 60 + 22s | 2 | 50%, phẩm ≥ Linh | — |
| Âm Binh · dâng lễ | — | 1 | — | 20% bình thuốc |
| Đả Tường · tìm lối | 35 + 15s | 1 | — | 35% bình thuốc, 12% Phôi Bí Tịch |
| Đả Tường · phá sương | 25 + 10s | 0 | — | — |
| Đả Tường · thắp nến | ½ của "tìm lối" | | | |
| Quỷ Thị | (theo sạp, mục 3.5) | | | — |

Ghi chú: trang bị đi qua `makeItem` hiện có (8 ô, 5 phẩm, không vượt phẩm theo cấp, `TIER_OPEN=5`). Linh Hồn cộng `save.linhhon` (giữ cả khi chết, theo luật hiện tại). Tiền trận `G.coins` theo luật kết toán lượt hiện có. Quái Dị Sự (`en._di`) **không rơi đồ thường** và **không** tính vào nhiệm vụ trận, để tránh nhân đôi thưởng.

---

## 7. Asset hiện có có thể tái sử dụng

| Nhu cầu | Asset có sẵn | Ghi chú |
|---|---|---|
| Cô dâu ma / Tinh Anh Tân Nương | `quai/quai_03_tan_nuong.webp` (`cuongthi2`, "Cương Thi Hỉ Phục"), `linh_03_tan_nuong.webp` | Có hoạt ảnh. Phóng ×1,2 phải kiểm `size_check.py` (Tinh Anh < main). |
| Quái phục kích | `quai_02_cuong_thi`, `quai_10_dieu_tu`, `quai_04_vong_hon`, `quai_05_ma_troi`, `quai_14_giay_nhan`, `quai_15_huyet_thi`, `quailiem_am.png` | Đã có `ET`. |
| Đoàn Âm Binh | `quai_01_am_binh`, `quai_13_tac_dao`, `ambinh.png`, Quỷ Tướng `tacvuong` (ảnh Quỷ Sai) | Đã có `ET`. |
| Thương nhân chợ quỷ | `drawChar(LOOK.tudi)` (vẽ code), khung `#tnshop` | NPC không còn ảnh. |
| Quan tài, cột bùa, đèn lồng, xích | `map/Dp_bia.png`, `Dp_xieng.png`, `Dp_cocxich.png`, `Dp_loncong.png`, `Dp_bn_den.png`, `Dp_lh_den.png`, `Dp_dl_ruong.png`, `Dp_thaposo.png`, `Dp_phuonrach.png`, `Dp_docxuong.png` | Không có ảnh quan tài riêng; tạm dùng `Dp_dl_ruong`/`Dp_bia`. |
| Rương thưởng | `ui/hud/ui_chest_closed.webp`, `ui_chest_open.webp` | |
| Trạng thái | `vfx/status/status_{poison,slow,stun,bleed,...}.png` | Dùng cho Dị Khí. |
| Linh Hồn, xu | `drops/drop_soul_orb`, `drop_coin_copper` | |
| Hiệu ứng | `fx ring`, `part`, `spawnGhostMist`, `hdSpr`, `qc_puff`, `set_bolt_vang` | Toàn bộ vẽ không `shadowBlur`/`filter`. |
| Âm thanh | `sfx/taiji_open`, `wanjian_gather`, `moying_impact`, `suodi_cast`, `zanghua_scatter` | Không có tiếng kèn/trống: dùng tạm. |
| Hộp thoại | `#kyngo` + thẻ `.rcard` (kẻ cướp) | |

## 8. Asset cần tạo mới

**Pha đầu KHÔNG cần asset mới** (tất cả có placeholder). Danh sách dưới là để nâng chất lượng sau khi chủ game duyệt cơ chế; nguồn đề xuất ChatGPT vẽ (PixelLab đang cấm), nền trong suốt, đúng phong cách master.

| # | Asset | Cỡ đề xuất | Dùng cho | Ưu tiên |
|---|---|---|---|---|
| 1 | Kiệu hoa ma đỏ (khung idle + lắc) | ~120×120 | Tân Nương | Cao |
| 2 | Quan tài máu đóng/mở | ~110×70 | Huyết Quan | Cao |
| 3 | Cột Bùa có ô số (3 trạng thái: tắt, sáng, sai) | ~48×96 | Đả Tường | Cao |
| 4 | Cờ vàng âm binh, cờ dẫn đường | ~40×110 | Âm Binh | Trung bình |
| 5 | Sạp chợ quỷ + đèn lồng xanh | ~140×100 | Quỷ Thị | Trung bình |
| 6 | Thương nhân không mặt (chân dung 128 + thân) | 128×128 | Quỷ Thị, hộp thoại | Trung bình |
| 7 | 5 icon Dị Sự cho hộp thoại/dải trạng thái | 64×64 | UI | Thấp |
| 8 | 4 icon Dị Khí (Oán Hỉ, Hỉ Khí, Âm Phù, Quỷ Lộc, Mê Hồn) | 32×32 | HUD | Thấp |
| 9 | Âm thanh: kèn hỉ, trống âm binh, nắp quan tài | mp3 ngắn | Toàn bộ | Thấp |

Ảnh mới phải chạy `png_palette.py` (nếu PNG), tải lười theo gói (không vào `SHARED_ASSETS` lúc mở game; ngân sách mở game đang vượt sẵn).

## 9. Phạm vi code cần chỉnh sửa

| Vị trí | Thay đổi | Mức chạm |
|---|---|---|
| Khối mới `/* DỊ SỰ */` ngay sau `drawNpcArrow` (≈11752) | `DISU_DEFS`, `DISU_CFG`, `DISU_MECH`, `diEligible/diStart/diOffer/diGrant/diMod/diEnd/diHook` | Mới, độc lập |
| `evTick` (11714) | Một nhánh: nếu đến hạn và Dị Sự được chọn thì `diStart`; nếu `G.ev.kind==='disu'` thì `DISU_MECH[..].tick` | 2 dòng |
| `openEv`/`closeEv` (11727/11730) | Rẽ `kind==='disu'` sang `diOffer`/lựa chọn | 2 dòng |
| `kill()` (6908) | Gọi `diHook('kill',e)` khi `G.ev.kind==='disu'`; quái `_di` bỏ rơi đồ thường và `qHook` | 1 dòng |
| `hurtPlayer()` (6945–6956) | Nhân Dị Khí `dmgTaken` + `diHook('hurt')` | 1–2 dòng |
| `finishWave()` (6777) / `startWave` | `diHook('waveEnd')`: chốt Dị Sự trước bảng tu luyện | 1 dòng |
| Vẽ `ents` (8409) + lớp nền | Thêm thực thể Dị Sự (kiệu, quan tài, cột, đoàn quân) bằng cờ `isDisu` | 2 dòng |
| Tốc chạy người chơi | Nhân Dị Khí tốc chạy | 1 dòng |
| `coinDrop` (6928) | Nhân Dị Khí *Quỷ Lộc* | 1 dòng |
| `saveCP/resumeCP` (10258) | Thêm `cp.di={mods,count,seen,seed}`; thiếu trường = rỗng | 2 dòng |
| HTML `#kyngo` (4670) | Thêm `<div class="diopts">`; thêm `#diBar` vào HUD | Nhỏ |
| CSS | Khối `<style id="disu">` cuối head | Mới |
| `TDST` | Mở `diForce`, `diPick` cho test | 1 dòng |
| Test | `cong_cu/claude/test30/disu_*.js` | Mới |

**Không chạm:** `hit()`, `pw()`, `gp()`, công thức giáp/né/bạo, kit 8 phái (3 phái FINAL_LOCKED), `makeItem` bên trong, bảng XP, `TIER_*`, Âm Giới, Bí Cảnh, sảnh.

## 10. Rủi ro xung đột với P0

(Giả định P0 = các việc ưu tiên đang chờ, chủ yếu chuẩn hóa chỉ số `CHARACTER_STATS_DESIGN.md` v3; xem ghi chú đầu file.)

| # | Điểm chạm chung | Rủi ro | Cách tránh |
|---|---|---|---|
| R1 | `hurtPlayer()` | P0 có thể sửa né/kháng/khiên ở đây; Dị Khí cũng nhân sát thương ở đây → xung đột merge, sai thứ tự nhân | Dị Sự chỉ thêm **một** dòng `d*=diDmgMul()` ở đầu hàm, trước mọi công thức P0; làm P0 trước, Dị Sự sau |
| R2 | `save` / `saveCP` / migration | P0 có migration + backup `tdst_bak_*`; Dị Sự thêm `save.disu`, `cp.di` | Trường mới tùy chọn (thiếu = rỗng), không đổi khóa cũ; đưa `disu` vào danh sách migration của P0 như "bỏ qua, giữ nguyên" |
| R3 | `makeItem` / dòng phụ | P0 kiểm lại nguồn tạo dòng phụ | Dị Sự chỉ gọi `makeItem(st,tier,lv)` như kẻ cướp/rương, không truyền tham số mới |
| R4 | `S.luck`, `COIN` | P0 có thể đổi tên khóa chỉ số (bảng 26 chỉ số) | Dị Khí đọc qua hàm `diLuck()` một chỗ, đổi tên chỉ sửa một dòng |
| R5 | Tốc chạy | P0 có thể chuẩn hóa `mspeedPct` | Như R4 |
| R6 | `kill()` | P0/Combat Lab có thể đếm kill/DPS | Quái `_di` vẫn đi qua `kill()` bình thường, chỉ bỏ rơi đồ thường |
| R7 | `#quests` ẩn, HUD | P0 có thể thêm thanh/viên HUD mới | `#diBar` đặt riêng, kiểm chồng HUD 8 cỡ sau khi P0 xong |
| R8 | Merge chung `game/index.html` (một file 2,2 MB, ChatGPT/Codex cùng đẩy `main`) | Xung đột diff lớn | Khối Dị Sự là khối riêng; chỗ chạm cũ ≤12 dòng, mỗi dòng một hàm |
| R9 | Thử thách NPC cũ | Đổi `evTick` làm sai tỉ lệ thương nhân/cướp | Cờ `enabled=false` giữ y hệt; test so sánh trước/sau |

**Khuyến nghị thứ tự:** hoàn tất P0 (hoặc ít nhất các thay đổi ở `hurtPlayer`, migration save) trước Giai đoạn B, rồi rebase Dị Sự lên.

## 11. Kế hoạch triển khai và kiểm thử

| Giai đoạn | Nội dung | Kiểm |
|---|---|---|
| **A · Kiểm toán + thiết kế** | Tài liệu này | ✔ (đang chờ duyệt) |
| **B · Khung Engine** | `DISU_DEFS/CFG/MECH`, hook (`evTick, openEv, closeEv, kill, hurtPlayer, finishWave`), hộp nhiều lựa chọn, `#diBar`, Dị Khí, `save.disu`, `cp.di`, cờ `enabled` | Tắt cờ: chạy `route_run.js` + 30 lần xúc xắc, tỉ lệ thương nhân/cướp/thử thách như cũ. Bật cờ: ép Dị Sự rỗng chạy hết vòng đời, 0 lỗi |
| **C · Quỷ Thị + Huyết Quan** | Cơ chế ít thực thể | Mỗi sạp/kết quả/bậc cược; tải lại checkpoint không đổi kết quả cược |
| **D · Âm Binh + Đả Tường** | Hành lang, đoàn quân, tường sương, cột bùa | Đếm chạm, xáo cột, hết giờ, chết giữa chừng dọn sạch |
| **E · Quỷ Tân Nương** | Kiệu, bám khoảng cách, phục kích, hóa Tinh Anh | Thành công / vỡ kiệu / rời xa / hết ải |
| **F · Kiểm thử, hoàn thiện giao diện và hiệu ứng** | Hộp lựa chọn + `#diBar` + Dị Khí ở 8 cỡ màn (550×278, 811×260, 667×375, 852×393, 932×430, 956×440, 1100×620, 1280×720), mở ảnh soi theo luật 10/12; `size_check.py`; `sect_smoke.js` 7 phái; `pack_check.sh`; hiệu năng: ≤60 hạt, ≤30 vệt (`CAPS`), không `shadowBlur`; quay clip mỗi Dị Sự | Báo cáo kèm ảnh/clip thật |

Test mới (dự kiến): `cong_cu/claude/test30/disu_engine.js` (vòng đời, cờ tắt/bật, tỉ lệ), `disu_each.js <id> <lựa chọn> <WxH>` (ép sinh bằng `__diForce`, chọn bằng `__diPick`, chụp ảnh), `disu_ui.js` (8 cỡ). Mỗi giai đoạn: commit nhỏ, ghi CLAUDE.md, push nhánh và `main`.

## 12. Những quyết định cần chủ game duyệt

| # | Câu hỏi | Đề xuất của tao |
|---|---|---|
| D1 | Danh sách 5 Dị Sự này có đúng Prompt 14 không? (tao chỉ nhận phần cuối prompt) | Giữ 5 cái trong tài liệu |
| D2 | "P0" là gì? | Hiểu là chuẩn hóa chỉ số; làm P0 trước |
| D3 | Tỉ lệ Dị Sự trong xúc xắc kỳ ngộ | 28%, các loại cũ chia phần còn lại theo tỉ lệ cũ |
| D4 | Tối đa mỗi lượt / mỗi ải | 3 / 1 |
| D5 | Dị Khí *Oán Hỉ* +15% nhận sát thương có quá nặng? | Giữ, chỉ 45 s |
| D6 | Huyết Quan cho hiến máu tới sàn 30% Máu tối đa? | Có |
| D7 | Làm `#diBar` và **dùng chung** cho 3 kỳ ngộ cũ (đang vô hình vì `#quests` ẩn)? | Có (sửa luôn lỗi thiếu tiến độ) |
| D8 | Quỷ Thị sạp 2 "đổi đồ lấy Linh Hồn" (giống Phân giải đang tạm tắt)? | Có, chỉ đồ chưa mặc, phẩm Phàm/Linh |
| D9 | Bật Dị Sự ở Âm Giới? | Không, để sau |
| D10 | Ghi Dị Sự đã gặp vào Tàng Bảo Các? | Có (chỉ tên, không thưởng) |
| D11 | Asset mới (mục 8): đặt ChatGPT vẽ ngay, hay chơi bằng placeholder trước? | Placeholder trước, duyệt cơ chế rồi mới vẽ |
| D12 | Âm thanh kèn/trống mới hay dùng tạm âm thanh có sẵn? | Tạm âm thanh có sẵn |
| D13 | Sửa luôn lỗi 4 NPC Tuyết Sơn không xuất hiện (`'tuyet'` → `'tuyetson'`)? | Ngoài phạm vi Prompt 14; báo để chủ game quyết riêng |

**Không làm trong Prompt 14:** đổi kỹ năng môn phái, công thức chiến đấu, bảng XP, tỉ lệ rơi nền, cường hóa, Âm Giới, Bí Cảnh, sảnh; không gọi PixelLab.
