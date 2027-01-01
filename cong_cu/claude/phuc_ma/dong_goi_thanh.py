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
# 4 màu (chủ game duyệt): cam dọn quái | tím Thủ Lĩnh, Hung Linh | đỏ máu Trùm | đỏ đen nứt vàng Đại Hung
mau=np.dstack([np.interp(t,[0,.35,.7,1],M_) for M_ in([16,48,92,160],[5,15,36,98],[28,76,138,204])]);r=np.zeros_like(A);r[y0:y1,xl:xr]=np.tile(mau,(1,2,1))[:,:xr-xl];luu(r[Y0:Y0+H,X0:X0+W],mem(v)[Y0:Y0+H,X0:X0+W],'tb_ruot_tim',(0,y0-Y0-2,W,y1-Y0+2))
rg=np.random.default_rng(5);hh,ww=y1-y0,xr-xl
def nh_(sx,sy):return np.array(Image.fromarray(rg.random((max(3,hh//sy+2),ww//sx+2)).astype('float32')).resize((ww,hh),Image.BICUBIC))
n1=nh_(46,18)*.7+nh_(17,9)*.3;nut=np.clip(1-abs(n1-.5)/.028,0,1)**1.3;n2=nh_(23,11);nut=np.maximum(nut,np.clip(1-abs(n2-.5)/.03,0,1)*.45);toa=np.array(Image.fromarray((nut*255).astype('uint8')).filter(ImageFilter.GaussianBlur(3.5))).astype(float)/255
tt=np.tile(t,(1,2))[:,:ww];khoi_=np.linspace(1.15,.55,hh)[:,None]
mau=np.dstack([(22+62*tt)*khoi_+toa*170+nut*120,(3+7*tt)*khoi_+toa*44+nut*150,(3+6*tt)*khoi_+toa*8+nut*46]);mau[1:4]+=np.array([46,16,10])
r=np.zeros_like(A);r[y0:y1,xl:xr]=mau;luu(r[Y0:Y0+H,X0:X0+W],mem(v)[Y0:Y0+H,X0:X0+W],'tb_ruot_dh',(0,y0-Y0-2,W,y1-Y0+2))
# xóa vệt cam còn sót ở mép ống nửa trái
for a0,a1 in((246,254),(303,313)):
    n=B[a0:a1,760:1060].copy();n=np.concatenate([n,n[:,::-1]],1);B[a0:a1,232:728]=n[:,:496]
toi=A[y0:y1,760:1060];B[y0:y1][v[y0:y1]]=np.tile(np.concatenate([toi,toi[:,::-1]],1),(1,3,1))[:,:1536][v[y0:y1]]
cx_,cy_=1260+124.5,145+127.5;yy,xx=np.mgrid[:460,:1536];F[(np.maximum(np.maximum(abs(xx-cx_),abs(yy-cy_)),(abs(xx-cx_)+abs(yy-cy_))*.7071)>112)&(xx>1310)]=0   # bỏ ấn cũ lòi ra ngoài ấn mới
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
# lửa đầu ruột: mo_phong_lua.py (tb_lua.webp)
# ấn bát quái ChatGPT: quẻ xanh -> rãnh tối (tb_an) + lớp quẻ vàng (tb_que), game mở từng quẻ bằng mặt nạ quạt 45 độ. Tâm ấn (124,128) trong khung 250x256
I=np.array(Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/an_bat_quai.png').convert('RGB')).astype(float)
xanh=np.clip((I[...,1]-np.maximum(I[...,0],I[...,2])-20)/120,0,1);rong=np.array(Image.fromarray((xanh*255).astype('uint8')).filter(ImageFilter.MaxFilter(5))).astype(float)/255
yy,xx=np.mgrid[:1254,:1254];dx,dy=abs(xx-626.5),abs(yy-626);oct_=(np.maximum(np.maximum(dx,dy),(dx+dy)*.7071)<553).astype(float)
nenq=np.array([104,46,32])*(1-.25*np.clip((626-yy)/500,-1,1))[...,None];P_=I*(1-rong[...,None])+nenq*rong[...,None]
def thu(rgb,al,ten):
    t=245;f=lambda a:np.array(Image.fromarray(a.astype('float32')).crop((72,72,1182,1182)).resize((t,t),Image.LANCZOS))
    aa=f(al).clip(0,1);q=np.dstack([f(rgb[...,k]*al) for k in range(3)])/np.maximum(aa,.004)[...,None];o=np.zeros((256,250,4));o[5:5+t,2:2+t]=np.dstack([q,aa*255]);luu(o[...,:3],o[...,3].clip(0,255),ten)
thu(P_,oct_,'tb_an')
v_=np.clip((yy-180)/900,0,1);vang=np.dstack([255-v_*8,214-v_*40,128-v_*62]);soi=np.ones_like(xx,float);quang=np.array(Image.fromarray((xanh*255).astype('uint8')).filter(ImageFilter.GaussianBlur(16))).astype(float)/255*.55
thu(vang*soi[...,None],np.maximum(xanh,quang)*oct_,'tb_que')
# mặt quỷ đầu thanh Trùm (đỏ) / Thủ Lĩnh, Hung Linh (tím): hình cũ 138x152 phóng 2 lần, làm nét mép
import colorsys
M=Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/mat_quy_cu.webp').convert('RGBa').resize((276,304),Image.LANCZOS).convert('RGBA');M.putalpha(M.getchannel('A'));M=Image.merge('RGBA',(*M.convert('RGB').filter(ImageFilter.UnsharpMask(2,110,2)).split(),M.getchannel('A')))
M.save('game/assets_v2/hud/tb_mat_do.webp',quality=92,method=6)
m_=np.array(M).astype(float);r_,g_,b_=m_[...,0].copy(),m_[...,1].copy(),m_[...,2].copy();m_[...,0]=r_*.66+g_*.1;m_[...,1]=g_*.72;m_[...,2]=r_*.98+b_*.05
Image.fromarray(m_.clip(0,255).astype('uint8')).save('game/assets_v2/hud/tb_mat_tim.webp',quality=92,method=6)
