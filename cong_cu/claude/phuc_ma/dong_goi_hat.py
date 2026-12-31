# Hạt châu nội tại: HAT_CHAU_2_gpt.png 1536x1024, 3x2 ô 512 (lửa ôm trọn hạt), đường kính hạt 152. Ra vfx_hat.webp 648x124: 6 ô 108x124, tâm hạt (54,74), đường kính 61
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/HAT_CHAU_2_gpt.png').convert('RGB')).astype('float32');o=Image.new('RGBA',(648,124));Y,X=np.mgrid[0:512,0:512]
for i,(cx,cy) in enumerate([(257,351),(258,351),(257,351),(257,294),(258,294),(257,294)]):
    g=a[i//3*512:i//3*512+512,i%3*512:i%3*512+512];m=g.max(2);A=np.clip((m-9)/120,0,1);A=np.maximum(A,np.clip(75.5-np.hypot(X-cx,Y-cy),0,1));c=(g/np.maximum(A,.02)[...,None]).clip(0,255)*A[...,None]
    p=np.dstack([c,A*255])[cy-185:cy+125,cx-135:cx+135];q=np.array(Image.fromarray(p.round().astype('uint8'),'RGBA').resize((108,124),Image.BOX)).astype('float32');q[...,:3]/=np.maximum(q[...,3:]/255,1e-3);o.paste(Image.fromarray(q.clip(0,255).round().astype('uint8'),'RGBA'),(i*108,0))
o.save(R+'game/assets_v2/phuc_ma/vfx_hat.webp',lossless=True)
