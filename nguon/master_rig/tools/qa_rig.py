"""REGRESSION QA MASTER RIG. Một lệnh, thoát mã 1 nếu có lỗi.   python3 tools/qa_rig.py [--luu] [--tu_thu]
--luu: ghi kết quả hiện tại làm mốc (chỉ sau khi đã nhìn ảnh). --tu_thu: cố ý làm hỏng rig để chứng minh từng phép kiểm bắt được lỗi.
Kiểm: khớp master | trọng số | trục, chiều dài chi | lưới lật, tự chồng, giãn | bộ phận mất, trùng, rời | rác alpha | lún đất | trượt chân, giật, mối lặp, mối nối (qa_clip.py) | giới hạn khớp.
KHÔNG kiểm được bằng số: che khuất đúng hay sai, giải phẫu, đẹp hay xấu. Phải xem video stress và dải khung."""
import os,sys,json,subprocess,http.server,threading,functools,base64,io,time,concurrent.futures as cf
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));VS=os.environ.get('VS',R+'/vo-sinh');MOC=R+'/tools/qa_moc.json'
N=dict(bong=.999,mau25=.1,trong_so=1e-6,chi=1.5,lat=.06,chong=.06,gian=3.2,vun=60,lo_kim=30,lun=8,truot=3,ti_le=.0501,tay_ao=1.5,noi=1,lap=6) # ngưỡng
MIEN={'truot':{'hit':22}, # trúng đòn: hai chân cố ý bị đẩy miết lùi 20 px. Phanh không còn được miễn
 'lun':{'death':24,'nga':24,'nối→nga':24}, # nằm nhìn 3/4: đầu, tay và tóc phía gần nằm thấp hơn vạch chân 19-23 px (đã xem bằng mắt), là phối cảnh chứ không phải xuyên đất
 'lat':{'nối→chay_cuc_dai_1':.16}} # GIỚI HẠN ĐÃ BIẾT: đi thẳng từ đá vòng sang chạy cực đại làm hông và gối cùng gập hết cỡ, quần gấp nếp ở bẹn. Clip không được đi đường này
LAT_CLIP=.035
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
JS=r"""
window.hong=null;
window.dung=()=>{const F=[],mk=(P,h)=>{h.step(P,1/240);return h.snap()},se=(a,b,k)=>{const q={...a};for(const i in b)q[i]=typeof b[i]==='number'?a[i]+(b[i]-a[i])*k:b[i];return q};
 let pre={...BASE};for(const n in POSES){const g={...BASE,...POSES[n]};for(const [a,t,m] of [[{...BASE,side:g.side},n,6],[{...pre,side:g.side},'nối→'+n,3]]){const h=new Hero();h.step(a,0);for(let i=1;i<=m;i++){const P=onGround(se(a,g,i/m));let f;for(let j=0;j<24;j++)f=mk(P,h);F.push([t+' '+i+'/'+m,f])}}pre=g}
 window.DP=F.length;for(const id in CLIPS){const b=bakeClip(id,60);b.F.forEach((f,i)=>F.push([id+' '+(i*b.T/b.n).toFixed(2),f]))}return window.FF=F};
window.tinh=()=>{const o={W:[],vung:{},n:FF.length,lim:{},chi:[0,''],lop:{}};
 for(const l of L){let mx=0,bad=0;const ok=new Set();const R0=REGIONS[l.region];(R0.joints||[]).forEach(j=>JOINTS[j].id.forEach(q=>ok.add(q)));if(R0.rigid)ok.add(R0.rigid);(R0.chain||[]).forEach(q=>ok.add(q));(R0.drape||[]).forEach(q=>ok.add(q[0]));
  l.V.forEach((v,i)=>{const w=l.W[i];const s=w?w.reduce((a,q)=>a+q[1],0):0;mx=Math.max(mx,Math.abs(s-1));if(!w||!w.length||w.length>4||w.some(q=>q[1]<0||!BONES[q[0]]||!ok.has(BONES[q[0]].id)))bad++});o.W.push([l.n,mx,bad,l.V.length,l.T.length/3])}
 for(const id in CLIPS){const c=CLIPS[id];for(let i=0;i<=120;i++){const P=c.f(c.T*i/120);for(const k in LIMITS)if(k in P){const [a,b]=LIMITS[k],e=Math.max(a-P[k],P[k]-b);if(e>.01)o.lim[id+'.'+k]=Math.max(o.lim[id+'.'+k]||0,+e.toFixed(1))}}}
 return o};
const CHI=[['armA1','armA2'],['armA2','haA'],['armB1','armB2'],['armB2','haB'],['thA','shA'],['thB','shB'],['shA','ftA'],['shB','ftB'],['chest','head'],['hip','chest']];
// ống tay và cẳng tay: cùng một điểm ở dáng gốc thì khi gập phải còn trùng nhau (px)
const CAP=()=>window.CP||(window.CP=[['armA1','armA2'],['cuffA','armA2'],['armB1','armB2']].map(([u,v])=>{const a=L.find(l=>l.n===u),b=L.find(l=>l.n===v),o=[];b.V.forEach((p,i)=>{for(let k=0;k<a.T.length;k+=3){const [A,B,C]=[0,1,2].map(j=>a.V[a.T[k+j]]),D=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]),x=((B[1]-C[1])*(p[0]-C[0])+(C[0]-B[0])*(p[1]-C[1]))/D,y=((C[1]-A[1])*(p[0]-C[0])+(A[0]-C[0])*(p[1]-C[1]))/D;if(x>=0&&y>=0&&x+y<=1){o.push([i,k,x,y]);break}}});return [a,b,o]}));
window.do1=(i)=>{const [t,f]=FF[i],o={t,ti_le:[0,''],tay_ao:[0,''],lat:[0,''],gian:[0,''],chong:[0,''],chi:[0,''],lun:-1e9,on:[]};
 const J=b=>ap(f.M[BI[b]],CB[b].x,CB[b].y);for(const [a,b] of CHI){const p=J(a),q=J(b),d=Math.hypot(p[0]-q[0],p[1]-q[1])-Math.hypot(CB[a].x-CB[b].x,CB[a].y-CB[b].y),lim=/^arm/.test(a)?5:/^sh/.test(a)?5:b==='head'?2:0,e=Math.max(0,Math.abs(d)-lim);if(e>o.chi[0])o.chi=[e,a+'-'+b]}
 for(const b of BONES)if(/^(arm|ha|cl|wp)|^(sho|el|wr)[AB]/.test(b.id)){const m=f.M[BI[b.id]],e=Math.max(Math.abs(Math.hypot(m[0],m[1])-1),Math.abs(Math.hypot(m[2],m[3])-1));if(e>o.ti_le[0])o.ti_le=[e,b.id]}
 for(const [a,b,P] of CAP()){const qa=Float32Array.from(skin(a,f.M,a.pos)),qb=Float32Array.from(skin(b,f.M,b.pos));for(const [i,k,x,y] of P){const g=z=>qa[a.T[k]*2+z]*x+qa[a.T[k+1]*2+z]*y+qa[a.T[k+2]*2+z]*(1-x-y),e=Math.hypot(g(0)-qb[i*2],g(1)-qb[i*2+1]);if(e>o.tay_ao[0])o.tay_ao=[e,a.n+'/'+b.n]}}
 for(const l of L){if(!vis(l.n,f.on))continue;o.on.push(l.n);const q=skin(l,f.M,l.pos),T=l.T;let A=0,neg=0,g=0;const m=new Uint8Array(200*200);let cov=0,ov=0;
  for(let k=0;k<T.length;k+=3){const a=T[k]*2,b=T[k+1]*2,c=T[k+2]*2,va=l.V[T[k]],vb=l.V[T[k+1]],vc=l.V[T[k+2]];const s0=(vb[0]-va[0])*(vc[1]-va[1])-(vb[1]-va[1])*(vc[0]-va[0]),s1=(q[b]-q[a])*(q[c+1]-q[a+1])-(q[b+1]-q[a+1])*(q[c]-q[a]),r=s1/s0;A+=Math.abs(s0);if(r<0)neg+=Math.abs(s0);
   for(const [x,y,u,v] of [[a,b,va,vb],[b,c,vb,vc],[c,a,vc,va]]){const e=Math.hypot(q[x]-q[y],q[x+1]-q[y+1])/Math.hypot(u[0]-v[0],u[1]-v[1]);if(e>g)g=e}
   const x0=Math.min(q[a],q[b],q[c]),x1=Math.max(q[a],q[b],q[c]),y0=Math.min(q[a+1],q[b+1],q[c+1]),y1=Math.max(q[a+1],q[b+1],q[c+1]);
   for(let X=Math.ceil((x0+500)/6);X*6-500<=x1;X++)for(let Y=Math.ceil((y0+300)/6);Y*6-300<=y1;Y++){const px=X*6-500+.013,py=Y*6-300+.017,e=(i,j)=>(q[j]-q[i])*(py-q[i+1])-(q[j+1]-q[i+1])*(px-q[i]),w0=e(a,b),w1=e(b,c),w2=e(c,a);if((w0>0&&w1>0&&w2>0)||(w0<0&&w1<0&&w2<0)){const n=Y*200+X;if(n<0||n>=40000)continue;if(m[n]++)ov++;else cov++}}
  }
  if(neg/A>o.lat[0])o.lat=[neg/A,l.n];if(g>o.gian[0])o.gian=[g,l.n];if(cov&&ov/cov>o.chong[0])o.chong=[ov/cov,l.n]}
 const s=.5,lie=/^nga|→nga|^death/.test(t);c.width=560;c.height=430;R(f.M,f.on,s,(lie?330:150),35);const g=(window.C2=window.C2||document.createElement('canvas'));g.width=560;g.height=430;const x=g.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0);const d=x.getImageData(0,0,560,430).data;
 // mảnh rời và lỗ kim trong bóng
 const W=560,Hh=430,B=new Uint8Array(W*Hh);for(let k=0;k<B.length;k++)B[k]=d[k*4+3]>100?1:0;const lab=(val)=>{const S=new Uint8Array(W*Hh),out=[];for(let k=0;k<B.length;k++)if(B[k]===val&&!S[k]){let st=[k],n=0,edge=0;S[k]=1;while(st.length){const z=st.pop();n++;const X=z%W,Y=z/W|0;if(!X||!Y||X===W-1||Y===Hh-1)edge=1;for(const [p,ok] of [[z-1,X>0],[z+1,X<W-1],[z-W,Y>0],[z+W,Y<Hh-1]])if(ok&&B[p]===val&&!S[p]){S[p]=1;st.push(p)}}out.push([n,edge])}return out};
 for(let k=B.length-1;k>=0;k--)if(B[k]){o.lun=((k/W|0)+1-35)/s;break}
 const cc=lab(1).sort((a,b)=>b[0]-a[0]);o.vun=cc.slice(1).reduce((a,q)=>Math.max(a,q[0]*4),0);o.lo=0;o.lon='';const VG={than:['torso','hips','head','skirtA','skirtB'],tayA:['armA'],tayB:['armB'],chanA:['legA','footA'],chanB:['legB','footB']};
 for(const v in VG){const on={...f.on};for(const l of L)if(!VG[v].includes(l.region))on[l.n]=false;R(f.M,on,s,(lie?330:150),35);x.clearRect(0,0,W,Hh);x.drawImage(c,0,0);const e=x.getImageData(0,0,W,Hh).data;for(let k=0;k<B.length;k++)B[k]=e[k*4+3]>100?1:0;
  const h=lab(0).filter(q=>!q[1]).reduce((a,q)=>a+q[0]*4,0),r=lab(1).sort((a,b)=>b[0]-a[0]).slice(1).reduce((a,q)=>a+q[0]*4,0);if(h>o.lo){o.lo=h;o.lon=v}if(r>o.vun)o.vun=r}return o};
"""
def soi_lop():
    e=[];src=open(VS+'/data.js').read()
    for l in json.loads(src[src.index('['):src.rindex(']')+1]):
        a=np.asarray(Image.open(f"{VS}/{l['n']}.png").convert('RGBA'))[...,3];lb,n=nd.label(a>40,np.ones((3,3)));z=np.sort(np.bincount(lb.ravel())[1:])[::-1]
        if n>1 and z[1:].sum()>40 and l['n'] not in('eyeShut',):e.append(f"{l['n']}: {n-1} mảnh rời, {z[1:].sum()} điểm")
        if a.shape!=(l['h'],l['w']):e.append(l['n']+': cỡ ảnh khác data.js')
    return e
def bind(g):
    im=Image.open(io.BytesIO(base64.b64decode(g.evaluate("()=>{const h=new Hero();h.step({...BASE},0);const f=h.snap();c.width=420;c.height=750;R(BONES.map(()=>[1,0,0,1,0,0]),f.on,1,0,0);return c.toDataURL()}").split(',')[1])));a=np.asarray(im.convert('RGBA')).astype(float);m=np.asarray(Image.open(R+'/assets/master_tach_nen.png').convert('RGBA')).astype(float)
    p,q=a[...,3]>127,m[...,3]>127;u=p&q;d=np.abs(a[...,:3]-m[...,:3]).max(-1);return float(u.sum()/(p|q).sum()),float((d[u]>25).mean()*100)
def phan(a):
    k,n,hong=a;s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=VS));threading.Thread(target=s.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(f'http://127.0.0.1:{s.server_port}/strip.html');g.wait_for_function('window.ok',timeout=30000)
        g.evaluate('()=>{window.N_LO=240;'+JS+'}')
        if hong:g.evaluate(HONG[hong])
        nn=g.evaluate('()=>dung().length');o={'er':er}
        if k==0:o['tinh']=g.evaluate('tinh()');o['bind']=bind(g)
        idx=list(range(k,nn,n*(12 if hong else 1)));o['F']=[]
        for i in range(0,len(idx),20):o['F']+=g.evaluate('v=>v.map(do1)',idx[i:i+20])
        b.close()
    s.shutdown();return o
HONG={'trọng số thiếu':"()=>{const l=L.find(l=>l.n==='armA1');l.W[5]=[[l.W[5][0][0],.6]]}",'gán nhầm xương':"()=>{const l=L.find(l=>l.n==='armA1');l.W[9]=[[BI.head,1]]}",
 'lưới lật':"()=>{for(const j of ['elA','knA'])for(const q of JOINTS[j].id.slice(1,-1))BONES[BI[q]].k*=-2}",'mất bộ phận':"()=>{const s=Hero.prototype.snap;Hero.prototype.snap=function(){const f=s.call(this);f.on={...f.on,armB2:false};return f}}",
 'bộ phận rời':"()=>{const s=Hero.prototype.snap;Hero.prototype.snap=function(){const f=s.call(this);f.M[BI.head]=f.M[BI.head].slice();f.M[BI.head][5]-=260;return f}}",'tay phình':"()=>{const s=Hero.prototype.snap;Hero.prototype.snap=function(){const f=s.call(this);f.M[BI.armA2]=f.M[BI.armA2].map((v,i)=>i<4?v*1.12:v);return f}}",'chi dài ra':"()=>{const s=Hero.prototype.snap;Hero.prototype.snap=function(){const f=s.call(this);f.M[BI.shA]=f.M[BI.shA].slice();f.M[BI.shA][4]+=25;return f}}",'lún đất':"()=>{const s=Hero.prototype.snap;Hero.prototype.snap=function(){const f=s.call(this);f.M=f.M.map(m=>{m=m.slice();m[5]+=14;return m});return f}}"}
def chay(hong=None,W=4):
    with cf.ProcessPoolExecutor(W) as ex:
        J=[ex.submit(phan,(k,W,hong)) for k in range(W)];Q=None if hong else ex.submit(subprocess.run,[sys.executable,R+'/tools/qa_clip.py'],capture_output=True,env={**os.environ,'RA':R+'/out/qa_clip.json'});r=[j.result() for j in J]
        if Q:Q.result()
    F=sum((x['F'] for x in r),[]);t=r[0]['tinh'];L=[];er=sum((x['er'] for x in r),[]);K={}
    if er:L.append('lỗi JS '+er[0])
    b=r[0]['bind'];K['bind']={'bong':round(b[0],5),'mau25':round(b[1],3)}
    if not hong or hong!='mất bộ phận':
        if b[0]<N['bong'] or b[1]>N['mau25']:L.append(f'bind lệch master: trùng bóng {b[0]:.4f}, lệch màu {b[1]:.2f}%')
    for n,mx,bad,_,_ in t['W']:
        if mx>N['trong_so'] or bad:L.append(f'trọng số {n}: tổng lệch {mx:.3f}, {bad} đỉnh sai xương')
    for k,v in t['lim'].items():L.append(f'vượt giới hạn khớp {k}: {v}')
    must={l[0] for l in t['W']}-{'eyeShut','shout','footA','footAs'}
    nhom=lambda s:s.rsplit(' ',1)[0]
    for f in F:
        g=K.setdefault(nhom(f['t']),dict(lat=0,gian=0,chong=0,chi=0,ti_le=0,tay_ao=0,lun=-99,vun=0,lo=0,ai=''));w=f['t']
        for k in('lat','gian','chong','chi','ti_le','tay_ao'):
            if f[k][0]>g[k]:g[k]=round(f[k][0],4);g['ai']=f[k][1] if k=='lat' else g['ai']
        g['lun']=max(g['lun'],round(f['lun']-731,1));g['vun']=max(g['vun'],f['vun']);g['lo']=max(g['lo'],f['lo'])
        for k,ten in(('lat','lưới lật'),('gian','giãn quá'),('chong','tự chồng'),('chi','chi đổi chiều dài'),('ti_le','tay phình/teo'),('tay_ao','ống tay rời cẳng tay')):
            if f[k][0]>(MIEN['lat'].get(nhom(w),N[k] if '/' in w else LAT_CLIP) if k=='lat' else N[k]):L.append(f'{ten} {f[k][1]} @ {w}: {f[k][0]:.3f}')
        if f['lun']-731>MIEN['lun'].get(nhom(w),N['lun']):L.append(f"lún đất @ {w}: {f['lun']-731:.1f}px")
        if f['vun']>N['vun']:L.append(f"mảnh rời @ {w}: {f['vun']} điểm")
        if f['lo']>(90 if f['lon'][:4]=='chan' else N['lo_kim']):L.append(f"lỗ thủng {f['lon']} @ {w}: {f['lo']} điểm")
        o=set(f['on']);m=must-o
        if m or len(o&{'footA','footAs'})!=1 or len(f['on'])!=len(o):L.append(f'mất hoặc trùng bộ phận @ {w}: {m}')
    if not hong:
        L+=soi_lop();c=json.load(open(R+'/out/qa_clip.json'));K['clip']=c
        for k,v in c.items():
            if k=='noi':
                for a,z in v.items():
                    if z is not None and z>N['noi']:L.append(f'nhảy hình ở mối nối {a}: {z}px')
                continue
            t_=float(v['truot'].split()[0])
            if t_>MIEN['truot'].get(k,N['truot']):L.append(f"trượt chân {k}: {v['truot']}")
            if v.get('moi_lap',0)>N['lap']:L.append(f"mối lặp {k}: {v['moi_lap']}")
    return L,K,len(F),t
def gom(L): # gộp theo loại lỗi + dáng/clip, giữ khung nặng nhất
    g={}
    for l in L:
        k=l
        if ' @ ' in l:a,b=l.split(' @ ',1);k=a+' @ '+b.split(':')[0].rsplit(' ',1)[0]
        g.setdefault(k,[]).append(l)
    import re;so=lambda l:float((re.findall(r'-?[\d.]+',l.split(': ')[-1]) or [0])[0]);g={k:sorted(v,key=so,reverse=True) for k,v in g.items()}
    return [v[0]+(f'   (+{len(v)-1} khung)' if len(v)>1 else '') for v in g.values()]
if __name__=='__main__':
    t0=time.time();rc=0
    if '--tu_thu' in sys.argv:
        for h in HONG:
            L=chay(h)[0];key={'trọng số thiếu':'trọng số','gán nhầm xương':'trọng số','lưới lật':'lưới lật','mất bộ phận':'mất hoặc','bộ phận rời':'mảnh rời','chi dài ra':'chi đổi','tay phình':'tay phình','lún đất':'lún đất'}[h];ok=any(key in l for l in L);rc|=not ok;print('BẮT ĐƯỢC' if ok else 'BỎ SÓT  ',h,'→',next((l for l in L if key in l),''))
        sys.exit(rc)
    L,K,n,t=chay();old=json.load(open(MOC)) if os.path.exists(MOC) else {}
    for k,v in K.items():
        o=old.get(k)
        if not o or k in('bind','clip'):continue
        for q,s in(('lat',.004),('chong',.03),('gian',.3),('lun',1.5)):
            if v[q]>o[q]+s:L.append(f'tệ hơn mốc {k}.{q}: {o[q]} → {v[q]}')
    if old:
        for k,v in K['clip'].items():
            if k!='noi' and k in old['clip'] and float(v['gia_toc_px'].split()[0])>1.25*float(old['clip'][k]['gia_toc_px'].split()[0])+1:L.append(f"giật hơn mốc {k}: {old['clip'][k]['gia_toc_px']} → {v['gia_toc_px']}")
    json.dump(K,open(R+'/out/qa_rig.json','w'),indent=1,ensure_ascii=False)
    print(f"{n} dáng (kể cả dáng trung gian), {len(t['W'])} lớp, {sum(w[3] for w in t['W'])} đỉnh | bind {K['bind']} | {time.time()-t0:.0f}s")
    kk=[v for k,v in K.items() if k not in('bind','clip')];print(f"3 lỗi bắt buộc: hở cổ chân tối đa {max(v['co_chan_ho'] for k,v in K['clip'].items() if k!='noi')} px | tay lệch tỉ lệ tối đa {100*max(v['ti_le'] for v in kk):.1f} % | ống tay rời cẳng tay tối đa {max(v['tay_ao'] for v in kk):.2f} px")
    for l in gom(L)[:60]:print(' LỖI',l)
    if '--luu' in sys.argv:json.dump(K,open(MOC,'w'),indent=1,ensure_ascii=False);print('đã lưu mốc')
    print('SỐ LIỆU: '+('CÓ LỖI' if L else 'SẠCH')+' (che khuất, giải phẫu, mỹ thuật vẫn phải xem bằng mắt)');sys.exit(bool(L))
