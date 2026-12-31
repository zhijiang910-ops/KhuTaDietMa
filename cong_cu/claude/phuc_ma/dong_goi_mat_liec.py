# Con mắt liếc của V: V_MAT_LIEC_gpt.png 3x2 ô 512 -> vfx_mat_liec.webp 540x360 (ô 180, cùng tâm cùng cỡ vfx_chau_mat để vẽ đè lên khung lửa). 0 trái, 1 hơi trái, 2 thẳng, 3 hơi phải, 4 phải, 5 nheo
import numpy as np,cv2,os
from PIL import Image
t=open(os.path.dirname(os.path.abspath(__file__))+'/tam_mat_liec.py').read();exec(t[:t.index("c=q*A[...,None]")])
m0=np.array(Image.open(R+'nguon/phuc_ma_v8/goi_gpt/gui_tung_viec/V_MAT_LIEC_6_o.png').convert('RGB')).astype('float32');b=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/V_MAT_LIEC_gpt.png').convert('RGB')).astype('float32');o=Image.new('RGBA',(540,360));N=230
A=cv2.warpAffine(A.astype('float32'),np.float32([[1,0,0],[0,1,7]]),(512,512))
for i in range(6):
    s=np.s_[i//3*512:i//3*512+512,i%3*512:i%3*512+512];q,g=b[s],m0[s];v=(A>.5);v[195:315,160:355]=0;print(i,'lệch ngọc và móng so với tấm gửi: %.1f / 255'%abs(q-g)[v].mean(),end=' ')
    r,(dx,dy)=max(((-abs(np.roll(q,(y,x),(0,1))-g)[v].mean()),(x,y)) for x in range(-3,4) for y in range(-3,4));print('xê dịch',dx,dy)
    p=np.dstack([q*A[...,None],A*255]).astype('float32');w=cv2.warpAffine(p,np.float32([[1,0,N-256+dx],[0,1,N-256+dy]]),(2*N,2*N));w=np.array(Image.fromarray(w.round().clip(0,255).astype('uint8'),'RGBA').resize((180,180),Image.BOX)).astype('float32');w[...,:3]/=np.maximum(w[...,3:]/255,1e-3);o.paste(Image.fromarray(w.clip(0,255).round().astype('uint8'),'RGBA'),(i%3*180,i//3*180))
O=R+'game/assets_v2/phuc_ma/vfx_mat_liec.webp';o.save(O,lossless=True);print(os.path.getsize(O)//1024,'KB')
