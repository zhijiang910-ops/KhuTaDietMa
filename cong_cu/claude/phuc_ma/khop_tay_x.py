# Đo khớp 5 đầu ngón bàn chưởng vàng với bàn tay than/hố (ma trận KH trong hero_pm.js): python3 khop_tay_x.py <thư mục ra> (chạy ở gốc repo)
import numpy as np
from PIL import Image,ImageDraw
from scipy.optimize import least_squares
import sys;S=sys.argv[1]+'/'
v=Image.open('game/assets_v2/phuc_ma/vfx_x.webp').convert('RGBA').crop((0,512,512,1024))
h=Image.open('nguon/phuc_ma_v8/vfx_qfcv/X_BAN_TAY_THAN_gpt.png').convert('RGB').crop((0,0,768,512))
# đầu ngón + khớp giữa ngón (gốc móng) để ép cả hướng ngón
g=np.array([(50,373),(130,436),(265,473),(405,428),(462,343)],float);G=np.c_[-172+g[:,0]*.6719,-213.3+g[:,1]*.6719]
H=np.array([(103,255),(228,408),(397,448),(556,397),(640,312)],float)
def ap(p,X,f):
  a=X.copy();a=a if not f else np.c_[768-a[:,0],a[:,1]]
  p=np.r_[p,[0]*(8-len(p))];w=1+p[6]*a[:,0]/768+p[7]*a[:,1]/768;return np.c_[(p[0]*a[:,0]+p[1]*a[:,1]+p[2])/w,(p[3]*a[:,0]+p[4]*a[:,1]+p[5])/w]
R={}
for f in(0,1):
  T=G if not f else G
  HH=H[::-1] if f else H
  for n,k in(('affine',6),('phoi canh',8)):
    r=least_squares(lambda p:np.r_[(ap(p,HH,f)-T).ravel(),(0.0 if k==6 else 25*p[6:])],np.r_[.52,0,-193,0,.5,-120,[0]*(k-6)])
    R[f,k]=r.x;print('lat' if f else 'thuong',n,np.hypot(*(ap(r.x,HH,f)-T).T).round(1),r.x.round(3))
# chồng hình (2 px/px game)
def ve(p,f):
  o=Image.new('RGB',(760,640),(45,45,50));gg=v.resize((688,688));o.paste(gg,(380-344,430-427),gg)
  p=np.r_[p,[0]*(8-len(p))];M=np.array([[p[0],p[1],p[2]],[p[3],p[4],p[5]],[p[6]/768,p[7]/768,1]]);
  if f:M=M@np.array([[-1,0,768],[0,1,0],[0,0,1.]])
  M=np.array([[2,0,380],[0,2,430],[0,0,1.]])@M;I=np.linalg.inv(M);I/=I[2,2]
  w=h.transform((760,640),Image.PERSPECTIVE,I.ravel()[:8],3);a=np.array(o).astype(float)*.55+np.array(w).astype(float)*np.array([.2,1.6,2.2]);return Image.fromarray(a.clip(0,255).astype('uint8'))
s=Image.new('RGB',(1520,1280));s.paste(ve([.511,0,-193,0,.511,-117],0),(0,0));s.paste(ve(R[0,6],0),(760,0));s.paste(ve(R[1,6],1),(0,640));s.paste(ve(R[1,8],1),(760,640));s.save(S+'khop.png')
