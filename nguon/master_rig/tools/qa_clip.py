"""Đo chuyển động mọi clip ở 120 Hz bằng chính engine: trượt chân, lún đất, giật, khựng, mối lặp, mối nối start->loop->stop, đỉnh tốc độ đòn."""
import os,sys,http.server,threading,functools,json
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=os.environ.get('VS',R+'/vo-sinh')));threading.Thread(target=s.serve_forever,daemon=True).start()
JS=r"""()=>{
const P={ngon:['armA2',86,512],tayB:['armB2',344,512],muiA:['ftA',195,728],gotA:['ftA',118,728],muiB:['ftB',345,728],gotB:['ftB',262,728],hong:['hip',215,500],dau:['head',222,130]},o={};
const pt=(f,k)=>ap(f.M[BI[P[k][0]]],P[k][1],P[k][2]);
for(const id in CLIPS){const c=CLIPS[id],b=bakeClip(id,120),F=b.F,n=F.length,dt=c.T/b.n,T={};for(const k in P)T[k]=F.map(f=>pt(f,k));
 let X=[0];for(let i=1;i<n;i++)X.push(X[i-1]+(c.v(i*dt)+c.v((i-1)*dt))/2*dt);
 let sw='',sl=0,lun=0,ho=0;for(const s of ['A','B']){for(const e of ['mui','got']){let r=null;for(let i=0;i<n;i++){const q=T[e+s][i];lun=Math.max(lun,q[1]-731);if(Math.abs(q[1]-728)<1.6&&Math.abs((BI.root===undefined?0:F[i].loc[BI.root].r))<.01){const w=q[0]+X[i];if(r===null)r=[w,w];r=[Math.min(r[0],w),Math.max(r[1],w)];if(r[1]-r[0]>sl){sl=r[1]-r[0];sw=e+s+'@'+(i*dt).toFixed(2)}}else r=null}}
  for(const f of F){const l=f.loc[BI['ft'+s]];ho=Math.max(ho,Math.hypot(l.x,l.y))}}
 let y=-1e9,ai='';for(const f of F)for(const l of L){if(!vis(l.n,f.on))continue;const q=skin(l,f.M,l.pos);for(let k=1;k<q.length;k+=2)if(q[k]>y){y=q[k];ai=l.n}}
 const V=k=>T[k].slice(1).map((q,i)=>Math.hypot(q[0]-T[k][i][0],q[1]-T[k][i][1])/dt),ks=['ngon','tayB','muiA','muiB','hong','dau'],vs=ks.map(V);
 let st=0,cur=0;for(let i=0;i<vs[0].length;i++){if(Math.max(...vs.map(v=>v[i]))<25){cur+=dt;st=Math.max(st,cur)}else cur=0}
 let jk=0,jj='';ks.forEach((k,j)=>{for(let i=1;i<vs[j].length;i++){const a=[T[k][i+1][0]-2*T[k][i][0]+T[k][i-1][0],T[k][i+1][1]-2*T[k][i][1]+T[k][i-1][1]],g=Math.hypot(...a);if(g>jk){jk=g;jj=k+'@'+(i*dt).toFixed(3)}}});
 o[id]={truot:+sl.toFixed(1)+' '+sw,lun:+lun.toFixed(1),co_chan_ho:+ho.toFixed(1),day_luoi:+(y-731).toFixed(0)+' '+ai,khung_im:+st.toFixed(3),gia_toc_px:+jk.toFixed(1)+' '+jj};
 if(c.loop){const a=k=>Math.hypot(T[k][0][0]-(2*T[k][n-1][0]-T[k][n-2][0]),T[k][0][1]-(2*T[k][n-1][1]-T[k][n-2][1]));o[id].moi_lap=+Math.max(...Object.keys(P).map(a)).toFixed(2)}
 if(c.hit){const k=id==='punch'?'ngon':'muiA',v=V(k),m=v.indexOf(Math.max(...v));o[id].dinh_toc=Math.round(v[m])+'px/s@'+(m*dt).toFixed(3);o[id].khi_trung=Math.round(v[Math.round(c.hit[0]/dt)-1]);o[id].tam=Math.round(Math.max(...T[k].map(q=>q[0]))-T[k][0][0])}}
const J=(a,ia,b)=>{if(!CLIPS[a]||!CLIPS[b])return null;const A=bakeClip(a,120).F,B=bakeClip(b,120).F,u=A[A.length-1-ia],w=B[0];return +Math.max(...Object.keys(P).map(k=>Math.hypot(pt(u,k)[0]-pt(w,k)[0],pt(u,k)[1]-pt(w,k)[1]))).toFixed(1)};
o.noi={'idle>start':J('idle',0,'run_start'),'start>loop':J('run_start',0,'run_loop'),'stop>idle':J('run_stop',0,'idle'),'punch>idle':J('punch',0,'idle'),'kick>idle':J('kick',0,'idle'),'hit>idle':J('hit',0,'idle'),'idle>death':J('idle',0,'death')};return o}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto(f'http://127.0.0.1:{s.server_port}/strip.html');g.wait_for_function('window.ok',timeout=20000);o=g.evaluate(JS);b.close()
os.makedirs(R+'/out',exist_ok=True);json.dump(o,open(os.environ.get('RA',R+'/out/qa_clip.json'),'w'),indent=1,ensure_ascii=False)
for k,v in o.items():print(k,v)
