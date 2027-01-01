# Tách 12 mảnh bùa/dây khỏi nền xanh, khử viền xanh, xếp thành một tấm; thu lòng cổng về cỡ dùng
import numpy as np,cv2
from PIL import Image
N='nguon/sanh_tru_ma/';O='game/assets/ui/lobby/'
a=np.asarray(Image.open(N+'CONG_MANH_BUA.png').convert('RGB')).astype(np.float32)
r,g,b=a[...,0],a[...,1],a[...,2];k=g-np.maximum(r,b)
al=np.clip(1-(k-18)/120,0,1);g2=np.minimum(g,np.maximum(r,b)*1.02)
n,lb,st,_=cv2.connectedComponentsWithStats((al>.5).astype(np.uint8),connectivity=8)
C=[i for i in range(1,n) if st[i,4]>2500];C.sort(key=lambda i:((st[i,1]+st[i,3]/2)//340,st[i,0]));assert len(C)==12,len(C)
R=[];ims=[]
for i in C:
    x,y,w,h,_=st[i];x-=3;y-=3;w+=6;h+=6;m=cv2.dilate((lb==i).astype(np.uint8),np.ones((5,5)))
    c=np.dstack([r,g2,b,al*255*m])[y:y+h,x:x+w].clip(0,255).astype(np.uint8);im=Image.fromarray(c,'RGBA')
    # premultiply khi thu nhỏ để không viền
    z=(round(w*.6),round(h*.6));ims.append(im.convert('RGBa').resize(z,Image.LANCZOS).convert('RGBA'))
W=800;x=y=mh=0
for im in ims:
    if x+im.width>W:x=0;y+=mh+2;mh=0
    R.append([x,y,im.width,im.height]);x+=im.width+2;mh=max(mh,im.height)
T=Image.new('RGBA',(W,y+mh))
for im,q in zip(ims,R):T.paste(im,q[:2])
T.save(O+'sanh_manh.webp',quality=92,method=6);Image.open(N+'CONG_LONG.png').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'sanh_long.webp',quality=88,method=6)
print(R)
