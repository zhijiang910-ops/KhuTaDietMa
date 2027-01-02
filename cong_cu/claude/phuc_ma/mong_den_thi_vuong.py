"""Móng tay gần (xương trắng) của mẫu Thi Vương: đỏ -> đen bóng. python3 -I mong_den_thi_vuong.py <mẫu> <ra>"""
import sys,cv2,numpy as np
o=cv2.imread(sys.argv[1])[...,:3];a=o.astype(int)
V=[[(578,530),(606,538),(632,585),(618,588),(584,560)],[(594,632),(618,632),(628,700),(612,704),(598,668)],[(562,668),(588,666),(594,735),(578,735),(566,700)],[(512,668),(536,668),(536,722),(522,722),(514,700)],[(465,659),(482,659),(482,682),(476,705),(471,705),(467,685)]]
k=np.zeros(o.shape[:2],'f4')
for p in V:
  h=np.zeros(k.shape,'uint8');cv2.fillPoly(h,[np.array(p)],1);m=((a[...,2]>45)&(a[...,2]>a[...,1]*2.1)&(h>0)).astype('uint8')
  n,L,st,_=cv2.connectedComponentsWithStats(m);q=1+st[1:,4].argmax();k=np.maximum(k,cv2.dilate((L==q).astype('uint8'),np.ones((3,3)))*((a[...,2]-a[...,1]>12)&(a[...,2]>a[...,1]*1.45)))
k=cv2.GaussianBlur(k,(3,3),0)[...,None];L=cv2.GaussianBlur(a[...,2].astype('f4'),(3,3),0)/215
g=np.interp(L,[.15,.55,.72,.95],[14,44,58,122])[...,None];c=g*np.array([1.,.96,1.0])
cv2.imwrite(sys.argv[2],(o*(1-k)+c*k).clip(0,255).astype('uint8'))
