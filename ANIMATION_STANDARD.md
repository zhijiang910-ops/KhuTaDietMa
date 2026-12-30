# Quy chuẩn animation

Nguồn: số R trong `OPEN_SOURCE_RESEARCH.md`. Bản triển khai: `vo-sinh/hero.js`.

## Bộ 8 động tác
| Clip | Giây | Lặp | Mốc chính |
|---|---|---|---|
| idle | 2,4 | có | thở, chớp mắt, gối hơi chùng |
| run_start | 0,40 | | hạ người, đạp chân A, rời đất 0,285, nối đúng pha 0 của run |
| run | 0,54 | có | chân trụ 30 % chu kỳ mỗi bên, tốc độ đất 770 px/giây |
| run_stop | 0,84 | | ghì chân B, trượt có chủ ý tới 0,42, rồi đứng yên |
| punch | 0,54 | | trúng đòn 0,18-0,30 |
| kick | 0,70 | | trúng đòn 0,25-0,36 |
| hit | 0,44 | | bật ngửa 0,09, lùi một bước, về thế |
| death | 1,40 | giữ khung cuối | giật, khuỵu 0,30, chạm đất 0,64, nảy nhẹ, tay rơi sau |

## Luật
1. **Lực đi từ đất lên:** chân, hông, vai, tay, mỗi nhịp trễ 0,02-0,03 giây. Không cho các phần tới đích cùng khung (R9).
2. **Đòn:** lấy đà ngược hướng, ra đòn nhanh, giữ ngắn, thu chậm. Tốc độ đỉnh của tay hoặc chân phải nằm **trước** mốc `hit`.
3. **Chân trụ tính từ tốc độ đất**, không đặt khóa bằng tay (R8). Nhón gót thì xoay quanh mũi giày (`toe`), chạm gót thì xoay quanh gót (`heel`).
4. **Người đổ xuống:** dùng `onGround` để điểm thấp nhất của giày nằm đúng mặt đất.
5. **Nội suy:** pchip riêng từng tham số. Muốn giữ dáng phải ghi lại giá trị ở khóa sau. Muốn vọt quá đà phải đặt khóa riêng (R6).
6. **Tóc, vạt áo, túi, dây đai** do lò xo lo, cho chạy trước vài giây rồi mới bake (R5).
7. **Chuyển clip:** hòa dáng 0,1 giây (R7). run_start sang run và run_stop sang idle nối khít nên không cần hòa.
8. **Gục** giữ khung cuối (`stay`), không tự về idle.
9. **Sự kiện:** hiện có `hit`. Sự kiện bước chân và cửa sổ combo làm khi tích hợp vào game (R11).
10. Tay chân chibi ngắn: tăng lực bằng hông, thân và đầu, không kéo dài tay chân quá mức.
