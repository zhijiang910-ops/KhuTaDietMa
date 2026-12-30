# Quy chuẩn Master Rig

Bắt buộc cho mọi nhân vật, trang phục, vũ khí, môn phái dùng rig xương 2D của KTDM 2.0. Nguồn kỹ thuật: số R trong `OPEN_SOURCE_RESEARCH.md`.

## 0. Bốn phần tách rời
| File | Chứa gì | Khi nào sửa |
|---|---|---|
| `vo-sinh/rig.js` | xương, khớp, vùng, giới hạn, luật lưới và trọng số | sửa lỗi biến dạng, cho **mọi** clip và bộ đồ |
| `vo-sinh/skin.js` + `data.js` + PNG | bộ đồ: lớp nào thuộc vùng nào, thứ tự vẽ | đổi trang phục |
| `vo-sinh/hero.js` | tham số dáng, IK, 8 clip | làm động tác |
| `vo-sinh/poses.js` | thư viện 36 dáng thử | thêm dáng khi có động tác mới |

Lỗi hình khi cử động phải truy về rig.js hoặc lớp ảnh. **Không chữa bằng cách thêm frame, vẽ lại frame hay né góc trong clip.**

## 1. Bind pose
- Stencil 420×750 khóa cứng, SHA-256 `assets/dang_dau_tien.png`: `ecba04f27b1442f215ee242e504f3ea653498f8c9b8771d3150f7fb29b7c1bcf`.
- `MASTER_LOCK.md` ở gốc repo khóa nhân vật pixel **cũ**, không phải master này.
- Thứ tự tool: `cut.py` → `dang_ky_bind.py` → chép lớp vào `assets/lop_goc/` → `hoan_lop.py`.
- Ngưỡng: trùng bóng ≥ 0,999; điểm lệch màu trên 25 ≤ 0,1 %.

## 2. Luật lớp ảnh (hoan_lop.py)
1. Nét viền nằm giữa hai lớp thuộc về lớp **ở trên**. Để nó ở lớp dưới thì lúc cử động lòi viền ma.
2. Phần khuất dựng từ màu loang của chính vải hoặc da đó, viền đều, và chỉ được nằm dưới lớp trên.
3. Không giữ bóng đổ của vật khác: túi đung đưa thì bóng túi không được in lại trên áo.
4. Vật khác nhau phải khác lớp, kể cả khi nét đen dính liền (dây đai trước `tail`, dây đai sau `sash2`).

## 3. Khớp uốn (luật quan trọng nhất)
- **Một vùng cơ thể, một trường biến dạng.** Da, tay áo, lòng ống tay lấy trọng số từ cùng hàm `regionWeights(vùng, x, y)`. Hai lớp chồng nhau vì vậy luôn dời cùng nhau, không hở được. Cấm đặt trọng số riêng cho từng lớp ảnh.
- **Trọng số theo góc quanh tâm khớp** (`follow`), không theo khoảng cách. Phía trong nén dần, phía ngoài giãn dần, bán kính giữ nguyên nên không xẹp khớp.
- **Xương đỡ (corrective):** mỗi khớp có n-1 xương xoay k/n góc quanh đúng tâm khớp. Tay chân 3-4 xương đỡ, eo, cổ, cổ tay, cổ chân 1. Chúng chỉ là xương thường nên Spine hay engine khác dùng được ngay.
- Vai và hông có `cl?`, `pe?` làm gốc dịch.
- Vải rủ dùng chuỗi 3 đốt theo chiều cao (`drape`). Đầu, giày, túi, dây đai, vũ khí là mảnh cứng.
- Lưới 7 px quanh khớp, 13 px ở xa, 11 px cho vải. Tổng trọng số = 1, tối đa 4 xương.

## 4. Giới hạn khớp
Khai ở `LIMITS`, `Hero.step` tự chặn. Gối tối đa `GOI_MAX` 135°, cổ chân `CO_CHAN` -45..46°, chặn trong IK. Khuỷu tới -108° (A), -128° (B). Cẳng tay chỉ được phóng 5 %, tối đa 2 khung. Clip vượt trần là QA báo lỗi.

## 5. Che khuất
| Cặp | Luật |
|---|---|
| Cẳng tay, ống tay | cùng vùng; `cuffA` sau `armA2`, `armA2` sau `armA1` |
| Đùi, vạt áo | chân A nằm giữa vạt B và vạt A |
| Cẳng chân, quần | cùng vùng; ống quần đè băng chân |
| Giày, băng quấn | giày đè băng chân; phần khuất của băng kéo dài dưới giày |
| Tóc, đầu | đuôi tóc sau cùng, sau đầu |
| Tay, thân | tay B sau thân, tay A trước mọi thứ |
| Tóc, vải, mặt đất | lò xo bị đất chặn, nằm dài ra chứ không xuyên |
| Vũ khí | gắn `wpA` (trước) hoặc `wpB` (sau thân) |

Thứ tự vẽ hiện **cố định cho góc 3/4 quay phải**. Đòn cần đổi trước/sau giữa chừng (xoay người) chưa có.

## 6. Bộ đồ hoặc nhân vật mới
1. Cùng tỉ lệ người, cùng góc 3/4, cùng tọa độ stencil.
2. Tách lớp, đăng ký, chạy `hoan_lop.py`.
3. Khai vùng từng lớp trong `skin.js`. Không sửa `rig.js`, `hero.js`.
4. Khác tỉ lệ người thì đổi tọa độ trong `CORE`; clip phải soi lại hết.
5. Chạy `qa_rig.py`, xem `stress_test.mp4`.

**Chưa kiểm chứng:** bộ đồ thứ hai, nhân vật thứ hai, vũ khí thật gắn vào `wpA/wpB`.

## 7. Nguyên nhân gốc đã tìm ra (30/12/2026)
| Nhóm lỗi | Nguyên nhân gốc | Cách sửa chung |
|---|---|---|
| Hở khuỷu, lộ chỏm, tách ống tay | ống tay và cẳng tay là hai mảnh theo hai bộ trọng số khác nhau | một trường biến dạng mỗi vùng |
| Gập, xẹp ở gối, nách, bẹn | trộn tuyến tính hai xương, trọng số theo khoảng cách | xương đỡ và trọng số theo góc |
| Viền ma, mép răng cưa | nét viền chung bị chia nhầm cho lớp dưới | luật nét thuộc lớp trên |
| Bóng túi, dây đai in lại trên áo | phần khuất lấy màu ở vùng bị đổ bóng | loại vùng bóng khi loang màu |
| Dây đai rách | hai dải dây gộp một lớp | tách `sash2` |
| Tóc xuyên đất | lò xo không biết có mặt đất | va chạm đất trong lò xo |
| Tay đấm dài ra 27 % | phóng cẳng tay để giả tầm với | chặn 6 % |
| Sửa chỗ này hỏng chỗ kia | không có phép kiểm toàn thân tự động | `qa_rig.py` và mốc so sánh |
