"""Khuôn 6 khung lửa đầu thanh tiến độ (1536x1024, 3x2 ô 512) + ảnh ngữ cảnh. Lửa bám đầu ruột, lưỡi tạt về bên trái (ngược chiều tiến)."""
import math
from PIL import Image,ImageDraw
K=2;o=Image.new('RGB',(1536*K,1024*K),(0,0,0));d=ImageDraw.Draw(o)
GX,GY=350,395   # gốc lửa trong ô
def luoi(cx,cy,x0,rong,cao,nga,cong,mau,ti=1):
    for i in range(160):
        t=i/159;y=cy-cao*t;x=cx+x0-nga*t**1.5+math.sin(t*math.pi*1.25+cong)*18*t
        r=rong*ti*(math.sin(math.pi*min(1,.28+.72*t))**.8)*(1-t)**.45 if t<1 else 0
        d.ellipse([(x-r)*K,(y-r)*K,(x+r)*K,(y+r)*K],fill=mau)
# (lưỡi giữa cao, ngả, cong) (lưỡi sau) (lưỡi trước), đốm tách
P=[((265,120,0),(150,105,1),(110,20,2),None),((300,150,.9),(170,120,1.8),(95,10,2.8),None),((275,175,1.8),(200,130,2.6),(120,30,.3),None),
   ((225,150,2.7),(215,150,3.4),(150,45,1.1),(-165,300)),((235,125,3.6),(165,150,4.3),(175,50,1.9),(-185,345)),((250,110,4.6),(145,120,5.2),(140,35,2.6),None)]
for n,(a,b,c,dom) in enumerate(P):
    cx,cy=512*(n%3)+GX,512*(n//3)+GY
    for mau,ti,hh in(((190,52,14),1,1),((255,140,30),.68,.8),((255,232,160),.36,.52)):
        luoi(cx,cy,-62,40,b[0]*hh,b[1]*hh,b[2],mau,ti);luoi(cx,cy,28,30,c[0]*hh,c[1]*hh,c[2],mau,ti);luoi(cx,cy,-10,62,a[0]*hh,a[1]*hh,a[2],mau,ti)
    if dom:x,y=cx+dom[0],cy-dom[1];d.polygon([((x-16)*K,(y+6)*K),((x-6)*K,(y-30)*K),((x+12)*K,(y+4)*K),((x-2)*K,(y+18)*K)],fill=(255,140,30))
o.resize((1536,1024),Image.LANCZOS).save('nguon/phuc_ma_v8/goi_gpt/111_KHUON_LINH_HOA.png')
H='game/assets_v2/hud/';q=Image.new('RGBA',(1400,420),(34,31,30,255))
def p(f,x,y,w,h,cat=None):
    i=Image.open(H+f+'.webp').convert('RGBA').resize((w,h),Image.LANCZOS)
    if cat:i=i.crop((0,0,cat,h))
    q.alpha_composite(i,(100+x,120+y))
p('progress_background',51,96,1096,56);p('progress_fill',51,96,1096,56,760);p('progress_frame',0,62,1197,146);p('progress_timer_frame',452,22,294,84);p('progress_seal',1057,62,140,140)
k=Image.open('nguon/phuc_ma_v8/goi_gpt/111_KHUON_LINH_HOA.png').convert('RGB').crop((0,0,512,512)).resize((230,230),Image.LANCZOS);import numpy as np
a=np.array(k.convert('RGB'));al=Image.fromarray((a.max(-1)>40).astype('uint8')*255);k.putalpha(al);q.alpha_composite(k,(100+811-int(GX*230/512),120+150-int(GY*230/512)))
q.convert('RGB').save('nguon/phuc_ma_v8/goi_gpt/112_LUA_TREN_THANH.png')
