# Tấm 6 ô con mắt (đã bỏ lửa quanh châu) để AI chỉ đổi hướng nhìn. Ra goi_gpt/gui_tung_viec/V_MAT_LIEC_6_o.png
import numpy as np,cv2,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/V_CHAU_MAT_gpt.png').convert('RGB')).astype('float32')
q=a[:512,:512];u=a[512:,512:1024].max(2);h=np.zeros((512,512),bool)
for x0,y0,x1,y1 in((198,78,316,186),(198,314,316,416),(80,190,168,312),(346,190,434,312)):h[y0:y1,x0:x1]=1
k=cv2.morphologyEx(((u>13)&h).astype('uint8'),cv2.MORPH_CLOSE,np.ones((5,5)));v,_=cv2.findContours(k,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);k[:]=0;cv2.drawContours(k,[c for c in v if cv2.contourArea(c)>800],-1,1,-1)
Y,X=np.mgrid[0:512,0:512];A=np.maximum(cv2.GaussianBlur(cv2.erode(k,np.ones((3,3))).astype('float32'),(0,0),.8),np.clip(132-np.hypot(X-256,Y-249),0,1));c=q*A[...,None]
c=cv2.warpAffine(c,np.float32([[1,0,0],[0,1,7]]),(512,512));Image.fromarray(np.tile(c,(2,3,1)).round().clip(0,255).astype('uint8')).save(R+'nguon/phuc_ma_v8/goi_gpt/gui_tung_viec/V_MAT_LIEC_6_o.png')
