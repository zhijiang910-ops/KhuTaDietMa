# Đăng ký bind pose: chạy SAU cut.py. Lấy ảnh master làm stencil cố định (420x750, không dời, không thu phóng) và ép các lớp ghép lại đúng từng điểm master.
#  1) phần vẽ bù không được thò ra ngoài bóng master   2) viền phủ của lớp trên không được đè lên chỗ master không phải nét đen
#  3) mọi điểm đang lộ ra = đúng màu master            4) chỗ master có mà ghép bị thủng: trả điểm đó cho lớp hông nằm sau
import os,json,re,numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));LD=ROOT+'/vo-sinh/';H,W=750,420
src=open(LD+'data.js').read();meta=json.loads(src[src.index('['):src.rindex(']')+1])
A=np.asarray(Image.open(ROOT+'/assets/dang_dau_tien.png').convert('RGB')).astype(float);lum=A.mean(2);sat=A.max(2)-A.min(2)
# bóng master: cùng cách tách nền với cut.py
bgc=(lum>15)&(lum<52)&(sat<12);lab,_=nd.label(bgc);keep={*lab[0],*lab[-1],*lab[:,0],*lab[:,-1]}
for s in [(140,440),(225,650),(222,700),(300,436),(131,470)]:keep.add(lab[s[1],s[0]])
keep.discard(0);bg=np.isin(lab,list(keep))
MS=ROOT+'/assets/master_tach_nen.png'
if os.path.exists(MS):M=np.asarray(Image.open(MS).convert('RGBA')).astype(float)
else:raise SystemExit('thiếu assets/master_tach_nen.png')
# 0) túi nền kín giữa tay A và vạt áo: màu đúng bằng nền (42,40,43) nhưng bị viền đen bao kín nên lần tách trước giữ nhầm thành áo
pk,_=nd.label((np.abs(A-np.array([41,39,42])).max(-1)<9)&(M[...,3]>0));tui=pk==pk[440,135] if pk[440,135] else np.zeros((H,W),bool)
if tui.any():
    ring=nd.binary_dilation(tui,iterations=2)&~tui&(sat<14);M[...,3][tui]=0;M[...,3][ring]=np.minimum(M[...,3][ring],((41-lum[ring])/33*255).clip(0,255));M[...,:3][ring]=0
    Image.fromarray(M.round().astype('uint8'),'RGBA').save(MS);print('đục túi nền',int(tui.sum()),'điểm')
ma=M[...,3]
L={}
for l in meta:
    c=np.zeros((H,W,4));i=np.asarray(Image.open(LD+l['n']+'.png').convert('RGBA')).astype(float);c[l['y']:l['y']+l['h'],l['x']:l['x']+l['w']]=i;L[l['n']]=c
hid={'eyeShut','shout','footAs'};order=[l['n'] for l in meta if l['n'] not in hid]
mlum=M[...,:3].mean(2)
def comp(ks):
    o=np.zeros((H,W,4))
    for k in ks:
        a=L[k][...,3:]/255;o[...,:3]=L[k][...,:3]*a+o[...,:3]*(1-a);o[...,3:]=a+o[...,3:]*(1-a)
    return o
for k in order: L[k][...,3]=np.minimum(L[k][...,3],np.where(ma>0,np.maximum(ma,0),0))          # 1
ink=mlum<46
for idx in range(len(order)-1,0,-1):                                                            # 2
    k=order[idx];c=L[k];dark=(c[...,:3].mean(2)<30)&(c[...,3]>0);below=np.maximum.reduce([L[q][...,3] for q in order[:idx]])
    covered=np.maximum.reduce([L[q][...,3] for q in order[idx+1:]]) if idx+1<len(order) else np.zeros((H,W))
    bad=dark&(ma>200)&(mlum>52)&(below>150)&(covered<60);c[...,3][bad]=0
    soft=dark&~bad&(ma>200)&(mlum>=40)&(mlum<=52)&(below>150)&(covered<60);c[...,3][soft]*=.5
o=comp(order);hole=(ma>0)&(o[...,3]*255<ma-20)                                                   # 4
big=nd.binary_opening(hole,np.ones((4,4)));big=nd.binary_dilation(big,iterations=2)&hole          # mảng thật sự thủng: phần tà áo sau tay, đi theo tà A
near=np.full((H,W),-1);best=np.full((H,W),1e9)
for i,k in enumerate(order):                                                                    # điểm mép mảnh: trả cho đúng lớp nằm sát nó nhất
    d=nd.distance_transform_edt(L[k][...,3]<120)
    z=d<best;best[z]=d[z];near[z]=i
for i,k in enumerate(order):
    z=(hole&~big&(near==i))|(big if k=='skA' else False);c=L[k];c[...,:3][z]=M[...,:3][z];c[...,3][z]=ma[z]
o=comp(order);df=np.abs(o[...,:3]-M[...,:3]).max(-1);todo=(ma>0)&(df>2)
top=np.full((H,W),-1)
for i,k in enumerate(order): top[L[k][...,3]>25]=i
for i,k in enumerate(order):                                                                    # 3
    z=todo&(top==i)&(ma>0);c=L[k];c[...,:3][z]=M[...,:3][z];c[...,3][z]=np.maximum(c[...,3][z],ma[z])
for i,k in enumerate(order):                                                                    # 5: mẩu rời dưới 60 điểm sẽ thành đốm bay khi cử động
    lb,n=nd.label(L[k][...,3]>20,np.ones((3,3)));sz=nd.sum(np.ones((H,W)),lb,range(1,n+1))
    for j,q in enumerate(sz):
        if q>=60 or n<2: continue
        z=lb==j+1;g=nd.binary_dilation(z,iterations=3);to=max((x for x in order if x!=k),key=lambda x:(L[x][...,3]>120)[g].sum());c=L[to]
        if order.index(to)<order.index(k) or top[z].max()==i:
            v=z&(top==i);c[...,:3][v]=L[k][...,:3][v];c[...,3][v]=np.maximum(c[...,3][v],L[k][...,3][v])
        L[k][...,3][z]=0;print('chuyển mẩu rời',k,'->',to,int(q))
# 6: điểm nằm nhầm lớp. Dây đai nâu và da tay dính trên vạt B trả về tail / armB2; gai mép dưới 3 px trả cho lớp kề; khe hở mảnh trong vạt áo lấp bằng đúng màu master
def day(k,to,z):
    a=L[k];c=L[to];v=z&(top==order.index(k));c[...,:3][v]=M[...,:3][v];c[...,3][v]=np.maximum(c[...,3][v],a[...,3][v]);a[...,3][z]=0
    if z.any(): print('trả điểm',k,'->',to,int(z.sum()))
top=np.full((H,W),-1)
for i,k in enumerate(order): top[L[k][...,3]>25]=i
c=L['skB'];on=c[...,3]>20;rb=c[...,0]-c[...,2];nau=nd.binary_opening(on&(rb>12)&(c[...,0]>30),np.ones((2,2)));vai=nd.binary_opening(on&(rb<6)&(c[...,:3].mean(2)>45),np.ones((3,3)))
if nau.sum()>40:
    da=nau&(c[...,0]>140);dv=nd.distance_transform_edt(~vai);dn=nd.distance_transform_edt(~nau);xa=on&~vai&(dv>6)&(dn<9);da2=nd.distance_transform_edt(~da)<nd.distance_transform_edt(~(nau&~da)) if da.any() else np.zeros((H,W),bool)
    day('skB','armB2',(xa|nau)&da2);day('skB','tail',(xa|nau)&~da2)
top=np.full((H,W),-1)
for i,k in enumerate(order): top[L[k][...,3]>25]=i
yy,xx=np.mgrid[-3:4,-3:4];dia=xx**2+yy**2<=10
for k in ['torso','skB','belt','pouch']:
    on=L[k][...,3]>60;gai=on&~nd.binary_opening(on,dia);lb,n=nd.label(gai,np.ones((3,3)))
    for j in range(1,n+1):
        z=lb==j
        if z.sum()<8: continue
        g=nd.binary_dilation(z,iterations=2);to=max((x for x in order if x!=k),key=lambda x:(L[x][...,3]>120)[g].sum())
        if (top[z]==order.index(k)).any(): day(k,to,z)
        else: L[k][...,3][z]=0
tr=(ma==0)&nd.binary_fill_holes(ma>0);lt,_=nd.label(tr);tr=lt==lt[440,135] if lt[440,135] else tr&False   # viền quanh túi nền là nét của tay, không phải của áo
if tr.any():
    v=nd.binary_dilation(tr,iterations=6);on=L['skA'][...,3]>150;z=v&(L['skA'][...,3]>0)&~nd.binary_opening(on,dia)
    for i,k in enumerate(order): top[L[k][...,3]>25]=i
    sat_tay=nd.binary_dilation(nd.binary_opening(np.maximum(L['armA2'][...,3],L['armA1'][...,3])>150,dia),iterations=2);bo=z&~sat_tay;L['skA'][...,3][bo]=0;M[...,3][bo]=0;Image.fromarray(M.round().astype('uint8'),'RGBA').save(MS);day('skA','armA2',z&sat_tay)
for k in ['skA','skB']:
    on=L[k][...,3]>200;khe=nd.binary_closing(on,dia)&~on&(ma>200);c=L[k];c[...,:3][khe]=M[...,:3][khe];c[...,3][khe]=ma[khe]
for k in order:
    lb,n=nd.label(L[k][...,3]>20,np.ones((3,3)));sz=nd.sum(np.ones((H,W)),lb,range(1,n+1))
    if n<2: continue
    for j,q in enumerate(sz):
        if q>=60: continue
        z=lb==j+1;g=nd.binary_dilation(z,iterations=3);sc={x:(L[x][...,3]>120)[g].sum() for x in order if x!=k};to=max(sc,key=sc.get);v=z&(ma>0)
        L[k][...,3][z]=0
        if sc[to]>0: L[to][...,:3][v]=M[...,:3][v];L[to][...,3][v]=np.maximum(L[to][...,3][v],ma[v])
for k in ['armA1','armA2']:   # bụi mờ dính quanh tay
    on=L[k][...,3]>90;lo=nd.binary_dilation(nd.binary_opening(on,dia),iterations=2);L[k][...,3][~lo]=0
o=comp(order);df=np.abs(o[...,:3]-M[...,:3]).max(-1);top=np.full((H,W),-1)
for i,k in enumerate(order): top[L[k][...,3]>25]=i
for i,k in enumerate(order):
    z=((ma>60)&(df>2))&(top==i);c=L[k];c[...,:3][z]=M[...,:3][z];c[...,3][z]=np.maximum(c[...,3][z],ma[z])
new=[]
for l in meta:
    c=L[l['n']]
    if l['n'] in hid: new.append(l);continue
    ys,xs=np.nonzero(c[...,3]>0);b=(max(0,xs.min()-3),max(0,ys.min()-3),min(W,xs.max()+4),min(H,ys.max()+4));Image.fromarray(c.clip(0,255).round().astype('uint8'),'RGBA').crop(b).save(LD+l['n']+'.png');new.append({**l,'x':int(b[0]),'y':int(b[1]),'w':int(b[2]-b[0]),'h':int(b[3]-b[1])})
open(LD+'data.js','w').write('const LAYERS = '+json.dumps(new)+';\n')
o=comp(order);u=ma>127;print('điểm lệch >8:',round((np.abs(o[...,:3]*1-M[...,:3]).max(-1)[u]>8).mean()*100,2),'%')
