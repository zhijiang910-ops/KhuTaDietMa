"""Soi mắt: xem.py <ra.png> <cỡ> <dáng|clip:giây> ... Chế độ thêm: --luoi vẽ lưới, --xuong vẽ khớp."""
import sys,os,http.server,threading,functools,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=os.environ.get('VS',R+'/vo-sinh')));threading.Thread(target=s.serve_forever,daemon=True).start()
a=[x for x in sys.argv[1:] if x[:2]!='--'];out,z,L=a[0],float(a[1]),a[2:]
JS="""([n,z,W,Hh])=>{let f;if(n.includes(':')){const [i,t]=n.split(':'),b=bakeClip(i,120);f=b.F[Math.round(t*b.fps)]}else{const h=new Hero(),q={...BASE,...POSES[n]};h.step(q,0);for(let i=0;i<480;i++)h.step(q,1/240);f=h.snap()}
c.width=W*z;c.height=Hh*z;const lie=/^nga$|^death/.test(n);R(f.M,f.on,z,(lie?470:190)*z,60*z);return c.toDataURL()}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto(f'http://127.0.0.1:{s.server_port}/strip.html');g.wait_for_function('window.ok')
    if L==['tat_ca']:L=g.evaluate('Object.keys(POSES)')
    W,Hh=800,820;I=[(n,Image.open(io.BytesIO(base64.b64decode(g.evaluate(JS,[n,z,W,Hh]).split(',')[1]))).convert('RGBA')) for n in L];b.close()
c=max(1,min(len(I),int(2100/(W*z))));w,h=I[0][1].size;S=Image.new('RGB',(c*w,h*-(-len(I)//c)),'#9fc3a8');d=ImageDraw.Draw(S)
for k,(n,m) in enumerate(I):S.paste(m,(k%c*w,k//c*h),m);d.text((k%c*w+4,k//c*h+3),n,fill='black',font_size=14)
S.save(out)
