# Soát TOÀN BỘ khung Phục Ma, chạy bắt buộc sau mỗi lần thêm hình: cỡ đầu, chân chạm đất, màu tóc/da/đồng/đỏ/áo so với khung đứng, viền xanh sót, đốm rời. python3 soat_khung.py
import cv2,numpy as np
from do_dau import D,A,TEN,lay
B=lambda i:np.asarray(A.crop((D['f'][i][0],D['f'][i][1],D['f'][i][0]+D['f'][i][2],D['f'][i][1]+D['f'][i][3])))
def nhom(a):
    o=a[...,3]>220;L=cv2.cvtColor((a[...,:3]/255).astype('float32'),cv2.COLOR_RGB2LAB);l,x,y=L[...,0],L[...,1],L[...,2];h=np.degrees(np.arctan2(y,x))
    H=a.shape[0];ro=np.arange(H)[:,None]*np.ones(a.shape[1]);d=dict(da=o&(l>62)&(x>8)&(y>18)&(h<72),dong=o&(l>34)&(l<66)&(y>22)&(h>70),do=o&(x>24)&(l>22)&(h<48)&(l<58),toi=o&(l>14)&(l<36)&(abs(x)<9)&(y<14))
    return {k:(L[m].mean(0) if m.sum()>60 else None) for k,m in d.items()}
g=nhom(B(0));loi=[]
for i in range(len(D['f'])):
    a=B(i);n=nhom(a);t=TEN.get(i,'?');c=[]
    for k,v in n.items():
        if v is None:continue
        e=np.linalg.norm(v-g[k])
        if e>5:c.append(f'màu {k} lệch {e:.1f}')
    al=a[...,3]>100;xanh=(al&(a[...,1].astype(int)-np.maximum(a[...,0],a[...,2])>25)).sum()
    if xanh>3:c.append(f'viền xanh {xanh} điểm')
    A4=a[...,3];mep=(A4>40)&(cv2.erode((A4>250).astype('uint8'),np.ones((5,5)))==0);tim=(mep&(np.minimum(a[...,2],a[...,0]).astype(int)-a[...,1]>9)).sum()
    if tim>6:c.append(f'viền tím {tim} điểm')
    k,_,s,_=cv2.connectedComponentsWithStats(al.astype('uint8'));r=[int(q[4]) for q in s[1:] if q[4]<400]
    if r:c.append(f'đốm rời {r[:4]}')
    y=D['f'][i][5]+D['f'][i][3]
    if y!=0:c.append(f'chân cách đất {-y}')
    if c:loi.append(f'{i:2d} {t}: '+' · '.join(c))
print(len(D['f']),'khung;',len(loi),'khung có điểm cần xem');print('\n'.join(loi))
# bảng trải mọi khung trên lưới đất 20 px để SOI MẮT (chiều dài chân, tay, nét): /tmp/soat.png
from PIL import Image,ImageDraw
o=Image.new('RGB',(2090,1250),(70,66,62));q=ImageDraw.Draw(o)
for i in range(len(D['f'])):
    f=D['f'][i];x,y=95+i%10*209,240+i//10*250
    if i%10==0:
        for k in range(0,221,20):q.line((0,y-k,2090,y-k),fill=(96,91,85) if k%100 else (150,140,120))
    im=A.crop((f[0],f[1],f[0]+f[2],f[1]+f[3]));o.paste(im,(x+f[4],y+f[5]),im);q.text((x-85,y-232),TEN.get(i,'?'),fill=(230,220,190))
o.save('/tmp/soat.png')
