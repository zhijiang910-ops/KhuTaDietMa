"""Đóng vfx_x_ho.webp (3 ô 627x470: nóng, than, sắp tắt; tờ 4, không con dấu) và vfx_x_vong.webp (600, tờ 1) nền xanh lá."""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';G=R+'game/assets_v2/phuc_ma/'
def tach(f):
  v=np.asarray(Image.open(R+'nguon/khoa_art/ung_vien/'+f).convert('RGB')).astype(float).copy();g=v[...,1]-np.maximum(v[...,0],v[...,2]);al=np.clip(1-(g-25)/70,0,1)
  v[...,1]=np.where(al<1,np.minimum(v[...,1],np.maximum(v[...,0],v[...,2])),v[...,1]);return v,al
v,al=tach('vfx_X_ho_4.webp')
def ho(a,l): # vết xanh ngọc sót trong đá -> màu đất
  t=(l>0)&(a[...,1]>a[...,0]+18);a[t]=(51,47,58);return a
i=lambda a,l:Image.fromarray(np.dstack([a,l*255]).astype('uint8'))
O=Image.new('RGBA',(1881,470))
for k,(x,y) in enumerate(((0,0),(627,0),(0,627))):
  a=v[y+70:y+540,x:x+627].copy();l=al[y+70:y+540,x:x+627];O.paste(i(ho(a,l),l),(k*627,0))
O.save(G+'vfx_x_ho.webp',quality=90,method=6)
v,al=tach('vfx_X_ho_1.webp');a,l=v[640:1220,640:1240],al[640:1220,640:1240];c=i(a,l);b=c.getbbox();c=c.crop(b);n=max(c.size);q=Image.new('RGBA',(n,n));q.paste(c,((n-c.width)//2,(n-c.height)//2));w=Image.new('RGBA',(600,600));w.paste(q.resize((584,584),1),(8,8));w.save(G+'vfx_x_vong.webp',quality=90,method=6)
