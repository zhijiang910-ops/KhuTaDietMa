# F cú đấm cuối: mãnh hổ phóng từ nắm đấm. F_cu_moc_9_khung_gpt.png 1254, 3x3 ô 418. Ra vfx_f_ho.webp 3x3 ô 430x420, gốc lửa (nắm đấm) ở (30,320)
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F_cu_moc_9_khung_gpt.png').convert('RGB')).astype('float32');m=a.max(2);A=np.clip((m-9)/120,0,1);rgb=(a/np.maximum(A,.02)[...,None]).clip(0,255);im=np.dstack([rgb,A*255])
o=np.zeros((1260,1290,4),'float32');P=[]
for i in range(9):
    g=im[i//3*418:i//3*418+418,i%3*418:i%3*418+418];y,x=np.where(g[...,3]>150);k=x<x.min()+10;P.append((int(x.min()),int(np.median(y[k]))));print(i+1,P[-1],'phải',x.max(),'trên',y.min())
gx,gy=P[2]
for i in range(9):
    g=im[i//3*418:i//3*418+418,i%3*418:i%3*418+418];X,Y=(P[i] if i<6 else P[5]);p=np.pad(g,((200,200),(200,200),(0,0)));X+=200-30;Y+=200-320;o[i//3*420:i//3*420+420,i%3*430:i%3*430+430]=p[Y:Y+420,X:X+430]
Image.fromarray(o.round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_f_ho.webp',quality=92,method=6)
