"""Đóng gói vết đất của chưởng trời X (lưới 2x2, ô 768x512, nền đen): python3 dong_goi_vet.py -> game/assets_v2/phuc_ma/vfx_x_dat.webp (ô 640x427)"""
import os,numpy as np
from PIL import Image,ImageFilter
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_gemini/T6_vet_dat_x_gpt.png').convert('RGB')).astype('float32')/255;W,H=640,427
o=lambda j:a[j//2*512:j//2*512+512,j%2*768:j%2*768+768]
m=Image.fromarray(((o(1).max(2)>.12)*255).astype('uint8')).filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.MinFilter(31)).filter(ImageFilter.GaussianBlur(20));M=np.array(m).astype('float32')/255   # vùng đất cháy đen
t=Image.new('RGBA',(W*2,H*2))
for j in range(4):
  c=o(j);l=np.clip((c.max(2)-.03)/.97,0,1);A=np.clip(l*1.6,0,1);C=c/np.maximum(A,.02)[...,None];S=.62*M;F=A+S*(1-A);rgb=np.clip((C*A[...,None]+np.array([.05,.03,.025])*(S*(1-A))[...,None]),0,1)
  y,x=np.mgrid[:512,:768];F*=np.clip(np.minimum(np.minimum(x,767-x),np.minimum(y,511-y))/16,0,1)
  q=np.dstack([rgb*(F/np.maximum(A+S*(1-A),1e-4))[...,None],F]);ch=[np.array(Image.fromarray(q[...,k]).resize((W,H),3)) for k in range(4)];q=np.dstack(ch);q[...,:3]/=np.maximum(q[...,3:],.004)
  t.paste(Image.fromarray((np.clip(q,0,1)*255).astype('uint8')),(j%2*W,j//2*H))
O=R+'game/assets_v2/phuc_ma/vfx_x_dat.webp';t.save(O,quality=86,method=6,alpha_quality=90);print(t.size,os.path.getsize(O)//1024,'KB')
