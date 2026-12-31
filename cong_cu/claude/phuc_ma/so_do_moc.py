# Sơ đồ 9 khung cú móc F: vệt dựng gần thẳng đứng, đo theo nét chủ game vẽ tay (31/12)
import json,random,math
from PIL import Image,ImageDraw,ImageFont
R='/home/user/KhuTaDietMa/';d0=open(R+'game/view/hero_pm_data.js').read();D=json.JSONDecoder().raw_decode(d0[d0.index('window.PM8_DATA=')+16:])[0]
A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA');H=262/203;fx,fy=170,482;N=512
def nv(fi):
  r=D['f'][fi];a=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]));return a.resize((round(r[2]*H),round(r[3]*H)),3),r[4]*H,r[5]*H
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',19);W=Image.new('RGB',(N*3,(N+40)*3),(24,24,28));random.seed(4)
P=[(214,424),(252,380),(279,312),(299,232),(321,140),(338,36)]
def cr(t):
  n=len(P)-1;x=min(n-1e-6,max(0,t)*n);i=int(x);u=x-i;q=lambda k:P[max(0,min(n,k))]
  return tuple(.5*(2*q(i)[c]+(-q(i-1)[c]+q(i+1)[c])*u+(2*q(i-1)[c]-5*q(i)[c]+4*q(i+1)[c]-q(i+2)[c])*u*u+(-q(i-1)[c]+3*q(i)[c]-3*q(i+1)[c]+q(i+2)[c])*u**3) for c in(0,1))
def nor(t):
  a,b=cr(t-.01),cr(min(1,t+.01));x,y=b[0]-a[0],b[1]-a[1];l=math.hypot(x,y) or 1;return -y/l,x/l,math.atan2(y,x)
T=['1 BẬT: vệt ngắn từ ngang hông','2 VÚT LÊN: qua vai','3 ĐỦ VỆT: vượt cao quá nắm đấm','4 GẦM: hổ vọt theo vệt, to nhất','5 GẦM TIẾP: vệt mảnh lại','6 VỆT ĐỨT, mõm + bờm rã','7 ĐẦU RÃ HẾT, còn thân lửa','8 CHỈ CÒN KHÚC LỬA thấp','9 TÀN LỬA']
V=[(0,.4),(.02,.74),(.04,1),(.04,1),(.12,1),(.3,1),None,None,None];TH=[10,15,20,20,12,7,0,0,0]
B=[(0,.3),(0,.58),(0,.84),(0,.7),(0,.7),(0,.68),(0,.62),(0,.34),None];HR=[0,0,0,60,56,44,0,0,0]
L=D['an']['lien']['f'];K=[L[5],L[6],L[7],L[7],L[7],L[7]]+[D['an']['idle']['f'][0]]*3
for i in range(9):
  C=Image.new('RGB',(N,N),(24,24,28));d=ImageDraw.Draw(C);up=20 if 1<i<6 else 0
  if B[i]:
    for k in range(160):
      f=k/160;t=B[i][0]+(B[i][1]-B[i][0])*f
      if i==6 and .52<f<.6:continue
      X,Y=cr(t);nx,ny,_=nor(t);r=4+22*math.sin(math.pi*min(1,.05+f*.75));X-=abs(nx)*r;d.ellipse((X-r,Y-r,X+r,Y+r),fill=(255,int(80+100*f),30))
  if V[i]:
    for k in range(220):
      f=k/220
      if i==5 and (.3<f<.38 or .64<f<.72):continue
      t=V[i][0]+(V[i][1]-V[i][0])*f;x,y=cr(t);nx,ny,_=nor(t);w=TH[i]*math.sin(math.pi*f)**.8+1;d.line([(x,y),(x+abs(nx)*w,y+(ny if nx>0 else -ny)*w)],fill=(255,248,205),width=5)
  b=nv(K[i]);C.paste(b[0],(round(fx+b[1]),round(fy-up+b[2])),b[0])
  if HR[i]:
    X,Y=cr(.79);_,_,t=nor(.79);X-=26;r=HR[i];e=Image.new('L',(N,N));q=ImageDraw.Draw(e);q.ellipse((X-r,Y-r*.76,X+r,Y+r*.76),fill=255);e=e.rotate(-math.degrees(t),center=(X,Y),resample=3);C.paste((255,205,70),(0,0),e);d.text((X-26,Y-11),'ĐẦU',font=F,fill=(50,20,0))
    ax,ay=X+math.cos(t)*(r+4),Y+math.sin(t)*(r+4);nx,ny=-math.sin(t)*13,math.cos(t)*13;d.polygon([(ax+nx,ay+ny),(ax-nx,ay-ny),(ax+math.cos(t)*24,ay+math.sin(t)*24)],fill=(255,255,255))
  if i>=5:
    c=[(330,70),(325,110),(320,190),(300,270)][i-5];s=[26,46,62,84][i-5]
    for _ in range([14,28,30,26][i-5]):
      X,Y=c[0]+random.gauss(0,s*.7),c[1]+random.gauss(0,s);r=random.uniform(3,9)
      if 14<X<N-14 and 14<Y<N-14:d.ellipse((X-r*.6,Y-r,X+r*.6,Y+r),fill=(255,130,40))
  d.rectangle((1,1,N-2,N-2),outline=(95,95,105),width=2)
  ox,yy=i%3*N,i//3*(N+40);W.paste(C,(ox,yy));ImageDraw.Draw(W).text((ox+12,yy+N+8),T[i],font=F,fill=(235,235,235))
W.save(R+'nguon/phuc_ma_v8/goi_gpt/33_SO_DO_MOC_THANG.png')
