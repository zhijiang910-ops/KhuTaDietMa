"""Gỡ sao Gemini nằm trên hình vẽ (nền không xám): python3 go_sao3.py <ảnh> <ra> <cx> <cy>. Chọn vị trí, cỡ, độ mờ sao cho ảnh sau khi trừ sao mượt nhất qua đường viền sao."""
import sys,numpy as np
from PIL import Image
from scipy.optimize import minimize
I,O,cx,cy=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]);a=np.array(Image.open(I).convert('RGB')).astype(float);R=40;x0,y0=round(cx)-R,round(cy)-R;s=a[y0:y0+2*R+1,x0:x0+2*R+1];Y,X=np.mgrid[y0:y0+2*R+1,x0:x0+2*R+1]
def sao(cx,cy,r,p):
    A=0
    for u in(-.375,-.125,.125,.375):
        for v in(-.375,-.125,.125,.375):A=A+((np.abs(X+u-cx)**p+np.abs(Y+v-cy)**p)<abs(r)**p)
    return A/16
def go(q):A=sao(*q[:4])*q[4];return (s-255*A[...,None])/(1-A[...,None]),A
def f(q):
    if not(.15<q[4]<.45 and .5<q[3]<.8 and 18<q[2]<34 and abs(q[0]-cx)<4 and abs(q[1]-cy)<4):return 1e9
    t,A=go(q);return np.minimum(np.abs(np.diff(t,axis=0)),60).mean()+np.minimum(np.abs(np.diff(t,axis=1)),60).mean()+np.maximum(-t,0).mean()*4
b=min((minimize(f,[cx+dx,cy+dy,r,.64,al],method='Nelder-Mead',options=dict(maxiter=260)) for dx in(-1,1) for dy in(-1,1) for r in(24,28) for al in(.26,.32)),key=lambda z:z.fun)
print(b.x.round(2),b.fun);t,A=go(b.x);t=np.clip(t,0,255)
# viền sao còn lem mảnh: lấy trung vị lân cận đúng dải viền
from scipy import ndimage as N
v=(N.maximum_filter(A,3)-N.minimum_filter(A,3))>.12;m=np.stack([N.median_filter(t[...,k],5) for k in range(3)],2);t[v]=m[v];a[y0:y0+2*R+1,x0:x0+2*R+1]=t;Image.fromarray(a.round().astype('uint8')).save(O)
