"""Chạy 6 khung, tay đánh ngược chân, dựng từ 4 khung run v8: python3 -I cong_cu/claude/phuc_ma/chay_v9.py [ra.png]
v8 thiếu tay đổi bên. Tay gần: cắt lớp, đưa ra trước quanh vai. Tay xa: bản tối của tay gần, vẽ sau lưng.
Thứ tự: chạm gần, trụ gần, đạp gần, chạm xa, trụ xa, đạp xa."""
import sys,os,numpy as np,cv2
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/nguon/phuc_ma_v8/';Z=4
SH=Image.open(R+'run_4x1.png').convert('RGBA')
def F(i):
    a=np.array(SH.crop((i*320,0,i*320+320,256))).astype(np.float32);a[...,:3]*=a[...,3:]/255
    return cv2.resize(a,(320*Z,256*Z),interpolation=cv2.INTER_CUBIC).clip(0,255)
def poly(p):
    m=np.zeros((256*Z,320*Z),np.uint8);cv2.fillPoly(m,[np.round(np.array(p)*Z).astype(np.int32)],255,cv2.LINE_AA);return m[...,None]/255.
def over(a,b):return a+b*(1-a[...,3:]/255)
def warp(a,piv,to,rot,s=1.):
    M=cv2.getRotationMatrix2D((piv[0]*Z,piv[1]*Z),rot,s);M[:,2]+=[(to[0]-piv[0])*Z,(to[1]-piv[1])*Z];return cv2.warpAffine(a,M,(320*Z,256*Z),flags=cv2.INTER_CUBIC).clip(0,255)
def toi(a,k):a=a.copy();a[...,:3]*=k;return a
# đường cắt vai gần (mép trong viền áo) và vai xa; tọa độ ô 320x256
GAN={0:[(150,109),(152.6,112.5),(154.6,116.5),(155.4,122),(154.6,128),(151.5,133),(148,132),(146.5,130.2),(140,133),(130,165),(90,165),(90,116),(122,114),(134,111)],
     2:[(148,107),(151.5,110),(153.4,114),(154,120),(153,126),(150.5,130.5),(147.5,130),(146,127.3),(140,130),(130,162),(90,162),(90,108),(130,106)]}
XA={0:[(191.4,115),(191,121),(189.8,130),(188,139),(196,152),(240,152),(240,112),(195,112)],
    2:[(189,112),(189.6,120),(188.4,128),(187,133),(192,146),(240,146),(240,100),(196,100),(196,112)]}
VIEN={0:[(150,108.6),(153.2,112.3),(155.2,116.4),(156,122),(155.4,127),(160.5,127),(160.8,119),(157.5,112.5),(153,108.6)],
      2:[(148.2,106.8),(152,109.8),(154,113.8),(154.6,120),(153.8,125),(159.2,125),(159.4,117),(156.5,111),(151.5,106.8)]}
VAI={0:(148.5,120.5),2:(147,118)}
def tay_doi(i,goc,xa_dich):
    f=F(i);mg,mx=poly(GAN[i]),poly(XA[i]);tay=f*mg;than=f*(1-mg)*(1-mx);v=VAI[i]
    # tay xa sau lưng
    sau=toi(warp(tay,v,(v[0]+xa_dich[0],v[1]+xa_dich[1]),xa_dich[2],.95),.82)
    r=over(than,sau)
    # tay gần ra trước: hợp vai + cánh tay xoay, viền tối quanh hợp
    truoc=warp(tay,v,(v[0]+1.5,v[1]+1),goc)
    yy,xx=np.mgrid[0:256*Z,0:320*Z]/Z;truoc=truoc*~((yy<v[1]-4)&(xx>v[0]+20))[...,None]
    cx,cy=v[0]+.3,v[1]-.2;cap=np.clip((8.2-np.hypot(xx-cx,yy-cy))*Z,0,1)[...,None]
    toi_=np.clip((np.hypot(xx-cx-3,yy-cy+3)-7)/5,0,1)[...,None]*.55;capm=np.array([247,189,131,255],np.float32)*(1-toi_)+np.array([222,150,98,255],np.float32)*toi_
    vung=cap*(1-np.clip((yy-cy-1+(xx-cx)*.55)/6,0,1)[...,None]);ta=truoc*(1-vung)+capm*vung
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(2.6*Z)|1,)*2);vien=cv2.GaussianBlur(cv2.dilate(cap[...,0].astype(np.float32)*255,k),(0,0),1.2)[...,None]
    vien=np.concatenate([0*vien+18,0*vien+10,0*vien+8,0*vien+255],2)*(vien/255)
    r=over(ta,over(vien,r))
    # viền đỏ cổ tay áo nằm trên bắp vai như bản gốc
    q=np.array(VIEN[i]);vm=poly(q)*np.clip((v[1]+4-yy)/5,0,1)[...,None];return over(f*vm,r)
def bo_soc(a,y0):
    """bỏ sọc đỏ ống quần để chân gần/xa đổi vai"""
    a=a.copy();al=np.maximum(a[...,3],1);r,g,b=[a[...,c]/al*255 for c in range(3)];yy=np.arange(256*Z)[:,None]/Z
    m=((r-g>38)&(g<95)&(yy>y0(np.arange(320*Z)/Z))).astype(np.float32);m=cv2.GaussianBlur(cv2.dilate(m,np.ones((5,5))),(0,0),1.5)
    l=(r*.5+g*.3+b*.2)*.72
    for c,k in enumerate((1.0,.86,.76)):a[...,c]=a[...,c]*(1-m)+l*k*al/255*m
    return a
def xuong(a):return cv2.resize(a,(320,256),interpolation=cv2.INTER_AREA)
S0=lambda x:np.interp(x,[120,150,163,185,200],[190,186,176,172,190]);S2=lambda x:np.interp(x,[110,130,150,175],[172,172,181,200])
def lam():
    return [F(0),F(1),tay_doi(2,118,(24,4,8)),bo_soc(tay_doi(0,126,(26,4,0)),S0),F(3),bo_soc(F(2),S2)]
def ra(a):
    a=xuong(a);n,l,st,_=cv2.connectedComponentsWithStats((a[...,3]>5).astype(np.uint8),8)
    for j in range(1,n):
        if st[j,4]<60:a[l==j]=0
    al=np.maximum(a[...,3:],1e-3)/255;a[...,:3]=np.where(a[...,3:]>1,a[...,:3]/al,0);return Image.fromarray(a.clip(0,255).round().astype(np.uint8))
if __name__=='__main__':
    o=Image.new('RGBA',(320*6,256))
    for k,a in enumerate(lam()):o.paste(ra(a),(k*320,0))
    o.save(sys.argv[1] if len(sys.argv)>1 else R+'run_6x1.png')
