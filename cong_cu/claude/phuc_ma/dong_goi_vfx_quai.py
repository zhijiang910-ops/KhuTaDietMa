"""Tách nền đen sheet VFX quái 4x4 (ChatGPT) -> game/assets_v2/quai/vfx_quai.webp (lưới 4x4 giữ nguyên, ô 256).
Độ đục lấy theo độ sáng rồi trả lại màu gốc; hàng 2, 3 có bụi và sành tối nên nâng độ đục cao hơn, vết nứt trong hố lấp bằng độ đục trung bình quanh nó."""
from PIL import Image,ImageFilter
import numpy as np
a=np.asarray(Image.open('nguon/quai_moi/VFX_QUAI_4x4.png').convert('RGB')).astype(float);n=a.shape[0];o=np.zeros((n,n,4))
m=a.max(2);NG=(150,95,75,130)
for r in range(4):
    y0,y1=round(r*n/4),round((r+1)*n/4);b=m[y0:y1];al=np.clip((b-6)/(NG[r]-6),0,1)
    if r==2:
        f=np.asarray(Image.fromarray((al*255).astype('uint8')).filter(ImageFilter.GaussianBlur(5))).astype(float)/255;al=np.maximum(al,np.clip(f*1.05,0,.9)*(f>.25))
    o[y0:y1,:,:3]=np.clip(a[y0:y1]/np.maximum(al,.04)[...,None],0,255) if r!=2 else a[y0:y1]
    o[y0:y1,:,3]=al*255
p=o[...,:3]*o[...,3:]/255 # thu nhỏ theo alpha nhân sẵn cho khỏi viền đen
z=lambda q:np.asarray(Image.fromarray(q.astype('float32')).resize((1024,1024),Image.BOX if n>2047 else Image.LANCZOS))
A=np.clip(z(o[...,3]),0,255);C=np.stack([z(p[...,k]) for k in range(3)],2)*255/np.maximum(A,1)[...,None]
Image.fromarray(np.dstack([np.clip(C,0,255),A]).round().astype('uint8')).save('game/assets_v2/quai/vfx_quai.webp',quality=90,method=6)
