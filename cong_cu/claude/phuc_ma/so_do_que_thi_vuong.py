"""Sơ đồ QUE cho trọn 5 tấm Thi Vương: người que màu + bàn tay 5 ngón có khớp, có vuốt. python3 -I so_do_que_thi_vuong.py <thư mục ra> [thư mục khung nền 1..5.png để đối chiếu]"""
import sys,math
from PIL import Image,ImageDraw,ImageFont
R='/home/user/KhuTaDietMa/nguon/';O=sys.argv[1];NEN=sys.argv[2] if len(sys.argv)>2 else '';Z=2
F=lambda s,b=1:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s*Z)
GAN,XA,THAN,DO=(30,90,220),(240,130,20),(70,70,75),(205,15,25)
# ngón: gốc trên lòng bàn tay (dọc, ngang), lệch góc, dài, cong mỗi đốt. 0 = ngón cái
NG=[(.20,.24,58,.58,10),(.46,.24,24,.90,13),(.52,.07,7,1.14,13),(.50,-.10,-9,.99,13),(.43,-.25,-26,.72,11)]
def ban_tay(d,w,goc,co,mau,cai,cong,xoe=1,so=1,nho=0):
  """w cổ tay, goc hướng bàn tay (0 phải, 90 xuống), cai = bên của ngón cái (+1 theo chiều kim đồng hồ), cong = bên vuốt cụp"""
  a=math.radians(goc);ux,uy=math.cos(a),math.sin(a);vx,vy=-uy*cai,ux*cai
  P=lambda p:(p[0]*Z,p[1]*Z);g=[]
  for i,(l,n,le,dai,cg) in enumerate(NG):
    p=(w[0]+(ux*l+vx*n)*co,w[1]+(uy*l+vy*n)*co);t=goc+cai*le*xoe-cong*cg*.9;q=[p]
    for k,s in enumerate((.26,.20,.13)):
      if i==0 and k==2:continue
      r=math.radians(t);p=(p[0]+math.cos(r)*s*co*dai,p[1]+math.sin(r)*s*co*dai);q.append(p);t+=cong*cg*1.35
    g.append((q,t))
  nen=(255,255,255)
  lb=[w]+[x[0][0] for x in g]
  d.polygon([P(x) for x in [(w[0]+vx*.09*co,w[1]+vy*.09*co)]+[x[0][0] for x in g]+[(w[0]-vx*.09*co,w[1]-vy*.09*co)]],fill=tuple((c+255*2)//3 for c in mau),outline=mau,width=3*Z)
  for i,(q,t) in enumerate(g):
    d.line([P(w),P(q[0])],fill=mau,width=int(2.5*Z))
    for x,y in zip(q,q[1:]):d.line([P(x),P(y)],fill=mau,width=int(.075*co*Z))
    e=q[-1];r=math.radians(t);n=(-math.sin(r),math.cos(r));L=.27*co*(.85 if i in(0,4) else 1);b=.052*co;M=[]
    for s in range(9):
      u=s/8;M.append((e[0]+math.cos(r)*L*u+n[0]*cong*L*.35*u*u,e[1]+math.sin(r)*L*u+n[1]*cong*L*.35*u*u,b*(1-u)))
    d.polygon([P((x+n[0]*k,y+n[1]*k)) for x,y,k in M]+[P((x-n[0]*k,y-n[1]*k)) for x,y,k in M[::-1]],fill=(45,45,50) if mau==GAN else DO,outline=(0,0,0) if mau==GAN else (90,0,0))
    for p in q:
      k=.036*co;d.ellipse([*P((p[0]-k,p[1]-k)),*P((p[0]+k,p[1]+k))],fill='white',outline=mau,width=2*Z)
    if so:
      x,y,_=M[-1];x+=math.cos(r)*.1*co;y+=math.sin(r)*.1*co;k=so;d.ellipse([*P((x-k,y-k)),*P((x+k,y+k))],fill='white',outline=(20,20,20),width=Z);d.text(P((x,y)),str(i+1),fill='black',font=F(int(k*1.35)),anchor='mm')
  k=.1*co;d.ellipse([*P((w[0]-k,w[1]-k)),*P((w[0]+k,w[1]+k))],fill=mau)
# bàn tay ÚP trên đất (đo từ bàn tay chuẩn): gốc, khớp, khớp cuối, đầu vuốt, tính từ cổ tay
UP=[[(-26,14),(-42,26),(-47,42),(-42,90)],[(0,22),(13,42),(24,54),(37,95)],[(26,18),(50,36),(68,48),(85,93)],[(44,10),(74,24),(96,38),(120,86)],[(52,2),(84,10),(110,24),(136,70)]]
def tay_up(d,w,mau):
  P=lambda p:((w[0]+p[0])*Z,(w[1]+p[1])*Z);g=[q[0] for q in UP]
  d.polygon([P((-12,0))]+[P(x) for x in g]+[P((14,-8))],fill=tuple((c+510)//3 for c in mau),outline=mau,width=3*Z)
  for i,q in reversed(list(enumerate(UP))):
    d.line([P((0,0)),P(q[0])],fill=mau,width=int(2.5*Z))
    for a,b in((q[0],q[1]),(q[1],q[2])):d.line([P(a),P(b)],fill=mau,width=10*Z)
    e,t=q[2],q[3];m=((e[0]+t[0])/2+6,(e[1]+t[1])/2-5)
    d.polygon([P((e[0]-6,e[1]+3)),P((m[0]-5,m[1]+2)),P(t),P((m[0]+4,m[1]-3)),P((e[0]+6,e[1]-3))],fill=DO,outline=(90,0,0))
    for x in q[:3]:
      a,b=P(x);d.ellipse([a-5*Z,b-5*Z,a+5*Z,b+5*Z],fill='white',outline=mau,width=2*Z)
    a,b=P((q[1][0]+(-17 if i==0 else 10),q[1][1]-15));d.ellipse([a-8*Z,b-8*Z,a+8*Z,b+8*Z],fill='white',outline=(20,20,20),width=Z);d.text((a,b),str(i+1),fill='black',font=F(11),anchor='mm')
  a,b=P((0,0));d.ellipse([a-12*Z,b-12*Z,a+12*Z,b+12*Z],fill=mau)
def cut(d,s,e,w):
  """tay GẦN cụt: bắp tay, khuỷu, nửa cẳng tay rồi hai đầu xương gãy; ống tay áo rách rủ quá mỏm"""
  P=lambda p:(p[0]*Z,p[1]*Z);n=math.hypot(w[0]-e[0],w[1]-e[1]);u=((w[0]-e[0])/n,(w[1]-e[1])/n);v=(-u[1],u[0]);K=max(34,n*.5)
  T=lambda l,t:P((e[0]+u[0]*l+v[0]*t,e[1]+u[1]*l+v[1]*t))
  x,y=e[0]+u[0]*K,e[1]+u[1]*K
  d.polygon([P((x-24,y-14)),P((x+24,y-14)),P((x+27,y+46)),P((x+16,y+34)),P((x+9,y+62)),P((x-3,y+40)),P((x-13,y+66)),P((x-27,y+38))],fill=(232,170,175),outline=(170,40,50),width=2*Z)
  d.line([P(s),P(e)],fill=GAN,width=15*Z);d.line([P(e),T(K,0)],fill=GAN,width=15*Z)
  for t,l in((-6,24),(6,16)):d.polygon([T(K-2,t-4),T(K-2,t+4),T(K+l-6,t+5),T(K+l,t+1),T(K+l-7,t-1),T(K+l-2,t-5)],fill=(225,205,175),outline=(60,40,40),width=2*Z)
  for c,r,f in((s,15,GAN),(e,11,'white')):
    a,b=P(c);d.ellipse([a-r*Z,b-r*Z,a+r*Z,b+r*Z],fill=f,outline=GAN,width=3*Z)
def dau(d,q,ng,bua,mieng):
  """mũ loe, mặt quay phải, bùa xuống/hất, miệng mở; ng = nghiêng (độ, + là cúi)"""
  a=math.radians(ng);c,s=math.cos(a),math.sin(a);T=lambda L:[((q[0]+x*c-y*s)*Z,(q[1]+x*s+y*c)*Z) for x,y in L]
  d.ellipse([(q[0]-42)*Z,(q[1]-42)*Z,(q[0]+42)*Z,(q[1]+42)*Z],fill=(215,190,150),outline=THAN,width=3*Z)
  d.polygon(T([(38,-9),(58,5),(37,17)]),fill=THAN)
  d.polygon(T([(-64,-66),(64,-66),(40,-16),(-40,-16)]),fill=THAN);d.line(T([(-66,-66),(66,-66)]),fill=(200,180,150),width=6*Z)
  if mieng:d.polygon(T([(8,8),(50,4),(48,34),(14,36)]),fill=(120,0,10),outline='white',width=2*Z)
  if bua=='xuong':d.polygon(T([(4,-18),(38,-18),(40,48),(6,48)]),fill=(255,190,60),outline=(120,70,0),width=2*Z)
  else:d.polygon(T([(8,-20),(36,-22),(78,-42),(92,-14),(44,-4),(10,0)]),fill=(255,190,60),outline=(120,70,0),width=2*Z)
  for x in(0,43):
    e=T([(x,-4)])[0];d.ellipse([e[0]-5*Z,e[1]-4*Z,e[0]+5*Z,e[1]+4*Z],fill=(235,0,0))
def nguoi(d,f,dat):
  ny=0 if NEN else f['dy'] if 'dy' in f else dat-9-max(f['cg'][1][1],f['cx'][1][1])
  P=lambda p:(p[0]*Z,(p[1]+ny)*Z);L=lambda a,b,c,w:d.line([P(a),P(b)],fill=c,width=w*Z)
  def C(p,r,c,v=None):
    x,y=P(p);d.ellipse([x-r*Z,y-r*Z,x+r*Z,y+r*Z],fill=c,outline=v,width=3*Z)
  h=f['hong'];x0=f.get('x');co=f.get('co') or ((f['g'][0][0]+x0[0][0])/2,(f['g'][0][1]+x0[0][1])/2)
  for (g,c),m in((f['cx'],XA),(f['cg'],GAN)):
    L(h,g,m,15);L(g,c,m,15);C(g,10,'white',m);b=f.get('ban',0);L(c,(c[0]+34*(1-b),c[1]-26*b),m,14)
  L(co,h,THAN,40);C(h,22,THAN)
  if x0 and f.get('g'):L(f['g'][0],x0[0],THAN,16)
  q=f['dau'];dau(d,(q[0],q[1]+ny),f.get('ng',0),f.get('bua','xuong'),f.get('mieng',0))
  for k,m in(('x',XA),('g',GAN)):
    if not f.get(k):continue
    s,e,w,goc,cz,cong,xoe,cai=f[k]
    if k=='g':cut(d,(s[0],s[1]+ny),(e[0],e[1]+ny),(w[0],w[1]+ny));continue
    C(s,15,m);L(s,e,m,15);C(e,11,'white',m);L(e,w,m,15);tay_up(d,(w[0],w[1]+ny),m) if goc is None else ban_tay(d,(w[0],w[1]+ny),goc,cz,m,cai,cong,xoe,8)
  d.text((f['chu'][0]*Z,f['chu'][1]*Z),f['ten'],fill=(20,20,20),font=F(19))
  d.text((f['chu'][0]*Z,(f['chu'][1]+24)*Z),f['phu'],fill=(70,70,70),font=F(13,0))
# tay: vai, khuỷu, cổ tay, hướng, cỡ, cụp, xòe, bên ngón cái
buong=lambda s,e,w,goc=88,cz=95:(s,e,w,goc,cz,-.25,.8,-1)
K=dict
TAM=[
(1,'dung_va_di',[
 K(ten='1 ĐỨNG',phu='hai chân chạm đất, tay cam chìa tới',dau=(325,150),hong=(310,360),cg=((228,460),(205,555)),cx=((345,460),(330,555)),g=buong((225,195),(165,285),(240,275),55,90),x=((380,195),(395,255),(435,215),5,112,1,1,1)),
 K(ten='2 BƯỚC: CHÂN CAM TRƯỚC',phu='chân cam ra trước, chân xanh ở sau',dau=(965,155),hong=(945,365),cg=((870,460),(775,555)),cx=((1010,455),(1035,555)),g=buong((865,200),(805,290),(880,280),55,90),x=((1020,200),(1035,260),(1073,220),5,110,1,1,1)),
 K(ten='3 ĐỔI CHÂN',phu='đứng bằng chân cam, chân xanh nhấc lên bước qua',dau=(330,775),hong=(312,985),cg=((345,1075),(270,1130)),cx=((305,1085),(290,1185)),g=buong((230,820),(170,910),(245,900),55,90),x=((385,820),(400,880),(440,840),5,110,1,1,1)),
 K(ten='4 BƯỚC: CHÂN XANH TRƯỚC',phu='chân xanh ra trước, chân cam ở sau',dau=(968,780),hong=(945,990),cg=((1010,1080),(1040,1182)),cx=((875,1085),(775,1182)),g=buong((868,825),(808,915),(883,905),55,90),x=((1022,825),(1037,885),(1075,845),5,110,1,1,1))]),
(2,'huyet_trao',[
 K(ten='1 THU TAY LẤY ĐÀ',phu='tay cam kéo về trước ngực',dau=(338,142),hong=(310,350),cg=((240,455),(180,560)),cx=((375,450),(400,555)),g=buong((212,200),(160,290),(240,335)),x=((415,200),(475,285),(425,262),165,100,-1,.9,1)),
 K(ten='2 GIƠ CAO',phu='bàn tay xòe hết cỡ',dau=(935,150),hong=(930,350),cg=((865,455),(805,565)),cx=((1000,450),(1050,560)),g=buong((820,195),(752,285),(800,335)),x=((1012,195),(1105,225),(1085,142),-50,110,1,1.1,1)),
 K(ten='3 CÀO XUỐNG',phu='vuốt chúi về trước',ng=6,dau=(352,775),hong=(310,990),cg=((235,1085),(135,1180)),cx=((370,1080),(400,1175)),g=buong((210,830),(112,915),(165,930)),x=((395,830),(385,895),(435,850),14,112,1,1,1)),
 K(ten='4 CÀO HẾT TẦM',phu='người chồm, tay duỗi thẳng',ng=10,dau=(965,815),hong=(895,1025),cg=((800,1085),(690,1170)),cx=((990,1085),(980,1178)),g=buong((825,850),(700,880),(738,925)),x=((1020,848),(1050,872),(1088,852),0,106,1,1.1,1))]),
(3,'phun_mau',[
 K(ten='1 HÍT HƠI',phu='ưỡn ngực, tay máu dang, tay áo cụt hất ra sau',ng=-6,dau=(345,150),hong=(350,350),cg=((245,455),(165,560)),cx=((415,455),(425,560)),g=((235,205),(205,290),(162,312),165,90,.4,1,1),x=((425,205),(440,275),(463,305),-14,105,1,1.2,1)),
 K(ten='2 HÁ MIỆNG',phu='cúi tới, bùa bắt đầu bay, lộ mặt sọ',ng=14,bua='hat',mieng=1,dau=(1005,190),hong=(955,370),cg=((845,460),(765,560)),cx=((1020,460),(1020,560)),g=buong((865,230),(770,290),(745,350),100),x=((1045,245),(1055,310),(1090,308),-14,105,1,1.2,1)),
 K(ten='3 PHUN HẾT CỠ',phu='chồm thấp nhất, miệng há to, không vẽ máu',ng=20,bua='hat',mieng=1,dau=(430,860),hong=(335,1040),cg=((200,1090),(95,1180)),cx=((420,1090),(390,1180)),g=buong((265,865),(160,895),(128,950),100),x=((415,910),(440,975),(466,962),-14,103,1,1.2,1)),
 K(ten='4 THU NGƯỜI',phu='đứng thẳng lại, bùa rủ che mặt',dau=(975,780),hong=(955,985),cg=((860,1090),(780,1180)),cx=((1025,1090),(1035,1180)),g=buong((850,825),(775,900),(785,970)),x=((1035,830),(1055,895),(1090,875),-10,105,1,1.15,1))]),
(4,'goi_gam_quy_chet',[
 K(ten='1 GỌI QUAN TÀI',phu='tay máu giơ cao, lòng tay NGỬA lên trời, xòe hết ngón; tay cụt giơ theo',dau=(320,165),hong=(315,370),cg=((230,465),(165,565)),cx=((390,465),(395,565)),g=((210,215),(125,285),(132,190),-135,94,.8,1.15,1),x=((420,215),(505,285),(478,168),-40,106,-.8,1.2,-1)),
 K(ten='2 GẦM',phu='ngửa đầu há miệng, tay máu NGỬA, xòe, vuốt cong LÊN; tay cụt dang ra',ng=-16,bua='hat',mieng=1,dau=(930,165),hong=(955,385),cg=((830,465),(735,570)),cx=((1085,465),(1065,570)),g=((850,245),(810,325),(780,362),196,93,1,1.2,1),x=((1040,250),(1060,325),(1090,362),8,106,-1,1.25,-1)),
 K(ten='3 QUỴ',phu='tay máu ÚP trên đất, 5 vuốt bấu đất; gối xanh dựng, tay áo cụt rủ trên gối',ng=24,dau=(392,905),hong=(300,1065),cg=((215,1012),(205,1158)),cx=((375,1148),(285,1156)),g=buong((232,900),(158,945),(222,968),72,78),x=((420,940),(468,1015),(445,1072),None,0,0,0,0)),
 K(ten='4 CHẾT',phu='nằm sấp, bùa rơi xuống đất; tay máu duỗi trước, tay cụt khuất dưới thân',dy=35,ban=1,ng=62,dau=(1130,1075),co=(1035,1065),hong=(880,1085),cg=((785,1085),(690,1110)),cx=((780,1115),(680,1135)),x=((1015,1070),(930,1090),(955,1108),4,100,.6,.9,-1))]),
(5,'nhip_tho',[
 K(ten='1 CHỈ TAY TỚI',phu='bàn tay rũ vuốt xuống',dau=(360,150),hong=(335,335),cg=((250,455),(175,572)),cx=((400,450),(425,570)),g=buong((225,190),(140,290),(232,335)),x=((420,195),(415,260),(465,225),8,110,1,1,1)),
 K(ten='2 CO NGƯỜI',phu='tay cam ôm trước bụng',ng=8,dau=(1020,205),hong=(950,360),cg=((870,455),(805,568)),cx=((1040,455),(1010,560)),g=buong((860,195),(770,275),(858,298),84,92),x=((1085,240),(1130,330),(1078,312),158,102,-1,.9,1)),
 K(ten='3 XẢ TAY',phu='tay máu buông, vạt áo bung ra hai bên',dau=(365,798),hong=(340,970),cg=((255,1085),(175,1192)),cx=((410,1080),(430,1190)),g=buong((225,835),(145,930),(220,962)),x=((430,835),(500,905),(470,972),86,118,.25,.85,1)),
 K(ten='4 KHUỴU, CHỐNG ĐẤT',phu='một gối quỳ, tay cam ÚP trên đất, 5 vuốt bấu đất',ng=8,dau=(1045,860),hong=(960,1030),cg=((840,1060),(800,1190)),cx=((1000,1150),(930,1185)),g=buong((890,845),(755,945),(830,958),88,92),x=((1085,925),(1130,1030),(1085,1104),None,0,0,0,0))])]
mt=Image.open(R+'khoa_art/mau/ban_tay_xuong_chuan.png').convert('RGB')
for t,ten,KH in TAM:
  n=Image.new('RGB',(1254*Z,1584*Z),'white');
  if NEN:
    try:n.paste(Image.blend(Image.open(f'{NEN}/{t}.png').convert('RGB'),Image.new('RGB',(1254,1254),'white'),.45).resize((1254*Z,1254*Z)),(0,0))
    except FileNotFoundError:pass
  d=ImageDraw.Draw(n)
  for l in((627,0,627,1254),(0,627,1254,627),(0,1254,1254,1254)):d.line([v*Z for v in l],fill=(150,150,150),width=3*Z)
  for i,f in enumerate(KH):
    x,y=i%2*627,i//2*627;f['chu']=(x+14,y+8);d.line([(x+20)*Z,(y+588)*Z,(x+607)*Z,(y+588)*Z],fill=(190,190,190),width=4*Z);nguoi(d,f,y+588)
  n.paste(mt.resize((400*Z,272*Z),3),(14*Z,1298*Z));d.text((14*Z,1264*Z),'BÀN TAY CHUẨN: cấu tạo bàn tay máu như vầy',fill=DO,font=F(19))
  ban_tay(d,(510,1385),4,212,XA,1,1,.95,13)
  y=1270
  for s,b in(('1 = ngón cái, 2 tới 5 = bốn ngón dài',1),('Ngón nào cũng có đốt xương liền từ cổ tay',0),('tới VUỐT. Chấm trắng = khớp.',0),('Dài ngắn: GIỮA (3) dài nhất, rồi 4, 2, 5;',1),('ngón CÁI (1) ngắn nhất.',1),('Ngón khuất thì cứ để khuất.',0),('Xanh = bên GẦN: tay CỤT, áo rách rủ',1),('Cam = bên XA: tay MÁU, tay duy nhất',1),('Vạch xám = mặt đất',0)):
    d.text((845*Z,y*Z),s,fill=GAN if s[0]=='X' else (200,95,0) if s[:3]=='Cam' else (30,30,30),font=F(15,b));y+=32
  n.resize((1881,2376),1).save(O+f'/SO_DO_{t}_{ten}.png')
