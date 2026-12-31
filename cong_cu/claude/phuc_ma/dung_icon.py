# Dựng 13 icon Phục Ma từ chính hình AI đã vẽ cho game. python3 dung_icon.py <thư mục ra> ; ra <tên>.webp 256 và bang.png để xem
import sys,os
import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageFont
R='../../../nguon/phuc_ma_v8/';O=sys.argv[1]+'/';os.makedirs(O,exist_ok=True);C=512;kho={}
def mo(f):
    if f not in kho:kho[f]=Image.open(R+f).convert('RGBA' if f.endswith('x') else 'RGB')
    return kho[f]
def den(f,box):   # hình nền đen -> trong suốt theo độ sáng
    a=np.array(mo(f).convert('RGB').crop(box)).astype('float32');A=np.clip((a.max(2)-9)/90,0,1);return Image.fromarray(np.dstack([(a/np.maximum(A,.05)[...,None]).clip(0,255),A*255]).astype('uint8'),'RGBA')
def xanh(f,poly):   # hình nền xanh lá, cắt theo đa giác
    x=[p[0] for p in poly];y=[p[1] for p in poly];b=(min(x),min(y),max(x),max(y));a=np.array(mo(f).convert('RGB').crop(b)).astype('float32');g=a[...,1]-np.maximum(a[...,0],a[...,2]);A=np.clip((95-g)/60,0,1);a[...,1]=np.where(g>10,np.maximum(a[...,0],a[...,2])+6,a[...,1])
    m=Image.new('L',(b[2]-b[0],b[3]-b[1]),0);ImageDraw.Draw(m).polygon([(p[0]-b[0],p[1]-b[1]) for p in poly],fill=255);m=np.array(m.filter(ImageFilter.GaussianBlur(1)))/255;return Image.fromarray(np.dstack([a,A*m*255]).clip(0,255).astype('uint8'),'RGBA')
def nen(t):   # chủ động: nâu đỏ; tự động: hổ phách; nội tại: xanh ngọc tối
    a,b={'do':((120,38,18),(20,8,8)),'vang':((126,78,20),(22,13,6)),'ngoc':((16,92,82),(5,18,20))}[t];y,x=np.mgrid[:C,:C];r=np.clip(np.hypot(x-C/2,y-C*.47)/(C*.62),0,1)[...,None]**1.1
    return Image.fromarray((np.array(a)*(1-r)+np.array(b)*r).astype('uint8')).convert('RGBA')
def dat(o,im,x,y,w,goc=0,lat=0,vien=0,sang=1):   # tâm (x,y), bề ngang w
    im=im.resize((round(w),round(im.height*w/im.width)),Image.LANCZOS)
    if lat:im=im.transpose(Image.FLIP_LEFT_RIGHT)
    if goc:im=im.rotate(goc,Image.BICUBIC,expand=True)
    p=(round(x-im.width/2),round(y-im.height/2))
    if vien:   # quầng tối cho tách khỏi nền
        q=Image.new('L',(C,C),0);q.paste(im.split()[3],p);q=q.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(vien));o.alpha_composite(Image.merge('RGBA',[Image.new('L',(C,C),0)]*3+[q.point(lambda v:int(v*.75))]))
    l=Image.new('RGBA',(C,C));l.paste(im,p);o.alpha_composite(l)
Q='vfx_qfcv/';o={}
GANG=xanh('bo_gang/D9b_chay_dam_gan.png',[(1335,1165),(1530,1165),(1530,1285),(1335,1285)])
i=o['basic']=nen('do');dat(i,den(Q+'C1_phi_cuoc_gpt.png',(520,520,1000,1010)),310,250,520);dat(i,GANG,226,264,430,8,0,8)
i=o['q']=nen('do');dat(i,den(Q+'Q_trang_hat_gpt.png',(524,60,1014,420)),256,258,585,-16)
i=o['f']=nen('do');dat(i,den(Q+'BIEU_TUONG_4_PHUONG_AN_gpt.webp',(30,10,760,470)),250,256,590)
i=o['c1']=nen('do');dat(i,den(Q+'C1_phi_cuoc_gpt.png',(520,140,1010,370)),262,236,640,26);dat(i,xanh('bo_gang/D12_bay_da.png',[(1880,590),(2020,565),(2085,520),(2110,470),(2215,470),(2215,640),(2060,712),(1880,712)]),216,296,520,12,0,10)
i=o['c2']=nen('do');dat(i,den(Q+'C2_dam_gpt.png',(520,90,1016,420)),256,356,600);dat(i,xanh('bo_gang/D14_dam_chan.png',[(1290,1062),(1420,1062),(1440,1180),(1500,1230),(1500,1330),(1290,1330)]),262,196,410,0,0,10)
i=o['x']=nen('do');dat(i,den('vfx_gemini/T5_chuong_x3_ho_gpt.png',(1030,0,1536,520)),256,262,590)
i=o['v']=nen('do');dat(i,den(Q+'V_CHAU_MAT_gpt.png',(550,40,980,450)),256,256,500)
i=o['dash']=nen('do');dat(i,den(Q+'LUOT_DAP_LUA_gpt.png',(80,195,560,395)),118,292,560);dat(i,xanh('bo_gang/D18_luot.png',[(30,640),(120,545),(310,450),(330,640),(150,770),(30,770)]),392,232,440,0,0,10)
i=o['hong']=nen('vang');dat(i,den(Q+'BIEU_TUONG_4_PHUONG_AN_gpt.webp',(110,490,660,850)),256,316,700)
i=o['pas1']=nen('ngoc');dat(i,den(Q+'HAT_CHAU_2_gpt.png',(165,255,345,440)),108,372,185);dat(i,den(Q+'HAT_CHAU_2_gpt.png',(665,255,855,440)),408,376,195);dat(i,den(Q+'HAT_CHAU_2_gpt.png',(110,600,420,960)),256,222,390)
i=o['pas2']=nen('ngoc');dat(i,den(Q+'AN_VUOT_gpt.png',(110,510,335,735)),322,250,400);dat(i,den(Q+'F_ho_quyen_2_gpt.png',(0,400,330,640)),236,262,520);dat(i,GANG,130,276,330,8,0,10)
i=o['pas3']=nen('ngoc');dat(i,den(Q+'AN_VUOT_gpt.png',(420,840,800,1190)),256,256,520)
i=o['pas4']=nen('ngoc');lx=Image.open('../../../game/assets_v2/phuc_ma/vfx_xa_than.webp').convert('RGBA');l=lx.crop((80,0,160,240))
for x,w,h in((60,170,0),(150,190,1),(362,190,0),(452,170,1)):dat(i,l,x,210,w,0,h)
dat(i,xanh('bo_gang/D16_gong_f.png',[(1130,610),(1690,610),(1690,900),(1600,1035),(1520,1110),(1300,1110),(1250,1000),(1130,960)]),256,300,480,0,0,8)
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20);b=Image.new('RGB',(7*270,2*400),(38,36,40));d=ImageDraw.Draw(b)
for k,(n,i) in enumerate(o.items()):
    i.convert('RGB').resize((256,256),Image.LANCZOS).save(O+n+'.webp',quality=90,method=6);x,y=k%7*270+7,k//7*400+6;b.paste(i.convert('RGB').resize((256,256),Image.LANCZOS),(x,y))
    m=Image.new('L',(C,C),0);ImageDraw.Draw(m).ellipse((C*.06,C*.06,C*.94,C*.94),fill=255)
    for s,X in((82,10),(44,120)):b.paste(i.convert('RGB').resize((s,s),Image.LANCZOS),(x+X,y+290),m.resize((s,s),Image.LANCZOS))
    d.text((x+4,y+260),n,font=f,fill='white')
b.save(O+'bang.png')
