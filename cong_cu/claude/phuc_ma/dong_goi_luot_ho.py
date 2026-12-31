"""Lướt hóa hổ: LUOT_HO_gpt.png 1536x1024, 3x2 ô 512 (tụ, phóng, co chân, tan, cuộn lại, bung ra) -> vfx_luot_ho.webp 3x2 ô 384.
Chỉ tách nền đen, thu đều; mép cắt thẳng ở chân lửa (ô 1, 5, 6) và mép trong hai cánh lửa ô 6 thì cho mờ dần, không vẽ thêm."""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';i=Image.open(R+'nguon/phuc_ma_v8/vfx_luot/LUOT_HO_gpt.png').convert('RGB');assert i.size==(1536,1024)
a=np.array(i).astype('float32');A=np.clip((a.max(2)-9)/110,0,1)
for n in range(6):
  y,x=n//3*512,n%3*512;q=A[y:y+512,x:x+512];assert max(q[0].max(),q[-1].max(),q[:,0].max(),q[:,-1].max())<.2,n+1
  if n in(0,4,5):q*=np.clip((390-np.arange(512))/22,0,1)[:,None]
  if n==5:u=np.arange(512);q*=np.where(u<259,np.clip((201-u)/20,0,1),np.clip((u-317)/20,0,1))[None]
p=np.dstack([np.minimum(a,A[...,None]*255),A*255]);p=np.dstack([np.array(Image.fromarray(p[...,k]).resize((1152,768),Image.LANCZOS)) for k in range(4)]);p[...,:3]/=np.maximum(p[...,3:]/255,.004)
O=R+'game/assets_v2/phuc_ma/vfx_luot_ho.webp';Image.fromarray(np.clip(p,0,255).astype('uint8')).save(O,quality=90,method=6,alpha_quality=95);print(os.path.getsize(O)//1024,'KB')
