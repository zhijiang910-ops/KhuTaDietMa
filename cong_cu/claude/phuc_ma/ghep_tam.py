"""Ghép HAI tấm 3x2 (ô 512, 6 khung mỗi tấm) thành lưới 4x3 để do_quai.py và dong_goi_quai.py dùng như cũ.
python3 ghep_tam.py <tấm 1> <tấm 2> <ra.png>        thứ tự khung 1-6 rồi 7-12
ChatGPT hay đặt đất hàng trên và hàng dưới lệch nhau: mỗi hàng được dời thẳng đứng (không phóng, không méo) cho đất về cùng một đường.
Khung nào chạm mép ô (vũ khí lấn sang ô bên) thì DỪNG, vì cắt ô là cụt hình; CHO=1 để ghép dù sao (chỉ khi thử).
PHONG=1,0.83: phóng ĐỀU cả tấm (tấm 1, tấm 2) khi hai tấm vẽ khác cỡ, tính từ cỡ đầu đo được; đất giữ nguyên chỗ.
Hình ChatGPT không có dấu sao: đóng gói nhớ đặt SAO=0, kẻo xương trắng ở khung chết bị gỡ nhầm."""
import sys,os,numpy as np
from PIL import Image
O=512;DAT=455;k=[];nen=None;loi=[];PH=[float(z) for z in os.environ.get('PHONG','1,1').split(',')]
for t,p in enumerate(sys.argv[1:3]):
  im=Image.open(p).convert('RGB');im=im if im.size==(3*O,2*O) else im.resize((3*O,2*O),Image.LANCZOS);a=np.array(im).astype(float);g=np.median(a[:8].reshape(-1,3),0)
  m=np.abs(a-g).max(2)>24
  for h in(0,1):
    day=[];c=[]
    for j in range(3):
      s=(slice(h*O,h*O+O),slice(j*O,j*O+O));q=m[s];y=np.where(q.sum(1)>3)[0];n=t*6+h*3+j+1;c.append(a[s]);day.append(y.max())
      if min(q[:,0].sum(),1)+min(q[:,-1].sum(),1)+min(q[0].sum(),1)+min(q[-1].sum(),1):loi.append(n)
    d=int(np.median(day));print(f'tấm {t+1} hàng {h+1}: đất ở {d}, từng khung {day}, dời {DAT-d:+d}')
    for u in c:
      r=PH[t];q=Image.fromarray(u.astype('uint8'));q=q if r==1 else q.resize((round(O*r),round(O*r)),Image.LANCZOS);v=Image.new('RGB',(O,O),tuple(int(round(z)) for z in g))
      v.paste(q,(round((O-q.width)/2),round(DAT-d*r)));v=np.array(v).astype(float)
      if nen is None:nen=g
      k.append(np.clip(v+(nen-g),0,255))
if loi:print('CHẠM MÉP Ô, khung',loi);os.environ.get('CHO') or sys.exit(1)
Image.fromarray(np.vstack([np.hstack(k[r*4:r*4+4]) for r in range(3)]).astype('uint8')).save(sys.argv[3])
