# F cú cuối, hổ quyền có tràng hạt. F_ho_quyen_2_gpt.png 1086x1448, 3x4 ô 362, 11 khung → vfx_f_ho.webp 4x3 ô 400x250, 10 khung (bỏ khung 8 đầu hổ tối: đè lên quái nhìn đục, lại sáng bừng lên ở khung 9 thành chớp).
# Khung 0-2 gồng: lõi lửa ở (200,150). Khung 3-9: mặt trước nắm đấm ở (220,150)
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';C=362
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F_ho_quyen_2_gpt.png').convert('RGB')).astype('float32');m=a.max(2);A=np.clip((m-9)/120,0,1);im=np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255),A*255])
N={1:(134,206),2:(144,208),3:(164,203),4:(207,204),5:(208,205),6:(208,205),7:(211,193),9:(211,193),10:(211,193),11:(211,193)}
o=np.zeros((750,1600,4),'float32')
for j,(i,(X,Y)) in enumerate(N.items()):
    r,k=(i-1)//3*C,(i-1)%3*C;g=np.pad(im[r:r+C,k:k+C],((250,250),(250,250),(0,0)));X+=250-(200 if i<4 else 220);Y+=100;c=g[Y:Y+250,X:X+400];assert abs(c[...,3].sum()-g[...,3].sum())<g[...,3].sum()*.004,i
    o[j//4*250:j//4*250+250,j%4*400:j%4*400+400]=c
Image.fromarray(o.round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_f_ho.webp',quality=92,method=6)
