"""Sơ đồ bàn tay cho tấm xé bùa: 4 ô đã sửa đúng + đánh số vuốt. python3 -I so_do_tay.py <tấm 6 gốc> <ra.png>"""
import sys,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont,ImageFilter
a=Image.open(sys.argv[1]).convert('RGB');Z=800/190;BG=tuple(int(v) for v in np.median(np.array(a)[:8].reshape(-1,3),0));DEN=(4,3,4)
cut=lambda x,y,w=190,h=212:a.crop((x,y,x+w,y+h)).resize((round(w*Z),round(h*Z)),Image.LANCZOS)
P=[cut(310,90),cut(1060,80),cut(410,650),cut(1050,690)]
def mong(p,a1,a2,tip,c1,c2,cap):
  """vuốt đỏ gắn vào đầu ngón có sẵn: a1,a2 hai mép gốc móng; c1,c2 điểm uốn; cap đỉnh cong gốc móng"""
  k=4;im=p.resize((p.width*k,p.height*k),Image.LANCZOS);d=ImageDraw.Draw(im);B2=lambda a,c,b:[((1-t)**2*a[0]+2*t*(1-t)*c[0]+t*t*b[0],(1-t)**2*a[1]+2*t*(1-t)*c[1]+t*t*b[1]) for t in np.linspace(0,1,24)]
  q=lambda l:[(x*k,y*k) for x,y in l];L=B2(a1,c1,tip);R_=B2(tip,c2,a2);C=B2(a2,cap,a1);d.polygon(q(L+R_+C),fill=(200,32,48));mid=((a1[0]+a2[0])/2,(a1[1]+a2[1])/2);cm=((c1[0]+c2[0])/2,(c1[1]+c2[1])/2)
  d.polygon(q(B2(mid,cm,tip)+R_),fill=(132,14,28));d.line(q(L+R_),fill=DEN,width=15*k,joint='curve');d.line(q(C),fill=DEN,width=6*k,joint='curve')
  for x,y in(a1,a2,tip):d.ellipse([(x-7)*k,(y-7)*k,(x+7)*k,(y+7)*k],fill=DEN)
  return im.resize(p.size,Image.LANCZOS)
P[1]=mong(P[1],(291,228),(340,257),(228,372),(226,292),(305,320),(328,212))   # ô 2: đầu ngón cái ló trên mép bùa
P[3]=mong(P[3],(262,458),(186,424),(222,262),(262,365),(172,335),(212,466))   # ô 4: ngón cái nằm trong lòng bàn tay, đầu ngón ở trên (vạch đỏ chủ game khoanh), móng chĩa LÊN
n=np.array(P[2]).astype(int)  # ô 3: bùa cháy thành tro
r,g,b=n[...,0],n[...,1],n[...,2];vg=(r>140)&(g>95)&(r-b>75)&(g-b>25);yy,xx=np.mgrid[0:n.shape[0],0:n.shape[1]]
bua=np.zeros(vg.shape,'uint8');cv2.fillPoly(bua,[np.array([(95,350),(130,285),(160,262),(230,285),(330,240),(320,400),(300,545),(318,655),(190,690),(110,550)])],1)
# giữ vuốt: vuốt đỏ nằm bên phải, chữ đỏ nằm trong giấy
do=(r>105)&(g<75)&(b<80);chu=do&(bua>0)&(xx<252)&(yy<610);giay=vg&(bua>0)
out=n.copy();out[giay]=(58,50,52);out[chu]=(240,120,35);P[2]=Image.fromarray(out.clip(0,255).astype('uint8'));d=ImageDraw.Draw(P[2])
d.polygon([(165,20),(360,20),(360,225),(335,300),(290,320),(262,300),(225,330),(190,300),(150,335),(110,320),(60,350),(60,220)],fill=BG)
d.line([(85,350),(112,325),(150,340),(190,306),(225,336),(262,306),(290,326),(318,312)],fill=(255,150,40),width=9,joint='curve');d.line([(85,343),(112,316),(150,331),(190,297),(225,327),(262,297),(290,317),(322,302)],fill=DEN,width=8,joint='curve')
for x,y,s in((140,270,20),(205,225,26),(270,250,17),(170,165,16),(250,150,22),(310,190,13),(215,90,13),(285,75,10)):d.polygon([(x-s,y),(x-s*.2,y-s),(x+s,y-s*.3),(x+s*.5,y+s*.8),(x-s*.5,y+s*.6)],fill=(45,40,42),outline=DEN,width=5)
for x,y in((160,225),(240,195),(300,135),(190,120)):d.ellipse((x-5,y-5,x+5,y+5),fill=(255,150,40))
F=lambda s,b=1:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf',s)
CW,CH=800,892;B=Image.new('RGB',(CW*2+20,(CH+150)*2+110),(245,245,240));D=ImageDraw.Draw(B);D.text((20,22),'SƠ ĐỒ TAY VUỐT: hễ thấy ngón là PHẢI thấy vuốt đỏ ở đầu ngón',font=F(42),fill=(150,10,10))
T=[('KHUNG 1: thấy 4 ngón, 4 vuốt đỏ','Ngón cái nằm SAU lá bùa, khuất hẳn.'),('KHUNG 2: thấy ĐỦ 5 ngón, 5 vuốt đỏ','Ngón cái (1) vẽ sẵn rồi, chỉ gắn thêm VUỐT.'),('KHUNG 3: thấy 4 ngón, 4 vuốt đỏ','Bùa đã cháy ĐEN thành tro, vụn tro bay lên.'),('KHUNG 4: thấy ĐỦ 5 ngón, 5 vuốt đỏ','Ngón cái (1) vẽ sẵn rồi, gắn thêm VUỐT chĩa LÊN.')]
V=[{2:(330,110),3:(290,225),4:(285,345),5:(250,605)},{1:(195,250),2:(480,95),3:(440,262),4:(440,395),5:(405,655)},{2:(385,270),3:(385,385),4:(345,475),5:(300,690)},{1:(130,300),2:(480,45),3:(640,200),4:(735,420),5:(735,740)}]
for j,p in enumerate(P):
  x,y=j%2*(CW+20),90+j//2*(CH+160);p=p.crop((0,0,CW,CH));e=ImageDraw.Draw(p)
  for so,(u,v) in V[j].items():e.ellipse((u-27,v-27,u+27,v+27),fill=(255,255,255),outline=(0,90,200),width=6);e.text((u,v),str(so),font=F(36),fill=(0,70,180),anchor='mm')
  B.paste(p,(x,y));D.text((x+14,y+CH+10),T[j][0],font=F(36),fill=(0,0,0));D.text((x+14,y+CH+62),T[j][1],font=F(28,0),fill=(40,40,40))
B.resize((B.width*3//4,B.height*3//4),Image.LANCZOS).save(sys.argv[2])
