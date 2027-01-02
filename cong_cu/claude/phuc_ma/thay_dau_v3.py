"""Thay đầu lộ mặt vào từng khung còn bùa (dưới 40% máu). python3 -I thay_dau_v3.py <mẫu lộ mặt.png> <tấm.png> <cột>x<hàng> <ra.png>"""
import cv2,numpy as np,sys
a=cv2.imread('/home/user/KhuTaDietMa/nguon/khoa_art/mau/thi_vuong.png');b=cv2.imread(sys.argv[1]);t=cv2.imread(sys.argv[2]);c,r=map(int,sys.argv[3].split('x'));o=t.astype(float)
d=(np.abs(a.astype(int)-b).max(2)>12).astype('uint8');d=cv2.morphologyEx(d,cv2.MORPH_CLOSE,np.ones((25,25)));d=cv2.dilate(d,np.ones((5,5)))
sf=cv2.SIFT_create(4000,contrastThreshold=.02);m=np.zeros(a.shape[:2],'uint8');m[0:360,440:740]=255;k0,d0=sf.detectAndCompute(a,m);H,W=t.shape[0]//r,t.shape[1]//c
for i in range(c*r):
  x,y=i%c*W,i//c*H;k1,d1=sf.detectAndCompute(t[y:y+H,x:x+W],None);g=[p for p,q in cv2.BFMatcher().knnMatch(d0,d1,k=2) if p.distance<.8*q.distance]
  T,I=cv2.estimateAffinePartial2D(np.float32([k0[p.queryIdx].pt for p in g]),np.float32([k1[p.trainIdx].pt for p in g]),ransacReprojThreshold=3);n=int(I.sum());print(i+1,'điểm khớp',n,'cỡ %.3f góc %.1f'%(np.hypot(*T[:,0]),np.degrees(np.arctan2(T[1,0],T[0,0]))))
  f=cv2.warpAffine(b,T,(W,H),flags=cv2.INTER_AREA).astype(float);q=cv2.GaussianBlur(cv2.warpAffine(d*255,T,(W,H)),(3,3),0)[...,None]/255.;v=o[y:y+H,x:x+W];v[:]=v*(1-q)+f*q
cv2.imwrite(sys.argv[4],o.clip(0,255).astype('uint8'))
