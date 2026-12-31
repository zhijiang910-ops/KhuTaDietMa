"""Phục Hổ Hống: HO_HONG_gpt.png 1536x1024, 3x2 ô 512 (hàng 1 đầu hổ: tụ, gầm, tan; hàng 2 vòng chấn nhỏ, rộng, sắp tắt) -> vfx_ho_hong.webp 3x2 ô 384. Chỉ tách nền đen, thu đều, không đổi hình."""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/HO_HONG_gpt.png').convert('RGB');assert i.size==(1536,1024)
a=np.array(i).astype('float32');A=np.clip((a.max(2)-9)/110,0,1)
for y,x in((0,0),(0,512),(0,1024),(512,0),(512,512),(512,1024)):
  q=A[y:y+512,x:x+512];assert max(q[0].max(),q[-1].max(),q[:,0].max(),q[:,-1].max())<.2,(y,x)
p=np.dstack([np.minimum(a,A[...,None]*255),A*255]);p=np.dstack([np.array(Image.fromarray(p[...,k]).resize((1152,768),Image.LANCZOS)) for k in range(4)]);p[...,:3]/=np.maximum(p[...,3:]/255,.004)
O=R+'game/assets_v2/phuc_ma/vfx_ho_hong.webp';Image.fromarray(np.clip(p,0,255).astype('uint8')).save(O,quality=90,method=6,alpha_quality=95);print(os.path.getsize(O)//1024,'KB')
