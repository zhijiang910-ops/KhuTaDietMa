# Hào Quang Kim Cang (V): V_HAO_QUANG_KIM_CANG_gpt.png 3x2 ô 512 -> vfx_hao_quang.webp 1020x680 (ô 340, tâm vòng = tâm ô, bán kính vòng 140 px gốc = 102 px). Tách nền đen, thu nhỏ.
import numpy as np,os,cv2
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/V_HAO_QUANG_KIM_CANG_gpt.png').convert('RGB')).astype('float32');m=a.max(2);o=Image.new('RGBA',(1020,680));N=233
g=((a[...,1]>a[...,0]+25)&(m>70)).astype('uint8')
for i in range(6):
    x0,y0=i%3*512,i//3*512;q=a[y0:y0+512,x0:x0+512];M=m[y0:y0+512,x0:x0+512];Y,X=np.mgrid[0:512,0:512]
    cx,cy=(254.5,244) if i<5 else (253.5,246.5)
    if i<5:   # tâm vòng: khớp 8 mấu ngọc (cách tâm 137)
        n,l,s,c=cv2.connectedComponentsWithStats(g[y0:y0+512,x0:x0+512]);d=np.hypot(c[1:,0]-cx,c[1:,1]-cy);k=(abs(d-138)<7)&(s[1:,4]>40)&(s[1:,4]<330);p=c[1:][k];print(i+1,'mấu ngọc',len(p),'tâm %.1f,%.1f'%((p[:,0].min()+p[:,0].max())/2,(p[:,1].min()+p[:,1].max())/2),'bk %.1f'%d[k].mean())
    D=np.hypot(X-cx,Y-cy);A=np.clip((M-10)/120,0,1)
    if i<5:A=np.maximum(A,np.clip(np.minimum(D-129,147-D),0,1)*(M>4))
    else:
        t=(M>16).astype('uint8');v,_=cv2.findContours(t,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);t[:]=0;cv2.drawContours(t,[c for c in v if cv2.contourArea(c)>300],-1,1,-1);A=np.maximum(A,cv2.GaussianBlur(cv2.erode(t,np.ones((3,3))).astype('float32'),(0,0),.7))
    p=np.dstack([(q/np.maximum(A,.02)[...,None]).clip(0,255)*A[...,None],A*255]).astype('float32');w=cv2.warpAffine(p,np.float32([[1,0,N-cx],[0,1,N-cy]]),(2*N,2*N));e=w[...,3];print('  mép',max(e[0].max(),e[-1].max(),e[:,0].max(),e[:,-1].max()))
    w=np.array(Image.fromarray(w.round().clip(0,255).astype('uint8'),'RGBA').resize((340,340),Image.LANCZOS)).astype('float32');w[...,:3]/=np.maximum(w[...,3:]/255,1e-3);o.paste(Image.fromarray(w.clip(0,255).round().astype('uint8'),'RGBA'),(i%3*340,i//3*340))
O=R+'game/assets_v2/phuc_ma/vfx_hao_quang.webp';o.save(O,quality=92,method=6,alpha_quality=95);print(os.path.getsize(O)//1024,'KB')
z=Image.new('RGBA',o.size,(110,110,104,255));z.alpha_composite(o);z.convert('RGB').save('/tmp/claude-0/s/942045504968/scratchpad/hq.png')
