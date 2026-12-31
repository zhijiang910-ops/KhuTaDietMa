"""Gỡ dấu sao Gemini khi biết tâm: python3 go_sao2.py <ảnh> <ra> <cx> <cy> [r=24]. Khớp hình sao và độ mờ trên phần nền xám rồi tính ngược màu gốc."""
import sys,numpy as np
from PIL import Image
from scipy.optimize import minimize
I,O,cx,cy=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]);r=float(sys.argv[5]) if len(sys.argv)>5 else 24
a=np.array(Image.open(I).convert('RGB')).astype(float);R=round(r*1.4);y0,x0=round(cy)-R,round(cx)-R;s=a[y0:y0+2*R+1,x0:x0+2*R+1];Y,X=np.mgrid[y0:y0+s.shape[0],x0:x0+s.shape[1]]
xam=(s.max(2)-s.min(2)<10);g=np.median(np.concatenate([s[0][xam[0]],s[:,-1][xam[:,-1]]]),0);al=(s.mean(2)-g.mean())/(255-g.mean());xam&=(al>-.02)&(al<.45)
def sao(cx,cy,r,p):
  A=0
  for u in(-.375,-.125,.125,.375):
    for v in(-.375,-.125,.125,.375):A=A+((np.abs(X+u-cx)**p+np.abs(Y+v-cy)**p)<abs(r)**p)
  return A/16
f=lambda q:np.minimum(np.abs(sao(*q[:4])*q[4]-al),.15)[xam].mean()
b=min((minimize(f,[cx+dx,cy+dy,r*k,e,.28],method='Nelder-Mead',options=dict(maxiter=500)) for dx in(0,.5) for dy in(0,.5) for k in(1,1.1) for e in(.6,.7)),key=lambda z:z.fun)
A=sao(*b.x[:4])*b.x[4];print('sao',b.x.round(3),'sai số',round(b.fun,4));q=np.clip((s-255*A[...,None])/(1-A[...,None]),0,255)
n=(np.abs(q-g).max(2)<16)&(A>0)|((np.abs(q-g).max(2)<30)&(q.max(2)-q.min(2)<8)&(A>0)&(A<b.x[4]*.98));q[n]=g;a[y0:y0+2*R+1,x0:x0+2*R+1]=q;Image.fromarray(a.round().astype('uint8')).save(O)
