"""Sửa gói sprite v7 -> out/v8. python3 tools/sua_v7.py <thư mục frames của v7>. Ô ra 320x256, neo x=160, đất y=242."""
import sys,json,math,os,numpy as np,cv2
from PIL import Image
R=sys.argv[1].rstrip('/')+'/';O=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'out/v8/');Z=4
def F(n,i):
    a=np.array(Image.open(R+f'{n}/{n}_{i:02d}.png').convert('RGBA')).astype(np.float32);a[...,:3]*=a[...,3:]/255;return a   # nhân sẵn alpha
def un(a):
    a=a.copy();al=np.maximum(a[...,3:],1e-3)/255;a[...,:3]=np.where(a[...,3:]>1,a[...,:3]/al,0);return a.clip(0,255)
def over(a,b):return a+b*(1-a[...,3:]/255)            # a đè lên b
def warp(a,M,z=Z):                                      # M: 2x3 trong tọa độ ô, ra khung phóng z
    S=np.array([[z,0,(z-1)/2],[0,z,(z-1)/2]],float);M=np.vstack([M,[0,0,1]]);return cv2.warpAffine(a,(S@M),(256*z,256*z),flags=cv2.INTER_CUBIC).clip(0,255)
def sim(p,q,s=1,r=0):                                   # xoay r độ (chiều kim đồng hồ), phóng s, đưa p tới q
    c,n=s*math.cos(math.radians(r)),s*math.sin(math.radians(r));return np.array([[c,-n,q[0]-c*p[0]+n*p[1]],[n,c,q[1]-n*p[0]-c*p[1]]])
def down(a):return cv2.resize(a,(256,256),interpolation=cv2.INTER_AREA)
Y,X=np.mgrid[0:256,0:256].astype(np.float32)
def poly(p):
    m=np.zeros((256*8,256*8),np.uint8);cv2.fillPoly(m,[np.round(np.array(p,float)*8).astype(np.int32)],255);return cv2.resize(m,(256,256),interpolation=cv2.INTER_AREA)[...,None]/255.
# màu: khung 1 của mọi động tác cùng dáng idle 1, nên khớp biểu đồ màu từ đó
def lut(n):
    a,b=un(F(n,1)),un(F('idle',1));L=[];q=np.linspace(0,100,41)
    for c in range(3):
        u,v=[np.percentile(k[...,c][k[...,3]>250],q) for k in(a,b)];u=np.maximum.accumulate(u+np.arange(41)*1e-3);d=np.interp(np.arange(256),u,v-u);d=cv2.GaussianBlur(d.astype(np.float32).reshape(1,-1),(0,0),12).ravel();L.append(np.arange(256)+d)
    return L
def mau(a,L):
    u=un(a)
    for c in range(3):u[...,c]=np.interp(u[...,c],np.arange(256),L[c])
    u=u.clip(0,255);u[...,:3]*=u[...,3:]/255;return u
def remap(a,sx,sy):return cv2.remap(a,sx.astype(np.float32),sy.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT).clip(0,255)
def nam_tay(a,W,E,k=1.28):                              # W cổ tay, E hướng nắm tay
    d=np.array(E,float)-W;d/=np.hypot(*d);t=(X-W[0])*d[0]+(Y-W[1])*d[1];p=-(X-W[0])*d[1]+(Y-W[1])*d[0]
    s=np.interp(t,[-44,-3],[1,k]);z=np.interp(abs(p),[13,20],[1,0])*(t>-44);s=1+(s-1)*z
    t2=np.where(t>0,t/(1+(k-1)*z),t);p2=p/s;return remap(a,W[0]+t2*d[0]-p2*d[1],W[1]+t2*d[1]+p2*d[0])
def bap_chan(a,A,B,k):                                  # A dưới gối, B cổ chân
    A,B=np.array(A,float),np.array(B,float);L=np.hypot(*(B-A));d=(B-A)/L;t=(X-A[0])*d[0]+(Y-A[1])*d[1];p=-(X-A[0])*d[1]+(Y-A[1])*d[0]
    f=np.interp(t,[-6,3,L+12,L+20],[0,1,1,0]);s=1+(k-1)*f;w=7.
    ap=abs(p);src=np.where(ap<w*s,ap/s,np.interp(ap,[0,w*k,w*k+9,99],[0,w,w*k+9,99]));src=np.where(f>0,src,ap);src=np.where(ap<w*s,ap/s,ap+(w-w*s)*np.clip(1-(ap-w*s)/9,0,1))
    q=np.sign(p)*src;return remap(a,A[0]+t*d[0]-q*d[1],A[1]+t*d[1]+q*d[0])
# --- đá: thân trên khung 2 + chân khung 3/4
KL=lut('kick');K={i:mau(F('kick',i),KL) for i in range(1,7)}
TREN=poly([(0,0),(256,0),(256,144.6),(131,144.6),(130.5,155),(126,158.5),(118,160.6),(96,161),(94,156),(0,156)])
DUOI3=poly([(80,146.5),(121,146.5),(126,143),(131,141.5),(136,138.6),(143,136),(150,130),(256,130),(256,256),(0,256),(0,150)])
def da(chan,nghieng):
    T=sim((111,149),(113,159),1.07);foot=159+(240.5-149)*1.07;up=240.5-foot;T=T+np.array([[0,0,0],[0,0,up]])
    dx=102.5-(113+(105.5-111)*1.07);T=T+np.array([[0,0,dx],[0,0,0]])
    lo=np.zeros((1024,1024,4),np.float32)
    for a,M in chan:lo=over(warp(a,np.vstack([T,[0,0,1]])[:2]@np.vstack([M,[0,0,1]])),lo)
    U=sim((113,158),(113+dx,158+up),1,nghieng);return down(over(warp(K[2]*TREN,U),lo))
k3=K[3]*DUOI3;I=np.eye(3)[:2]
d3=da([(k3,I)],-3)
DUI4=poly([(80,146.5),(121,146.5),(126,143),(131,141),(136,137.5),(143,134),(150,128),(171.3,128),(171.3,163.5),(134,166),(134,256),(0,256),(0,150)])
OC=poly([(160,146),(173.5,149),(256,150),(256,200),(175,200),(157,172),(158,160)])
d4=da([(K[3]*OC,sim((166,160),(175.5,144.5),1,-27)),(K[4]*DUI4,I)],-7)
HL,PL=lut('hit'),lut('punch_left')
pl={i:mau(F('punch_left',i),PL) for i in range(1,9)}
pl[4]=nam_tay(pl[4],(194.5,122),(203,122.6));pl[5]=nam_tay(pl[5],(203.5,121),(212,122.5));pl[6]=nam_tay(pl[6],(194.5,125.6),(203,128))
dz={i:F('death',i) for i in range(1,8)}
for i,k,g,x in[(4,1.13,((166,216),(183,224)),((171,192),(190,189))),(5,1.15,((168,214),(184,223)),((174,188),(192,184))),(6,1.38,((174,222),(191,227)),((177,199),(194,199))),(7,1.36,((172,222),(190,227)),((180,199),(197,198)))]:
    dz[i]=bap_chan(dz[i],*g,k);dz[i]=bap_chan(dz[i],*x,k)
f=lambda n,L:[(F(n,i),0) for i in L]
CL={'idle':(f('idle',[2,3,4,3]),[190,190,230,190],True),'run_start':(f('run_start',[1,2,3]),[60,60,60],False),'run':(f('run',[1,2,4,3]),[85,75,85,75],True),'run_stop':(f('run_stop',[1,2,3,4]),[60,75,75,80],False),
'punch_left':([(pl[i],0) for i in range(2,9)],[55,35,45,85,50,50,60],False),
'punch_right':(f('punch_right',[2,3,5,6,7]),[60,40,125,60,70],False),
'kick':([(K[2],10),(d3,10),(d4,10),(K[5],10),(F('punch_right',7),6)   # đá 6 gót bị lem, cùng dáng với đấm phải 7
],[65,40,130,65,75],False),
'hit':([(mau(F('hit',i),HL),0) for i in range(2,8)],[60,75,75,75,70,70],False),
'death':([(dz[i],0 if i<3 else -42) for i in range(1,8)],[80,90,85,80,80,100,600],False)}
if __name__=='__main__':
    meta={}
    for n,(L,ms,loop) in CL.items():
        S=np.zeros((256,320*len(L),4),np.uint8)
        for k,(a,dx) in enumerate(L):
            q=un(a);q[...,3][q[...,3]<6]=0;m=(q[...,3]>0).astype(np.uint8);c,l,st,_=cv2.connectedComponentsWithStats(m,8)
            for j in range(1,c):
                if st[j,4]<60:q[l==j]=0
            q[q[...,3]==0]=0;o=np.zeros((256,320,4),np.uint8);x0=32+dx;xs=np.where(m.any(0))[0]
            assert xs[0]+x0>=0 and xs[-1]+x0<320,(n,k)
            M=np.zeros((256,400,4),np.uint8);M[:,40+x0:40+x0+256]=q.round().astype(np.uint8);S[:,k*320:k*320+320]=M[:,40:360]
        Image.fromarray(S).save(O+f'{n}_{len(L)}x1.png');meta[n]={'file':f'{n}_{len(L)}x1.png','frames':len(L),'ms':ms,'loop':loop}
    json.dump({'version':'v8','frame_width':320,'frame_height':256,'anchor_x':160,'ground_y':242,'animations':meta},open(O+'v8.json','w'),indent=1)
    print({n:m['frames'] for n,m in meta.items()})
