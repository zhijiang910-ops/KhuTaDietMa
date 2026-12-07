# PROMPT CHATGPT: MASTER NHÂN VẬT CHÍNH (Main A, 108 px) — SHEET ĐỘNG TÁC

Gửi kèm ảnh `nguon/master_nhan_vat/main_a_108px/master_main_a_nam_idle.png` (khung Idle đã duyệt) và `MASTER_KICH_THUOC_TAY_CHAN.md`. Mục tiêu: vẽ TIẾP các khung động tác CÙNG nhân vật, KHÔNG đổi thiết kế.

## PROMPT (dán nguyên)

You are drawing animation frames for the SAME character shown in the attached idle image. Dark-xianxia chibi pixel art. DO NOT redesign: keep exact hair bun, indigo robe with ivory trim, sash, boots, face, proportions, palette.

HARD TECHNICAL RULES (game-engine requirements, violating any = reject):
1. Every frame is its own transparent PNG, canvas exactly 128x128, RGBA, alpha only 0 or 255 (no anti-aliasing, no soft edges, no glow, no shadow, no ground).
2. TRUE 1:1 pixel grid. One drawn pixel = one image pixel. NO 2x2 blocks, no upscaled art, no blur, no dithering noise.
3. Character height 108 px (head top y=10, soles y=117/118). Feet baseline is the SAME y in every frame. Anchor point (66,118) between the feet must not drift; body may lean but the anchor stays.
4. Facing 3/4 right, same camera as the idle. Both hands EMPTY (weapons are separate layers). No effects, no motion lines, no text, no watermark, no background.
5. Max 64 colors total across ALL frames, reuse the idle palette exactly (same hex values for robe, trim, skin, hair, boots, outline). Thin dark outline 1 px like the idle.
6. Same silhouette width budget: body about 38 px wide at rest; poses may extend arms/legs but keep the head the same size (30 px) and never rescale the character between frames.
7. Do not squash or stretch the body between frames. Movement = pose change only.

FRAMES TO DRAW (name -> description):
- idle_01..06: gentle breathing, chest +-1 px, hair/sash sway 1-2 px. Frame 01 = the attached image exactly.
- run_01..08: side-3/4 run cycle, contact/down/pass/up x2 sides, torso leaning 2 px forward, arms swinging opposite to legs, sash trailing back. Feet never go below the baseline.
- atkA_01..07: straight right punch/thrust with empty hand: wind-up (0-1), strike frame 4 = arm fully extended at shoulder height (HIT frame), recover (5-7).
- atkB_01..07: backhand sweep, other arm, hit frame 4 with torso rotated.
- atkC_01..08: heavy overhead-to-low downward slash with empty hands clasped, hit frame 4-5, step forward 6 px at most, recover.
- hit_01..03: flinch backward, head tilts back 3 px, knees bend 2 px.
- death_01..08: stagger, drop to knees, fall backward, final frame lying flat (keep within 128x128, lying body stays above y=118).
- dash_01..04: forward lunge pose, body low and angled, trailing leg extended.

SHEET LAYOUT (also provide): one sheet, cell 128x128, one row per animation in the order above, left-to-right frames, transparent background, plus the individual PNGs. Add a second preview sheet at 4x nearest-neighbour with a 1-px grid and a baseline line at y=118 for QA (preview only, not for the game).

SELF-CHECK BEFORE ANSWERING: overlay all frames of one animation; head size identical, baseline identical, palette identical, no frame wider than 64 px, no blurry or semi-transparent pixel. If any check fails, redraw.

## Ghi chú cho Claude khi nhận ảnh về
- KHÔNG vào game ngay: soi từng khung theo luật 4 (so master, 98–99%), đo bbox, baseline y=117/118, đếm màu, kiểm khối 2×2 (bài học Phán Quan/Mạnh Bà).
- Game hiện dùng sheet 160×128 và con rối 5 tọa độ 104 px (`PUPPET_SPEC`); khung 128 phải đặt lệch dx=16 khi ghép vào atlas 160×128. Chưa có nữ, chưa có 12 bộ giáp: làm Main A nam trước.
- Cần chủ game quyết trước khi dùng: thay con rối hay thay sheet cũ; số khung mỗi động tác có thể đổi theo `animation` hiện có (A 8, B 7, C 10 khung).
