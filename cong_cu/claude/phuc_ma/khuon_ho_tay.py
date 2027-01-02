"""Khuôn hố X: bóng đúng bàn tay trong game (vfx_x_taytran ô 0), đặt theo KH của hero_pm.js -> nguon/khoa_art/vfx_mau/X3_khuon_ho.png (2x2 ô 627, ô 4 trống)"""
import os,numpy as np
from PIL import Image,ImageFilter,ImageDraw
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
t=Image.open(R+'game/assets_v2/phuc_ma/vfx_x_taytran.webp').convert('RGBA').crop((0,0,512,512));k=344/512/.62;n=round(512*k);t=t.resize((n,n),1)
e=Image.new('RGBA',(627,627));e.alpha_composite(t.crop((0,56,n,n)),(32,0));a=np.asarray(e).astype(int);m=a[...,3]>128
khan=m&(a[...,0]-a[...,1]>75)&(a[...,2]<90)&(a[...,1]<95)
m[:190]=0;m&=~khan
M=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MinFilter(21)).filter(ImageFilter.MaxFilter(21))  # mất khăn mảnh, còn bàn tay
d=ImageDraw.Draw(M);M2=np.asarray(M)>0;xs=np.nonzero(M2[215])[0];print(xs.min(),xs.max());cx=(xs.min()+xs.max())//2;w=(xs.max()-xs.min())//2
d.ellipse((cx-w,150,cx+w,290),fill=255);M=np.asarray(M)>0
den=M&(a.max(2)[...] if 0 else (a[...,:3].max(2)<70))
from collections import deque  # chỉ giữ khe giữa các ngón, bỏ chữ khắc
ys=np.arange(627)[:,None];den&=ys>268;thay=np.zeros_like(den);giu=np.zeros_like(den)
for s0 in zip(*np.nonzero(den)):
  if thay[s0]:continue
  q=deque([s0]);thay[s0]=1;L=[s0]
  while q:
    y,x=q.popleft()
    for p in((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
      if den[p] and not thay[p]:thay[p]=1;q.append(p);L.append(p)
  Y=[p[0] for p in L]
  if max(Y)-min(Y)>60:
    for p in L:giu[p]=1
den=giu
c=np.zeros((627,627,3),'uint8');c[:]=(0,177,64);c[M]=(150,150,155)
vien=np.asarray(Image.fromarray((M*255).astype('uint8')).filter(ImageFilter.MinFilter(9)))==0
c[M&vien]=0;c[den]=0
s=Image.new('RGB',(1254,1254),(0,177,64))
for p in((0,0),(627,0),(0,627)):s.paste(Image.fromarray(c),p)
s.save(R+'nguon/khoa_art/vfx_mau/X3_khuon_ho.png')
