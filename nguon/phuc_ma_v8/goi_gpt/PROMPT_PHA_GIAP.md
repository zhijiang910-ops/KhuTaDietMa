# Icon giáp vỡ bản 2 (chủ game muốn dáng khiên dễ nhận). Kèm 98_MAU_KHIEN_VO.png
Bản tròn ICON_GIAP_VO_gpt.png đang trong game làm bản tạm. Về thì đóng gói bằng dong_goi_giap_vo.py (2 ô, khe sáng và khe tối).
Dáng tham khảo: game-icons.net "cracked-shield", CC BY 3.0, chỉ lấy ý dáng, không đưa hình đó vào game.

```
Ảnh kèm: bên TRÁI là mẫu DÁNG (khiên bị nứt đôi). Bên PHẢI là mẫu CHẤT LIỆU (sắt xám, viền đồng, khe nứt lửa) bạn vừa vẽ.

Vẽ một biểu tượng KHIÊN VỠ: lấy ý dáng bên trái, chất liệu bên phải. Trong game nó chỉ cao 26 pixel nên phải nhìn một cái là ra khiên vỡ.

Ảnh ngang 2048x1024, 2 ô vuông 1024x1024 cạnh nhau, nền ĐEN TUYỀN #000000.

- Dáng khiên: vai rộng, hai bên hơi thắt, đáy NHỌN. Không vẽ tròn.
- Một khe nứt TO hình tia chớp chẻ từ mép trên xuống gần đáy. Chỗ rộng nhất bằng khoảng 1/5 bề ngang khiên. Khe cắt đứt luôn viền trên, hai nửa khiên hơi hở ra.
- Mặt khiên sắt xám SÁNG, trơn, chỉ một mảng sáng và một mảng tối. Không hoa văn, không đinh tán, không vết xước nhỏ.
- Viền đồng dày, trơn, không mây, không chạm trổ. Ngoài cùng là một đường nâu sẫm #3A1A10 dày.
- Không mảnh vụn, không khói, không quầng sáng ra nền, không chữ, không khung.

Ô 1: khe nứt rực lửa vàng cam.
Ô 2: Y HỆT ô 1, cùng chỗ, cùng cỡ, từng đường nét trùng nhau. Chỉ khác khe nứt đỏ sẫm, gần tắt.
```

# Bản 1 (cũ, đã dùng)
# Hình giáp vỡ (chủ game 31/12: "vfx 1 cái giáp bị phá kéo dài 3-5s"). Kèm gui_tung_viec/PHA_GIAP_hien_tai.png
Về thì: ô 1-4 nổ một lần tại thân quái lúc vuốt hổ xé (pmVoGiap), ô 5-6 thay biểu tượng status_armor_break.png trên đầu quái suốt 4 giây.

```
Ảnh kèm: bên trái là vuốt hổ lửa cào vào quái trong game, lấy đúng chất lửa và màu đó. Bên phải là biểu tượng phá giáp hiện nay, trông rối, cần vẽ lại.

Vẽ hình GIÁP BỊ XÉ VỠ. Ảnh 1536x1024, lưới 3x2, mỗi ô 512x512, nền ĐEN TUYỀN #000000. Giáp nằm giữa ô.

TẤM GIÁP: giáp ngực sắt cổ trang, nhìn chính diện, gồm một mảnh ngực và hai vai nhỏ, màu sắt xám ánh thép, viền đồng. Không có người mặc. Khối gọn, dễ nhận ra.

Ô 1 đến 4 là hiệu ứng nổ một lần, giáp cùng chỗ cùng cỡ:
1. Giáp còn nguyên, ba vết vuốt vừa rạch chéo từ trên trái xuống dưới phải, mép vết rạch nung đỏ.
2. Giáp nứt toác theo ba vết đó, lửa cam lóe ra từ khe nứt.
3. Giáp vỡ thành 5 đến 6 mảnh LỚN văng ra ngoài, tâm lóe sáng vàng trắng.
4. Các mảnh văng xa hơn, nguội dần, mờ dần, tâm trống.

Ô 5 và 6 là BIỂU TƯỢNG nhỏ hiện trên đầu quái, trong game chỉ cao khoảng 26 pixel:
5. Tấm giáp nhỏ đó bị một vết nứt to chẻ đôi từ trên xuống, hai nửa hơi tách ra, khe nứt đỏ cam sáng.
6. Y hệt ô 5, chỉ khác khe nứt tối hơn, để nhấp nháy.
Hai ô này hình thật đơn giản, viền nâu sẫm (#3A1A10) dày bao quanh, không mảnh vụn.

KHÔNG người, KHÔNG khói, KHÔNG quầng sáng nền, KHÔNG chữ, KHÔNG khung. Không chạm mép ô.
```
