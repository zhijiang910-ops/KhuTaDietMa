"""Đóng vfx_x.webp (3x3 ô 512) từ tờ bàn tay ChatGPT nền xanh lá: python3 dong_vfx_x_tay.py"""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
v=np.asarray(Image.open(R+'nguon/khoa_art/ung_vien/vfx_X_tay_3.webp').convert('RGB')).astype(float)
g=v[...,1]-np.maximum(v[...,0],v[...,2]);al=np.clip(1-(g-25)/70,0,1)
v[...,1]=np.where(al<1,np.minimum(v[...,1],np.maximum(v[...,0],v[...,2])),v[...,1])
i=Image.fromarray(np.dstack([v,al*255]).astype('uint8'));O=Image.new('RGBA',(1536,1536));n=int(512*1.04)
for k in range(9):
  c,r=k%3,k//3;t=i.crop((c*418,r*418,c*418+418,r*418+418)).resize((n,n),1);e=Image.new('RGBA',(512,512));e.paste(t,((512-n)//2-4,(512-n)//2+2));O.paste(e,(c*512,r*512))
O.save(R+'game/assets_v2/phuc_ma/vfx_x.webp',quality=90,method=6)
