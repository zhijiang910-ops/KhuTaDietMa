# Đóng gói VFX chiêu F ra vfx_f.webp 3x3 ô 512:
#  hàng 1 đấm thẳng, hàng 2 đấm vòng (F_tung_quyen_gpt.webp): bật ra, chạm, tan; gốc lửa neo (50,256)
#  hàng 3 cú móc mãnh hổ cong chữ J (F_cu_moc_ho_gpt.webp, 2000x667), gốc đuôi neo (56,446)
import numpy as np,cv2,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';N=R+'nguon/phuc_ma_v8/vfx_qfcv/'
def lop(f,E,lo=260):# tách nền đen; vùng E (nắm tay, hạt, đầu hổ) lấp kín khe tối bên trong, không lấn ra nền
    a=np.array(Image.open(N+f).convert('RGB')).astype(np.float32);m=a.max(2);v=np.zeros(m.shape,np.uint8)
    for x,y,p,q in E:cv2.ellipse(v,(x,y),(p,q),0,0,360,255,-1)
    b=cv2.morphologyEx((m>85).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)));n,l,st,_=cv2.connectedComponentsWithStats(1-b,connectivity=4)
    for k in range(1,n):
        if st[k][4]<lo:b[l==k]=1
    s=cv2.GaussianBlur(cv2.erode(b&(v>0),np.ones((3,3))).astype(np.float32),(0,0),1.2);A=np.maximum(np.clip((m-10)/150,0,1),s)
    return np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255)*A[...,None],A*255]),a
out=np.zeros((1536,1536,4),np.float32)
q,qa=lop('F_tung_quyen_gpt.webp',[(272,248,62,45),(855,250,108,75),(310,665,70,55),(835,700,105,75)],1500)
for j,G in enumerate([[(62,252),(555,252),(1070,250)],[(62,765),(553,765),(1070,762)]]):
    for i,(x,y) in enumerate(G):
        t=np.zeros_like(q);y0,y1=(0,480) if j==0 else (490,1024);x0,x1=[(0,500),(515,1030),(1032,1536)][i];t[y0:y1,x0:x1]=q[y0:y1,x0:x1]
        out[j*512:j*512+512,i*512:i*512+512]=cv2.warpAffine(t,np.float32([[1,0,50-x],[0,1,256-y]]),(512,512))
h,_=lop('F_cu_moc_ho_gpt.webp',[(500,350,115,95),(1110,180,205,155)],600)
for i,(x,y,x0,x1) in enumerate([(75,567,0,650),(738,565,670,1345),(1412,567,1350,2000)]):
    t=np.zeros_like(h);t[:,x0:x1]=h[:,x0:x1];k=.768;t=cv2.GaussianBlur(t,(0,0),.45)
    out[1024:,i*512:i*512+512]=cv2.warpAffine(t,np.float32([[k,0,56-x*k],[0,k,446-y*k]]),(512,512),flags=cv2.INTER_LINEAR)
SANG=.93 # chủ game: lửa hơi gắt, hạ sáng; phần chói nhất hạ nhiều hơn
al=out[...,3:]/255;L=out[...,:3].mean(2,keepdims=True)/np.maximum(al,.01)/255;out[...,:3]*=SANG-.1*np.clip((L-.55)/.35,0,1)
Image.fromarray(np.dstack([out[...,:3]/np.maximum(al,1e-2),out[...,3]]).round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_f.webp',quality=90,method=6)
for j in range(3):
    for i in range(3):
        w=np.argwhere(out[j*512:j*512+512,i*512:i*512+512,3]>50);print(f'ô {j*3+i+1}: x {w[:,1].min()}-{w[:,1].max()} y {w[:,0].min()}-{w[:,0].max()}')
