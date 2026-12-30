# Nghiên cứu nguồn mở: rig, animation, VFX (30/12/2026)

Đọc thẳng source, không dựa vào README. Phần nào có chạy thử thì ghi rõ. "Bản triển khai" là rig 2D cậu bé dân làng (thư mục dự án `rig2d`, chưa nằm trong repo này); đường dẫn `vo-sinh/…`, `tools/…` tính từ đó.

## Giấy phép
| Repo (commit đã đọc) | Code | Hình ảnh | Được dùng gì |
|---|---|---|---|
| godotengine/godot-demo-projects `64e8cd6` | MIT | theo repo | Ý tưởng, code có ghi công |
| EsotericSoftware/spine-runtimes `a58210a` | Spine Runtimes License (không phải nguồn mở) | ví dụ: không dùng thương mại | **Chỉ học ý tưởng, tự viết công thức.** Đưa runtime vào game thì phải có giấy phép Spine Editor |
| DragonBones/DragonBonesUnity `45202d3` | MIT theo README và đầu file, **thiếu file LICENSE ở gốc** | không rõ | Chỉ học ý tưởng |
| gdquest-demos/godot-make-pro-2d-games `7290681` | MIT | không dùng | Ý tưởng |
| gdquest-demos/godot-visual-effects `647a8f1` | MIT | CC-BY-NC-SA 4.0 | Không lấy hình |
| kanaworksai-hue/kanaworks-sakuga-vfx `8ffb659` | MIT | KanaWorks_AI VFX Asset License 1.0 (có điều kiện) | Không lấy hiệu ứng khi chưa đọc kỹ điều kiện |
| 0x0funky/agent-sprite-forge | MIT | xem THIRD_PARTY_NOTICES | Công cụ QA |

**Chưa sao chép dòng code hay hình nào** từ các repo trên. Không tìm thêm repo khác: 7 nguồn này đủ cho các lỗi đang có.

## Đã chạy gì
- Godot 4.7: chạy `2d/skeleton`, quay phim, xem nhân vật rơi, đáp đất, đứng, chạy.
- Các repo còn lại **chỉ đọc code và dữ liệu**, chưa chạy demo.

## Kỹ thuật học được
| # | Nguồn (file, hàm) | Kỹ thuật | Bản triển khai | Giới hạn |
|---|---|---|---|---|
| 1 | godot `2d/skeleton/player/player.tscn` | Lưới tay chân chỉ 14-21 đỉnh. Trọng số 1.0 dọc xương, 0.5/0.5 đúng vòng khớp | `gl.js` `CHAINW`, `chainWeights()`: trọng số đặt theo trục xương, không theo khoảng cách | Mảnh ngắn của chibi cần vùng trộn dài hơn, trộn ngắn bị gập lưới |
| 2 | spine-ts `attachments/Attachment.ts computeWorldVertices` | LBS: tổng (v·M_xương)·trọng số, tổng trọng số = 1 | Đã có trong `engine.js`, khớp spine-core dưới 0,4 px | LBS mất thể tích khi gập sâu |
| 3 | dữ liệu spineboy, mix-and-match, hero-pro | Ống chân cứng; tay trộn qua chuỗi xương; áo choàng 4 đốt | Xương nửa góc `shoA/shoB`, xương gối `knA/knB`, vạt áo 3 đốt `skA..skA3` | Vai A gập quá -130° vẫn gãy góc |
| 4 | `IkConstraint.ts apply2` (softness) | Duỗi chậm dần khi gần hết tầm, gối không bật | `hero.js softReach()`, tự viết lại | Chỉ bật khi chân rời đất: chân master vốn duỗi thẳng, làm mềm lúc đứng là lệch bind pose |
| 5 | `PhysicsConstraint.ts update` | Lò xo bước cố định, quán tính, gió, giới hạn góc | `Hero.step` bước 1/240 giây | Phải cho chạy trước rồi mới bake |
| 6 | `Animation.ts CurveTimeline`; DragonBones `ObjectDataParser.cs _SamplingEasingCurve` | Bézier lấy mẫu sẵn thành bảng | Giữ pchip theo từng tham số: không vọt lố, đủ dùng. Không thay | Muốn vọt lố thì phải đặt khóa riêng |
| 7 | `AnimationState.ts applyMixingFrom`; godot AnimationTree xfade 0,1 giây | Hòa dáng khi chuyển clip | Trang chơi thử hòa 0,1 giây | Cắt ngang không hòa thì lệch tới 12,6 px (idle sang run_start) |
| 8 | godot `player.gd` (TimeScale = tốc độ / hằng số) | Khóa chân bằng nhịp chạy theo tốc độ | `stance(u)`: vị trí chân trụ tính thẳng từ tốc độ đất | Đổi tốc độ chạy thì đổi `RUN_V`, đừng chỉ đổi fps |
| 9 | spineboy `run`, `death`, hero `attack` (mốc khóa) | Các phần tới đỉnh lệch nhau; đòn ra nhanh, thu chậm; đầu rơi sau thân | `hit`, `death` mới, đấm theo thứ tự chân, hông, vai, tay | Chỉ học nhịp, dáng tự đặt |
| 10 | DragonBones `Constraint.cs _ComputeB` | IK hai đốt bằng giao hai đường tròn | Trùng cách đang dùng | |
| 11 | make-pro `actors/weapons/sword/Sword.gd` | Cửa sổ nối đòn bằng mốc gọi hàm trong clip; hitbox chỉ mở vài khung | Sự kiện `hit` ở đầu khoảng trúng đòn | Cửa sổ combo để làm khi tích hợp game |
| 12 | agent-sprite-forge `assemble_frames.py loop_seam()` | Sai khác mối lặp chia cho sai khác trung bình giữa hai khung kề | `qa_clip.py` đo mối lặp theo khớp xương | |
| 13 | VFX | Xem `VFX_STANDARD.md` | Chưa sản xuất | |

## Đối chiếu với rig cũ
| Loại | Thành phần | Kết quả |
|---|---|---|
| Thiếu | xương khớp phụ, chuỗi vạt áo, IK mềm, `hit`, `death`, đo tự động | Đã thêm |
| Làm sai | trọng số vạt áo (lưới lật), pha trụ lúc chạy đặt bằng khóa nên trượt, lớp ảnh dính nhầm (nền giữa tay và áo, dây đai trên vạt B) | Đã sửa |
| Giữ nguyên | LBS, pchip, IK hai đốt, lò xo, xuất Spine | Đã khớp với nguồn đối chiếu |
| Chỉnh cho chibi | vùng trộn dài, tay chân ngắn nên bù lực bằng hông và thân, chân master duỗi sẵn | Đã áp dụng |
