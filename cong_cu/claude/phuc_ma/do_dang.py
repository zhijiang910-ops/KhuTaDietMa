"""CỬA 1: đo một dáng đứng (nền xám). python3 do_dang.py <ảnh> <y đỉnh> <y cằm> <y gót> <vai px> <eo px> <cao game> <nền map> <ra.png> → ảnh thước + ghép lên map đúng cỡ"""
import sys,numpy as np
from PIL import Image,ImageDraw
P,t,c,f,v,e,C,B,O=sys.argv[1:];t,c,f,v,e,C=map(float,(t,c,f,v,e,C));h=f-t
im=Image.open(P).convert('RGB');W,H=im.size;a=np.array(im).astype(float);g=np.median(a[:8].reshape(-1,3),0)
m=(np.abs(a-g).max(2)>20).astype('uint8')*255;p=Image.fromarray(np.pad(m,1)).copy();ImageDraw.floodfill(p,(0,0),128);k=(np.array(p)!=128)[1:-1,1:-1];k[int(H*.855):int(H*.91),int(W*.855):int(W*.91)]=0
A=Image.fromarray(np.dstack([a,k*255]).astype('uint8'));b=Image.open(B).convert('RGB');q=C*2/h;z=A.resize((round(W*q),round(H*q)),Image.LANCZOS);b.paste(z,(int(b.width*.33),int(b.height*.60-f*q)),z)
r=im.resize((int(W*b.height/H),b.height));d=ImageDraw.Draw(r);K=b.height/H
for y,n in((t,'dinh'),(c,'cam'),(f,'got')):d.line((0,y*K,r.width,y*K),fill=(255,255,0),width=2);d.text((4,y*K+3),n,fill='white')
o=Image.new('RGB',(b.width+r.width,b.height));o.paste(r,(0,0));o.paste(b,(r.width,0));o.save(O)
print(f'dau {(c-t)/h*100:.1f}% | vai {v/h*100:.1f}% | eo {e/h*100:.1f}% | dau trong game {(c-t)/h*C:.0f} px | net {h/C/1.5:.1f} lan')
