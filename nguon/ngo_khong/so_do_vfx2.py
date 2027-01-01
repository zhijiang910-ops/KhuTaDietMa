# Sơ đồ bảng B (nổ lớn, gậy lớn lên, hóa thân; nền đen) và bảng C (mây, khói, lông, nứt đất; nền xanh)
from PIL import Image,ImageDraw,ImageFont;import math,os
W,H,CW,CH=1536,1023,512,341;D=os.path.dirname(os.path.abspath(__file__));f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',17)
def moi(nen,chu,T):
    I=Image.new('RGB',(W,H),nen);d=ImageDraw.Draw(I)
    for i,t in enumerate(T):c,r=i%3,i//3;d.rectangle((c*CW,r*CH,c*CW+CW-1,r*CH+CH-1),outline=(110,110,110));d.text((c*CW+10,r*CH+8),t,font=f,fill=chu)
    return I,d
V=(240,200,90)
I,d=moi((0,0,0),(255,255,255),['1 NỔ LỚN: vừa chạm','2 NỔ LỚN: bung hết','3 NỔ LỚN: tan','4 GẬY LỚN LÊN: tụ sáng','5 GẬY LỚN LÊN: bùng dọc gậy','6 GẬY LỚN LÊN: tan','7 HÓA THÂN: sáng từ đất','8 HÓA THÂN: cột sáng','9 HÓA THÂN: tan'])
for c,(R,k,w) in enumerate([(80,90,12),(215,215,14),(225,60,4)]):
    x,y=c*CW+256,262;d.ellipse((x-R,y-R*.27,x+R,y+R*.27),outline=V,width=w)
    if c==1:d.ellipse((x-R*.6,y-R*.16,x+R*.6,y+R*.16),outline=V,width=6)
    n=[7,13,6][c]
    for i in range(n):
        a=math.radians(-168+156*i/(n-1));q=k*(1 if i%2 else .68);d.line((x+R*.25*math.cos(a),y+8*math.sin(a),x+(R*.45+q*.55)*math.cos(a),y+q*math.sin(a)),fill=V,width=w)
for c in range(3):
    y=CH+185;x0,x1=c*CW+56,c*CW+456
    d.rounded_rectangle((x0+30,y-16,x1-30,y+16),16,outline=(150,60,60),width=2);d.text((x0+120,y-10),'gậy (để trống)',font=f,fill=(150,60,60))
    for i in range([6,9,5][c]):
        n=[6,9,5][c];x=x0+20+(x1-x0-40)*i/(n-1);h=[34,70,26][c]*(1 if i%2 else .65);g=[40,24,62][c]
        for s in(-1,1):d.line((x,y+s*g,x+[18,-26,-10][c],y+s*(g+h)),fill=V,width=[5,9,3][c])
for c,(h,w) in enumerate([(70,8),(230,12),(190,3)]):
    x,y=c*CW+256,2*CH+295;d.ellipse((x-120,y-30,x+120,y+30),outline=V,width=w)
    for i in range(7):
        u=x-100+200*i/6
        if c==2 and i in(2,3,4):continue
        d.line((u,y-22*(1-((i-3)/3)**2)**.5-4,u,y-h*(1 if i in(0,1,5,6) else .45)),fill=V,width=w)
    d.text((x-52,y-10),'chân người',font=f,fill=(150,60,60))
I.save(D+'/08_SO_DO_VFX_B.png')
M=(250,236,200);N=(60,45,35);I,d=moi((0,255,0),(0,0,0),['1 MÂY: vừa tụ','2 MÂY: đầy, mặt trên phẳng','3 MÂY: tan','4 KHÓI BIẾN: bụp','5 KHÓI BIẾN: nở hết, giữa rỗng','6 KHÓI BIẾN: tan','7 NHÚM LÔNG VÀNG BAY','8 ĐẤT NỨT LỚN','9 ĐẤT NỨT NHỎ'])
def cuc(L):
    for x,y,r in L:d.ellipse((x-r,y-r,x+r,y+r),fill=M)
cuc([(200,215,34),(250,205,42),(300,218,34)])
cuc([(CW+110+i*48,220+(i%2)*14,46) for i in range(7)]);d.rectangle((CW+100,188,CW+410,215),fill=M);d.polygon([(CW+30,250),(CW+110,200),(CW+110,262)],fill=M)
d.line((CW+190,182,CW+330,182),fill=(150,60,60),width=4);d.text((CW+205,158),'chân đứng đây',font=f,fill=(150,60,60))
cuc([(2*CW+x,y,r) for x,y,r in((90,235,18),(165,215,26),(240,238,20),(320,212,24),(400,232,14))])
cuc([(256+18*math.cos(a),CH+195+18*math.sin(a),34) for a in(0,1.3,2.5,3.8,5)])
cuc([(CW+256+78*math.cos(i*math.tau/8),CH+190+66*math.sin(i*math.tau/8),40) for i in range(8)])
cuc([(2*CW+256+108*math.cos(i*math.tau/7),CH+185+92*math.sin(i*math.tau/7),[22,13,18,11,20,14,16][i]) for i in range(7)])
for i in range(7):
    x=110+i*44;y=2*CH+205+[10,-35,22,-12,38,-28,8][i];d.arc((x,y,x+62,y+44),200,330,fill=(200,140,40),width=6)
for c,(R,n,w) in((1,(210,9,9)),(2,(120,6,6))):
    x,y=c*CW+256,2*CH+190;d.ellipse((x-R*.32,y-R*.14,x+R*.32,y+R*.14),fill=N)
    for i in range(n):
        a=i*math.tau/n+.2;p=(x+R*.25*math.cos(a),y+R*.11*math.sin(a));q=(x+R*.62*math.cos(a+.16),y+R*.3*math.sin(a+.16));e=(x+R*math.cos(a),y+R*.47*math.sin(a));d.line((p,q,e),fill=N,width=w)
I.save(D+'/09_SO_DO_VFX_C.png')
