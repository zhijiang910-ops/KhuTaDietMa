# So tấm AI sửa với tấm gửi đi: cỡ người, độ lệch vị trí từng người (khớp theo đầu), mép trái mới. python3 so_tam_sua.py <tấm gửi> <tấm về> <cột> <ảnh ra>
import sys,cv2,numpy as np
from PIL import Image
a=Image.open(sys.argv[1]).convert('RGB');b=Image.open(sys.argv[2]).convert('RGB').resize(a.size,3);c=int(sys.argv[3]);W=a.width//c;A,B=[np.array(i).astype(int) for i in(a,b)]
M=lambda q:(q[...,1]-np.maximum(q[...,0],q[...,2]))<70
o=Image.new('RGB',(c*520,2*520*2//2),(0,0,0))
for k in range(2*c):
    x0,y0=k%c*W,k//c*832;p,q=A[y0:y0+832,x0:x0+W],B[y0:y0+832,x0:x0+W].copy();m=M(p)
    if m.sum()<900:continue
    if k==2*c-1:q[640:,int(W*.7):][M(q[640:,int(W*.7):])&(q[640:,int(W*.7):,1]>225)]=(0,255,0)
    k_,l,s,_=cv2.connectedComponentsWithStats(M(q).astype('uint8'));n=l==1+s[1:,4].argmax();ys,xs=np.where(m);Y,X=np.where(n)
    h=ys.max()-ys.min();t=p[ys.min():ys.min()+round(h*.42),xs.min():xs.max()].astype('uint8');best=None
    g=lambda u:cv2.cvtColor(u.astype('uint8'),cv2.COLOR_RGB2GRAY)
    for z in np.arange(.94,1.061,.01):
        tt=cv2.resize(g(t),None,fx=z,fy=z);r=cv2.matchTemplate(g(q),tt,cv2.TM_CCOEFF_NORMED);_,v,_,L=cv2.minMaxLoc(r)
        if best is None or v>best[0]:best=(v,z,L)
    print(k+1,'đầu %.0f%% khớp %.2f'%(best[1]*100,best[0]),'lệch đầu',best[2][0]-xs.min(),best[2][1]-ys.min(),'| mép trái cũ/mới',xs.min(),X.min(),'phải',xs.max(),X.max(),'| cao',h,Y.max()-Y.min(),'chân',ys.max(),Y.max())
    for j,u in enumerate((p,q)):
        im=Image.fromarray(u.astype('uint8')).crop((min(xs.min(),X.min())-10,min(ys.min(),Y.min())-10,max(xs.max(),X.max())+10,832));im.thumbnail((258,518),3);o.paste(im,(k%c*520+j*260,k//c*520))
o.save(sys.argv[4])
