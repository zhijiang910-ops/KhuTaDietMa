# Sơ đồ 9 khung hổ gầm + tan (đường thân đi qua nắm đấm thật)
import json,random,math
from PIL import Image,ImageDraw,ImageFont
R='/home/user/KhuTaDietMa/';d0=open(R+'game/view/hero_pm_data.js').read();D=json.JSONDecoder().raw_decode(d0[d0.index('window.PM8_DATA=')+16:])[0]
A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA');H=250/203
def bong(fi):
  r=D['f'][fi];a=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3])).split()[3].point(lambda v:255 if v>120 else 0);return a.resize((round(r[2]*H),round(r[3]*H))),r[4]*H,r[5]*H
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',19);N=512;W=Image.new('RGB',(N*3,(N+40)*3),(24,24,28));random.seed(4)
fx,fy=165,470
def cr(P,t):
  n=len(P)-1;x=min(n-1e-6,t*n);i=int(x);u=x-i;q=lambda k:P[max(0,min(n,k))]
  return tuple(.5*(2*q(i)[c]+(-q(i-1)[c]+q(i+1)[c])*u+(2*q(i-1)[c]-5*q(i)[c]+4*q(i+1)[c]-q(i+2)[c])*u*u+(-q(i-1)[c]+3*q(i)[c]-3*q(i+1)[c]+q(i+2)[c])*u**3) for c in(0,1))
T=['1 HỔ VỪA MỌC, miệng khép','2 LƯNG CONG THÊM, há miệng','3 GẦM TO NHẤT, chồm tới','4 GẦM, bờm quất ngược','5 MÕM + BỜM bắt đầu rã','6 ĐẦU RÃ HẾT, còn cổ + hạt','7 THÂN ĐỨT KHÚC, hạt văng','8 CHỈ CÒN ĐUÔI thấp','9 TÀN LỬA']
HR=[44,60,80,76,58,0,0,0,0];HX=[(330,120),(338,112),(376,128),(366,120),(358,112)];END=[1,1,1,1,1,.8,.62,.36,0]
B=[0,-14,-24,-18,-10,-6,-2,0,0]
b7=bong(D['an']['lien']['f'][7]);b0=bong(D['an']['idle']['f'][0])
for i in range(9):
  C=Image.new('RGB',(N,N),(24,24,28));d=ImageDraw.Draw(C)
  if i<5:bm,bx,by=b7;C.paste((66,68,78),(round(fx+bx),round(fy-24+by)),bm)
  else:bm,bx,by=b0;C.paste((66,68,78),(round(fx+bx),round(fy+by)),bm)
  h=HX[min(i,4)];b=B[i]
  P=[(22,395),(75,462),(170,462),(236-b/3,350),(205,205),(195+b,95),(255,42),h]
  if END[i]:
    n=170
    for k in range(n):
      t=END[i]*k/n
      if i==6 and (.42<t<.46 or .53<t<.56):continue
      X,Y=cr(P,t);r=6+24*math.sin(math.pi*min(1,.08+t*.75));d.ellipse((X-r,Y-r,X+r,Y+r),fill=(255,int(95+110*t),30))
  if HR[i]:
    X,Y=h;r=HR[i];d.ellipse((X-r,Y-r*.85,X+r,Y+r*.85),fill=(255,222,95));d.text((X-26,Y-11),'ĐẦU',font=F,fill=(50,20,0));d.polygon([(X+r+6,Y-14),(X+r+30,Y),(X+r+6,Y+14)],fill=(255,255,255))
  if i>=4:
    c=[(400,95),(330,105),(300,150),(290,260),(240,340)][i-4];s=[26,44,62,75,95][i-4]
    for _ in range([14,28,32,30,26][i-4]):
      X,Y=c[0]+random.gauss(0,s),c[1]+random.gauss(0,s*.8);r=random.uniform(3,9)
      if 14<X<N-14 and 14<Y<N-14:d.ellipse((X-r,Y-r*.6,X+r,Y+r*.6),fill=(255,130,40))
  if i<5:
    d.ellipse((195-24,205-24,195+24,205+24),outline=(63,224,192),width=4)
  d.rectangle((1,1,N-2,N-2),outline=(95,95,105),width=2)
  ox,oy=i%3*N,i//3*(N+40);W.paste(C,(ox,oy));ImageDraw.Draw(W).text((ox+12,oy+N+8),T[i],font=F,fill=(235,235,235))
W.save(R+'nguon/phuc_ma_v8/goi_gpt/29_SO_DO_HO_GAM_TAN.png')
