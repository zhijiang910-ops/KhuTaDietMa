# 93: sơ đồ A B C lửa mới; 94: sơ đồ đuôi lửa xoắn đỏ xanh của cú cuối F (nối nắm đấm với hổ)
import os,json
from PIL import Image,ImageDraw,ImageFont,ImageChops
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';G=R+'nguon/phuc_ma_v8/goi_gpt/';P=R+'game/assets_v2/phuc_ma/'
t=open(R+'game/view/hero_pm_data.js').read();D=json.loads(t[t.index('PM8_DATA=')+9:t.rindex(';')]);A=Image.open(P+'atlas.webp').convert('RGBA');F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
def nv(c,an,i,x,y,k):
    r=D['f'][D['an'][an]['f'][i]];im=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3])).resize((round(r[2]*k),round(r[3]*k)),Image.LANCZOS);c.paste(im,(round(x+r[4]*k),round(y+r[5]*k)),im);return x+r[6]*k,y+r[7]*k
def hinh(c,im,x,y,w,goc=0,fy=0):
    im=im.resize((round(w),round(im.height*w/im.width)),Image.LANCZOS)
    if fy:im=im.transpose(Image.FLIP_TOP_BOTTOM)
    if goc:im=im.rotate(goc,Image.BICUBIC,expand=True)
    c.paste(im,(round(x-im.width/2),round(y-im.height/2)),im)
q=Image.open(P+'vfx_f_quyen.webp').convert('RGBA');ab=Image.open(P+'vfx_abc_don.webp').convert('RGBA');lua=q.crop((440,0,880,340));B=lua.getbbox();lua=lua.crop(B)
C=512;o=Image.new('RGB',(C*3,C*3),(0,0,0));d=ImageDraw.Draw(o)
T=[['A1 vươn: vệt lửa mảnh dọc tay','A2 chạm: mũi lửa nhọn đâm tới','A3 tan'],['B1 vươn: nửa vành lửa nhỏ','B2 chạm: vành lửa cong + gai ngắn','B3 tan'],['C1 vung: vệt lửa theo bàn chân','C2 chạm: vành lửa to, đuôi xanh','C3 tan']]
for j,(an,i) in enumerate((('punch_left',1),('punch_right',1),('kick',1))):
    for n in range(3):
        c=Image.new('RGB',(C,C));fx,fy=nv(c,an,i,190,430,1.35)
        if j==0:
            w=(110,190,0)[n]
            if w:hinh(c,lua,fx-w*.5+(8 if n==0 else 60),fy,w)
            else:hinh(c,ab.crop((600,0,900,310)),fx+20,fy,150)
        else:hinh(c,ab.crop((n*300,j*310,n*300+300,j*310+310)),fx-(0 if n==2 else 34)*1.0,fy,(200,210)[j-1])
        nv(c,an,i,190,430,1.35);o.paste(c,(n*C,j*C));d.rectangle([n*C,j*C,n*C+C-1,j*C+C-1],outline=(90,90,95),width=2);d.text((n*C+12,j*C+C-42),T[j][n],font=F,fill='white')
o.save(G+'93_SO_DO_ABC_LUA.png')
ho=Image.open(P+'vfx_f_ho.webp').convert('RGBA');xa=Image.open(P+'vfx_xa_than.webp').convert('RGBA')
s=[xa.crop((80,k*240,160,k*240+240)) for k in range(3)]
def day(w,h):   # đuôi xoắn tạm: ghép 3 dải lửa đỏ xanh nằm ngang
    m=Image.new('RGBA',(w,h));n=max(2,round(w/110))
    for k in range(n):
        im=s[k%3].rotate(90,expand=True);im=im.crop(im.getbbox()).resize((round(w/n*1.35),h),Image.LANCZOS)
        if k%2:im=im.transpose(Image.FLIP_TOP_BOTTOM)
        l=Image.new('RGBA',(w,h));l.paste(im,(round(k*w/n-w/n*.17),0));m=Image.alpha_composite(m,l)
    return m
# 94: chủ game: dải lửa quấn như dải lụa quanh cự kiếm X Mao Sơn, NGẮN vì là cận chiến
import math
def quan(w,r0,r1,vong,ph=0,truoc=None):
    # 2 dải lửa quấn trục ngang, bán kính r0 (gốc trái) -> r1 (phải); truoc=True chỉ nửa trước, False chỉ nửa sau
    K=3;h=int(r1*2+40);l=Image.new('RGBA',(int(w+40)*K,h*K));d=ImageDraw.Draw(l)
    for cot,a0 in (((214,52,24),0),((52,196,170),math.pi)):
        for vien,q in ((tuple(v//3 for v in cot),1.5),(cot,1),(tuple(min(255,v+90) for v in cot),.4)):
            for k in range(700):
                u=k/699;a=a0+ph+u*vong*2*math.pi;z=math.cos(a)>=0
                if truoc is not None and z!=truoc:continue
                r=r0+(r1-r0)*u;b=(1.5+7*math.sin(math.pi*min(1,u*1.05))**.7)*(1 if z else .65)*q
                x=(20+u*w)*K;y=(h/2+math.sin(a)*r)*K;b*=K*.75
                d.ellipse([x-b,y-b,x+b,y+b],fill=vien+(255 if z else 170,))
    return l.resize((l.width//K,l.height//K),Image.LANCZOS)
W,H=1000,500;o=Image.new('RGB',(W*2,H*2));N=['1 BẬT: hai dải lửa quấn quanh cẳng tay và nắm đấm','2 GẦM: hổ sát nắm đấm, dải lửa quấn tay tới gáy hổ','3 LAO: dải lửa tuột khỏi tay, quấn sau gáy hổ, vẫn ngắn','4 TAN: dải lửa đứt thành vài sợi cong']
for i in range(4):
    c=Image.new('RGB',(W,H));fx,fy=nv(c,'vansuc',2 if i==0 else 3,215,410,1.5)
    x0,w,r0,r1,v=((-105,150,16,30,1.6),(-105,205,14,46,2),(40,150,8,46,1.6),(0,0,0,0,0))[i];hx=fx+(95,185,300,420)[i];hw=(210,330,330,330)[i]
    if w:q=quan(w,r0,r1,v,i,None);yy=int(fy-q.height/2)
    hinh(c,ho.crop(((0,400,800,1200)[i],250,(0,400,800,1200)[i]+400,500)),hx,fy-8,hw)
    if w:
        q=quan(w,r0,r1,v,i,True);c.paste(q,(int(fx+x0),yy),q)
    else:
        for k in range(3):q=quan(60,3,9,.5,k*2);c.paste(q,(int(fx+170+k*50),int(fy-45+k*25)),q)
    o.paste(c,(i%2*W,i//2*H));d=ImageDraw.Draw(o);d.rectangle([i%2*W,i//2*H,i%2*W+W-1,i//2*H+H-1],outline=(90,90,95),width=2);d.text((i%2*W+12,i//2*H+H-42),N[i],font=F,fill='white')
o.save(G+'94_SO_DO_DUOI_XOAN_F.png')
ck=Image.open(R+'game/assets/vfx/ms_colossal.webp').convert('RGBA').resize((1200,600),Image.LANCZOS);b=Image.new('RGB',ck.size,(0,0,0));b.paste(ck,(0,0),ck);b.save(G+'95_MAU_DAI_QUAN_X.png')
