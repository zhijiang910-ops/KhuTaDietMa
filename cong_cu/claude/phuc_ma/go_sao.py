"""Gỡ dấu sao Gemini (lớp trắng mờ) bằng tính ngược màu gốc: python3 go_sao.py <ảnh Cương Thi 2304x1728 làm mẫu sao> <ảnh vào> <ảnh ra>
Mẫu sao lấy từ phần nằm trên nền xám trơn, đối xứng 8 hướng."""
import sys,numpy as np
from PIL import Image
M,I,O=sys.argv[1:4];R=68
def doc(p):
  a=np.array(Image.open(p).convert('RGB')).astype(float);return a,np.median(a[:8].reshape(-1,3),0)
a,g=doc(M);h,w=a.shape[:2]
cx,cy=w*.95139,h*.9352  # tâm sao gần đúng trên ảnh Gemini 4:3
Y,X=np.mgrid[round(cy)-R:round(cy)+R+1,round(cx)-R:round(cx)+R+1]
def sao(cx,cy,r,p):  # hình sao bốn cánh lõm: |x|^p+|y|^p=r^p, khử răng cưa bằng lấy mẫu 4x4
  A=0
  for u in(-.375,-.125,.125,.375):
    for v in(-.375,-.125,.125,.375):A=A+((np.abs(X+u-cx)**p+np.abs(Y+v-cy)**p)<r**p)*(np.maximum(np.abs(X+u-cx),np.abs(Y+v-cy))<48)  # đầu cánh cụt
  return A/16
t=a[Y[0,0]:Y[-1,0]+1,X[0,0]:X[0,-1]+1];xam=(t.max(2)-t.min(2)<9)&(t.mean(2)>g.mean()-6)&(Y>cy+10);al=(t.mean(2)-g.mean())/(255-g.mean())
from scipy.optimize import minimize
f=lambda q:np.abs(sao(*q[:4])*q[4]-al)[xam].mean()
best=min((minimize(f,[cx+dx,cy+dy,r,e,.5],method='Nelder-Mead',options=dict(maxiter=600,initial_simplex=None)) for dx in(0,-1) for dy in(0,1) for r in(48,51) for e in(.6,.7)),key=lambda z:z.fun)
A=sao(*best.x[:4])*best.x[4];print('khớp sao',best.x.round(3),'sai số',round(best.fun,4))
b,_=doc(I);assert b.shape==a.shape,'khác cỡ ảnh mẫu'
s=b[Y[0,0]:Y[-1,0]+1,X[0,0]:X[0,-1]+1];s[:]=np.clip((s-255*A[...,None])/(1-A[...,None]),0,255)
Image.fromarray(b.round().astype('uint8')).save(O)
