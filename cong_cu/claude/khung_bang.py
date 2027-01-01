# Tách nền xanh ba khung bảng ChatGPT vẽ, cắt sát, ghi webp cho border-image. Tranh gốc giữ nguyên.
import numpy as np,sys
from PIL import Image
for i in (sys.argv[1:] or ['3']):
    a=np.array(Image.open(f'nguon/sanh_tru_ma/KHUNG_{i}.png').convert('RGB')).astype(float)
    r,g,b=a[...,0],a[...,1],a[...,2]
    du=np.clip(g-np.maximum(r,b),0,255)
    al=np.clip(1-(du-8)/200,0,1); al[du<12]=1; al[al<.06]=0
    k=np.maximum(al,.05)[...,None]
    c=(a-(1-al[...,None])*np.array([0,255,0]))/k
    c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2]))
    o=np.dstack([np.clip(c,0,255),al*255]).astype('uint8'); im=Image.fromarray(o)
    bb=im.getchannel('A').point(lambda v:255*(v>60)).getbbox(); im=im.crop(bb)
    im=im.resize((im.width*5//8,im.height*5//8),Image.LANCZOS)
    im.save(f'game/assets/ui/khung/bang_{i}.webp',quality=92,method=6); print(i,bb,im.size)
