"""Đổi chân bằng sáng tối: AI hay vẽ hai bước cùng một chân. Chân GẦN sáng, chân XA tối; hoán sáng tối ở khung bước 2 là mắt đọc thành đổi chân.
python3 -I doi_chan.py <thư mục ảnh kiểm>   (đọc bản gốc trong git lần đầu ở _goc/, ghi đè tấm trong khung_moi/)
Mỗi vùng: (tên, [x0,y0,x1,y1] theo px tấm, hệ số). >1 làm sáng, <1 làm tối. Bỏ qua nền, nét đen và vải đỏ (r-g > do)."""
import sys,os,shutil,numpy as np
from PIL import Image
from scipy import ndimage as nd
K=os.path.dirname(os.path.abspath(__file__))+'/../../../nguon/quai_moi/khung_moi/'
h=1254/1100;k=1.28;v=1536/780
V={'hung_thi/01_Dung_va_di_4_khung.png':(h,0,0,34,[((878,925,995,1068),.5),((655,985,745,1060),1.55)]),
 'ke_dat_xac/01_Dung_va_le_buoc_6_khung.png':(k,0,1100,40,[((594,1778,668,1866),.52),((940,1778,1024,1868),.52),((866,1805,938,1866),1.7)]),
 'vai_ma/01_Dung_va_chay_lach_bach_6_khung.png':(v,1100,0,99,[((1489,437,1546,486),.55),((1420,440,1471,482),1.2),((1690,422,1738,486),.55)])}
S=sys.argv[1]
for f,(s,ox,oy,do,L) in V.items():
  g=K+os.path.dirname(f)+'/_goc/'+os.path.basename(f)
  if not os.path.exists(g):os.makedirs(os.path.dirname(g),exist_ok=True);shutil.copy(K+f,g)
  a=np.array(Image.open(g).convert('RGB')).astype(float);bg=np.median(a[:8].reshape(-1,3),0);o=a.copy()
  lb,n=nd.label(np.abs(a-bg).max(2)<14);z=nd.sum(lb>0,lb,range(1,n+1));nen=nd.binary_dilation(np.isin(lb,1+np.where(z>150)[0]),iterations=2)
  for (x0,y0,x1,y1),q in L:
    x0,x1=[round((x-ox)*s) for x in(x0,x1)];y0,y1=[round((y-oy)*s) for y in(y0,y1)];c=a[y0:y1,x0:x1];l=c.mean(2)
    m=~nen[y0:y1,x0:x1]&(c[...,0]-c[...,1]<do)&(l>24);print(f[:12],(x0,y0),q,'sáng trung bình',round(l[m].mean()),'->',round(min(l[m].mean()*q,255)))
    w=nd.gaussian_filter(m.astype(float),.7)[...,None];o[y0:y1,x0:x1]=c*(1-w)+np.minimum(c*q,235)*w
  r=Image.fromarray(o.clip(0,255).astype('uint8'));r.save(K+f);r.save(S+'/dc_'+f.split('/')[0]+'.png')
