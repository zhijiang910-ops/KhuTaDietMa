# Một hạt châu lấy nguyên từ tấm Q (vfx_q.webp, hạt lớn khung 9), 3 mức: thường, sáng nhẹ, sáng mạnh. Ra vfx_hat.webp 144x48
import numpy as np,os
from PIL import Image
O=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/game/assets_v2/phuc_ma/'
a=np.array(Image.open(O+'vfx_q.webp').convert('RGBA')).astype('float32');cx,cy,r=1035,1070,33.5;c=a[cy-36:cy+36,cx-36:cx+36].copy()
Y,X=np.mgrid[-36:36,-36:36];d=np.hypot(X+.5,Y+.5);c[...,3]*=np.clip(r-d+.5,0,1);o=Image.new('RGBA',(144,48))
for i,(k,t,m) in enumerate([(1.12,0,0),(1.5,14,.10),(1.75,30,.30)]):
    q=c.copy();q[...,:3]=q[...,:3]*k+t;q[...,:3]+=(np.array([255,214,120])-q[...,:3])*(m*np.clip(1-d/30,0,1))[...,None]
    q=q.clip(0,255);A=q[...,3:]/255;p=Image.fromarray(np.dstack([q[...,:3]*A,q[...,3]]).round().astype('uint8'),'RGBA');p=np.array(p.resize((48,48),Image.LANCZOS)).astype('float32');p[...,:3]/=np.maximum(p[...,3:]/255,1e-3);o.paste(Image.fromarray(p.clip(0,255).astype('uint8'),'RGBA'),(i*48,0))
o.save(O+'vfx_hat.webp',lossless=True)
