# Luật QA animation

## Trước khi báo xong (chạy đủ, theo thứ tự)
1. `python3 tools/hoan_lop.py` nếu có đụng ảnh lớp.
2. `python3 tools/qa_rig.py`: 764 dáng gồm cả dáng trung gian, khoảng 25 giây, thoát mã 1 nếu có lỗi. `--tu_thu` cố ý làm hỏng rig 7 kiểu để chứng minh tool bắt được. `--luu` ghi mốc mới, **chỉ sau khi đã nhìn ảnh**.
3. `npm run export` rồi `npm run check`.
4. `python3 tools/xem_rig.py`: video stress và hình lưới, trọng số. `tools/preview.py`, `tools/video.py`: so trước, sau và cỡ trong game.
5. **Mở ảnh ra nhìn.** Số không chấm được che khuất, giải phẫu, mỹ thuật.

## Ngưỡng (khai ở đầu qa_rig.py)
| Phép đo | Ngưỡng |
|---|---|
| Trùng bóng bind | ≥ 0,999 |
| Lưới lật | ≤ 3,5 % diện tích lớp trong clip, 6 % ở dáng thử |
| Tự chồng lưới | ≤ 6 % |
| Mảnh rời, lỗ thủng trong một nhóm bộ phận | ≤ 60, ≤ 30 điểm (chân 90) |
| Trượt chân trụ | ≤ 3 px (chỉ `hit` được miễn: hai chân bị đẩy lùi, ≤ 22) |
| Lún đất | ≤ 8 px dưới vạch 731, tức 3 px dưới đế giày master; nằm gục ≤ 24 |
| Clip nối về idle | ≤ 1 px |
| Lệch với spine-core | < 0,5 px |

Ngoại lệ phải ghi trong `MIEN` kèm lý do. Không nới ngưỡng chung để cho qua. Các ngưỡng do Claude tự đặt vì chưa có file tiêu chí "KTDM Animation Benchmark 3AI".

## Kết luận
- Không tự ghi PASS. Chỉ ghi số đo, hình và lỗi còn lại. Chủ game là người duyệt.
- Không quá 15-20 vòng thử cho một bộ động tác, hết vòng thì báo.

## Lần đo 30/12/2026, sau khi làm lại master rig
`qa_rig.py` sạch. Bind 0,9996, lệch màu 0,013 %. Trượt chân run 0,4 px. Hở cổ chân lớn nhất 3,8 px (kick). Chuyển clip có hòa 0,1 giây: nhảy ≤ 0,7 px ở lần chuyển động tác đơn; nối run_start sang run 4,4 px là tốc độ chạy bình thường.

**Giới hạn còn lại**
- Đi thẳng từ đá vòng sang chạy cực đại: quần gập nếp ở bẹn (14,5 %). Không clip nào đi đường này.
- Nằm gục: đầu và tay gần thấp hơn vạch chân 19-23 px do góc 3/4.
- Vai A nâng quá -130° còn lộ góc vai áo.
- Phần vải dựng bù trơn hơn bản gốc, ít nếp.
**Chưa kiểm:** engine game, máy thật, Unity, Spine Editor, bộ đồ và nhân vật thứ hai.

## Ba lỗi phải xác nhận mỗi lần bàn giao
`qa_rig.py` in sẵn một dòng: hở cổ chân (≤ 3 px), tay lệch tỉ lệ (≤ 5 %, chỉ 1-2 khung lúc ra đòn), ống tay rời cẳng tay (≤ 1,5 px).
Chạy trong game: `node tools/qa_runtime.cjs` đo trượt chân ở 300 / 500 / 770 / 1000 px mỗi giây (≤ 4 px).
