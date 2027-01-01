"""ĐO MỌI THỨ trước khi ráp hình mới (luật chủ game 02/01/2027). Đo trên atlas đã đóng gói THỬ, chưa chép vào game.
python3 do_hinh_moi.py <atlas.webp> <rec.json [[x,y,w,h,ox,oy]..]> <khung chuẩn> <khung mới a-b> <x0,y0,x1,y1 đầu trong khung chuẩn, toạ độ so chân> [ảnh phóng to]
In: cỡ đầu (SIFT), độ sáng + màu toàn thân, chân chạm đất, mảnh vụn rời, mép bị cắt, rung đầu giữa các khung, độ nét."""
import sys,json,cv2,numpy as np
from PIL import Image
from scipy import ndimage as N
T=np.asarray(Image.open(sys.argv[1]).convert('RGBA'));R=json.load(open(sys.argv[2]));c=int(sys.argv[3]);a,b=map(int,sys.argv[4].split('-'));hd=list(map(int,sys.argv[5].split(',')))
W,H,OX,OY=640,460,320,430
def o(i):
    r=R[i];K=np.zeros((H,W,4),'uint8');x,y=OX+r[4],OY+r[5];K[y:y+r[3],x:x+r[2]]=T[r[1]:r[1]+r[3],r[0]:r[0]+r[2]];return K
def xam(k):
    A=k[...,3:]/255;return cv2.cvtColor((k[...,:3]*A+120*(1-A)).astype('uint8'),cv2.COLOR_RGB2GRAY)
sf=cv2.SIFT_create(6000,contrastThreshold=.008)
def khop(p,m,q):
    z=3;f=lambda u:None if u is None else cv2.resize(u,None,fx=z,fy=z,interpolation=cv2.INTER_CUBIC);k1,d1=sf.detectAndCompute(f(p),f(m));k2,d2=sf.detectAndCompute(f(q),None)
    M=[u for u,v in cv2.BFMatcher().knnMatch(d1,d2,k=2) if u.distance<.85*v.distance]
    if len(M)<6:return None
    P=np.float32([k1[u.queryIdx].pt for u in M])/z;Q=np.float32([k2[u.trainIdx].pt for u in M])/z;t,n=cv2.estimateAffinePartial2D(P,Q,ransacReprojThreshold=2.5,maxIters=20000);return None if t is None else(np.hypot(t[0,0],t[1,0]),np.degrees(np.arctan2(t[1,0],t[0,0])),int(n.sum()),t)
def so(k):
    m=k[...,3]>200;p=k[m][:,:3].astype(float);l=p.mean(1);s=p.max(1)-p.min(1);e=cv2.Laplacian(xam(k).astype('float32'),cv2.CV_32F)[N.binary_erosion(m,iterations=4)].std();return l.mean(),s.mean(),p.mean(0).round(),e
C=o(c);m=np.zeros((H,W),'uint8');m[OY+hd[1]:OY+hd[3],OX+hd[0]:OX+hd[2]]=255;l0=so(C);print(f'chuẩn khung {c}: sáng {l0[0]:.1f} đậm màu {l0[1]:.1f} RGB {l0[2]} nét {l0[3]:.1f}')
D0=o(a);md=None
for i in range(a,b+1):
    k=o(i);r=R[i];al=k[...,3];h=khop(xam(C),m,xam(k));l=so(k);L,n=N.label(al>40);z=N.sum(al>40,L,range(1,n+1));vun=[int(v) for v in sorted(z)[:-1]]
    d=k[OY-3:OY,:,3]>90;s=T[r[1]:r[1]+r[3],r[0]:r[0]+r[2],3];mep=[int((u>90).sum()) for u in(s[:,0],s[:,-1],s[0],s[-1])];mau=k[...,:3].astype(int);xa=(al>200)&(np.abs(mau-mau.mean(2,keepdims=True)).max(2)<7)&(mau.mean(2)>175)
    print(f'khung {i}: đầu {"không khớp" if h is None else f"{h[0]*100:.1f}% xoay {h[1]:+.0f}° ({h[2]} điểm)"} | sáng {l[0]:.1f} ({(l[0]/l0[0]-1)*100:+.0f}%) đậm {l[1]:.1f} RGB {l[2]} nét {l[3]:.1f} | chạm đất {int(d.sum())} px | mảnh rời {vun} | sát mép T,P,Tr,D {mep} | điểm trắng xám {int(xa.sum())}')
    if i>a:
        t=khop(xam(D0),None,xam(k));print(f"    so khung {a}: "+("không khớp" if t is None else f"cỡ {t[0]*100:.1f}% ({t[2]} điểm)"))
if len(sys.argv)>6:
    Image.fromarray(np.vstack([np.hstack([(u[...,:3]*(u[...,3:]/255)+np.array([150,142,134])*(1-u[...,3:]/255)).astype('uint8') for u in map(o,g)]) for g in([c,a],[a+1,a+2],[a+3,c]) if max(g)<len(R)])).save(sys.argv[6])
