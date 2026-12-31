# Sơ đồ hổ quyền bản 2: từ 62_MAU_HO_QUYEN_CHOT, thay ô 1, 2 bằng lửa CHỈ ở tay gần, lớn dần (bỏ lốc lửa quấn người). Ra 63_MAU_HO_QUYEN_2.png
import json,os
import numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';G=R+'nguon/phuc_ma_v8/goi_gpt/'
s=open(R+'game/view/hero_pm_data.js').read();D=json.loads(s[s.index('{'):s.rindex('}')+1]);A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA')
o=Image.open(G+'62_MAU_HO_QUYEN_CHOT.png').convert('RGB');lua=np.array(o.crop((836,160,966,366))).astype('float32');m=lua.max(2);rgba=np.dstack([lua,np.clip((m-14)/110,0,1)*255]).astype('uint8');lua=Image.fromarray(rgba,'RGBA');LX,LY=100,126   # lõi lửa trong mảnh cắt
al=np.array(lua);al[:,97:,3]=0;lua=Image.fromarray(al,'RGBA')   # bỏ phần dính người
o.paste((0,0,0),(0,0,836,418))
def nguoi(i,x,y,k,q):
    r=D['f'][D['an']['vansuc']['f'][i]];im=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]));im=im.resize((round(r[2]*k),round(r[3]*k)),Image.LANCZOS);fx,fy=x+r[6]*k,y+r[7]*k
    f=lua.resize((round(lua.width*q),round(lua.height*q)),Image.LANCZOS);o.paste(f,(round(fx-LX*q),round(fy-LY*q)),f);o.paste(im,(round(x+r[4]*k),round(y+r[5]*k)),im);print(i,r[4:],fx,fy)
nguoi(0,145,371,.99,.5);nguoi(2,590,371,.99,.72)
o.save(G+'63_MAU_HO_QUYEN_2.png')
