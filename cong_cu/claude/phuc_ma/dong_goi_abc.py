# Hiệu ứng A B C lửa: ABC_LUA_gpt.png 1254, 3x3 ô 418. Chỉ tách nền đen. Ra vfx_abc_don.webp 3x3 ô 380x310, mặt trước nắm đấm / đế chân ở (265,158)
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ABC_LUA_gpt.png').convert('RGB')).astype('float32');m=a.max(2);A=np.clip((m-9)/120,0,1)
im=Image.fromarray(np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255),A*255]).round().astype('uint8'),'RGBA').convert('RGBa')
GOC=[(275,209),(684,210),(1040,210),(250,624),(686,626),(1100,626),(283,1028),(706,1028),(1105,1030)];o=Image.new('RGBA',(1140,930))
for i,(x,y) in enumerate(GOC):
    r,k=i//3,i%3;z=1 if r==0 else 1.13;L=k*418-(20 if k else 0);b=im.crop((L,r*418,k*418+418,r*418+418));g=Image.new('RGBa',im.size);g.paste(b,(L,r*418))
    o.paste(g.transform((380,310),Image.AFFINE,(1/z,0,x-265/z,0,1/z,y-158/z),Image.BICUBIC).convert('RGBA'),(k*380,r*310))
o.save(R+'game/assets_v2/phuc_ma/vfx_abc_don.webp',quality=92,method=6)
