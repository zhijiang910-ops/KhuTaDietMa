# Sơ đồ bảng hiệu ứng đòn đánh Ngộ Không: 3 hàng x 3 nhịp, nền đen. python3 so_do_vfx.py
from PIL import Image,ImageDraw,ImageFont;import math,os
W,H=1536,1023;CW,CH=512,341;I=Image.new('RGB',(W,H),(0,0,0));d=ImageDraw.Draw(I);f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',17)
V=(240,200,90)
def cung(ox,oy,a0,a1,to):# dải cong từ a0 tới a1 (độ, 0 = phải, 90 = xuống), dày dần tới đầu a1
    cx,cy,R=ox+215,oy+195,125;n=40;A=[];B=[]
    for i in range(n+1):
        t=i/n;a=math.radians(a0+(a1-a0)*t);w=to*math.sin(min(1,t*1.12)*math.pi*.5)*(1 if t<.9 else (1-t)*10);A.append((cx+R*1.15*math.cos(a),cy+R*math.sin(a)));B.append((cx+(R*1.15-w)*math.cos(a),cy+(R-w)*math.sin(a)))
    d.polygon(A+B[::-1],fill=V)
T=[['1 BỔ: vừa vung','2 BỔ: trọn vòng, sáng nhất','3 BỔ: tan'],['4 NỆN ĐẤT: vừa chạm','5 NỆN ĐẤT: bung hết','6 NỆN ĐẤT: tan'],['7 ĐÂM: vừa phóng','8 ĐÂM: trúng, nổ ở đầu gậy','9 ĐÂM: tan']]
for r in range(3):
    for c in range(3):d.rectangle((c*CW,r*CH,c*CW+CW-1,r*CH+CH-1),outline=(90,90,90));d.text((c*CW+10,r*CH+8),T[r][c],font=f,fill=(255,255,255))
cung(0,0,-150,-60,26);cung(CW,0,-150,40,44);cung(2*CW,0,-20,40,14);cung(2*CW,0,-75,-45,8)
for c,(R,k) in enumerate([(60,40),(190,95),(200,30)]):
    x,y=c*CW+256,CH+250;d.ellipse((x-R,y-R*.3,x+R,y+R*.3),outline=V,width=[10,12,3][c])
    for i in range(9 if c<2 else 5):
        a=math.radians(-160+140*i/(8 if c<2 else 4));d.line((x+R*.35*math.cos(a),y+R*.1*math.sin(a),x+(R*.5+k)*math.cos(a)*1.1,y+k*1.7*math.sin(a)),fill=V,width=[9,11,3][c])
y=2*CH+180
d.polygon([(90,y),(330,y-9),(350,y),(330,y+9)],fill=V)
d.polygon([(CW+50,y),(CW+330,y-16),(CW+360,y),(CW+330,y+16)],fill=V)
for i in range(10):
    a=i*math.tau/10;d.line((CW+360+22*math.cos(a),y+22*math.sin(a),CW+360+95*math.cos(a),y+95*math.sin(a)),fill=V,width=8)
for i in range(8):
    a=i*math.tau/8+.3;d.line((2*CW+360+80*math.cos(a),y+80*math.sin(a),2*CW+360+112*math.cos(a),y+112*math.sin(a)),fill=V,width=4)
I.save(os.path.join(os.path.dirname(os.path.abspath(__file__)),'07_SO_DO_VFX.png'))
