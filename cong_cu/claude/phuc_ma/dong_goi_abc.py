# Hiệu ứng A B C: ABC_vfx_rieng_gpt.png 1254, 3x3 ô 418. Chỉ tách nền đen. Ra vfx_abc_don.webp 3x3 ô 300x310, mặt trước nắm đấm / đế chân ở (185,158)
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ABC_vfx_rieng_gpt.png').convert('RGB')).astype('float32');m=a.max(2);A=np.clip((m-9)/120,0,1);rgb=(a/np.maximum(A,.02)[...,None]).clip(0,255);im=np.dstack([rgb,A*255])
GOC=[(291,197),(652,192),(1030,184),(290,612),(663,608),(1050,608),(292,990),(690,1003),(1078,1009)];o=np.zeros((930,900,4),'float32')
for i,(x,y) in enumerate(GOC):
    r,k=i//3,i%3;g=np.zeros_like(im);s=np.s_[r*418:r*418+418,k*418-(k>0)*20:k*418+418];g[s]=im[s];p=np.pad(g,((200,200),(200,200),(0,0)));X,Y=200+x-185,200+y-158;c=p[Y:Y+310,X:X+300];o[r*310:r*310+310,k*300:k*300+300]=c;print(i+1,'sót',round(float(g[...,3].sum()-c[...,3].sum())/255))
Image.fromarray(o.round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_abc_don.webp',quality=92,method=6)
