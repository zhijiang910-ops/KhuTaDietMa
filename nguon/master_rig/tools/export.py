import os as _o
ROOT=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)));TMP=_o.path.join(ROOT,'out');_o.makedirs(TMP,exist_ok=True)
# Xuat out/vo_sinh: sprite sheet, Spine 4.2, lop PNG, GIF; kem du lieu kiem tra Spine
import http.server,threading,functools,base64,json,os,shutil
from playwright.sync_api import sync_playwright
from PIL import Image
import io
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT+'/vo-sinh'));threading.Thread(target=s.serve_forever,daemon=True).start()
O=TMP+'/vo_sinh';shutil.rmtree(O,ignore_errors=True);[os.makedirs(f'{O}/{d}') for d in('sprite_sheet','spine','lop_png','gif')]
u=f'http://127.0.0.1:{s.server_port}'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page()
    pg.on('pageerror',lambda e:print('ERR',e));pg.goto(u+'/strip.html');pg.wait_for_function('window.ok',timeout=20000)
    ids=['idle','run_start','run_loop','run_stop','punch','kick','hit','death'];fps={'idle':12}
    bb=pg.evaluate("ids=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const i of ids)for(const f of bakeClip(i,24).F)for(const l of L){if(!vis(l.n,f.on))continue;const q=skin(l,f.M,l.pos);for(let k=0;k<q.length;k+=2){x0=Math.min(x0,q[k]);x1=Math.max(x1,q[k]);y0=Math.min(y0,q[k+1]);y1=Math.max(y1,q[k+1])}}return [x0,y0,x1,y1]}",ids);print(bb)
    sc=.7;half=max(215-bb[0],bb[2]-215)+6;top=bb[1]-6;bot=bb[3]+6;w=round(2*half*sc);h=round((bot-top)*sc);info={'cell':[w,h],'pivot':[.5,round((731-top)*sc/h,4)],'clips':{}}
    for i in ids:
        fr=pg.evaluate("""([i,fps,w,h,sc,x,y,loop])=>{const k=bakeClip(i,fps);window.B=k;c.width=w*2;c.height=h*2;return [k.F.map(f=>{R(f.M,f.on,sc*2,x*2,y*2);return c.toDataURL()}),k.fps,k.T]}""",[i,fps.get(i,24),w,h,sc,w/2-215*sc,-top*sc,1])
        im=[Image.open(io.BytesIO(base64.b64decode(q.split(',')[1]))).convert('RGBA').resize((w,h),1) for q in fr[0]];cols=min(8,len(im));rows=-(-len(im)//cols)
        S=Image.new('RGBA',(w*cols,h*rows));[S.paste(q,(k%cols*w,k//cols*h)) for k,q in enumerate(im)];S.save(f'{O}/sprite_sheet/{i}.png',optimize=True)
        info['clips'][i]={'frames':len(im),'cols':cols,'rows':rows,'fps':round(fr[1],2),'seconds':round(fr[2],3),'loop':i in('idle','run_loop')}
        g=[]
        for q in im:
            z=Image.new('RGBA',q.size,'#f7b38f');z.alpha_composite(q);g.append(z.convert('RGB'))
        g[0].save(f'{O}/gif/{i}.gif',save_all=True,append_images=g[1:],duration=round(1000/fr[1]),loop=0);print(i,info['clips'][i])
    json.dump(info,open(f'{O}/sprite_sheet/info.json','w'),indent=1)
    r=pg.evaluate("ids=>{const j=heroSpine(L,ids),a=packAtlas(L,'vo_sinh');let t=a.text;L.map((l,i)=>[i,l.n]).reverse().forEach(([i,n])=>{t=t.replace(new RegExp('^lop'+i+'$','m'),n)});const o={};for(const [i,f] of [['kick',9],['run_loop',5],['run_stop',12],['hit',4],['death',22]]){const k=bakeClip(i,30);o[i]={t:f*k.T/k.n,on:L.map(l=>vis(l.n,k.F[f].on)),v:L.map(l=>[...skin(l,k.F[f].M,l.pos)])}}return {j,t,p:a.canvas.toDataURL(),o}}",ids)
    json.dump(r['j'],open(f'{O}/spine/vo_sinh.json','w'));open(f'{O}/spine/vo_sinh.atlas.txt','w').write(r['t']);open(f'{O}/spine/vo_sinh.png','wb').write(base64.b64decode(r['p'].split(',')[1]));json.dump(r['o'],open(TMP+'/chk.json','w'))
    for f in os.listdir(ROOT+'/vo-sinh'):
        if f.endswith('.png'):shutil.copy(ROOT+'/vo-sinh/'+f,O+'/lop_png/')
    shutil.copy(ROOT+'/vo-sinh/data.js',O+'/lop_png/vi_tri.js')
    # trang chơi thử
    q=b.new_page(viewport={'width':390,'height':720});q.on('pageerror',lambda e:print('ERR',e));q.route('**/fonts.g*/**',lambda r:r.abort());q.goto(u+'/index.html');q.wait_for_function('window.__t',timeout=20000);q.wait_for_timeout(500);q.screenshot(path=TMP+'/choi_thu_0.png')
    seq=[];q.dispatch_event('#R','pointerdown',{'pointerId':1}) if 0 else None
    bx=q.locator('#R').bounding_box();q.mouse.move(bx['x']+20,bx['y']+20);q.mouse.down()
    for _ in range(10):q.wait_for_timeout(120);seq.append(q.inner_text('#now'))
    q.screenshot(path=TMP+'/choi_thu_1.png');q.mouse.up()
    for _ in range(12):
        q.wait_for_timeout(120);seq.append(q.inner_text('#now'))
        if len(seq)==12:q.screenshot(path=TMP+'/choi_thu_2.png')
    print(seq)
    q.evaluate("()=>{const S=__t.S;S.x=560-250;S.dir=1;S.q='kick'}");q.click('#bone')
    for _ in range(60):
        if q.evaluate("__t.S.id=='kick'&&__t.S.t>.26&&__t.S.t<.4"):break
        q.wait_for_timeout(15)
    q.screenshot(path=TMP+'/choi_thu_3.png');b.close()
