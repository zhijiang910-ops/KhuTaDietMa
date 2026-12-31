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
- Q PHỤC MA NIỆM CHÂU: ném vòng tràng hạt, xoáy tại chỗ rồi trôi chậm tới (xem BO_CHIEU_CHOT.md).
- F LIÊN HOÀN PHỤC MA QUYỀN: ~10 cú trong quạt trước mặt, mỗi cú lấn tới, bám mục tiêu; cú cuối móc ngược hất tung, nổ ấn.
- C PHỤC HỔ PHI CƯỚC, 2 nhịp: bay đá choáng mục tiêu; bấm lần 2 dậm chân gom quái. Bỏ toàn phong cước.
- V KIM CANG NỘ (thay hộ thể): đập găng, xóa khống chế, 6 giây +30% tốc đánh, +20% sát thương, hút máu 8%. Không khiên, không phản đòn.
- X cự chưởng: giữ hình; bỏ phần cộng theo Máu tối đa và vùng hồi máu, dồn vào sát thương.
- CLASS = CẬN CHIẾN DPS, không còn tank (chủ game 31/12). Bỏ hết khiên, khiêu khích, sát thương theo Máu tối đa, phản đòn. Sống nhờ đánh nhanh, hút máu, lướt.
  - Nội tại 1 Chu Sa: giữ khắc và nổ ấn, bỏ hồi máu/khiên. 2 Thất Tinh: đánh liên tục tăng dần tốc đánh, ngừng 2 giây thì mất. 3 Phá Ma: xuyên 20% giáp, +10% bạo kích. 4 Bạch Hổ: đòn bạo kích có vuốt hổ cào thêm. 5 Cuồng Quyền: dưới 40% máu hút máu gấp đôi.
  - Tự động 2 Hổ Khiếu: sát thương và choáng ngắn, bỏ khiên.
- Số TẠM. Chỉ sửa ở nhánh Remake (!PARITY). CHƯA vào code, chờ hình.

## Tấm 1: F LIÊN HOÀN QUYỀN (6 dáng, 3 cột 2 hàng; hai bàn chân bám đất cùng một chỗ suốt khung 1-4)
```
1. Lấy đà: tấn thấp, xoay hông ra sau, cả hai nắm đấm thu sát sườn, vai gồng, mắt trừng.
2. Đấm tay GẦN thẳng ngang ngực hết tầm, vai GẦN xoay ra trước, tay XA thu sát sườn, thân đổ về trước.
3. Đấm tay XA chếch lên ngang mặt hết tầm, vai XA đẩy ra trước, tay GẦN thu sát sườn, hông xoay ngược lại khung 2.
4. Đấm tay GẦN chếch xuống ngang bụng hết tầm, thân hạ thấp hơn, tay XA thu trước cằm.
5. Hạ người lấy đà móc: gối gập rất sâu, tay GẦN kéo xuống sát đất phía sau, tay XA che trước mặt.
6. Móc ngược: cả người bật thẳng lên rời đất, tay GẦN đấm vút qua đầu, đầu ngửa nhìn lên, tóc và vạt áo kéo xuống dưới, miệng hét.
```

## Tấm 2: C (6 dáng, 3 cột 2 hàng)
```
HÀNG 1 — PHI CƯỚC:
1. Bật nhảy: chân sau đạp đất, thân lao chếch lên về phải, gối GẦN co lên ngực, hai tay vung ra sau.
2. Phi cước: cả người bay ngang trên không, chân GẦN duỗi thẳng đâm sang phải, bàn chân dựng đứng, chân XA co dưới thân, một nắm đấm thủ trước ngực, tóc, đai, vạt áo bay thẳng ra sau.
3. Đáp đất: hai chân vừa chạm đất, gối gập sâu hấp thụ lực, một tay chống về trước giữ thăng bằng, tóc và vạt áo còn tung lên.
HÀNG 2 — DẬM CHÂN (chân XA làm trụ, cùng một chỗ suốt 3 khung):
4. Nhấc chân: đứng trên chân XA, gối GẦN nhấc cao ngang ngực, hai tay dang rộng hai bên, bàn tay xòe, hít hơi.
5. Dậm: chân GẦN đạp thẳng xuống đất, hai chân mở trung bình tấn rất thấp, hai tay giật mạnh từ ngoài vào siết nắm đấm trước bụng như kéo mọi thứ về, mắt trừng, miệng hét, tóc và vạt áo bật tung lên.
6. Dậy: thân dựng nửa chừng, hai tay về thế thủ, tóc và vạt áo rơi xuống.
```

## Tấm 3: Q và V (6 dáng, 3 cột 2 hàng)
```
HÀNG 1 — NÉM TRÀNG HẠT (KHÔNG vẽ tràng hạt, hai bàn chân cùng một chỗ):
1. Lấy đà: xoay người ra sau, tay GẦN vung ra sau ngang vai, bàn tay hơi khép như giữ vòng dây, tay XA đưa ra trước.
2. Ném: xoay hông mạnh, tay GẦN vung ngang ra trước hết tầm, bàn tay mở xòe, thân đổ về trước, gối trước gập sâu, vạt áo xoay theo, miệng hét.
3. Thu: tay GẦN rút về, thân dựng dần, tóc rơi về trước.
HÀNG 2 — ĐẬP GĂNG (hai bàn chân cùng một chỗ):
4. Xuống trung bình tấn, hai găng dang rộng hai bên, hít hơi, ngực căng.
5. Hai nắm đấm đập vào nhau trước ngực, thân gồng, mắt trừng, tóc và vạt áo bật tung.
6. Thu tấn về thế thủ.
```

## VFX Q: vòng tràng hạt (ChatGPT, đính kèm 15_PHONG_CACH_VFX.png)
```
Ảnh đính kèm là PHONG CÁCH hiệu ứng tôi muốn (đồng cổ và lửa tả thực), không chép hình trong đó.
Vẽ spritesheet hiệu ứng game: một VÒNG TRÀNG HẠT nhà Phật bằng đồng cổ đang xoáy tít như lưỡi cưa. Ảnh ngang 1536x1024, nền ĐEN TUYỀN #000000, 6 khung chia 3 cột 2 hàng, tâm vòng nằm đúng giữa ô, không chạm mép ô, không chữ, không khung, không người, không tay.
- Vòng tròn 12 hạt đồng to bằng nhau, mỗi hạt khắc một chữ triện, xâu bằng dây đỏ thẫm; vòng nằm nghiêng nhìn chếch từ trên, elip ngang rộng gấp 1,6 lần cao, có hạt trước hạt sau rõ ràng. Lòng vòng để trống, thấy nền đen.
- Lửa vàng cam mảnh cuốn theo chiều xoay quanh mép ngoài, vài tàn lửa. Lõi vàng, rìa đỏ thẫm. Không xanh, không tím.
- Khung 1 đến 4 là vòng xoay lặp: vòng cùng cỡ, cùng độ nghiêng, chỉ các hạt nhích đều theo chiều kim đồng hồ và lửa đổi hình.
- Khung 5: dây đứt, hạt bắt đầu văng ra. Khung 6: hạt tản xa, lửa tàn, mờ gần hết.
```

## VFX Q: khung nổ khi đứt dây (đính kèm vfx_qfcv/Q_trang_hat_gpt.png)
```
Ảnh đính kèm là spritesheet vòng tràng hạt bạn đã vẽ. Vẽ THÊM 3 khung nổ nối giữa khung 5 (dây đứt) và khung 6 (hạt tản xa). Cùng hạt, cùng chữ khắc, cùng cỡ hạt, cùng góc nhìn, cùng kiểu lửa và màu như ảnh đính kèm.
- Ảnh ngang 1536x512, nền ĐEN TUYỀN #000000, 3 khung một hàng, mỗi ô 512x512, tâm nổ đúng giữa ô, không chạm mép ô, không chữ chú thích, không khung, không người.
- Khung A: chớp nổ trắng vàng nhỏ, sắc ở giữa, 8 hạt vừa bị hất khỏi vòng, dây đỏ đứt thành từng đoạn.
- Khung B: vụ nổ to nhất, vòng lửa dẹt nằm ngang bung ra (rộng gấp 1,6 lần cao), tia lửa nhọn tỏa đều, 7 hạt văng xa hơn khung A, vài mảnh đồng vỡ.
- Khung C: lửa rách thành sợi mỏng và tàn lửa, giữa đã trống, 6 hạt bay xa hơn nữa, tối dần.
- Nổ gọn và sắc, không khói dày, không xanh, không tím.
```

## VFX C (đính kèm 15_PHONG_CACH_VFX.png)
Luật chung: phong cách như ảnh đính kèm, không chép hình; 1536x1024, nền đen tuyền, 6 khung 3 cột 2 hàng, không chữ, không khung, không người, không chân tay; lõi vàng, rìa đỏ thẫm, không xanh tím, không khói dày.
Tấm C1 phi cước: 1-3 luồng lửa bay (lặp), 4-6 cú đá trúng.
Tấm C2 dậm chân: vòng lửa dẹt HÚT VÀO TÂM (trái ngược X nổ tung ra), vết nứt nguội dần.
(prompt đầy đủ đã gửi chủ game trong chat 31/12)
