# Cú móc chiêu F: 20 khung liên tục dựng từ F_cu_moc_ho_gpt.webp. Vệt lửa quét theo chữ J -> thân dày lên -> đầu hổ mọc ra -> gầm -> cháy tan từ đầu xuống đuôi.
# Ra vfx_f_moc.webp 5x4 ô 400 (gốc đuôi neo 56,446 theo hệ 512, tức 43.75,348.4 trong ô)
import numpy as np,cv2,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F_cu_moc_ho_gpt.webp').convert('RGB')).astype(np.float32);m=a.max(2);H,Wd=m.shape
v=np.zeros(m.shape,np.uint8);cv2.ellipse(v,(1110,180),(205,155),0,0,360,255,-1)
b=cv2.morphologyEx((m>85).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)));n,l,st,_=cv2.connectedComponentsWithStats(1-b,connectivity=4)
for k in range(1,n):
    if st[k][4]<600:b[l==k]=1
s=cv2.GaussianBlur(cv2.erode(b&(v>0),np.ones((3,3))).astype(np.float32),(0,0),1.2);A=np.maximum(np.clip((m-10)/150,0,1),s);q=np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255)*A[...,None],A*255])
C=512;K=.768
def o(x,y,x0,x1):
    t=np.zeros_like(q);t[:,x0:x1]=q[:,x0:x1];return cv2.warpAffine(cv2.GaussianBlur(t,(0,0),.45),np.float32([[K,0,56-x*K],[0,K,446-y*K]]),(C,C))
ho,vet=o(738,565,670,1345),o(1412,567,1350,2000)
yy,xx=np.mgrid[0:C,0:C].astype(np.float32)
def doc(P):# vị trí dọc theo đường cong, 0 ở đuôi, 1 ở đầu
    P=np.float32(P);D=np.linalg.norm(np.diff(P,axis=0),axis=1);L=np.r_[0,np.cumsum(D)];best=np.full((C,C),1e9,np.float32);S=np.zeros((C,C),np.float32)
    for i in range(len(D)):
        d=(P[i+1]-P[i])/D[i];t=((xx-P[i][0])*d[0]+(yy-P[i][1])*d[1]);t=t.clip(0 if i else -80,D[i] if i<len(D)-1 else D[i]+90);e=np.hypot(xx-P[i][0]-t*d[0],yy-P[i][1]-t*d[1]);u=e<best;best[u]=e[u];S[u]=(L[i]+t)[u]
    return cv2.GaussianBlur(S/L[-1],(0,0),5)
sh=doc([(56,446),(130,458),(215,425),(285,345),(318,230),(370,95)]);sv=doc([(56,446),(180,455),(285,395),(345,300),(365,200),(330,150)])
rg=np.random.default_rng(7);nz=sum(w*cv2.resize(rg.random((r,r)).astype(np.float32),(C,C),interpolation=cv2.INTER_CUBIC) for r,w in((14,.5),(32,.3),(70,.2)));nz=(nz-nz.min())/(nz.max()-nz.min())
# nhiễu dạng SỢI kéo dài theo chiều lửa bay (chếch lên phải) để tan thành lưỡi lửa, không thủng lỗ
def soi(goc,dai,manh,sd):
    r=np.random.default_rng(sd).random((256,256)).astype(np.float32);c_,s_=np.cos(goc),np.sin(goc);u=(xx*c_+yy*s_)/dai;w=(-xx*s_+yy*c_)/manh+1.6*np.sin(u*1.3);n=cv2.remap(r,((u+20)%250).astype(np.float32),((w+90)%250).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP);return cv2.GaussianBlur(n,(0,0),1.2)
ns=.62*soi(-1.05,60,11,3)+.38*soi(-1.05,26,5,5);ns=((ns-ns.mean())/ns.std()*.2+.5).clip(0,1).astype(np.float32)
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def rung(im,ph,amp,sf):# lửa uốn lượn: gốc đứng yên, đầu hổ ít méo
    w=amp*sm(sf,.05,.3)*(1-.9*sm(sf,.55,.72));dx=w*(np.sin(sf*15-ph)+.5*np.sin(yy/19+ph*1.7));dy=w*.6*np.sin(xx/27+ph*1.3);return cv2.remap(im,xx+dx,yy+dy,cv2.INTER_LINEAR,borderValue=0)
def moc(im,z):# đầu hổ mọc: phóng phần trên quanh cổ, phần thân giữ nguyên
    w=sm(sh,.5,.78);ze=1+(z-1)*w;px,py=300,250;return cv2.remap(im,px+(xx-px)/ze,py+(yy-py)/ze,cv2.INTER_LINEAR,borderValue=0)
def lo(im,sf,f,r=.1):# lộ dần tới f, mép xơ lửa
    return im*(1-sm(sf+(ns-.5)*.14,f-r,f+r))[...,None]
def sang(im,sf,f,g):# đầu vệt nóng trắng
    w=(np.exp(-((sf-f)/.09)**2)*g)[...,None];c=im.copy();c[...,:3]=np.minimum(im[...,:3]*(1+w*np.float32([.3,.45,.15])),im[...,3:]);return c
def tren(a,b):return b+a*(1-b[...,3:]/255)
def tan(im,sf,f,i):# cháy tan từ đầu xuống: mép cháy sáng, mảnh vụn bay lên
    e=sf+(ns-.5)*.55;con=1-sm(e,f-.05,f+.05);nguoi=sm(sf,f-.28,f+.12);c=im*con[...,None]
    c[...,:3]*=np.float32([1,1,1])-nguoi[...,None]*np.float32([.06,.34,.5])# càng gần chỗ tan càng nguội sang đỏ cam
    vun=im*((sm(e,f-.02,f+.05)*(1-sm(e,f+.08,f+.3))*(ns>.5))[...,None])*.6;vun[...,:3]*=np.float32([1,.72,.5]);M=np.float32([[1,0,7+3*i],[0,1,-16-6*i]]);return tren(cv2.GaussianBlur(cv2.warpAffine(vun,M,(C,C)),(0,0),.8),c)
F=[]
vd=np.clip(vet*1.25,0,255)
def khung(ph,fv,fh,z,g=1,av=1):
    x=np.zeros((C,C,4),np.float32)
    if av>0:x=sang(lo(rung(vd,ph,5,sv),sv,fv),sv,fv-.05,g)*av
    if fh>0:x=tren(x,sang(lo(rung(moc(ho,z),ph,5,sh),sh,fh),sh,fh-.05,g*.8))
    return x
F.append(khung(0,.30,.12,1));F.append(khung(.9,.62,.32,1));F.append(khung(1.8,.98,.52,1))        # vệt kéo lên
F.append(khung(2.7,1.3,.80,.5,.9,.9));F.append(khung(3.6,1.4,1.05,.76,.5,.6));F.append(khung(4.5,2,2,1.09,0,.25))  # mọc đầu
F.append(khung(5.5,2,2,1.03,0,0));F.append(khung(6.5,2,2,1,0,0));F.append(khung(7.5,2,2,1.01,0,0))   # gầm
for i,f in enumerate((1.02,.92,.82,.72,.62,.52,.42,.32,.22,.12,.03)):F.append(tan(rung(ho,8.3+i*.7,6,sh),sh,f,i*.5))            # tan từ đầu xuống
Z=400;out=np.zeros((Z*4,Z*5,4),np.float32)
for i,x in enumerate(F):out[i//5*Z:i//5*Z+Z,i%5*Z:i%5*Z+Z]=cv2.resize(x,(Z,Z),interpolation=cv2.INTER_AREA)
al=out[...,3:]/255;L=out[...,:3].mean(2,keepdims=True)/np.maximum(al,.01)/255;out[...,:3]*=.93-.1*np.clip((L-.55)/.35,0,1)
im=Image.fromarray(np.dstack([out[...,:3]/np.maximum(al,1e-2),out[...,3]]).round().clip(0,255).astype('uint8'),'RGBA');im.save(R+'game/assets_v2/phuc_ma/vfx_f_moc.webp',quality=88,method=6)
if __import__('sys').argv[1:]:bg=Image.new('RGBA',im.size,(80,76,72,255));bg.alpha_composite(im);bg.convert('RGB').save(__import__('sys').argv[1],quality=90)
