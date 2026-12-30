# Quy chuẩn animation

Nguồn: số R trong `OPEN_SOURCE_RESEARCH.md`. Bản triển khai: `vo-sinh/hero.js`.

## Bộ 8 động tác
| Clip | Giây | Lặp | Mốc chính |
|---|---|---|---|
| idle | 2,4 | có | thở, chớp mắt, gối hơi chùng |
| run_start | 0,40 | | hạ người, đạp chân A, rời đất 0,285, nối đúng pha 0 của run |
| run | 0,54 | có | chân trụ 30 % chu kỳ mỗi bên, tốc độ đất 770 px/giây |
| run_stop | 0,80 | | hạ trọng tâm, gót B chạm ở 0,11 rồi ghim theo mặt đất, thân chúi nhẹ qua chân, đứng lên. Không ngả ra sau |
| punch | 0,66 | | trúng đòn 0,19-0,30, về thủ 0,44 |
| kick | 0,84 | | co gối 0,225, trúng đòn 0,28-0,39, đặt chân 0,61 |
| hit | 0,54 | | ngực 0,075, đầu quất 0,10, ghì 0,25-0,32, về thế |
| death | 1,50 | giữ khung cuối | bật ngửa 0,07, hông chạm 0,46, đầu 0,61, nảy 0,69, nằm 1,00 |

## Luật
1. **Lực đi từ đất lên:** chân, hông, vai, tay, mỗi nhịp trễ 0,02-0,03 giây. Không cho các phần tới đích cùng khung (R9).
2. **Đòn:** lấy đà ngược hướng, ra đòn nhanh, giữ ngắn, thu chậm. Tốc độ đỉnh của tay hoặc chân phải nằm **trước** mốc `hit`.
3. **Chân trụ tính từ tốc độ đất**, không đặt khóa bằng tay (R8). Nhón gót thì xoay quanh mũi giày (`toe`), chạm gót thì xoay quanh gót (`heel`).
4. **Người đổ xuống:** viết dáng bằng `nam`: hông (hx hy) và bàn chân theo tọa độ mặt đất, rr là góc xương chậu. Một gót ghim tại chỗ làm trục đổ, root không trôi.
5. **Nội suy:** pchip riêng từng tham số. Muốn giữ dáng phải ghi lại giá trị ở khóa sau. Muốn vọt quá đà phải đặt khóa riêng (R6).
6. **Tóc, vạt áo, túi, dây đai** do lò xo lo, cho chạy trước vài giây rồi mới bake (R5).
7. **Chuyển clip:** hòa dáng 0,1 giây (R7). run_start sang run và run_stop sang idle nối khít nên không cần hòa.
8. **Gục** giữ khung cuối (`stay`), không tự về idle.
9. **Sự kiện:** hiện có `hit`. Sự kiện bước chân và cửa sổ combo làm khi tích hợp vào game (R11).
10. Tay chân chibi ngắn: tăng lực bằng hông, thân và đầu, không kéo dài tay chân quá mức.

## Luật khóa cứng (duyệt 30/12)
1. Tay luôn tỉ lệ 1,0. `fa` chỉ được lệch tối đa 5 % trong 1-2 khung ra đòn. Không dùng scale để giả xa gần.
2. Không kéo cẳng tay rời khuỷu. Muốn với xa thì xoay hông, ngực, đẩy vai.
3. Đấm: chân sau đạp, rồi hông, ngực và vai, nắm tay. Tay kia về thủ trước cằm. Thu tay qua thế thủ rồi mới đứng.
4. Đá: co gối, duỗi thẳng cẳng chân và ngả thân đối trọng, co lại, đặt chân xuống, dồn trọng lượng, đứng.
5. Trúng đòn: ngực đi trước, đầu quất trễ, hai chân miết lùi, ghì lại hai nhịp.
6. Gục: không có khung nào chúi tới. Hông, ngực, đầu, tay chân chạm đất lần lượt, nảy nhẹ một nhịp.
7. Cổ chân: từ -45 đến +46 độ (`CO_CHAN`). Chân còn trên đất mà quá giới hạn thì nhấc gót quanh mũi giày.

## Trong game
- Clip chạy: mỗi khung cộng `dt * runRate(tốc_độ, cỡ)` vào thời gian, không cộng `dt`.
- Bóng tiếp đất: `contactShadow(M)` trả về các elip, vẽ trước nhân vật.
