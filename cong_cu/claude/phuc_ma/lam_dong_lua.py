# Lửa đầu thanh tiến độ: lua_3_dang.png (ChatGPT; chỉ dùng 3 ngọn chính, ngọn nhỏ thử rồi bỏ vì như gai lẻ) -> 24 khung 320x200, 6x4, 20 khung/giây, lặp kín.
# Mỗi dáng trôi lên dọc chiều gió rồi tan, ba dáng lệch nhau 1/3 vòng; thêm nhiễu uốn ngang chạy lên. Gốc đứng yên. Mốc đầu ruột: (256,160).
from PIL import Image
import numpy as np
from scipy import ndimage as N
I=np.array(Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/lua_3_dang.png').convert('RGB')).astype('float32')/255
FW,FH,NF=320,200,24
# (x gốc, y gốc, khung cắt)
CH=[(440,556,0,500),(950,556,500,1020),(1470,556,1020,1536)];NHO=[(372,930,120,430),(860,930,620,920),(1390,930,1150,1440)]
yy,xx=np.mgrid[:FH,:FW].astype('float32')
rng=np.random.RandomState(7);P=[(rng.uniform(.5,1),rng.uniform(.02,.055),rng.uniform(0,6.28),k) for k in(1,1,2,2,3)]
def lop(ds,gx,gy,sc,p,w,t,amp,troi):
    """lấy mẫu dáng ds tại pha p; gốc đặt ở (gx,gy) trong khung"""
    x0,y0,a,b=ds;dx=(xx-gx)/sc;dy=(yy-gy)/sc;h=np.clip(-dy/480*(1 if y0<700 else 2.9),0,1.3);r=h**1.25
    # trôi lên theo chiều gió (trái 0.62, trên 0.78)
    d=troi*p*r;dx=dx+d*.62;dy=dy+d*.78
    s=(-dy*.78-dx*.62)*(1 if y0<700 else 1.5);uon=sum(A*np.sin(s*f-k*6.2832*t+q) for A,f,q,k in P)*amp*r
    X=x0+dx+uon*.78;Y=y0+dy-uon*.5;o=np.zeros((FH,FW,3),'float32');ok=(X>a)&(X<b)&(Y<y0+12)&(Y>(0 if y0<700 else 720))
    for c in range(3):o[...,c]=N.map_coordinates(M[c],[Y,X],order=1,mode='constant')
    # ngọn tan dần khi trôi
    tan=np.clip(1.25-p*1.15*h,0,1);return o*(ok*tan)[...,None]*w
B=N.gaussian_filter(I,(1,1,0));M=[B[...,c] for c in range(3)]
def khung(t):
    o=np.zeros((FH,FW,3),'float32')
    for bo,gx,gy,sc,amp,troi,ph in((CH,262,184,.335,9,150,0),):
        l=np.zeros_like(o)
        for i in range(3):
            p=(t+i/3+ph)%1;w=np.sin(np.pi*p)**2/1.5;l+=lop(bo[i],gx,gy,sc,p,w*1.45,t,amp,troi)
        o=1-(1-o)*(1-np.clip(l,0,1))
    a=np.clip(o.max(-1)*1.25,0,1);a=np.where(a<.05,0,(a-.05)/.95);c=np.clip(o/np.maximum(o.max(-1),.02)[...,None]*np.clip(o.max(-1)*1.25,0,1)[...,None]**.35,0,1)
    # màu theo độ nóng: nguội dần thì vàng kem -> hổ phách -> cam -> đỏ nâu (không để lõi vàng mờ thành xanh ô liu)
    v=np.clip(o@np.array([.45,.55,0],'float32')*1.12,0,1);k=[0,.16,.34,.56,.78,1];lut=np.dstack([np.interp(v,k,q) for q in([.45,.74,.93,1,1,1],[.09,.22,.40,.60,.80,.95],[.02,.03,.05,.10,.28,.62])]);c=lut*.82+c*.18*(c.max(-1)[...,None]*0+1)
    a=a*np.clip(yy/14,0,1)  # mép trên mờ dần, không cụt ngọn
    return np.dstack([c,a])
if __name__=='__main__':
    sh=np.zeros((FH*4,FW*6,4),'float32')
    for n in range(NF):sh[n//6*FH:n//6*FH+FH,n%6*FW:n%6*FW+FW]=khung(n/NF)
    Image.fromarray((sh*255).round().astype('uint8')).save('game/assets_v2/hud/tb_lua.webp',quality=90,method=6)
