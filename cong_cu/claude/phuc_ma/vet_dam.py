"""Vệt đâm thương của Thủ Lĩnh Âm Binh: thép trắng lạnh ở lõi, sợi đỏ máu rách quanh, viền mực tối. Ra game/assets_v2/quai/vet_dam.webp (512x120, đầu nhọn bên PHẢI)."""
import numpy as np
from PIL import Image,ImageFilter
R=np.random.default_rng(7);K=2;W,H=512*K,120*K;C=np.zeros((H,W,4));cy=H/2
def soi(y0,y1,x0,x1,w,c,a,cong=0):
  x=np.arange(int(x0),int(x1));u=np.clip((x-x0)/(x1-x0),0,1);y=y0+(y1-y0)*u**1.6+cong*np.sin(np.pi*u);r=w*np.clip(u/.35,0,1)**.8*np.clip((1-u)/.18,0,1)**.7+.25
  yy=np.arange(H)[:,None];m=np.clip(r-abs(yy-y)+.5,0,1)*a*np.clip(u/.25,0,1);s=C[:,int(x0):int(x1)];
  s[...,:3]=s[...,:3]*(1-m[...,None])+np.array(c)*m[...,None];s[...,3]=s[...,3]+m*(1-s[...,3])
for i in range(26):  # mực tối ngoài cùng
  o=R.normal(0,26*K);soi(cy+o,cy+o*.12,R.uniform(0,150)*K,R.uniform(380,500)*K,R.uniform(2,6)*K,(26,8,12),.75,R.normal(0,4)*K)
for i in range(46):  # sợi máu
  o=R.normal(0,19*K);soi(cy+o,cy+o*.08,R.uniform(0,220)*K,R.uniform(390,508)*K,R.uniform(.8,3.4)*K,[(120,10,18),(176,20,24),(214,44,36)][R.integers(3)],R.uniform(.55,.95),R.normal(0,3)*K)
for i in range(16):  # thép
  o=R.normal(0,6*K);soi(cy+o,cy,R.uniform(60,260)*K,R.uniform(470,511)*K,R.uniform(.6,2.2)*K,[(176,196,204),(226,234,236)][R.integers(2)],.85)
soi(cy,cy,130*K,511*K,4*K,(250,250,244),1)
im=Image.fromarray(np.dstack([C[...,:3],C[...,3]*255]).clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7)).resize((512,120),Image.LANCZOS);im.save('game/assets_v2/quai/vet_dam.webp',quality=92,method=6)
