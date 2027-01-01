# Tách ô đồ (thường, đang chọn) và nút (phụ, chính) từ O_NUT_1.png, ghi webp cho border-image. Tranh gốc giữ nguyên.
import numpy as np
from PIL import Image
a=np.array(Image.open('nguon/sanh_tru_ma/O_NUT_1.png').convert('RGB')).astype(float)
r,g,b=a[...,0],a[...,1],a[...,2];du=np.clip(g-np.maximum(r,b),0,255)
al=np.clip(1-(du-14)/190,0,1);al[du<20]=1;al[al<.06]=0
c=(a-(1-al[...,None])*np.array([0,255,0]))/np.maximum(al,.05)[...,None]
c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2]))
im=Image.fromarray(np.dstack([np.clip(c,0,255),al*255]).astype('uint8'))
for ten,hop in dict(o=(150,110,680,620),o_chon=(870,110,1390,620),nut=(40,700,765,920),nut_son=(770,700,1500,920)).items():
    k=im.crop(hop);bb=k.getchannel('A').point(lambda v:255*(v>90)).getbbox();k=k.crop(bb)
    k.save(f'game/assets/ui/khung/{ten}.webp',quality=93,method=6);print(ten,k.size)
