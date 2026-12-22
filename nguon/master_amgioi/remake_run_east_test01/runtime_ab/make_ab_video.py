import json,numpy as np,os
from PIL import Image,ImageDraw,ImageFont
RS=120/195;V=210;dev=2.0;WW,WH=1600,1200
A=json.load(open('game/assets_v2/huyen_mac_v318/anim.json'));at=Image.open('game/assets_v2/huyen_mac_v318/atlas.webp').convert('RGBA')
Bs=Image.open('game/dev/run_ab/B_run.png').convert('RGBA')
bg=Image.open('game/dev/run_ab/bg.webp').convert('RGB').resize((int(WW*dev),int(WH*dev)),Image.NEAREST)
tw=round(256*RS*dev);cache={}
def sp(src,sx,sy,key):
    if key not in cache: cache[key]=src.crop((sx,sy,sx+256,sy+256)).resize((tw,tw),Image.NEAREST)
    return cache[key]
def aidx(k,ms):
    a=A['anims'][k];T=sum(f['d'] for f in a);t=ms%T
    for f in a:
        if t<f['d']: return f['i']
        t-=f['d']
def fr(side,state,ms):
    if side=='A' or state=='idle':
        i=aidx('run' if state=='run' else 'idle',ms);c=A['cols'];return sp(at,(i%c)*256,(i//c)*256,'A%d'%i)
    i=int(ms//90)%8;return sp(Bs,i*256,0,'B%d'%i)
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18)
PW,PH=640,440;rx=round(129*RS*dev);ry=round(235*RS*dev)
def panel(side,x,state,t0,clock):
    camX=round(x*dev-PW/2);camY=round(930*dev-PH*.62)
    im=bg.crop((camX,camY,camX+PW,camY+PH)).copy();d=ImageDraw.Draw(im)
    gy=round(930*dev-camY)
    for wx in range(0,WW+1,40):
        X=round(wx*dev)-camX
        if 0<=X<PW: d.rectangle((X,gy+2,X+1,gy+2+(14 if wx%200==0 else 6)),fill=(255,208,120))
    d.line((0,gy+1,PW,gy+1),fill=(255,208,120))
    f=fr(side,state,clock-t0);im.paste(f,(round(x*dev-camX)-rx,gy-ry),f)
    d.rectangle((0,0,PW,28),fill=(0,0,0));d.text((8,3),'A · Gemini (6f/720 ms)' if side=='A' else 'B · PixelLab TEST01 (8f/720 ms)',font=font,fill=(255,208,120))
    return im
out='/tmp/claude-0/s/576463594007/scratchpad/ab/vf';os.makedirs(out,exist_ok=True)
for f in os.listdir(out): os.remove(out+'/'+f)
x=300.;clock=0;state='idle';t0=0;N=60*5
for n in range(N):
    clock=n*1000/60;s='run' if 1000<=clock<4000 else 'idle'
    if s!=state: state=s;t0=clock
    if state=='run': x+=V/60
    im=Image.new('RGB',(1280,440));im.paste(panel('A',x,state,t0,clock),(0,0));im.paste(panel('B',x,state,t0,clock),(640,0))
    ImageDraw.Draw(im).rectangle((638,0,641,440),fill=(255,208,120));im.save('%s/%04d.png'%(out,n))
