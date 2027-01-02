# Bộ quái Hoang Thôn (Remake 2.0) · bản 2, 31/12
Thứ tự chủ game chốt: (1) quái map 1, (2) thay map, (3) skill Q F C V, (4) icon skill.
Chủ game 31/12: phải có quái tầm xa (1-2 con) và phải giữ quái nhận diện phương Đông (ví dụ cương thi). Đừng thay bằng quái lạ không ai nhận ra.
Vẽ khung bằng Gemini, đóng gói `cong_cu/claude/phuc_ma/dong_goi_quai.py`, khai báo `game/view/quai_moi.js`.

| Vai | Quái | Loại trong code | Dáng đi | Trạng thái |
|---|---|---|---|---|
| Bầy đông, yếu | Người Giấy | `giaynhan` | giật cục | đã vào game |
| Trâu, áp sát | Tiểu Cương Thi | `cuongthi` | NHẢY cà tưng, chỉ tiến khi trên không | đã vào game |
| Húc thẳng, có giáp | Ván Quan Tài | `can` | nhảy nặng | để dành map 2 |
| Đếm ngược rồi nổ | Vại Ma | `hoa` | lắc lư | đã vào game: áp sát 120 px thì đếm 5 giây, nổ bán kính 125, 42 sát thương (TẠM) |
| Bắn xa | Ma Nữ | `manu` | lướt | đã vào game, 12 khung (31/12), đạn bay ngang tay |
| Bắn xa 2, chùm 3 | Đèn Lồng Ma | `denma` | lướt | để dành map 2 |
| Trâu, nện chuông trước mặt | Kẻ Dắt Xác | `datxac` | lê bước | đã vào game, thêm 4 khung đi (31/12) |
| Tinh Anh | một con trong bầy hóa mạnh | `elite` → `taPool` | theo con gốc | đã vào game |
| Thủ Lĩnh | **Thủ Lĩnh Âm Binh** nón lá cầm thương (02/01 chủ game lấy lại) | `tacvuong` | đi bộ | đang chạy 12 khung cũ, 3 đòn thương; mẫu đầu to đã chốt (`THU_LINH_AM_BINH_CHOT.png`, 144 px), chờ 2 tấm khung mới (11b `PROMPT_CON_THIEU.md`) |
| Trùm ải 5 | Huyết Thi Vương (chủ game chốt) | `boss` | | tên đã đổi, hình còn là Ngưu Ma Vương cũ, chờ hình mới |

Dáng đi: khai báo `ET[loại].nhip`, công thức một chỗ ở `KT.nhipDi` (`game/core/ai.js`), dùng chung cho tốc độ và hình (`dangDi` trong `index.html`). Quái mới PHẢI chọn dáng đi; linh hồn thì `luot`.
Khung di chuyển của Cương Thi có tư thế nhảy vẽ sẵn: ráp vào thì chọn khung theo pha `u`, chỉ để code lo độ cao.

Mầm Cây Đội Nón: để dành cho map khác. Địa Ngục Khuyển `toc`: gỡ khỏi map 1 khi đủ bộ.

## Tinh Anh (chủ game 31/12: nâng cấp từ quái trong bầy)
To hơn 1,25 lần, viền đỏ, sát khí đỏ, máu và giáp cỡ Tinh Anh. Khai báo `ET[loại].ta`, luật ở `core/ai.js` (`taNang`, `taChieu`, `taChet`). Mọi số TẠM. Vại Ma không hóa Tinh Anh.
- Cương Thi Trăm Năm: nhảy cao đè xuống chỗ người chơi. Hình Nhân Thế Mạng: chết tách 3 con. Kẻ Dẫn Thi: rung chuông gọi 2 cương thi. Oán Nữ: bắn 3 tia. Đèn Dẫn Hồn: bắn 7 tia. Quan Tài Ngàn Cân: chết thì 2 cương thi chui ra.
- Quái phụ do Tinh Anh sinh ra không tính vào số phải diệt, gần như không rơi đồ.
Quái đã có hình mới thì hình cũ gỡ hẳn khỏi game (đã gỡ Ma Trơi, Quỷ Sai).

## Thang độ ngầu (chủ game 31/12)
Quái thường < Tinh Anh < Thủ Lĩnh (chỉ nhỉnh hơn quái thường một chút, vẫn cùng dáng) << Trùm. Chi tiết hoành tráng nhất, cỡ lớn nhất, màu riêng để dành cho Huyết Thi Vương.
Chiều cao từng con: `cong_cu/claude/phuc_ma/bang_cao.json` (mỗi con một chiều cao riêng).

## 02/01: bậc cương thi (chủ game hỏi vì sao cùng cương thi mà khác nhau)
Chết càng lâu, oán càng nặng thì càng mềm khớp và càng mạnh. **Tiểu Cương Thi** (`cuongthi`): xác dân mới chết, còn bùa trấn che mắt, cứng đờ, chỉ nhảy. **Cương Thi Trăm Năm**: Tinh Anh của nó. **Thi Quan** (`THI_QUAN_CHOT.png`, CẤT để dành, không làm Thủ Lĩnh Hoang Thôn): quan chết lâu năm, bùa đã rách, khớp mềm, bước đi được, gọi lính. **Hung Thi Tướng Quân**: trùm. **Tứ Tổ**: gốc của cả loài. Trong game luôn gọi con lính là Tiểu Cương Thi, không gọi trống "Cương Thi".

## 02/01: đã xóa quái (chủ game)
- **Lính thương pixel cũ** (`can`, `tacdao`): sai art. Map chưa làm lại còn ghi hai khóa này thì sinh Cương Thi thay, luật ở `QUAI_THAY` (`index.html`).
- Thủ Lĩnh Âm Binh nón lá: đã xóa rồi LẤY LẠI cùng ngày (đòn `thuLinhDanh`).
- 21 ảnh `*_am.png` đời 24/11 không còn chỗ gọi. Dị Sự Âm Binh Mượn Đường: Thủ Lĩnh Âm Binh dẫn đoàn Tiểu Cương Thi.

## Tầm đánh từng quái (chủ game 31/12: không áp sát gây rối mắt; ra khỏi tầm thì dí theo)
Khai báo `ET[loại].tam` (khoảng cách ra đòn) và `ET[loại].kc` (khoảng cách gần nhất được đứng), px, số TẠM. Tinh Anh x1,2. Quái mới BẮT BUỘC có `kc`.
| Quái | Ra đòn | Đứng gần nhất |
|---|---|---|
| Người Giấy | 62 | 52 |
| Cương Thi | 70 | 58 |
| Vại Ma | nổ 125 | 60 |
| Kẻ Dắt Xác | nện khi còn 108 | 76 |
| Thủ Lĩnh | 195, lao 340 | 92 |
| Ma Nữ, Đèn Lồng | bắn xa | 105 |
Luật ở `core/ai.js`: `theoHong` (dí tới hai bên hông), `giuKC` (đẩy lùi êm khi quá sát, đứng dưới chân thì trượt sang hông).

## Báo đòn (chủ game 31/12)
Chỉ Thủ Lĩnh, kẻ canh tầng và trùm hiện vùng tấn công đỏ. Quái thường và Tinh Anh không vẽ vùng: đọc đòn qua tư thế lấy đà (Kẻ Dắt Xác giơ chuông, Vại Ma có số đếm trên đầu). Luật ở `hazHien` trong `index.html`.

## Chia quái theo ải (chủ game 31/12: không dồn nhiều loại vào một map)
Map 1 chốt 5 quái thường + Thủ Lĩnh + trùm. Đèn Lồng Ma và Ván Quan Tài để dành map 2 (trùng vai với Ma Nữ và Kẻ Dắt Xác).
| Ải | Quái | Mối lo mới |
|---|---|---|
| 1 | Người Giấy, Cương Thi | làm quen |
| 2 | + Vại Ma | né nổ |
| 3 | Người Giấy, Cương Thi, Ma Nữ | né đạn |
| 4 | Người Giấy, Kẻ Dắt Xác, Vại Ma, Ma Nữ | đánh vùng; hạ 85% thì Thủ Lĩnh ra, phải hạ nó mới xong ải |
| 5 | Huyết Thi Vương + Người Giấy, Cương Thi | trùm |


## 31/12: ráp boss và đồ vật map 1 (số TẠM, chưa cân bằng)
- **Huyết Thi Vương** (`ET.htv`, chỉ map lớn Hoang Thôn): `core/ai.js` `huyetThi`, hình `quai_moi.js` `D.htv`, đóng gói `dong_goi_boss.py`, VFX `vfx_boss.webp` (`dong_goi_vfx_boss.py`). Chiêu: đập đất (tròn 150), cào quét (quạt 235), lao tới cào, phun máu để vũng 7 giây: chậm 35% + huyết độc 2% máu tối đa mỗi giây, ra khỏi vũng còn ngấm 2 giây, đang Lướt thì không dính (chủ game 02/01, số TẠM; kiểm `remake/vung_doc.js`). Vệt cào phóng tới mép vùng trúng 235 px. Còn thiếu: 2 khung chạy chúi cho đòn lao (đang trượt bằng một dáng).
- Còn 70% máu: gầm gọi hai quan tài, mỗi cái hồi 0,8% máu/giây, tổng tối đa 15%, tự mất sau 16 giây. Phá đủ hai cái: boss quỵ 2,2 giây. Còn 40%: cuồng nộ, ra đòn nhanh hơn, đập có thêm vòng ngoài, gọi 6 Cương Thi/Người Giấy.
- Boss không gây sát thương khi chạm người; mọi đòn đều có vùng đỏ báo trước.
- **Đồ đập được** dùng ảnh nguyên/vỡ mới, bỏ vệt sáng, lại gần thì rung. Quan tài đen `quanden` 1-2 cái mỗi ải: 44% trang bị cao hơn một phẩm, 28% gọi Tinh Anh.
- **Đồ trang trí** 12 món `V2_*` thay toàn bộ hình pixel cũ trên map lớn; chân vật là bầu dục nên đâm vào thì trượt vòng qua. Ảnh nguồn nhà cửa chỉ 1152x864 nên nhà đang phóng khoảng 1,7 lần, có bản to hơn thì chạy lại `dong_goi_vat.py`.
- **Chó Đá Giữ Làng** (`ET.choda`, 62 px) vào ải 1, 2, 5: phi tới, ép đất 0,6 giây, vồ 215 px, khựng 0,75 giây rồi chạy vòng. Thuộc nhóm "nhanh" nên chỉ 6-12% quân số.
- Quái mỗi ải: 1 Người Giấy, Cương Thi, Chó Đá · 2 Cương Thi, Chó Đá, Vại Ma · 3 Người Giấy, Cương Thi, Ma Nữ · 4 Người Giấy, Kẻ Dắt Xác, Vại Ma, Ma Nữ, Thủ Lĩnh · 5 boss, Người Giấy, Cương Thi, Chó Đá.
- Boss đủ 20 khung, tấm D (12-15) và E (16-19) đã ráp. Chân mọi khung được khóa một chỗ. **Luật chủ game: chuyển động bằng khung vẽ, không bóp, nghiêng, dịch hình bằng code.**
- Bóng tiếp đất nướng sẵn trong ảnh đồ vật (`dong_goi_vat.py` hàm `bong`). Nền đất mới `V2_dat` (`nen_dat.py`) đã vào map; quanh sào huyệt boss có máu khô thấm đất. Mảng rải nền 12 món đã vào (`dong_goi_mang.py`). HÌNH MAP 1 ĐÃ ĐỦ. Việc kế: chiêu Q F C V của Phục Ma.

## 02/01/2027 · Đổi vai trùm (chủ game chốt)
- Trùm Hoang Thôn đổi tên **Hung Thi Tướng Quân** (Claude đặt, chủ game cho chọn tên "... Tướng Quân"). Bỏ phun máu, thêm **húc** (`huc` trong `huyetThi`): báo 1,05 giây, chạy tới 820 px, 125% công, hất văng chéo sang bên; đâm nhà/cây/mép map thì choáng 1,7 giây. VFX dùng lại hình máu có sẵn (`QM.huc`: luồng máu quanh thân, nứt đất theo bước, nổ khi trúng), không cần vẽ thêm. Kiểm `remake/boss_huc.js`. Đòn còn: đập, cào, lao, húc. Số TẠM.
- Con áo mãng đỏ (`HUYET_THI_VUONG_ao_mang*.png`) = **Huyết Thi Vương**, CẤT LẠI, chưa xếp map, chờ chủ game nghĩ (02/01, không làm Doanh Câu nữa). Đòn phun máu + vũng huyết độc (`G.vung`, `bphun`, `remake/vung_doc.js`) nay thuộc Huyết Thi Vương, trùm map 1 (chủ game chốt 02/01, xem cuối file); mắt đỏ bật khi cuồng nộ. Tứ Tổ Cương Thi là Bí Cảnh mới, làm SAU Hoang Thôn, cả bốn vẽ mới.
- Tứ Tổ (02/01): đủ bốn mẫu ĐÃ CHỐT (`HAU_KHANH`, `HAN_BAT`, `DOANH_CAU`, `TUONG_THAN` + `_CHOT.png`; 240 / 240 / 250 / 260 px). Vẽ khung SAU khi xong Hoang Thôn.

## 02/01/2027 · Đổi vai map 1 theo đề xuất 1 (chủ game đề xuất, Claude phản biện và chọn; CHƯA sửa code)
- **Trùm ải 5 = Huyết Thi Vương** (áo bào đỏ, mẫu ĐÃ KHÓA `net_moi/thi_vuong.png`), **200 px (chủ game chốt)**. Chiêu dự kiến: huyết trảo quét ngang, phun máu; cơ chế: 70% máu gọi hai quan tài, 40% bùa cháy lộ mặt. **Đòn phun máu + vũng huyết độc là của nó (CHỦ GAME CHỐT 02/01)**, dùng lại `G.vung`, VFX `bphun`, kiểm `remake/vung_doc.js`.
- **Thủ lĩnh ải 4 = Hung Thi Tướng Quân**, ~160 px, chỉ thu nhỏ bằng code, KHÔNG vẽ lại (ở 150 mặt chỉ còn 11-12 px nên nâng lại; viền 1,9 px, ảnh `khoa_art/co_map1.png`), hai đòn: ủi vai (đâm vật cản thì choáng), vươn vuốt nện đất có VFX. Khung rút còn 16.
- **Âm Binh Thương** (mẫu Thủ Lĩnh cũ, giữ cờ) = quái thường đâm tầm dài, 112 px tới chóp nón, từ ải 3, dùng lại ở map khác và Địa Ngục (chủ game 02/01).
- Map 2 giữ trùm Huyết Nhục La Hán, không dùng cương thi. Số đều TẠM.
- **Địa trảo** (cắm tay xuống đất, vuốt xương trồi dưới chân người chơi): chủ game BỎ khỏi Thi Vương 02/01, cất cho con khác. Claude gợi ý Hậu Khanh (Tứ Tổ, gọi xác chết dậy), chưa chốt.
- **Cỡ trùm (chủ game 02/01): trùm map ~200 px, trùm Bí Cảnh 240-260 px, không vượt 260.** Tướng Thần 310 xuống 260, Doanh Câu 260 xuống 250.
- **Cuồng nộ 40% (chủ game 02/01, thay ý cũ "bùa chỉ cháy bằng VFX"): tự tay xé bùa, bùa cháy thành tro, từ đó lộ mặt thật tới chết.** Cần: mẫu lộ mặt, 1 tấm xé bùa 4 khung, 4 tấm khung sửa mặt từ tấm cũ (atlas thứ hai). Khung gầm bùa bay (4.2) không còn dùng cho cuồng nộ.
- **Rà đầu cả bộ 02/01 (`khoa_art/so_dau_ca_bo.png`):** chỉ Âm Binh Thương và Người Giấy phải sửa mẫu. Tứ Tổ trong ảnh đó bị thu nhỏ SAI vì tính cả cờ, bia; 240-260 là chiều cao người. Đo lại khi vẽ theo nét mới, đầu đích 24-30%.
- Cỡ đổi 02/01 (chủ game thấy đầu lệch nhau): Kẻ Dắt Xác 100 xuống 90 (khối đầu cả tóc 42 còn 38), Người Giấy GIỮ 80, sửa mẫu cho thân nhỏ lại còn đầu giữ cỡ (chủ game sửa ý Claude phóng cả con lên 86); main khoảng 32 không kể đuôi tóc. Kẻ Dắt Xác chỉ đổi số.
- **Người Giấy 72 px** (chủ game bắt lỗi logic: 80 px thì mặt 23 px, to hơn mặt ông lính 19 px). Giờ khối đầu 27, mặt 21. Mẫu giữ nguyên, chỉ đổi số.
- **Tiểu Cương Thi 82 xuống 72 px** cùng lý do: đứa trẻ mà khối đầu cả mũ 39, mặt 21-22, to hơn mặt người lớn. Giờ 35 và 19. Chỉ đổi số.
