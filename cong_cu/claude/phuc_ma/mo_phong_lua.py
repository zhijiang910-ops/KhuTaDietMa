"""Lửa đầu thanh tiến độ: lửa thủ tục (nhiễu nhiều tầng cuộn từ gốc lên ngọn, bẻ cong khối lửa) + tàn lửa, lặp vòng khít N khung. Gió tạt ngược về trái.
Ô ra 320x200 đơn vị sân khấu; gốc lửa chính (262,160); ống cao 54 nên ống nằm y 133..187. Lửa chính ở đầu ruột, hai ngọn phụ cháy rớt lại trên mép ống phía sau.
Lệnh: mo_phong_lua.py [ra.webp]. Ánh lửa hắt lên đồng làm bằng CSS (.sg trong art_v2.css)."""
import sys
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image
W,H,GX,GY,N=320,200,262,160,24;rng=np.random.default_rng(11)
yy,xx=np.mgrid[:H,:W].astype(float)
LAT=[rng.random((64,64)) for _ in range(5)]
def nhieu(x,y,o,py):   # nhiễu giá trị trơn, tuần hoàn py ô theo y
    L=LAT[o];x0=np.floor(x).astype(int);y0=np.floor(y).astype(int);fx,fy=x-x0,y-y0;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy)
    g=lambda i,j:L[j%py,i%64];return (g(x0,y0)*(1-fx)+g(x0+1,y0)*fx)*(1-fy)+(g(x0,y0+1)*(1-fx)+g(x0+1,y0+1)*fx)*fy
def fbm(x,y,t,o0,tang=4):     # t 0..1: mỗi tầng cuộn đúng số nguyên chu kỳ nên lặp khít
    s=0;a=.5;q=0
    for k in range(tang):py=4*2**k;s=s+a*nhieu(x*2**k+k*7.3,y*2**k+t*py,(o0+k)%5,py);q+=a;a*=.5
    return s/q
def ngon(t,gx,gy,cao,be,gio,ph,day):   # một ngọn lửa
    h=(gy-yy)/cao;hp=np.clip(h,0,None);x=(xx-gx+gio*hp**1.2)/be
    a=fbm(x*1.1+ph,h*1.7,t,0)-.5;b=fbm(x*2.3+ph*3,h*3.0,t,2)-.5
    x2=x+(a*2.1+b*1.3)*np.clip(h*1.7,0,1.15);h2=h+b*.5*np.clip(h*2.2,0,1)
    rong=np.interp(h2,[-day,-day*.4,.0,.2,.5,.85,1.15],[.0,.7,.92,.82,.56,.26,.0])
    lo=1-np.abs(x2)/np.maximum(rong,.02);soi=fbm(x*2.6+40+ph,h*1.9,t,1,5)   # thớ dọc: nhiễu hẹp ngang, dài dọc
    T=lo*1.15-np.clip(h,0,1.4)*.55+(soi-.52)*3.0*np.clip(.18+h*1.25,0,1.3);return np.where(rong<=.02,-1,T)
TAN=[(rng.uniform(0,1),rng.uniform(-46,14),rng.uniform(95,150),rng.uniform(70,130),rng.uniform(0,6.3),rng.uniform(1.0,1.7)) for _ in range(5)]
fr=[]
for n in range(N):
    t=n/N
    T=ngon(t,GX-10,GY+16,138,42,104,3,.2)
    T=np.maximum(T,ngon((t+.37)%1,GX-72,GY-22,66,17,58,17,.1)-.08)*1
    T=np.maximum(T,ngon((t+.71)%1,GX-122,GY-22,40,12,38,29,.1)-.16)
    T=np.clip(T,0,1.25)*np.clip((188-yy)/9,0,1)
    for p0,x0,cao,gio,ph,co in TAN:      # tàn lửa bay lên, tắt dần
        p=(t+p0)%1;cx=GX-20+x0-gio*p**1.1+5*np.sin(ph+p*9);cy=GY-14-cao*p**.85;T=np.maximum(T,np.exp(-(((xx-cx)/(co*1.5))**2+((yy-cy)/co)**2))*1.15*np.clip(p*8,0,1)*(1-p)**.7)
    T=T*np.clip((xx-2)/10,0,1)*np.clip((yy-1)/8,0,1);fr.append(gaussian_filter(T,.5))
st=[0,.05,.16,.32,.52,.74,1,1.25];C=([0,56,122,188,236,253,255,255],[0,12,28,70,124,178,216,238],[0,5,7,10,20,50,112,170]);AL=[0,.12,.62,.93,1,1,1,1]
o=Image.new('RGBA',(W*6,H*4))
for n,T in enumerate(fr):o.paste(Image.fromarray(np.dstack([np.interp(T,st,c) for c in C]+[np.interp(T,st,AL)*255]).astype('uint8')),(n%6*W,n//6*H))
ra=sys.argv[1] if len(sys.argv)>1 else 'game/assets_v2/hud/tb_lua.webp';o.save(ra,quality=88,method=5);print(o.size)
