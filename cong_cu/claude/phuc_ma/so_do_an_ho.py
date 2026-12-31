# 55_SO_DO_AN_VUOT.png (ấn 3 tầng, nổ, vuốt cào) và 56_SO_DO_HO_HONG.png (mặt hổ gầm + vòng chấn)
import os,json,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';G=R+'nguon/phuc_ma_v8/goi_gpt/'
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',21);C=512;S=2
def E(d,x,y,a,b,m,w=0): d.ellipse([(x-a)*S,(y-b)*S,(x+a)*S,(y+b)*S],**({'outline':m,'width':w*S} if w else {'fill':m}))
def P(d,p,m): d.polygon([(x*S,y*S) for x,y in p],fill=m)
def chan(d,x,y,k,m,v):   # dấu chân hổ
    P(d,[(x-46*k,y+38*k),(x-34*k,y+4*k),(x,y-14*k),(x+34*k,y+4*k),(x+46*k,y+38*k),(x+20*k,y+52*k),(x,y+44*k),(x-20*k,y+52*k)],m)
    for a,b,r in((-54,-8,17),(-22,-42,18),(22,-42,18),(54,-8,17)):
        E(d,x+a*k,y+b*k,r*k,(r+6)*k,m);n=math.hypot(a,b);P(d,[(x+a*k-6*k,y+(b-22)*k),(x+a*k*1.25,y+(b-46)*k),(x+a*k+7*k,y+(b-22)*k)],v)
def quang(im,x,y,r,m,k):
    g=Image.new('RGB',im.size);E(ImageDraw.Draw(g),x,y,r,r,m);return ImageChops.lighter(im,g.filter(ImageFilter.GaussianBlur(k*S)))
def lua(d,x,y,r0,r1,n,m,ph=0):
    p=[]
    for i in range(n*2): a=math.pi*i/n+ph;r=r1*(1 if i%4 else 1.12) if i%2 else r0;p.append((x+r*math.cos(a),y+r*math.sin(a)))
    P(d,p,m)
def o(ten,ve,cot,hang,out):
    T=Image.new('RGB',(C*cot,C*hang))
    for i,n in enumerate(ten):
        c=ve(i,Image.new('RGB',(C*S,C*S)));c=c.resize((C,C),Image.LANCZOS);d=ImageDraw.Draw(c);d.rectangle([0,0,C-1,C-1],outline=(90,90,95),width=2);d.text((12,C-38),n,font=F,fill='white');T.paste(c,(i%cot*C,i//cot*C))
    T.save(G+out)
DO,CAM,VANG,NGOC=(150,30,14),(235,105,22),(255,215,120),(63,224,192)
def an(i,c):
    x,y=256,240
    if i<3:
        if i: c=quang(c,x,y,120+30*i,(120,50,10) if i==1 else (220,90,20),26)
        d=ImageDraw.Draw(c)
        if i==2: lua(d,x,y,140,205,14,DO);lua(d,x,y,136,176,14,CAM,.2)
        E(d,x,y,138,138,[(150,92,48),(205,125,55),(255,190,90)][i]);E(d,x,y,122,122,(34,18,12));chan(d,x,y+4,1.55,[(160,98,50),(245,140,45),(255,232,170)][i],[(200,140,80),(255,190,90),(255,255,235)][i])
    elif i<6:
        if i==3:
            d=ImageDraw.Draw(c)
            for k in range(4):
                a=math.pi/4+k*math.pi/2;P(d,[(x+200*math.cos(a)-14*math.sin(a),y+200*math.sin(a)+14*math.cos(a)),(x+60*math.cos(a),y+60*math.sin(a)),(x+200*math.cos(a)+14*math.sin(a),y+200*math.sin(a)-14*math.cos(a))],CAM)
            c=quang(c,x,y,70,(255,150,50),18);chan(ImageDraw.Draw(c),x,y,.75,(255,250,225),(255,255,255))
        if i==4:
            c=quang(c,x,y,150,(230,90,20),30);d=ImageDraw.Draw(c);lua(d,x,y,70,215,11,DO);lua(d,x,y,60,180,11,CAM,.12);lua(d,x,y,45,130,11,VANG,.2);chan(d,x,y,1.25,(255,252,235),(255,255,255))
        if i==5:
            d=ImageDraw.Draw(c)
            for k in range(14): a=k*2.4;r=120+(k*37)%90;q=(x+r*math.cos(a),y+r*math.sin(a));P(d,[(q[0]-10*math.sin(a),q[1]+10*math.cos(a)),(q[0]+34*math.cos(a),q[1]+34*math.sin(a)),(q[0]+10*math.sin(a),q[1]-10*math.cos(a))],CAM if k%5 else NGOC)
            chan(d,x,y,1.4,(70,28,10),(90,40,14))
    else:
        k=i-6;d=ImageDraw.Draw(c)
        for j in range(3):
            ox=(j-1)*74;L=[.55,1,1][k];w=[8,24,8][k];x0,y0=x-95+ox,y-150+abs(j-1)*22;x1,y1=x0+190*L,y0+300*L
            for ww,m in([(w*1.9,DO),(w*1.2,CAM),(w*.55,(255,245,205))] if k<2 else [(w*1.4,DO),(w*.7,CAM)]):
                mx,my=(x0+x1)/2+26,(y0+y1)/2-16;nx,ny=.845*ww,-.53*ww
                if k<2:P(d,[(x0,y0),(mx+nx,my+ny),(x1,y1),(mx-nx,my-ny)],m)
                else:
                    for u in(.12,.42,.72): a,b=x0+(x1-x0)*u,y0+(y1-y0)*u;P(d,[(a,b),(a+18+nx,b+26+ny),(a+40,b+64),(a+18-nx,b+26-ny)],m)
            if k==1:P(d,[(x1-30,y1-70),(x1+10,y1-16),(x1-6,y1-14)],NGOC)
        if k==1:c=quang(c,x,y,60,(110,45,10),50)
    return c
o(['1 ẤN TẦNG 1: đồng mờ','2 ẤN TẦNG 2: sáng cam','3 ẤN TẦNG 3: rực cháy, sắp nổ','4 NỔ a: co vào tâm','5 NỔ b: bung, dấu chân trắng rực','6 NỔ c: tàn lửa','7 VUỐT a: rạch xuống','8 VUỐT b: ba vệt sáng nhất','9 VUỐT c: đứt đoạn, tan'],an,3,3,'55_SO_DO_AN_VUOT.png')
t=open(R+'game/view/hero_pm_data.js').read();D=json.loads(t[t.index('PM8_DATA=')+9:t.rindex(';')]);A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA')
def mat(d,x,y,k,al):   # mặt hổ chính diện
    q=lambda m:tuple(int(v*al) for v in m)
    lua(d,x,y,118*k,185*k,15,q(DO),.1);lua(d,x,y,112*k,150*k,15,q(CAM),.25)
    for s in(-1,1): E(d,x+s*78*k,y-88*k,30*k,30*k,q(CAM));E(d,x+s*78*k,y-88*k,15*k,15*k,q(DO))
    E(d,x,y,112*k,108*k,q((250,150,50)))
    for s in(-1,1):
        P(d,[(x+s*22*k,y-22*k),(x+s*82*k,y-56*k),(x+s*70*k,y-14*k)],q((60,15,5)));P(d,[(x+s*32*k,y-24*k),(x+s*74*k,y-46*k),(x+s*64*k,y-20*k)],q((255,255,240)))
        for j in range(3): P(d,[(x+s*110*k,y+(-20+j*26)*k),(x+s*66*k,y+(-8+j*22)*k),(x+s*108*k,y+(-8+j*26)*k)],q((60,15,5)))
    P(d,[(x-9*k,y-100*k),(x+9*k,y-100*k),(x,y-48*k)],q((60,15,5)));P(d,[(x-20*k,y+2*k),(x+20*k,y+2*k),(x,y+20*k)],q((60,15,5)))
    E(d,x,y+62*k,52*k,44*k,q((50,8,4)))
    for s in(-1,1): P(d,[(x+s*36*k,y+28*k),(x+s*18*k,y+28*k),(x+s*25*k,y+66*k)],q((255,255,240)));P(d,[(x+s*32*k,y+98*k),(x+s*17*k,y+100*k),(x+s*24*k,y+72*k)],q((255,255,240)))
def hong(i,c):
    ax,ay=256,436;d=ImageDraw.Draw(c)
    if i<3:
        k=[.55,.82,.86][i];al=[.55,1,.38][i];mat(d,ax,ay-[250,272,278][i],k,al)
    else:
        ay=380;u=[(90,34),(160,30),(212,14)][i-3]
        for j,(m,w) in enumerate(((DO,u[1]),(CAM,u[1]*.6),(VANG,u[1]*.25))):
            n=28;p=[]
            for q in range(n*2): a=math.pi*q/n;r=u[0]+(w if q%2 else w*.25);p.append((ax+r*math.cos(a),ay-20+r*.55*math.sin(a)))
            for q in range(n*2-1,-1,-1): a=math.pi*q/n;r=u[0]-w*.35;p.append((ax+r*math.cos(a),ay-20+r*.55*math.sin(a)))
            P(d,p,m)
        E(d,ax,ay-20,u[0]*.86,u[0]*.86*.55,NGOC,3)
    f=D['an']['idle']['f'][0];r=D['f'][f];s=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]));s=s.resize((int(s.width*.95*S),int(s.height*.95*S)),Image.LANCZOS);c.paste(s,(int((ax+r[4]*.95)*S),int((ay+r[5]*.95)*S)),s);return c
o(['1 MẶT HỔ hiện sau lưng, còn mờ','2 GẦM: rõ nhất, há hết miệng','3 MẶT HỔ tan thành lửa','4 VÒNG CHẤN bật quanh chân','5 VÒNG CHẤN lan rộng','6 VÒNG CHẤN mảnh dần, tan'],hong,3,2,'56_SO_DO_HO_HONG.png')
