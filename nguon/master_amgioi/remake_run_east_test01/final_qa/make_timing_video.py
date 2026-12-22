import numpy as np,os,sys
from PIL import Image,ImageDraw,ImageFont
RS=120/195;V=210;dev=2.0;WW,WH=1600,1200
Bs=Image.open('game/dev/run_ab/B_run.png').convert('RGBA')
bg=Image.open('game/dev/run_ab/bg.webp').convert('RGB').resize((int(WW*dev),int(WH*dev)),Image.NEAREST)
tw=round(256*RS*dev);cache={}
def sp(i):
    if i not in cache: cache[i]=Bs.crop((i*256,0,i*256+256,256)).resize((tw,tw),Image.NEAREST)
    return cache[i]
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',17)
PW,PH=426,440;rx=round(129*RS*dev);ry=round(235*RS*dev)
TS=[('A · 600 ms (75 ms/khung)',75),('B · 640 ms (80 ms/khung)',80),('C · 720 ms (90 ms/khung)',90)]
out=sys.argv[1];os.makedirs(out,exist_ok=True)
for f in os.listdir(out): os.remove(out+'/'+f)
x=300.
for n in range(60*4):
    clock=n*1000/60;x+=V/60
    im=Image.new('RGB',(1280,440))
    for k,(lab,ms) in enumerate(TS):
        camX=round(x*dev-PW/2);camY=round(930*dev-PH*.62)
        p=bg.crop((camX,camY,camX+PW,camY+PH)).copy();d=ImageDraw.Draw(p);gy=round(930*dev-camY)
        for wx in range(0,WW+1,20):
            X=round(wx*dev)-camX
            if 0<=X<PW: d.rectangle((X,gy+2,X+1,gy+2+(16 if wx%100==0 else 7)),fill=(255,208,120))
        d.line((0,gy+1,PW,gy+1),fill=(255,208,120))
        f=sp(int(clock//ms)%8);p.paste(f,(round(x*dev-camX)-rx,gy-ry),f)
        d.rectangle((0,0,PW,28),fill=(0,0,0));d.text((6,4),lab,font=font,fill=(255,208,120))
        im.paste(p,(k*(PW+1),0))
    im.save('%s/%04d.png'%(out,n))
