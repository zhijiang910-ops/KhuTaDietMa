# Phục Ma nam: khung động tác Q F C V (31/12)
ChatGPT vẽ. Đính kèm `1_NHAN_VAT.png`, `11_BANG_GANG.png`. Vẽ tấm 1 xong, chốt rồi mới tấm 2. VFX làm sau khi động tác đã chốt.

## Luật chung (dán đầu mỗi tấm)
```
Ảnh 1 là nhân vật gốc, ảnh 2 là bảng găng đã khóa. Vẽ spritesheet game của ĐÚNG nhân vật này: cùng mặt, tóc, áo, quần, dép, nét vẽ, bảng màu, cỡ đầu.
- Ảnh ngang 1536x1024, nền xanh thuần #00FF00, số dáng và lưới ghi ở dưới, không chữ, không kẻ khung, không bóng, không hiệu ứng, không khói bụi.
- Mọi dáng quay sang phải, cùng cỡ đầu, cùng tỉ lệ người, không chạm nhau, không chạm mép.
- Các khung là chuyển động liên tiếp thật: thân, tóc, vạt áo, đai đều phải đổi theo lực. Tóc và vạt áo luôn trễ hơn thân một nhịp.
- Găng đồng: bàn tay nào cũng đủ 4 ngón và 1 ngón cái (chỗ bị che thì không thấy), mu tay GẦN có tấm bát quái, cỡ găng bằng nhau ở mọi khung.
- Sọc đỏ chỉ ở chân GẦN người xem.
```

## Bộ chiêu mới (chủ game 31/12: "nhiều skill đấm đá cho đã mắt"; bỏ ý quăng tràng hạt, bỏ Q chưởng và F dậm đất)
- Q Liên Hoàn Phục Ma Quyền: đấm liên hoàn ~10 cú trong quạt trước mặt, cú cuối móc ngược hất tung và nổ ấn.
- F Toàn Phong Cước: xoay đá vòng tròn vừa đá vừa đi, hút quái vào, khắc ấn; cú cuối đá văng.
- C Mãnh Hổ Phi Cước = chiêu ÁP SÁT: bay đá thẳng ~340 px (cũ lao 225 px, đụng con đầu là dừng), xuyên quái thường, chỉ dừng sát Tinh Anh/Trùm; bấm lần 2 đá móc hất tung. Q mỗi cú đấm lấn tới một chút, tự bám mục tiêu. V đập găng hộ thể, X cự chưởng: giữ. Số sát thương TẠM. CHƯA vào code, chờ hình.

## Tấm 1: Q LIÊN HOÀN QUYỀN (6 dáng, 3 cột 2 hàng; hai bàn chân bám đất cùng một chỗ suốt khung 1-4)
```
1. Lấy đà: tấn thấp, xoay hông ra sau, cả hai nắm đấm thu sát sườn, vai gồng, mắt trừng.
2. Đấm tay GẦN thẳng ngang ngực hết tầm, vai GẦN xoay ra trước, tay XA thu sát sườn, thân đổ về trước.
3. Đấm tay XA chếch lên ngang mặt hết tầm, vai XA đẩy ra trước, tay GẦN thu sát sườn, hông xoay ngược lại khung 2.
4. Đấm tay GẦN chếch xuống ngang bụng hết tầm, thân hạ thấp hơn, tay XA thu trước cằm.
5. Hạ người lấy đà móc: gối gập rất sâu, tay GẦN kéo xuống sát đất phía sau, tay XA che trước mặt.
6. Móc ngược: cả người bật thẳng lên rời đất, tay GẦN đấm vút qua đầu, đầu ngửa nhìn lên, tóc và vạt áo kéo xuống dưới, miệng hét.
```

## Tấm 2: F TOÀN PHONG CƯỚC (6 dáng, 3 cột 2 hàng)
```
1. Lấy đà: xoay người về sau, gối gập, hai tay vung sang một bên.
Khung 2 đến 5 là một vòng xoay đá liên tục, lặp được: thân xoay theo trục đứng, chân XA làm trụ hơi nhón gót, chân kia luôn duỗi thẳng ngang hông, hai tay dang giữ thăng bằng, tóc, đai, vạt áo xòe tròn theo chiều xoay:
2. Chân đá duỗi sang PHẢI, thấy mặt nghiêng.
3. Xoay một phần tư: chân đá hướng về phía người xem, thấy mặt chính diện.
4. Xoay nửa vòng: chân đá duỗi sang TRÁI, thấy lưng và gáy.
5. Xoay ba phần tư: chân đá hướng vào trong, khuất sau thân, thấy vai và lưng nghiêng.
6. Kết: đá tống ngang bằng gót chân GẦN sang phải hết cỡ, thân ngả ra sau, hai tay thu, nghiến răng.
```

## Tấm 3: C và V (8 dáng, 4 cột 2 hàng)
```
HÀNG 1 — PHI CƯỚC ÁP SÁT RỒI ĐÁ MÓC:
1. Bật nhảy: chân sau đạp đất, thân lao chếch lên về phải, gối GẦN co lên ngực, hai tay vung ra sau.
2. Phi cước: cả người bay ngang trên không, chân GẦN duỗi thẳng đâm sang phải, chân XA co dưới thân, một nắm đấm thủ trước ngực, tóc, đai, vạt áo bay thẳng ra sau.
3. Đáp đất xoay người: chân XA cắm đất làm trụ, chân GẦN co gối ngang hông, thân ngả ra sau.
4. Đá móc lên: chân GẦN quét từ dưới lên cao quá đầu về phía phải, thân ngả hẳn ra sau, hai tay dang.
HÀNG 2 — HỘ THỂ (chân bám đất suốt 4 khung, hai bàn chân cùng một chỗ):
5. Xuống trung bình tấn, hai găng dang rộng hai bên, hít hơi, ngực căng.
6. Hai găng đang khép vào trước ngực.
7. Hai nắm đấm đập vào nhau trước ngực, thân gồng, mắt trừng, tóc và vạt áo bật tung.
8. Thu tấn về thế thủ.
```
