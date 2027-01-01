# Ghép bản mẫu bố cục sảnh Tru Ma từ tranh sảnh cũ + Ma Hoàng bản 1, để gửi ChatGPT vẽ lại cho liền.
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageOps
import glob,os
D=os.path.join(os.path.dirname(__file__),'../../../nguon/sanh_tru_ma/')
L=Image.open(D+'B_MAU_NET_VE.png').convert('RGB').resize((1672,941));V=Image.open(D+'SANH_gpt_v1.png').convert('RGB');W,H=1536,1024
im=V.resize((W,H)).crop((0,0,500,300)).resize((W,H)).filter(ImageFilter.GaussianBlur(40))
def dan(src,x,y,mo=40,top=90):
    m=Image.new('L',src.size,0);ImageDraw.Draw(m).rectangle((mo,top,src.width-mo,src.height),fill=255);im.paste(src,(x,y),m.filter(ImageFilter.GaussianBlur(mo/2)))
im.paste(L.crop((560,640,1560,941)).resize((W,430)),(0,594))
t=ImageOps.mirror(L.crop((735,0,945,640))).resize((164,499));dan(t,1120,203,8,60);dan(ImageOps.mirror(t),1276,203,8,60);dan(t,1400,203,8,60)
g=L.crop((700,0,1420,640));g=g.resize((int(720*.78),int(640*.78)));dan(g,500,203,30,70)
a=L.crop((0,0,735,800));dan(a.resize((int(735*.74),int(800*.74))),-25,222,22,50)
m=V.crop((430,0,1110,430)).resize((367,232));ov=Image.new('L',m.size,0);ImageDraw.Draw(ov).ellipse((30,3,337,300),fill=235);im.paste(m,(662,140),ov.filter(ImageFilter.GaussianBlur(14)))
gm=Image.new('L',g.size,0);P=lambda *q:[(int((x-700)*.78),int(y*.78)) for x,y in q]
ImageDraw.Draw(gm).polygon(P((930,265),(945,215),(1040,185),(1040,152),(1245,152),(1260,126),(1275,150),(1335,160),(1390,220),(1390,500),(930,500)),fill=255);im.paste(g,(500,203),gm.filter(ImageFilter.GaussianBlur(2)))
d=ImageDraw.Draw(im,'RGBA')
for x in(1190,1380):d.rectangle((x-42,585,x+42,640),fill=(98,100,108),outline=(150,210,255),width=3)
Z=(90,255,160);d.ellipse((490,690,650,736),outline=Z,width=5);d.rectangle((6,175,W-6,850),outline=Z,width=4)
for b in((10,182,330,285),(1060,182,1526,250),(10,748,1526,846)):d.rectangle(b,fill=(255,255,255,40),outline=(255,255,255,150),width=2)
f=ImageFont.truetype(glob.glob('/usr/share/fonts/**/DejaVuSans-Bold.ttf',recursive=True)[0],34)
def t(x,y,s,c=(255,255,255)):
    b=d.textbbox((x,y),s,font=f);d.rectangle((b[0]-7,b[1]-4,b[2]+7,b[3]+4),fill=(0,0,0,200));d.text((x,y),s,font=f,fill=c)
t(880,262,'1');t(834,500,'2');t(385,505,'3');t(225,640,'4');t(1040,425,'5');t(556,650,'6');t(1178,592,'7',(150,210,255));t(1368,592,'7',(150,210,255))
im.save(D+'A_BO_CUC.png')
