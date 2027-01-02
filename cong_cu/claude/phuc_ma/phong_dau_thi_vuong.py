"""Phóng riêng cái đầu (mũ, tua, sọ, lá bùa) của mẫu Thi Vương mới, thân giữ nguyên.
python3 -I phong_dau_thi_vuong.py <mẫu gốc> <hệ số> <ra.png>"""
import sys
import numpy as np,cv2
a=cv2.imread(sys.argv[1]);K=float(sys.argv[2]);H,W=a.shape[:2];P=160
G=np.median(a[:6].reshape(-1,3),0)
a=cv2.copyMakeBorder(a,P,20,P,20,cv2.BORDER_CONSTANT,value=G.tolist());h,w=a.shape[:2]
d=(np.abs(a.astype(float)-G).max(2)>24).astype('uint8');d=np.pad(d,1);ff=d.copy();cv2.floodFill(ff,None,(0,0),2);fg=(ff!=2)[1:-1,1:-1].astype('uint8')
def poly(p):
  m=np.zeros((h,w),'uint8');cv2.fillPoly(m,[np.array(p)+P],1);return m&fg
mu=poly([(30,0),(760,0),(760,185),(690,200),(672,262),(590,300),(566,262),(560,240),(530,212),(512,186),(498,180),(470,150),(440,200),(250,290),(30,290)])
bua=poly([(583,163),(662,166),(662,262),(684,344),(600,348),(583,262)])
than=fg&(1-mu)&(1-bua)
A=(620+P,300+P);M=cv2.getRotationMatrix2D(A,0,K);M[1,2]+=26 # hạ xuống cho cổ khỏi dài
# nền xám, rồi đầu phóng (sau cổ áo), rồi thân, rồi lá bùa phóng
_,L,st,_=cv2.connectedComponentsWithStats(than);than=(L==1+st[1:,4].argmax()).astype('uint8')
E=np.ones((3,3),"uint8");mu,bua,than=[cv2.erode(v,E) for v in (mu,bua,than)]
def s(m): return cv2.GaussianBlur(m.astype('float32'),(3,3),0)[...,None]
o=np.ones_like(a,float)*G
# cổ: khối đen sau cổ áo
co=np.zeros((h,w),'uint8');cv2.fillPoly(co,[np.array([(505,160),(667,160),(667,305),(560,305),(505,215)])+P],1,16);t=s(co);o=o*(1-t)+np.array([4,3,4])*t
wm=lambda m:cv2.warpAffine(m.astype('float32'),M,(w,h),flags=cv2.INTER_CUBIC).clip(0,1)[...,None]
wa=cv2.warpAffine(a,M,(w,h),flags=cv2.INTER_CUBIC,borderValue=G.tolist()).astype(float)
t=wm(mu);o=o*(1-t)+wa*t
t=s(than);o=o*(1-t)+a*t
# chỗ lá bùa cũ trên thân: lót đen
t=s(bua);o=o*(1-t)+np.array([4,3,4])*t
t=wm(bua);o=o*(1-t)+wa*t
cv2.imwrite(sys.argv[3],o.clip(0,255).astype('uint8'))
