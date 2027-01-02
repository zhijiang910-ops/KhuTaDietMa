"""Đo bộ khung so với mẫu: python3 do_khung.py <mau tên trong net_moi> <tấm.png>:<cột>x<hàng> ... ; in cỡ (SIFT so mẫu, 1.00 = trung vị cả bộ), đất, mép, đầy viền."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np,cv2,json
from PIL import Image
from scipy import ndimage as nd
from do_net import do,R
def khung(p,c,h):
  im=Image.open(p).convert('RGB');a=np.array(im).astype(int);bg=np.median(np.r_[a[:8].reshape(-1,3),a[-8:].reshape(-1,3)],0);m=np.abs(a-bg).max(2)>22;L,n=nd.label(nd.binary_closing(m,iterations=2));z=nd.sum(m,L,range(1,n+1));W,H=im.width/c,im.height/h;o=[[np.zeros_like(m),0] for _ in range(c*h)]
  for i,s in enumerate(nd.find_objects(L)):
    if z[i]<60:continue
    k=int((s[0].start+s[0].stop)/2//H)*c+int((s[1].start+s[1].stop)/2//W);o[k][0]|=(L==i+1)&m
  r=[]
  for k,(q,_) in enumerate(o):
    y,x=np.where(q);b=(x.min(),y.min(),x.max()+1,y.max()+1);f=nd.binary_fill_holes(q);A=np.dstack([a,f*255]).astype('uint8');x0,y0=k%c*W,k//c*H;r.append((Image.fromarray(A).crop(b),dict(dat=b[3]-y0,tren=b[1]-y0,trai=b[0]-x0,phai=x0+W-b[2],cao=b[3]-b[1],o=H)))
  return r
if __name__=='__main__':
  ten=sys.argv[1];cao=json.load(open(R+'nguon/khoa_art/co.json'))[ten]['cao'];M=Image.open(R+f'nguon/quai_moi/net_moi/{ten}.png').convert('RGBA');g=Image.new('RGBA',M.size,(128,)*3+(255,));g.alpha_composite(M);S=cv2.SIFT_create(4000);mg=cv2.cvtColor(np.array(g.convert('RGB').resize((M.width*700//M.height,700),3)),cv2.COLOR_RGB2GRAY);k0,d0=S.detectAndCompute(mg,None);B=cv2.BFMatcher();T=[]
  for v in sys.argv[2:]:
    p,l=v.rsplit(':',1);c,h=map(int,l.split('x'))
    for i,(f,t) in enumerate(khung(p,c,h)):
      q=Image.new('RGBA',f.size,(128,)*3+(255,));q.alpha_composite(f);k1,d1=S.detectAndCompute(cv2.cvtColor(np.array(q.convert('RGB')),cv2.COLOR_RGB2GRAY),None);e=[x for x,y in (w for w in B.knnMatch(d1,d0,k=2) if len(w)==2) if x.distance<.78*y.distance];sc=0;ng=0
      if len(e)>7:
        X,I=cv2.estimateAffinePartial2D(np.float32([k0[x.trainIdx].pt for x in e]),np.float32([k1[x.queryIdx].pt for x in e]),ransacReprojThreshold=6);sc=np.hypot(X[0,0],X[1,0]);ng=int(I.sum())
      T.append((os.path.basename(p)[:2],i+1,sc,ng,t))
  md=np.median([x[2] for x in T if x[3]>14])
  for a,i,s,n,t in T:print(f"{a}.{i} cỡ {s/md:.2f} ({n} điểm) cao {t['cao']} đất {t['dat']:.0f}/{t['o']:.0f} mép T{t['trai']:.0f} P{t['phai']:.0f} trên {t['tren']:.0f}"+('  <<' if abs(s/md-1)>.04 and n>14 else ''))
  print('một px mẫu cao 700 =',round(float(md),3),'px tấm; người đứng cao',round(700*md),'px tấm cho',cao,'px trận')
