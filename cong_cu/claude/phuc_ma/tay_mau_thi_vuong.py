"""Nhuộm máu tay to (tay xa) trên mẫu Thi Vương: python3 -I tay_mau_thi_vuong.py <mẫu tay trắng> <ra>"""
import sys,cv2,numpy as np
o=cv2.imread(sys.argv[1])[...,:3];a=o.astype(int)
h=np.zeros(o.shape[:2],'uint8');cv2.fillPoly(h,[np.array([(932,318),(1020,250),(1215,290),(1230,560),(980,560),(905,440),(866,428),(854,405),(854,368),(880,340),(915,332)])],1)
b=((a[...,2]>34)&(a[...,2]-a[...,0]>5)&(a[...,2]-a[...,1]<66)&(h>0)).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((3,3)))
k=cv2.GaussianBlur(b.astype('f4'),(3,3),0)[...,None] # nhuộm đều cả bàn tay
L=np.clip(a.max(2)/228.,0,1)**1.35;c=np.stack([L*34,L*22,L*128],2)
cv2.imwrite(sys.argv[2],(o*(1-k)+c*k).clip(0,255).astype('uint8'))
