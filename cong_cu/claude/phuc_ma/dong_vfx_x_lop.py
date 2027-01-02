"""X theo lớp: vfx_x_taytran.webp (2 ô 512: bàn tay khung 0 đã gỡ lửa dính sẵn; cùng bàn tay đó với chữ cháy sáng lấy từ khung 3), vfx_x_luatay.webp (3x3 ô 512, cùng toạ độ), vfx_x_dat.webp (2x3 ô 627x418). Chỉ cắt/tách nền, không vẽ thêm."""
import os,numpy as np
from collections import deque
from PIL import Image,ImageFilter
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';G=R+'game/assets_v2/phuc_ma/';K=512/418*1.01;n=round(418*K)
def tach(f):
  v=np.asarray(Image.open(R+'nguon/khoa_art/ung_vien/'+f).convert('RGB')).astype(float).copy();g=v[...,1]-np.maximum(v[...,0],v[...,2]);al=np.clip(1-(g-25)/70,0,1)
  v[...,1]=np.where(al<1,np.minimum(v[...,1],np.maximum(v[...,0],v[...,2])),v[...,1]);return v,al
def im(a,l):return Image.fromarray(np.dstack([a,l*255]).astype('uint8'))
def o512(t,dx,dy):
  e=Image.new('RGBA',(512,512));e.paste(t.resize((n,n),1),(round((512-n)/2-dx*K),round((512-n)/2-dy*K)));return e
v,al=tach('vfx_X_tay_5.webp');a=v[:418,:418].copy();l=al[:418,:418].copy()
den=(a.max(2)<62)&(l>.5)  # viền đen của tay: bức tường chặn, loang từ mép vào xóa hết phần ngoài
vis=np.zeros((418,418),bool);q=deque()
for i in range(418):
  for p in((0,i),(417,i),(i,0),(i,417)):
    if not vis[p]:vis[p]=1;q.append(p)
while q:
  y,x=q.popleft()
  for Y,X in((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
    if 0<=Y<418 and 0<=X<418 and not vis[Y,X] and not den[Y,X]:vis[Y,X]=1;q.append((Y,X))
l[vis]=0;m=l>.3;lab=np.zeros((418,418),int);c=0;best=(0,0)
for s in zip(*np.nonzero(m)):  # chỉ giữ khối lớn nhất, bỏ vụn viền lửa
  if lab[s]:continue
  c+=1;lab[s]=c;q=deque([s]);z=0
  while q:
    y,x=q.popleft();z+=1
    for Y in(y-1,y,y+1):
      for X in(x-1,x,x+1):
        if 0<=Y<418 and 0<=X<418 and m[Y,X] and not lab[Y,X]:lab[Y,X]=c;q.append((Y,X))
  best=max(best,(z,c))
l[lab!=best[1]]=0
b=np.roll(v[418:836,:418],4,0)  # khung 3, lệch đầu hổ (0,-4)
g=(b[...,0]>190)&(b[...,2]<70)&(b[...,0]-b[...,2]>172);yy=np.arange(418)[:,None];g&=(yy>205)&(yy<338)
tr=Image.fromarray((l>.9).astype('uint8')*255).filter(ImageFilter.MinFilter(13))  # xa mép tay 6 px nên không dính lửa ngoài
g=Image.fromarray((g&(np.asarray(tr)>0)).astype('uint8')*255).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.6));w=np.asarray(g)[...,None]/255
O=Image.new('RGBA',(1024,512));O.paste(o512(im(a,l),4,0),(0,0));O.paste(o512(im(a*(1-w)+b*w,l),4,0),(512,0));O.save(G+'vfx_x_taytran.webp',quality=92,method=6)
v,al=tach('vfx_X_lua_1.webp');i=im(v,al);O=Image.new('RGBA',(1536,1536))
for k in range(9):
  x,y=k%3*418,k//3*418;O.paste(o512(i.crop((x,y,x+418,y+418)),0,0),(k%3*512,k//3*512))
O.save(G+'vfx_x_luatay.webp',quality=90,method=6)
v,al=tach('vfx_X_dat_1.webp');v[...,1]=np.minimum(v[...,1],v[...,0]);im(v,al).save(G+'vfx_x_dat.webp',quality=90,method=6)
