# Luật QA animation

## Trước khi báo xong (chạy đủ, theo thứ tự)
1. `python3 tools/dang_ky_bind.py` nếu có đụng ảnh lớp. Bind pose đạt ngưỡng trong `MASTER_RIG_STANDARD.md`.
2. `python3 tools/stress.py khop` và `stress.py clip`: soi **toàn thân**, không chỉ chỗ người dùng chỉ ra.
3. `python3 tools/qa_clip.py`: số liệu chuyển động.
4. `npm run export` rồi `npm run check`.
5. `tools/preview.py` và `tools/video.py`: xem ở 1×, 0,5× và cỡ trong game (cao khoảng 105 px).
6. **Mở ảnh ra nhìn.** Số đẹp không thay được mắt.

## Ngưỡng
| Phép đo | Ngưỡng |
|---|---|
| Trượt chân trụ | ≤ 3 px (run_stop được trượt khi đất còn chạy) |
| Giày lún đất | ≤ 3 px |
| Hở cổ chân | ≤ 4 px |
| Mảnh rời (`roi`) | 0 |
| Diện tích tam giác nhỏ nhất (`tg`) | > 0; dưới 0 là lưới bị gập, phải mở ảnh xem có lộ không |
| Đỉnh tốc độ đòn | trước mốc `hit` |
| Clip không lặp nối về idle | ≤ 1 px |
| Lệch với spine-core | < 0,5 px |

`lo` trong stress đếm cả khoảng trống tự nhiên giữa tay và thân, chỉ dùng để chỉ chỗ cần nhìn.
Các ngưỡng này do Claude tự đặt vì **không có file tiêu chí "KTDM Animation Benchmark 3AI"** trong repo. Có file thì thay theo file.

## Kết luận
- Không tự ghi PASS. Chỉ ghi số đo, hình và lỗi còn lại. Chủ game là người duyệt.
- Không quá 15-20 vòng thử cho một bộ động tác, hết vòng thì báo.

## Lần đo 30/12/2026 (khoảng 8 vòng)
| Phép đo | Trước | Sau |
|---|---|---|
| Trượt chân run_start | 19,2 px | 0,1 px |
| Trượt chân run | 16,7 px | 0,4 px |
| Lún đất run_stop | 5,5 px | 1,7 px |
| `tg` run (vạt áo) | -0,15 | 0,06 |
| `tg` gối B | -0,11 | 0,18 |
| `tg` punch | 0,32 | **-0,07** (nách A gập nhẹ, vì vai từ mảnh cứng đổi sang uốn) |
| Trượt có chủ ý run_stop | 25,8 px | **41,6 px** |
| Bind pose IoU | | 1,000 |

**Lỗi còn lại:** đuôi tóc lún qua mặt đất khi gục (tới 133 px ở lưới gốc); khuỷu A còn thấy chỏm khuỷu lúc thu đấm; mép dây đai nâu bên phải còn răng cưa; vai A trên -130° gãy góc.
**Chưa kiểm:** chạy trong engine game, máy thật, Unity, Spine Editor, nhân vật thứ hai.
