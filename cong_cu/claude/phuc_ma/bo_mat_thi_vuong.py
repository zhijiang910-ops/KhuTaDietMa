"""Mẫu Thi Vương còn bùa: không thấy mắt (chủ game 02/01). Chạy SAU them_ngon.py."""
import os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
R=os.path.dirname(os.path.abspath(__file__))+'/../../../nguon/';F=R+'quai_moi/net_moi/thi_vuong.png';a=Image.open(F).convert('RGBA');W,H=a.size;C=max(W,H)+80;e=C/1100
P=lambda l:[((x*e-(C-W)/2)*4,(y*e-(C-H)/2)*4) for x,y in l]
def to(l,mau,b=.7):
  k=Image.new('L',(W*4,H*4),0);ImageDraw.Draw(k).polygon(P(l),fill=255);k=k.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(b));t=Image.new('RGBA',(W,H),mau);t.putalpha(a.getchannel('A'));a.paste(t,(0,0),k)
den=(1,1,2,255);vang=(247,184,91,255);do=(143,20,22,255)
to([(501,240),(530,238),(529,277),(515,276),(507,263),(501,251)],den);to([(589,244),(606,246),(609,262),(604,275),(588,277)],den)
to([(528.3,238),(538,246),(547,262),(547,271),(540,277),(526,277),(526.6,255)],vang);to([(594,240),(584,252),(577,262),(577,271),(583,277),(590.5,277),(591.6,262)],vang)
to([(545,262),(551,266),(540,280),(535,279)],do,.5)
# mép lá bùa: hai đường cong liền từ trên xuống, đen ngoài, vàng trong
from scipy.interpolate import PchipInterpolator as PI
yL,xL=zip(*[(204,531.6),(236,528.2),(262,526.3),(286,526),(315,527.3),(345,530.8)]);yR,xR=zip(*[(208.5,597.4),(237,594.3),(262,592),(290,591.2),(318,592.9),(342,596)]);fl,fr=PI(yL,xL),PI(yR,xR);Y=np.linspace(216,312,60)
to([(fl(y)-5,y) for y in Y if 240<y<300]+[(fl(y)+.3,y) for y in Y[::-1] if 240<y<300],den,.4);to([(fr(y)+5,y) for y in Y if 236<y<268]+[(fr(y)-.3,y) for y in Y[::-1] if 236<y<268],den,.4)
to([(fl(y),y) for y in Y]+[(534.3,y) for y in Y[::-1]],vang,.5);to([(fr(y),y) for y in Y]+[(585.6,y) for y in Y[::-1]],vang,.5)
# bóng đầu bên phải cho thuận, rồi vuốt răng cưa ngoài rìa
k=Image.new('L',(W*4,H*4),0);ImageDraw.Draw(k).polygon(P([(600,236),(609,241),(610,256),(612,272),(600,276)]),fill=255);k=k.resize((W,H),Image.LANCZOS);n=Image.new('RGBA',(W,H),(1,1,2,0));n.putalpha(k);n.alpha_composite(a);a=n
q=np.array(a).astype('float32');m=q[...,3:]/255;from scipy import ndimage as nd
rgb=q[...,:3]*m;f=lambda v:nd.gaussian_filter(v,(1.3,1.3,0));A=f(m);q[...,:3]=np.where(m>.99,q[...,:3],f(rgb)/np.maximum(A,.02));q[...,3:]=255*np.clip((A-.3)/.4,0,1);a=Image.fromarray(q.clip(0,255).astype('uint8'))
a.save(F);g=Image.new('RGB',(C,C),(128,128,128));g.paste(a,((C-W)//2,(C-H)//2),a);g=g.resize((1100,1100),3);g.save(R+'khoa_art/mau/thi_vuong.png');g.crop((490,180,640,400)).resize((1050,1540),3).save('/tmp/mat_kiem.png')
