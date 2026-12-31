# Sơ đồ 9 khung hổ của cú móc: thân chạy DỌC cánh tay, đầu phóng ra từ nắm đấm theo hướng tay (31/12)
import json,random,math,sys
from PIL import Image,ImageDraw,ImageFont
R='/home/user/KhuTaDietMa/';d0=open(R+'game/view/hero_pm_data.js').read();D=json.JSONDecoder().raw_decode(d0[d0.index('window.PM8_DATA=')+16:])[0]
A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA');H=262/203
def nv(fi):
  r=D['f'][fi];a=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]));return a.resize((round(r[2]*H),round(r[3]*H)),3),r[4]*H,r[5]*H,(r[6]*H,r[7]*H) if len(r)>6 else None
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',19);N=512;W=Image.new('RGB',(N*3,(N+40)*3),(24,24,28));random.seed(4)
fx,fy=195,478
def cr(P,t):
  n=len(P)-1;x=min(n-1e-6,t*n);i=int(x);u=x-i;q=lambda k:P[max(0,min(n,k))]
  return tuple(.5*(2*q(i)[c]+(-q(i-1)[c]+q(i+1)[c])*u+(2*q(i-1)[c]-5*q(i)[c]+4*q(i+1)[c]-q(i+2)[c])*u*u+(-q(i-1)[c]+3*q(i)[c]-3*q(i+1)[c]+q(i+2)[c])*u**3) for c in(0,1))
T=['1 LỬA chạy dọc tay, vượt nắm đấm','2 HỔ MỌC từ nắm đấm, miệng khép','3 VỌT LÊN, há miệng','4 GẦM TO NHẤT','5 GẦM, bờm quất xuống','6 MÕM + BỜM bắt đầu rã','7 ĐẦU RÃ HẾT, còn cổ + hạt','8 THÂN ĐỨT KHÚC','9 TÀN LỬA']
a7=nv(D['an']['lien']['f'][7]);a0=nv(D['an']['idle']['f'][0]);G=(fx+a7[3][0],fy-20+a7[3][1]);print('nắm đấm',G)
TH=math.radians(-52)# hướng cánh tay móc: chếch lên trước
HR=[0,42,58,80,76,62,0,0,0];KC=[64,62,84,104,98,98,92,0,0]# khoảng cách nắm đấm -> tâm đầu
for i in range(9):
  C=Image.new('RGB',(N,N),(24,24,28));d=ImageDraw.Draw(C);b=a7 if i<6 else a0;oy=fy-(20 if i<6 else 0)
  h=(G[0]+math.cos(TH)*KC[i],G[1]+math.sin(TH)*KC[i])
  P=[(G[0]-196,G[1]+248),(G[0]-125,G[1]+268),(G[0]-36,G[1]+212),(G[0]-2,G[1]+100),G,h]
  if i<8:
    n=170;E=.62 if i==7 else 1
    for k in range(n):
      t=E*k/n
      if i==7 and (.26<t<.31 or .45<t<.5):continue
      X,Y=cr(P,t);r=(5+20*math.sin(math.pi*min(1,.08+t*.7)))*(1-max(0,t-.8)*3.6 if i in(0,6) else 1);r=max(3,r);d.ellipse((X-r,Y-r,X+r,Y+r),fill=(255,int(95+110*t),30))
  im=b[0].copy();im.putalpha(im.split()[3].point(lambda v:v*(200 if len(sys.argv)<2 else 255)//255));C.paste(im,(round(fx+b[1]),round(oy+b[2])),im)
  if HR[i]:
    X,Y=h;r=HR[i];e=Image.new('L',(N,N));q=ImageDraw.Draw(e);q.ellipse((X-r,Y-r*.8,X+r,Y+r*.8),fill=255);e=e.rotate(-math.degrees(TH),center=h,resample=3);C.paste((255,222,95),(0,0),e);d.text((X-26,Y-11),'ĐẦU',font=F,fill=(50,20,0))
    a=(X+math.cos(TH)*(r+6),Y+math.sin(TH)*(r+6));z=(a[0]+math.cos(TH)*26,a[1]+math.sin(TH)*26);nx,ny=-math.sin(TH)*13,math.cos(TH)*13;d.polygon([(a[0]+nx,a[1]+ny),(a[0]-nx,a[1]-ny),z],fill=(255,255,255))
  if i>=5:
    c=[(h[0]+45,h[1]-45),h,(G[0]+20,G[1]-20),(G[0]-10,G[1]+70)][i-5];s=[24,46,66,88][i-5]
    for _ in range([14,28,32,26][i-5]):
      X,Y=c[0]+random.gauss(0,s),c[1]+random.gauss(0,s);r=random.uniform(3,9)
      if 14<X<N-14 and 14<Y<N-14:d.ellipse((X-r*.6,Y-r,X+r*.6,Y+r),fill=(255,130,40))
  if i<6:d.ellipse((G[0]-21,G[1]-21,G[0]+21,G[1]+21),outline=(63,224,192),width=4)
  d.rectangle((1,1,N-2,N-2),outline=(95,95,105),width=2)
  ox,yy=i%3*N,i//3*(N+40);W.paste(C,(ox,yy));ImageDraw.Draw(W).text((ox+12,yy+N+8),T[i],font=F,fill=(235,235,235))
W.save(R+'nguon/phuc_ma_v8/goi_gpt/30_SO_DO_HO_THEO_TAY.png')
