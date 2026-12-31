# Phục Hổ Trảo: hàng 3 của AN_VUOT_gpt.png (1254², 3x3, nền đen) → vfx_vuot.webp 3 ô 300, tâm giữa ô. Hàng 1-2 (ấn, nổ ấn) để dành trong nguon, không dùng: Phục Ma đã bỏ ấn
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/AN_VUOT_gpt.png').convert('RGB')).astype('float32');A=np.clip((a.max(2)-9)/75,0,1);im=np.dstack([a*1.,A*255])   # a trên nền đen đã là màu nhân alpha
o=np.zeros((300,900,4),'uint8');h=205
for i,(x,y) in enumerate([(217,1016),(612,1018),(1030,1016)]):
    p=np.pad(im,((h,h),(h,h),(0,0)))[y:y+2*h,x:x+2*h];q=np.dstack([np.array(Image.fromarray(p[...,k]).resize((300,300),Image.LANCZOS)) for k in range(4)]).clip(0,255);q[...,:3]=(q[...,:3]*255/np.maximum(q[...,3:],1)).clip(0,255);o[:,i*300:i*300+300]=q.round()
Image.fromarray(o,'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_vuot.webp',quality=92,method=6)
