# Lửa chéo bập bùng (V): V_LUA_CHEO_gpt.png lưới 4x3 ô 362 -> vfx_lua_cheo.webp 960x720 (ô 240). In gốc lửa từng ô để neo
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/V_LUA_CHEO_gpt.png').convert('RGB')).astype('float32');o=Image.new('RGBA',(960,720))
for j in range(3):
    for i in range(4):
        q=a[j*362:j*362+362,i*362:i*362+362].copy();m=q.max(2);y,x=np.where(m>70);b=y.max();print(j,i,'gốc',round(x[y>b-4].mean()),b,'mép',x.min(),x.max(),y.min())
        A=np.clip((m-8)/190,0,1);p=np.dstack([(q/np.maximum(A,.02)[...,None]).clip(0,255)*A[...,None],A*255]);w=np.array(Image.fromarray(p.round().astype('uint8'),'RGBA').resize((240,240),Image.LANCZOS)).astype('float32');w[...,:3]/=np.maximum(w[...,3:]/255,1e-3);o.paste(Image.fromarray(w.clip(0,255).round().astype('uint8'),'RGBA'),(i*240,j*240))
O=R+'game/assets_v2/phuc_ma/vfx_lua_cheo.webp';o.save(O,lossless=True);print(os.path.getsize(O)//1024,'KB')
