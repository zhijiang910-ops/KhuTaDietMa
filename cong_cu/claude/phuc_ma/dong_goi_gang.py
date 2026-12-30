"""Đóng gói Phục Ma ĐEO GĂNG (24 khung bo_gang) cho game: python3 cong_cu/claude/phuc_ma/dong_goi_gang.py
Ra game/assets_v2/phuc_ma/{atlas,vfx_ab}.webp + game/view/hero_pm_data.js. Chỉ tách nền, thu cả hình, kéo màu về MASTER_GANG, đặt vị trí. Không cắt ghép nhân vật."""
import os,json,numpy as np
I_=os.path.dirname(os.path.abspath(__file__));import sys;sys.path.insert(0,I_)
src=open(I_+'/khung_chatgpt.py').read();src=src[:src.index("c=[thu(")].replace("N=I+'chatgpt_30_12/'","N=I+'bo_gang/'").replace('__file__',"I_+'/x.py'");exec(src)
from dong_mau import tk5,keo5
R=os.path.abspath(I_+'/../../..')+'/';G=tk5(np.array(thu(key('../master/MASTER_GANG.png')[0].astype('float32'),3.754)),77)
# file, tỉ lệ thu, [(tên khung, cách đặt x, ranh tóc/áo theo chiều cao)]; đặt x: ('chan',px) mép trái bàn chân sau; ('trai',px) mép trái hình; ('giua',px) giữa bàn chân trụ. px tính từ neo.
L=[('B3_dung',3.52,[('dung1',('chan',-56),.38),('dung2',('chan',-56),.38),('dung3',('chan',-56),.38)]),
 ('C3_chay_a',3.05,[('chay1',('trai',-69),.38),('chay2',('trai',-54),.38),('chay3',('trai',-72),.38)]),
 ('C4_chay_b',3.05,[('chay4',('trai',-65),.38),('chay5',('trai',-52),.38),('chay6',('trai',-80),.38)]),
 ('C1_dam_xa',3.78,[('a1',('chan',-56),.38),('a2',('chan',-56),.38)]),
 ('C2_dam_gan',3.76,[('b1',('chan',-56),.36),('b2',('chan',-56),.38)]),
 ('C8_da',3.36,[('da1',('giua',-22),.36),('da2',('giua',-22),.36),('da3',('giua',-22),.36)]),
 ('C5_chuong',3.70,[('x1',('chan',-52),.44),('x2',('chan',-52),.57)]),
 ('C6_phanh_trung_don',3.18,[('phanh',('chan',-52),.40),('dau1',('chan',-50),.36),('dau2',('chan',-54),.44)]),
 ('C7_guc',2.98,[('guc1',('trai',-90),.41),('guc2',('trai',-102),.48),('guc3',('trai',-120),None)])]
F={}
for f,z,K in L:
  q=key(f+'.png');assert len(q)==len(K),(f,len(q))
  for m,(n,(kieu,px),yt) in zip(q,K):
    m=thu(m.astype('float32'),z);a=np.array(m);A=a[...,3]>128;x=np.where(A[-9:].any(0))[0];c=np.where(np.diff(x)>4)[0];x=x[:c[0]+1] if len(c) else x
    ox=px if kieu=='trai' else px-int(x[0]) if kieu=='chan' else px-round((x[0]+x[-1])/2)
    if yt:a=keo5(a,G,round(m.height*yt))
    else:   # nằm ngang: đầu bên trái, tóc/áo chia theo chiều ngang nên xoay ảnh rồi kéo
      a=np.rot90(keo5(np.ascontiguousarray(np.rot90(a,-1)),G,round(m.width*.44)),1)
    r={'im':Image.fromarray(np.ascontiguousarray(a)),'ox':ox,'oy':-m.height}
    if n in('a2','b2'):
      al=np.array(m)[...,3]>128;al=al[round(m.height*.3):round(m.height*.55)];x=int(np.where(al.any(0))[0].max());y=np.where(al[:,x-6])[0];r['fist']=[x+ox,round(m.height*.3+(y.min()+y.max())/2)-m.height]
    F[n]=r;print(n,m.size,ox,r.get('fist',''))
def xep(rec,W):
  x=y=h=0
  for r in sorted(rec,key=lambda r:-r['im'].height):
    w,hh=r['im'].size
    if x+w+2>W:x=0;y+=h+2;h=0
    r['p']=(x,y);x+=w+2;h=max(h,hh)
  A=Image.new('RGBA',(W,y+h))
  for r in rec:A.paste(r['im'],r['p'])
  return A
ten=list(F);rec=[F[n] for n in ten];A=xep(rec,2048);O=R+'game/assets_v2/phuc_ma/';A.save(O+'atlas.webp',lossless=True,quality=90,method=6)
i=lambda *a:[ten.index(n) for n in a]
an={'idle':{'f':i('dung1','dung2','dung1','dung3'),'ms':[230,260,230,280]},'run':{'f':i(*['chay%d'%k for k in range(1,7)]),'ms':[80]*6},'run_stop':{'f':i('phanh','dung3'),'ms':[150,140]},
 'punch_left':{'f':i('a1','a2'),'ms':[60,240]},'punch_right':{'f':i('b1','b2'),'ms':[60,240]},'kick':{'f':i('da1','da2','da3'),'ms':[120,200,100]},'hit':{'f':i('dau1','dau2'),'ms':[170,250]},
 'death':{'f':i('guc1','guc2','guc3'),'ms':[170,190,600]},'slam':{'f':i('x1','x2'),'ms':[380,420]}}
D={'f':[[*r['p'],*r['im'].size,r['ox'],r['oy'],*r.get('fist',[])] for r in rec],'an':an}
# ---- VFX A, B tả thực: mỗi khung 2 lớp (sau người, trước người), điểm gốc = đầu nắm đấm, 2 px ảnh = 1 px sprite
sys.argv=['x','/tmp'];os.chdir(R)
import thu_vfx_moi as T
K=2;W=520;OX,OY=300,210
def tam():return np.zeros((420,W,4),'float32')
def dat2(C,q,cx,cy,cao,g,X,Y,m,mo=1):   # q: ô đã nhân alpha; m: hàm mặt nạ theo x (px sprite tính từ gốc)
  z=g/(cao*K);im=np.array(thu(q,z)).astype('float32');x0=round(OX+X*K-cx/z);y0=round(OY+Y*K-cy/z);h,w=im.shape[:2]
  for j in range(max(0,-y0),min(h,420-y0)):
    a=max(0,-x0);b=min(w,W-x0);xs=(np.arange(a+x0,b+x0)-OX)/K;al=im[j,a:b,3:]/255*np.clip(m(xs),0,1)[:,None]*mo;d=C[j+y0,a+x0:b+x0];o_=al+d[:,3:]*(1-al)
    d[:,:3]=(im[j,a:b,:3]*al+d[:,:3]*d[:,3:]*(1-al))/np.maximum(o_,1e-4);d[:,3:]=o_
V=[]
def luu(C):
  a=C.copy();a[...,3]*=255;im=Image.fromarray(np.clip(a,0,255).astype('uint8'));b=im.getchannel('A').point(lambda v:255*(v>5)).getbbox()
  if not b:return -1
  V.append({'im':im.crop(b),'ox':b[0]-OX,'oy':b[1]-OY});return len(V)-1
def cat(q,x0,x1):x=np.arange(q.shape[1]);return q*(np.clip((x-x0)/8,0,1)*np.clip((x1-x)/8,0,1))[None,:,None]
VA=[];VB=[]
for j in range(5):
  s_,t_=tam(),tam()
  for v,cao,X,Y in((0,T.NHO*(.92 if j==1 else 1),-48,3),(1,T.LON*(.62 if j==0 else .92 if j==1 else 1),-12,0)):
    if not T.KH[j][v]:continue
    x0,x1,cx,cy,g=T.KH[j][v];q=cat(T.Q[j],x0,x1)
    if j>2:q=np.clip(q*1.35,0,1)   # lúc vỡ: đậm hơn để không chìm trên nền tối
    tr=lambda xs,X=X,v=v:np.maximum(np.clip((X-xs)/2+.5,0,1),np.clip((xs+3)/2,0,1) if v else 0)
    dat2(s_,q,cx,cy,cao,g,X,Y,lambda xs,tr=tr:1-tr(xs));dat2(t_,q,cx,cy,cao,g,X,Y,tr)
  VA.append([luu(s_),luu(t_)])
QB=T.den(T.D+'T2_don_b.png');a=np.array(Image.open(T.D+'T2_don_b_tan.png').convert('RGB'));Image.fromarray(a[:,576:1152]).save('/tmp/_tan.png')
b=np.array(Image.open('/tmp/_tan.png')).astype('float32')/255;mx=np.clip((b.max(2)-.03)/.97,0,1);al=np.clip(mx*2,0,1);tan=np.dstack([np.clip(b/np.maximum(al,.02)[...,None],0,1)*al[...,None],al])
tr=lambda xs:np.clip((xs+5)/6,0,1);ca=416*.42;moi=[[(QB[0],284,212,416,1)],[(QB[1],278,212,416,1)],[(QB[2],284,212,416,1)],[(QB[2],284,212,416,.5),(tan,400,288,576,1)],[(tan,400,288,576,.8)]]
for L_ in moi:
  s_,t_=tam(),tam()
  for q,cx,cy,g,mo in L_:dat2(s_,q,cx,cy,ca,g,0,0,lambda xs:1-0*xs,mo);dat2(t_,q,cx,cy,ca,g,0,0,tr,mo)
  VB.append([luu(s_),luu(t_)])
B=xep(V,2048);B.save(O+'vfx_ab.webp',quality=92,method=6,alpha_quality=95)
D['v']=[[*r['p'],*r['im'].size,r['ox'],r['oy']] for r in V];D['vk']=K;D['va']=VA;D['vb']=VB
open(R+'game/view/hero_pm_data.js','w').write('/* Tạo bởi cong_cu/claude/phuc_ma/dong_goi_gang.py, đừng sửa tay. f: [x,y,rộng,cao,lệch neo x,lệch neo y,(đầu nắm đấm x,y)]; v: lớp hiệu ứng, vk px ảnh = 1 px sprite; va, vb: [lớp sau, lớp trước] từng khung */\nwindow.PM8_DATA='+json.dumps(D,separators=(',',':'))+';\n')
for n in('atlas','vfx_ab'):print(n,Image.open(O+n+'.webp').size,os.path.getsize(O+n+'.webp')//1024,'KB')
