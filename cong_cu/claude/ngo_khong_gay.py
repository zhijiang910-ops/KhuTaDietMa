#!/usr/bin/env python3
# Gậy Như Ý ánh sáng (VFX_GAY.png): 3 dải vừa hiện / trọn vẹn / tan, nền đen -> trong; lòng gậy giữ độ đặc tối thiểu
import os,numpy as np;from PIL import Image
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');a=np.asarray(Image.open(G+'/nguon/ngo_khong/VFX_GAY.png').convert('RGB')).astype(float)
R=[]
for cy,san in((229,.4),(509.5,.95),(796,.22)):
    y0=round(cy-54);c=a[y0:y0+108,72:1464];al=np.clip((c.max(2)-8)/247,0,1);yy,xx=np.mgrid[0:108,0:1392];d=abs(yy-(cy-y0));x=xx+72
    cap=((x>=88)&(x<=236)|(x>=1300)&(x<=1449))&(d<=45);than=(x>236)&(x<1300)&(d<=36);al=np.where(cap|than,np.maximum(al,san),al)
    R.append(np.dstack([(c/np.maximum(al,1e-3)[...,None]).clip(0,255),al*255]))
q=G+'/game/assets_v2/ngo_khong/gay_sang.webp';Image.fromarray(np.vstack(R).clip(0,255).astype('uint8'),'RGBA').save(q,quality=86,method=6);print(os.path.getsize(q))
