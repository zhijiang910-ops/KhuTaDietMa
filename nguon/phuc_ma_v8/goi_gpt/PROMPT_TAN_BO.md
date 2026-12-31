# Tấn bộ: 4 dáng vừa đấm vừa nhích chân (31/12, thay cho 12 dáng chạy đấm)
Đính kèm: `61_SO_DO_TAN_BO.png`, `1_NHAN_VAT.png`, `11_BANG_GANG.png`

```
Ảnh 1 là sơ đồ 4 dáng ghép thô từ hình thật trong game (thân, tay và vị trí bàn chân đã đúng, chỗ nối dưới gối còn gãy). Ảnh 2 là nhân vật gốc, ảnh 3 là bảng găng đã khóa. Vẽ lại spritesheet 4 dáng của ĐÚNG nhân vật này: cùng mặt, tóc, áo, quần, dép, nét vẽ, bảng màu, cỡ đầu.

Động tác: đấm liên hoàn đổi tay, chân NHÍCH TỚI TỪNG BƯỚC NHỎ như võ sĩ giữ tấn. Bước nhẹ, bàn chân chỉ nhấc thấp khỏi đất, KHÔNG phải chạy. 4 dáng nối nhau thành vòng lặp.

1. Đấm thẳng TAY XA. Chân TRƯỚC nhấc thấp khỏi đất, mũi chân hếch nhẹ, đang đưa tới. Chân sau đứng trụ.
2. Đấm thẳng TAY GẦN. Chân trước vừa CHẠM ĐẤT, tấn rộng ra, trọng tâm dồn ra trước, gót chân sau bắt đầu nhấc.
3. Đấm thẳng TAY XA. Chân trước đứng trụ, chân SAU nhấc thấp, đang kéo theo.
4. Đấm thẳng TAY GẦN. Chân sau CHẠM ĐẤT, tấn hẹp lại như lúc đầu, hai gối khuỵu.

- Đầu, thân và tay giữ gần như y ảnh 1. Hông và vai xoay theo tay đấm, thân hạ nhẹ ở dáng 2 và 4 khi chân chạm đất.
- Gối, ống chân, quần nối liền tự nhiên. Chân nào nhấc, chân nào trụ phải đúng như ảnh 1.
- Tay đấm duỗi hết, độ dài tay bằng nhau ở 4 dáng. Mắt khóa phía trước. Tóc và dải đai hất nhẹ ra sau, mỗi dáng khác nhau một chút.
- Găng đồng theo ảnh 3: tay GẦN thấy 4 ngón và tấm bát quái, tay XA thấy 4 ngón và 1 ngón cái, cỡ găng bằng nhau.
- Sọc đỏ chỉ ở chân GẦN người xem (chân sau trong ảnh 1).

Ảnh vuông 1024x1024 hoặc lớn hơn, 2 cột 2 hàng, đúng thứ tự như ảnh 1, quay sang phải, mỗi hàng cùng một mức đất. Nền xanh thuần #00FF00. Không chữ, không số, không mũi tên, không khung, không bóng, không lửa, không hiệu ứng. Các dáng không chạm nhau, không chạm mép.
```
