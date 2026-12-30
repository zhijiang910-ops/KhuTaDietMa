"""Dựng khung preview. preview.py <thư mục vo-sinh> <thư mục ra> : mỗi clip 30 fps + chuỗi nối liền (một Hero chạy suốt, lò xo không đặt lại)."""
import sys,os,http.server,threading,functools,base64,json
from playwright.sync_api import sync_playwright
src,out=map(os.path.abspath,sys.argv[1:3]);os.makedirs(out,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=src));threading.Thread(target=s.serve_forever,daemon=True).start()
JS="""(seq)=>{c.width=640;c.height=420;const o={};const sh=f=>{R(f.M,f.on,.5,300,45);return c.toDataURL()};
if(!seq){for(const id in CLIPS)o[id]=bakeClip(id,30).F.map(sh);return o}
let P0=null;const khit={run_loop:1,idle:1};const h=new Hero(),dt=1/240,F=[],X=[],N=[],S=[],BO=[];let x=0,k=0,t0=0,last=null,g=0;h.step(CLIPS.idle.f(0),0);for(let i=0;i<480;i++)h.step(CLIPS.idle.f((i/240)%CLIPS.idle.T),dt);
for(const [id,T] of seq){if(!CLIPS[id])continue;P0=window.cuoi||CLIPS.idle.f(480/240%CLIPS.idle.T);const C=CLIPS[id],n=Math.round((T||C.T)/dt);for(let i=0;i<n;i++){const u=(i+1)*dt,t=C.loop?u%C.T:Math.min(u,C.T);const v=u>C.T&&!C.loop?0:C.v(t);let P=C.f(t);if(P0&&!(khit[id]&&N[N.length-1]!==undefined&&window.truoc!=='idle')&&u<.1)P=mix(P0,P,ease(u/.1));h.step(P,dt,v);window.cuoi=P;x+=v*dt;if(k++%8==0){F.push(sh(h.snap()));X.push(x);N.push(id);BO.push(contactShadow(h.M))}
 const M=h.M.map(m=>m.slice());if(last){let j=0;BONES.forEach((b,q)=>{j=Math.max(j,Math.hypot(M[q][4]+M[q][0]*b.x+M[q][2]*b.y-last[q][0],M[q][5]+M[q][1]*b.x+M[q][3]*b.y-last[q][1]))});if(i==0)S.push([id,+j.toFixed(2)])}last=BONES.map((b,q)=>[M[q][4]+M[q][0]*b.x+M[q][2]*b.y,M[q][5]+M[q][1]*b.x+M[q][3]*b.y])}}
return {F,X,N,S,BO}}"""
SEQ=[['idle',1.2],['run_start',0],['run_loop',1.62],['run_stop',0],['idle',.5],['punch',0],['kick',0],['punch',0],['idle',.3],['hit',0],['idle',.4],['death',1.9]]
def sv(l,pre):
    for i,u in enumerate(l):open(f'{out}/{pre}_{i:03}.png','wb').write(base64.b64decode(u.split(',')[1]))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.goto(f'http://127.0.0.1:{s.server_port}/strip.html');g.wait_for_function('window.ok')
    m={}
    for id,l in g.evaluate(JS,None).items():sv(l,id);m[id]=len(l)
    r=g.evaluate(JS,SEQ);sv(r['F'],'chuoi');m['chuoi']={'x':r['X'],'bong':r['BO'],'ten':r['N'],'nhay_px':r['S']};json.dump(m,open(out+'/m.json','w'));print(src,r['S']);b.close()
