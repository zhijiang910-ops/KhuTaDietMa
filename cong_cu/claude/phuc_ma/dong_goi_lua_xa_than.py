# Vệt lửa li ti đỏ đan xanh ngọc (nội tại Xả Thân Hàng Ma, nhuộm đỏ thẫm, không còn xanh): V_LUA_DO_XANH_gpt.png lưới 4x3 ô 362 -> vfx_xa_than.webp 320x720 (4 cột thời điểm x 3 hàng kiểu, ô 80x240 = 120x360 gốc). Tách nền đen, thu 2/3.
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/V_LUA_DO_XANH_gpt.png').convert('RGB')).astype('float32');o=Image.new('RGBA',(320,720))
for j in range(3):
    for i in range(4):
        cx=round(362*i+183);q=a[j*362+1:j*362+361,cx-60:cx+60];n=a[j*362+1:j*362+361,i*362:i*362+362].max(2);m=q.max(2);print(j+1,i+1,'phần hình nằm trong ô cắt %.1f%%'%(100*(m>60).sum()/(n>60).sum()))
        A=np.clip((m-8)/190,0,1);p=np.dstack([(q/np.maximum(A,.02)[...,None]).clip(0,255)*A[...,None],A*255]);w=np.array(Image.fromarray(p.round().astype('uint8'),'RGBA').resize((80,240),Image.LANCZOS)).astype('float32');w[...,:3]/=np.maximum(w[...,3:]/255,1e-3);v=w[...,:3].max(2)/255;l=w[...,:3].min(2)/255;w[...,0]=255*v**.8;w[...,1]=255*(.09*v+.45*l);w[...,2]=255*(.10*v+.22*l);o.paste(Image.fromarray(w.clip(0,255).round().astype('uint8'),'RGBA'),(i*80,j*240))
O=R+'game/assets_v2/phuc_ma/vfx_xa_than.webp';o.save(O,lossless=True);print(os.path.getsize(O)//1024,'KB')
