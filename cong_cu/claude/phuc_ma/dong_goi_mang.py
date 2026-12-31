"""12 mảng rải nền Hoang Thôn (cỏ, lá, nứt, vũng, vết xe, sỏi, tiền giấy, nhang, ngói, xương) -> game/assets_v2/map/m_*.webp. Hạ tông cùng công thức với nền (nen_dat.py). python3 dong_goi_mang.py <ảnh kiểm>"""
import sys,json,numpy as np
from PIL import Image
from cat_nen import tach,thu
T=['co1','co2','co3','la','nut','vung','xe','soi','tien','nhang','ngoi','xuong'];RONG=[132,150,140,120,160,165,170,130,118,120,124,120]
im=Image.open('nguon/map_moi/MANG_RAI_NEN_12o.png').convert('RGB');W,H=im.width/4,im.height/3;out={}
nen=Image.open('game/assets_v2/map/nen_dat.webp').convert('RGB').resize((836,836));bg=Image.new('RGB',(836,836));bg.paste(nen)
for i,n in enumerate(T):
    u=tach(im.crop((round(i%4*W),round(i//4*H),round(i%4*W+W),round(i//4*H+H))),khe=30);c=u[...,:3];L=c.mean(2,keepdims=True)
    mau=c.max(2,keepdims=True)-c.min(2,keepdims=True);g=np.clip((mau-34)/40,0,1)  # đất thì khớp hẳn nền, món có màu thì giữ màu nhiều hơn
    dat=(L+(c-L)*.62)*np.array([90,84,80])/np.array([116,107,95]);mon=(L+(c-L)*.92)*.9;u[...,:3]=np.clip(dat*(1-g)+mon*g,0,255)
    b=Image.fromarray((u[...,3]>60).astype('uint8')*255).getbbox();q=u[b[1]:b[3],b[0]:b[2]];z=RONG[i]/q.shape[1];s=thu(q,round(q.shape[1]*z*1.7),round(q.shape[0]*z*1.7));s.save('game/assets_v2/map/m_'+n+'.webp',quality=88,method=6);out[n]=[RONG[i],round(q.shape[0]*z)]
    t=s.resize(out[n],Image.LANCZOS);bg.paste(t,(20+i%4*205,60+i//4*260),t)
print(json.dumps(out));bg.save(sys.argv[1])
