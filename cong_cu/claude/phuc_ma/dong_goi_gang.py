"""Đóng gói Phục Ma ĐEO GĂNG (24 khung bo_gang) cho game: python3 cong_cu/claude/phuc_ma/dong_goi_gang.py
Ra game/assets_v2/phuc_ma/{atlas,vfx_abc}.webp + game/view/hero_pm_data.js. Chỉ tách nền, thu cả hình, kéo màu về MASTER_GANG, đặt vị trí. Không cắt ghép nhân vật."""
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
 # X găng to (31/12): giơ tay, nhón chân sửa từ dáng đứng lh1 (D13); bổ tay làm sạch từ C5
 ('D21_x_gio_tay',5.67,[('x1',('chan',-56),.39),('x3',('chan',-56),.36)]),('D19_x_bo_tay',3.70*2496/1800,[('x2',('chan',-56),.57)]),
 ('C6_phanh_trung_don',3.18,[('phanh',('chan',-56),.40),('dau1',('chan',-56),.36),('dau2',('chan',-56),.44)]),
 ('C7_guc',2.98,[('guc1',('trai',-90),.41),('guc2',('trai',-102),.48),('guc3',('trai',-120),None)]),
 # Q ném châu găng to (31/12), tấm gửi đi phóng 1,35 lần tấm 3,4 px
 ('D15_nem',3.4*1.35/1.01,[('nem1',('chan',-56),.38),('nem2',('chan',-56),.38),('nem3',('chan',-56),.38)]),

 # C2 dậm chân găng to (31/12): tấm gửi đi phóng 1,35 lần tấm 3,4 px; dáng thu đòn dùng lh1
 ('D14_dam_chan',3.4*1.35/1.01,[('dam1',('chan',-27),.39),('dam2',('chan',-59),.40)]),
 # loạt đấm F găng to (31/12): tấm gửi đi phóng 1,42 lần tấm 3,4 px
 ('D13_dam_3',3.4*1.42/1.01,[('lh1',('chan',-56),.39),('lh2',('chan',-56),.39),('lh3',('chan',-56),.39)]),
 ('D13_dam_2',3.4*1.42/1.01,[('lh4',('chan',-56),.42),('lh5',('chan',-56),.39)]),
 # V đập găng, găng to (01/01), thay D5; tấm gửi đi phóng 1,25 lần tấm 4 px, về 2048 px
 ('D17_dap_gang',3.4*1.25*2048/1664,[('vg1',('chan',-56),.40),('vg3',('chan',-56),.40),('vg4',('chan',-56),.40),('vg2',('chan',-56),.40)]),
 ('D8_van_suc',3.2,[('vs4',('chan',-56),.38),('vs1',('chan',-56),.38),('vs5',('chan',-56),.38),('vs2',('chan',-56),.44),('vs3',('chan',-56),.44),('vs6',('chan',-56),.38)]),
 # F gồng tay găng to (31/12), thay vs1, vs3 của D8; tấm gửi đi phóng 1,35 lần tấm 3,4 px, về 2048 px
 ('D16_gong_f',3.4*1.35/1.01*2048/1664,[('vs1',('chan',-56),.39),('vs3',('chan',-56),.42)]),
 # chạy đấm: chân trùng khít 6 khung chạy (số lấy từ tach_chay_dam.py)
 ('D9a_chay_dam_xa_1',3.05,[('xd1',('trai',-65),.38),('xd2',('trai',-53),.38),('xd3',('trai',-71),.38)]),
 ('D9a_chay_dam_xa_2',3.05,[('xd4',('trai',-64),.38),('xd5',('trai',-51),.38),('xd6',('trai',-79),.38)]),
 ('D9b_chay_dam_gan_1',3.05,[('gd1',('trai',-64),.38),('gd2',('trai',-53),.38),('gd3',('trai',-71),.38)]),
 ('D9b_chay_dam_gan_2',3.05,[('gd4',('trai',-65),.38),('gd5',('trai',-52),.38),('gd6',('trai',-79),.38)]),
 # bay đá bản sửa găng, bỏ dải vải sau lưng (tấm 3,4 px mỗi px nhân vật)
 ('D12_bay_1',3.4,[('bay1',('trai',-87),.42),('bay2',('trai',-90),.48)]),('D12_bay_2',3.4,[('bay2b',('trai',-75),.40),('bay3',('trai',-78),.45)]),
 ('D11_dam_cuoi',3.4/1.045,[('vs6',('chan',-56),.38)]),   # thay vs6 của D8 (hai dải đỏ sau lưng)
 # Lướt 4 dáng găng to (01/01): nhún, bật, sải, phanh; tấm gửi đi phóng 1,2 lần tấm 3,5 px, về 2304 px, vá bằng va_luot.py
 ('D18_luot',3.5*1.2*2304/2496,[('ld1',('trai',-117),.40),('ld3',('trai',-126),.42),('ld2',('trai',-129),.42),('ld4',('trai',-90),.38)])]
# chỉnh tỉ lệ từng khung cho CỠ ĐẦU bằng khung đứng 1 (đo bằng do_dau.py; > 1 = đầu đang to, thu thêm). Thêm khung mới phải đo lại
KD={'dung2':.985,'chay1':1.01,'chay2':1.02,'chay3':.99,'chay5':.98,'chay6':.98,'a1':.99,'a2':1.02,'b1':.99,'b2':.99,'da1':.965,'da2':.965,'da3':.965,'phanh':1.02,'x2':1.175,
 'vs5':1.045,'vs6':1.045,**{'ld%d'%k:1.03 for k in range(1,5)},**{'vg%d'%k:.985 for k in range(1,5)},'xd1':1.014,'xd2':1.021,'xd3':.998,'xd4':1.003,'xd5':.996,'xd6':.999,'gd1':1.012,'gd2':1.019,'gd3':.998,'gd4':1.001,'gd5':.995,'gd6':.998}
import cv2
def chinh_do(a,g=None):   # kéo màu đỏ (đai, sọc, dây tay) về đúng khung đứng; g=None thì trả màu mẫu
    o=a[...,3]>220;Lb=cv2.cvtColor((a[...,:3]/255).astype('float32'),cv2.COLOR_RGB2LAB);l,x,y=Lb[...,0],Lb[...,1],Lb[...,2];h=np.degrees(np.arctan2(y,x))
    m=o&(x>24)&(l>22)&(h<48)&(l<58)
    if g is None:return Lb[m].mean(0)
    if m.sum()<60:return a
    w=np.clip((x-15)/9,0,1)*np.clip((l-14)/8,0,1)*np.clip((64-l)/6,0,1)*np.clip((54-h)/6,0,1);w=cv2.GaussianBlur(w.astype('float32'),(0,0),.5)*(w>0)
    for _ in range(3):
        m=(a[...,3]>220)&(Lb[...,1]>24)&(Lb[...,0]>22)&(Lb[...,0]<58)&(np.degrees(np.arctan2(Lb[...,2],Lb[...,1]))<48)
        if m.sum()<60:break
        Lb=Lb+(np.clip(g-Lb[m].mean(0),-6,6)*w[...,None]).astype('float32')
    b=a.copy();b[...,:3]=np.where(w[...,None]>0,np.clip(cv2.cvtColor(Lb,cv2.COLOR_LAB2RGB),0,1)*255+.5,a[...,:3]).astype('uint8');return b
def rut_chan(m,n):   # khung đá: chân trụ vẽ dài hơn ~10 px (đai cao 105, chuẩn đứng một chân 95). Chỉ nén ống chân trụ hàng 12..70 tính từ đất, mọi thứ khác dời xuống nguyên khối
    b=np.array(m).astype('float32');H,W=b.shape[:2];r=10;b[...,:3]*=b[...,3:]/255
    al=b[...,3]>100;y=H-46;c=np.where(al[y])[0];k=np.where(np.diff(c)>3)[0];x1=int(c[k[0]]+4) if len(k) else W   # mép phải ống chân trụ
    o=np.zeros((H-r,W,4),'float32');o[:H-70]=b[:H-70]                                   # thân trên dời xuống r
    o[H-r-12:]=b[H-12:];q=cv2.resize(b[H-70:H-12,:x1],(x1,58-r),interpolation=cv2.INTER_AREA);o[H-70:H-r-12,:x1]=q
    if x1<W:o[H-70:H-r,x1:]=b[H-70:H-r,x1:]                                             # chân co: dời nguyên
    o[...,:3]/=np.maximum(o[...,3:]/255,1e-3);return Image.fromarray(o.clip(0,255).round().astype('uint8'),'RGBA')
def go_tim(a):   # viền tím sót do tách nền xanh
    a=a.copy();r,g,b=[a[...,k].astype(int) for k in range(3)];A=a[...,3];mep=(A>0)&(cv2.erode((A>250).astype('uint8'),np.ones((5,5)))==0);t=mep&(b-g>4)
    a[...,2]=np.where(t,np.minimum(b,g),b);a[...,0]=np.where(t,np.minimum(r,g*1.35+6),r);return a
def nhan(b):b=b.astype('float32').copy();b[...,:3]*=b[...,3:]/255;return b
def bo(o):o=o.copy();o[...,:3]/=np.maximum(o[...,3:]/255,1e-3);return o.clip(0,255).round().astype('uint8')
def de(o,q,x,y):   # đặt mảnh q (đã nhân alpha) lên o tại x,y
    h,w=q.shape[:2];d=o[y:y+h,x:x+w];d[:]=q+d*(1-q[...,3:]/255)
def rut_ngang(m,x0,x1,n,y0,y1,yb):   # rút ngắn đoạn x0..x1 đi n px trong các hàng y0..y1, phần bên phải x1 (hàng yb..y1) dời sang trái nguyên khối
    b=nhan(np.array(m));o=b.copy();o[y0:y1,x0:]=0;o[yb:y1,x1:]=0;q=cv2.resize(b[y0:y1,x0:x1],(x1-x0-n,y1-y0),interpolation=cv2.INTER_AREA);o[y0:y1,x0:x1-n]=q;e=b[yb:y1,x1:];o[yb:y1,x1-n:x1-n+e.shape[1]]=e
    o=bo(o);w=np.where((o[...,3]>8).any(0))[0].max()+1;return Image.fromarray(o[:,:w],'RGBA')
def tay_b2(m):   # cú đấm vươn tay gần: cả cánh tay dài 117 px, cùng cú đấm ở chiêu F chỉ 90. Rút bắp tay, thu nhỏ bao tay + găng
    b=nhan(np.array(m));H,W=b.shape[:2];X1,XA,Y0,Y1=134,109,70,113;o=b.copy();ta=np.zeros((H,W),bool);ta[81:108,XA:X1]=1;ta[Y0:Y1,X1:]=1;ta[60:Y0,165:]=1
    # đường viền cằm/má nằm trên hàng 79 giữ nguyên
    o[ta]=0;q=cv2.resize(b[81:108,XA:129],(X1-XA-9,27),interpolation=cv2.INTER_AREA);g=b[Y0:Y1,X1:];k=.87;g=cv2.resize(g,(round(g.shape[1]*k),round(g.shape[0]*k)),interpolation=cv2.INTER_AREA)
    de(o,q,XA,81);de(o,g,X1-9-1,round(88-(88-Y0)*k));o=bo(o);w=np.where((o[...,3]>8).any(0))[0].max()+1;return Image.fromarray(o[:,:w],'RGBA')
HA={'vg1':-7,'vg2':-7,'vg3':-7,'vg4':-7,'dung2':4,'chay3':2,'chay5':3,'chay6':4,'da1':3,'da2':3,'da3':3,'vs1':-4,'vs3':-7}   # số âm = kéo dài ống chân (vs1, vs3: chủ game chê lùn). hạ người: nén nhẹ ống chân (hàng 18..70 từ đất) cho mặt ngang tầm khung đứng; đo cột 'mặt cách đất' của do_dau.py
def ha(m,r):
    b=nhan(np.array(m));H,W=b.shape[:2];q=cv2.resize(b[H-70:H-18],(W,52-r),interpolation=cv2.INTER_AREA);return Image.fromarray(bo(np.vstack([b[:H-70],q,b[H-18:]])),'RGBA')
GD=None
F={}
for f,z0,K in L:
  q=key(f+'.png');assert len(q)==len(K),(f,len(q))
  for m,(n,(kieu,px),yt) in zip(q,K):
    z=z0*KD.get(n,1);m=thu(m.astype('float32'),z);m=rut_chan(m,n) if n in('da1','da2','da3') else m;m=rut_ngang(m,116,146,10,104,160,84) if n=='da2' else tay_b2(m) if n=='b2' else m;m=ha(m,HA[n]) if n in HA else m;a=np.array(m);A=a[...,3]>128;x=np.where(A[-9:].any(0))[0];c=np.where(np.diff(x)>4)[0];x=x[:c[0]+1] if len(c) else x
    ox=px if kieu=='trai' else px-int(x[0]) if kieu=='chan' else px-round((x[0]+x[-1])/2)
    goc_=np.array(m)
    if yt:a=keo5(a,G,round(m.height*yt))
    else:   # nằm ngang: đầu bên trái, tóc/áo chia theo chiều ngang nên xoay ảnh rồi kéo
      a=np.rot90(keo5(np.ascontiguousarray(np.rot90(a,-1)),G,round(m.width*.44)),1)
    a=np.ascontiguousarray(a)
    a=go_tim(a)
    if GD is None:GD=chinh_do(a)
    elif n=='vs1' and f=='D16_gong_f':a=go_tim(goc_)   # hình gốc đã đúng màu, cân nữa thì đỏ gắt
    elif n in('x1','x3','lh1','lh2','lh3','lh4','lh5','dam1','dam2','nem1','nem2','nem3','vs1','vs3','vs6','bay1','bay2','bay2b','bay3'):   # tóc các tấm sửa có ánh nâu đỏ, cân màu đỏ ăn nhầm: tóc giữ màu gốc
      q0_=go_tim(goc_);a=chinh_do(a,GD);k_=round(a.shape[0]*.46);u_=cv2.cvtColor((q0_[:k_,:,:3]/255).astype('float32'),cv2.COLOR_RGB2LAB);w_=np.clip((23-u_[...,1])/4,0,1)*np.clip((52-u_[...,0])/6,0,1);a[:k_,:,:3]=np.round(q0_[:k_,:,:3]*w_[...,None]+a[:k_,:,:3]*(1-w_[...,None]))
    else:a=chinh_do(a,GD)
    r={'im':Image.fromarray(np.ascontiguousarray(a)),'ox':ox,'oy':-m.height}
    if n in('a2','b2'):
      al=np.array(m)[...,3]>128;al=al[round(m.height*.3):round(m.height*.55)];x=int(np.where(al.any(0))[0].max());y=np.where(al[:,x-6])[0];r['fist']=[x+ox,round(m.height*.3+(y.min()+y.max())/2)-m.height]
    if n[:2] in('xd','gd'):   # mặt trước nắm đấm lúc chạy đấm
      al=np.array(m)[...,3]>128;t0=round(m.height*.32);al=al[t0:round(m.height*.46)];x=int(np.where(al.any(0))[0].max());y=np.where(al[:,x-6])[0];r['fist']=[x+ox,t0+round((y.min()+y.max())/2)-m.height]
    if n=='da2':al=np.array(m)[...,3]>128;r['fist']=[int(np.where(al[round(m.height*.42):round(m.height*.58)].any(0))[0].max())-10+ox,-round(m.height*.485)]   # mũi bàn chân đá
    if n=='bay2':r['oy']-=25;A_=np.array(m)[...,3]>128;r['fist']=[m.width-8+ox,-m.height-25+round(m.height*.63)]   # đang trên không; điểm đế giày
    if n in('lh2','lh3','lh4','lh5'):   # mặt trước nắm đấm của từng cú, đo thẳng trên hình
      al=np.array(m)[...,3]>128;al=al[:round(m.height*(.72 if n=='lh4' else .55))];x=int(np.where(al.any(0))[0].max());y=np.where(al[:,x-6])[0];r['fist']=[x+ox,round((y.min()+y.max())/2)-m.height]
    if n in('vs1','vs2','vs3','vs5','vs6'):   # nắm đấm tay gần: vs1-3 tâm, vs5-6 mặt trước; đo trên ảnh 2000 px so với mép bàn chân sau và mức đất
      dx,dy={'vs5':(500,308),'vs6':(531,303)}.get(n,(0,0));r['fist']={'vs1':[-56+41,-85],'vs3':[-56-14,-83]}.get(n) or [px+round(dx*1.248/z),-round(dy*1.248/z)]   # vs1, vs3 đo trên D16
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
# ĐỨNG THỞ: 10 khung suy từ MỘT hình đứng (3 hình vẽ riêng xê dịch từng chi tiết nên cứ nhấp nhô). Bàn chân, ống chân đứng im; ngực, vai, đầu lún 1,6 px; găng trễ nhịp; đuôi tóc đưa nhẹ. Nắn trên ảnh gốc lớn rồi mới thu
q0=key('B3_dung.png')[0].astype('float32');z=3.52;H,W=q0.shape[:2];Y,X=np.mgrid[0:H,0:W].astype('float32');cao=(H-Y)/z;x_=X/z
em=lambda v,a,b:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
than=em(cao,42,128);gang=em(cao,72,88)*(1-em(cao,122,134))*np.clip(em(-x_,-44,-30)+em(x_,84,94),0,1);toc=em(-x_,-46,-14)*em(cao,112,150)
SO=10
for k in range(1,SO):
    p_=2*np.pi*k/SO;hit=lambda t:(1-np.cos(t))/2
    dy=1.6*than*hit(p_)+0.9*gang*(hit(p_-.55)-hit(p_)-hit(-.55));dx=1.5*toc*(np.sin(p_-.9)+np.sin(.9))
    w=cv2.remap(q0,(X-dx*z).astype('float32'),(Y-dy*z).astype('float32'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT);w=np.clip(w,0,None);w[...,3]=np.minimum(w[...,3],1)
    m=thu(w,z);a=chinh_do(go_tim(np.ascontiguousarray(keo5(np.array(m),G,round(m.height*.38)))),GD);F['tho%d'%k]={'im':Image.fromarray(a),'ox':F['dung1']['ox'],'oy':-m.height}
del F['dung2'],F['dung3']
for n in('vs2',):del F[n]   # bỏ: không dáng nào dùng (31/12)
del F['vs4']   # bỏ: vẽ nhầm tay xa đấm
del F['b1']   # bỏ: dáng dài người, tay to; đòn đấm tay gần lấy đà bằng lh1
ten=list(F);rec=[F[n] for n in ten];A=xep(rec,2048);O=R+'game/assets_v2/phuc_ma/';A.save(O+'atlas.webp',lossless=True,quality=90,method=6)
i=lambda *a:[ten.index(n) for n in a]
an={'idle':{'f':i('dung1',*['tho%d'%k for k in range(1,SO)]),'ms':[170]*SO},'run':{'f':i(*['chay%d'%k for k in range(1,7)]),'ms':[80]*6},'run_stop':{'f':i('phanh','dung1'),'ms':[150,140]},
 'punch_left':{'f':i('a1','a2'),'ms':[60,240]},'punch_right':{'f':i('a1','b2'),'ms':[60,240]},'kick':{'f':i('da1','da2','da3'),'ms':[120,200,100]},'hit':{'f':i('dau1','dau2'),'ms':[170,250]},
 'death':{'f':i('guc1','guc2','guc3'),'ms':[170,190,600]},'nem':{'f':i('nem1','nem2','nem3'),'ms':[130,170,120]},'bay':{'f':i('bay1','bay2','bay2b','bay3'),'ms':[70,200,70,130]},'dam':{'f':i('dam1','dam2','lh1'),'ms':[140,240,120]},'lien':{'f':i(*['lh%d'%k for k in range(1,6)]),'ms':[90]*5},'slam':{'f':i('x1','x3','x2'),'ms':[110,180,420]},'dapgang':{'f':i('vg1','vg2','vg3','vg4'),'ms':[150,60,300,190]},'luot':{'f':i('ld1','ld2','ld3','ld4'),'ms':[40,65,65,130]},'cdx':{'f':i(*['xd%d'%k for k in range(1,7)]),'ms':[80]*6},'cdg':{'f':i(*['gd%d'%k for k in range(1,7)]),'ms':[80]*6},'vansuc':{'f':i('vs1','vs3','vs5','vs6'),'ms':[80,170,160,300]}}
D={'f':[[*r['p'],*r['im'].size,r['ox'],r['oy'],*r.get('fist',[])] for r in rec],'an':an}
# ---- VFX A, B tả thực: mỗi khung 2 lớp (sau người, trước người), điểm gốc = đầu nắm đấm, 2 px ảnh = 1 px sprite
sys.argv=['x','/tmp'];os.chdir(R)
K=2;W=720;OX,OY=380,210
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
# Bản ChatGPT (30/12), ô 512: (gốc x, y = đầu nắm đấm, [tâm vòng nhỏ, tâm vòng lớn])
import so_don_a as SA,so_don_b as SB,so_don_c as SC
VA=[];VB=[];VC=[];VD=[];QD=SC.den(SC.D+'T4_trung_don_gpt.png');g=lambda c,x:np.clip((c-x)/2+.5,0,1)
for j in range(6):
  gx,gy,n1,n2=SA.KG[j];s=.30;a1,a2=(n1-gx)*s,(n2-gx)*s;q=np.clip(SA.QG[j]*(1.35 if j>2 else 1.1),0,1)
  def tr(xs):   # nửa trái mỗi vòng và chớp ở mũi đấm: trước người; nửa phải và sợi lửa nối: sau người
    k=np.where(xs<(a1+a2)/2,g(a1,xs),g(a2,xs));k=np.maximum(k,np.clip((xs+3)/3,0,1));return np.where((xs>a1+40*s)&(xs<a2-52*s),0,k)
  s_,t_=tam(),tam();dat2(s_,q,gx,gy,512*s,512,0,0,lambda xs:1-tr(xs));dat2(t_,q,gx,gy,512*s,512,0,0,tr);VA.append([luu(s_),luu(t_)])
  gx,gy=SB.KG[j];q=np.clip(SB.QG[j]*(1.35 if j>2 else 1.1),0,1);s_,t_=tam(),tam()
  dat2(s_,q,gx,gy,512*.40,512,0,0,lambda xs:1-0*xs);dat2(t_,q,gx,gy,512*.40,512,0,0,lambda xs:np.clip((xs+5)/6,0,1));VB.append([luu(s_),luu(t_)])
  gx,gy=SC.KG3[j];q=SC.tong(SC.QG3[j],1.0 if j<3 else 1.1);s_,t_=tam(),tam()   # hổ lửa: bờm sau ống chân, đầu trước bàn chân
  dat2(s_,q,gx,gy,512*.355,512,0,0,lambda xs:1-np.clip((xs+12)/14,0,1));dat2(t_,q,gx,gy,512*.355,512,0,0,lambda xs:np.clip((xs+12)/14,0,1));VC.append([luu(s_),luu(t_)])
  t_=tam();dat2(t_,np.clip(QD[j]*(1.35 if j>2 else 1.1),0,1),*((256,255) if j<1 else (250,255) if j<2 else (240,254) if j<3 else (245,750-512)),512*.34,512,0,0,lambda xs:1-0*xs);VD.append([-1,luu(t_)])   # trúng đòn: chỉ lớp trước
# A, B, C nay dùng vfx_abc_don.webp; chỉ còn chùm nổ trúng đòn (lớp trước), xếp riêng cho nhẹ
V=[V[t] for _,t in VD];B=xep(V,1024);B.save(O+'vfx_trung.webp',quality=92,method=6,alpha_quality=95)
D['v']=[[*r['p'],*r['im'].size,r['ox'],r['oy']] for r in V];D['vk']=K;D['vd']=list(range(len(V)))
open(R+'game/view/hero_pm_data.js','w').write('/* Tạo bởi cong_cu/claude/phuc_ma/dong_goi_gang.py, đừng sửa tay. f: [x,y,rộng,cao,lệch neo x,lệch neo y,(đầu nắm đấm x,y)]; v: lớp hiệu ứng, vk px ảnh = 1 px sprite; vd: 6 khung nổ trúng đòn */\nwindow.PM8_DATA='+json.dumps(D,separators=(',',':'))+';\n')
for n in('atlas','vfx_trung'):print(n,Image.open(O+n+'.webp').size,os.path.getsize(O+n+'.webp')//1024,'KB')
