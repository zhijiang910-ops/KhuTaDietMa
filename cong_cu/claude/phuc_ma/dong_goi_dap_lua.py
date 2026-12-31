# Vệt lửa đạp chân của Lướt: LUOT_DAP_LUA_gpt.png (1536x1024, 2x2, nền đen) -> vfx_dap_lua.webp 2x2 ô 720x200, mặt đất ở y=184
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/LUOT_DAP_LUA_gpt.png').convert('RGB');assert i.size==(1536,1024)
a=np.array(i).astype('float32');A=np.clip((a.max(2)-7)/110,0,1);im=np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255),A*255]);o=np.zeros((400,1440,4),'float32')
for k,y in enumerate((383,383,857,857)):
    X=k%2*768+20;o[k//2*200:k//2*200+200,k%2*720:k%2*720+720]=im[y-184:y+16,X:X+720]
Image.fromarray(o.round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_dap_lua.webp',quality=92,method=6)
