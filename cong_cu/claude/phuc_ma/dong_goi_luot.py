# Hiệu ứng Lướt Phục Ma Bộ: V_luot_6_khung.png (1536x1024, 3x2 ô 512, nền đen) → vfx_luot.webp 3x2 ô 470x170, mép trước vành sáng ở (455,85)
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/bo_gang/V_luot_6_khung.png').convert('RGB')).astype('float32');A=np.clip((a.max(2)-7)/110,0,1);im=np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255),A*255])
o=np.zeros((340,1410,4),'float32')
for i,(X,Y) in enumerate(((478,257),(478,257),(498,254),(472,238),(476,238),(478,238))):
    c=np.pad(im[i//3*512:i//3*512+512,i%3*512:i%3*512+512],((0,0),(0,60),(0,0)));g=c[Y-85:Y+85,X-455:X+15];assert abs(g[...,3].sum()-c[...,3].sum())<c[...,3].sum()*.01,i;o[i//3*170:i//3*170+170,i%3*470:i%3*470+470]=g
Image.fromarray(o.round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_luot.webp',quality=92,method=6)
