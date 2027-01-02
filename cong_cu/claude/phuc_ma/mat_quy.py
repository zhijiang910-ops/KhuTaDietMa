"""Chép mặt quỷ trên yếm của tấm 4 Thi Vương sang tấm khác. python3 -I mat_quy.py <tấm> <ra> cx,cy,rộng,góc ..."""
import sys,cv2,numpy as np
a=cv2.imread(sys.argv[1]).astype(float);f=cv2.imread('/home/user/KhuTaDietMa/nguon/quai_moi/khung_moi/thi_vuong/04_Goi_gam_quy_chet_4_khung.png')
H,W=a.shape[:2];x0,y0,x1,y1=262,200,358,304;c=f[y0:y1,x0:x1];v=c.astype(int);s=((c.max(2)>75)&~((v[...,2]-v[...,0]>75)&(v[...,1]>90))).astype('uint8');n,L,st,_=cv2.connectedComponentsWithStats(s)
for k in range(1,n): # bỏ mảng dính mép (viền cổ, tay áo)
  x,y,w,h,ar=st[k]
  if x==0 or x+w==x1-x0 or y+h==y1-y0 or ar<60:s[L==k]=0
ys,xs=np.where(s);sw=xs.max()-xs.min();C=((xs.max()+xs.min())/2,(ys.max()+ys.min())/2);K=cv2.dilate(s,np.ones((5,5)))*255
for t in sys.argv[3:]:
  cx,cy,w,g=map(float,t.split(','));z=w/sw;T=cv2.getRotationMatrix2D(C,-g,z);T[:,2]+=[cx-C[0],cy-C[1]]
  q=cv2.boxPoints(((cx,cy),(w*1.3,w*1.08),g)).astype(int);r=np.zeros((H,W),'uint8');cv2.fillPoly(r,[q],1);o=a.clip(0,255).astype('uint8')
  m=((o.max(2)>62)&(r>0)).astype('uint8');n,L,st,_=cv2.connectedComponentsWithStats(m);e=np.zeros_like(m)
  for k in range(1,n):
    b=(L==k);lo=cv2.dilate(b.astype('uint8'),np.ones((3,3)))*(1-r)
    if not (lo*(o.max(2)>62)).any():e|=b.astype('uint8')
  e=cv2.dilate(e,np.ones((9,9)));o=cv2.inpaint(o,e,7,cv2.INPAINT_TELEA).astype(float)
  p=cv2.warpAffine(c,T,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(float);k=cv2.GaussianBlur(cv2.warpAffine(K,T,(W,H)),(3,3),0)[...,None]/255.;a=o*(1-k)+p*k
cv2.imwrite(sys.argv[2],a.clip(0,255).round().astype('uint8'))
