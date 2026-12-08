# V5.4: làm sáng lõi ngọc Huyết Châu / Linh Châu, giữ viền đồng. python3 -I orb_sang.py <thư mục gốc> <thư mục ra>
import sys,os,colorsys,math
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]
for n in ['huyet','linh']:
 for d in ['1x','2x']:
  im=Image.open(os.path.join(src,f'v5_orb_{n}_chau_{d}.webp')).convert('RGBA');W,H=im.size;px=im.load()
  xs=[x for x in range(W) for y in range(H) if px[x,y][3]>128];ys=[y for x in range(W) for y in range(H) if px[x,y][3]>128]
  cx=(min(xs)+max(xs))/2;cy=(min(ys)+max(ys))/2;R=(max(xs)-min(xs))/2
  rc=R*0.80;fe=R*0.07
  out=im.copy();po=out.load()
  for y in range(H):
   for x in range(W):
    r,g,b,a=px[x,y]
    if a==0:continue
    dd=math.hypot(x+.5-cx,y+.5-cy);m=max(0,min(1,(rc-dd)/fe+.5))
    if m<=0:continue
    h,l,s=colorsys.rgb_to_hls(r/255,g/255,b/255)
    l2=min(1,l*1.17+0.025) if l>0 else 0  # sáng lõi ~+25% (đo trung bình), giữ điểm tối có chiều sâu
    l2=max(0,l2);s2=min(1,s*1.12)
    if n=='huyet':h=h if (h<0.06 or h>0.92) else h
    r2,g2,b2=colorsys.hls_to_rgb(h,l2,s2)
    po[x,y]=(round(r*(1-m)+r2*255*m),round(g*(1-m)+g2*255*m),round(b*(1-m)+b2*255*m),a)
  # điểm nhấn nhỏ phía trên trái lõi (tạo khối)
  hx,hy,hr=cx-R*0.34,cy-R*0.38,R*0.13
  for y in range(H):
   for x in range(W):
    dd=math.hypot(x+.5-hx,(y+.5-hy)*1.3);k=max(0,1-dd/hr)**2*0.45
    if k<=0:continue
    r,g,b,a=po[x,y]
    po[x,y]=(round(r+(255-r)*k),round(g+(255-g)*k),round(b+(255-b)*k),a)
  out.save(os.path.join(dst,f'v5_orb_{n}_chau_{d}.webp'),lossless=True)
  print(n,d,W,H,round(cx,1),round(cy,1),round(R,1))
