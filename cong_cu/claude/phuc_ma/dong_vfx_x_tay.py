"""Đóng vfx_x.webp (3x3 ô 512) từ tờ bàn tay ChatGPT nền xanh lá: python3 dong_vfx_x_tay.py"""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
v=np.asarray(Image.open(R+'nguon/khoa_art/ung_vien/vfx_X_tay_5.webp').convert('RGB')).astype(float)
g=v[...,1]-np.maximum(v[...,0],v[...,2]);al=np.clip(1-(g-25)/70,0,1)
v[...,1]=np.where(al<1,np.minimum(v[...,1],np.maximum(v[...,0],v[...,2])),v[...,1])
i=Image.fromarray(np.dstack([v,al*255]).astype('uint8'));O=Image.new('RGBA',(1536,1536))
LECH=[(0, 0), (-3, 0), (-6, 0), (0, -4), (-4, -4), (-6, -4), (-1, -6), (-4, -6), (-4, -6)] # lệch đầu hổ so với khung 0 (px tờ gốc)
K=512/418*1.01
for k in range(9):
  c,r=k%3,k//3;dx,dy=LECH[k];t=i.crop((c*418,r*418,c*418+418,r*418+418));n=round(418*K);t=t.resize((n,n),1);e=Image.new('RGBA',(512,512));e.paste(t,(round((512-n)/2-(dx+4)*K),round((512-n)/2-dy*K)));O.paste(e,(c*512,r*512))
O.save(R+'game/assets_v2/phuc_ma/vfx_x.webp',quality=90,method=6)
