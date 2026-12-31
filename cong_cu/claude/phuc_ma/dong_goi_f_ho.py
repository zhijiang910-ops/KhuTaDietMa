# F cú cuối, hổ quyền. F_ho_quyen_tach_gpt.png 1254, 3x3 ô 418 → vfx_f_ho.webp 3x3 ô 430x320.
# Khung 1-3 gồng: lõi lửa ở (215,170). Khung 4-9: mặt trước nắm đấm ở (245,190). Tỉ lệ vào game .597 (người trong mẫu cùng cỡ người trong game)
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F_ho_quyen_tach_gpt.png').convert('RGB')).astype('float32');m=a.max(2);A=np.clip((m-9)/120,0,1);im=np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255),A*255])
N=[(130,237),(114,240),(109,240),(237,180),(237,179),(239,178),(243,173),(238,173),(236,173)]
o=np.zeros((960,1290,4),'float32')
for i,(X,Y) in enumerate(N):
    g=np.pad(im[i//3*418:i//3*418+418,i%3*418:i%3*418+418],((250,250),(250,250),(0,0)));ax,ay=(215,170) if i<3 else (245,190);X+=250-ax;Y+=250-ay;c=g[Y:Y+320,X:X+430];assert abs(c[...,3].sum()-g[...,3].sum())<g[...,3].sum()*.002,i
    o[i//3*320:i//3*320+320,i%3*430:i%3*430+430]=c
Image.fromarray(o.round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_f_ho.webp',quality=92,method=6)
