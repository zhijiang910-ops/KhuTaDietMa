"""Tay vuốt Thi Vương phải đủ 5 ngón: lấy ngón giữa của mẫu, luồn ra SAU bàn tay ở khe trống. python3 -I them_ngon.py <ảnh kiểm>
Toạ độ (gốc ngón -> đầu móng) ghi theo ảnh phóng lúc soi, đổi về px tấm bằng (gốc cắt, hệ số). Đọc bản gốc ở _goc/."""
import cv2,os,sys,shutil,glob,numpy as np
from PIL import Image,ImageDraw,ImageFilter
R='/home/user/KhuTaDietMa/nguon/';D=R+'quai_moi/khung_moi/thi_vuong/';N=R+'quai_moi/net_moi/'
def goc(f):
  g=os.path.dirname(f)+'/_goc/'+os.path.basename(f)
  if not os.path.exists(g):os.makedirs(os.path.dirname(g),exist_ok=True);shutil.copy(f,g)
  return Image.open(g)
M=goc(N+'thi_vuong.png').convert('RGBA');W,H=M.size;e=(max(W,H)+80)/1100
cm=lambda p,o=(0,20):((770+(p[0]-o[0])*350/400)*e-(max(W,H)+80-W)/2,(270+(p[1]-o[1])*350/400)*e-(max(W,H)+80-H)/2) # ô "mau cu phai" -> px mẫu
k=Image.new('L',(W,H),0);ImageDraw.Draw(k).polygon([cm(p) for p in((178,112),(215,120),(264,130),(326,166),(356,240),(342,336),(304,332),(296,250),(278,222),(225,192),(178,178))],fill=255)
S=np.array(M).astype('float32');S[...,:3]*=S[...,3:]/255;S=cv2.GaussianBlur(S,(0,0),1.1);S[...,3]=255*np.clip(S[...,3]/255*1.25,0,1);S*=np.array(k.filter(ImageFilter.GaussianBlur(.7)))[...,None]/255.;B0,T0=[np.array(cm(p)) for p in((168,145),(322,308))]
def ngon(b,t,size,lat=0):
  b,t=np.array(b,float),np.array(t,float);u=complex(*(T0-B0));v=complex(*(t-b))
  if lat:z=v/u.conjugate();A=np.array([[z.real,z.imag],[z.imag,-z.real]])
  else:z=v/u;A=np.array([[z.real,-z.imag],[z.imag,z.real]])
  A=np.c_[A,b-A@B0];s=abs(z);p=cv2.GaussianBlur(S,(0,0),max(.3,.32/s)) if s<.9 else S;return cv2.warpAffine(p,A.astype('float32'),size,flags=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC).clip(0,255)
# vùng cắt lúc soi (theo ảnh 345 px một ô)
kk=627/345;V={'1.1':(235,135,310,215),'1.2':(580,140,660,215),'1.3':(235,475,310,555),'1.4':(585,480,660,555),'2.3':(215,430,300,510),'2.4':(605,420,690,500),'3.1':(265,120,335,220),'3.2':(595,120,680,210),'3.3':(265,475,350,580),'3.4':(595,435,680,530),'4.1':(245,20,340,95),'5.1':(245,95,335,185)}
NG={'1.1':[((150,125),(325,200))],'1.2':[((650,135),(842,215))],'1.3':[((1125,128),(1288,198))],'1.4':[((1610,130),(1798,208))],'2.3':[((1130,520),(1335,640))],'2.4':[((1590,590),(1800,515))],'3.1':[((65,925),(232,920))],'3.2':[((580,940),(785,965))],'3.3':[((1050,935),(1242,915))],'3.4':[((1550,915),(1752,990))],'4.1':[((240,1420),(365,1225),1),((168,1428),(243,1238),1)],'5.1':[((165,1670),(352,1770))]}
def px(o,p):
  r,j=int(o[0])-1,int(o[2])-1;b=[round(v*kk) for v in V[o]];q=min(490/(b[2]-b[0]),390/(b[3]-b[1]));return b[0]+(p[0]*2000/1913-j*500)/q,b[1]+(p[1]*2000/1913-r*404-4)/q
kq=[]
for f in sorted(glob.glob(D+'0*.png')):
  r=os.path.basename(f)[1];L=[(px(o,n[0]),px(o,n[1]),len(n)>2) for o in NG if o[0]==r for n in NG[o]]
  if r=='6':c=lambda p:(1060+(p[0]-410)*210/400,725+(p[1]-880)*210/400);L=[(c((530,1035)),c((728,990)),0)]
  if not L:continue
  a=np.array(goc(f).convert('RGB')).astype('float32');bg=np.median(a[8:16].reshape(-1,3),0);d=np.abs(a-bg).max(2);nen=cv2.dilate(cv2.morphologyEx((d<16).astype('uint8'),cv2.MORPH_OPEN,np.ones((5,5))),np.ones((7,7)));t=(np.clip(1-(d-6)/112,0,1)*nen)[...,None]
  for b,c_,l in L:
    w=ngon(b,c_,(a.shape[1],a.shape[0]),l);al=w[...,3:]/255*t;a=a+w[...,:3]*t-bg*al
    x,y=(np.array(b)+c_)/2;kq.append(Image.fromarray(a.clip(0,255).astype('uint8')).crop((int(x-90),int(y-85),int(x+80),int(y+85))).resize((340,340),3))
  Image.fromarray(a.clip(0,255).astype('uint8')).save(f)
for f in('thi_vuong','thi_vuong_lo_mat'):
  im=goc(N+f+'.png').convert('RGBA');e2=(max(im.size)+80)/1100;w0,h0=im.size;c=lambda p:((770+p[0]*350/400)*e2-(max(w0,h0)+80-w0)/2,(270+(p[1]-20)*350/400)*e2-(max(w0,h0)+80-h0)/2)
  rong=Image.new('RGBA',(im.width+60,im.height),(0,0,0,0));rong.paste(im,(0,0));im=rong
  w=ngon(c((165,125)),c((352,218)),im.size);al=w[...,3:];u=np.dstack([np.where(al>0,w[...,:3]*255/np.maximum(al,1),0),al]).clip(0,255).astype('uint8');o=Image.fromarray(u);o.alpha_composite(im);o=o.crop(o.getbbox());im=o;o.save(N+f+'.png');g=Image.new('RGB',im.size,(128,128,128));g.paste(o,(0,0),o)
  x,y=c((230,190));kq.append(g.crop((int(x-230),int(y-200),int(x+170),int(y+200))).resize((340,340),3));z=Image.new('RGB',(max(im.size)+80,)*2,(128,128,128));z.paste(o,((z.width-im.width)//2,(z.height-im.height)//2),o);z.resize((1100,1100),3).save(R+f'khoa_art/mau/{f}.png')
Z=Image.new('RGB',(340*6,340*3))
for i,c in enumerate(kq):Z.paste(c,(i%6*340,i//6*340))
Z.save(sys.argv[1])
# hai bàn tay nắm/khum đè lên thân: chép ngón cạnh, xoay, luồn dưới các ngón có sẵn
def luon(f,pol,giu,piv,goc_,s,dx,dy):
  a=Image.open(D+f).convert('RGB');m=lambda l:(lambda q:(ImageDraw.Draw(q).polygon([(x*4,y*4) for x,y in l],fill=255),q.resize(a.size,Image.LANCZOS))[1])(Image.new('L',(a.width*4,a.height*4),0))
  n=np.dstack([np.array(a),np.array(m(pol))]).astype('float32');n[...,:3]*=n[...,3:]/255;g=np.deg2rad(goc_);A=np.float32([[s*np.cos(g),-s*np.sin(g),0],[s*np.sin(g),s*np.cos(g),0]]);A[:,2]=np.array(piv)+(dx,dy)-A[:,:2]@np.array(piv)
  w=cv2.warpAffine(n,A,a.size,flags=cv2.INTER_CUBIC).clip(0,255);o=np.array(a).astype('float32');r=o*(1-w[...,3:]/255)+w[...,:3];k=np.array(m(giu))[...,None]/255.;Image.fromarray((r*(1-k)+o*k).clip(0,255).astype('uint8')).save(D+f)
h=lambda x,y:(310+(x-1120)*170/600,160+y*200/706)
luon('02_Huyet_trao_4_khung.png',[h(*p) for p in((1226,556),(1222,500),(1262,425),(1300,375),(1400,315),(1470,330),(1480,395),(1400,405),(1340,425),(1290,490))],[h(*p) for p in((1222,560),(1215,490),(1255,420),(1150,425),(1160,100),(1350,120),(1500,200),(1510,330),(1490,402),(1440,402),(1410,396),(1345,418),(1300,470),(1270,520))],h(1440,360),-20,.95,2,3)
h=lambda x,y:(430+(x-1120)*140/540,720+(y-716)*150/578)
T=[h(*p) for p in((1352,892),(1368,840),(1420,795),(1470,764),(1520,772),(1566,805),(1578,850),(1560,885),(1525,870),(1465,850),(1420,875))]
luon('06_Xe_bua_4_khung.png',T,T,h(1470,830),0,.94,-2,-19)
Z=Image.new('RGB',(1240,706));Z.paste(Image.open(D+'02_Huyet_trao_4_khung.png').crop((310,160,480,360)).resize((600,706),3),(0,0));Z.paste(Image.open(D+'06_Xe_bua_4_khung.png').crop((420,660,580,880)).resize((513,706),3),(620,0));Z.save(sys.argv[1].replace('.png','_b.png'))
