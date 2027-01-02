"""Mẫu Thi Vương còn bùa: không thấy mắt (chủ game 02/01). Chạy SAU them_ngon.py."""
import os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
R=os.path.dirname(os.path.abspath(__file__))+'/../../../nguon/';F=R+'quai_moi/net_moi/thi_vuong.png';a=Image.open(F).convert('RGBA');W,H=a.size;C=max(W,H)+80;e=C/1100
P=lambda l:[((x*e-(C-W)/2)*4,(y*e-(C-H)/2)*4) for x,y in l]
def to(l,mau,b=.7):
  k=Image.new('L',(W*4,H*4),0);ImageDraw.Draw(k).polygon(P(l),fill=255);k=k.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(b));t=Image.new('RGBA',(W,H),mau);t.putalpha(a.getchannel('A'));a.paste(t,(0,0),k)
den=(1,1,2,255);vang=(247,184,91,255);do=(143,20,22,255)
to([(500,238),(529,241),(528,276),(500,276)],den);to([(589,244),(606,246),(609,262),(604,275),(588,277)],den)
to([(528.3,238),(538,246),(547,262),(547,271),(540,277),(526,277),(526.6,255)],vang);to([(594,240),(584,252),(577,262),(577,271),(583,277),(590.5,277),(591.6,262)],vang)
to([(545,262),(551,266),(540,280),(535,279)],do,.5)
a.save(F);g=Image.new('RGB',(C,C),(128,128,128));g.paste(a,((C-W)//2,(C-H)//2),a);g=g.resize((1100,1100),3);g.save(R+'khoa_art/mau/thi_vuong.png');g.crop((400,60,720,400)).resize((960,1020),3).save('/tmp/mat_kiem.png')
