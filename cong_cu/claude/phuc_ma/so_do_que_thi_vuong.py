"""Sơ đồ QUE cho Thi Vương tấm 2, 5: người que màu + bàn tay 5 ngón có khớp, có vuốt, nền bóng mờ để đúng chỗ đúng cỡ. python3 -I so_do_que_thi_vuong.py <thư mục ra>"""
import sys,math,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
R='/home/user/KhuTaDietMa/nguon/';D=R+'khoa_art/gui_ve_thi_vuong/';O=sys.argv[1];Z=2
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
    d.polygon([P((x+n[0]*k,y+n[1]*k)) for x,y,k in M]+[P((x-n[0]*k,y-n[1]*k)) for x,y,k in M[::-1]],fill=DO,outline=(90,0,0))
    for p in q:
      k=.036*co;d.ellipse([*P((p[0]-k,p[1]-k)),*P((p[0]+k,p[1]+k))],fill='white',outline=mau,width=2*Z)
    if so:
      x,y,_=M[-1];x+=math.cos(r)*.1*co;y+=math.sin(r)*.1*co;k=so;d.ellipse([*P((x-k,y-k)),*P((x+k,y+k))],fill='white',outline=(20,20,20),width=Z);d.text(P((x,y)),str(i+1),fill='black',font=F(int(k*1.35)),anchor='mm')
  k=.1*co;d.ellipse([*P((w[0]-k,w[1]-k)),*P((w[0]+k,w[1]+k))],fill=mau)
def nguoi(d,f):
  P=lambda p:(p[0]*Z,p[1]*Z);L=lambda a,b,c,w:d.line([P(a),P(b)],fill=c,width=w*Z)
  def C(p,r,c,v=None):d.ellipse([*P((p[0]-r,p[1]-r)),*P((p[0]+r,p[1]+r))],fill=c,outline=v,width=3*Z)
  h=f['hong'];co=((f['g'][0][0]+f['x'][0][0])/2,(f['g'][0][1]+f['x'][0][1])/2)
  for (g,c),m in((f['cx'],XA),(f['cg'],GAN)):
    L(h,g,m,15);L(g,c,m,15);C(g,9,'white',m);L(c,(c[0]+34,c[1]),m,14)
  L(co,h,THAN,40);C(h,22,THAN);L(f['g'][0],f['x'][0],THAN,16)
  q=f['dau'];C(q,42,(215,190,150),THAN);d.polygon([P((q[0]+38,q[1]-9)),P((q[0]+58,q[1]+5)),P((q[0]+37,q[1]+17))],fill=THAN)
  L((q[0]-62,q[1]-34),(q[0]+62,q[1]-34),THAN,9)
  for k,m,cai in(('x',XA,1),('g',GAN,-1)):
    s,e,w,goc,cz,cong,xoe=f[k]
    C(s,15,m);L(s,e,m,15);C(e,10,'white',m);L(e,w,m,15);ban_tay(d,w,goc,cz,m,cai,cong,xoe,8)
  d.text(P(f['chu']),f['ten'],fill=(20,20,20),font=F(19))
  if f.get('phu'):d.text(P((f['chu'][0],f['chu'][1]+24)),f['phu'],fill=(70,70,70),font=F(13,0))
DO_=[
(2,'2_SO_DO_tam2_huyet_trao',[
 dict(ten='1 THU TAY LẤY ĐÀ',phu='tay cam kéo về trước ngực',chu=(14,10),dau=(338,142),hong=(310,350),cg=((240,455),(180,560)),cx=((375,450),(400,555)),g=((212,200),(160,290),(240,335),88,95,-.25,.8),x=((415,200),(475,285),(425,262),165,100,-1,.9)),
 dict(ten='2 GIƠ CAO',phu='bàn tay xòe hết cỡ',chu=(641,10),dau=(940,150),hong=(930,350),cg=((865,455),(805,565)),cx=((1000,450),(1050,560)),g=((820,195),(752,285),(800,335),85,95,-.25,.8),x=((1012,195),(1105,225),(1085,142),-50,112,1,1.1)),
 dict(ten='3 CÀO XUỐNG',phu='vuốt chúi về trước',chu=(14,637),dau=(352,775),hong=(310,990),cg=((235,1085),(135,1180)),cx=((370,1080),(400,1175)),g=((210,830),(112,915),(165,930),85,95,-.25,.8),x=((395,830),(385,895),(435,850),14,112,1,1)),
 dict(ten='4 CÀO HẾT TẦM',phu='người chồm, tay duỗi thẳng',chu=(641,637),dau=(965,815),hong=(895,1025),cg=((800,1085),(680,1170)),cx=((990,1085),(980,1178)),g=((825,850),(690,880),(728,925),82,92,-.25,.8),x=((1020,848),(1050,872),(1088,852),0,106,1,1.1))]),
(5,'2_SO_DO_tam5_nhip_tho',[
 dict(ten='1 CHỈ TAY TỚI',phu='bàn tay rũ vuốt xuống',chu=(14,10),dau=(360,150),hong=(335,335),cg=((250,455),(175,572)),cx=((400,450),(425,570)),g=((225,190),(140,290),(232,335),88,95,-.25,.8),x=((420,195),(415,260),(465,225),8,110,1,1)),
 dict(ten='2 CO NGƯỜI',phu='tay cam ôm trước bụng',chu=(641,10),dau=(1020,205),hong=(950,360),cg=((870,455),(805,568)),cx=((1040,455),(1010,560)),g=((860,195),(770,275),(858,298),84,92,-.25,.8),x=((1085,240),(1130,330),(1078,312),158,102,-1,.9)),
 dict(ten='3 XẢ TAY',phu='hai tay buông, vạt áo bung',chu=(14,637),dau=(365,798),hong=(340,970),cg=((255,1085),(175,1192)),cx=((410,1080),(430,1190)),g=((225,835),(145,930),(220,962),88,95,-.25,.8),x=((430,835),(500,905),(470,972),86,118,.25,.85)),
 dict(ten='4 KHUỴU CHỐNG ĐẤT',phu='bàn tay này là CHUẨN cho mọi tay',chu=(641,637),dau=(1045,860),hong=(960,1030),cg=((840,1060),(800,1190)),cx=((1000,1150),(930,1185)),g=((890,845),(755,945),(830,958),88,92,-.25,.8),x=((1085,925),(1130,1020),(1085,1112),2,112,1,.95))])]
XOA={2:[(1120,80,72),(1115,90,82),(530,850,66),(1195,850,98)],5:[(540,240,72),(1170,1160,82)]}
mt=Image.open(R+'quai_moi/khung_moi/thi_vuong/04_Goi_gam_quy_chet_4_khung.png').convert('RGB')
for t,ten,K in DO_:
  a=np.asarray(Image.open(D+'khong_gui/'+ten+'.png').convert('RGB')).astype(int);m=(np.abs(a-128).max(2)>14)
  for x,y,r in XOA[t]:
    Y,X=np.ogrid[:1254,:1254];m&=(X-x)**2+(Y-y)**2>r*r
  n=Image.new('RGB',(1254,1254+330),'white');n.paste((226,228,234),(0,0),Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1)))
  n=n.resize((1254*Z,1584*Z),3);d=ImageDraw.Draw(n)
  for l in((627,0,627,1254),(0,627,1254,627),(0,1254,1254,1254)):d.line([v*Z for v in l],fill=(150,150,150),width=3*Z)
  for f in K:nguoi(d,f)
  n.paste(mt.crop((370,1030,620,1200)).resize((400*Z,272*Z),3),(14*Z,1298*Z));d.text((14*Z,1264*Z),'BÀN TAY CHUẨN: mọi bàn tay vẽ như vầy',fill=DO,font=F(19))
  ban_tay(d,(510,1385),4,212,XA,1,1,.95,13)
  y=1270
  for s,b in(('1 = ngón cái, 2 tới 5 = bốn ngón dài',1),('Ngón nào cũng có đốt xương liền từ cổ tay',0),('tới VUỐT ĐỎ. Chấm trắng = khớp.',0),('Dài ngắn: GIỮA (3) dài nhất, rồi 4, 2, 5;',1),('ngón CÁI (1) ngắn nhất.',1),('Ngón khuất thì cứ để khuất.',0),('Xanh = tay chân bên trái hình',1),('Cam = tay chân bên phải hình',1),('Bóng xám = chỗ đứng và cỡ người',0)):
    d.text((850*Z,y*Z),s,fill=GAN if s[0]=='X' else (200,95,0) if s[:3]=='Cam' else (30,30,30),font=F(16,b));y+=32
  n.resize((1881,2376),1).save(O+f'/que_tam{t}.png')
