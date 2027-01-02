import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFilter
S='/tmp/';R='/home/user/KhuTaDietMa/nguon/'
m=np.array(Image.open(R+'quai_moi/net_moi/thi_vuong.png').convert('RGBA'));print(m.shape)
H,W=m.shape[:2];g=Image.new('RGBA',(W,H),(128,128,128,255));g.alpha_composite(Image.fromarray(m));M=np.array(g.convert('RGB'))
u=np.array(Image.open(R+'quai_moi/khung_moi/thi_vuong/_goc/lo_mat_gpt.png').convert('RGB'))
sf=cv2.SIFT_create(6000);k1,d1=sf.detectAndCompute(cv2.cvtColor(u,7),None);k2,d2=sf.detectAndCompute(cv2.cvtColor(M,7),None)
q=[a for a,b in cv2.BFMatcher().knnMatch(d1,d2,k=2) if a.distance<.75*b.distance]
T,inl=cv2.estimateAffinePartial2D(np.float32([k1[a.queryIdx].pt for a in q]),np.float32([k2[a.trainIdx].pt for a in q]),ransacReprojThreshold=3);print(len(q),inl.sum(),T)
U=cv2.warpAffine(u,T,(W,H),flags=cv2.INTER_AREA,borderValue=(128,128,128))
Image.fromarray(np.hstack([M,U])).save(S+'gm0.png')
d=np.abs(M.astype(int)-U).max(2);Image.fromarray((d>40).astype('uint8')*255).save(S+'gm1.png');np.save(S+'U.npy',U)
