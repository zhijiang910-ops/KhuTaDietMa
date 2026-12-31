# Sơ đồ 4 khung vệt lửa dưới gót chân lúc Lướt -> goi_gpt/90_SO_DO_DAP_LUA.png
import os,json
from PIL import Image,ImageDraw,ImageFont
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
t=open(R+'game/view/hero_pm_data.js').read();D=json.loads(t[t.index('PM8_DATA=')+9:t.rindex(';')]);A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA')
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',24);W,H=1000,560;o=Image.new('RGB',(W*2,H*2),(0,0,0));k=1.6
DO,CAM,VANG,TR=(170,30,15),(240,110,25),(255,190,60),(255,245,205)
TEN=['1 ĐẠP: lửa nổ ở gót chân sau, phụt RA SAU','2 BẮN ĐI: vệt lửa dài sát đất nối từ chỗ đạp tới gót','3 VỆT ĐỨT: lửa cháy lại trên mặt đất, mảnh dần','4 TÀN: vài lưỡi lửa thấp và đốm than']
AX=[430,640,760,780]
for i,q in enumerate(D['an']['luot']['f']):
    c=Image.new('RGB',(W,H));d=ImageDraw.Draw(c);y=440;ax=AX[i];r=D['f'][q];fx=ax+r[4]*k+30
    if i==0:
        for m,s in((DO,1.0),(CAM,.75),(VANG,.5),(TR,.28)):d.polygon([(fx+20,y),(fx-70*s,y-95*s),(fx-80*s,y-50*s),(fx-190*s,y-70*s),(fx-140*s,y-25*s),(fx-250*s,y-12*s),(fx-150*s,y+8*s),(fx-60*s,y+18*s)],fill=m)
    if i==1:
        x0=170
        for m,s in((DO,1.0),(CAM,.72),(VANG,.45),(TR,.2)):
            a=x0+(1-s)*120;d.polygon([(fx+15,y-18*s),(fx-60,y-58*s),(fx-120,y-34*s),(fx-190,y-44*s),((a+fx)/2-60,y-20*s),(a+40,y-18*s),(a,y),((a+fx)/2,y+12*s),(fx,y+12*s)],fill=m)
    if i==2:
        for a,b,h in((170,300,18),(340,500,30),(540,650,22)):
            for m,s in((DO,1),(CAM,.7),(VANG,.4)):e=(a+b)/2;l=(b-a)/2*s;d.polygon([(e-l,y),(e-l*.4,y-h*s),(e,y-h*.5*s),(e+l*.5,y-h*1.5*s),(e+l,y),(e,y+7*s)],fill=m)
    if i==3:
        for a in(200,370,420,590):d.polygon([(a-16,y),(a-4,y-20),(a+4,y-8),(a+14,y)],fill=(200,70,20))
        for a,b in((260,-30),(310,-12),(480,-40),(530,-10),(640,-26)):d.ellipse([a,y+b,a+7,y+b+7],fill=CAM)
    im=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3])).resize((round(r[2]*k),round(r[3]*k)),Image.LANCZOS);c.paste(im,(round(ax+r[4]*k),round(y+r[5]*k)),im)
    d.line([(20,y+26),(W-20,y+26)],fill=(80,80,86),width=2);d.rectangle([0,0,W-1,H-1],outline=(90,90,95),width=2);d.text((18,H-52),TEN[i],font=F,fill='white');o.paste(c,(i%2*W,i//2*H))
o.save(R+'nguon/phuc_ma_v8/goi_gpt/90_SO_DO_DAP_LUA.png')
