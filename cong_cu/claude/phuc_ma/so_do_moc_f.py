# Sơ đồ 9 khung VFX cú móc F, đặt trên đúng 6 dáng thật (F_6_dang_moc_gemini.png); lửa bám cổ tay theo đường tay đi
import random,math,numpy as np
from PIL import Image,ImageDraw,ImageFont
R='/home/user/KhuTaDietMa/';I=Image.open(R+'nguon/phuc_ma_v8/bo_gang/D6_dam_moc.png').convert('RGB').resize((2000,1333),3);a=np.array(I).astype(int)
al=255*(~((a[...,1]>150)&(a[...,1]-a[...,0]>70)&(a[...,1]-a[...,2]>70)));I=Image.fromarray(np.dstack([a,al]).astype('uint8'),'RGBA')
# dáng: khung cắt, (mép trái bàn chân sau, mức đất), cổ tay
Q={1:((160,90,520,660),(196,640),(440,440)),2:((840,130,1200,660),(868,640),(1105,488)),3:((1500,90,1880,660),(1534,640),(1776,412)),4:((150,740,520,1320),(220,1298),(455,945)),5:((790,680,1150,1300),(885,1300),(1070,790)),6:((1470,710,1810,1320),(1538,1303),(1740,815))}
K=.47;N=512;BX,BY=140,488
def vt(d,p=None):b=Q[d][1];p=p or Q[d][2];return BX+(p[0]-b[0])*K,BY+(p[1]-b[1])*K
W2,W3,W4,W5,W6=[vt(d) for d in(2,3,4,5,6)]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18);W=Image.new('RGB',(N*3,(N+40)*3),(24,24,28));random.seed(4)
P=[W2,(W3[0]+4,W3[1]+6),(W4[0]+10,W4[1]),(W5[0]+4,W5[1])]# đường cổ tay đi, dùng chung mọi ô
def cr(t):
  n=len(P)-1;x=min(n-1e-6,max(0,t)*n);i=int(x);u=x-i;q=lambda k:P[max(0,min(n,k))]
  return tuple(.5*(2*q(i)[c]+(-q(i-1)[c]+q(i+1)[c])*u+(2*q(i-1)[c]-5*q(i)[c]+4*q(i+1)[c]-q(i+2)[c])*u*u+(-q(i-1)[c]+3*q(i)[c]-3*q(i+1)[c]+q(i+2)[c])*u**3) for c in(0,1))
T=['1 BÉN LỬA ở cổ tay, tay ngang gối','2 KÉO LÊN: tay ngang bụng','3 VÚT: tay ngang mặt, vệt sắc nhất','4 TỚI ĐỈNH: hổ mọc từ nắm đấm','5 GẦM: đầu hổ to nhất','6 GẦM TIẾP: vệt dưới tắt dần','7 ĐẦU RÃ, lửa còn ở cẳng tay','8 LỬA RÚT về cổ tay','9 TÀN LỬA']
DG=[2,3,4,5,5,6,6,6,6];VE=[None,(0,.34),(0,.68),(.12,1),(.4,1),(.72,1),None,None,None];HR=[0,0,0,40,74,68,0,0,0];CO=[34,0,0,60,96,90,96,44,0]# CO: lửa vượt lên trên cổ tay
for i in range(9):
  C=Image.new('RGB',(N,N),(24,24,28));d=ImageDraw.Draw(C);d.line((20,BY+6,492,BY+6),fill=(70,68,66),width=2);w=vt(DG[i])
  if VE[i]:
    A0,B0=VE[i]
    for k in range(200):
      f=k/200;X,Y=cr(A0+(B0-A0)*f);r=3+17*f;d.ellipse((X-r-5,Y-r,X+r-5,Y+r),fill=(255,int(70+110*f),30))
    for k in range(200):
      f=k/200;X,Y=cr(A0+(B0-A0)*f);q=(4+13*math.sin(math.pi*f))*(1 if i<4 else .6);d.line([(X+8+8*f,Y),(X+8+8*f+q,Y)],fill=(255,248,205),width=4)
  if CO[i]:
    for k in range(120):
      f=k/120;r=(20+8*math.sin(math.pi*f))*(1-.75*max(0,f-.4)/.6 if not HR[i] else 1);X,Y=w[0]+f*CO[i]*.12,w[1]-f*CO[i];d.ellipse((X-r,Y-r,X+r,Y+r),fill=(255,int(110+90*f),30))
  c,b,_=Q[DG[i]];im=I.crop(c);im=im.resize((round(im.width*K),round(im.height*K)),3);C.paste(im,tuple(round(v) for v in vt(DG[i],(c[0],c[1]))),im);d=ImageDraw.Draw(C)
  if HR[i]:
    r=HR[i];X,Y=w[0]+8,w[1]-44-r*.78;d.ellipse((X-r*.8,Y-r,X+r*.8,Y+r),fill=(255,205,70));d.text((X-26,Y-11),'ĐẦU',font=F,fill=(50,20,0));d.polygon([(X-11,Y-r-3),(X+11,Y-r-3),(X+4,Y-r-24)],fill=(255,255,255))
  if i>=5:
    c=[(w[0]+6,60),(w[0]+6,90),(w[0]+6,130),(w[0]+6,150)][i-5];s=[20,40,52,64][i-5]
    for _ in range([8,28,28,24][i-5]):
      X,Y=c[0]+random.gauss(0,s*.8),c[1]+random.gauss(0,s);q=random.uniform(3,8)
      if 16<Y<w[1]+20:d.ellipse((X-q*.6,Y-q,X+q*.6,Y+q),fill=(255,130,40))
  d.ellipse((w[0]-22,w[1]-9,w[0]+22,w[1]+9),outline=(63,224,192),width=4);d.text((w[0]+34,w[1]-10),'CỔ TAY',font=F,fill=(63,224,192))
  d.rectangle((1,1,N-2,N-2),outline=(95,95,105),width=2);ox,yy=i%3*N,i//3*(N+40);W.paste(C,(ox,yy));ImageDraw.Draw(W).text((ox+12,yy+N+8),T[i],font=F,fill=(235,235,235))
W.save(R+'nguon/phuc_ma_v8/goi_gpt/36_SO_DO_MOC_DANG_THAT.png');print([tuple(round(v) for v in w) for w in(W2,W3,W4,W5,W6)])
