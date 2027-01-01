"""Lửa đầu thanh tiến độ: lửa thủ tục (nhiễu nhiều tầng cuộn từ gốc lên ngọn, bẻ cong khối lửa), lặp vòng khít N khung. Gió tạt ngược về trái.
Ô ra 240x200 đơn vị sân khấu; gốc lửa (190,160); ống cao 54 nên ống nằm y 133..187. Lệnh: mo_phong_lua.py [ra.webp]"""
import sys
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image
W,H,GX,GY,N=240,200,190,160,24;rng=np.random.default_rng(11)
yy,xx=np.mgrid[:H,:W].astype(float)
LAT=[rng.random((64,64)) for _ in range(5)]
def nhieu(x,y,o,py):   # nhiễu giá trị trơn, tuần hoàn py ô theo y
    L=LAT[o];x0=np.floor(x).astype(int);y0=np.floor(y).astype(int);fx,fy=x-x0,y-y0;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy)
    g=lambda i,j:L[j%py,i%64];return (g(x0,y0)*(1-fx)+g(x0+1,y0)*fx)*(1-fy)+(g(x0,y0+1)*(1-fx)+g(x0+1,y0+1)*fx)*fy
def fbm(x,y,t,o0):     # t 0..1: mỗi tầng cuộn đúng số nguyên chu kỳ nên lặp khít
    s=0;a=.5
    for k in range(4):py=4*2**k;s=s+a*nhieu(x*2**k+k*7.3,y*2**k+t*py,(o0+k)%5,py);a*=.5
    return s/.9375
fr=[]
for n in range(N):
    t=n/N;h=(GY+14-yy)/128                     # 0 ở gốc, 1 ở ngọn
    hp=np.clip(h,0,None);lean=92*hp**1.25       # gió: càng lên cao càng bạt về trái
    x=(xx-GX+12+lean)/46
    a=fbm(x*1.15+3,h*2.1,t,0)-.5;b=fbm(x*1.9+20,h*3.4,t,2)-.5
    x2=x+(a*1.9+b*.8)*np.clip(h*1.5,0,1.1)      # bẻ cong, gốc gần như yên
    h2=h+b*.35*np.clip(h*2,0,1)
    rong=np.interp(h2,[-.25,-.12,.0,.18,.45,.8,1.1],[.0,.62,.86,.8,.52,.22,.0])
    lo=1-np.abs(x2)/np.maximum(rong,.02)
    nn=fbm(x*1.5+40,h*2.6,t,1)
    T=lo*1.25-np.clip(h,0,1.3)*.62+(nn-.52)*2.1*np.clip(.25+h*1.2,0,1.25)
    T=np.where(rong<=.02,-1,T);T=np.clip(T,0,1.25)
    T=T*np.clip((188-yy)/9,0,1)*np.clip((xx-2)/10,0,1)*np.clip((yy-1)/8,0,1)   # gốc nằm gọn trong ống
    fr.append(gaussian_filter(T,.7))
st=[0,.05,.16,.32,.52,.74,1,1.25];C=([0,60,128,188,234,252,255,255],[0,14,32,74,126,176,212,232],[0,6,8,10,20,48,104,156]);AL=[0,.12,.6,.92,1,1,1,1]
o=Image.new('RGBA',(W*8,H*3))
for n,T in enumerate(fr):o.paste(Image.fromarray(np.dstack([np.interp(T,st,c) for c in C]+[np.interp(T,st,AL)*255]).astype('uint8')),(n%8*W,n//8*H))
ra=sys.argv[1] if len(sys.argv)>1 else 'game/assets_v2/hud/tb_lua.webp';o.save(ra,quality=88,method=5);print(o.size)
