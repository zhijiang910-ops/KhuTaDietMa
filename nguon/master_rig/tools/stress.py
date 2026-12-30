"""Stress test toàn thân: quay từng khớp qua hết tầm, rồi các dáng cực hạn và mọi khung của mọi clip.
Đo tự động: mảnh rời, lỗ thủng, mép hở (đường bao không có viền đen), tam giác lật/giãn. Dùng: stress.py khop|clip [tên...]"""
import os,sys,http.server,threading,functools,base64,io,json
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=R+'/out/stress';os.makedirs(O,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
SC=.75;W,HH=780,740;WW={'death':1160};OX,OY=(230*SC,95*SC)
# khớp: tham số -> các mức. Tầm lấy rộng hơn mọi clip khoảng 10%.
K={'vaiA':[{'a1':v} for v in(-140,-90,-45,45,70)],'khuyuA':[{'a2':v} for v in(-120,-90,-60,-30,20)],
'vaiB':[{'b1':v} for v in(-75,-40,40,80,110)],'khuyuB':[{'b2':v} for v in(-115,-85,-55,-25,15)],
'co':[{'hd':v} for v in(-28,-14,14,28)],'nguc':[{'ch':v} for v in(-20,-10,10,22)],'hong':[{'hr':v,'hy':20} for v in(-22,-10,10,24)],
'goiA':[{'side':1,'Ax':x,'Ay':y,'Ar':r} for x,y,r in((20,-60,0),(70,-150,-10),(-90,-90,80),(200,-150,-30),(330,-225,-75))],
'goiB':[{'side':1,'Bx':x,'By':y,'Br':r} for x,y,r in((20,-60,0),(70,-150,-10),(-140,-90,80),(100,-120,-30),(-160,-40,50))],
'ngoi':[{'hy':v} for v in(20,45,80,120)]}
def do(im):
    a=np.asarray(im);al=a[...,3]>127;lab,n=nd.label(al,np.ones((3,3)));sz=nd.sum(al,lab,range(1,n+1)) if n else [0]
    roi=sum(1 for s in sz if s>12)-1
    bg,m=nd.label(~al);bs=nd.sum(~al,bg,range(1,m+1));lo=[(int(s),i+1) for i,s in enumerate(bs) if 3<s<140]
    ed=al&~nd.binary_erosion(al,np.ones((3,3)));lum=a[...,:3].max(2).astype(float)
    ds=nd.minimum_filter(lum,5);bad=ed&(ds>95);bl,k=nd.label(bad,np.ones((3,3)));bz=nd.sum(bad,bl,range(1,k+1)) if k else []
    kb=[(int(s),i+1) for i,s in enumerate(bz) if s>=5]
    pts=[nd.center_of_mass(bg==i)[::-1] for s,i in lo]+[nd.center_of_mass(bl==i)[::-1] for s,i in kb]
    return {'roi':roi,'lo':sum(s for s,_ in lo),'ho':sum(s for s,_ in kb),'pts':pts}
def main():
    W=780
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=R+'/vo-sinh'));threading.Thread(target=s.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e))
        g.goto(f'http://127.0.0.1:{s.server_port}/strip.html');g.wait_for_function('window.ok',timeout=20000)
        ve="const ve=f=>{R(f.M,f.on,%f,(window.ox||0)+%f,%f);let mn=9,mx=0,w='';for(const l of L){if(!vis(l.n,f.on)||!l.W.some(q=>q.length>1))continue;const q=skin(l,f.M,l.pos);for(let i=0;i<l.T.length;i+=3){const [a,b,c]=[l.T[i],l.T[i+1],l.T[i+2]],A=(X,Y)=>(X(b)-X(a))*(Y(c)-Y(a))-(X(c)-X(a))*(Y(b)-Y(a)),r=A(k=>q[2*k],k=>q[2*k+1])/A(k=>l.V[k][0],k=>l.V[k][1]);if(r<mn){mn=r;w=l.n}mx=Math.max(mx,r)}}return [c.toDataURL(),mn,mx,w]};c.width=%d;c.height=%d;"%(SC,0,OY,W,HH)
        im=lambda u:Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
        J=[]
        if sys.argv[1]=='khop':
            for k in (sys.argv[2:] or K):
                r=g.evaluate("P=>{window.ox=%f;"%OX+ve+"return P.map(p=>{const h=new Hero(),q={...BASE,...p};h.step(q,0);for(let i=0;i<360;i++)h.step(q,1/240);return ve(h.snap())})}",K[k]);J.append((k,[json.dumps(x)[1:-1].replace('"','') for x in K[k]],r))
        else:
            for k in (sys.argv[2:] or g.evaluate("Object.keys(CLIPS)")):
                r=g.evaluate("([id,w,ox])=>{window.ox=ox;"+ve+"c.width=w;return bakeClip(id,30).F.map(ve)}",[k,WW.get(k,780),OX+WW.get(k,780)-780-(100 if k in WW else 0)]);J.append((k,[f'{i/30:.2f}s' for i in range(len(r))],r))
        b.close()
    T={}
    for k,ten,r in J:
        W=WW.get(k,780)
        ims=[im(x[0]) for x in r];M=[do(i) for i in ims];cols=min(6,len(ims));S=Image.new('RGB',(cols*W//2,-(-len(ims)//cols)*HH//2),'#9fc3a8');d=ImageDraw.Draw(S)
        for i,(q,m) in enumerate(zip(ims,M)):
            z=Image.new('RGBA',q.size,'#9fc3a8');z.alpha_composite(q);X,Y=i%cols*W//2,i//cols*HH//2;S.paste(z.convert('RGB').resize((W//2,HH//2),1),(X,Y))
            yg=OY+732*SC;d.line([X,Y+yg/2,X+W//2-8,Y+yg/2],fill='#567')
            for x,y in m['pts']:d.ellipse([X+x/2-7,Y+y/2-7,X+x/2+7,Y+y/2+7],outline='red',width=2)
            d.text((X+4,Y+3),f"{ten[i]}  roi{m['roi']} lo{m['lo']} ho{m['ho']} tg{r[i][1]:.2f}",fill='black',font_size=13)
        S.save(f'{O}/{k}.png');T[k]={'roi':max(m['roi'] for m in M),'lo_max':max(m['lo'] for m in M),'ho_max':max(m['ho'] for m in M),'ho_tong':sum(m['ho'] for m in M),'khung_loi':sum(m['roi']>0 or m['lo']>0 or m['ho']>12 for m in M),'n':len(M),'tg_min':round(min(x[1] for x in r),2),'tg_max':round(max(x[2] for x in r),2),'lop':min(r,key=lambda x:x[1])[3]}
        print(k,T[k])
    json.dump(T,open(f'{O}/{sys.argv[1]}_{os.getpid()}.json','w'),indent=1)
main()
