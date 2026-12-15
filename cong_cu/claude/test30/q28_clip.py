# Kiểm kiếm thu hồi có xuyên đầu/thân không: mặt nạ alpha khung nhân vật (atlas V3.18) × mặt nạ kiếm xoay. python3 -I q28_clip.py log.json
import json,sys,math
import numpy as np
from PIL import Image
G='/home/user/KhuTaDietMa/game/'
log=json.load(open(sys.argv[1]))['dbg']
anim=json.load(open(G+'assets_v2/huyen_mac_v318/anim.json'))
atlas=Image.open(G+'assets_v2/huyen_mac_v318/atlas.webp').convert('RGBA')
sw=Image.open(G+'assets_v2/huyen_mac_v318/dao_moc_kiem_v1_master_112x31.png').convert('RGBA')
RS=120/195
sa=np.array(sw.getchannel('A'))>20
def charmask(k,i,f):
    fr=anim['anims'][k][i]['i'];C=anim['cols']
    cell=atlas.crop(((fr%C)*256,(fr//C)*256,(fr%C+1)*256,(fr//C+1)*256)).getchannel('A')
    cell=cell.resize((round(256*RS),round(256*RS)),Image.NEAREST)
    a=np.array(cell)>20
    if f<0:a=a[:,::-1]
    return a
SZ=520;O=SZ//2
res=[];worst=0;cnt=0
for e in log:
    if e['ev']!='ret' or e['al']<=0.02 or e['hand']: continue
    k,i,f=e['hk'] or 'idle',e['hi'] or 0,e['f']
    if k=='q':continue
    cm=charmask(k,i,f);cw=cm.shape[1]
    # nhân vật đặt với chân (root 129,235) tại gốc (O,O)
    canvas=np.zeros((SZ,SZ),bool)
    rx=round(129*RS);ry=round(235*RS)
    if f<0:rx=cw-rx
    canvas[O-ry:O-ry+cm.shape[0],O-rx:O-rx+cm.shape[1]]=cm
    # kiếm: dùng ảnh 112x31 thu rs, xoay ang quanh pivot (56,15), tại (cx-px0, cy-py0)
    img=sw.resize((round(112*RS),round(31*RS)),Image.NEAREST)
    ang=e['ang'];deg=-math.degrees(ang) if math.cos(ang)>=-0.01 else -math.degrees(ang)
    flip=math.cos(ang)<-0.01
    if flip:img=img.transpose(Image.FLIP_TOP_BOTTOM)
    pad=Image.new('RGBA',(SZ,SZ),(0,0,0,0));w,h=img.size
    pad.paste(img,(O+round(e['cx']-e['px0'])-w//2,O+round(e['cy']-e['py0'])-h//2))
    rot=pad.rotate(deg,center=(O+round(e['cx']-e['px0']),O+round(e['cy']-e['py0'])),resample=Image.NEAREST)
    m=np.array(rot.getchannel('A'))>20
    ov=int((m&canvas).sum());cnt+=1;worst=max(worst,ov);res.append((e['t'],ov,round(e['cx']-e['px0']),round(e['cy']-e['py0'])))
    pass
print('mẫu kiểm (kiếm vẽ trước nhân vật):',cnt,'overlap lớn nhất (px):',worst)
bad=[r for r in res if r[1]>0];print('mẫu có chồng:',len(bad),bad[:8])
