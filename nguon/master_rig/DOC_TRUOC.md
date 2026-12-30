# Master Rig 2D: mở, kiểm, sửa, dùng lại

Đọc file này trước, rồi `MASTER_RIG_STANDARD.md` ở gốc repo. Đây là **source**, không phải ảnh đã render.

## Mày cần gì thì mở đâu
| Cần | File |
|---|---|
| Skeleton, pivot, constraints, khớp, giới hạn | `vo-sinh/rig.js`; dạng dữ liệu: `du_lieu/rig.json` mục `xuong`, `khop`, `rang_buoc`, `gioi_han_do` |
| Mesh, weights, UV | sinh từ `rig.js` + PNG lúc chạy; dạng dữ liệu đã tính: `rig.json` mục `lop` (`dinh`, `uv`, `tam_giac`, `trong_so`) |
| Draw order, skin, texture | `vo-sinh/data.js`, `skin.js`, `*.png`; `rig.json` mục `thu_tu_ve`, `bo_do` |
| Animation | nguồn sửa được: `vo-sinh/hero.js`; đã tính 60 fps: `rig.json` mục `clip` |
| Render | `vo-sinh/gl.js` (WebGL), `engine.js` (toán xương, lò xo, xuất Spine); hàm `ve()` trong `tools/xuat_nguon.py` là trình dựng Python tối thiểu |
| Spine 4.2 | `spine/vo_sinh.json`, `.atlas.txt`, `.png` |
| Xưởng rig (app) | `xuong-rig-2d/index.html` |
| Ảnh master, lớp gốc | `assets/`, `assets/lop_goc/` |
| QA | `tools/qa_rig.py`, mốc `tools/qa_moc.json` |

## Chạy
```
npm install && pip install -r requirements.txt && playwright install chromium
npm run vosinh                    # http://localhost:8081
python3 tools/qa_rig.py           # phải in SẠCH
npm run export && npm run check
```

## Đọc rig.json
`đỉnh' = tổng(w_i * M_i * đỉnh)`, `M=[a,b,c,d,e,f]`, `x'=a*x+c*y+e`, `y'=b*x+d*y+f`. y hướng xuống. `ma_tran` đi từ bind pose sang dáng nên nhân thẳng, không cần ma trận nghịch đảo. `noi_bo` = [góc radian, x, y, sx, sy]. Mỗi khung có `hien`: lớp nào bật. Vẽ theo `thu_tu_ve`, từ sau ra trước.

IK, giới hạn khớp và lò xo **đã nướng vào `ma_tran`**. Muốn tạo động tác mới thì sửa `hero.js`, không sửa ma trận. File Spine cũng vậy: khóa đã nướng, không có IK constraint sống.

## Chưa thử
Unity, Spine Editor, vũ khí thật, bộ đồ thứ hai. Spine Runtime cần giấy phép riêng của Esoteric nếu đưa vào sản phẩm; `npm run check` chỉ dùng nó để đối chiếu.
