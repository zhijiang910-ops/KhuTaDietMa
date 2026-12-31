"""Phụ họa cho Lướt hổ: LUOT_HO_PHU_gpt.png 1254x1254, 3x3 ô 418 (1-3 tàn ảnh hổ mờ dần, 4-6 lửa đạp đất: bật, bùng, tan, 7-9 vòng lửa quanh người) -> vfx_luot_phu.webp 3x2 ô 320, chỉ lấy hàng 1, 2 (vòng lửa hàng 3 thử rồi bỏ: cháy đè lên chân người sau khi màn lửa đã mở). Chỉ tách nền đen, thu đều."""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';i=Image.open(R+'nguon/phuc_ma_v8/vfx_luot/LUOT_HO_PHU_gpt.png').convert('RGB');assert i.size==(1254,1254)
a=np.array(i).astype('float32');A=np.clip((a.max(2)-9)/110,0,1)
p=np.dstack([np.minimum(a,A[...,None]*255),A*255]);p=np.dstack([np.array(Image.fromarray(p[...,k]).resize((960,960),Image.LANCZOS)) for k in range(4)]);p[...,:3]/=np.maximum(p[...,3:]/255,.004)
O=R+'game/assets_v2/phuc_ma/vfx_luot_phu.webp';Image.fromarray(np.clip(p,0,255).astype('uint8')[:640]).save(O,quality=90,method=6,alpha_quality=95);print(os.path.getsize(O)//1024,'KB')
