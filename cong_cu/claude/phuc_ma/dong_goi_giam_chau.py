"""C2 giẫm nát châu: lấy lại từ CHAU_NUT_VO_gpt.png (1448x1086) ở độ nét cao -> vfx_giam_chau.webp 720x576.
Hàng 1 (3 ô 240): hạt nứt theo 3 mức; hàng 2 (3 ô 240): hạt vỡ theo 3 mức; hàng 3 (ô 96): từng mảnh vỡ tách rời của mức 1, bỏ mảnh giữa dính tia sáng. Tỉ lệ 240/340. Chỉ tách nền đen, cắt, thu đều."""
import os,numpy as np
from PIL import Image
from scipy import ndimage as nd
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/CHAU_NUT_VO_gpt.png').convert('RGB');assert i.size==(1448,1086)
a=np.array(i).astype('float32');A=np.clip((a.max(2)-14)/60,0,1);L=nd.binary_fill_holes(nd.binary_closing(a.max(2)>34,iterations=2));A=np.maximum(A,nd.gaussian_filter(nd.binary_erosion(L,iterations=1).astype('float32'),.8));O=np.zeros((576,720,4),'float32')
def dat(p,w,h,x,y):
  q=np.dstack([np.array(Image.fromarray(p[...,k]).resize((w,h),Image.LANCZOS)) for k in range(4)]);q[...,:3]/=np.maximum(q[...,3:]/255,.004);O[y:y+h,x:x+w]=np.clip(q,0,255)
P=np.dstack([np.minimum(a,A[...,None]*255),A*255])
for r,cy in enumerate((180,543,915)):
  for c,cx in enumerate((542,906)):dat(P[cy-170:cy+170,cx-170:cx+170],240,240,r*240,c*240)
g=a[40:300,780:1020].max(2);T=46;l,n=nd.label(nd.binary_opening(g>T,iterations=3));S=sorted(((l==k+1).sum(),k+1) for k in range(n))[::-1][1:8];print([int(s) for s,_ in S])
for j,(s,k) in enumerate(S):
  m=nd.binary_dilation(l==k,iterations=3);ys,xs=np.nonzero(m);cx,cy=(xs.min()+xs.max())//2,(ys.min()+ys.max())//2;M=nd.gaussian_filter(m.astype('float32'),1);q=np.zeros((136,136,4),'float32');y0,x0=40+cy-68,780+cx-68
  MM=np.zeros(a.shape[:2],'float32');MM[40:300,780:1020]=M;t=P[y0:y0+136,x0:x0+136]*MM[y0:y0+136,x0:x0+136,None];dat(t.astype('float32'),96,96,j*96,480)
F=R+'game/assets_v2/phuc_ma/vfx_giam_chau.webp';Image.fromarray(O.astype('uint8')).save(F,quality=92,method=6,alpha_quality=95);print(os.path.getsize(F)//1024,'KB')
