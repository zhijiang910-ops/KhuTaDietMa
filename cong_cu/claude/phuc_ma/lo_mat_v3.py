"""Mẫu Thi Vương v3 dạng lộ mặt (dưới 40% máu): bỏ lá bùa, ghép mặt đã chốt (mau/thi_vuong_lo_mat.png, mũ cũ) dưới mũ mới. python3 -I lo_mat_v3.py <ra.png>"""
import cv2,numpy as np,sys
M='/home/user/KhuTaDietMa/nguon/khoa_art/mau/';a=cv2.imread(M+'thi_vuong.png').astype(float);f=cv2.imread(M+'thi_vuong_lo_mat.png').astype(float);h,w=a.shape[:2]
def mat(p,H,W,mem=3):
  m=np.zeros((H,W),'uint8');cv2.fillPoly(m,[np.array(p)],255,16);return cv2.GaussianBlur(m,(0,0),mem/2).astype(float)[...,None]/255
# 1. xóa lá bùa: phần trên vành là thành mũ, dưới là đen
g=np.median(a[:6].reshape(-1,3),0)
o=a.copy();k=mat([(578,160),(662,166),(664,262),(688,350),(594,350),(578,262)],h,w,1.5);o=o*(1-k)+np.array([5,4,5])*k
k=mat([(578,160),(662,166),(662,196),(578,190)],h,w,1.5);o=o*(1-k)+np.array([36,33,35])*k
# vai phải: nối tiếp viền xương cổ áo và tay áo đỏ chỗ lá bùa che
def ve(p,mau):
  global o
  k=mat(p,h,w,1);o=o*(1-k)+np.array(mau)*k
ve([(684,318),(700,322),(700,352),(660,362),(664,345)],a[330,705])
ve([(676,306),(686,306),(692,322),(668,356),(648,356)],[5,4,5]);ve([(688,307),(692,320),(664,350),(655,350)],[176,202,222]);ve([(600,335),(668,352),(664,362),(600,352)],[5,4,5])
# 2. mặt: canh theo hai đầu vành mũ
S=np.array([[690,235],[1118,325]],float);D=np.array([[462,100],[718,140]],float);s=S[1]-S[0];d=D[1]-D[0];z=complex(*d)/complex(*s);A=np.array([[z.real,-z.imag],[z.imag,z.real]]);t=D[0]-A@S[0];T=np.c_[A,t]
fm=mat([(812,344),(900,352),(1068,368),(1046,418),(1034,452),(1012,500),(990,552),(960,622),(940,638),(912,632),(868,590),(840,545),(800,470),(790,410)],*f.shape[:2],4)
F=cv2.warpAffine(f,T,(w,h),flags=cv2.INTER_AREA);K=cv2.warpAffine(fm,T,(w,h),flags=cv2.INTER_LINEAR)[...,None]
o=o*(1-K)+F*K
# 3. bỏ hai mẩu bùa, gắn lá bùa bay (vẫn dính vành mũ, hất lên sang phải)
ve([(592,162),(676,170),(676,188),(592,184)],[38,35,37])
u=cv2.imread(M+'thi_vuong_bua_bay.png',-1);uh,uw=u.shape[:2];z=222/uw;gc=np.radians(-19);R=np.array([[np.cos(gc),-np.sin(gc)],[np.sin(gc),np.cos(gc)]])*z;neo=np.array([.10*uw,.20*uh]);T2=np.c_[R,np.array([606,168])-R@neo]
q=cv2.warpAffine(u,T2,(w,h),flags=cv2.INTER_AREA).astype(float);k=q[...,3:]/255;o=o*(1-k)+q[...,:3]*k
o=o.clip(0,255).astype('uint8');cv2.imwrite(sys.argv[1],o)
c=lambda i,x,y,r:cv2.resize(i[y-r:y+r,x-r:x+r],(700,700),interpolation=cv2.INTER_LANCZOS4)
cv2.imwrite(sys.argv[1].replace('.png','_soi.png'),np.hstack([c(a.astype('uint8'),600,230,170),c(o,600,230,170),cv2.resize(o,(700,700),interpolation=cv2.INTER_AREA)]))
