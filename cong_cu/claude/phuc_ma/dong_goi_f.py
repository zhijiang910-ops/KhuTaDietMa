# Đóng gói VFX chiêu F (F_ho_tay_tran_gpt.webp): hàng 1 nắm tay tràng hạt (neo mũi nắm lớn 478,230), hàng 2 mãnh hổ vồ lên (neo chân lửa 215,490). Ra vfx_f.webp 3x2 ô 512
import numpy as np,cv2,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F_ho_tay_tran_gpt.webp').convert('RGB')).astype(np.float32);m=a.max(2)
# vùng có hình đặc (nắm tay, hạt, đầu + chân hổ): lấp kín khe tối bên trong, KHÔNG lấn ra nền (đóng khe rồi loang từ ngoài vào)
E=[(398,226,78,62),(908,226,78,62),(1422,226,78,62),(322,90,36,26),(212,140,34,26),(120,224,26,20),(268,311,40,30),(342,367,36,26),(852,85,36,26),(730,140,36,26),(634,194,28,20),(762,318,36,26),(840,370,38,28),(1366,91,36,26),(1238,136,36,26),(1158,232,30,22),(1272,320,38,28),(1378,364,38,28),
(300,660,110,88),(860,610,140,125)]
v=np.zeros(m.shape,np.uint8)
for x,y,p,q in E:cv2.ellipse(v,(x,y),(p,q),0,0,360,255,-1)
b=cv2.morphologyEx((m>85).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
n,l,st,_=cv2.connectedComponentsWithStats(1-b,connectivity=4)
for k in range(1,n):
    if st[k][4]<260:b[l==k]=1
s=cv2.GaussianBlur(cv2.erode(b&(v>0),np.ones((3,3))).astype(np.float32),(0,0),1.2)
A=np.maximum(np.clip((m-10)/150,0,1),s);o=np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255)*A[...,None],A*255])
out=np.zeros((1024,1536,4),np.float32)
MUI=[(470,214),(983,214),(1496,214)]
for i in range(3):
    t=np.zeros((512,512,4),np.float32);t[:440]=o[:440,i*512:i*512+512];x,y=MUI[i]
    out[:512,i*512:i*512+512]=cv2.warpAffine(t,np.float32([[1,0,478-(x-i*512)],[0,1,230-y]]),(512,512))
    # chỉ giữ MỘT nắm lớn + đuôi lửa của nó: mỗi cú đấm trong game phóng một quyền
    yy,xx=np.mgrid[0:512,0:512].astype(np.float32);nua=np.interp(xx,[60,300,340,511],[42,72,88,88]);g=np.clip((nua-abs(yy-(232 if i else 230)))/14+.5,0,1)*np.clip((xx-95)/110,0,1)
    dx,dy=478-(x-i*512),230-y
    for ex,ey,ep,eq in E[3:18]:
        if i*512<=ex<i*512+512:r=np.sqrt(((xx-(ex-i*512-6+dx))/(ep*1.45))**2+((yy-(ey+dy))/(eq*1.3))**2);g*=np.clip((r-1)/.25,0,1)
    out[:512,i*512:i*512+512]*=g[...,None]
    out[512:,i*512:i*512+512]=o[468:980,i*512:i*512+512]
SANG=.93 # chủ game: lửa hơi gắt, hạ sáng; phần chói nhất hạ nhiều hơn
al=out[...,3:]/255;L=out[...,:3].mean(2,keepdims=True)/np.maximum(al,.01)/255;out[...,:3]*=SANG-.1*np.clip((L-.55)/.35,0,1)
Image.fromarray(np.dstack([out[...,:3]/np.maximum(al,1e-2),out[...,3]]).round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_f.webp',quality=90,method=6)
for j in range(2):
    for i in range(3):
        w=np.argwhere(out[j*512:j*512+512,i*512:i*512+512,3]>50);print(f'ô {j*3+i+1}: x {w[:,1].min()}-{w[:,1].max()} y {w[:,0].min()}-{w[:,0].max()}')
