# QA · Mao Sơn Q East V2.8 (15/12) — REVIEW, chưa FINAL LOCKED

Nguồn: `KTDM_MAOSON_Q_EAST_V2_8_CLAUDE_HANDOVER_FINAL.zip` (bản chép: `nguon/master_amgioi/q_east_v28/`). Đối chiếu bằng headless Chromium phần mềm (KHÔNG đại diện iPhone/GPU thật).

## Đã tích hợp
- `game/assets_v2/q_nkq/q_east_v28.webp` = spritesheet 1280×256 lossless (khớp từng pixel 5 PNG nguồn). Không sửa Master/Idle/Run/ABC.
- `game/dev/hm318.js`: 5 khung Q 90/100/130/110/110 = 540 ms rồi trả Idle/Run ngay; kiếm lưng ẩn từ lúc tung Q tới khi kiếm chính về ổ lưng.
- `game/dev/q_nkq.js`: timeline kiếm tách khỏi nhân vật; hiện 67,5→235 ms trong pháp trận; phóng 340 ms (+34/34/28/28 ms so le theo số kiếm); pháp trận tâm (104,−68), scale 1,0/1,1/1,2/1,3/1,4; thu hồi Bézier cao qua đỉnh đầu, bám động P + ổ lưng; không sát thương, không impact khi thu hồi; alpha impact giới hạn 1/0,75/0,64/0,52/0,46.
- Nhân vật vẽ Nearest Neighbor, tọa độ pixel màn hình nguyên (áp cho cả bake Idle/Run/ATK của Huyền Mặc; `?hmnn=0` tắt để đối chiếu). Quái, map, HUD, VFX không đổi.
- Số kiếm: `?qn=1..5` (mặc định 1, như trước). KHÔNG tự gắn số kiếm vào Thẻ Tu Luyện (xem Quyết định chờ duyệt).

## Kết quả kiểm
| Hạng mục | Kết quả |
|---|---|
| Idle→Q→Idle | q0..q4 đúng 90/100/130/110/110, idle:0 tại 540 ms (`test30/q28_shot.js`) |
| Run→Q→Run | Q-frame suốt 540 ms dù đang chạy, run:0 ngay sau, `moving=1` xuyên suốt |
| Di chuyển khi thu hồi | chạy qua toàn bộ thu hồi; kiếm đích tới ổ lưng lệch ≤0,6 px (idle 1: −24,5/−90,2 vs −24,5/−90,7; run 4: −22,6/−81,4 vs −22,7/−82,0) |
| 5 cấp số kiếm | `ring_scale_1_5_kiem_runtime.png`: pháp trận 100→140% đúng; offset kiếm theo bảng config |
| Impact đúng lúc mũi chạm | tip−quái ≤13 px (1 khung sim 60 Hz; kiếm đầu bay ~45 px/khung); chỉ ở chặng đi (tF ≤125 ms < 235) |
| Không sát thương khi thu hồi | tổng sát thương không đổi sau 600 ms; 0 impact event ở thu hồi |
| Kiếm không xuyên đầu/tóc/tay/thân | `test30/q28_clip.py`: mặt nạ alpha khung hiện tại × mặt nạ kiếm: 0 px chồng ở 84 mẫu (N=1, N=5, cả khi đang chạy); mẫu đối chứng cố ý đè cho 289 px → test có hiệu lực. Từ 62% thu hồi kiếm chính chuyển sang lớp sau nhân vật (hòa vào ổ lưng); kiếm phụ tan trước đó |
| Màu/viền trắng/anchor/sắc nét | bake NN: alpha chỉ 0/255 (0 pixel nửa trong suốt), 24 màu Q ⊆ 25 màu Huyền Mặc (không màu mới → không viền sáng); đáy bbox y=236 cả Q và Idle (cùng neo 129,235) |
| FPS/frame time/heap (10 s, spam Q mỗi 0,7 s, 5 cọc) | trước→sau fps: 956×440 50,1→56,0 (N1), 52,2→47,9 (N5); 852×393 59,3→56,5, 55,5→53,8; 550×278 59,9→60, 59,8→59,8. Heap 12,7–14,3→12,7–15,2 MB. Chênh lệch nằm trong nhiễu (khung 2 mức 16,7/33,3 ms, p95/p99 giống nhau); không thấy hồi quy rõ. Chưa đo GPU/iPhone |
| Viewport | 956×440, 852×393, 550×278: 0 lỗi trang; `sect_smoke maoson` 0 lỗi, 0 ảnh tải muộn |

## Ảnh hưởng gameplay của mốc phóng mới (đo `test30/q28_gp.js`, 5 cọc, trước = HEAD)
- Sát thương đầu tiên: 633 ms → 367 ms sau khi bấm (sớm hơn ~266 ms: 245 ms mốc phóng + khác biệt xuất phát). Thời gian hồi, MP, tầm, hitbox, sát thương mỗi nhát: KHÔNG đổi; chỉ thời điểm.
- Tổng sát thương mỗi lần: N1 65→63, N3 145→147, N5 184→160. N5 giảm ~13% vì bảng offset ngang/dọc của config thay hằng cũ (kiếm ngoài cùng ±38 px đứng ở rìa vùng trúng, không phải do đổi hitbox). Hit-set N1/N3 gần như không đổi.
- Mục tiêu tự bước vào làn sau 245 ms đầu sẽ ít bị trúng hơn (kiếm lấy mẫu mục tiêu lúc phóng, như cũ).
- Nhân vật KHÔNG bị khóa di chuyển khi Q (như trước), nên khi đang chạy chân trượt trên tư thế Q 540 ms.

## Quyết định chờ chủ game
1. Gắn số kiếm (1–5) vào Thẻ Tu Luyện của Q? Hiện mỗi kiếm gây full sát thương, N=5 = 5× tổng sát thương → phải chốt cân bằng trước (hoặc chia sát thương theo số kiếm).
2. Nearest Neighbor đang áp cho cả Idle/Run/ATK của nhân vật (đồng bộ với Q); nếu chỉ muốn Q thì tách.
3. Khóa di chuyển 540 ms khi Q? (spec "trả điều khiển tại 540 ms": đang hiểu là trạng thái hoạt hình).
4. Kiếm Đào Mộc vẫn vẽ làm mịn khi xoay (chưa NN).

## Video runtime
`nguon/tham_chieu/q_east_v28/*.mp4` (30 fps thời gian game, đồng hồ ảo): idle N1 956×440, run N3 852×393, idle N5 550×278, idle N5 852×393 chậm 1/4.
