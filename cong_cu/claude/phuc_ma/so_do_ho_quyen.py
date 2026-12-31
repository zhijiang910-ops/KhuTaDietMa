# Sơ đồ 9 khung hiệu ứng vận sức + cú đấm hổ (F) -> 53_SO_DO_HO_QUYEN.png; mẫu hổ sạch -> 54_MAU_HO.png
import os,json,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';G=R+'nguon/phuc_ma_v8/goi_gpt/'
t=open(R+'game/view/hero_pm_data.js').read();D=json.loads(t[t.index('PM8_DATA=')+9:t.rindex(';')]);A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA');F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',21)
ho=Image.open(G+'25_MAU_DAU_HO_F.png').convert('RGB').crop((250,60,1090,680));m=Image.new('L',ho.size,0);ImageDraw.Draw(m).polygon([(60,120),(300,20),(640,60),(800,170),(790,560),(600,600),(420,420),(200,420),(40,330)],fill=255);m=m.filter(ImageFilter.GaussianBlur(40));ho=Image.composite(ho,Image.new('RGB',ho.size),m)
N=['1 THU: đốm lửa ở hai nắm đấm','2 BỐC: lửa xoắn từ chân BỐC LÊN','3 NÉN: lửa hút hết vào nắm đấm','4 LÓE: chớp trắng ở nắm đấm','5 HỔ BẬT: đầu hổ to bằng người','6 GẦM: to nhất, NGƯỜI NẰM TRONG HỔ','7 THÂN RÃ trước, đầu còn nguyên','8 CHỈ CÒN ĐẦU HỔ, mờ dần','9 TÀN LỬA']
C=512;o=Image.new('RGB',(C*3,C*3),(0,0,0));K=1.0
def lua(d,p,mau): d.polygon(p,fill=mau)
for i in range(9):
    c=Image.new('RGB',(C,C));d=ImageDraw.Draw(c);ax,ay=170,425;pose=D['an']['vansuc']['f'][i if i<3 else 3 if i<5 else 4];r=D['f'][pose];nx,ny=ax+r[6]*K,ay+r[7]*K
    if i==0: [d.polygon([(X-26,Y+16),(X-20,Y-18),(X-6,Y-46),(X+4,Y-24),(X+18,Y-40),(X+28,Y+16)],fill=(230,90,20)) for X,Y in((nx,ny),(nx+66,ny+2))]
    if i==1:
        for a in range(0,900,3):   # xoắn ốc bốc từ chân lên quá đầu, loe ở đáy
            u=a/900;x=ax+(112-52*u)*math.cos(math.radians(a+150));y=ay-8-215*u+(26-12*u)*math.sin(math.radians(a+150));w=13-9*u;d.ellipse([x-w,y-w,x+w,y+w],fill=(230,100,20) if a%9 else (255,190,60))
        for x,h in((-95,50),(-60,80),(62,85),(98,48)): d.polygon([(ax+x-13,ay),(ax+x,ay-h),(ax+x+13,ay)],fill=(240,130,30))
    if i==2:
        for a in range(0,360,30):
            for q in range(30,95,6): x=nx+q*math.cos(math.radians(a+q));y=ny+q*.8*math.sin(math.radians(a+q));w=max(1,(100-q)/14);d.ellipse([x-w,y-w,x+w,y+w],fill=(230,90,20))
        d.ellipse([nx-30,ny-30,nx+30,ny+30],fill=(255,220,120))
    if i==3:
        d.polygon([(nx,ny-14),(nx-190,ny-30),(nx-170,ny+6),(nx-200,ny+40),(nx,ny+16)],fill=(200,60,15))
        for a in range(0,360,20): q=95 if a%40 else 60;d.polygon([(nx+8*math.cos(math.radians(a+90)),ny+8*math.sin(math.radians(a+90))),(nx+q*math.cos(math.radians(a)),ny+q*math.sin(math.radians(a))),(nx-8*math.cos(math.radians(a+90)),ny-8*math.sin(math.radians(a+90)))],fill=(255,240,190))
        d.ellipse([nx-34,ny-34,nx+34,ny+34],fill='white')
    than={4:(.8,150,(215,80,15)),5:(1,190,(230,95,18)),6:(.5,190,(170,50,12))}
    if i in than:
        s,L,mau=than[i];top=ny-105*s;bot=ny+75*s;x0=nx+40
        p=[(x0,top-10),(nx-60,top-5),(nx-L*.75,top+25),(nx-L-60,top+5),(nx-L*.85,ny-20),(nx-L-72,ny+10),(nx-L*.8,ny+30),(nx-L-50,bot+15),(nx-L*.5,bot),(x0,bot+10)];d.polygon(p,fill=mau);q=[(a+(x0-a)*.25,ny+(b-ny)*.55) for a,b in p];d.polygon(q,fill=(255,180,60) if i<6 else (225,110,30))
        for k in range(3): d.line([(nx-L+k*70,bot+10-k*8),(nx-L+60+k*70,bot-6-k*8)],fill=(63,224,192),width=6)
    if i in(4,5,6,7):
        h={4:200,5:265,6:255,7:225}[i];z=ho.resize((round(h*ho.width/ho.height),h),Image.LANCZOS)
        if i==7:z=z.point(lambda v:int(v*.6))
        L_=Image.new('RGB',(C,C));L_.paste(z,(round(nx-z.width*.42),round(ny-h*.55)));c=ImageChops.lighter(c,L_)
    if i==8:
        d=ImageDraw.Draw(c)
        for k in range(16): x=nx-120+k*20;y=ny-70+(k*47)%140;d.polygon([(x,y),(x+18,y-7),(x+26,y+2),(x+8,y+6)],fill=(230,90+k*5,20) if k%5 else (63,224,192))
    im=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]));c.paste(im,(ax+r[4],ay+r[5]),im)
    d=ImageDraw.Draw(c);d.line([(14,ay+4),(C-14,ay+4)],fill=(80,80,86),width=2);d.rectangle([0,0,C-1,C-1],outline=(90,90,95),width=2);d.text((12,C-40),N[i],font=F,fill='white');o.paste(c,(i%3*C,i//3*C))
o.save(G+'53_SO_DO_HO_QUYEN.png')
