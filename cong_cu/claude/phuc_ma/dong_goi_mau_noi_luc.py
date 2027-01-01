# Khung máu + nội lực: mẫu 2 (viền bát giác) của khung_2.png, ruột nhuộm từ dải đỏ bon_ruot.png. Nẹp giữa nâng 12px cho ống nội lực đủ chỗ viết số.
# Khung ra 1488x220; ống x 214..1372; máu y 47..109 (62), nội lực y 117..164 (47): khớp % trong hud_v2_hp.css
from PIL import Image,ImageFilter
import numpy as np
from scipy import ndimage as N
a=np.array(Image.open('nguon/phuc_ma_v8/goc/mau_noi_luc/khung_2.png').convert('RGB'))[271:491,24:1512].astype(float);R='game/assets_v2/combat_hud/'
t,s0,s1,b,xl,xr,dy=47,122,129,165,228,1362,12
strip=a[s0:s1,xl:xr].copy();a[s0-dy:s1+3,xl:xr]=a[t+15:t+15+(s1+3-s0+dy),xl:xr];a[s0-dy:s1-dy,xl:xr]=strip;s0-=dy;s1-=dy
m=a.max(-1);fg=N.binary_closing(np.pad(m>10,20),iterations=6);l,n=N.label(fg);fg=l==1+np.argmax(N.sum(fg,l,range(1,n+1)));fg=N.binary_fill_holes(fg)[20:-20,20:-20]
lo=np.zeros_like(m,bool);lo[t:b,xl-24:xr+40]=m[t:b,xl-24:xr+40]<30
for y0,y1 in((t,s0),(s1,b)):lo[y0:y1,xl+4:xr-4]=1
l,_=N.label(lo);lo=np.isin(l,[l[t+30,700],l[b-12,700]])
fg&=~lo;a[s0:s1,222:230]=strip[:,40:48];fg[s0:s1,222:232]=1;a[s0:s1,1358:1368]=strip[:,40:50];fg[s0:s1,1358:1368]=1
l,n=N.label(fg);fg=np.isin(l,1+np.where(N.sum(fg,l,range(1,n+1))>400)[0])
al=np.array(Image.fromarray((fg*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.6)))
Image.fromarray(np.dstack([a,al]).astype('uint8')).save(R+'mn_khung.webp',quality=92,method=6)
d=255*(np.array(Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/bon_ruot.png').convert('RGB').crop((32,558,1504,708)))/255.)**.78
lam=np.dstack([d[...,0]*.12+d[...,1]*.9,d[...,0]*.5+d[...,1]*.55,d[...,0]*1.02+12]).clip(0,255);W,OV=1158,80
v=(np.array(Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/bon_ruot.png').convert('RGB').crop((32,76,1504,227)).resize((1472,150)))/255.).max(-1)**.6;vang=np.dstack([v*255,v*216,v*128])
for ten,src,H in(('khien',vang,s0-t),('mau',d,s0-t),('noi',lam,b-s1)):
    w=round(1472*H/150);q=np.array(Image.fromarray(src.astype('uint8')).resize((w,H),Image.LANCZOS)).astype(float);o=np.zeros((H,W+w,3));x=0
    while x<W:
        k=np.ones(w)
        if x:k[:OV]=np.linspace(0,1,OV)
        k=k[None,:,None];o[:,x:x+w]=o[:,x:x+w]*(1-k)+q*k;x+=w-OV
    Image.fromarray(o[:,:W].astype('uint8')).save(R+f'mn_{ten}.webp',quality=92,method=6)
print(t,s0,s1,b)
