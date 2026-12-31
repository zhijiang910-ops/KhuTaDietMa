"""Đại chiêu X: bàn tay than rã dần + hố bàn tay (lưới 2x2 ô 768x512, nền đen): python3 dong_goi_x_than.py
-> vfx_x_than.webp (16 khung 4x4 ô 512x342: than, rạn, cháy rụi dần tới tàn lửa) và vfx_x_ho.webp (4 khung hố nguội dần; 2x2 ô 640x427)"""
import os,numpy as np
from PIL import Image,ImageFilter,ImageDraw
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';D=R+'nguon/phuc_ma_v8/vfx_qfcv/';W,H=640,427
def o(n,j):a=np.array(Image.open(D+n).convert('RGB')).astype('float32')/255;return a[j//2*512:j//2*512+512,j%2*768:j%2*768+768]
def dac(c,ng,dong,min_px=4000):  # mặt nạ đặc: khối lớn liền nhau của hình (bỏ vết nứt, tàn lửa rời), lấp lỗ bên trong
  import scipy.ndimage as N
  m=c.max(2)>ng;m=N.binary_closing(np.pad(m,40),N.generate_binary_structure(2,1),iterations=dong)[40:-40,40:-40];m=N.binary_opening(m,iterations=5);l,n=N.label(m)
  if not n:return np.zeros(m.shape,'float32')
  q=N.sum(m,l,range(1,n+1));m=np.isin(l,[i+1 for i in range(n) if q[i]>min_px]);m=N.binary_fill_holes(m)
  return np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(3))).astype('float32')/255
def khung(c,M,s):
  A=np.clip((c.max(2)-.03)*1.7,0,1);F=np.maximum(A,s*M);q=np.dstack([np.minimum(c,F[...,None]),F])
  q=np.dstack([np.array(Image.fromarray(q[...,k]).resize((W,H),3)) for k in range(4)]);q[...,:3]/=np.maximum(q[...,3:],.004);return Image.fromarray((np.clip(q,0,1)*255).astype('uint8'))
def goi(ten,ks,cot):
  t=Image.new('RGBA',(W*cot,H*-(-len(ks)//cot)));[t.paste(k,(i%cot*W,i//cot*H)) for i,k in enumerate(ks)];p=R+'game/assets_v2/phuc_ma/'+ten;t.save(p,quality=86,method=6,alpha_quality=92);print(ten,t.size,os.path.getsize(p)//1024,'KB')
T=[o('X_BAN_TAY_THAN_gpt.png',0)]+[o('X_BAN_TAY_TAN_gpt.png',j) for j in range(4)]
# cháy rụi dần: giữa hai khung vẽ, phần sẽ mất cháy hết theo từng mảng từ đầu ngón về cổ tay (mép cháy đỏ), phần còn lại nguội dần sang khung sau
rs=np.random.RandomState(7);P=rs.rand(1500,2)*(768,512);from scipy.spatial import cKDTree
Y,X=np.mgrid[:512,:768];mg=rs.rand(1500)[cKDTree(P).query(np.c_[X.ravel(),Y.ravel()])[1]].reshape(512,768);xa=np.hypot(X-390,(Y-60)*1.15)/440-.30*mg
K=[dac(c,(.09,.09,.055,.035)[i],(5,5,9,14)[i]) if i<4 else 0*c[...,0] for i,c in enumerate(T)];K[2]=np.minimum(K[2],K[1]);K[3]=np.minimum(K[3],K[2])
def giua(i,q):
  A,B,ka,kb=T[i],T[i+1],K[i],K[i+1];mat=(ka>.01)&(kb<.5);r=np.ones(mat.shape,'float32');v=-xa[mat];r[mat]=v.argsort().argsort()/max(1,len(v)-1)
  con=np.where(mat,np.clip((r-q)/.012,0,1),1-q)[...,None];mep=(np.where(mat,np.clip(1-(r-q)/.07,0,1)*(r>=q),0)*(q>0))[...,None]
  c=A*con+B*(1-con);c=np.clip(c+mep*np.array([.95,.34,.06])*(.45+.55*c.max(2,keepdims=True)*2),0,1);return khung(c.astype('float32'),np.where(mat,ka*con[...,0],ka*(1-q)+kb*q),.97)
F=[khung(T[0],K[0],.97),khung(T[1],K[1],.97)]+[giua(1,q) for q in(.2,.4,.6,.8)]+[khung(T[2],K[2],.97)]+[giua(2,q) for q in(.25,.5,.75)]+[khung(T[3],K[3],.97)]+[giua(3,q) for q in(.2,.4,.6,.8)]+[khung(T[4],K[4],.97)]
F=[f.resize((512,342),3) for f in F];t=Image.new('RGBA',(2048,1368));[t.paste(f,(i%4*512,i//4*342)) for i,f in enumerate(F)];p=R+'game/assets_v2/phuc_ma/vfx_x_than.webp';t.save(p,quality=84,method=6,alpha_quality=90);print(len(F),t.size,os.path.getsize(p)//1024,'KB')
h=[o('X_HO_BAN_TAY_gpt.png',j) for j in range(4)];M=dac(h[0],.10,9);M=np.array(Image.fromarray((M*255).astype('uint8')).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(7))).astype('float32')/255;goi('vfx_x_ho.webp',[khung(c*(1,1,1.15,1.5)[i],M,(.94,.92,.84,.68)[i]) for i,c in enumerate(h)],2)
