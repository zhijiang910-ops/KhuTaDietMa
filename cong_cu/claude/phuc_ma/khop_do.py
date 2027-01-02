"""Khớp màu đỏ của một tấm khung về tấm chuẩn. python3 -I khop_do.py <tấm> <tấm chuẩn> <ra>"""
import sys,cv2,numpy as np
a=cv2.imread(sys.argv[1]).astype(float);c=cv2.imread(sys.argv[2]).astype(float)
def do(i):
  m=(i[...,2]>150)&(i[...,1]<70)&(i[...,0]<80);return np.median(i[...,2][m])
k=do(c)/do(a);d=a[...,2]-np.maximum(a[...,0],a[...,1]);w=np.clip((d-50)/50,0,1);w*=np.clip((95-a[...,1])/25,0,1) # chừa vàng lá bùa
w=w[...,None];o=a*(1-w)+a*k*w;cv2.imwrite(sys.argv[3],o.clip(0,255).round().astype('uint8'));print('hệ số đỏ %.3f'%k,do(a),do(c),do(o))
