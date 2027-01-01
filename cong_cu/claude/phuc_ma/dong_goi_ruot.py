# 4 ruột thanh tiến độ từ bon_ruot.png (ChatGPT): giữ tỉ lệ nét vẽ, nối tiếp bằng hòa mép, nâng sáng nhẹ. Chạy SAU dong_goi_thanh.py (ghi đè tb_ruot*.webp)
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy import ndimage as N
I=Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/bon_ruot.png').convert('RGB');W,H,X,Y,OV=1098,64,146,0,90
# lòng ống đo trên tb_khung: đầu trái nhọn (151,171), góc trên (178.6,142), góc dưới (180.7,205.5). Ảnh ruột 1494x64 đặt tại top:142
q=Image.new('L',(1494*4,64*4),0);ImageDraw.Draw(q).polygon([(x*4,(y-142)*4) for x,y in((151.5,170.8),(178.8,142.4),(1244,142.4),(1244,205.2),(181,205.2))],fill=255);MN=np.array(q.resize((1494,64),Image.LANCZOS)).astype(float)
bo=np.pad(MN>128,1);bo[:,-1]=1;BONG=np.clip(.38+.62*(N.distance_transform_edt(bo)[1:-1,1:-1]/6),0,1)**1.0
# lòng ống trong khung còn vệt ruột cũ: quét sạch
for ten,y0,y1,g in(('tb_ruot',76,227,.86),('tb_ruot_tim',317,467,.78),('tb_ruot_do',558,708,.84),('tb_ruot_dh',798,949,.88)):
    b=I.crop((32,y0,1504,y1));w=round(b.width*H/b.height);b=np.array(b.resize((w,H),Image.LANCZOS)).astype(float);o=np.zeros((H,W+w,3));x=0
    while x<W:
        t=np.ones(w)
        if x:t[:OV]=np.linspace(0,1,OV)
        t=t[None,:,None];o[:,x:x+w]=o[:,x:x+w]*(1-t)+b*t;x+=w-OV
    o=255*(o[:,:W]/255)**g;r=np.zeros((64,1494,4));r[Y:Y+H,X:X+W,:3]=o;r[...,:3]*=BONG[...,None];r[...,3]=MN
    Image.fromarray(r.clip(0,255).astype('uint8')).save(f'game/assets_v2/hud/{ten}.webp',quality=92,method=6)
k=np.array(Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/tb_khung_goc.png')).astype(float);z=np.zeros(k.shape[:2]);z[142:206]=MN;z=np.array(Image.fromarray(z.astype('uint8')).filter(ImageFilter.MinFilter(3)))/255.
d=N.distance_transform_edt(z>.5);toi=np.dstack([8+12*np.clip(d/9,0,1)]*3)*[1,.97,.93];k[...,:3]=k[...,:3]*(1-z[...,None])+toi*z[...,None]
Image.fromarray(k.clip(0,255).astype('uint8')).save('game/assets_v2/hud/tb_khung.webp',quality=94,method=6)
