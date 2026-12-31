# Hạt châu nội tại: HAT_CHAU_gpt.png 1536x1024, 3x2 ô 512, tâm hạt (256,293), đường kính 156. Ra vfx_hat.webp 600x148: 6 ô 100x148, tâm hạt (50,108), đường kính 62
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/HAT_CHAU_gpt.png').convert('RGB')).astype('float32');o=Image.new('RGBA',(600,148));Y,X=np.mgrid[0:512,0:512]
for i in range(6):
    g=a[i//3*512:i//3*512+512,i%3*512:i%3*512+512];m=g.max(2);A=np.clip((m-9)/120,0,1);D=np.clip(77.5-np.hypot(X-255.5,Y-293),0,1);A=np.maximum(A,D);c=(g/np.maximum(A,.02)[...,None]).clip(0,255)*A[...,None]
    p=np.dstack([c,A*255])[23:393,131:381];q=np.array(Image.fromarray(p.round().astype('uint8'),'RGBA').convert('RGBa') if 0 else Image.fromarray(p.round().astype('uint8'),'RGBA').resize((100,148),Image.BOX)).astype('float32');q[...,:3]/=np.maximum(q[...,3:]/255,1e-3);o.paste(Image.fromarray(q.clip(0,255).round().astype('uint8'),'RGBA'),(i*100,0))
o.save(R+'game/assets_v2/phuc_ma/vfx_hat.webp',lossless=True)
