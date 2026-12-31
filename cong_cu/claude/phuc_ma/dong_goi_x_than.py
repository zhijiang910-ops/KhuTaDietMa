"""Đại chiêu X: bàn tay than rã dần + hố bàn tay (lưới 2x2 ô 768x512, nền đen): python3 dong_goi_x_than.py
-> vfx_x_than.webp (than 1, tan 5..8; 3x2 ô 640x427) và vfx_x_ho.webp (4 khung hố nguội dần; 2x2 ô 640x427)"""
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
goi('vfx_x_than.webp',[khung(c,dac(c,.09,5) if i<4 else 0*c[...,0],.97) for i,c in enumerate(T)],3)
h=[o('X_HO_BAN_TAY_gpt.png',j) for j in range(4)];M=dac(h[0],.10,9);M=np.array(Image.fromarray((M*255).astype('uint8')).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(7))).astype('float32')/255;goi('vfx_x_ho.webp',[khung(c*(1,1,1.15,1.5)[i],M,(.94,.92,.84,.68)[i]) for i,c in enumerate(h)],2)
