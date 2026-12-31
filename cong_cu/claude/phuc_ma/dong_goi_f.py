# Đóng gói VFX chiêu F ra vfx_f.webp 3x3 ô 512:
#  hàng 1 đấm thẳng, hàng 2 đấm vòng (F_tung_quyen_gpt.webp): bật ra, chạm, tan; gốc lửa neo (50,256)
#  hàng 3 mãnh hổ vồ lên (F_ho_tay_tran_gpt.webp), neo chân lửa (215,490), gắn thêm vệt xanh ngọc lấy từ tấm từng quyền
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
h,_=lop('F_ho_tay_tran_gpt.webp',[(300,660,110,88),(860,610,140,125)])
xanh=np.clip((qa[...,1]-qa[...,0]*1.05-10)/40,0,1);xanh=cv2.GaussianBlur(xanh.astype(np.float32),(0,0),.8)[...,None]*q
def dan(o,hop,cx,cy,k,goc,al):# dán một vệt xanh (cắt theo hộp) vào dưới lửa
    x,y,x1,y1=hop;c=xanh[y:y1,x:x1];h_,w_=c.shape[:2];M=cv2.getRotationMatrix2D((w_/2,h_/2),goc,k);M[:,2]+=(cx-w_/2,cy-h_/2);c=cv2.warpAffine(c,M,(512,512),flags=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC).clip(0,255)*al
    return o+c*(1-o[...,3:]/255)
D,T,B=(560,850,760,935),(1100,305,1310,360),(1075,830,1160,910)# vệt lớn cong đáy, vệt ngang, vệt chéo ngắn
VX=[[(D,95,425,.95,-12,.95),(B,52,330,.9,-35,.9),(T,215,265,.6,150,.8)],[(D,95,430,1.15,-10,1),(B,38,290,1.2,-40,.95),(T,190,100,.8,152,.9),(T,300,330,.6,60,.85)],[(D,95,415,1.05,-14,.9),(T,150,170,.8,140,.85),(B,45,290,1,-45,.8)]]
for i in range(3):
    t=h[468:980,i*512:i*512+512]
    for z in VX[i]:t=dan(t,*z)
    out[1024:,i*512:i*512+512]=t
SANG=.93 # chủ game: lửa hơi gắt, hạ sáng; phần chói nhất hạ nhiều hơn
al=out[...,3:]/255;L=out[...,:3].mean(2,keepdims=True)/np.maximum(al,.01)/255;out[...,:3]*=SANG-.1*np.clip((L-.55)/.35,0,1)
Image.fromarray(np.dstack([out[...,:3]/np.maximum(al,1e-2),out[...,3]]).round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_f.webp',quality=90,method=6)
for j in range(3):
    for i in range(3):
        w=np.argwhere(out[j*512:j*512+512,i*512:i*512+512,3]>50);print(f'ô {j*3+i+1}: x {w[:,1].min()}-{w[:,1].max()} y {w[:,0].min()}-{w[:,0].max()}')
