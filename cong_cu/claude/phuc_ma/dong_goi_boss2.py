"""Hình thái hai của Huyết Thi Vương. Hiện mới có 1 dáng (HUYET_THI_VUONG_cuong_no_mau.png), để dành cho boss Bí Cảnh; có tấm F, G, H, I thì mở rộng theo dong_goi_boss.py."""
import json,numpy as np
from PIL import Image
from cat_nen import tach,thu,lon
u=lon(tach(Image.open('nguon/quai_moi/HUYET_THI_VUONG_cuong_no_mau.png').convert('RGB')),.0004)[:,::-1]
b=Image.fromarray((u[...,3]>60).astype('uint8')*255).getbbox();c=u[b[1]:b[3],b[0]:b[2]];z=345/c.shape[0];s=thu(c,round(c.shape[1]*z),345);s.save('game/assets_v2/quai/huyet_thi_vuong_2.webp',quality=94,method=6)
W=u.shape[1];ax=((W-370)+(W-1100))/2 # giữa hai giày
print(json.dumps([[0,0,s.width,345,round((b[0]-ax)*z),-345]],separators=(',',':')))
