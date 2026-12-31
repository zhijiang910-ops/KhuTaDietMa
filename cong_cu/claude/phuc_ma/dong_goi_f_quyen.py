# Loạt đấm F bản tia lửa (F_quyen_tia_gpt.png, 1254x1254, ô 418): chỉ tách nền đen, cắt sát dùng chung một khung. Ra vfx_f_quyen.webp, 3x3 ô 260x230, nắm đấm ở (24,118)
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F_quyen_tia_gpt.png').convert('RGB')).astype('float32');m=a.max(2);A=np.clip((m-10)/150,0,1);rgb=(a/np.maximum(A,.02)[...,None]).clip(0,255);im=np.dstack([rgb,A*255])
GOC=[(132,213),(122,213),(116,213),(107,200),(102,202),(107,200),(113,193),(110,193),(112,193)];o=np.zeros((690,780,4),'float32')
for i,(x,y) in enumerate(GOC):
    X,Y=i%3*418+x-24,i//3*418+y-118;c=im[Y:Y+230,X:X+260].copy();o[i//3*230:i//3*230+230,i%3*260:i%3*260+260]=c;g=im[i//3*418:i//3*418+418,i%3*418:i%3*418+418,3];print(i+1,'sót ngoài khung',round(float(g.sum()-c[...,3].sum())/255))
Image.fromarray(o.round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_f_quyen.webp',quality=92,method=6)
