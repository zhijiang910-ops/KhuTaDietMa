import os as _o
ROOT=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)));TMP=_o.path.join(ROOT,'out');_o.makedirs(TMP,exist_ok=True)
# Cat nhan vat tu assets/dang_dau_tien.png thanh 23 lop, ve bu phan khuat, ghi PNG + data.js vao vo-sinh/
from PIL import Image,ImageDraw,ImageFilter
import numpy as np,json,os
from scipy import ndimage as nd
im=Image.open(ROOT+'/assets/dang_dau_tien.png').convert('RGB');A=np.asarray(im).astype(float);H,W=A.shape[:2]
lum=A.mean(2);sat=A.max(2)-A.min(2)
# nền: nối từ mép và từ các khe kín
bgc=(lum>15)&(lum<52)&(sat<12)
lab,n=nd.label(bgc);keep=set()
for x in range(W):keep|={lab[0,x],lab[H-1,x]}
for y in range(H):keep|={lab[y,0],lab[y,W-1]}
for s in [(140,440),(225,650),(222,700),(300,436),(131,470)]:keep.add(lab[s[1],s[0]])
keep.discard(0);bg=np.isin(lab,list(keep));near=nd.binary_dilation(bg,iterations=3)
al=np.ones((H,W));yy=np.arange(H)[:,None]*np.ones((1,W))
soft=np.where(yy>704,np.clip((13-lum)/8,0,1),np.clip((30-lum)/22,0,1))
al[bg]=0;ring=near&~bg;al[ring]=np.minimum(1,np.where(lum[ring]<45,soft[ring],1))
al[bg&nd.binary_dilation(~bg)]=soft[bg&nd.binary_dilation(~bg)]*.9
RGB=A.copy();e=(near)&(lum<45);RGB[e]=[8,6,7]
def poly(p,S=4):
    m=Image.new('L',(W*S,H*S));ImageDraw.Draw(m).polygon([(x*S,y*S) for x,y in p],fill=255);return np.asarray(m.resize((W,H),1)).astype(float)/255
def under(shapes):
    S=4;c=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(c)
    for p,col,o in shapes:
        q=[(x*S,y*S) for x,y in p]
        # bo cong bằng Chaikin
        for _ in range(3):q=[t for i in range(len(q)) for a,b in [(q[i],q[(i+1)%len(q)])] for t in [(a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75)]]
        d.polygon(q,fill=col+(255,))
        if o:d.line(q+[q[0],q[1]],fill=(8,6,7,255),width=o*S,joint='curve')
    c=c.resize((W,H),1);return np.asarray(c).astype(float)
BL=(84,98,114);BLD=(66,77,92);SK=(236,184,146);SKD=(188,124,98);PT=(52,46,47);WR=(214,194,174);BR=(112,78,50);HR=(38,32,33);SH=(38,36,37)
P={
'pony':([(198,56),(180,58),(160,68),(143,84),(138,92),(122,112),(110,135),(105,160),(107,180),(118,200),(122,232),(100,245),(0,245),(0,0),(200,0)],[([(125,75),(200,45),(200,90),(160,130),(112,170),(100,130)],HR,0)]),
'head':([(143,84),(160,68),(180,58),(198,54),(230,50),(262,57),(268,46),(290,48),(308,75),(308,90),(348,118),(348,185),(328,185),(326,226),(302,236),(300,247),(277,270),(255,276),(235,271),(218,267),(203,261),(188,252),(183,250),(182,266),(155,268),(134,254),(144,242),(126,220),(116,200),(107,180),(105,160),(110,135),(122,112),(138,92)],[]),
'torso':([(184,254),(205,267),(235,274),(243,270),(262,290),(272,297),(283,318),(288,345),(289,380),(291,405),(285,416),(165,416),(164,400),(165,385),(178,368),(179,345),(172,322),(160,305),(145,298),(131,300),(150,286),(165,281),(170,260),(184,260)],[([(182,225),(240,225),(246,300),(215,300),(182,275)],SKD,0),([(172,280),(150,296),(143,340),(148,385),(160,420),(286,420),(292,380),(290,330),(268,294)],BLD,7)]),
'belt':([(163,412),(287,413),(290,438),(286,446),(250,452),(212,449),(163,443)],[([(166,415),(284,415),(285,442),(166,442)],(70,48,38),6),([(172,425),(278,425),(278,440),(172,440)],(166,124,78),4)]),
'pouch':([(181,424),(210,421),(215,438),(209,450),(218,475),(211,496),(196,509),(178,510),(160,502),(151,482),(157,463),(174,449),(180,440)],[]),
'tail':([(270,445),(283,443),(303,480),(301,488),(284,495),(276,470)],[([(268,436),(284,436),(286,452),(274,454)],BR,0)]),
'skA':([(162,443),(212,449),(247,452),(248,480),(240,520),(237,554),(138,536),(139,526),(150,478)],[([(150,424),(176,424),(166,534),(118,546),(121,522),(136,478)],BLD,7),([(152,420),(250,420),(250,480),(236,546),(140,530),(146,480)],(93,107,121),0),([(160,440),(164,440),(153,484),(141,533),(136,533),(148,482)],(8,6,7),0)]),
'skB':([(249,452),(286,446),(296,440),(314,465),(312,490),(329,536),(262,554),(256,520),(250,480)],[([(250,425),(290,425),(303,470),(317,530),(262,548)],BL,0)]),
'armA1':([(131,300),(145,298),(160,305),(172,322),(179,345),(178,368),(165,385),(166,395),(162,412),(158,427),(140,428),(133,408),(115,397),(95,396),(88,410),(68,395),(74,374),(88,354),(96,348),(96,336),(108,320),(118,303)],[]),
'armA2':([(95,396),(115,397),(133,408),(140,422),(127,458),(140,485),(138,505),(126,520),(95,527),(64,500),(66,478),(79,455),(83,420),(88,405)],[([(90,420),(90,386),(104,371),(124,371),(139,388),(138,424)],SKD,7)]),
'armB1':([(272,297),(287,301),(308,328),(315,352),(322,358),(336,385),(333,402),(310,413),(286,422),(289,380),(288,345),(283,318)],[([(262,300),(290,300),(306,340),(302,380),(284,385),(262,360)],BLD,7)]),
'armB2':([(286,422),(310,413),(323,404),(337,440),(355,470),(361,495),(350,518),(330,525),(316,510),(311,490),(314,470),(309,460),(290,438)],[([(292,425),(290,390),(306,376),(322,388),(326,412)],SKD,7)]),
'pantA':([(120,543),(136,537),(237,554),(228,556),(221,575),(217,602),(212,622),(190,634),(150,632),(120,622),(98,597),(98,580),(110,555)],[([(122,560),(128,480),(172,458),(222,480),(222,570)],PT,7)]),
'pantB':([(228,554),(240,545),(262,554),(329,536),(332,560),(341,590),(328,614),(312,627),(285,634),(248,632),(224,608),(221,575)],[([(228,570),(224,480),(268,458),(312,480),(326,560)],PT,7)]),
'shinA':([(112,622),(122,620),(150,632),(192,634),(180,655),(174,680),(168,692),(140,683),(118,687),(108,682),(113,660)],[([(120,634),(126,592),(152,580),(180,592),(184,640)],WR,6),([(120,676),(166,676),(162,712),(122,712)],WR,0)]),
'shinB':([(246,632),(285,634),(317,623),(317,660),(314,680),(300,682),(285,687),(260,686),(254,670)],[([(252,640),(256,592),(282,580),(306,592),(312,630)],WR,6),([(264,676),(308,676),(302,712),(266,712)],WR,0)]),
'footA':([(108,684),(118,687),(140,683),(168,692),(175,705),(180,738),(94,738),(95,708)],[]),
'footB':([(254,686),(285,687),(300,682),(318,678),(337,690),(356,702),(364,734),(250,734)],[]),
}
L={}
BLUE=(A[...,2]>A[...,0]+8);SKIN=(A[...,0]>A[...,2]+50)
# (độ tối, điểm lấy màu, độ sáng màu nền cũ, vùng áp dụng)
FILL={'skA':[(1,BLUE,78,'')],'skB':[(1,BLUE,98,'')],'torso':[(.84,BLUE,78,'vai'),(.92,SKIN,136,'da')],'armB1':[(.92,BLUE,78,'')],'armA2':[(.97,SKIN,136,'')],'armB2':[(.95,SKIN,136,'')]}
NOISE=nd.gaussian_filter(np.random.default_rng(3).normal(0,1,(H,W)),2.2)*.11
GL={t:nd.label(((lum>=t)|(sat>=22))&~bg) for t in(18,30)}
disk=lambda r:(lambda a,b:a*a+b*b<=r*r)(*np.ogrid[-int(r+1):int(r+2),-int(r+1):int(r+2)])
EXC={'skA':'pouch','belt':'pouch','skB':'tail'}
def close(m,r):
    q=np.pad(m,20);return nd.binary_closing(q,disk(r))[20:-20,20:-20]
for k,(p,u) in P.items():
    pm=poly(p)>.5;glab,gn=GL[18 if k[:3] in('pan','foo') else 30];gsz=np.bincount(glab.ravel())
    if k in EXC:
        ex=poly(P[EXC[k]][0])>.5;pm&=~nd.binary_dilation(ex,disk(3))
    core=pm&(glab>0);ins=np.bincount(glab[core],minlength=gn+1)
    for c in np.nonzero(ins)[0]:
        if ins[c]<.4*gsz[c] and ins[c]<420 or ins[c]<5:core&=glab!=c
    if k in('pony','head'):
        bad=pm&(glab>0)&~core;core=pm&~bg&~nd.binary_dilation(bad,disk(2));lb,q=nd.label(core);core=lb==np.argmax(np.bincount(lb.ravel())[1:])+1
    core=nd.binary_fill_holes(close(core,7))&~bg
    if k in EXC:core&=~ex
    out=under(u) if u else np.zeros((H,W,4))
    dist=nd.distance_transform_edt(~core);band=np.clip(7.2-dist,0,1)*(dist>0)
    if k in FILL: # vá theo màu vải, da ở quanh chỗ khuất thay cho một màu phẳng
        warm=out[...,0]>out[...,2]+30;new=out.copy()
        for dim,ok,flat,where in FILL[k]:
            good=core&(lum>58)&ok&~nd.binary_dilation((lum<40),disk(2));wt=np.zeros((H,W));cs=np.zeros((H,W,3))
            for r,g in((5,1.),(14,.05),(40,.002)):
                wt+=g*nd.gaussian_filter(good*1.,r);cs+=g*np.dstack([nd.gaussian_filter(A[...,i]*good,r) for i in range(3)])
            cs=cs/np.maximum(wt,1e-9)[...,None]*dim*(1+NOISE[...,None]);t=np.clip((out[...,:3].mean(2)-7)/(flat-7),0,1)[...,None]
            z=warm if where=='da' else ~warm if where=='vai' else np.ones((H,W),bool);new[z,:3]=(np.array([8,6,7])*(1-t)+cs*t)[z]
        out=new
    inner=nd.binary_erosion(out[...,3]>200,disk(4)) if u else np.zeros((H,W),bool)
    band=np.where(inner,0,band)
    if k in EXC:band=np.where(ex&(out[...,3]>100),0,band)
    if k=='head': # dưới cằm: bỏ da cổ và viền phủ, vẽ lại nét cằm mảnh dần theo nét gốc
        neck=poly([(183,250),(189,255),(196,258.5),(203,261.5),(218,267),(235,271.5),(246,275),(258,276.5),(258,292),(183,292)])>.5
        core&=~neck;jaw=poly([(181,246),(189,252.5),(203,259),(218,264),(236,268.5),(248,271),(248,276),(235,275),(218,270),(203,263.5),(189,256),(181,250)]);band=np.where(neck,0,band)
    a=np.where(core,1.,band)*al
    if k in FILL:a=np.where(inner&core,np.clip(nd.distance_transform_edt(core)/3.5,0,1),a)
    # làm mềm mép cắt
    col=RGB.copy();nb=(~core)&(lum>=22);col[nb]=[8,6,7]
    if k=='head':col=col*(1-jaw[...,None])+np.array([8,6,7])*jaw[...,None];col[neck]=[8,6,7];a=np.maximum(a,jaw)
    a=a[...,None];ua=out[...,3:]/255;ra=a+ua*(1-a);c=(col*a+out[...,:3]*ua*(1-a))/np.maximum(ra,1e-4)
    L[k]=Image.fromarray(np.dstack([c,ra[...,0]*255]).clip(0,255).astype('uint8'),'RGBA')
# mặt: nhắm mắt, hô
def patch(shapes,blurpoly=None):
    c=Image.fromarray(under(shapes).astype('uint8'),'RGBA');return c
S=4;c=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(c)
def curve(pts,w,col=(12,8,9,255)):
    q=[]
    (x0,y0),(x1,y1),(x2,y2)=pts
    for i in range(31):
        t=i/30;q.append((S*((1-t)**2*x0+2*t*(1-t)*x1+t*t*x2),S*((1-t)**2*y0+2*t*(1-t)*y1+t*t*y2)))
    for i,(x,y) in enumerate(q):
        r=S*w/2*(.55+.45*np.sin(np.pi*i/30));d.ellipse([x-r,y-r,x+r,y+r],fill=col)
sk=tuple(int(v) for v in A[232,215])+(255,);sk2=tuple(int(v) for v in A[200,262])+(255,)
d.polygon([(S*x,S*y) for x,y in [(193,192),(205,188),(225,189),(238,196),(247,204),(243,214),(236,222),(222,225),(208,220),(198,206)]],fill=sk)
d.polygon([(S*x,S*y) for x,y in [(270,201),(273,192),(284,188),(296,190),(296,206),(293,216),(286,223),(277,223),(271,214)]],fill=sk2)
curve([(197,206),(218,224),(242,212)],6.5);curve([(272,213),(283,221),(294,207)],6)
L['eyeShut']=c.resize((W,H),1)
c=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(c)
d.ellipse([S*243,S*239,S*268,S*256],fill=tuple(int(v) for v in A[238,250])+(255,))
d.polygon([(S*x,S*y) for x,y in [(243,241),(256,237),(270,239),(270,250),(262,260),(249,259),(243,251)]],fill=(12,8,9,255));d.polygon([(S*x,S*y) for x,y in [(246,243),(256,240),(267,242),(267,249),(260,257),(250,256),(246,250)]],fill=(110,34,36,255));d.polygon([(S*x,S*y) for x,y in [(247,243),(256,240),(267,242),(266,245),(248,246)]],fill=(245,238,228,255))
L['shout']=c.resize((W,H),1)
f=L['footB'];L['footAs']=Image.new('RGBA',(W,H));L['footAs'].paste(f,(-138,0))
pel=Image.fromarray(under([([(178,440),(282,440),(290,500),(280,535),(225,552),(180,535),(172,500)],PT,6)]).astype('uint8'),'RGBA');L['pelvis']=pel
# lòng ống tay A: nằm sau cẳng tay, che miệng ống khi gập khuỷu
L['cuffA']=Image.fromarray(under([([(86,390),(100,384),(122,389),(143,404),(145,418),(134,425),(108,418),(88,406)],(104,88,80),6)]).astype('uint8'),'RGBA')
DRAW=['pony','armB2','armB1','pelvis','shinB','footB','pantB','skB','shinA','footA','footAs','pantA','torso','skA','belt','tail','pouch','head','eyeShut','shout','cuffA','armA2','armA1']
BONE={'pony':['pony1','pony2','pony3'],'head':['head'],'eyeShut':['head'],'shout':['head'],'torso':['chest','hip'],'belt':['hip'],'pelvis':['hip'],'skA':['hip','skA'],'skB':['hip','skB'],'pouch':['pouch'],'tail':['tail'],'armA1':['armA1'],'cuffA':['armA1'],'armA2':['armA2'],'armB1':['armB1'],'armB2':['armB2'],'pantA':['thA'],'pantB':['thB'],'shinA':['shA'],'shinB':['shB'],'footA':['ftA'],'footAs':['ftA'],'footB':['ftB']}
def write_data(meta):
    m={l['n']:{**l,'bones':BONE[l['n']]} for l in meta};open(LD+'data.js','w').write('const LAYERS = '+json.dumps([m[k] for k in DRAW])+';\n')
order=['pony','armB2','armB1','pelvis','shinB','footB','pantB','shinA','footA','footAs','pantA','torso','skB','skA','belt','tail','pouch','head','eyeShut','shout','cuffA','armA2','armA1']
LD=ROOT+'/vo-sinh/';meta=[]
for k in order:
    b=L[k].getbbox();b=(max(0,b[0]-3),max(0,b[1]-3),min(W,b[2]+3),min(H,b[3]+3)) if k!='footAs' else b;L[k].crop(b).save(f'{LD}{k}.png');meta.append(dict(n=k,x=b[0],y=b[1],w=b[2]-b[0],h=b[3]-b[1]))
write_data(meta)
def comp(ks,off={},bgc=(143,190,150)):
    o=Image.new('RGBA',(W,H),bgc+(255,))
    for k in ks:o.alpha_composite(L[k])
    return o.convert('RGB')
r=comp([k for k in order if k not in('eyeShut','shout','footAs')]);f2=comp([k for k in order if k not in('footA',)])
sheet=Image.new('RGB',(420*3+30,750),(143,190,150));sheet.paste(r,(0,0));sheet.paste(f2,(430,0));sheet.paste(im,(860,0));sheet.save(TMP+'/cut_ghep.png')
sh=Image.new('RGBA',(1500,1050),(143,190,150,255));x=y=0;rh=0
for k in order:
    q=Image.open(f'{LD}{k}.png')
    if x+q.width>1490:x=0;y+=rh+8;rh=0
    sh.alpha_composite(q,(x,y));x+=q.width+10;rh=max(rh,q.height)
sh.convert('RGB').save(TMP+'/cut_manh.png')
