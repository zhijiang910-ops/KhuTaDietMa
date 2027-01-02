"""Bảng cỡ cho chủ game xem: mọi con đúng tỉ lệ quy ước so với main. python3 bang_co.py"""
import json,numpy as np
from PIL import Image,ImageDraw,ImageFont
from cham_quai import M,C,R
co=json.load(open(R+'nguon/khoa_art/co.json'));F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
def khung(n):
    i=Image.open(R+f'nguon/khoa_art/ve_lai_lan3/B_khung_{n}.png').convert('RGBA');a=np.array(i);g=np.abs(a[...,:3].astype(int)-128).max(2)<3;a[g,3]=0;j=Image.fromarray(a);return j.crop(j.getbbox())
L=[('TIỂU CƯƠNG THI',C,'cuong_thi',1),('MAIN',M,'main',1),('KẺ DẮT XÁC',khung('ke_dat_xac'),'ke_dat_xac',0),('THỦ LĨNH ÂM BINH',khung('thu_linh'),'thu_linh',0),('HUNG THI',khung('hung_thi'),'hung_thi',0),('HUYẾT THI VƯƠNG',khung('thi_vuong'),'thi_vuong',0)]
k=4.6;dat=1010;B=Image.new('RGB',(4200,1130),(205,203,199));d=ImageDraw.Draw(B);x=40;V=[]
for t,i,n,ve in L:
    c=co[n]['cao'];q=i.resize((int(i.width*c*k/i.height),int(c*k)),3);w=max(q.width,300);V.append((x+w//2,t,c,ve));B.paste(q,(x+(w-q.width)//2,dat-q.height),q);x+=w+50
B=B.crop((0,0,x,1130));d=ImageDraw.Draw(B);d.line((0,dat,x,dat),fill=(90,86,82),width=4)
y=dat-105*k
for a in range(0,x,26):d.line((a,y,a+13,y),fill=(190,40,30),width=3)
d.text((x-20,y-8),'đỉnh đầu main',font=F(22),fill=(190,40,30),anchor='rs')
for cx,t,c,ve in V:
    d.text((cx,dat+12),t,font=F(24),fill=(25,22,22),anchor='ma');d.text((cx,dat+46),f'{c} px · {c/105:.2f} main'.replace('.',','),font=F(21),fill=(25,22,22),anchor='ma')
    d.text((cx,dat+78),'hình thật' if ve else 'khối tạm, chưa vẽ',font=F(18),fill=(30,110,50) if ve else (150,70,20),anchor='ma')
d.text((40,18),'BẢNG CỠ: đúng tỉ lệ trong trận, chung một mặt đất',font=F(34),fill=(25,22,22));B.save(R+'nguon/khoa_art/BANG_CO.png')
