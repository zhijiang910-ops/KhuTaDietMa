# Lửa bốc hơi từ vết tay X: X_BOC_HOI_gpt.png (1536x1024, 4x2 ô 384x512, nền đen) -> vfx_x_hoi.webp 4x2 ô 90x230, chân lửa ở (45,220)
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/X_BOC_HOI_gpt.png').convert('RGB');assert i.size==(1536,1024)
a=np.array(i).astype('float32');A=np.clip((a.max(2)-7)/110,0,1);im=Image.fromarray(np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255),A*255]).round().astype('uint8'),'RGBA');o=Image.new('RGBA',(360,460))
for k in range(8):
    x,y=k%4*384+102,k//4*512+32;o.paste(im.crop((x,y,x+180,y+460)).convert('RGBa').resize((90,230),Image.LANCZOS).convert('RGBA'),(k%4*90,k//4*230))
o.save(R+'game/assets_v2/phuc_ma/vfx_x_hoi.webp',quality=92,method=6)
