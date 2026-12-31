"""Tách nền đen sheet VFX Huyết Thi Vương 4x4 (ChatGPT) -> game/assets_v2/quai/vfx_boss.webp (ô 312). Độ đục theo độ sáng, trả lại màu gốc."""
from PIL import Image
import numpy as np
a=np.asarray(Image.open('nguon/quai_moi/VFX_BOSS_4x4.png').convert('RGB')).astype(float);n=a.shape[0];m=a.max(2);NG=(120,120,95,85);o=np.zeros((n,n,4))
for r in range(4):
    y0,y1=round(r*n/4),round((r+1)*n/4);al=np.clip((m[y0:y1]-7)/(NG[r]-7),0,1);o[y0:y1,:,:3]=np.clip(a[y0:y1]/np.maximum(al,.05)[...,None],0,255);o[y0:y1,:,3]=al*255
p=o.copy();p[...,:3]*=p[...,3:]/255;z=np.dstack([np.asarray(Image.fromarray(p[...,k].astype('float32')).resize((1248,1248),Image.LANCZOS)) for k in range(4)]);z[...,:3]=z[...,:3]*255/np.maximum(z[...,3:],1)
z=np.clip(z,0,255).round().astype('uint8');Image.fromarray(z).save('game/assets_v2/quai/vfx_boss.webp',quality=90,method=6)
for r in range(4):
    b=Image.fromarray((z[r*312:r*312+312,312:624,3]>50).astype('uint8')*255).getbbox();print('hàng',r,'khung 2 bbox',b)
