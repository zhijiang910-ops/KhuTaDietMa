"""Ghép khung của preview.py thành MP4. video.py <cũ> <mới> <nền game> <thư mục ra>"""
import sys,os,json,subprocess
from PIL import Image,ImageDraw,ImageFont
cu,moi,nen,ra=sys.argv[1:5];os.makedirs(ra,exist_ok=True);F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',n)
def enc(name,size):return subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','%dx%d'%size,'-r','30','-i','-','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',f'{ra}/{name}.mp4'],stdin=subprocess.PIPE)
T={'idle':'Idle','run_start':'Run Start','run_loop':'Run','run_stop':'Run Stop','hit':'Hit','death':'Death','punch':'Punch','kick':'Kick'}
mc,mm=json.load(open(cu+'/m.json')),json.load(open(moi+'/m.json'));ck={}
def im(p):
    if p not in ck:ck[p]=Image.open(p).convert('RGBA')
    return ck[p]
if 'sosanh' in sys.argv[5]:
    v=enc('so_sanh_cu_moi',(1280,500))
    for id,t in T.items():
        n=mm[id];lap=id in('idle','run_loop');seq=[(i%n,'1×') for i in range(n*({'idle':1,'run_loop':4}.get(id,2)))] if lap else ([(i,'1×') for i in range(n)]+[(n-1,'1×')]*9)*2
        seq+=[(i//2,'0.5×') for i in range(2*n*({'run_loop':2}.get(id,1)))]+([] if lap else [(n-1,'0.5×')]*9)
        for i,sp in seq:
            o=Image.new('RGB',(1280,500),(148,178,160));d=ImageDraw.Draw(o);d.rectangle((0,454,1280,500),fill=(104,122,108))
            for k,(p,m,l) in enumerate([(cu,mc,'TRƯỚC'),(moi,mm,'SAU')]):
                if id in m:
                    a=im(f'{p}/{id}_{min(i,m[id]-1):03}.png');o.paste(a,(k*640,46),a)
                else:d.text((k*640+190,240),'(chưa có động tác này)',fill=(60,70,64),font=F(20))
                d.text((k*640+16,12),l,fill=(20,24,22),font=F(22))
            d.line((640,0,640,500),fill=(70,84,74),width=2);d.text((470,12),t+'  '+sp,fill=(20,24,22),font=F(22));v.stdin.write(o.tobytes())
    v.stdin.close();v.wait()
if 'game' in sys.argv[5]:
    N=Image.open(nen).convert('RGB');v=enc('trong_game',(1280,720));m=mm['chuoi'];s=105/360  # nhân vật cao 105 px như trong game
    big=N.resize((int(N.width*1.0),N.height))
    for i,(x,t) in enumerate(zip(m['x'],m['ten'])):
        a=im(f'{moi}/chuoi_{i:03}.png');b=a.resize((int(640*s),int(420*s)),Image.LANCZOS);o=big.copy();fx=690+x*.5*s;fy=740;d=ImageDraw.Draw(o,'RGBA')
        e=Image.new('RGBA',(o.width*3,240),(0,0,0,0))
        for q in m['bong'][i]:
            l=Image.new('RGBA',e.size,(0,0,0,0));k=.5*s*3;X=fx*3+(q[0]-215)*k;ImageDraw.Draw(l).ellipse((X-q[1]*k,120-q[2]*k,X+q[1]*k,120+q[2]*k),fill=(8,6,10,int(255*min(1,q[3]*1.45))));e.alpha_composite(l)
        e=e.resize((o.width,80),Image.LANCZOS);o.paste(e,(0,int(fy)-41),e);o.paste(b,(int(round(fx-(300+107)*s)),int(round(fy-(45+365)*s))),b)
        w=640;L=o.crop((int(min(max(0,fx-320),N.width-w)),200+0,int(min(max(0,fx-320),N.width-w))+w,560)).resize((1280,720),Image.LANCZOS) if False else o.crop((int(fx-320),470,int(fx+320),830)).resize((1280,720),Image.LANCZOS)
        d=ImageDraw.Draw(L);d.text((20,16),T[t],fill=(240,236,220),font=F(28),stroke_width=2,stroke_fill=(0,0,0));v.stdin.write(L.tobytes())
    v.stdin.close();v.wait()
