# Châu Mắt Kim Cang của V: V_CHAU_MAT_gpt.png 3x2 ô 512 -> vfx_chau_mat.webp 540x360 (ô 180, tâm cầu ngọc = tâm ô). Chỉ tách nền đen và thu nhỏ.
import numpy as np,os,cv2
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/V_CHAU_MAT_gpt.png').convert('RGB')).astype('float32');Y,X=np.mgrid[0:1024,0:1536].astype('float32');m=a.max(2);o=Image.new('RGBA',(540,360));N=230
A0=np.clip((m-10)/110,0,1);g=(a[...,1]>a[...,0]+12)&(m>25)
for i in range(6):
    x0,y0=i%3*512,i//3*512
    if i<5:   # tâm và bán kính cầu ngọc từ vùng xanh
        y,x=np.where(g[y0:y0+512,x0:x0+512]&(np.hypot(X[:512,:512]-256,Y[:512,:512]-250)<150));cx,cy=(np.percentile(x,.5)+np.percentile(x,99.5))/2,(np.percentile(y,.5)+np.percentile(y,99.5))/2;r=(np.percentile(x,99.5)-np.percentile(x,.5))/2;r=max(r,132)
    else:   # châu vỡ: tâm giữa 4 móng
        y,x=np.where((m[y0:y0+512,x0:x0+512]>60));cx,cy=(x.min()+x.max())/2,(y.min()+y.max())/2
    print(i+1,'tâm %.0f,%.0f'%(cx,cy),'bk %.0f'%r);cx+=x0;cy+=y0
    A=np.maximum(A0,np.clip(r-np.hypot(X-cx,Y-cy),0,1)) if i<5 else A0.copy()
    # móng đồng: lấy khối đặc từ ô 5 (ô này không có lửa sát móng, móng đứng yên ở mọi ô); ô 6 lấp đặc từng mảnh
    def dac(q,nho):
        k=cv2.morphologyEx((q>13).astype('uint8'),cv2.MORPH_CLOSE,np.ones((5,5)));v,_=cv2.findContours(k,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);k[:]=0;cv2.drawContours(k,[c for c in v if cv2.contourArea(c)>nho],-1,1,-1);return cv2.GaussianBlur(cv2.erode(k,np.ones((3,3))).astype('float32'),(0,0),.8)
    if i<5:
        u=m[512:,512:1024].copy();h=np.zeros((512,512),bool)
        for bx0,by0,bx1,by1 in((198,78,316,186),(198,314,316,416),(80,190,168,312),(346,190,434,312)):h[by0:by1,bx0:bx1]=1
        L=dac(u*h,800)
    else:L=dac(m[y0:y0+512,x0:x0+512],250)
    A[y0:y0+512,x0:x0+512]=np.maximum(A[y0:y0+512,x0:x0+512],L)
    o_=np.zeros_like(A);o_[y0:y0+512,x0:x0+512]=1;A=A*o_;p=np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255)*A[...,None],A*255]);q=cv2.warpAffine(p,np.float32([[1,0,N-cx],[0,1,N-cy]]),(2*N,2*N))
    e=q[...,3];print('  mép',max(e[0].max(),e[-1].max(),e[:,0].max(),e[:,-1].max()));q=np.array(Image.fromarray(q.round().clip(0,255).astype('uint8'),'RGBA').resize((180,180),Image.BOX)).astype('float32');q[...,:3]/=np.maximum(q[...,3:]/255,1e-3);o.paste(Image.fromarray(q.clip(0,255).round().astype('uint8'),'RGBA'),(i%3*180,i//3*180))
O=R+'game/assets_v2/phuc_ma/vfx_chau_mat.webp';o.save(O,lossless=True);print(os.path.getsize(O)//1024,'KB')
z=Image.new('RGBA',o.size,(110,110,104,255));z.alpha_composite(o);z.resize((1080,720),3).convert('RGB').save('/tmp/claude-0/s/942045504968/scratchpad/cm.png')
