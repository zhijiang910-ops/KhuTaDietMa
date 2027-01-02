"""Prompt VFX Phục Ma nét mới (X, ABC, F, C, Lướt): python3 trang_prompt_vfx.py -> nguon/khoa_art/PROMPT_VFX_PHUC_MA.md và .html (bấm Chép). Sửa nội dung ở S, khối chung ở C."""
import os,base64,html
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/nguon/khoa_art/'
C="""ẢNH 1 là CHUẨN NÉT DUY NHẤT: tờ bàn tay đại chiêu đã vào game. Tờ mới phải trông như cùng người đó vẽ tiếp: cùng viền, cùng cách tô mảng, cùng lửa. Không vẽ lại bàn tay trong Ảnh 1.
ẢNH 2 chỉ để lấy DÁNG, THỨ TỰ KHUNG, VỊ TRÍ trong ô. KHÔNG chép cách tô của Ảnh 2 (phát sáng mờ, sợi li ti).
NÉT LỬA như lửa quanh bàn tay ở Ảnh 1: viền nâu đỏ sẫm #4A140C liền nét khép kín, tô mảng 3 tông ranh giới sắc: rìa đỏ cam #D8420E, giữa cam #F68A12, lõi vàng #FFD71F. Lưỡi lửa cong, to, ít, đầu nhọn hoắt, đuôi thuôn. Lõi vàng chảy theo chiều cong của lưỡi lửa.
CẤM: quầng sáng, khói nhòe, chuyển màu mịn, trong suốt, sợi li ti, trắng lóa, bóng đổ, đầu tròn phồng.
NỀN xanh lá phẳng #00B140 toàn tờ, kể cả khe hở trong hình. Ảnh vuông 1254 x 1254. Mỗi hình cách mép ô ít nhất 20 px, không chạm ô bên, đúng cỡ và chỗ trong ô như Ảnh 2. Không người, không chữ số, không khung, không kẻ lưới."""
Z="TỰ KIỂM TRƯỚC KHI XUẤT: cùng nét với Ảnh 1 chưa? Lửa có giống lửa quanh bàn tay ở Ảnh 1 không? Viền có liền và khép kín không? Có chỗ nào mờ hay phát sáng không? Đủ số ô, đúng vị trí chưa? Sai thì sửa rồi mới xuất."
D="""ĐỒNG (găng nhân vật chính): mặt phẳng #A67C3C, mép tối #5E4020, nét sáng mảnh #D9AE62, viền #14100E đen dày. Cấm bóng loáng như kim loại thật, cấm hoa văn li ti.
"""
LUA="""Vẽ MỘT tờ hoạt hình LỬA gồm 9 khung, lưới 3 cột x 3 hàng, ảnh vuông 1254 x 1254. CHỈ VẼ LỬA, KHÔNG VẼ BÀN TAY. Lửa này nằm phía SAU một bàn tay khổng lồ giáng từ trời xuống.

ẢNH 1 là chuẩn nét lửa (chỉ xem lửa quanh bàn tay).
ẢNH 2 cho biết bàn tay nằm ở đâu trong từng ô (bóng đen). Lửa phải ôm quanh bóng đó, mọc ra từ sau lưng nó. Trong tờ vẽ ra KHÔNG được còn bóng đen: chỗ bóng đen để lửa phủ qua hoặc để nền xanh lá.

NÉT LỬA y như lửa quanh bàn tay ở ẢNH 1: viền nâu đỏ sẫm #4A140C liền nét khép kín, tô mảng 3 tông ranh giới sắc: rìa đỏ cam #D8420E, giữa cam #F68A12, lõi vàng #FFD71F. Lưỡi lửa cong, to, đầu nhọn hoắt. Cấm quầng sáng, cấm nhòe, cấm trong suốt, cấm sợi li ti, cấm trắng lóa, cấm gấp khúc như tia sét.

9 KHUNG là một chuyển động liền, mỗi khung lửa một dáng khác hẳn khung trước:
Hàng 1, ĐANG RƠI, gió thổi lửa ngược LÊN TRÊN:
(1) LỬA NHẠT: 6 tới 8 lưỡi mảnh, ngắn, chỉ hai tông đỏ cam sẫm, chưa có lõi vàng.
(2) LỬA ĐẬM DẦN: lưỡi dài gấp đôi, dày, bắt đầu có lõi vàng, kéo lên hai bên.
(3) NHƯ SAO BĂNG: lửa ôm trọn hai bên, kéo thành đuôi dài vút lên quá đầu bàn tay tới sát mép trên ô, đầu dưới nhọn lại.
Hàng 2, CHẠM ĐẤT:
(4) NỔ: lửa tóe ngang sát đất thành hình ngôi sao dẹt, gai lửa nhọn dài hai bên, phần trên ngắn lại.
(5) BÙNG TO NHẤT: lửa cuộn lên như hoa sen nở, các cánh lửa lớn cong ra ngoài, cao quá đầu bàn tay, gần đầy ô.
(6) lửa ngả ra ngoài, ngọn bắt đầu xoắn, vài lưỡi đứt rời bay lên.
Hàng 3, ĐÈ RỒI TÀN:
(7) lửa cháy đều quanh bàn tay, cao ngang mu tay.
(8) cùng cỡ với (7) nhưng các lưỡi uốn ngược chiều, để (7) và (8) đổi qua lại thành lửa liếm.
(9) LỬA TÀN: thấp sát đất, đứt thành 5 tới 6 lưỡi rời màu đỏ cam sẫm, hết lõi vàng.

NỀN xanh lá phẳng #00B140, kể cả khe hở giữa các lưỡi lửa. Lửa không chạm mép ô (cách ít nhất 8 px). Không người, không bàn tay, không chữ số, không khung, không kẻ lưới.

TỰ KIỂM TRƯỚC KHI XUẤT: có lỡ vẽ bàn tay hay để sót bóng đen không? Chín khung có khác dáng rõ không, hay na ná nhau? Khung 5 có phải khung to nhất không? Sai thì sửa rồi mới xuất."""
CHAN="""Vẽ MỘT tờ hoạt hình CHẤN ĐẤT gồm 6 khung, lưới 2 cột x 3 hàng, mỗi ô 627 x 418, ảnh vuông 1254 x 1254. Đây là mặt đất nổ tung khi một bàn tay khổng lồ giáng xuống. KHÔNG vẽ bàn tay.

ẢNH 1 là chuẩn nét: viền sẫm liền nét, tô mảng, đá và lửa như trong ảnh.
ẢNH 2 cho biết vùng hố nằm ở đâu (bầu dục đen). Hiệu ứng mọc ra từ MÉP bầu dục đó tỏa ra ngoài. Bên trong bầu dục để TRỐNG nền xanh lá, vì hố và bàn tay đã có sẵn.

GÓC NHÌN chéo từ trên: vòng sóng là bầu dục DẸT (cao bằng khoảng hai phần ba rộng). Đá bay thì bay lên cao.
ĐÁ xám nâu lạnh #4A4550, #332F3A, #1E1B24, viền #120F16, cục to góc cạnh. 
NÉT LỬA y như lửa quanh bàn tay ở ẢNH 1: viền nâu đỏ sẫm #4A140C liền nét khép kín, tô mảng 3 tông ranh giới sắc: rìa đỏ cam #D8420E, giữa cam #F68A12, lõi vàng #FFD71F. Lưỡi lửa cong, to, đầu nhọn hoắt. Cấm quầng sáng, cấm nhòe, cấm trong suốt, cấm sợi li ti, cấm trắng lóa, cấm gấp khúc như tia sét.

6 KHUNG là một vụ nổ liền mạch:
(1) VỪA CHẠM: vòng lửa dẹt mỏng bật ra sát mép bầu dục, đất gồ lên thành vành, 8 khe nứt cháy đỏ ngắn.
(2) NỔ: đất đá quanh vành bật tung, 10 tới 12 tảng đá to nghiêng dựng đứng, lửa phụt lên giữa các tảng, khe nứt dài gấp đôi.
(3) MẠNH NHẤT: vòng lửa nở rộng gần hết bề ngang ô, mép ngoài là lưỡi lửa nhọn rạp về phía ngoài, đá bay lên cao ở hai bên và phía sau, khe nứt chạy tới sát mép ô.
(4) vòng lửa đứt thành 6 tới 8 đoạn cong, đá ở điểm cao nhất, bụi đất vẽ bằng mảng đặc có viền màu #5A5460.
(5) đá rơi xuống, lửa chỉ còn vài lưỡi thấp, bụi loang ngoài rìa.
(6) tàn: vài tảng đá nằm quanh vành, khe nứt còn hơi đỏ, vài tàn lửa bay lên.

NỀN xanh lá phẳng #00B140, kể cả bên trong bầu dục. Không chạm mép ô (cách ít nhất 8 px). Không người, không bàn tay, không chữ số, không khung, không kẻ lưới.

TỰ KIỂM TRƯỚC KHI XUẤT: trong bầu dục có trống không? Vòng sóng có dẹt theo mặt đất không, hay tròn dựng đứng? Khung 3 có phải khung rộng nhất không? Sai thì sửa rồi mới xuất."""
HO="""SỬA NHỎ tờ ở ẢNH 1 (ba hố bàn tay và một vòng lửa, lưới 2 x 2, 1254 x 1254). CHỈ sửa MỘT chỗ: đáy NGÓN GIỮA của cả ba hố đang có một ô vuông lồng nhau như con dấu. XÓA HẲN hình đó.
Chỗ vừa xóa vẽ tiếp đáy hố giống hệt bốn ngón bên cạnh:
- Hố 1 (trên trái): lửa cam vàng bốc từ đáy ngón, lưỡi lửa nhọn như ngón kế bên.
- Hố 2 (trên phải): lửa đỏ sẫm như ngón kế bên.
- Hố 3 (dưới trái): đáy than đen, vài lưỡi đỏ nhỏ ở mép dưới như ngón kế bên.
Năm ngón phải cùng một kiểu, không ngón nào có chữ, dấu, ô vuông hay hoa văn.
Mọi thứ khác giữ y nguyên từng nét: dáng hố, đá, khe nứt, màu, viền, vị trí bốn ô, vòng lửa, nền xanh lá #00B140.
TỰ KIỂM TRƯỚC KHI XUẤT: còn ô vuông hay chữ nào trong hố không? Ba hố có còn trùng khít nhau không? Sai thì sửa rồi mới xuất."""
S=[
("X · lưỡi lửa kẽ đất, khói","H_dang_X_lua.png","Vẽ MỘT tờ hiệu ứng lửa và khói, lưới 4 cột x 2 hàng, mỗi ô 313 x 627.","""Trong Ảnh 2 chỉ xem hai hàng dưới (lưỡi lửa mảnh và khói), bỏ qua hàng cột lửa to.
Mỗi hàng 4 khung trái sang phải là một chuyển động liền, chân hình nằm giữa đáy ô.
Hàng 1, LƯỠI LỬA MẢNH bốc từ kẽ đất: (1) nhú lên (2) dài nhất, uốn chữ S (3) rời đất bay lên (4) còn hai ba mảnh nhọn.
Hàng 2, KHÓI THAN vẽ bằng mảng đặc có viền như lửa, KHÔNG nhòe, màu #5A5460, #3E3946, #28242F, viền #16131B: (1) làn nhỏ (2) cuộn lên uốn cong, đầu có một hai cuộn xoắn (3) to nhất, bắt đầu rách (4) vài mảnh khói nhọn rời."""),
("Đánh thường A B C + trúng đòn","I_dang_ABC.png","Vẽ MỘT tờ hiệu ứng đòn đấm đá thường, đánh sang phải, lưới 3 cột x 4 hàng, 12 ô đều nhau.","""Đòn này đánh liên tục nên vệt phải MẢNH, GỌN, thoáng, không phải mảng lửa to. Vòng cung rỗng ruột, chỗ dày nhất của vệt không quá một phần mười bề ngang ô.
Hàng 1, ĐẤM THẲNG: (1) hai vệt gió lửa mảnh nằm ngang (2) một mũi lửa nhọn đâm sang phải, đầu mũi tóe 3 tia ngắn (3) hai vệt mảnh sắp tắt.
Hàng 2, ĐẤM VÒNG: (1) cung nhỏ vừa ra (2) cung lớn cong về phải, rỗng ruột, trước cung có 3 tia ngắn (3) cung đứt thành hai mảnh.
Hàng 3, ĐÁ QUÉT: (1) một vệt lưỡi liềm hất lên (2) cung to nhất, hai đầu thuôn dài, chỗ chạm bên phải tóe tia nhọn nhỏ (3) hai mảnh cung vỡ, vài tàn lửa.
Hàng 4, TRÚNG ĐÒN: (1) chớp nhỏ 6 tia nhọn (2) chớp lớn nhất, khoảng 10 tia nhọn dài ngắn xen kẽ, vài mảnh đá nhỏ văng (3) tàn lửa và mảnh đá rời bay ra."""),
("F Hổ Quyền","K_dang_F.png","Vẽ MỘT tờ hiệu ứng chiêu HỔ QUYỀN LỬA, đánh sang phải, lưới 4 cột x 4 hàng, 16 ô đều nhau.",D+"""Hàng 1, TỤ LỰC: (1) xoáy lửa nhỏ (2) xoáy vừa (3) xoáy lớn nhất, 7 tới 9 lưỡi cong nhọn xoay theo chiều kim đồng hồ (4) xoáy bật thành mũi lửa nhọn phóng sang phải.
Hàng 2, ĐẦU HỔ GẦM quay phải: (1) đầu hổ nhỏ, miệng hé (2) lớn nhất, há miệng, răng nanh to rõ, bờm là lưỡi lửa bay ra sau, cổ đeo chuỗi hạt đồng (3) vẫn đầu hổ đó, bờm bắt đầu rách (4) tan thành lưỡi lửa rời và vài hạt châu. Là HỔ, không phải sư tử: trán và má có vằn sẫm to, tai tròn ngắn. Cùng một con ở cả 4 khung.
Hàng 3, ĐUÔI LỬA sau lưng hổ, gốc thu nhỏ bên trái, xòe rộng về bên phải để nối vào gáy hổ: (1) vừa bùng, ngắn (2) dài nhất, quấn một dải xanh ngọc (3) cùng đuôi đó, các lưỡi lửa uốn khác đi (4) đứt thành vài lưỡi rời.
Hàng 4, MỘT CÚ ĐẤM NHANH: (1) vệt lửa mảnh kéo dọc cánh tay sang phải (2) đầu vệt nén thành cung nhỏ trước nắm đấm (3) nổ thành chùm 5 gai lửa nhọn bắn về phải (4) cung vỡ, vài tia sắp tắt. Chỗ nắm đấm để trống, không vẽ tay."""),
("C Phi cước, dậm đất","L_dang_C.png","Vẽ MỘT tờ hiệu ứng chiêu PHI CƯỚC LỬA rồi DẬM ĐẤT, lưới 3 cột x 4 hàng, 12 ô đều nhau.","""Hàng 1, LỬA ÔM BÀN CHÂN đang bay sang phải, nằm ngang: mũi bên phải cong tròn ôm trước bàn chân, sau là 5 tới 6 lưỡi lửa dài bay về trái, giữa mũi để trống chỗ bàn chân. Ba khung là cùng ngọn lửa, lưỡi uốn khác nhau, chạy lặp vòng được.
Hàng 2, ĐÁ TRÚNG: (1) chớp nhỏ, vòng khí mảnh dựng đứng (2) nổ lớn nhất, chùm gai lửa nhọn bắn về phải, vòng khí dựng đứng nở to, vài mảnh đá (3) vòng vỡ, tàn lửa bay.
Hàng 3 và 4 nằm PHẲNG trên đất, nhìn chéo từ trên nên dẹt (cao khoảng một nửa rộng), tâm đúng giữa ô:
Hàng 3: (1) chớp ở tâm, khe nứt cháy đỏ tỏa ra 6 tới 8 nhánh nhọn (2) vòng lửa dẹt nở rộng nhất, lòng trống (3) vòng xoắn thành 5 cánh lửa cong hút vào tâm.
Hàng 4: (1) 5 cánh xoáy thu nhỏ, chặt hơn (2) chụm vào tâm, chớp nhọn, khe nứt cháy (3) chỉ còn khe nứt cháy đỏ sắp nguội, trùng dáng với khe nứt ở hàng 3 khung 1. Không vẽ nền đất, chỉ vẽ khe nứt và lửa."""),
("Lướt hóa hổ","M_dang_luot_ho.png","Vẽ MỘT tờ hiệu ứng lướt: người hóa MÃNH HỔ LỬA phóng sang phải, lưới 3 cột x 4 hàng, 12 ô đều nhau.","""Cùng một con hổ ở mọi khung: thân là lửa cam có vằn sẫm to, đủ 4 chân, đầu hổ tai tròn ngắn, hai dải lửa xanh ngọc bay dọc thân. Chân hổ và chân lửa chạm gần đáy ô.
Hàng 1: (1) hổ cuộn mình vừa hiện, dải ngọc ôm vòng (2) hổ vươn dài hết cỡ đang phóng (3) hổ co chân giữa bước.
Hàng 2: (1) hổ chồm tới, nửa thân sau bắt đầu tan thành lửa (2) không còn hổ: cụm lửa đứng cao hẹp, quấn dải ngọc (3) cụm lửa tách đôi thành hai cánh trái phải cong ra, GIỮA TRỐNG đủ chỗ một người đứng.
Hàng 3, VỆT SAU LƯNG HỔ nằm ngang, mảnh: (1) bóng đầu hổ bằng vài lưỡi lửa thưa (2) ba vệt dài mảnh (3) hai vệt sắp tắt.
Hàng 4, LỬA ĐẠP ĐẤT, gốc ở đáy ô: (1) tia lửa hất chéo lên phải (2) bụi lửa xòe to nhất, nhiều lưỡi nhọn (3) tách thành vài lưỡi thấp sắp tắt."""),
("Lướt thường + Hổ Trảo","N_dang_luot_vuot.png","Vẽ MỘT tờ hiệu ứng gồm hai phần. Nửa trên: 2 cột x 2 hàng, 4 ô ngang dài (mỗi ô 627 x 313). Nửa dưới: 1 hàng 3 ô (mỗi ô 418 x 627).","""NỬA TRÊN, VỆT LỬA SÁT ĐẤT khi người lướt sang phải, đáy hình nằm gần đáy ô, đáy phẳng:
(1) chỗ gót chân đạp: mũi nhọn ở góc phải dưới, 4 tới 5 lưỡi lửa hất chéo lên về bên trái (2) vệt dài gần hết ô, thấp, đầu phải dày, đuôi trái thuôn nhọn, một hai lưỡi ngọc mảnh (3) vệt đứt thành 3 cụm lửa thấp nối nhau (4) còn 3 đốm lửa nhỏ thưa.
NỬA DƯỚI, VẾT CÀO HỔ chéo từ trên trái xuống dưới phải, hình nằm giữa ô:
(1) ba vệt mảnh vừa rạch (2) ba vệt lớn nhất, hai đầu thuôn nhọn, mép lửa rách, ba vệt tách rời nhau rõ (3) ba vệt đứt khúc thành mảnh nhọn sắp tắt."""),
("Máu Huyết Thi Vương: tơ hút, bốc hơi, cào, đập đất","S_dang_mau.png","Vẽ MỘT tờ hiệu ứng MÁU ĐỘC, lưới 4 cột x 4 hàng, 16 ô đều nhau.","""Tờ này KHÔNG có lửa, chỉ có máu, vẽ cùng nét với lửa ở Ảnh 1: viền đỏ đen sẫm #24060A liền nét, tô mảng 3 tông ranh giới sắc: rìa #4A0A14, chính #7E1420, sáng #C0262C. Đầu nào cũng nhọn. Cấm đỏ hồng, cấm tím.
Hàng 1, TƠ MÁU BỊ HÚT nằm ngang: mỗi khung một bó 3 sợi máu bện lỏng, hai đầu thuôn nhọn, dài gần hết ô, cao không quá một phần tư ô. Bốn khung là cùng bó tơ uốn sóng lệch dần, chạy lặp vòng được.
Hàng 2, MÁU BỐC HƠI: cụm 3 lưỡi máu mảnh bốc thẳng lên như ngọn lửa, chân tách rời nhau: (1) vừa bốc (2) cao nhất (3) ngọn rách rời (4) vài mảnh nhọn bay lên.
Hàng 3, VẾT CÀO 4 móng, vòng cung quét sang phải: (1) bốn vệt ngắn mảnh (2) bốn vệt dài nhất, tách rời nhau rõ (3) bắt đầu đứt (4) mảnh vụn nhọn.
Hàng 4, ĐẬP ĐẤT, nằm phẳng, nhìn chéo từ trên nên dẹt: (1) chớp máu ở tâm, vài khe nứt (2) lớn nhất: khe nứt đỏ tỏa ra nhiều nhánh, máu bắn thành lưỡi nhọn, vài tảng đá (3) máu rơi xuống, còn khe nứt (4) khe nứt sẫm sắp tắt. Không vẽ nền đất."""),
]
md="# PROMPT VFX PHỤC MA, NÉT TÔ MẢNG (sinh từ cong_cu/claude/phuc_ma/trang_prompt_vfx.py)\nẢnh 1 mọi tờ: `CHUAN_VFX.png` (chủ game chốt 02/01/2027).\n"
def b64(f,nho={}):
  if f not in nho:
    import io;from PIL import Image;o=io.BytesIO();Image.open(R+'vfx_mau/'+f).convert('RGB').save(o,'JPEG',quality=93,subsampling=0);nho[f]='data:image/jpeg;base64,'+base64.b64encode(o.getvalue()).decode()
  return nho[f]
def the(t,anh,p):
  return f'<section><h2>{t}</h2>'+''.join(f'<p>{a}:</p><img src="{b64(f)}">' for a,f in anh)+f'<pre>{html.escape(p)}</pre><button onclick="const r=document.createRange();r.selectNodeContents(this.previousElementSibling);const s=getSelection();s.removeAllRanges();s.addRange(r);let k=0;try{{k=document.execCommand(\'copy\')}}catch(e){{}}this.textContent=k?\'Đã chép\':\'Giữ chữ đang chọn để chép\'">Chép prompt</button></section>'
h='<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Prompt VFX Phục Ma</title><style>body{background:#16131b;color:#eee;font:16px/1.5 system-ui;margin:0 auto;max-width:860px;padding:14px}img{width:100%;max-width:340px;border-radius:6px}pre{white-space:pre-wrap;background:#221e2a;padding:12px;border-radius:6px;font-size:14px;max-height:260px;overflow:auto}button{background:#c9822f;color:#160d04;border:0;border-radius:6px;padding:12px 18px;font-size:16px;font-weight:700}section{border-top:1px solid #444;padding:16px 0}</style><h1>Prompt VFX Phục Ma</h1><p>Mỗi tờ kèm 2 ảnh: Ảnh 1 chung (dưới đây) và Ảnh 2 trong từng tờ. Nhấn giữ ảnh để lưu.</p><h3>Ảnh 1 · chuẩn nét</h3><img src="'+b64('../CHUAN_VFX.png')+'">'+the('X · lửa quanh bàn tay, 9 khung',[('Ảnh 1','../CHUAN_VFX.png'),('Ảnh 2','X1_bong_tay_9_o.png')],LUA)+the('X · chấn đất, 6 khung',[('Ảnh 1','../CHUAN_VFX.png'),('Ảnh 2','X2_vung_ho_6_o.png')],CHAN)+the('X · hố: xóa con dấu (sửa nhỏ, chỉ kèm một ảnh)',[('Ảnh 1, tờ cần sửa','G_dang_X_ho.png')],HO)
for n,(t,f,a,b) in enumerate(S,1):
  p=f"{a}\n\n{C}\n\n{b}\n\n{Z}";md+=f"\n## {n}. {t} (Ảnh 2: `vfx_mau/{f}`)\n```\n{p}\n```\n"
  h+=the(f'{n}. {t}',[('Ảnh 2',f)],p)
open(R+'PROMPT_VFX_PHUC_MA.md','w').write(md);open(R+'PROMPT_VFX_PHUC_MA.html','w').write(h);print(len(h)//1024,'KB')
