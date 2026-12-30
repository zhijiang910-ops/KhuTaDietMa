# Remake 2.0 · CHANGELOG
Nhánh `remake-2.0`, gốc main `6418e6f`. `main` không bị đụng. Backlog duy nhất: `BACKLOG.md`.

## 30/12 · Chưởng trời X: vết tay hổ cháy dưới đất · chờ chủ game duyệt
- `T6_vet_dat_x_gpt.png` đóng gói bằng `dong_goi_vet.py` ra `vfx_x_dat.webp`; `PM8.scar` vẽ 4 khung nguội dần (0,48 tới 2,12 giây) ở lớp nền, thay hố và vòng sóng cũ. Đầu ngón trùng bàn tay. Không đổi sát thương. unit 20/20, P0 14/14, parity quyen_kit lệch 0.

## 30/12 · Chưởng trời X đầu hổ + dàn cảnh, quái Xác Đeo Chuông · chờ chủ game duyệt
- X dùng `T5_chuong_x3_ho_gpt.png` (đầu hổ + hào quang huy hiệu phái, theo luật 8). `pmXNen`: nền tối dần 0,26 giây, lóe sáng lúc chạm đất 0,48 giây; `pmXTan`: tàn lửa bốc lên sau đó. Không đổi thời điểm, tầm, sát thương.
- Xác Đeo Chuông thay hình Tiểu Cương Thi (`cuongthi`): giơ chuông lúc tụ đòn, nện lúc ra đòn, gục 2 khung. Khung nguồn 5, 6 bị đổi chuông sang tay sau nên không dùng.
- Quái mới có viền sáng mảnh. unit 20/20, P0 14/14, parity quyen_kit lệch 0. Chưa thử iPhone thật.

## 30/12 · Bỏ vòng vàng Hổ Khiếu (chủ game: chướng mắt)
- Phục Ma nam: `tc_auto_roar` không còn vẽ, thay bằng bụi thấp và vài tàn lửa (`pmgam`, 1/3 giây). Sát thương, tầm, kéo quái giữ nguyên. unit 20/20, P0 14/14, parity quyen_kit lệch 0.

## 30/12 · Quái mới đầu tiên (Vại Ma) và ánh nến quanh Phục Ma · chờ chủ game duyệt
- `game/view/quai_moi.js`: Vại Ma 12 khung thay hình Ma Trơi (`hoa`), không đổi chỉ số hay cách đánh. `?quaicu=1` xem hình cũ. Đóng gói `dong_goi_quai.py`.
- `anhNen`: vũng sáng ấm lập lòe dưới chân nhân vật, tắt khi Giảm hiệu ứng, `?nen=0` để so.
- Kiểm: unit 20/20, P0 14/14, parity quyen_kit lệch 0, 0 lỗi trang. Vụ nổ khi lao trúng vẫn là lửa cam chung, chưa đổi xanh.

## 30/12 · Luyện Công trên điện thoại: thấy được nhân vật
- Nguyên nhân "vào game không thấy nhân vật": bảng nút che nửa người, vòng ấn của các cọc đứng sát chồng kín mặt. Nay bảng tự thu gọn lần đầu ở màn thấp; ấn nằm ngay chỗ thân trên nhân vật thì mờ còn 12%.
- Đã chạy bằng WebKitGTK (cùng họ nhân Safari): nhân vật hiện, 0 lỗi. Chưa thử iPhone thật.

## 30/12 · Phục Ma: không còn cảnh mất nhân vật
- Chưởng X: vẽ lại người trước bàn tay (`S.last`), không bị che lúc tay chạm đất.
- Ảnh nhân vật tải lỗi: thử lại 3 lần; quá 2,5 giây hoặc lỗi hẳn thì tạm dùng hình cũ, không để trống. Đã thử 3 kiểu mạng xấu (lỗi 2 lần, lỗi hẳn, treo).
- Kiểm: unit 20/20, P0 14/14, parity quyen_kit lệch 0. Chưa thử iPhone thật.

## 30/12 · Phục Ma: chưởng trời X bàn tay mới · WIP, đĩa bát quái trên tay là hình tạm
- `T5_chuong_x2_gpt.png` đóng gói bằng `dong_goi_x.py` ra `vfx_x.webp` (kim loại tối giữ đặc). `PM8.palm`: hiện trên cao, giáng, chạm đúng 0,48 giây như cũ, đè, vỡ tàn lửa. Bỏ cột lửa cũ với Phục Ma nam.
- Quái đứng sát: dời hình tay và hố ra xa người tối đa 62 px (`PM8.palmDx`), vùng sát thương giữ nguyên.
- Kiểm: unit 20/20, P0 14/14, parity quyen_kit lệch 0. Quay: `quay_game.js <ra> x`.

## 30/12 · Link chơi thử Remake 2.0 (không đụng main)
- `https://raw.githack.com/zhijiang910-ops/KhuTaDietMa/remake-2.0/game/index.html?thu=phucma`: chạy thẳng nhánh `remake-2.0`, đẩy commit xong vài phút là có bản mới. Bỏ `?thu=phucma` thì vào bằng hồ sơ thường.
- `?thu=phucma`: hồ sơ thử riêng `ktdm2_thu` (Phục Ma nam, Lv30, vũ khí +6). Đã thử chạy từ thư mục con trên máy chủ cục bộ: 0 file thiếu, 0 lỗi.

## 30/12 · Phục Ma: đòn C cùng tông A, B và có lực hơn · A, B chủ game chốt
- `so_don_c.tong`: hạ độ đậm màu 0,88 xuống khoảng 0,79 (A, B 0,80), bớt đỏ thẫm ở bờm, lõi nóng sáng hơn. Đo lại bằng số trên `vfx_abc.webp`.
- Hổ phóng 0,72 lên 1,16 lần trong 30 ms rồi co về 1, chồm 19 px. Chỉ là hình vẽ, không đổi vùng đánh.

## 30/12 · Phục Ma: hổ đòn C mới, lửa đúng nhịp trúng, nắm đấm trước quái · WIP, chờ chủ game duyệt
- Đòn C dùng `T3_don_c2_gpt.png` (ChatGPT): bờm kéo dọc chân, đớp nổ ở miệng; bỏ tia trúng đòn chung cho cú đá để không có hai chùm nổ.
- Hiệu ứng A, B, C bùng hết cỡ sau 18-28 ms (trước 60-66 ms), trùng lúc quái chớp. Lúc ra đòn, người vẽ sau quái đứng cùng hàng (`PM8.reach`) nên thấy găng, bàn chân.
- Số sát thương mọi phái: lệch sang cạnh đỉnh đầu quái, chỉ dời lúc vẽ (`ox, oy` của `num`) nên không đổi thứ tự số ngẫu nhiên. Vòng ấn trên đầu quái của phái quyền nhỏ còn 72%.
- Còn chờ: đòn A vẽ lại hai vòng dày hơn.

## 30/12 · Phục Ma: sửa đòn C ra hai đầu hổ, hổ nhỏ lại
- Nguyên nhân: lớp hiệu ứng sau người bị nghiêng, co giãn theo dáng đá (`tcPoseXf`), lớp trước người thì không, nên hai lớp lệch nhau. Nay cả hai dùng chung hệ tọa độ (`PM8.base`). Đòn A, B cũng dùng cách vẽ này nên khớp theo.
- Hổ nhỏ đi khoảng 13%, hai lớp không còn vẽ chồng lên nhau. Không đổi sát thương, vùng đánh.
- Kiểm: unit 20/20, P0 14/14, parity quyen_kit lệch 0. Chưa thử iPhone thật.

## Phục Ma đeo găng: 24 khung mới + hiệu ứng đấm A, B (30/12/2026) · WIP, chờ chủ game duyệt trong game
- Thay cả bộ 48 khung cũ bằng 24 khung ChatGPT vẽ từ `master/MASTER_GANG.png` và `BANG_GANG.png`; ảnh gốc `nguon/phuc_ma_v8/bo_gang/` (B3, C1-C8). Đóng gói `cong_cu/claude/phuc_ma/dong_goi_gang.py`; `dong_goi.py` là bản không găng cũ, đừng chạy lại. Atlas 798 KB (trước 1.363 KB).
- `hero_pm.js`: duỗi tay sớm hơn mốc sát thương khoảng 20 ms, giữ 175-190 ms rồi thu. Bỏ `run_start`.
- Hiệu ứng A (hai vòng ôm tay), B (đấm lửa) tả thực: `vfx_ab.webp`, `PM8.vfx`, `PM8.front`; lớp sau vẽ sau người, lớp trước vẽ trên mọi quái. Thay `tc_hpk_a_shock`, `tc_hpk_b_arc` chỉ khi là Phục Ma nam.
- Test: unit 20/20, P0 14/14, parity quyen_kit khớp (sát thương không đổi), 0 lỗi trang. Quay: `quay_game.js <ra> chay|danh|guc`. Chưa thử iPhone/Safari thật.
- A, B nay dùng bản ChatGPT vẽ (`T1_don_a_gpt.png`, `T2_don_b_gpt.png`, 6 khung), thay bản Gemini; so trên cùng cú đấm bằng `so_don_a.py`, `so_don_b.py`. Cache `3012pm20`.
- Quái dùng sprite trúng đòn chỉ phủ trắng 45% (`drawSpr`), áp cho mọi phái; mộc nhân và quái vẽ vector chưa đổi. Bụi lúc chiêu X chạm đất đổi từ đám tròn viền rõ sang bụi mềm tối (`tcdust`).
- C: hổ lửa ChatGPT (`T3_don_c_gpt.png`), chồm tới 16 px, chỉ thay phần hình của `tc_hpk_c_sweep`. Ba đòn chung `vfx_abc.webp` 873 KB, cache `3012pm22`.
- Trúng đòn: `T4_trung_don_gpt.png` đặt giữa thân quái (`PM8.hit`), thay `tc_hit_spark` ở A, B, C của Phục Ma nam. Số "+N" của nhân vật dời lên trên đầu, nhỏ 75%.
- Xem A, B, C bằng hình VFX bản cũ để so: thêm `?vfxcu=1` (`vfx_abc_cu.webp`, chỉ tải khi có tham số). Mặc định vẫn là bản mới, chờ chủ game chọn.
- Còn dùng VFX cũ: Q, F, C1/C2, V, X, vệt lướt.

## Phục Ma: đồng màu mọi khung (30/12/2026)
- `dong_mau.py` (chạy trong `dong_goi.py`) kéo màu 48 khung về khung đứng gốc, tách riêng tóc · áo quần · đỏ · sáng, khớp theo từng mức sáng; ảnh nguồn không đổi. Bản đầu gộp tóc với áo quần rồi lấy trung bình nên số đẹp mà mắt vẫn thấy tóc nâu, chủ game trả lại.
- Lệch lớn nhất (Lab, mức sáng xấu nhất): tóc 10,2 còn 1,8; da/kem/vàng 15 còn 1,6; đỏ 10,1 còn 6,9; vùng sáng nhất của áo quần gần như giữ nguyên (11,7 và 11,4) vì lẫn viền vàng.
- Còn khác CHI TIẾT trang phục do khung thuộc nhiều lô vẽ: khung đá thiếu sọc nâu ở cổ áo; vài khung chạy không thấy lớp vải kem dưới vạt. Chỉ hết khi vẽ lại cả bộ từ một master.

## Phục Ma: khung ChatGPT vẽ, chạy 6 khung + đá + chưởng (30/12/2026)
- 7 khung vẽ mới của chủ game, ảnh gốc `nguon/phuc_ma_v8/chatgpt_30_12/` (dùng bản 2 của mỗi bộ). `khung_chatgpt.py` chỉ tách nền xanh, thu cả hình, đặt vị trí; không cắt ghép.
- `run_6x1` = 2 khung v8 + 4 khung mới (nửa nhịp ngược; khung chân xa chạm đất là `chay_cham_xa.png`). Hai khung đạp `chay_dap_gan.png`, `chay_dap_xa.png` là cặp đối xứng. `kick_v9_5x1` thay 2 khung duỗi chân; `slam_2x1` (giơ tay, đè chưởng) cho chiêu X, trước mượn khung đấm.
- `slam_2x1` nay dùng `chuong_chan_gon.png`: chân mở bằng thế thủ (trước rộng 1,6 lần).
- Vào chiêu X (chủ game chê rối): lấy đà 0,1 s, chân sau đứng yên, chỉ chân trước bước lên; xóa vệt đấm còn sót; hết chiêu rút chân qua khung thu tay. Mốc trúng 0,48 s giữ nguyên.
- Chỉ đổi hình, không đổi sát thương hay nhịp. Unit 20/20, P0 14/14, parity quyen_kit khớp. Clip `phuc_ma_chay_da_chuong.mp4`. CHỜ DUYỆT; chưa thử iPhone thật.

## Phục Ma: gỡ bản chạy 6 khung ghép tay (30/12/2026)
- Chủ game chốt: làm SPRITESHEET, KHÔNG dùng rig xương. `nguon/master_rig` chỉ để tham khảo.
- Bản 6 khung (`1fd010e`) cắt ghép tay, chủ game chê "như dị tật", phạm luật "không ghép, vá frame": đã gỡ, game về 4 khung vẽ gốc v8.
- Đã thay bằng khung vẽ mới, xem mục trên.

## Chỉ còn nhân vật nam (30/12/2026, chủ game chốt)
- Bỏ nút Nam/Nữ ở màn tạo nhân vật và Luyện Công; hồ sơ nữ đã có tự đổi sang nam, tiến độ giữ nguyên; không tải ảnh đại diện nữ. File ảnh nữ còn trong repo, không dùng.

## Tách di chuyển + lướt (R1-8, 30/12/2026)
- `game/core/player.js`: `updPlayer`, `dash`, hướng lướt mặc định; số tốc độ/thời gian gom ở `KT.MOVE`. Không vẽ, không đọc phím: hướng đi vào qua `input()` (một vectơ mỗi bước, dùng lại được cho replay/PvP).
- Sự kiện mới: `player.brake`, `player.step`, `player.wind`, `player.dash`, `player.dash.fly`; hình vẽ ở `view/combat_view.js`.
- Bỏ code chết "giữ Lướt để chém" (`holdT0`, `dashHeld`, nhánh `if(false)`).
- Kiểm: parity 9/9 khớp từng tick (thêm kịch bản `than_giang`), P0 14/14, unit 20/20; so ảnh lướt cũ/mới ở 852×393 (Mao Sơn, Truy Nguyệt). Chưa thử máy thật.
- Bước tiếp: R1-9 chuyển code chiêu từng phái; mốc 2 chờ Q1, Q2.

## Nhân vật Phục Ma v8 cho phái quyền, nam (30/12/2026)
- Sprite sheet 9 động tác thay hình đứng yên. Nguồn: `nguon/phuc_ma_v8/`; đóng gói: `cong_cu/claude/phuc_ma/dong_goi.py` ra `game/assets_v2/phuc_ma/atlas.webp` + `game/view/hero_pm_data.js`.
- `game/view/hero_pm.js` chỉ đọc trạng thái trận để chọn khung, không đổi luật hay chỉ số. `parity.js` khớp từng tick với bản trước. Tắt bằng `?pm8=0`.
- Chân chạm đất: hạ 3 px, bóng tiếp xúc riêng từng bàn chân, bỏ nhấc người khi chạy; bỏ vòng vàng dưới chân nhân vật này.
- Tạm: chạy chỉ có 4 khung, tay chưa đổi bên. Chưa vẽ găng, ngoại hình; nhân vật nữ và ảnh đại diện giữ hình cũ.

## Mốc 0 + Mốc 1 (12/2026)
**Kiến trúc**
- `game/core/base.js`: RNG 4 luồng (combat, ai, loot, event), bus sự kiện (id, tick, giờ, payload), đồng hồ bước cố định 1/60 giây, sổ thưởng.
- `game/core/combat.js`: hit, rawDmg, kill, hurtPlayer, heal, addStatus, later, đạn, vùng đòn, dò mục tiêu. `game/core/ai.js`: AI quái, sinh quái, trùm.
- `game/view/combat_view.js`: nghe sự kiện rồi mới vẽ số, hiệu ứng, âm thanh, rung. Gỡ cả file thì trận vẫn ra y hệt.
- `game/core/registry.js`: ID phái ổn định + bảng chuyển tường minh. `game/core/telemetry.js`: FPS, P95/P99, trễ nhập, số quái, bộ nhớ (`KT.telemetry.report()`, bảng "Đo hiệu năng").

**Lưu game** (`game/core/save_store.js`)
- Hồ sơ mới ở khóa `ktdm2`; không bao giờ ghi vào `tdst`. Lần đầu chép nguyên văn sang `ktdm2_legacy_backup`.
- Chuyển phiên bản chạy 2 lần cho kết quả giống hệt. Hồ sơ hỏng phục hồi từ `ktdm2_prev`. Số NaN lấy lại giá trị tốt gần nhất.
- Cài đặt máy (âm lượng, độ nét: `tdst_set`, `tdst_mute`...) vẫn dùng chung với bản cũ nếu chạy cùng địa chỉ.

**Lỗi P0 đã sửa (đều tái hiện được trên legacy)**
- Bấm Tạm dừng lúc chuyển cảnh: legacy chạy tiếp trận sau menu.
- NaN lọt vào máu, nội lực, máu quái, tổng sát thương.
- Rương ải trả đồ vĩnh viễn lại mỗi lần tải lại mốc (legacy 13/13 lần).

**Thay đổi hành vi có chủ đích** (công thức và hệ số không đổi)
- Mô phỏng 60 bước/giây cố định. Legacy dùng dt biến thiên nên máy 30 Hz và 144 Hz ra trận khác nhau.
- Rương ải: mỗi lượt + ải chỉ trả dược liệu/đồ/phôi một lần. Gục rồi chơi lại ải vẫn nhận xu và hồi máu, không nhận lại đồ.
- Tải lại mốc: bố cục map và kết quả rơi giữ theo seed của lượt, không tung lại được.

## Cách kiểm
```
export NODE_PATH=$(npm root -g)
node cong_cu/claude/remake/unit.js
node cong_cu/claude/remake/p0_core.js                       # thêm <thư mục game legacy> để thấy lỗi gốc
node cong_cu/claude/remake/parity.js <game legacy> game     # so từng tick, mã 1 nếu lệch
```
Test cũ ở `test30/` chạy ở chế độ tương thích của `rec_lib.js` (khóa `tdst`, RNG gộp về `Math.random`, bỏ màn Trấn Tà Lệnh; `KT_TTL=1` để giữ màn đó).
