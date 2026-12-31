# Hạt châu nứt, nổ, tan (ChatGPT): CHAU_NUT_VO_gpt.png lưới 4x3 -> vfx_chau_vo.webp 480x480, 3 hàng (thường, sáng, cháy) x 3 ô 160 (nứt, nổ, tan). Chỉ tách nền đen và thu cho đường kính hạt = 61 như vfx_hat, tâm hạt = tâm ô.
import numpy as np,os,cv2
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/CHAU_NUT_VO_gpt.png').convert('RGB')).astype('float32');C=a.shape[1]/4;H=a.shape[0]/3
mau=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/HAT_CHAU_2_gpt.png').convert('L'))[351-76:351+76,257-76:257+76]
def do(j,i):   # dò hạt gốc (đường kính 152) trong ô: tâm, đường kính
    ox,oy=int(i*C)+95,int(j*H)+95;u=np.array(Image.fromarray(a.astype('uint8')).convert('L'))[oy:oy+172,ox:ox+172];b=None   # hạt vẽ sẵn ở giữa ô nên chỉ dò quanh đó
    for d in range(140,147):
        r=cv2.matchTemplate(u,cv2.resize(mau,(d,d),interpolation=cv2.INTER_AREA),cv2.TM_CCOEFF_NORMED);_,v,_,l=cv2.minMaxLoc(r)
        if b is None or v>b[0]:b=(v,d,l[0]+d/2+ox-i*C,l[1]+d/2+oy-j*H)
    return b
o=Image.new('RGBA',(480,480));Y,X=np.mgrid[0:a.shape[0],0:a.shape[1]].astype('float32')
for j in range(3):
    G=do(j,0);N=do(j,1);print('hàng',j+1,'| gốc: khớp %.2f đk %d tâm (%.0f,%.0f)'%G,'| nứt: khớp %.2f đk %d tâm (%.0f,%.0f)'%N)
    for k in range(3):
        cx=(k+1)*C+G[2];cy=j*H+G[3];s=G[1]/61;h=80*s;m=a.max(2);A=np.clip((m-9)/120,0,1)
        if k==0:A=np.maximum(A,np.clip(G[1]/2-.5-np.hypot(X-cx,Y-cy),0,1))
        else:   # mảnh đồng tối vẫn đặc
            t=(m>34).astype('uint8');A=np.maximum(A,cv2.GaussianBlur(cv2.erode(t,np.ones((3,3))).astype('float32'),(0,0),.8)*.96)
        p=np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255)*A[...,None],A*255]).astype('float32');W=np.float32([[1,0,h-cx],[0,1,h-cy]]);q=cv2.warpAffine(p,W,(round(2*h),round(2*h)));x0,x1=(k+1)*C-cx+h,(k+2)*C-cx+h;xx=np.arange(q.shape[1]);q[:,(xx<x0-14)|(xx>x1+14)]=0
        e=q[...,3];vi=max(e[0].max(),e[-1].max(),e[:,0].max(),e[:,-1].max());q=np.array(Image.fromarray(q.round().clip(0,255).astype('uint8'),'RGBA').resize((160,160),Image.BOX)).astype('float32');q[...,:3]/=np.maximum(q[...,3:]/255,1e-3);o.paste(Image.fromarray(q.clip(0,255).round().astype('uint8'),'RGBA'),(k*160,j*160))
        if vi>20:print('  ô',k+1,'chạm mép',vi)
O=R+'game/assets_v2/phuc_ma/vfx_chau_vo.webp';o.save(O,lossless=True);print(os.path.getsize(O)//1024,'KB')
z=Image.new('RGBA',o.size,(92,92,88,255));z.alpha_composite(o);z.resize((960,960),3).convert('RGB').save('/tmp/claude-0/s/942045504968/scratchpad/cv.png')
