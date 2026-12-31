# Sơ đồ 4 dáng tấn bộ (nhích chân nhẹ trong lúc đấm liên hoàn) -> 61_SO_DO_TAN_BO.png
import os,json
from PIL import Image,ImageDraw,ImageFont
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
t=open(R+'game/view/hero_pm_data.js').read();D=json.loads(t[t.index('PM8_DATA=')+9:t.rindex(';')]);A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA')
f=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
C=768;k=2.35;o=Image.new('RGB',(C*2,C*2),(26,26,30));d=ImageDraw.Draw(o)
def cat(n,y0,y1,x0=-999,x1=999):
    r=D['f'][n];im=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]));p=im.load()
    for y in range(r[3]):
        for x in range(r[2]):
            if not(y0<=r[5]+y<y1 and x0<=r[4]+x<x1):p[x,y]=(0,0,0,0)
    return im,r
XA,GAN=D['an']['lien']['f'][4],D['an']['lien']['f'][1]
# tay, dịch chân sau (x,y), dịch chân trước (x,y), tên, ghi chú
T=[(XA,(0,0),(12,-13),'1 đấm TAY XA','chân TRƯỚC nhấc thấp, nhích tới'),(GAN,(0,0),(24,0),'2 đấm TAY GẦN','chân trước CHẠM ĐẤT, tấn rộng ra'),(XA,(14,-12),(24,0),'3 đấm TAY XA','chân SAU nhấc gót, kéo theo'),(GAN,(24,0),(24,0),'4 đấm TAY GẦN','chân sau CHẠM ĐẤT, tấn về như cũ')]
for i,(n,s,tr,a,b) in enumerate(T):
    ox=i%2*C;oy=i//2*C;ax=ox+230;ay=oy+600;hx=(s[0]+tr[0])/2
    # cắt chân dưới gối: x<48 là chân sau, còn lại chân trước; thân đi theo trung bình
    for y0,y1,x0,x1,q in((-34,99,-99,-12,s),(-34,99,-12,199,tr),(-999,-34,-999,999,(hx,0))):
        im,r=cat(n,y0,y1,x0,x1);im=im.resize((round(r[2]*k),round(r[3]*k)),Image.LANCZOS);o.paste(im,(round(ax+(r[4]+q[0])*k),round(ay+(r[5]+q[1])*k)),im)
    d.line([(ox+20,ay+4),(ox+C-20,ay+4)],fill=(120,120,125),width=3);d.rectangle([ox,oy,ox+C-1,oy+C-1],outline=(90,90,95),width=3)
    for q,x in((s,-42),(tr,28)):
        if q[1]:
            X=ax+(x+q[0])*k;Y=ay+30;d.line([(X-34,Y),(X+30,Y)],fill=(64,224,192),width=8);d.polygon([(X+24,Y-14),(X+50,Y),(X+24,Y+14)],fill=(64,224,192))
    d.text((ox+18,oy+650),a,font=f(32),fill='white');d.text((ox+18,oy+698),b,font=f(28),fill=(64,224,192))
o.save(R+'nguon/phuc_ma_v8/goi_gpt/61_SO_DO_TAN_BO.png')
