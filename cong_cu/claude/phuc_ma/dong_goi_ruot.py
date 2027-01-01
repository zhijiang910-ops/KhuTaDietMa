# 4 ruột thanh tiến độ từ bon_ruot.png (ChatGPT): giữ tỉ lệ nét vẽ, nối tiếp bằng hòa mép, nâng sáng nhẹ. Chạy SAU dong_goi_thanh.py (ghi đè tb_ruot*.webp)
from PIL import Image
import numpy as np
I=Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/bon_ruot.png').convert('RGB');W,H,X,Y,OV=1080,54,164,3,90
for ten,y0,y1,g in(('tb_ruot',76,227,.86),('tb_ruot_tim',317,467,.78),('tb_ruot_do',558,708,.84),('tb_ruot_dh',798,949,.88)):
    b=I.crop((32,y0,1504,y1));w=round(b.width*H/b.height);b=np.array(b.resize((w,H),Image.LANCZOS)).astype(float);o=np.zeros((H,W+w,3));x=0
    while x<W:
        t=np.ones(w)
        if x:t[:OV]=np.linspace(0,1,OV)
        t=t[None,:,None];o[:,x:x+w]=o[:,x:x+w]*(1-t)+b*t;x+=w-OV
    o=255*(o[:,:W]/255)**g;r=np.zeros((60,1494,4));r[Y:Y+H,X:X+W,:3]=o;r[Y:Y+H,X:X+W,3]=255
    Image.fromarray(r.clip(0,255).astype('uint8')).save(f'game/assets_v2/hud/{ten}.webp',quality=92,method=6)
