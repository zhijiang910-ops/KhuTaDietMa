# RANDOM_HORROR_EVENTS.md · Dị Sự ngẫu nhiên (Prompt 14)

Trạng thái: **GIAI ĐOẠN B ĐÃ LÀM. PROTOTYPE HUYẾT QUAN ĐÃ LÀM (chỉ gọi bằng link thử `?disu=huyetquan`, chưa tự xuất hiện) theo H1–H5, H8 đã duyệt; H6, H7, H9, H10 chờ duyệt (mục 14).**
Kiểm toán ban đầu trên commit `14cafc5`; Giai đoạn B trên nhánh `claude/youthful-fermat-6hovsq`, file `game/index.html`.
Tài liệu này kế thừa `DI_SU_DESIGN.md` (bản thiết kế trước, commit `f93ecc8`). Khi hai file lệch nhau, **file này là bản mới hơn**.
Mọi số trong tài liệu là **TẠM**, gom về `DISU_CFG`, chưa cân bằng.

> Chủ game đã duyệt (06/12): 5 Dị Sự (Quỷ Tân Nương, Huyết Quan, Âm Binh Mượn Đường, Quỷ Đả Tường, Quỷ Thị); tỉ lệ 28% làm baseline; Dị Sự **thay hoàn toàn** Kỳ Ngộ cũ, không chạy song song; giai đoạn đầu không tạo asset mới; không đụng công thức chiến đấu, chỉ số, trang bị, kỹ năng (nhánh P0).

---

## 0. Giai đoạn B (06/12): đã làm

### 0.1 Tỉ lệ 28% tính trên cái gì
**28% tính trên MỖI CƠ HỘI XUẤT HIỆN**, không phải mỗi lượt hay mỗi ải.
- Một **cơ hội** = mỗi lần đồng hồ `G.evT` về 0. Lần đầu 40 giây sau khi vào trận (`DISU_CFG.first`), sau đó cứ 70–110 giây một lần (`DISU_CFG.gap`). Đồng hồ **chỉ chạy khi không có sự kiện nào đang hoạt động**, không ở ải trùm (`G.wave>=10`), không ở Âm Giới/Bí Cảnh, không trong đấu trường Sào Huyệt, không lúc đang dọn ải.
- Mỗi cơ hội tung **một** lần (`DISU_CFG.roll`): **28% Dị Sự · 20% Thương Nhân · 18% Kẻ Cướp** (từ đợt 2) **· 34% không có gì**.
- Nhánh Dị Sự lọc theo điều kiện từng Dị Sự (map, ải, cấp, đã gặp bao nhiêu lần) và giới hạn **tối đa 1 Dị Sự mỗi ải, 3 Dị Sự mỗi lượt Lịch Luyện**. Không có mục nào đủ điều kiện thì cơ hội đó **trôi qua**, không đổi sang loại khác.
- Ước lượng: một ải ~3–5 phút ⇒ 2–3 cơ hội ⇒ khoảng 48–63% ải có ít nhất một Dị Sự (1 − 0,72² đến 1 − 0,72³) (trước giới hạn 1/ải, 3/lượt).
- **Hiện tại chưa có Dị Sự nào được bật** (`impl:0`), nên 28% này tạm thời là "không có gì" (xem quyết định H1).
- Đo bằng test (2000 cơ hội, đợt 3): Thương Nhân 19–21%, Kẻ Cướp 17–18%, Dị Sự 0%, không gì phần còn lại.

### 0.2 Kiểm toán hệ Kỳ Ngộ cũ (đầy đủ)
| Hạng mục | Nội dung cũ | Ghi chú |
|---|---|---|
| NPC (`NPCS`) | 13 mục: 9 NPC thử thách (Kiếm Tiên Thanh Vân, Tảo Địa Tăng, Cáp Mô Lão Quái, Lãng Khách Nón Lá, Lão Ăn Mày, và 4 NPC Tuyết Sơn: Ưng Khách, Bà Lão Nấu Trà, Thợ Rèn Phương Bắc, Thợ Săn Hươu Tuyết), Thổ Địa (ải trùm), Thương Nhân, 2 kẻ cướp (Quỷ Sai Gác Đường, Ma Khuyển Sứ) | 4 NPC Tuyết Sơn chưa bao giờ xuất hiện (code so `'tuyet'`) |
| Ảnh NPC (`NPCIMG`) | `assets/npc/<k>_m.png`, `_p.png` cho 13 NPC + `dansu` | Thư mục đã xóa 06/12 ⇒ mọi NPC vẽ hình dự phòng, 26 lượt 404 |
| Thử thách (`EVC`) | `slay` (hạ 25+6×ải trong 25 s), `nohit` (không trúng đòn 15 s), `bounty` (hạ Tinh Anh truy nã 40 s) | Thưởng tiền trận, 1 bình thuốc, 25% trang bị |
| Thổ Địa | Ải trùm: hạ trùm mà máu không dưới 30% ⇒ 100+40×màn tiền + 1 trang bị chắc chắn | |
| Xuất hiện (`evTick`) | Mỗi 70–110 s: 20% Thương Nhân, 18% Kẻ Cướp, **62% thử thách NPC** | Luôn có sự kiện mỗi cơ hội |
| Giao diện | Hộp `#kyngo` 2 nút cố định `#evNo/#evYes` + `evLabels`; dòng tiến độ trong `#quests` | `#quests` bị ẩn từ 30/11 ⇒ tiến độ vô hình |
| Thông báo | "Kỳ ngộ", "Kỳ ngộ thành công/thất bại", "Có người đang chờ ngươi (theo mũi tên vàng)", "Hữu duyên gặp lại" | |
| Nhận thưởng | `evWin`: tiền trận, bình thuốc, `makeItem`, `gainBook` | |
| Lưu dữ liệu | Không lưu gì: `G.ev` không vào checkpoint, không có khóa `save` riêng | Không cần migrate save |

### 0.3 Giữ lại · Chuyển đổi · Loại bỏ
| Tính năng | Quyết định | Hiện ở đâu |
|---|---|---|
| Thương Nhân Thần Bí (bán 5 món giảm giá) | **Chuyển** sang Engine (`EV_DEFS.shop`), hành vi giữ nguyên | `openShop/renderShop/buyShop/closeShop` giữ nguyên |
| Kẻ Cướp (3 trường hợp: móc túi / truy sát / Sào Huyệt) | **Chuyển** sang Engine (`EV_DEFS.rob`): tiếp cận, hộp thoại chung, truy sát dùng dải trạng thái | `openRob/robChoice` viết lại trên `evDialog` |
| Đấu trường Sào Huyệt (Quỷ Môn Trại, Ma Khuyển Huyệt) | **Giữ** nguyên | `enterArena/exitArena/openTacLoot` |
| Cơ chế "hạ mục tiêu trong thời gian" (bounty) | **Chuyển** thành phần chung của Engine (`e.target`, `e.T`, hook `kill`), kẻ cướp đang dùng | Đánh dấu ▼ đỏ trên đầu mục tiêu giữ |
| Hộp `#kyngo` | **Chuyển** thành hộp chung `evDialog` (nút động, thẻ lựa chọn `#evOpts`) | Thẻ `.rcard` của kẻ cướp giữ |
| `evSpot`, mũi tên chỉ hướng, vẽ NPC trên map | **Chuyển** vào Engine, màu theo loại (Dị Sự đỏ thẫm, ký hiệu 異) | |
| Phát thưởng | **Chuyển** thành `evGrant` (thêm Linh Hồn, phẩm tối thiểu) | |
| Tiến độ sự kiện | **Mới**: dải `#diBar` (tên, mục tiêu, tiến độ, thời gian, điều kiện thắng/thua) | Không dùng `#quests` |
| 9 NPC thử thách (kể cả 4 NPC Tuyết Sơn) | **Loại bỏ** | Không khôi phục |
| Thổ Địa thử thách ải trùm | **Loại bỏ** (xem H2) | |
| 3 thử thách `slay/nohit/bounty` (`EVC`) | **Loại bỏ** | `slay` sống lại dưới dạng cơ chế thử nội bộ `__test` (không bao giờ tự xuất hiện) |
| `openEv/closeEv/evLabels/paintEvPortrait/paintNpcPic/NPCIMG/NPCS`, nút `#evNo/#evYes`, dòng tiến độ trong `renderQuests`, CSS `.kyp.rob` | **Loại bỏ** | Bản sao lưu: `nguon/backup_ky_ngo_0612/ky_ngo_cu.js` |
| Tham chiếu ảnh `assets/npc/*` (26 file đã mất) | **Loại bỏ** | Chân dung vẽ hình dự phòng `evPortrait` |
| Ảnh `assets/npc/dansu_p.png` ở màn Tạp Hóa | **Giữ** (ngoài Kỳ Ngộ, cửa hàng) | Vẫn 404, chưa sửa |
| Nhiệm vụ trận (`QDEF`, `qHook`, Hạ yêu binh...), rương + cổng mỗi ải, rẽ nhánh Lịch Luyện, Tạp Hóa | **Giữ** nguyên, không đụng | |

### 0.4 Mã mới (khối `06/12 EVENT ENGINE · DỊ SỰ` trong `game/index.html`)
- `DISU_CFG` (mọi số), `EV_NPC` (3 NPC còn lại), `DISU_DEFS` (5 Dị Sự, dữ liệu + `impl:0`; `__test` chỉ để kiểm), `DISU_MECH` (cơ chế; hiện chỉ có `slay` thử), `EV_DEFS` (`shop`, `rob`, `disu`).
- Vòng đời: `evTick` → `evRoll` → `evStart`/`diStart` (điềm báo, mũi tên) → tới gần 70 px `evOpen` → `evDialog` → `evBegin` (pha chơi) → `evWin`/`evFail` (2–2,5 s) → `evClose`. Sang đợt mới `evWave` hủy sự kiện đang chạy. Hook: `evKill` (trong `kill()`), `evHurt(d)` (trong `hurtPlayer`).
- Lưu: `G.diRun={n,w,seen}` vào checkpoint (`cp.di`) để tải lại không gặp lại vượt giới hạn; `save.disu.seen` đếm Dị Sự đã gặp (không ghi Dị Sự thử).
- **Sửa thêm một lỗi chặn ngoài phạm vi:** hàm chuyển cảnh `fade()` bị mất khi gộp gói `game_sync_ready` (commit `aecd625`) nên lối Sào Huyệt của kẻ cướp, và cả `amEnterFloor` của Âm Giới/Bí Cảnh, gọi hàm không tồn tại. Đã khôi phục đúng 1 dòng cũ.
- Test: `cong_cu/claude/test30/disu_engine.js <ra> [WxH]` (18 bước: tỉ lệ, vòng đời Dị Sự thắng/thua/bỏ qua, Thương Nhân, 3 trường hợp Kẻ Cướp, sang đợt, checkpoint, vào Sào Huyệt).

## 1. Hiện trạng source (kiểm toán ban đầu)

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
- **Bảng kết quả (trọng số theo bậc 0/1/2/3):** Quan rỗng 35/25/18/12 · Hồn quan (Quỷ Liềm Ác Đồ + 4 Vong Hồn) 30/28/25/22 · Thi biến (Huyết Trì Ác Quỷ Tinh Anh ×1,6 + độc 3 s) 20/22/25/28 · Châu báu 15/25/32/38.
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

## 12. Những quyết định cần chủ game duyệt (danh sách gốc, cập nhật trạng thái)

| # | Câu hỏi | Đề xuất của tao |
|---|---|---|
| D1 | Danh sách 5 Dị Sự | **ĐÃ DUYỆT** |
| D2 | "P0" | Nhánh chỉ số/trang bị/kỹ năng đang phát triển: **không đụng** |
| D3 | Tỉ lệ 28% | **ĐÃ DUYỆT** baseline, tính trên mỗi cơ hội (mục 0.1) |
| D4 | Tối đa mỗi lượt / mỗi ải | 3 / 1 |
| D5 | Dị Khí *Oán Hỉ* +15% nhận sát thương có quá nặng? | Giữ, chỉ 45 s |
| D6 | Huyết Quan cho hiến máu tới sàn 30% Máu tối đa? | Có |
| D7 | Dải trạng thái riêng | **ĐÃ LÀM** (`#diBar`) |
| D8 | Quỷ Thị sạp 2 "đổi đồ lấy Linh Hồn" (giống Phân giải đang tạm tắt)? | Có, chỉ đồ chưa mặc, phẩm Phàm/Linh |
| D9 | Bật Dị Sự ở Âm Giới? | Không, để sau |
| D10 | Ghi Dị Sự đã gặp vào Tàng Bảo Các? | Có (chỉ tên, không thưởng) |
| D11 | Asset mới | **ĐÃ DUYỆT**: không tạo asset giai đoạn đầu |
| D12 | Âm thanh kèn/trống mới hay dùng tạm âm thanh có sẵn? | Tạm âm thanh có sẵn |
| D13 | 4 NPC Tuyết Sơn | **ĐÃ QUYẾT**: không khôi phục (đã gỡ cùng Kỳ Ngộ) |

**Không làm trong Prompt 14:** đổi kỹ năng môn phái, công thức chiến đấu, bảng XP, tỉ lệ rơi nền, cường hóa, Âm Giới, Bí Cảnh, sảnh; không gọi PixelLab.

## 13. Quyết định gameplay Huyết Quan (H1–H10 ĐÃ DUYỆT toàn bộ 06/12; danh sách ngắn ở `DECISIONS.md`)

| # | Vấn đề | Hiện trạng sau Giai đoạn B | Đề xuất của tao |
|---|---|---|---|
| H1 | **[ĐÃ DUYỆT: giữ tỉ lệ]** **Tần suất sự kiện giảm.** Trước: mỗi cơ hội đều ra sự kiện (62% là thử thách NPC). Nay 34% không có gì, cộng 28% Dị Sự (chưa có Dị Sự nào bật) ⇒ hiện chỉ 38% cơ hội ra sự kiện | Người chơi sẽ thấy ít sự kiện hơn cho tới khi có đủ 5 Dị Sự | Giữ 34% trống làm khoảng nghỉ; khi đủ 5 Dị Sự cân lại. Hoặc dồn 34% vào Dị Sự (62%) nếu mày muốn dày hơn |
| H2 | **[ĐÃ DUYỆT: gỡ thưởng Thổ Địa; Dị Sự ải Boss vào backlog]** **Thổ Địa ở ải trùm đã bị gỡ** (thưởng cũ: 100+40×màn tiền + 1 trang bị chắc chắn nếu giữ máu ≥30%) | Ải trùm không còn phần thưởng phụ này | Không thay (Dị Sự không xuất hiện ở ải trùm). Nếu muốn giữ phần thưởng, chuyển thành một Dị Sự riêng cho ải trùm ở giai đoạn sau |
| H3 | **[ĐÃ DUYỆT (sửa: 20% sinh lực TỐI ĐA)]** **Hiến máu Huyết Quan:** mỗi bậc mất 20% Máu hiện tại, sàn 30% Máu tối đa, tối đa 3 bậc; máu không hoàn | Chưa làm | Như đề xuất. Có cho hiến khi đang có khiên/Kim Cang (khiên không bị trừ, chỉ trừ Máu)? Tao đề xuất có |
| H4 | **[ĐÃ DUYỆT]** **Bảng kết quả Huyết Quan** (mục 3.2): bậc 3 vẫn có 12% quan rỗng và 28% Thi biến | Chưa làm | Giữ như bảng; Thi biến dùng **Huyết Trì Ác Quỷ** (`huyetthi`, sprite có sẵn) Tinh Anh ×1,6 máu thay cho Cương Thi Hỉ Phục (để dành Hỉ Phục cho Quỷ Tân Nương) |
| H5 | **[ĐÃ DUYỆT (bộ đếm riêng)]** **Quái do Dị Sự sinh ra** có tính vào tiến độ ải (thanh "x / y" diệt quái) và nhiệm vụ "Hạ yêu binh" không, có rơi đồ/xu/Linh Hồn thường không? | Chưa có quái Dị Sự | Tính tiến độ ải; **không** rơi đồ thường và **không** tính nhiệm vụ trận, thưởng chỉ qua bảng Dị Sự (tránh thưởng đôi) |
| H6 | **[ĐÃ DUYỆT 06/12, ĐÃ LÀM: xem mục 15]** **Tải lại checkpoint giữa ải:** Dị Sự đang dở bị mất, nhưng bộ đếm giới hạn vẫn giữ (không gặp lại cùng Dị Sự đó trong lượt) | Đã làm (`cp.di`) | Giữ, chống tải lại để quay kết quả cược |
| H7 | **[ĐÃ DUYỆT 06/12, ĐÃ LÀM: xem mục 15]** **Kết quả cược cố định theo hạt giống** (lượt + ải + số lần gặp) | Chưa làm | Có, cùng lý do H6 |
| H8 | **[ĐÃ DUYỆT: rương Diêm La placeholder]** **Hình quan tài:** chưa có ảnh riêng | Chưa làm | Tạm dùng vật map `Dp_dl_ruong` (rương Diêm La) hoặc `Dp_bia` (bia đá) + quầng đỏ; chọn một |
| H9 | **[ĐÃ DUYỆT 06/12, ĐÃ LÀM: xem mục 15]** **Thưởng tiền là tiền trận `G.coins`** (mất theo luật khi gục ngã), Linh Hồn cộng thẳng vào kho (giữ cả khi gục) | Đã làm trong `evGrant` | Giữ như kẻ cướp/rương hiện tại |
| H10 | **[ĐÃ DUYỆT 06/12, ĐÃ LÀM: xem mục 15]** Huyết Quan có xuất hiện cả ở 3 map Lịch Luyện, ải 2–5, cấp ≥8, tối đa 2 lần/lượt | Dữ liệu đã có (`DISU_DEFS.huyetquan`) | Giữ |

## 14. Duyệt Huyết Quan (06/12) và prototype

### 14.1 H1 · Bảng xác suất (giữ nguyên, không dồn phần trống)
**Đơn vị tính: mỗi cơ hội xuất hiện**, không phải mỗi lượt hay mỗi ải.

| Bước | Điều kiện | Kết quả |
|---|---|---|
| Đồng hồ cơ hội `G.evT` | Đếm lùi chỉ khi: đang chơi, không dọn ải, **không có sự kiện nào đang chạy**, không ở ải Boss (`G.wave>=10`), không ở Âm Giới/Bí Cảnh, không trong đấu trường Sào Huyệt | Lần đầu sau 40 giây trận, sau đó mỗi 70–110 giây (ngẫu nhiên đều) |
| Tung một lần mỗi cơ hội | Số ngẫu nhiên r ∈ [0,1) | r < 0,28 → nhánh **Dị Sự (28%)** · 0,28 ≤ r < 0,48 → **Thương Nhân (20%)** · 0,48 ≤ r < 0,66 → **Kẻ Cướp (18%)**, chỉ khi đã tới đợt 2, nếu chưa thì thành "không có gì" · r ≥ 0,66 → **không có gì (34%)** |
| Nhánh Dị Sự | Lọc Dị Sự đã bật (`impl`), đúng map, đúng ải, đủ cấp, chưa vượt số lần gặp trong lượt; **tối đa 1 Dị Sự mỗi ải, 3 Dị Sự mỗi lượt Lịch Luyện** | Bốc theo trọng số trong danh sách lọc. Danh sách rỗng ⇒ cơ hội trôi qua (**không** đổi sang Thương Nhân/Kẻ Cướp) |

Ba con số chủ game hỏi:
- **28%** = phần của nhánh Dị Sự trên mỗi cơ hội.
- **34%** = phần "không có gì" (khoảng nghỉ) trên mỗi cơ hội, giữ nguyên theo duyệt.
- **38%** = 20% Thương Nhân + 18% Kẻ Cướp = phần cơ hội ra sự kiện **khi chưa có Dị Sự nào được bật** (như hiện tại). Khi đủ Dị Sự đủ điều kiện, phần ra sự kiện lên tối đa 66% (38% + 28%); khi một ải đã có 1 Dị Sự, hoặc lượt đã đủ 3, nhánh 28% lại trở thành "không có gì".
- Kẻ Cướp ở đợt 1 không xuất hiện: ở đợt 1, phần ra sự kiện khi chưa có Dị Sự chỉ là 20%.

### 14.2 H2 · Ảnh hưởng kinh tế khi gỡ Kỳ Ngộ cũ (ghi nhận)
- **Thổ Địa (ải Boss, mỗi lượt Lịch Luyện tối đa 1 lần):** mất 100 + 40 × màn tiền trận và **1 trang bị chắc chắn** (phẩm 1–4 theo `rollTier`) khi hạ trùm mà máu không xuống dưới 30%.
- **Thử thách NPC (trước chiếm 62% mỗi cơ hội):** mỗi lần thắng cho `slay` 30 + 15 × màn tiền; `nohit` 20 + 10 × màn tiền + 1 bình thuốc; `bounty` 45 + 20 × màn tiền + 25% trang bị. Một lượt ~5 ải dài, khoảng 6–12 cơ hội ⇒ trước đây trung bình ~4–7 thử thách mỗi lượt (chưa trừ thua). Phần thu này nay mất cho tới khi 5 Dị Sự được bật (mỗi Dị Sự có bảng thưởng riêng, mục 6).
- Thương Nhân, Kẻ Cướp, rương mỗi ải, rương trùm không đổi.
- **Backlog:** Dị Sự riêng cho ải Boss (chưa thiết kế, chưa làm).

### 14.3 Cách làm theo H3, H4, H5, H8 (prototype)
| Quyết định | Cách làm trong code |
|---|---|
| H3 hiến tế | Hộp có 4 lựa chọn mở quan (0, 1, 2, 3 bậc) + Bỏ đi; **chọn bậc và mở là MỘT lần xác nhận**, hộp đóng ngay, không hiến lại được. Mỗi bậc trừ **20% sinh lực tối đa** thẳng vào `P.hp` (không qua `hurtPlayer`): bỏ qua khiên và giảm sát thương, không tích Nộ, không reset đếm "không trúng đòn", không chớp đỏ, không kích phản đòn/hộ thể. Bậc k chỉ mở khi HP hiện tại ≥ (30% + 20%×k) sinh lực tối đa, nếu không thì nút bị khóa và ghi rõ "Khóa: cần ≥ N% sinh lực" |
| H4 Thi Biến | Triệu hồi **Huyết Trì Ác Quỷ** (`huyetthi`) gắn cờ Tinh Anh, máu ×1,6, người chơi trúng độc 3 giây; hạ được thì thưởng riêng (40 + 15 × ải tiền, 35% trang bị) × hệ số bậc |
| H5 quái Dị Sự | Quái gắn `_di`, chết đi qua `diKill` thay cho phần thưởng thường của `kill()`: **không** cộng Hạ gục, tiến độ ải, nhiệm vụ trận (hạ yêu binh/tinh anh), EXP, xu, thuốc, Linh Hồn, Linh Thạch, dược liệu, Hồn Hỏa Cửu U, Nộ khi hạ, hồi máu khi hạ (`lifeKill`), nổ khi hạ (`boom`). Bộ đếm riêng hiện trên dải trạng thái (k/n). Thưởng duy nhất qua Event Engine |
| H8 | Quan tài vẽ bằng ảnh `Dp_dl_ruong` (rương Diêm La) ×0,62, quầng đỏ, rung nhẹ; ký hiệu 異 và tên "Huyết Quan" |
| Kết thúc | Thắng: hạ hết quái (Hồn Quan 5 con, Thi Biến 1 con) hoặc Châu Báu nhận ngay. Quan Rỗng: kết thúc ngay. Thua: hết 90 giây, quái biến mất, không thưởng. Sang đợt: hủy + dọn quái. Gục ngã: theo luật lượt |
| Thưởng × bậc | Tiền và Linh Hồn × (1 + 0,25 × bậc), làm tròn; **tỉ lệ rơi trang bị/Phôi không nhân** |

**Kiểm tra khai thác (H5) còn lại, chưa chặn vì là logic chiến đấu/kỹ năng Final:**
- Liên kích tăng khi đánh trúng quái Dị Sự (trong `hit()`), mỗi 20 liên kích +1,5 Nộ. Đánh 6 quái trong ≤ 90 giây nên lượng Nộ rất nhỏ.
- Nội tại kỹ năng khi hạ quái vẫn chạy: Trảm Yêu P1 (hồi 3% + tốc đánh), Bạch Cốt P4 (nổ xương). Không sửa vì là kỹ năng Final.
- Đòn đánh trúng quái vẫn kích hiệu ứng trên đòn (hút máu, ấn, đặc hiệu trang bị) như mọi quái.

**Thử:** mở game bằng link có `?disu=huyetquan` (ví dụ `https://zhijiang910-ops.github.io/KhuTaDietMa/?disu=huyetquan`), vào Lịch Luyện; sau 5 giây trận Huyết Quan xuất hiện một lần, theo mũi tên đỏ. Ngoài link này **Huyết Quan không tự xuất hiện** (`impl:0`) cho tới khi duyệt H10.

**Test:** `cong_cu/claude/test30/disu_huyetquan.js <ra> [WxH]` (18 bước): khóa theo HP (100%, 60%), bấm nút khóa không có tác dụng, Bỏ đi, hiến 2 bậc khi có khiên (−40% HP, khiên 500 và Nộ 37 giữ nguyên), Quan Rỗng, Hồn Quan (5 quái `_di`, H5 so trước/sau), Thi Biến (×1,6, Tinh Anh, độc, +55 tiền), Châu Báu bậc 3 (+172 tiền, +4 Linh Hồn, HP còn 40%), hết 90 giây, sang đợt, không tự xuất hiện trong 2000 lần tung. Đạt 18/18 ở 8 cỡ màn, 0 lỗi trang. Hộp 5 lựa chọn xếp lưới 2 cột, vừa khung ở 550×278 và 811×260 (đã mở ảnh).

### 14.4 Nguyên văn H6, H7, H9, H10 (chờ duyệt) + đính chính
- **H6** · Tải lại checkpoint giữa ải: Dị Sự đang dở bị mất, nhưng bộ đếm giới hạn vẫn giữ (không gặp lại cùng Dị Sự đó trong lượt) · Hiện trạng: Đã làm (`cp.di`) · Đề xuất: Giữ, chống tải lại để quay kết quả cược
- **H7** · Kết quả cược cố định theo hạt giống (lượt + ải + số lần gặp) · Hiện trạng: Chưa làm · Đề xuất: Có, cùng lý do H6
- **H9** · Thưởng tiền là tiền trận `G.coins` (mất theo luật khi gục ngã), Linh Hồn cộng thẳng vào kho (giữ cả khi gục) · Hiện trạng: Đã làm trong `evGrant` · Đề xuất: Giữ như kẻ cướp/rương hiện tại
- **H10** · Huyết Quan có xuất hiện cả ở 3 map Lịch Luyện, ải 2–5, cấp ≥8, tối đa 2 lần/lượt · Hiện trạng: Dữ liệu đã có (`DISU_DEFS.huyetquan`) · Đề xuất: Giữ

**Đính chính H6 (tao ghi sai lần trước):** `cp.di` chỉ được ghi khi checkpoint được lưu, mà checkpoint chỉ lưu ở **đầu ải, lúc nghỉ giữa ải và trước Boss**. Một Dị Sự gặp **giữa ải** chưa nằm trong bản lưu gần nhất. Vì vậy hiện nay: tải lại giữa ải ⇒ bộ đếm quay về lúc đầu ải ⇒ cơ hội có thể tung ra Dị Sự đó lần nữa, và kết quả Huyết Quan có thể quay lại (vì chưa có hạt giống H7). Muốn đúng như mô tả H6 thì phải ghi bộ đếm ngay khi Dị Sự xuất hiện, ngoài checkpoint (ví dụ một khóa riêng trong `save` gắn với lượt hiện tại). Việc này cần duyệt cùng H6/H7.

## 15. H6/H7/H9/H10 đã làm + nghiệm thu (06/12)
- **H6** · `save.disu = {seen, run:{id,n,w,seen}, cur:{id,rid,dk,sw,n,seed,st,q,k,out}, paid:{}}` lưu NGAY khi Dị Sự xuất hiện (`diStart`), không theo checkpoint. Mã lượt `G.rid` tạo ở `newRun` (`diRunNew`), lưu `cp.rid`. `resumeCP` → `diResume`: lấy bộ đếm từ `save.disu.run`, phiên dở thành `lost` (không hoàn lượt, không cược lại), cộng lại tiền thưởng đã phát sau mốc checkpoint đúng một lần. Checkpoint cũ không có `rid`: tạo mã mới, lấy bộ đếm từ `cp.di`. Không lưu trạng thái chiến đấu.
- **H7** · `diRand(e)` = `diRandAt(seed, q)`; `seed = diHash(mã lượt | ải | số lần gặp)`, chỉ số rút `q` lưu trong phiên; tách hoàn toàn khỏi `Math.random`. `hqOpen` rút kết quả và ghi phiên (`st`,`k`,`out`) + lưu TRƯỚC khi trừ HP; phiên không còn `omen` thì từ chối mở lại.
- **H9** · `evGrant(rw,e)`: kiểm `paid[id]` → phát → ghi `paid[id]` + `st:'done'` → lưu một lần (Phôi gọi `gainBook(...,false)`). Rơi đồ/Phôi dùng RNG riêng của phiên.
- **H10** · `huyetquan.impl:1`: 3 map Lịch Luyện, ải 2–5, cấp trận ≥8, tối đa 2/lượt (giữ qua tải lại).
- Trạng thái phiên: `omen · bet · fight · done · fail · skip · gone · lost`.
- **Nghiệm thu** `cong_cu/claude/test30/disu_reload.js` 18/18 (852×393): tải lại trước hiến tế, sau hiến tế, khi đánh Huyết Trì Ác Quỷ, ngay sau nhận thưởng (2 lần + qua checkpoint mới); không vượt 2 Huyết Quan/lượt; kết quả cố định theo seed; không nhân đôi tiền/Linh Hồn/đồ/Phôi; checkpoint cũ chạy được; điều kiện xuất hiện. Hồi quy: `disu_huyetquan.js`, `disu_engine.js` đạt, `stat_s0.js` (P0) ĐẠT; 0 lỗi trang.
- **Lưu ý:** tải lại sau khi hiến tế thì HP trở về mức checkpoint (checkpoint vốn lưu HP), nhưng phiên đã mất nên không cược lại được.

## 16. Nghiệm thu Huyết Quan + 4 Dị Sự còn lại (07/12)
- Huyết Quan nghiệm thu (18/18). Chủ game chấp nhận: tải lại khi Dị Sự CHƯA xong thì HP về như đầu ải (mỗi ải vốn hồi đầy máu ở `startWave`), không hoàn lượt, không cược lại.
- **Chặn exploit đã nhận thưởng mà được hoàn HP/tiền:** chi phí (`inst.costC` tiền trận, `inst.hpF` HP theo % tối đa) gắn vào lần phát thưởng kế tiếp (`paid[...].costC/hpF`). `diResume` cộng lại tiền thưởng TRỪ tiền đã trả; `diHpDebt()` (gọi SAU `startWave`/`openBreak` trong `resumeCP`) trừ lại HP đã hiến. Không đổi hệ checkpoint.
- **4 Dị Sự bật (`impl:1`), cùng Engine + phiên H6/H7/H9:** điều kiện xuất hiện, phần thưởng = mục 3 và 6 (baseline TẠM).
  - Quỷ Tân Nương (`escort`): kiệu `Dp_ht_xe` máu 150%, đi 60 px/s khi người chơi trong 220 px, 3 đợt phục kích; kiệu vỡ hoặc xa >450 px quá 8 s → Quỷ Tân Nương (Tinh Anh `cuongthi2` máu ×2,2) + Oán Hỉ; Từ chối = Oán Hỉ 45 s; Đốt kiệu = 15% tiền, 6 Cương Thi Hỉ Phục. Thắng rước: Hỉ Khí 90 s.
  - Âm Binh Mượn Đường (`evade`): hành lang cao 140 px, cảnh báo 2 s, đoàn 10 âm binh (hình nộm `drawEnemy`, không AI) đi 14 s; chạm ≤1 → thắng + Âm Phù 60 s; ≥2 → 6 âm binh truy kích 25 s, không thưởng. Chặn = 12 âm binh + Quỷ Tướng. Dâng lễ = 10% tiền.
  - Quỷ Đả Tường (`maze`, không NPC, điềm báo là vệt sương): vòng sương 520 px giữ người chơi bên trong; 3 cột `Dp_cotden` số mờ, chỉ tính khi BƯỚC VÀO cột, sai thì về cột 1, xáo số, sinh 3 quái, khựng 1 s. Thắp nến = 1 bình thuốc (không có thì 12% tiền), số hiện rõ, thưởng nửa. Phá sương = 25 quái / 40 s. Hết giờ: Mê Hồn 30 s.
  - Quỷ Thị (`trade`, chỉ khi có ≥2 Linh Hồn hoặc đồ chưa mặc): bày 3/5 sạp theo seed, mỗi sạp đổi một lần (khóa phát thưởng theo sạp `id:sN`), không có giờ chơi (hộp thoại tạm dừng trận).
- **Dị Khí** (`DIK`, `diMod`, `G.diMods`, hiện trong hàng biểu tượng cạnh chân dung): Oán Hỉ +15% sát thương nhận (1 dòng trong `hurtPlayer`), Mê Hồn −20% / Âm Phù +10% tốc chạy (`diSpdMul`), Hỉ Khí hồi 1,5% sinh lực mỗi 5 s, Quỷ Lộc +15% Đồng Tệ (`coinDrop`). Chưa làm: +12 May mắn của Hỉ Khí (đụng chỉ số P0).
- Test `cong_cu/claude/test30/disu_all.js` 24/24 (2 lần liên tiếp), hộp Quỷ Thị vừa khung ở 550×278, 811×260.

## 17. Xuất hiện 2 lớp, thưởng chính, hook Dị Sự Lục (07/12)
- **Lớp 1 (điều kiện tự nhiên):** `diPick` như cũ (map, ải, cấp, `cond`).
- **Lớp 2 (hạn mức theo chặng):** `save.disu.deck={k,p,used,ps,cl,clr}`. Mỗi ải THẬT SỰ vượt (hook đầu `finishWave`, mỗi ải của một lượt đếm 1 lần) cộng `p`; đủ `DISU_CFG.span`=5 ải là sang chặng mới (`k++`, `used=0`). Chặng có Dị Sự hay không cố định bằng `diRandAt(diHash(ps|k))<runP` (0,24), `ps` sinh một lần cho mỗi save. Đã gặp thì `used=1` tới hết chặng. Thoát/vào lại không đổi chặng nên không quay lại được điều kiện; không giới hạn theo ngày. Khi chặng đủ điều kiện, mỗi cơ hội 60% ra Dị Sự (`roll.disu`). `perRun`=1.
- **Đo (mô phỏng 3000 lượt × 5 ải, map Hoang Thôn, cấp 12):** 1 cơ hội/ải: 23,2%; 2–3 cơ hội/ải: 24,7% lượt có Dị Sự; tối đa 1/lượt.
- **Thưởng chính** (`DISU_CFG.loot`, TẠM): kết quả tốt (`g:'big'`) 45% đồ độc quyền Huyền+ (`it.excl=mã`, tên `異 …`), 2–3 Huyền Thiết, 50% Băng Tâm Liên, 35% Phôi Bí Tịch; vừa (`mid`) 20%/1–2/15%/15%; kém (`small`) 1 Huyền Thiết, 5% Phôi. Tiền, Linh Hồn, thuốc, Dị Khí giữ là thưởng phụ. Đồ độc quyền hiện chỉ là đồ thường gắn nhãn; chỉ số/hiệu ứng riêng chờ thiết kế.
- **Hiệu suất farm:** tối đa 1 Dị Sự trên ~4 lượt 5 ải và không quay lại được, nên giá trị Dị Sự luôn là phần phụ của lượt Lịch Luyện (chưa so số với Raid vì chưa cân bằng).
- **Hỉ Khí +12 May mắn:** CHƯA làm, chờ P0 xong (Hỉ Khí hiện chỉ hồi máu).
- **Hook Dị Sự Lục (Vạn Tượng Lục, prompt 19):** `save.disu.lib[mã]={found,seen,done,fail,rew:{c,soul,gear,excl,book,thiet,hiem}}`, gọi từ `diStart`/`evGrant`/`evWin`/`evFail`/Quỷ Thị rời chợ; nghe qua `window.DISU_HOOKS` (mảng hàm) hoặc sự kiện `window` 'disu'.
- **Idempotent:** trừ lại HP/tiền chỉ tính khoản đã trả sau `cp.saved` của chính lượt; sang checkpoint ải mới thì không áp nữa; tải lại 2 lần như nhau.
- Test: `cong_cu/claude/test30/disu_spawn.js` (7 mục); `disu_all.js` chạy 4 cỡ điện thoại (550×278, 811×260, 852×393, 956×440).

## 18. Điều kiện kích hoạt tự nhiên + truy lỗi (07/12, sau baseline Alpha mục 17)
- **Giữ nguyên lớp chặng:** 5 ải vượt thật, 24% theo hạt giống save, chống thoát vào lại, tối đa 1 Dị Sự/chặng (`diDeck/diElig/diDeckClear`).
- **Điều kiện đặc trưng (`DISU_DEFS[mã].trig` + chú thích `why`)**, đo bằng `diTrack` theo ải (reset khi đổi ải hoặc lượt), không hiện mục tiêu, không phải nhiệm vụ:
  - Huyết Quan: đã hạ ≥20 quái trong ải (máu đổ đủ nhiều).
  - Quỷ Tân Nương: 4 giây không còn quái nào trong 280 px (lặng sóng).
  - Âm Binh Mượn Đường: ≥10 quái cùng lúc trên sân (âm khí dày).
  - Quỷ Đả Tường: đã đi quãng ≥6000 px trong ải (lạc bước).
  - Quỷ Thị: mang ≥120 tiền và 2 giây không còn quái trong 280 px.
  - Map/ải/cấp/`cond` vẫn chỉ là điều kiện đủ tư cách.
- **Luồng:** `evTick → diDueTick(dt)` (mỗi khung, sau `minT` 15 giây của ải) → `diSpawnTry(T)`. Dị Sự KHÔNG còn tung trong `evRoll` (chỉ còn Thương Nhân 20%, Kẻ Cướp 18%).
- **Dự phòng giữ tỉ lệ:** ở 2 ải cuối của chặng, ải đã kéo dài `dueMax` 75 giây mà chưa điều kiện nào chạm thì xuất hiện theo điều kiện đủ tư cách.
- **Hiệu chỉnh** (mô phỏng 2000 lượt × 3 lối đánh, `disu_spawn.js` mục 2): tổng 23,6% / 24,0% / 24,7%, tối đa 1.
  - Lối đánh quyết định Dị Sự nào hay gặp: đánh thưa nghiêng Quỷ Thị, đánh đông nghiêng Huyết Quan.
- **Âm Binh +150 thay vì +126 (truy nguyên, KHÔNG phải lỗi game):** ledger `save.disu.paid` ghi đúng 126.
  - Phần +24 là nhiệm vụ ẩn "Không trúng đòn" (`QDEF nohit`, thưởng 18+6×chặng = 24) hoàn thành trong lúc đo, vì test bật bất tử (`P.inv=1`).
  - Đã tái hiện có chủ đích bằng cách ép nhiệm vụ này: 150 = 126 + 24.
  - Test nay tắt nhiệm vụ (`G.qs=[]`) và đối chiếu ledger.
  - Ghi chú: khung nhiệm vụ đang ẩn trên HUD (30/11) nhưng vẫn cộng tiền.
- **Quỷ Đả Tường, cột dưới chân:**
  - Lỗi: chạm sai thì xáo số, cột người chơi đang đứng có thể thành cột 1. Cột chỉ kích khi bước VÀO, nên người chơi đứng yên không thấy gì xảy ra.
  - Sửa: `dtShuffle(e,L,av)` không cho cột đang đứng thành cột 1. Người chơi luôn phải bước sang cột khác, và cột cũ kích lại bình thường sau khi bước ra.
  - Cột ban đầu cách tâm ≥180 px nên không sinh dưới chân.
- **Dị Sự Lục:**
  - Màn Vạn Tượng Lục chưa có trong code, nên chưa dựng màn hình.
  - Đã thêm hợp đồng đọc `diLibView()`: 5 mục cố định; mục chưa gặp ẩn tên/điều kiện; gồm số lần gặp/thắng/thua và thưởng cộng dồn.
  - Màn hình sau này đọc hàm này và nghe `DISU_HOOKS` hoặc sự kiện `'disu'`.
- **Không đổi:**
  - Đồ độc quyền giữ baseline (tiền tố 異, chưa chỉ số riêng).
  - Hỉ Khí +12 May mắn chờ P0.
  - Không thêm Dị Sự, không cân bằng chính thức.

## 19. Nghiệm thu kỹ thuật mục 18 · Prompt 14 HOÀN THÀNH KỸ THUẬT (07/12)
- **Chốt:** 24% theo save, tối đa 1 Dị Sự mỗi chặng 5 ải, không reroll khi thoát vào lại, không giới hạn ngày; điều kiện tự nhiên, không hiện nhiệm vụ; ngưỡng (`minT` 15, `dueMax` 75, `afkT` 5, `quietR` 280, ngưỡng `trig` từng Dị Sự) là config TẠM trong `DISU_CFG`/`DISU_DEFS`, cân bằng ở Alpha.
- **Fallback 75 giây** chỉ chạy khi chặng đã trúng 24% (`diSpawnTry` kiểm `diElig` trước), đồng hồ `T.t` chỉ tăng khi đang chơi: Tạm dừng/menu đã dừng vòng cập nhật; thêm AFK = đứng yên và không hạ quái quá 5 giây thì không tính (`diTrack`, `T.idle`).
- **Đả Tường** đo quãng đường bằng tọa độ thế giới (`P.x/P.y`), bỏ bước nhảy >300 px (dịch chuyển).
- **Chọn ổn định, cân phân bố** (`diDesig`): mỗi chặng chọn trước 1 Dị Sự theo trọng số `w` từ hạt giống save + chặng; ải không đủ tư cách cho nó thì chọn trong danh sách của ải (hạt giống thêm ải + map). Danh sách xếp theo mã nên không phụ thuộc thứ tự code; chỉ điều kiện của Dị Sự định sẵn mới gọi nó ra, nên nhiều điều kiện cùng đạt không đổi kết quả.
- **Phân bố mô phỏng** (2000 lượt × 3 lối đánh): tổng 23,0 / 23,8 / 24,3%, đủ 5 loại, loại nhiều nhất ≤30% (trước khi định sẵn: tới 42%). Âm Binh ít nhất khi đánh thưa (cần ải ≥3 và ≥10 quái).
- **Giữ nguyên:** thưởng độc quyền, Hỉ Khí (chờ P0), sửa Âm Binh/Đả Tường, API `diLibView()` + `DISU_HOOKS` cho Prompt 19.
- **Hồi quy:** `disu_spawn` 11/11 (852×393, 550×278), `disu_all` 25/25 (852×393, 550×278), `disu_huyetquan` 19/19 (811×260), `disu_reload` 18/18 (956×440), `disu_engine` 18/18.
