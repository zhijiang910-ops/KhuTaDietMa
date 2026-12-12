# SPINE PROTOTYPE · R&D (12/12) — trạng thái: TẠM DỪNG THEO QUYẾT ĐỊNH CHỦ GAME (12/12), CHỈ LƯU THAM KHẢO

> **QUYẾT ĐỊNH CHỦ GAME (12/12): TẠM DỪNG SPINE R&D.** Tiếp tục dùng pipeline HD Pixel Art Sprite Sheet hiện tại. Không mua Spine Editor, không dựng rig, không chuyển renderer, không thay Huyền Mặc V3.18, không sản xuất Master HD Illustration V4. Tài liệu này chỉ lưu để tham khảo tương lai (pipeline B "rig → bake sprite sheet" là hướng nên thử đầu tiên nếu mở lại). Nguồn `spine-vn.pages.dev/?game=heroes_all` chỉ dùng làm tham chiếu kỹ thuật và mỹ thuật VFX khi truy cập được. Mục 6 bên dưới KHÔNG còn là việc chờ xử lý.

Phạm vi: chỉ nghiên cứu và xác minh công cụ. Không sửa renderer, không thay V3.18, không đụng gameplay/HUD/map/VFX, không dựng công cụ rig sơ cấp, không mua bản quyền.

## 1. Giới hạn của lần nghiên cứu này (ghi thật)
- `spine-vn.pages.dev` và `esotericsoftware.com` bị proxy chặn (HTTP 403). Chưa đọc được trang tham chiếu hay tài liệu chính thức trực tuyến. Phần kỹ thuật rig ở mục 4 là kiến thức Spine chung, CHƯA đối chiếu với nguồn tham chiếu. Cần chủ game cho phép hai host này, hoặc gửi tài liệu/ảnh chụp.
- Không có Spine Editor trong môi trường này (phần mềm đóng, cài trên máy người dùng; không có trên npm/apt).
- Không có máy người dùng nối vào phiên, nên chưa thử được Editor.

## 2. Công cụ hiện có (đã kiểm)
| Hạng mục | Kết quả |
|---|---|
| Spine Editor | Không có. Phải cài trên máy chủ game, cần giấy phép |
| Runtime web (npm) | `@esotericsoftware/spine-core` 4.3.13, `spine-canvas`, `spine-webgl`, `spine-pixi-v8`, `spine-player`... đều 4.3.13 |
| Giấy phép runtime | Spine Runtimes License: mỗi người dùng/nhà phát triển tích hợp phải có Spine Editor license riêng; nội dung gói runtime phải kèm giấy phép |
| Chi phí Editor | Chưa xác minh (trang giá bị chặn). Tao nhớ có bản Essential và Professional, Professional mới có mesh/weight/IK đầy đủ; PHẢI kiểm lại giá và gói tại trang chính thức trước khi mua |
| Phiên bản khớp | Runtime 4.3.x đọc dữ liệu xuất từ Editor cùng 4.3.x. Không trộn phiên bản |
| Tính năng core 4.3.13 | Có trong gói: IK, Transform, Path, Physics constraint, Slider, Skin, Animation (deform, draw order, attachment swap), Json/Binary loader |

## 3. Runtime Canvas và game hiện tại
Game dùng Canvas 2D một file. `spine-canvas` 4.3.13:
- Có chế độ `triangleRendering` (tùy chọn) vẽ mesh bằng ánh xạ tam giác affine; mặc định chỉ vẽ vùng (region), nên mesh có weight/deform KHÔNG chạy đúng ở chế độ mặc định.
- Không thấy xử lý Clipping attachment trong `SkeletonRenderer`.
- Vẽ từng tam giác bằng `clip` + `drawImage` (CPU/2D): chậm, dễ lộ khe giữa tam giác và răng cưa. Rủi ro trực tiếp với yêu cầu "không rung/nhấp nháy pixel", "không tụt FPS".
- `spine-webgl` đúng cho mesh nhưng game chưa dùng WebGL (đổi renderer = ngoài phạm vi).

## 4. Kỹ thuật rig cần cho prototype (kiến thức Spine chung, chưa đối chiếu nguồn)
Weighted Mesh, Bone Hierarchy, Vertex Weight, IK (chân), Transform Constraint (tóc, vạt áo phụ), Deform Timeline, Draw Order, Attachment Swap (tay đổi pose, vũ khí), Secondary Motion (physics constraint của 4.x hoặc bone phụ), Weapon Socket (bone riêng + vũ khí là slot độc lập). Lưu ý riêng cho pixel art: mesh biến dạng làm mềm pixel; muốn giữ HD Pixel Art phải bake ở đúng cỡ đích và tắt làm mịn, hoặc chỉ dùng rig bằng xoay xương ít biến dạng.

## 5. So sánh 3 pipeline (dự kiến, CHƯA thử)
- A. Sprite sheet hiện tại: không đổi, an toàn, nhưng mỗi animation vẽ lại.
- B. Spine rig → bake sprite sheet: Editor/runtime chạy ngoài game, game vẫn dùng sheet như hiện nay. Không đổi renderer, không đổi FPS, kiểm được pixel. Phù hợp nhất với ràng buộc hiện tại. Nhược điểm: kích thước sheet, hướng East trước.
- C. Spine runtime trực tiếp: gọn tài nguyên, nhưng cần renderer mới (WebGL) hoặc canvas chậm, ngoài phạm vi, rủi ro FPS/độ nét. Chưa nên.
Đề xuất để chủ game quyết sau prototype: ưu tiên thử B.

## 6. Việc cần để tiếp tục
1. Chủ game xác nhận có/không mua Spine Editor (không tự mua), phiên bản và gói (Professional khuyến nghị vì cần mesh/weight/IK).
2. Cho phép truy cập `spine-vn.pages.dev` và `esotericsoftware.com`, hoặc gửi tài liệu.
3. Bộ Rig-Ready từ Gemini (layer tách, vùng khuất vẽ bù, V3.18 làm chuẩn).
4. Nếu chủ game có Editor: gửi file `.spine` hoặc cho phép chạy trên máy họ.

Thứ tự kiểm định khi có bộ texture: Skeleton + Bind Pose → Mesh + Weight → biến dạng khớp → IK chân → tóc/vạt áo → Idle → Run → Attack A → Cast Q.
