"""Xuất rig ra dữ liệu trung lập để công cụ hoặc AI khác dùng mà không cần chạy code JS: out/nguon/rig.json + anh/*.png, rồi tự dựng lại bằng Python thuần và so với WebGL."""
import os,sys,json,http.server,threading,functools,base64,io,shutil
from playwright.sync_api import sync_playwright
import numpy as np
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=R+'/out/nguon';shutil.rmtree(O,ignore_errors=True);os.makedirs(O+'/anh')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=R+'/vo-sinh'));threading.Thread(target=s.serve_forever,daemon=True).start()
JS="""()=>{const r=(x,n=5)=>+x.toFixed(n),clips={};for(const id in CLIPS){const C=CLIPS[id],b=bakeClip(id,60),P=[];for(let i=0;i<b.F.length;i++)P.push(C.f(C.T*i/b.n));
 clips[id]={ten:C.name,giay:C.T,fps:b.fps,lap:!!C.loop,giu_khung_cuoi:!!C.stay,cua_so_trung_don:C.hit||null,toc_do_dat:b.F.map((f,i)=>r(C.v(C.T*i/b.n),2)),tham_so:P.map(p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,typeof v==='number'?r(v,4):v]))),
 khung:b.F.map(f=>({hien:Object.fromEntries(L.map(l=>[l.n,!!vis(l.n,f.on)])),noi_bo:f.loc.map(q=>[q.r,q.x,q.y,q.sx,q.sy].map(v=>r(v??0))),ma_tran:f.M.map(m=>m.map(v=>r(v,6)))}))}}
 return {dinh_dang:'master-rig-2d/1',huong:'x sang phải, y XUỐNG; góc dương quay theo chiều kim đồng hồ (radian trong noi_bo, độ trong tham_so)',khung_master:[HW,HH],mat_dat_y:GROUND,
 cong_thuc:"đỉnh' = tổng(w_i * M_i * đỉnh); M=[a,b,c,d,e,f]: x'=a x+c y+e, y'=b x+d y+f; M là ma trận từ bind pose sang dáng, không phải ma trận thế giới của xương",
 xuong:BONES.map((b,i)=>({i,ten:b.id,cha:b.parent,truc:[b.x,b.y],ngon:[b.tx,b.ty],...(b.phys?{lo_xo:{hz:b.freq,ham:b.damp}}:{}),...(b.help?{xuong_do:{theo:b.help,ti_le_goc:b.k}}:{})})),
 khop:JOINTS,vung:REGIONS,gioi_han_do:LIMITS,goi_gap_toi_da_do:GOI_MAX,rang_buoc:[{kieu:'IK hai đốt',xuong:['thA','shA'],dich:'ftA'},{kieu:'IK hai đốt',xuong:['thB','shB'],dich:'ftB'},{kieu:'chạm đất',ham:'onToe, onGround'},{kieu:'đất chặn lò xo',xuong:BONES.filter(b=>b.phys).map(b=>b.id)}],
 o_vu_khi:{gan:'wpA',xa:'wpB'},bo_do:SKIN,thu_tu_ve:L.map(l=>l.n),
 lop:L.map(l=>({ten:l.n,anh:'anh/'+l.n+'.png',vung:l.region,hop:[l.x,l.y,l.w,l.h],dinh:l.V.map(v=>v.slice(0,2).map(q=>r(q,3))),uv:l.V.map(v=>v.slice(2,4).map(q=>r(q))),tam_giac:l.T,trong_so:l.W.map(w=>w.map(q=>[q[0],r(q[1],6)]))})),dang_thu:POSES,clip:clips}}"""
def ve(rig,f,z=1,W=640,Hh=820,ox=110,oy=60): # trình dựng độc lập tối thiểu: chỉ đọc rig.json + PNG
    C=np.zeros((Hh,W,4));M=np.array(f['ma_tran'])
    for l in rig['lop']:
        if not f['hien'][l['ten']]:continue
        t=np.asarray(Image.open(O+'/'+l['anh']).convert('RGBA')).astype(float)/255;t=np.dstack([t[...,:3]*t[...,3:],t[...,3]]);h,w=t.shape[:2];V=np.array(l['dinh'],float);P=np.zeros_like(V)
        for i,ws in enumerate(l['trong_so']):
            for b,k in ws:m=M[b];P[i]+=k*np.array([m[0]*V[i,0]+m[2]*V[i,1]+m[4],m[1]*V[i,0]+m[3]*V[i,1]+m[5]])
        P=P*z+[ox,oy];U=np.array(l['uv'])*[w,h];T=np.array(l['tam_giac']).reshape(-1,3)
        for a in T:
            p=P[a];u=U[a];x0,y0=np.floor(p.min(0)).astype(int);x1,y1=np.ceil(p.max(0)).astype(int);x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,W),min(y1,Hh)
            if x1<=x0 or y1<=y0:continue
            X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5);d=(p[1,0]-p[0,0])*(p[2,1]-p[0,1])-(p[2,0]-p[0,0])*(p[1,1]-p[0,1])
            if abs(d)<1e-9:continue
            b1=((X-p[0,0])*(p[2,1]-p[0,1])-(p[2,0]-p[0,0])*(Y-p[0,1]))/d;b2=((p[1,0]-p[0,0])*(Y-p[0,1])-(X-p[0,0])*(p[1,1]-p[0,1]))/d;s_=np.sign(d);e=1e-7*s_;k=(b1>=-1e-7)&(b2>=0)&(b1+b2<1)
            if not k.any():continue
            q=(u[0]+b1[k][:,None]*(u[1]-u[0])+b2[k][:,None]*(u[2]-u[0]))-.5;i=np.floor(q).astype(int);r=q-i;g=lambda dx,dy:t[np.clip(i[:,1]+dy,0,h-1),np.clip(i[:,0]+dx,0,w-1)]
            c=(g(0,0)*(1-r[:,:1])+g(1,0)*r[:,:1])*(1-r[:,1:])+(g(0,1)*(1-r[:,:1])+g(1,1)*r[:,:1])*r[:,1:];S=C[y0:y1,x0:x1];S[k]=c+S[k]*(1-c[:,3:])
    return C
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.goto(f'http://127.0.0.1:{s.server_port}/strip.html');g.wait_for_function('window.ok');rig=g.evaluate(JS)
    json.dump(rig,open(O+'/rig.json','w'),ensure_ascii=False,separators=(',',':'))
    for l in rig['lop']:shutil.copy(R+'/vo-sinh/'+l['ten']+'.png',O+'/anh/')
    rig=json.load(open(O+'/rig.json'));w=[]
    for id,i in(('idle',10),('run_loop',8),('punch',13),('kick',18),('death',84)):
        a=ve(rig,rig['clip'][id]['khung'][i]);j=g.evaluate("([id,i])=>{c.width=640;c.height=820;const f=bakeClip(id,60).F[i];R(f.M,f.on,1,110,60);return c.toDataURL()}",[id,i]);v=np.asarray(Image.open(io.BytesIO(base64.b64decode(j.split(',')[1]))).convert('RGBA')).astype(float)/255;v=np.dstack([v[...,:3]*v[...,3:],v[...,3]])
        d=np.abs(a-v).max(-1);w.append((id,i,round(float((d>.12).mean()*100),3)))
    b.close()
print('rig.json',os.path.getsize(O+'/rig.json')//1024,'KB; dựng lại bằng Python so với WebGL, % điểm lệch >12%:',w)
