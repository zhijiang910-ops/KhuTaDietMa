# Tách nền xanh logo Tru Ma (nguon/sanh_tru_ma/LOGO_CHOT.png) và dựng biểu tượng ứng dụng. Tranh gốc giữ nguyên.
import numpy as np
from PIL import Image
a=np.array(Image.open('nguon/sanh_tru_ma/LOGO_CHOT.png').convert('RGB')).astype(float)
r,g,b=a[...,0],a[...,1],a[...,2];du=np.clip(g-np.maximum(r,b),0,255)
al=np.clip(1-(du-10)/215,0,1);al[du<14]=1;al[al<.05]=0
c=(a-(1-al[...,None])*np.array([0,255,0]))/np.maximum(al,.05)[...,None]
c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2]))
im=Image.fromarray(np.dstack([np.clip(c,0,255),al*255]).astype('uint8'))
im=im.crop(im.getchannel('A').point(lambda v:255*(v>60)).getbbox());print(im.size)
im.resize((1100,round(1100*im.height/im.width)),Image.LANCZOS).save('game/assets/ui/loading/logo.webp',quality=90,method=6)
nen=Image.open('nguon/sanh_tru_ma/SANH_CHOT.png').convert('RGB');print(nen.size)
nen=nen.crop((584,20,1224,660)).resize((512,512),Image.LANCZOS)
v=np.array(nen).astype(float);y=np.linspace(0,1,512)[:,None,None];v*=(.95-.75*np.clip((y-.35)/.4,0,1))
k=Image.fromarray(v.astype('uint8')).convert('RGBA');l=im.resize((468,round(468*im.height/im.width)),Image.LANCZOS)
k.alpha_composite(l,(22,500-l.height));k=k.convert('RGB')
k.save('game/assets/ui/icon_512.png');k.resize((180,180),Image.LANCZOS).save('game/assets/ui/icon_180.png')
