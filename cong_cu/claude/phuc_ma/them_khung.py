"""Ghép thêm một hàng 4 khung (nền xám) vào cuối atlas quái đã có: python3 them_khung.py <ảnh 4x1> <tên atlas> <cao px trong atlas của khung 1> <neo: px từ chân tới mép trước>
In [x,y,rộng,cao,lệch x,lệch y] cho game/view/quai_moi.js."""
import sys,json,numpy as np
from PIL import Image,ImageFilter,ImageDraw
F,N,CAO,NEO=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]);P=f'game/assets_v2/quai/{N}.webp'
a=np.array(Image.open(F).convert('RGB')).astype('float32');g=np.median(a[:8].reshape(-1,3),0);d=np.abs(a-g).max(2);sat=a.max(2)-a.min(2)
m=np.array(Image.fromarray(((d>20)*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)));p=Image.fromarray(np.pad(m,1)).copy();ImageDraw.floodfill(p,(0,0),128);k=(np.array(p)!=128)[1:-1,1:-1]
f=(d<12)&(sat<12)&k;q=Image.fromarray((f*255).astype('uint8')).copy()
for yy,xx in zip(*np.where(f)):
  if q.getpixel((int(xx),int(yy)))!=255:continue
  ImageDraw.floodfill(q,(int(xx),int(yy)),77);z=np.array(q)==77;q=Image.fromarray(np.where(z,0,np.array(q)).astype('uint8')).copy()
  if z.sum()>70:k&=~(np.array(Image.fromarray((z*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)))>0)
trong=np.array(Image.fromarray((k*255).astype('uint8')).filter(ImageFilter.MinFilter(5)))>0;al=np.where(trong,1,np.clip((d-14)/40,0,1)*k)
C=np.clip((a-g*(1-al[...,None]))/np.maximum(al[...,None],.05),0,255);o=Image.fromarray(np.dstack([C,al*255]).astype('uint8'));W=o.width//4
A=Image.open(P).convert('RGBA');cs=[]
for i in range(4):
  c=o.crop((i*W,0,i*W+W,o.height)).transpose(Image.FLIP_LEFT_RIGHT);cs.append(c.crop(c.getchannel('A').point(lambda t:255*(t>60)).getbbox()))
z=CAO/cs[0].height;y=A.height+2;B=[];x=0
for c in cs:
  w,h=round(c.width*z),round(c.height*z);pm=np.array(c).astype('float32');pm[...,:3]*=pm[...,3:]/255;q=np.dstack([np.array(Image.fromarray(pm[...,t]).resize((w,h),Image.LANCZOS)) for t in range(4)]);q[...,:3]=q[...,:3]*255/np.maximum(q[...,3:],1);B.append((Image.fromarray(np.clip(q,0,255).astype('uint8')),x,w,h));x+=w+2
R=Image.new('RGBA',(A.width,y+max(b[3] for b in B)));R.paste(A,(0,0));out=[]
for b,x,w,h in B:R.paste(b,(x,y));out.append([x,y,w,h,round(NEO)-w,-h+1])
R.save(P,lossless=True,method=6);print(R.size,json.dumps(out,separators=(',',':')))
