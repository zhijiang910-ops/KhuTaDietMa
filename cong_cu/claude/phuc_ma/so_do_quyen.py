# Sơ đồ 6 khung quyền phong của loạt đấm F: đầu tù là mặt nắm đấm, đuôi mảnh; đặt trên dáng đấm thật
import json,random,math
from PIL import Image,ImageDraw,ImageFont
R='/home/user/KhuTaDietMa/';d0=open(R+'game/view/hero_pm_data.js').read();D=json.JSONDecoder().raw_decode(d0[d0.index('window.PM8_DATA=')+16:])[0]
A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA');H=1.45;N=512;G=(176,256);r=D['f'][D['an']['lien']['f'][2]]
a=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3])).resize((round(r[2]*H),round(r[3]*H)),3)
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18);W=Image.new('RGB',(N*3,(N+40)*2),(24,24,28));random.seed(3)
T=['1 NÉN: lóe dẹt ngay mặt găng','2 BẬT: khối nắm đấm vừa rời tay','3 LAO: khối đặc nhất, đuôi mảnh','4 TRÚNG: đầu bẹp, nổ DẸT ngang','5 VỠ: mảnh văng ngang hai bên','6 TÀN: vài tia mảnh']
FX=[0,232,322,372,0,0];S=[0,.62,1,1.06,0,0]
for i in range(6):
  C=Image.new('RGB',(N,N),(24,24,28));C.paste(a,(round(G[0]+(r[4]-r[6])*H),round(G[1]+(r[5]-r[7])*H)),a);d=ImageDraw.Draw(C)
  if FX[i]:
    x,s=FX[i],S[i];d.polygon([(G[0]+4,G[1]-3),(x-40*s,G[1]-40*s),(x-40*s,G[1]+40*s),(G[0]+4,G[1]+3)],fill=(214,74,22))
    for k in(-1,1):d.line([(G[0]+(24 if i>1 else 6),G[1]+k*30*s),(x-30*s,G[1]+k*52*s)],fill=(255,248,205),width=4)
    b=.72 if i==3 else 1;d.rounded_rectangle((x-58*s*b,G[1]-50*s,x+4,G[1]+50*s),radius=22,fill=(255,150,40))
    for k in range(4):y=G[1]+(-37+k*24.6)*s;d.ellipse((x-24*s,y-14*s,x+(15 if i<3 else 7)*s,y+14*s),fill=(255,214,90))
    d.text((x-52*s,G[1]-66*s-12),'MẶT ĐẤM',font=F,fill=(255,230,150))
  if i==0:d.ellipse((G[0]+2,G[1]-46,G[0]+20,G[1]+46),fill=(255,240,190))
  if i==3:
    x=FX[3]+12;d.ellipse((x-7,G[1]-118,x+15,G[1]+118),outline=(255,248,205),width=6)
    for k in range(10):
      t=(-1 if k%2 else 1)*(math.pi/2+random.uniform(-.42,.42));l=random.uniform(70,130);d.line([(x+4+math.cos(t)*34,G[1]+math.sin(t)*34),(x+4+math.cos(t)*l,G[1]+math.sin(t)*l)],fill=(255,190,70),width=6)
  if i==4:
    for k in range(16):
      t=(-1 if k%2 else 1)*(math.pi/2+random.uniform(-.7,.7));l=random.uniform(60,140);x,y=384+math.cos(t)*l,G[1]+math.sin(t)*l;d.line([(x,y),(x+math.cos(t)*26,y+math.sin(t)*26)],fill=(255,150,50),width=5)
    for k in(-1,0,1):d.line([(250,G[1]+k*26),(330,G[1]+k*30)],fill=(200,80,30),width=4)
  if i==5:
    for k in range(9):x,y=random.uniform(280,430),G[1]+random.uniform(-120,120);d.line([(x,y),(x+20,y+random.uniform(-6,6))],fill=(255,130,50),width=3)
  d.rectangle((1,1,N-2,N-2),outline=(95,95,105),width=2);ox,oy=i%3*N,i//3*(N+40);W.paste(C,(ox,oy));ImageDraw.Draw(W).text((ox+12,oy+N+8),T[i],font=F,fill=(235,235,235))
W.save(R+'nguon/phuc_ma_v8/goi_gpt/37_SO_DO_QUYEN_PHONG.png')
