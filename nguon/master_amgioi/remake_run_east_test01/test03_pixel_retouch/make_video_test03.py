import os,sys
from PIL import Image,ImageDraw,ImageFont
RS=120/195;V=210;dev=2.0;WW,WH=1600,1200
R='nguon/master_amgioi/remake_run_east_test01/'
S1=Image.open(R+'huyen_mac_run_east_test01_spritesheet_2048x256.png').convert('RGBA')
S3=Image.open(R+'test03_pixel_retouch/huyen_mac_run_east_test03_spritesheet_2048x256.png').convert('RGBA')
bg=Image.open('game/dev/run_ab/bg.webp').convert('RGB').resize((int(WW*dev),int(WH*dev)),Image.NEAREST)
tw=round(256*RS*dev);cache={}
def sp(n,S,i):
    k=(n,i)
    if k not in cache: cache[k]=S.crop((i*256,0,i*256+256,256)).resize((tw,tw),Image.NEAREST)
    return cache[k]
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',17)
PW,PH=640,440;rx=round(129*RS*dev);ry=round(235*RS*dev)
out=sys.argv[1];os.makedirs(out,exist_ok=True)
for f in os.listdir(out):os.remove(out+'/'+f)
x=300.
for n in range(60*4):
    clock=n*1000/60;x+=V/60;im=Image.new('RGB',(1280,440))
    for k,(lab,S,nm) in enumerate((('TEST01 (720 ms)',S1,'a'),('TEST03 retouch (720 ms)',S3,'b'))):
        camX=round(x*dev-PW/2);camY=round(930*dev-PH*.62)
        p=bg.crop((camX,camY,camX+PW,camY+PH)).copy();d=ImageDraw.Draw(p);gy=round(930*dev-camY)
        for wx in range(0,WW+1,20):
            X=round(wx*dev)-camX
            if 0<=X<PW:d.rectangle((X,gy+2,X+1,gy+2+(16 if wx%100==0 else 7)),fill=(255,208,120))
        d.line((0,gy+1,PW,gy+1),fill=(255,208,120))
        f=sp(nm,S,int(clock//90)%8);p.paste(f,(round(x*dev-camX)-rx,gy-ry),f)
        d.rectangle((0,0,PW,28),fill=(0,0,0));d.text((6,4),lab,font=font,fill=(255,208,120));im.paste(p,(k*640,0))
    im.save('%s/%04d.png'%(out,n))
