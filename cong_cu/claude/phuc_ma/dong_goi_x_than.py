"""Đại chiêu X: bàn chưởng vàng cháy rụi dần + hố bàn tay: python3 dong_goi_x_than.py
-> vfx_x_ra.webp (16 khung 4x4 ô 448) và vfx_x_ho.webp (4 khung hố nguội dần; 2x2 ô 640x427). Cần vfx_x.webp có sẵn"""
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
# bàn chưởng VÀNG tự cháy đen rồi rụi dần (16 khung 4x4 ô 448, cùng toạ độ ô 512 của vfx_x): khung 0 = ô 3 của vfx_x (vàng), 5 = ô 4 (cháy đen), 15 = ô 5 (viền tàn)
from scipy.spatial import cKDTree
g=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_gemini/T5_chuong_x3_ho_gpt.png').convert('RGB')).astype('float32')/255;V=[g[512:1024,i*512:i*512+512] for i in range(3)]
x3=np.array(Image.open(R+'game/assets_v2/phuc_ma/vfx_x.webp').convert('RGBA')).astype('float32')/255;X3=x3[512:1024,:512];X3=np.dstack([X3[...,:3]*X3[...,3:],X3[...,3]])  # đã nhân alpha, đúng y khung đang hiện trong game
def nhan(c,M,s):A=np.clip((c.max(2)-.03)*1.7,0,1);F=np.maximum(A,s*M);return np.dstack([np.minimum(c,F[...,None]),F])
mk=Image.new('L',(512,512));d=ImageDraw.Draw(mk)  # thân bàn tay đặc: 5 ngón + mu bàn tay + đầu hổ + vòng cổ tay (đo trên ô vàng)
for (x,y),(u,v),w in(((76,350),(200,255),27),((146,404),(218,275),33),((264,434),(262,285),38),((388,398),(308,275),33),((438,326),(325,250),26)):
  d.line((x,y,u,v),fill=255,width=w*2);d.ellipse((x-w,y-w,x+w,y+w),fill=255)
d.polygon([(192,118),(332,118),(338,175),(392,250),(330,310),(200,310),(135,252),(188,175)],fill=255);d.ellipse((190,92,334,150),fill=255);M4=np.array(mk.filter(ImageFilter.GaussianBlur(4))).astype('float32')/255;
X4=nhan(V[1],M4,.97);X5=nhan(V[2],0*M4,0)
rs=np.random.RandomState(7);Y,X=np.mgrid[:512,:512];P=rs.rand(1300,2)*512;mg=rs.rand(1300)[cKDTree(P).query(np.c_[X.ravel(),Y.ravel()])[1]].reshape(512,512)
xa=np.hypot((X-260)*.9,Y-60)/420-.26*mg;co=np.maximum(X3[...,3],X4[...,3])>.02;r=np.ones((512,512),'float32');v=-xa[co];r[co]=v.argsort().argsort()/(len(v)-1);r2=np.where(M4>.4,.12+.88*r,.55*r)   # 0 = đầu ngón đi trước, 1 = cổ tay đi sau
def qua(A,B,q,mem,lua,r=r):  # B thay A dần theo thứ tự r, mép đang cháy ửng đỏ
  con=np.clip((r-q*(1+mem))/mem+1,0,1)[...,None];d=r-q;mep=(np.clip(1-d/.06,0,1)*(d>=0)*A[...,3]*lua)[...,None]
  c=A*con+B*(1-con);c[...,:3]=np.minimum(c[...,:3]+mep*np.array([.9,.32,.05])*(.35+A[...,:3].max(2,keepdims=True)),c[...,3:]);return c
F=[X3]+[qua(X3,X4,q,.22,.5) for q in(.2,.4,.6,.8)]+[X4]+[qua(X4,X5*(1-q)*.25,q,.012,1,r2) for q in(.08,.18,.29,.41,.53,.65,.77,.89)]+[qua(X4,X5*.12,.96,.012,1,r2),X5*.1]
def anh(q):q=np.dstack([np.array(Image.fromarray(q[...,k].astype('float32')).resize((448,448),3)) for k in range(4)]);q[...,:3]/=np.maximum(q[...,3:],.004);return Image.fromarray((np.clip(q,0,1)*255).astype('uint8'))
t=Image.new('RGBA',(1792,1792));[t.paste(anh(f),(i%4*448,i//4*448)) for i,f in enumerate(F)];p=R+'game/assets_v2/phuc_ma/vfx_x_ra.webp';t.save(p,quality=84,method=6,alpha_quality=90);print(len(F),t.size,os.path.getsize(p)//1024,'KB')
h=[o('X_HO_BAN_TAY_gpt.png',j) for j in range(4)];M=dac(h[0],.10,9);M=np.array(Image.fromarray((M*255).astype('uint8')).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(7))).astype('float32')/255;goi('vfx_x_ho.webp',[khung(c*(1,1,1.15,1.5)[i],M,(.94,.92,.84,.68)[i]) for i,c in enumerate(h)],2)
