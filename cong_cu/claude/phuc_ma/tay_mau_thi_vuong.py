"""Nhuộm máu tay to (tay xa) trên mẫu Thi Vương: python3 -I tay_mau_thi_vuong.py <mẫu tay trắng> <ra>"""
import sys,cv2,numpy as np
o=cv2.imread(sys.argv[1])[...,:3];a=o.astype(int)
h=np.zeros(o.shape[:2],'uint8');cv2.fillPoly(h,[np.array([(912,322),(1020,250),(1215,290),(1230,560),(980,560),(905,440),(866,425),(858,365),(880,340)])],1)
b=((a[...,2]>34)&(a[...,2]-a[...,0]>5)&(a[...,2]-a[...,1]<66)&(h>0)).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((3,3)))
Y,X=np.mgrid[:1254,:1254];n=cv2.GaussianBlur(np.random.default_rng(8).random((1254,1254)).astype('f4'),(0,0),6);n=(n-n.mean())/n.std()
d=np.hypot(X-885,Y-385)+n*9;d=np.where((X<1010)&(Y>395),np.hypot(X-900,Y-400)+n*7+40,d)
k=(cv2.GaussianBlur((d>118).astype('f4'),(0,0),2.2)>.5).astype('f4')*b;k=cv2.GaussianBlur(k,(3,3),0)[...,None]
L=np.clip(a.max(2)/228.,0,1)**1.25;c=np.stack([L*30,L*20,L*112],2)
cv2.imwrite(sys.argv[2],(o*(1-k)+c*k).clip(0,255).astype('uint8'))
