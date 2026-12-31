"""Tìm mắt đỏ từng khung của bộ đã đóng gói: python3 tim_mat.py <tên> <ảnh kiểm.png> → in `mat:` (px ảnh, tính từ neo chân, mặt quay PHẢI; null nếu không thấy)."""
import sys,re,json,numpy as np
from PIL import Image,ImageFilter,ImageDraw
N,O=sys.argv[1:3];s=open('game/view/quai_moi.js').read();F=json.loads(re.search(r"src: '%s'.*?f: (\[\[.*?\]\])"%N,s,re.S).group(1));im=Image.open(f'game/assets_v2/quai/{N}.webp').convert('RGBA');out=[];K=Image.new('RGB',(1800,900),(60,60,60))
for i,f in enumerate(F):
  c=im.crop((f[0],f[1],f[0]+f[2],f[1]+f[3]));a=np.array(c).astype(int);r,g,b,A=[a[...,j] for j in range(4)];n=max(5,int(f[3]*.05))|1
  sang=((r>150)&(g>140)&(b>110)&(A>200)&(r-b<75)).astype('float32');box=lambda m,q:np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.BoxBlur(q))).astype(float)/255
  so=box(sang,n);do=(r-np.maximum(g,b)>45)&(r>85)&(A>200)&(so>.22);w=box(do.astype('float32'),2)*do
  if do.sum()<4:out.append(None)
  else:
    y,x=np.unravel_index(w.argmax(),w.shape);R=n;yy,xx=np.where(do);q=(abs(yy-y)<R)&(abs(xx-x)<R);out.append([round(float(xx[q].mean())+f[4]),round(float(yy[q].mean())+f[5])])
  z=c.resize((c.width*280//max(c.size),c.height*280//max(c.size)));p=(i%6*300,i//6*300);K.paste(z,p,z)
  if out[-1]:X=(out[-1][0]-f[4])*z.width/c.width+p[0];Y=(out[-1][1]-f[5])*z.height/c.height+p[1];ImageDraw.Draw(K).ellipse((X-7,Y-7,X+7,Y+7),outline=(0,255,0),width=2)
K.save(O);print(json.dumps(out,separators=(',',':')))
