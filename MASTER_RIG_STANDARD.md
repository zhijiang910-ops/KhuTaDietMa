# Quy chuẩn rig master

Áp dụng cho rig xương 2D của KTDM 2.0. Nguồn ghi theo số dòng trong `OPEN_SOURCE_RESEARCH.md` (R1, R2…).

## 1. Stencil và bind pose
- Stencil: ảnh master 420×750, khóa vị trí, kích thước, pivot. SHA-256 của `assets/dang_dau_tien.png`: `ecba04f27b1442f215ee242e504f3ea653498f8c9b8771d3150f7fb29b7c1bcf`.
- `MASTER_LOCK.md` ở gốc repo khóa nhân vật pixel **cũ**, không phải master này. Chưa có file khóa chính thức cho cậu bé dân làng.
- Chạy `cut.py` xong bắt buộc chạy `dang_ky_bind.py`.
- Điều kiện để làm động tác: IoU ≥ 0,999, điểm lệch màu trên 25 ≤ 0,1 %, viền không lệch quá 1 px.
- Soi **túi nền kín** giữa tay và thân. Chỗ đó trùng màu nền nhưng bị viền bao kín, dễ bị giữ nhầm thành quần áo. Ở dáng đứng không thấy, cử động mới lòi.
- Chỉ vẽ bù phần khuất. Không vẽ lại, không đổi tỉ lệ phần đang lộ.

## 2. Phân lớp
- Mỗi điểm ảnh lộ ra thuộc đúng vật của nó (dây đai không nằm trên vạt áo). Mẩu rời dưới 60 điểm phải trả về lớp kề.
- Thứ tự vẽ: chân A nằm giữa vạt B và vạt A. Lòng ống tay `cuffA` nằm sau cẳng tay.
- Đổi mắt, miệng, giày bằng lớp thay thế, không bóp méo lưới (R3).

## 3. Xương
`root > hip > chest > head`, tay `sho? / arm?1 / arm?2`, chân `th? / kn? / sh? / ft?`, vạt áo 3 đốt, đuôi tóc 3 đốt, túi, dây đai.
- `sho?` xoay nửa góc bắp tay, `kn?` xoay 0,42 góc gối: giữ thể tích ở khớp (R1, R3).
- Bàn chân luôn đặt bằng IK. `softReach` chỉ bật khi chân rời đất (R4).

## 4. Lưới và trọng số
- Mảnh cứng (cẳng tay, ống chân, đầu): 1 xương. Mảnh uốn: đặt trọng số dọc trục bằng `CHAINW`, không dùng khoảng cách tới xương.
- Tổng trọng số mỗi đỉnh = 1, tối đa 4 xương.
- Hai mảnh vải không được kéo nhau: mỗi vạt có chuỗi riêng.

## 5. Tầm gập an toàn (đo bằng `stress.py khop`)
| Khớp | An toàn | Ngoài tầm |
|---|---|---|
| Vai A | -100° tới +60° | -132° (đấm) còn gập nhẹ ở nách, -140° gãy góc |
| Khuỷu A | tới -95° | quá -110° cẳng tay rời miệng ống tay |
| Vai B | -100° tới +40° | trên 40° lộ cuống vai |
| Gối | gập thường và ngồi thấp | gập hết cỡ có nếp gấp nhỏ phía trong |

## 6. Dùng lại cho nhân vật khác
Dùng chung được khi cùng tỉ lệ người, cùng góc 3/4, cùng tên xương và cùng thứ tự lớp. Đổi trang phục là đổi ảnh lớp rồi đăng ký lại. **Chưa kiểm chứng với nhân vật thứ hai.**
