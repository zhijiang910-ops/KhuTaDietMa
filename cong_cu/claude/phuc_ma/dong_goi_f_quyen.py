# Lửa cú đấm (A, B và loạt đấm F): F_dam_lua_rieng_gpt.png 1536x1024, ô 512, 5 khung. Chỉ tách nền đen. Ra vfx_f_quyen.webp 3x2 ô 440x340, MẶT TRƯỚC nắm đấm ở (292,172)
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F_dam_lua_rieng_gpt.png').convert('RGB')).astype('float32');m=a.max(2);A=np.clip((m-9)/120,0,1);rgb=(a/np.maximum(A,.02)[...,None]).clip(0,255);im=np.dstack([rgb,A*255])
GOC=[(335,234),(376,232),(376,234),(355,232),(356,230)];o=np.zeros((680,1320,4),'float32')
for i,(x,y) in enumerate(GOC):
    g=im[i//3*512:i//3*512+512,i%3*512:i%3*512+512];p=np.pad(g,((100,100),(100,100),(0,0)));X,Y=100+x-292,100+y-172;c=p[Y:Y+340,X:X+440];o[i//3*340:i//3*340+340,i%3*440:i%3*440+440]=c;print(i+1,'sót',round(float(g[...,3].sum()-c[...,3].sum())/255))
Image.fromarray(o.round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_f_quyen.webp',quality=92,method=6)
