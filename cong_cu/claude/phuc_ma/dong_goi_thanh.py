"""Thanh tiến độ mẫu A (ChatGPT 01/01) -> lớp: khung (ống trống), ruột hổ phách, ruột đỏ Trùm, biển 3 khúc, nêm trên/dưới, ấn. Gốc toạ độ sân khấu = (20,105), cỡ 1494x295."""
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from collections import deque
A=np.array(Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/mau_A_B_lan2.png').convert('RGB')).astype(float);R='game/assets_v2/hud/'
X0,Y0,W,H=20,105,1494,295
def nen(a):   # loang nền xám đen từ mép
    h,w=a.shape[:2];g=np.abs(a-np.array([31,28,27])).sum(-1)<16;m=np.zeros((h,w),bool);q=deque([(y,x) for y in range(h) for x in(0,w-1)]+[(y,x) for x in range(w) for y in(0,h-1)])
    while q:
        y,x=q.popleft()
        if 0<=y<h and 0<=x<w and g[y,x] and not m[y,x]:m[y,x]=1;q.extend(((y+1,x),(y-1,x),(y,x+1),(y,x-1)))
    return m
def luu(rgb,al,ten,crop=None):
    i=Image.fromarray(np.dstack([rgb.clip(0,255),al]).astype('uint8'));i=i.crop(crop) if crop else i;i.save(R+ten+'.webp',quality=92,method=6,exact=False);print(ten,i.size)
def mem(m):return np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)))
full=~nen(A[:460]);full[:112]=0           # bỏ ngọn lửa trên nóc biển
bien=A.copy();B=A.copy()
# --- khung trần: lấp chỗ biển + nêm bằng đoạn nẹp sạch cùng hàng
def gan(x0,x1,y0,y1,nx0,nx1):
    n=B[y0:y1,nx0:nx1].copy();n=np.concatenate([n,n[:,::-1]],1);k=x1-x0;B[y0:y1,x0:x1]=np.tile(n,(1,k//n.shape[1]+1,1))[:,:k]
gan(1085,1140,212,253,1145,1205);gan(470,522,212,253,525,575);gan(470,522,307,347,530,590);gan(795,848,307,347,855,915);gan(1085,1140,307,347,1145,1205)
gan(452,1130,185,253,290,450)
F=full[:460].copy();F[112:195,440:1130]=0;F[185:253,452:1130]=F[185:253,300][:,None]
# ruột
y0,y1,xl,xr=252,308,186,1262;am=(A[...,0]>120)&(A[...,0]-A[...,2]>90)&(A[...,1]>60)
v=np.zeros(A.shape[:2],bool)
for y in range(y0,y1):
    t=np.where(am[y,180:400])[0];v[y,(180+t[0] if len(t) else 200):xr]=1
mk=Image.new('L',(1536,1024),0);ImageDraw.Draw(mk).rounded_rectangle((xl,y0+1,xr+60,y1-2),22,fill=255);v=np.array(mk)>0;v[:,xr:]=0
def ruot(f,ten):   # chủ game chọn ruột của thanh cũ
    i=np.array(Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/'+f+'.webp').convert('RGB').resize((xr-xl,y1-y0),Image.LANCZOS)).astype(float);r=np.zeros_like(A);r[y0:y1,xl:xr]=i
    luu(r[Y0:Y0+H,X0:X0+W],mem(v)[Y0:Y0+H,X0:X0+W],ten,(0,y0-Y0-2,W,y1-Y0+2))
# ruột tiến độ: 'moi' = cam lửa theo mẫu A (chủ game chọn lại), 'sang' = cam lửa pha sáng, 'cu' = vàng đồng thanh cũ. Đổi: python3 -I dong_goi_thanh.py cu
import sys;KR=sys.argv[1] if len(sys.argv)>1 else 'moi'
if KR=='cu':ruot('ruot_vang_cu','tb_ruot')
else:
    src=A[y0:y1,232:700];l=src.mean(1,keepdims=True);src=l+(src-l)*.9;m=np.concatenate([src,src[:,::-1]],1);r=np.zeros_like(A);r[y0:y1,xl:xr]=np.tile(m,(1,2,1))[:,:xr-xl]
    if KR=='sang':r=np.dstack([r[...,0]*1.05,r[...,1]*1.22+8,r[...,2]*1.3+34])
    luu(r[Y0:Y0+H,X0:X0+W],mem(v)[Y0:Y0+H,X0:X0+W],'tb_ruot',(0,y0-Y0-2,W,y1-Y0+2))
# ruột Trùm: chính ruột cam lửa nhuộm đỏ máu theo độ sáng, giữ nguyên vân (chủ game duyệt)
src=A[y0:y1,232:700];l=src.mean(1,keepdims=True);src=l+(src-l)*.9;m=np.concatenate([src,src[:,::-1]],1);t=np.clip((m@np.array([.45,.5,.05]))/190,0,1);r=np.zeros_like(A)
mau=np.dstack([np.interp(t,[0,.35,.7,1],M_) for M_ in([24,88,166,226],[4,7,20,78],[4,8,18,52])]);r[y0:y1,xl:xr]=np.tile(mau,(1,2,1))[:,:xr-xl]
luu(r[Y0:Y0+H,X0:X0+W],mem(v)[Y0:Y0+H,X0:X0+W],'tb_ruot_do',(0,y0-Y0-2,W,y1-Y0+2))
# xóa vệt cam còn sót ở mép ống nửa trái
for a0,a1 in((246,254),(303,313)):
    n=B[a0:a1,760:1060].copy();n=np.concatenate([n,n[:,::-1]],1);B[a0:a1,232:728]=n[:,:496]
toi=A[y0:y1,760:1060];B[y0:y1][v[y0:y1]]=np.tile(np.concatenate([toi,toi[:,::-1]],1),(1,3,1))[:,:1536][v[y0:y1]]
luu(B[Y0:Y0+H,X0:X0+W],mem(F)[Y0:Y0+H,X0:X0+W],'tb_khung')
# biển: trái (mây+mũi) | giữa kéo được | phải
pm=np.zeros(A.shape[:2],bool);p=Image.new('L',(1536,1024),0);ImageDraw.Draw(p).polygon([(573,169),(618,111),(954,111),(998,169),(954,223),(618,223)],fill=255);pm=np.array(p)>0
may=np.zeros_like(pm);may[112:203,455:1118]=1;may[195:203,:]&=(np.abs(np.arange(1536)-787)[None]<285)&(np.abs(np.arange(1536)-787)[None]>0)
go=A.max(-1);pm|=may&full_ if (full_:=np.vstack([full,np.zeros((564,1536),bool)])) is not None else pm
# phần mây nằm trên gỗ: chỉ lấy pixel đồng (sáng, ngả vàng)
dong=(A[...,0]-A[...,2]>28)&(A[...,0]>70);poly=np.array(p)>0;k=np.zeros_like(pm);k[192:204]=1;pm=np.where(k&~poly,pm&dong,pm)
plate=A.copy();plate[108:122,740:840]=A[108:122,850:950];plate[214:224,790:852]=A[214:224,860:922]
luu(plate[:460],mem(pm)[:460],'tb_bien_t',(455,110,645,226));luu(plate[:460],mem(pm)[:460],'tb_bien_g',(645,110,925,226));luu(plate[:460],mem(pm)[:460],'tb_bien_p',(925,110,1115,226))
for ten,pts,c in(('tb_nem_t',[(473,215),(518,215),(495,253)],(470,212,521,255)),('tb_nem_d',[(473,345),(518,345),(495,308)],(470,306,521,348))):
    q=Image.new('L',(1536,1024),0);ImageDraw.Draw(q).polygon(pts,fill=255);luu(A,mem(np.array(q)>0),ten,c)
q=Image.new('L',(1536,1024),0);ImageDraw.Draw(q).polygon([(1338,150),(1428,150),(1501,223),(1501,327),(1432,396),(1338,396),(1267,327),(1267,221)],fill=255)
luu(A,mem((np.array(q)>0)&full_),'tb_an',(1260,145,1510,401))
# lửa 6 khung: nền đen -> trong suốt, gốc lửa khóa (210,415) trong khung 320x450, thu .6
L=Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/lua_6_khung.png').convert('RGB');o=Image.new('RGBA',(192*6,270))
for n in range(6):
    x,y=512*(n%3)+130,512*(n//3)+10;c=np.array(L.crop((x,y,x+320,y+450))).astype(float);al=np.clip((c.max(-1)-8)/70,0,1);rgb=np.clip(c/np.maximum(al,.05)[...,None],0,255)
    pm_=np.dstack([rgb*al[...,None],al*255]);q=np.dstack([np.array(Image.fromarray(pm_[...,k].astype('float32')).resize((192,270),Image.LANCZOS)) for k in range(4)]);aa=np.clip(q[...,3:],0,255);q=np.dstack([np.where(aa>1,q[...,:3]*255/np.maximum(aa,1),0),aa])
    o.paste(Image.fromarray(np.clip(q,0,255).astype('uint8')),(192*n,0))
o.save(R+'tb_lua.webp',quality=92,method=6)
# ấn: viền đồng mới + tám quẻ + chữ 敕 vàng thu nhỏ ở giữa. tb_an = quẻ tắt, tb_que = tám quẻ vàng (game mở từng quẻ bằng mặt nạ quạt 45 độ)
N=np.array(Image.open(R+'tb_an.webp').convert('RGBA')).astype(float);C=(123.5,128.5);yy,xx=np.mgrid[:256,:250];dx,dy=xx-C[0],yy-C[1]
tam=lambda r:(np.maximum(np.maximum(abs(dx),abs(dy)),(abs(dx)+abs(dy))*.7071)<r)     # bát giác nội tiếp bán kính r
long_=mem(tam(90)).astype(float)/255
# tám quẻ Hậu thiên, Ly ở trên, theo chiều kim đồng hồ; mỗi quẻ 3 vạch tính từ trong ra (1 liền, 0 đứt)
Z=4;m_=Image.new('L',(250*Z,256*Z),0);dr=ImageDraw.Draw(m_)
for n,qu in enumerate(('101','000','110','111','010','001','100','011')):
    th=np.radians(45*n)
    for k,l in enumerate(qu):
        rr,hl=50+k*13,17+k*4.6
        for u0,u1 in(((-hl,hl),) if l=='1' else ((-hl,-4.5),(4.5,hl))):
            dr.polygon([((C[0]+np.cos(th)*u+np.sin(th)*v_)*Z,(C[1]+np.sin(th)*u-np.cos(th)*v_)*Z) for u,v_ in((u0,rr-4.2),(u1,rr-4.2),(u1,rr+4.2),(u0,rr+4.2))],fill=255)
que=np.array(m_.resize((250,256),Image.LANCZOS))/255;ban=np.hypot(dx,dy)
chu=np.array(Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/mau_A_B_lan2.png').convert('RGB').crop((1260,145,1510,401))).astype(float)
cm=np.clip((chu[...,1]-62)/35,0,1)*tam(86);z=.5;cw,ch=int(250*z),int(256*z)
pc=np.dstack([np.array(Image.fromarray((chu[...,k]*cm).astype('float32')).resize((cw,ch),Image.LANCZOS)) for k in range(3)]);pa=np.array(Image.fromarray(cm.astype('float32')).resize((cw,ch),Image.LANCZOS)).clip(0,1)
nen_=np.dstack([np.interp(ban,[0,95],[96,46]),np.interp(ban,[0,95],[20,10]),np.interp(ban,[0,95],[17,10])])*(1-.35*tam(90)*(~tam(85)))[...,None]
g=nen_*(1-que[...,None])+np.array([142,58,44])*que[...,None]
x0,y0=round(C[0]-cw/2),round(C[1]-ch/2);s=g[y0:y0+ch,x0:x0+cw];g[y0:y0+ch,x0:x0+cw]=s*(1-pa[...,None])+pc*1.12
out=N[...,:3]*(1-long_[...,None])+g*long_[...,None];luu(out,N[...,3],'tb_an')
vang=np.dstack([np.full_like(que,255),np.interp(dy,[-90,90],[214,170]),np.interp(dy,[-90,90],[120,60])]);mo=np.array(Image.fromarray((que*255).astype('uint8')).filter(ImageFilter.GaussianBlur(4)))*.55
luu(vang,np.maximum(que*255,mo),'tb_que')
