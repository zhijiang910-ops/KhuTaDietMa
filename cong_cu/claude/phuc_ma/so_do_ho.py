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
T=['1 QUÉT: vệt sắc bật ở dưới','2 VÚT LÊN: vệt nửa đường','3 ĐỦ VỆT: lửa phình trong lòng','4 GẦM: hổ leo dọc vệt, to nhất','5 GẦM TIẾP: vệt mảnh lại','6 VỆT ĐỨT, mõm + bờm rã','7 ĐẦU RÃ HẾT, còn thân lửa','8 CHỈ CÒN ĐUÔI thấp','9 TÀN LỬA']
a7=nv(D['an']['lien']['f'][7]);a0=nv(D['an']['idle']['f'][0]);G=(fx+a7[3][0],fy-20+a7[3][1]);print('nắm đấm',G)
CX,CY,RR=205,275,195# vệt móc: cung tròn quanh vai, phình ra trước
def cung(g,k=1):return CX+RR*k*math.cos(g),CY+RR*k*math.sin(g)
DA,DB=math.radians(118),math.radians(-68)# góc dưới -> góc trên
V=[(0,.3),(0,.66),(0,1),(0,1),(.08,1),(.25,.95),None,None,None];TH0=[0,15,25,26,14,8,0,0,0]
TN=[(0,.24),(-.12,.5),(-.26,.8),(-.3,.72),(-.3,.72),(-.3,.7),(-.3,.6),(-.3,.26),None];HR=[0,0,0,58,54,42,0,0,0]
for i in range(9):
  C=Image.new('RGB',(N,N),(24,24,28));d=ImageDraw.Draw(C);b=a7 if 1<i<6 else nv(D['an']['lien']['f'][5+i]) if i<2 else a0;oy=fy-(20 if 1<i<6 else 0)
  if TN[i]:
    for k in range(160):
      u=TN[i][0]+(TN[i][1]-TN[i][0])*k/160;g=DA+(DB-DA)*u;f=k/160
      if i==6 and .55<f<.62:continue
      X,Y=cung(g,.86-.1*math.sin(u*3.1));r=4+24*math.sin(math.pi*min(1,.05+f*.75));d.ellipse((X-r,Y-r,X+r,Y+r),fill=(255,int(80+90*f),30))
  if V[i]:
    for k in range(200):
      f=k/200;u=V[i][0]+(V[i][1]-V[i][0])*f;g=DA+(DB-DA)*u;w=TH0[i]*math.sin(math.pi*f)**.8+1
      if i==5 and (.3<f<.38 or .62<f<.7):continue
      p,q=cung(g);x,y=cung(g,1-w/RR);d.line([(p,q),(x,y)],fill=(255,248,205),width=5)
  im=b[0];C.paste(im,(round(fx+b[1]),round(oy+b[2])),im)
  if HR[i]:
    g=DA+(DB-DA)*.78;X,Y=cung(g,.8);t=math.radians(-84);r=HR[i]
    e=Image.new('L',(N,N));q=ImageDraw.Draw(e);q.ellipse((X-r,Y-r*.78,X+r,Y+r*.78),fill=255);e=e.rotate(-math.degrees(t),center=(X,Y),resample=3);C.paste((255,205,70),(0,0),e);d.text((X-26,Y-11),'ĐẦU',font=F,fill=(50,20,0))
    ax,ay=X+math.cos(t)*(r+4),Y+math.sin(t)*(r+4);nx,ny=-math.sin(t)*13,math.cos(t)*13;d.polygon([(ax+nx,ay+ny),(ax-nx,ay-ny),(ax+math.cos(t)*26,ay+math.sin(t)*26)],fill=(255,255,255))
  if i>=5:
    c=[(330,110),(330,140),(340,230),(300,300)][i-5];s_=[34,52,66,86][i-5]
    for _ in range([14,28,30,26][i-5]):
      X,Y=c[0]+random.gauss(0,s_),c[1]+random.gauss(0,s_);r=random.uniform(3,9)
      if 14<X<N-14 and 14<Y<N-14:d.ellipse((X-r*.6,Y-r,X+r*.6,Y+r),fill=(255,130,40))
  d.rectangle((1,1,N-2,N-2),outline=(95,95,105),width=2)
  ox,yy=i%3*N,i//3*(N+40);W.paste(C,(ox,yy));ImageDraw.Draw(W).text((ox+12,yy+N+8),T[i],font=F,fill=(235,235,235))
W.save(R+'nguon/phuc_ma_v8/goi_gpt/32_SO_DO_MOC_LUOI_LIEM.png')
