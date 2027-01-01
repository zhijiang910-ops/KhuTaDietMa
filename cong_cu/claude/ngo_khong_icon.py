# Sáu icon chiêu Ngộ Không: cắt đúng vòng tròn từng ô -> 192 px
import os,numpy as np;from PIL import Image
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');I=Image.open(G+'/nguon/ngo_khong/ICON_6.png').convert('RGB');a=np.asarray(I).max(2)
for i,n in enumerate(['basic','dash','q','f','x','r']):
    x0,y0=i%3*512,i//3*512;c=a[y0+(0 if i<3 else -12):y0+512,x0:x0+512]>14;xs=np.nonzero(c.sum(0)>6)[0];ys=np.nonzero(c.sum(1)>6)[0];cx,cy=x0+(xs[0]+xs[-1])/2,y0+(0 if i<3 else -12)+(ys[0]+ys[-1])/2;r=max(xs[-1]-xs[0],ys[-1]-ys[0])/2;r=min(r,246);print(n,cx,cy,r)
    I.crop((round(cx-r),round(cy-r),round(cx+r),round(cy+r))).resize((192,192),Image.LANCZOS).save(G+f'/game/assets_v2/ngo_khong/nk_{n}.webp',quality=88,method=6)
