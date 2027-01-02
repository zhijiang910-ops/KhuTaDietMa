# TỜ MẪU VFX (nét main) · chờ vẽ, chờ chấm, chờ chủ game chốt
Kèm 2 ảnh: `vfx_mau/A_MASTER.png` (Ảnh 1), `vfx_mau/B_dang_va_nhip.png` (Ảnh 2).

```
Vẽ MỘT tờ hiệu ứng chiêu cho game hành động, ảnh vuông 1254 x 1254, lưới 4 cột x 4 hàng, 16 ô đều nhau.

ẢNH 1 là CHUẨN NÉT. Hiệu ứng phải trông như do chính người vẽ hai nhân vật này vẽ ra: viền đậm liền nét, tô mảng 3 tông ranh giới rõ, vân cọ nhẹ.
ẢNH 2 chỉ để lấy DÁNG và NHỊP 4 khung của từng hàng. KHÔNG chép cách tô của Ảnh 2 (phát sáng mờ, trong suốt).

NÉT BẮT BUỘC
1. Viền ngoài liền, khép kín quanh từng mảng. Viền là màu rất sẫm cùng tông: lửa viền nâu đỏ gần đen #2A0C08, máu viền đỏ gần đen #24060A. Không dùng đen tuyền.
2. Viền MẢNH, chỉ bằng khoảng một nửa viền ngoài của nhân vật Ảnh 1, thuôn nhỏ dần ở đầu nhọn.
3. Trong mảng đúng 3 tông, ranh giới sắc: sẫm ở rìa, tông chính, sáng ở lõi. Thêm vài nét cọ chạy theo chiều chuyển động.
4. Mọi mảng ĐẶC, không trong suốt. Cấm quầng sáng mờ, cấm khói nhòe, cấm chuyển màu mịn, cấm bóng đổ.
5. Dáng sắc và nhanh: đầu nhọn, đuôi thuôn. Cấm tròn phồng như bong bóng, kẹo dẻo, thạch.
6. Màu trầm, u tối, hợp game âm phủ. Lửa: lõi vàng #F2B544, chính cam #D9601F, rìa đỏ sẫm #8A2314, điểm một sợi xanh ngọc #3FA79A. Máu: lõi #B5232B, chính #7E1420, rìa #4A0A14, chỉ vài chấm bóng nhỏ #E0685C. Cấm đỏ tươi, cấm hồng.

4 HÀNG, mỗi hàng 4 khung trái sang phải là một chuyển động liền
Hàng 1, VỆT ĐẤM MÓC LỬA, đánh sang phải: (1) một vệt mỏng vừa ra (2) vòng cung lửa lớn nhất, chỗ chạm bên phải tóe tia nhọn (3) cung đứt thành hai mảnh (4) vài mảnh lửa nhỏ sắp tắt.
Hàng 2, ĐẦU HỔ LỬA GẦM, mặt quay phải: (1) đầu hổ nhỏ vừa thành hình, miệng hé (2) lớn nhất, há miệng gầm, răng nanh rõ, bờm là lưỡi lửa bay ra sau, cổ đeo chuỗi hạt vàng (3) vẫn đầu hổ đó, bờm bắt đầu rách (4) tan thành lưỡi lửa rời và vài hạt châu. Cùng một con hổ ở cả 4 khung.
Hàng 3, PHUN MÁU ĐỘC, phun từ trái sang phải, gốc nhọn ở mép trái: (1) tia ngắn vừa phun (2) tia xòe rộng nhất, đầu tia rách thành nhiều mũi nhọn và giọt dài (3) tia đứt khúc (4) còn vài giọt bay.
Hàng 4, VŨNG MÁU ĐỘC nằm phẳng trên đất, nhìn chéo từ trên, hình bầu dục dẹt, rìa loang không đều: (1) vài vệt nhỏ vừa rơi (2) vũng lớn nhất (3) cùng vũng đó, sủi hai bọt nhỏ (4) vũng khô co lại. Vũng tối hơn tia phun.

BỐ CỤC
Nền xanh lá phẳng #00B140 toàn tờ. Mỗi hình nằm giữa ô của nó, cách mép ô ít nhất 20 px, không hình nào chạm sang ô bên. Cùng hàng cùng tỉ lệ. Không vẽ nhân vật, không chữ, không số, không khung, không đường kẻ lưới.

TỰ KIỂM TRƯỚC KHI XUẤT: đặt cạnh nhân vật Ảnh 1 có cùng một tay vẽ không? Viền có mảnh hơn viền nhân vật không? Có chỗ nào mờ, phát sáng, hồng, hay tròn phồng không? Sai thì sửa rồi mới xuất.
```

**Cách chấm:** ghép lên nền map cạnh main và Thi Vương đúng cỡ như `ung_vien/so_2_net_vfx.png`. Chủ game chốt thì tờ này thành chuẩn bộ 2 mới, rồi vẽ lại toàn bộ VFX trong `game/assets_v2` (28 tấm) theo nó, thay một lần cả dàn.
