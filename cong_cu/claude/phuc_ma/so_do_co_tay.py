# Sơ đồ 9 khung cú móc F: gốc lửa = CỔ TAY đang đấm (cùng một điểm trong mọi ô), phóng lên theo hướng bàn tay (31/12)
import json,random,math
from PIL import Image,ImageDraw,ImageFont
R='/home/user/KhuTaDietMa/';d0=open(R+'game/view/hero_pm_data.js').read();D=json.JSONDecoder().raw_decode(d0[d0.index('window.PM8_DATA=')+16:])[0]
A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA');H=2.3;N=512;G=(215,425)
L=D['an']['lien']['f'];CT={5:(45,-91),6:(36,-130),7:None}
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',19);W=Image.new('RGB',(N*3,(N+40)*3),(24,24,28));random.seed(4)
P=[(215,425),(219,340),(228,250),(243,150),(262,36)]
def cr(t):
  n=len(P)-1;x=min(n-1e-6,max(0,t)*n);i=int(x);u=x-i;q=lambda k:P[max(0,min(n,k))]
  return tuple(.5*(2*q(i)[c]+(-q(i-1)[c]+q(i+1)[c])*u+(2*q(i-1)[c]-5*q(i)[c]+4*q(i+1)[c]-q(i+2)[c])*u*u+(-q(i-1)[c]+3*q(i)[c]-3*q(i+1)[c]+q(i+2)[c])*u**3) for c in(0,1))
T=['1 BÙNG ở cổ tay, bọc nắm đấm','2 VỌT LÊN theo bàn tay','3 DÀI HẾT, vệt sắc nhất','4 GẦM: đầu hổ to nhất','5 GẦM TIẾP: vệt mảnh lại','6 MÕM + BỜM bắt đầu rã','7 ĐẦU RÃ HẾT, còn cột lửa','8 LỬA RÚT về cổ tay','9 TÀN LỬA']
B=[.32,.62,.95,.66,.66,.64,.6,.3,0];V=[.42,.76,1,1,.98,0,0,0,0];TH=[10,16,24,22,12,0,0,0,0];HR=[0,0,0,92,86,70,0,0,0]
for i in range(9):
  C=Image.new('RGB',(N,N),(24,24,28));k7=[5,6][i] if i<2 else 7;r=D['f'][L[k7]]
  a=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3])).resize((round(r[2]*H),round(r[3]*H)),3);w=CT[k7] or (r[6]+3,r[7]+24)
  a.putalpha(a.split()[3].point(lambda v:v*235//255));d=ImageDraw.Draw(C)
  for k in range(180):
    if not B[i]:break
    f=k/180;t=B[i]*f
    if i==6 and .5<f<.58:continue
    X,Y=cr(t);q=(30+20*math.sin(math.pi*min(1,f*.9+.05)))*(1 if i in(3,4,5) else 1-.8*max(0,f-.45)/.55);d.ellipse((X-q,Y-q,X+q,Y+q),fill=(255,int(80+110*f),30))
  for k in range(260):
    if not V[i]:break
    f=k/260;x,y=cr(V[i]*f);x+=44*math.sin(math.pi*min(1,f*.96+.04))**.7;q=TH[i]*math.sin(math.pi*f)**.8+1;d.line([(x,y),(x+q,y)],fill=(255,248,205),width=4)
  C.paste(a,(round(G[0]+(r[4]-w[0])*H),round(G[1]+(r[5]-w[1])*H)),a);d=ImageDraw.Draw(C)
  if HR[i]:
    X,Y=cr(.74);r=HR[i];d.ellipse((X-r*.8,Y-r,X+r*.8,Y+r),fill=(255,205,70));d.text((X-26,Y-11),'ĐẦU',font=F,fill=(50,20,0));y=Y-r-6;d.polygon([(X-10,y),(X+16,y+2),(X+7,y-26)],fill=(255,255,255))
  if i>=5:
    c=[(262,60),(255,130),(245,220),(235,290)][i-5];s=[34,56,74,92][i-5]
    for _ in range([14,28,30,26][i-5]):
      X,Y=c[0]+random.gauss(0,s*.8),c[1]+random.gauss(0,s);q=random.uniform(4,10)
      if 16<X<N-16 and 16<Y<425:d.ellipse((X-q*.6,Y-q,X+q*.6,Y+q),fill=(255,130,40))
  d.ellipse((G[0]-44,G[1]-15,G[0]+44,G[1]+15),outline=(63,224,192),width=5);d.text((G[0]+56,G[1]-11),'CỔ TAY',font=F,fill=(63,224,192))
  d.rectangle((1,1,N-2,N-2),outline=(95,95,105),width=2)
  ox,yy=i%3*N,i//3*(N+40);W.paste(C,(ox,yy));ImageDraw.Draw(W).text((ox+12,yy+N+8),T[i],font=F,fill=(235,235,235))
W.save(R+'nguon/phuc_ma_v8/goi_gpt/34_SO_DO_MOC_CO_TAY.png')
