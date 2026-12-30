"""Hình soi rig: out/master_rig/luoi_trong_so.png (lưới + màu trọng số từng lớp), stress_test.mp4 (thư viện dáng, có đủ dáng trung gian)."""
import os,sys,http.server,threading,functools,base64,io,subprocess,colorsys,json
from concurrent.futures import ProcessPoolExecutor as PE
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
import numpy as np
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=R+'/out/master_rig';os.makedirs(O,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def mo(p):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=R+'/vo-sinh'));threading.Thread(target=s.serve_forever,daemon=True).start();b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.goto(f'http://127.0.0.1:{s.server_port}/strip.html');g.wait_for_function('window.ok');return b,g
def dung(a):
    k,n=a
    with sync_playwright() as p:
        b,g=mo(p);N=g.evaluate('Object.keys(POSES)');out=[]
        for i in range(k,len(N),n):
            r=g.evaluate("""([n])=>{const g={...BASE,...POSES[n]},A={...BASE,side:g.side},h=new Hero(),o=[];c.width=640;c.height=560;h.step(A,0);const E=x=>x<0?0:x>1?1:x*x*(3-2*x);
            for(let i=0;i<39;i++){const u=i/30,w=u<.45?E(u/.45):u<.8?1:1-E((u-.8)/.45),P={};for(const k in g)P[k]=typeof g[k]==='number'&&!['side','eye','shout'].includes(k)?A[k]+(g[k]-A[k])*w:w>.5?g[k]:A[k];P.side=g.side;const Q=onGround(P);for(let j=0;j<8;j++)h.step(Q,1/240);const f=h.snap();R(f.M,f.on,.62,/^nga/.test(n)?380:170,70);o.push(c.toDataURL())}return o}""",[N[i]])
            for j,u in enumerate(r):
                m=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');q=Image.new('RGBA',m.size,'#9fc3a8');d=ImageDraw.Draw(q);d.line([(0,523),(640,523)],fill='#567');q.alpha_composite(m);ImageDraw.Draw(q).text((12,8),f"{i+1}/{len(N)}  {N[i].replace('_',' ')}",fill='black',font_size=22);q.convert('RGB').save(f'{O}/f/{i*39+j:05}.png')
        b.close()
if __name__=='__main__':
    import shutil;shutil.rmtree(O+'/f',ignore_errors=True);os.makedirs(O+'/f')
    with PE(4) as e:list(e.map(dung,[(k,4) for k in range(4)]))
    subprocess.run(f"ffmpeg -y -loglevel error -framerate 30 -i {O}/f/%05d.png -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart {O}/stress_test.mp4",shell=True,check=True);shutil.rmtree(O+'/f')
    with sync_playwright() as p:
        b,g=mo(p);D=g.evaluate("()=>({B:BONES.map(b=>[b.id,b.x,b.y,b.tx,b.ty,!!b.help]),L:L.map(l=>({n:l.n,r:l.region,V:l.V,T:l.T,W:l.W}))})");b.close()
    col=[tuple(int(255*c) for c in colorsys.hsv_to_rgb(i*.381966%1,.72,1)) for i in range(len(D['B']))];z=2.2;G=[['torso','head','pony','belt','pelvis'],['armA1','armA2','cuffA'],['armB1','armB2'],['pantA','shinA','footAs'],['pantB','shinB','footB'],['skA','skB','pouch','tail','sash2']]
    T=Image.new('RGB',(3*930,2*1040),'#20242b');dt=ImageDraw.Draw(T)
    for k,gr in enumerate(G):
        Ls=[l for l in D['L'] if l['n'] in gr];V=np.array([v[:2] for l in Ls for v in l['V']]);a,c=V.min(0),V.max(0);z=min(880/(c[0]-a[0]),960/(c[1]-a[1]),4.2);ox,oy=k%3*930+20,k//3*1040+50;f=lambda x,y:(ox+(x-a[0])*z,oy+(y-a[1])*z);dt.text((ox,oy-38),' + '.join(gr),fill='white',font_size=24);used=set()
        for l in Ls:
            C=[]
            for w in l['W']:
                C.append(np.sum([np.array(col[b])*q for b,q in w],0));used|={b for b,q in w if q>.3}
            for i in range(0,len(l['T']),3):
                t=l['T'][i:i+3];dt.polygon([f(*l['V'][j][:2]) for j in t],fill=tuple(int(x) for x in np.mean([C[j] for j in t],0)*.8),outline='#15181d')
        for i in used:
            b=D['B'][i]
            if not b[5]:dt.line([f(b[1],b[2]),f(b[3],b[4])],fill='white',width=4);x,y=f(b[1],b[2]);dt.ellipse([x-6,y-6,x+6,y+6],fill='white',outline='black');dt.text((x+9,y-9),b[0],fill='white',font_size=20,stroke_width=3,stroke_fill='black')
    T.save(O+'/luoi_trong_so.png')
