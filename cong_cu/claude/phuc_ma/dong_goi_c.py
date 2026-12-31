# Đóng gói VFX chiêu C: C1_phi_cuoc_gpt.png (3 luồng bay, 3 nổ) + C2_dam_gpt.png (6 khung hút). Tách nền đen, căn neo từng khung. Ra vfx_c.webp, 3 cột, hàng cao 240 / 450 / 310 / 310
import numpy as np,cv2,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';D=R+'nguon/phuc_ma_v8/vfx_qfcv/'
def doc(f):
    a=np.array(Image.open(D+f).convert('RGB')).astype(np.float32);m=a.max(2);A=np.clip((m-8)/165,0,1);return np.dstack([a*np.where(m>8,1,0)[...,None],A*255])
# (x,y) điểm neo trên ảnh gốc; đích trong ô: luồng bay = mũi khí, nổ = tâm chớp, dậm = tâm vòng
H=[(240,(465,120),[(466,248),(972,250),(1494,250)]),(450,(195,225),[(278,738),(707,738),(1207,738)]),(310,(256,155),[(260,255),(768,262),(1285,262)]),(310,(256,155),[(262,758),(768,758),(1283,758)])]
I=[doc('C1_phi_cuoc_gpt.png'),doc('C2_dam_gpt.png')];out=np.zeros((1310,1536,4),np.float32);y0=0
for j,(h,(ax,ay),K) in enumerate(H):
    im=I[j//2]
    for i,(x,y) in enumerate(K):
        o=np.zeros_like(im);r=j%2*512;o[r:r+512,i*512:i*512+512]=im[r:r+512,i*512:i*512+512]
        t=cv2.warpAffine(o,np.float32([[1,0,ax-x],[0,1,ay-y]]),(512,h));out[y0:y0+h,i*512:i*512+512]=t
        v=np.argwhere(t[...,3]>60);print(f'hàng {j+1} khung {i+1}: vùng sáng x {v[:,1].min()}-{v[:,1].max()} y {v[:,0].min()}-{v[:,0].max()}')
    y0+=h
al=out[...,3:]/255;rgb=out[...,:3]/np.maximum(al,1e-2)
Image.fromarray(np.dstack([rgb,out[...,3]]).round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_c.webp',quality=88,method=6)
