"""Hoàn thiện lớp, chạy SAU dang_ky_bind.py. Một luật cho mọi lớp:
 1) nét viền nằm giữa hai lớp thuộc về lớp Ở TRÊN   2) điểm khuất bị xóa và dựng lại: màu loang từ phần lộ của chính lớp đó, viền đều, mép trơn
 3) rìa pha màu tách thành mực + độ mờ, không mang màu lớp dưới đi theo   4) phần lộ giữ đúng màu master."""
import os,json,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));LD=R+'/vo-sinh/';H,W=750,420
LG=R+'/assets/lop_goc/' # đầu vào: lớp sau cut.py + dang_ky_bind.py (tách lại thì chép đè vào đây)
src=open(LG+'data.js').read();meta=json.loads(src[src.index('['):src.rindex(']')+1])
M=np.asarray(Image.open(R+'/assets/master_tach_nen.png').convert('RGBA')).astype(float);ma=M[...,3];lum=M[...,:3].mean(2);INK=np.array([8,6,7.])
hid={'eyeShut','shout','footAs'}
A={}
for l in meta:
    c=np.zeros((H,W,4));c[l['y']:l['y']+l['h'],l['x']:l['x']+l['w']]=np.asarray(Image.open(LG+l['n']+'.png').convert('RGBA'));A[l['n']]=c
if 'sash2' not in A: # dây đai thứ hai (nâu sẫm) nằm sau dây đai trước: tách thành lớp riêng
    i=[l['n'] for l in meta].index('tail');meta.insert(i,{'n':'sash2','bones':['tail'],'x':0,'y':0,'w':1,'h':1});A['sash2']=np.zeros((H,W,4))
order=[l['n'] for l in meta if l['n'] not in hid];ix={k:i for i,k in enumerate(order)}
disk=lambda r:np.add.outer(np.arange(-int(r),int(r)+1)**2,np.arange(-int(r),int(r)+1)**2)<=r*r
pol=lambda p:np.asarray((lambda m:(ImageDraw.Draw(m).polygon(p,fill=1),m)[1])(Image.new('L',(W,H))))>0
own=np.full((H,W),-1)
for i,k in enumerate(order):own[(A[k][...,3]>110)&(ma>0)]=i
m=ma>0;miss=m&(own<0);_,(iy,jx)=nd.distance_transform_edt(own<0,return_indices=True);own[miss]=own[iy,jx][miss]
rb=M[...,0]-M[...,2];z=(own==ix['tail'])&pol([(286,436),(300,436),(330,470),(330,500),(312,500),(302,470)])&((lum<92));own[z]=ix['sash2']
ink=(lum<40)&m;core=m&~ink
# 1 nét giữa hai lớp -> lớp trên
new=own.copy();best=np.full((H,W),-1)
for j,k in enumerate(order):
    if k in('pelvis',):continue
    g=(own==j)&nd.binary_opening(core&(own==j),disk(1))
    d=nd.distance_transform_edt(~g)<=8;g=nd.binary_dilation(g,disk(1),iterations=8,mask=ink|g)&d
    best[g&ink&(own>=0)&(own<=j)]=j
q=best>own;new[q]=best[q];own=new
own=np.where(m,own,-1)
# ranh giới tay cho cụm dây đai (nét đen dính liền, luật tự động không phân được)
TP=pol([(267,442),(286,441),(312,481),(306,490),(280,497),(275,489)]);sa=np.isin(own,[ix['tail'],ix['sash2']]);T3=np.isin(own,[ix[k] for k in('tail','sash2','skB','belt')])
own[sa&~TP]=ix['sash2'];own[T3&TP]=ix['tail'];yy=np.arange(H)[:,None];own[(own==ix['sash2'])&(yy<442)&(np.arange(W)<288)]=ix['belt'];own[(own==ix['pouch'])&(yy<424)]=ix['belt']
# mép nét răng cưa: điểm mực đổi chủ theo số đông quanh nó
vt=np.stack([nd.gaussian_filter((own==i)*1.,1.5) for i in range(len(order))]);mj=vt.argmax(0);z=ink&(own>=0)&(vt.max(0)>.5);own[z]=mj[z]
# mẩu rời của phần lộ: trả cho lớp kề lớn nhất
for i,k in enumerate(order):
    lb,n=nd.label(own==i,np.ones((3,3)));sz=np.bincount(lb.ravel())
    for c in range(1,n+1):
        if sz[c]<max(95 if k in('tail','sash2','belt') else 40,.03*sz[1:].max()):
            z=lb==c;g=nd.binary_dilation(z,iterations=2)&~z&(own>=0)&(own!=i)
            if g.any():own[z]=np.bincount(own[g]).argmax()
EXTRA={'sash2':pol([(276,434),(296,434),(326,464),(323,500),(312,496),(290,462)]),'belt':pol([(156,418),(290,414),(291,440),(280,447),(160,441)]),'pelvis':pol([(178,440),(282,440),(290,500),(280,535),(225,552),(180,535),(172,500)])}
NECK=pol([(176,212),(266,212),(266,288),(243,288),(215,277),(196,280),(172,262)]);NOL={'torso':pol([(178,215),(250,215),(250,262),(178,262)])} # chỗ không cần viền
rng=nd.gaussian_filter(np.random.default_rng(5).normal(0,1,(H,W)),2.4);rng=rng/rng.std()*.012
F={};S={}
def loang(g): # màu loang từ các điểm lộ g ra chỗ khuất; tính ở nửa cỡ cho nhanh
    g2=g[::2,::2];wt=np.zeros(g2.shape);cs=np.zeros(g2.shape+(3,))
    if g2.sum()<8:return np.ones((H,W,3))*M[...,:3][g].mean(0)
    for r,w in((4,1.),(9,.02),(20,.0006)):
        wt+=w*nd.gaussian_filter(g2*1.,r,truncate=5);cs+=w*np.dstack([nd.gaussian_filter(M[::2,::2,c]*g2,r,truncate=5) for c in range(3)])
    e=1e-9;return nd.zoom((cs+e*M[...,:3][g].mean(0))/(wt+e)[...,None],(2,2,1),order=1)[:H,:W]
for i,k in enumerate(order):
    V=own==i;P0=(A[k][...,3]>110)|V|EXTRA.get(k,False);h=P0&~V
    sm=nd.binary_opening(nd.binary_closing(np.pad(P0,20),disk(7))[20:-20,20:-20],disk(5));up=np.zeros((H,W),bool)
    up=own>i;keep=sm&(up|V)          # phần dựng thêm chỉ được nằm dưới lớp trên, không thò ra chỗ đang trống hay đang lộ lớp dưới
    S[k]=(keep|V);g=V&core&~nd.binary_dilation(ink&V,disk(1))
    g=g&~nd.binary_dilation(nd.binary_opening(ink&V,disk(1)),disk(3)) if (g&~nd.binary_dilation(nd.binary_opening(ink&V,disk(1)),disk(3))).sum()>300 else g
    zs=[(np.ones((H,W),bool),np.ones((H,W),bool))]
    if k in('skA','skB'):zs=[(zs[0][0],(lum>74)&(rb<-4))]                       # bỏ bóng của túi, dây đai: túi đi rồi thì bóng không được nằm lại
    if k=='armB1':zs=[(zs[0][0],(rb<-6)&(lum<112))]
    if k=='torso':zs=[(NECK,rb>45),(~NECK,rb<-6)]
    F[k]=np.ones((H,W,3))*(np.array([50,44,46.]) if k=='pelvis' else np.array([104,88,78.]) if k=='cuffA' else np.array([70,48,38.]))
    for z,ok in zs:
        q=g&ok
        if q.sum()<20:q=V&core&ok
        if q.sum()>=20:F[k][z]=loang(q)[z]
O={}
for i,k in enumerate(order):
    V=own==i;s=S[k];di=nd.distance_transform_edt(np.pad(s,1))[1:-1,1:-1];ring=(di<=6.6)&~NOL.get(k,np.zeros((H,W),bool))
    t=np.clip(di-6.1,0,1);t=np.where(NOL.get(k,np.zeros((H,W),bool)),1,t)[...,None]
    c=INK*(1-t)+F[k]*(1+rng[...,None])*t;a=np.clip(nd.gaussian_filter(s*1.,.8)*2-.5,0,1)*255;a=np.where(s,np.maximum(a,130),0)
    a=np.where(s|~nd.binary_dilation(s),a,60)*np.where(s,1,(own>i))        # rìa mờ chỉ nằm dưới lớp trên
    c[V]=M[...,:3][V];a=np.where(V,ma,a);O[k]=np.dstack([c,a])
# 3 rìa pha màu ở ranh giới hai lớp: màu = mực của lớp trên phủ mờ lên vải lớp dưới. Tách làm hai, hết đường chấm và rìa xám
for i,k in enumerate(order):
    if k=='pelvis':continue
    V=own==i;up=(own>i);near=nd.binary_dilation(up,disk(2))&V&core;_,(yy,xx)=nd.distance_transform_edt(~up,return_indices=True)
    for y,x in zip(*np.nonzero(near)):                      # điểm lộ của lớp dưới bị mực lớp trên làm tối
        j=order[own[yy[y,x],xx[y,x]]];f=F[k][y,x];L=f.mean()
        if L<30:continue
        al=np.clip((L-lum[y,x])/max(L-7,1),0,1);q=INK*al+f*(1-al)
        if al>.1 and np.abs(q-M[y,x,:3]).max()<26:O[j][y,x]=[*INK,max(255*al,O[j][y,x,3] if O[j][y,x,:3].mean()<20 else 0)];O[k][y,x]=[*f,255]
    low=(own>=0)&(own<i);near=nd.binary_dilation(low,disk(2))&V&(ma>250)&nd.binary_dilation(V&ink,disk(2))&(lum<110)&(lum>14);_,(yy,xx)=nd.distance_transform_edt(~low,return_indices=True)
    for y,x in zip(*np.nonzero(near)):                      # điểm rìa của lớp trên mang màu lớp dưới
        b=order[own[yy[y,x],xx[y,x]]];f=F[b][y,x];L=f.mean()
        if L<45 or O[b][y,x,3]<200 or O[k][y,x,3]<250:continue
        al=np.clip((L-lum[y,x])/max(L-7,1),0,1);q=INK*al+f*(1-al)
        if al>.02 and np.abs(q-M[y,x,:3]).max()<16:O[k][y,x]=[*INK,255*al];O[b][y,x]=[*f,255]
for i,k in enumerate(order): # bụi mực rời khỏi thân lớp, không phải điểm lộ của master: bỏ
    lb,n=nd.label(O[k][...,3]>40,np.ones((3,3)));sz=np.bincount(lb.ravel());sz[0]=0
    if n>1:
        z=(lb>0)&(sz[lb]<40)&(own!=i);O[k][z]=0
        z=(O[k][...,3]>0)&~nd.binary_dilation((lb>0)&(sz[lb]>=40),disk(2))&(own!=i);O[k][z]=0
# vai A: góc nhọn ở đầu vai của lớp thân thuộc về ống tay (nằm dưới ống tay), thân chừa lại một vai tròn để tay đưa ra trước không lộ góc
t=np.linspace(0,1,40)[:,None];CV=(1-t)**2*np.array([143,287])+2*t*(1-t)*np.array([136,291])+t*t*np.array([139,318]);CV=[tuple(v) for v in CV]
Z=pol(CV+[(110,318),(110,270),(143,270)]);a1=O['armA1'];to=O['torso'];z=Z&(to[...,3]>0);al=a1[...,3:]/255;b=to[...,3:]/255*z[...,None];na=al+b*(1-al)
a1[...,:3]=np.where(na>0,(a1[...,:3]*al+to[...,:3]*b*(1-al))/np.maximum(na,1e-6),a1[...,:3]);a1[...,3:]=na*255;to[z]=0
im=Image.new('L',(W*4,H*4));ImageDraw.Draw(im).line([(x*4+7,y*4+7) for x,y in CV],fill=255,width=22,joint='curve');kv=np.asarray(im.resize((W,H),1)).astype(float)/255*(to[...,3]>0)*(own!=ix['torso']);to[...,:3]=to[...,:3]*(1-kv[...,None])+INK*kv[...,None]
def comp():
    o=np.zeros((H,W,4))
    for k in order:
        a=O[k][...,3:]/255;o[...,:3]=(O[k][...,:3]*a+o[...,:3]*o[...,3:]*(1-a));na=a+o[...,3:]*(1-a);o[...,:3]/=np.maximum(na,1e-6);o[...,3:]=na
    return o
o=comp();u=ma>127;d=np.abs(o[...,:3]-M[...,:3]).max(-1)
print('bind: bóng khác',int(((o[...,3]>.5)^u).sum()),'điểm; lệch >25:',round((d[u]>25).mean()*100,3),'%; lệch >8:',round((d[u]>8).mean()*100,3),'%')
out=[]
for l in meta:
    k=l['n']
    if k in('eyeShut','shout'):out.append(l);continue
    c=O['footB'] if k=='footAs' else O[k];ys,xs=np.nonzero(c[...,3]>0);b=[max(0,xs.min()-3),max(0,ys.min()-3),min(W,xs.max()+4),min(H,ys.max()+4)]
    Image.fromarray(c.clip(0,255).round().astype('uint8'),'RGBA').crop(b).save(LD+k+'.png');dx=-138 if k=='footAs' else 0
    out.append({'n':k,'x':int(b[0]+dx),'y':int(b[1]),'w':int(b[2]-b[0]),'h':int(b[3]-b[1]),'bones':l['bones']})
open(LD+'data.js','w').write('const LAYERS = '+json.dumps(out)+';\n')

if os.environ.get('SOI'):np.save(os.environ['SOI'],own)
