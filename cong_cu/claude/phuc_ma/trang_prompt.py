"""Dựng trang gửi prompt vẽ lại mẫu (7 con trong game, 4 mẫu để dành, Tứ Tổ): python3 trang_prompt.py <ra.html> [nhóm, vd 1]. Nội dung từng con sửa ở CON, khối chung ở KHUNG."""
import sys,os,base64,io,html
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';Q=R+'nguon/quai_moi/'
CON=[ # nhóm, tên, ảnh, số viền, nhỏ?, riêng
(1,'Cương Thi','CUONG_THI_mau',12,1,'mắt xanh ngọc sáng gắt, nanh dài hơn, móng tay dài nhọn, lá bùa to che một mắt, vạt áo rách nhọn.'),
(1,'Ma Nữ','MA_NU_mau',10,1,'tóc đen gom 8 tới 10 lọn lớn nhọn, không sợi rời; áo trắng ngà rách nhọn, nửa dưới tan thành vài dải vải nhọn, có viền đen đủ; bỏ hai làn khói; miệng há, mắt trắng lục sáng gắt.'),
(1,'Sư Tử Đá','CHO_DA_mau',15,1,'bờm là 7 tới 9 cuộn đá lớn; thân là khối đá to, chỉ 3 vết nứt lớn; rêu là vài mảng phẳng; mắt sáng xanh, nanh to, vuốt đá nhọn.'),
(1,'Kẻ Dắt Xác','XAC_DEO_CHUONG_mau',11,1,'tóc gom lọn lớn; hốc mắt đen sâu có đốm sáng nhỏ; chuông đồng to rõ, xích ít mắt mà to; vạt áo rách nhọn.'),
(1,'Vại Ma','VAI_MA_mau',16,1,'vại là khối lớn, 3 tới 4 vết nứt to; miệng lởm chởm nhọn; lửa lục là mảng phẳng sắc mép; tay chân rơm gom bó lớn.'),
(1,'Người Giấy','NGUOI_GIAY_mau',14,1,'mặt giấy gập góc cạnh, nụ cười rộng rợn, hai má đỏ tròn, mắt lục sáng; khung tre to, ít đốt; áo giấy rách nhọn.'),
(1,'Thủ Lĩnh Âm Binh','THU_LINH_AM_BINH_CHOT',8,1,'là thủ lĩnh nên nặng nề hơn lính; một hốc mắt đen rỗng, một mắt đỏ gắt; nón lá rách mép nhọn, đổ bóng đen lên trán; cờ và khăn đỏ rách nhọn; giáp có 2 vết chém to; mũi thương có vệt sáng bạc.'),
(2,'Đèn Lồng Ma','DEN_LONG_mau',18,1,'thân đèn là khối lớn, ít nan ngang; miệng rách đầy răng nhọn; lửa lục là mảng phẳng sắc mép; bỏ các làn khói; một mắt to sáng gắt; tua giấy gom 5 tới 6 dải nhọn.'),
(2,'Ván Quan Tài','VAN_QUAN_TAI_mau',9,1,'ván là khối lớn, 3 tới 4 vết nứt to, bỏ vân gỗ nhỏ; bỏ hai chữ khắc trên ván, thay bằng vết cào to; một mắt trắng gắt trong hốc đen đặc; tay xác móng dài nhọn; vải rách nhọn.'),
(2,'Ma Nón','MAM_CAY_DOI_NON_mau',11,1,'nón là khối lớn, chỉ vài đường đan to; bỏ các làn gió và khói; mắt sáng gắt dưới bóng đen của nón; thân mầm cây vài mảng rêu phẳng; lá bùa ít mà to.'),
(2,'Thi Quan','THI_QUAN_CHOT',8,1,'đầu kể cả mũ bằng khoảng 30% chiều cao người; lông công đơn giản thành mảng; bổ tử hình hạc vẽ thành mảng lớn; vạt áo ít nếp, rách nhọn; mắt đỏ gắt, nanh dài, móng tay dài.'),
(3,'Doanh Câu','DOANH_CAU_CHOT',6,0,'bớt một nửa hoa văn vuông nhỏ, giữ hoa văn lớn ở ngực, đai và bia; mắt sáng gắt dưới mũ; râu gom lọn lớn nhọn; khối người nặng như tảng đá.'),
(3,'Hậu Khanh','HAU_KHANH_CHOT',6,0,'bớt một nửa hoa văn vuông nhỏ; tóc trắng gom lọn lớn nhọn; cờ rách mép nhọn; mặt má hóp, mắt sáng gắt.'),
(3,'Hạn Bạt','HAN_BAT_CHOT',6,0,'bớt một nửa hoa văn viền áo; tóc gom lọn lớn nhọn; con quạ và vòng mặt trời sau lưng thành mảng lớn, mắt quạ sáng cam; mặt lạnh, mắt sáng gắt.'),
(3,'Tướng Thần','TUONG_THAN_CHOT',6,0,'là trùm cuối, khổng lồ; cơ bắp chia khối lớn, bỏ vân da và thớ gỗ; gạc to ít nhánh, đầu nhọn; tim đỏ hắt ánh đỏ phẳng lên xương sườn; rồng trên áo choàng vẽ đơn giản thành mảng.')]
def prompt(n,f,so,nho,rieng):
  tl='GIỮ NGUYÊN của ảnh 3: thiết kế, tư thế, hướng quay mặt, trang phục, đồ cầm, màu chính, tỉ lệ đầu với thân, số tay chân và ngón. Không thêm đồ mới.' if nho else 'GIỮ NGUYÊN của ảnh 3: thiết kế, tư thế, hướng quay mặt, trang phục, đồ mang, màu chính, số tay chân và ngón. Không thêm đồ mới.\n\nSỬA TỈ LỆ ĐẦU: đầu từ đỉnh mũ hoặc đỉnh tóc tới cằm bằng khoảng 27% chiều cao người, như ảnh 2. Không tính sừng, gạc, cờ, vật đeo sau lưng. Phóng đều cả khối đầu, mặt, mũ, râu tóc. Thân vẫn đồ sộ, tay chân giữ nguyên.'
  vi=f'dày khoảng {so} px khi con quái cao 900 px trong ảnh.'+(' Con này trong game nhỏ nên viền phải dày như vậy.' if so>=9 else '')
  ct='Chi tiết ít và TO, thu nhỏ còn 90 px vẫn đọc được.' if nho else 'Chi tiết vừa phải, mỗi chi tiết phải đủ to để thu nhỏ còn 250 px vẫn đọc được.'
  return f'''Ảnh 1 là NHÂN VẬT CHÍNH của game tôi, chuẩn nét vẽ. Ảnh 2 là trùm đã vẽ đúng chuẩn, xem để biết quái dữ tợn mà vẫn cùng nét thì ra sao. Ảnh 3 là "{n}", con CẦN VẼ LẠI.

Vẽ lại đúng MỘT con ở ảnh 3 bằng cách vẽ của ảnh 1 và ảnh 2. Không vẽ nhân vật ở ảnh 1 và ảnh 2.

{tl}

CÁCH VẼ:
- Viền ngoài đen đặc, liền, dứt khoát, {vi} Nét trong mảnh bằng một nửa, ít nét.
- Mỗi chất liệu đúng 3 mức sáng, vừa, tối, ranh giới SẮC. Không chuyển bóng mềm, không vân li ti, không vết bẩn.
- {ct} Tóc và vải gom lọn lớn, đầu nhọn.
- Mảng đen đặc mép sắc ở chỗ khuất: dưới mũ hoặc tóc, dưới cằm, nách, trong lòng áo, giữa hai chân. Khoảng một phần tư người.
- Vệt sáng gắt, gọn ở mép. Ánh sáng chính từ trên xuống. Màu lạnh, u ám.
- Mặt dữ: gờ mày hạ thấp, hốc mắt đen sâu, mắt sáng nhỏ và gắt.

RIÊNG CON NÀY: {rieng}

Ảnh vuông, độ phân giải cao nhất, trọn người kể cả vũ khí và tà áo, cách mép ít nhất 50 px, nền xám trơn #808080, không bóng đổ, không khói, không hiệu ứng, không chữ ngoài chữ vốn có trên bùa, cờ, bia của ảnh 3.'''
def anh(p):
  im=Image.open(p).convert('RGBA');g=Image.new('RGBA',im.size,(128,128,128,255));g.alpha_composite(im);b=io.BytesIO();g=g.convert('RGB');g.thumbnail((1280,1280));g.save(b,'JPEG',quality=93);return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
T={1:('Làm một lượt: 7 con đang trong game','Hung Thi đã có mẫu. Đủ 7 hình thì dựng cảnh trận để duyệt, duyệt xong mới vẽ khung.'),2:('Cùng lượt: 4 mẫu để dành, chưa vào game','Cũng lệch nét. Làm luôn cho hết, hoặc để cuối lượt.'),3:('Làm sau: Tứ Tổ Cương Thi','Chưa gửi bây giờ.')}
if __name__=='__main__':
  A=anh(R+'nguon/phuc_ma_v8/master/MASTER_GANG.png');B=anh(Q+'HUNG_THI_NET_CHOT.png');o=[];g0=0
  for k,(g,n,f,so,nho,r) in enumerate(CON):
    if len(sys.argv)>2 and str(g) not in sys.argv[2]:continue
    assert os.path.exists(Q+f+'.png'),f
    if g!=g0:o.append(f'<h2>{T[g][0]}</h2><p class="m">{T[g][1]}</p>');g0=g
    o.append(f'<section><div class="t"><h3>{n}</h3><button data-k="{k}">Chép prompt</button></div><div class="a"><figure><img src="{anh(Q+f+".png")}" alt="{n}"><figcaption>Ảnh 3: {f}</figcaption></figure></div><textarea id="p{k}" readonly rows="9">{html.escape(prompt(n,f,so,nho,r))}</textarea></section>')
  open(sys.argv[1],'w').write('''<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prompt vẽ lại quái</title><style>
*{box-sizing:border-box}body{margin:0 auto;max-width:860px;padding:20px 16px 60px;background:#1b1a1f;color:#e9e3d8;font:16px/1.5 system-ui,sans-serif}h1{font-size:24px;margin:0 0 6px}h2{font-size:20px;margin:34px 0 0;color:#e9b35c}h3{font-size:18px;margin:0}.m{color:#b3aca0;margin:4px 0 12px}
section{background:#26242b;border-radius:10px;padding:14px;margin:12px 0}.t{display:flex;justify-content:space-between;align-items:center;gap:12px}button{min-height:44px;padding:0 18px;border:0;border-radius:8px;background:#b8432f;color:#fff;font:600 16px system-ui;cursor:pointer}button:focus-visible{outline:3px solid #e9b35c}button.ok{background:#3c7a4e}
.a{display:flex;gap:10px;margin:12px 0}figure{margin:0;flex:1;max-width:260px}img{width:100%;border-radius:6px;display:block}figcaption{font-size:13px;color:#b3aca0;margin-top:4px;overflow-wrap:anywhere}textarea{width:100%;background:#17161a;color:#d9d3c8;border:1px solid #3b3842;border-radius:8px;padding:10px;font:14px/1.5 ui-monospace,monospace;resize:vertical}</style></head><body>
<h1>Prompt vẽ lại quái</h1><p class="m">Mỗi con mở một cuộc trò chuyện mới. Gửi kèm đúng thứ tự: ảnh 1, ảnh 2 (dùng chung cho mọi con), rồi ảnh 3 của con đó. Nhấn giữ vào ảnh để lưu.</p>
<section><h3>Hai ảnh dùng chung</h3><div class="a"><figure><img src="'''+A+'''" alt="Nhân vật chính"><figcaption>Ảnh 1: MASTER_GANG</figcaption></figure><figure><img src="'''+B+'''" alt="Hung Thi"><figcaption>Ảnh 2: HUNG_THI_NET_CHOT</figcaption></figure></div></section>'''+''.join(o)+'''
<script>document.addEventListener('click',async function(e){var b=e.target.closest('button[data-k]');if(!b)return;var t=document.getElementById('p'+b.dataset.k),ok=false;try{await navigator.clipboard.writeText(t.value);ok=true}catch(x){t.focus();t.select();t.setSelectionRange(0,t.value.length);try{ok=document.execCommand('copy')}catch(y){}}b.textContent=ok?'Đã chép':'Chữ đã bôi đen, tự chép';b.classList.toggle('ok',ok);setTimeout(function(){b.textContent='Chép prompt';b.classList.remove('ok')},2500)})</script></body></html>''');print(len(CON),'con',os.path.getsize(sys.argv[1])//1024,'KB')
