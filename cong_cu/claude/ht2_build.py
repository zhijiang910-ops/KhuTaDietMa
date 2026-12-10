# Dựng asset runtime Ải 2 Hoang Thôn (Nội vi) từ gói HT_A2_DESTRUCTIBLE đã chép ở nguon/master_amgioi/ht_a2/.
# Không resize, không đổi màu: master + sprite lưu WEBP lossless (kiểm từng pixel), mặt nạ giữ PNG. python3 -I cong_cu/claude/ht2_build.py
import json,os
from PIL import Image,ImageChops
SRC='nguon/master_amgioi/ht_a2';DST='game/assets/map/ht_a2';os.makedirs(DST+'/sprites',exist_ok=True)
def lossless(src,dst):
    im=Image.open(src);im=im.convert('RGBA' if 'A' in im.mode or im.mode=='P' and 'transparency' in im.info else 'RGB')
    im.save(dst,lossless=True,quality=100,method=6);r=Image.open(dst).convert(im.mode)
    assert ImageChops.difference(im,r).getbbox() is None,'lệch pixel '+src
    return os.path.getsize(dst)
tot=lossless(SRC+'/MASTER.png',DST+'/master.webp')
for f in sorted(os.listdir(SRC+'/sprites')):tot+=lossless(SRC+'/sprites/'+f,DST+'/sprites/'+f.replace('.png','.webp'))
m=Image.open(SRC+'/STATIC_MASK.png').convert('L');m.save(DST+'/mask.png',optimize=True)
c=json.load(open(SRC+'/STATIC_COLLISION.json'));d=json.load(open(SRC+'/DESTRUCTIBLES.json'))
ob={k:{'bottom':max(p[1] for p in v),'bbox':[min(p[0] for p in v),min(p[1] for p in v),max(p[0] for p in v),max(p[1] for p in v)]} for k,v in c['obstacles'].items()}
man={'id':'ht_a2','status':'DEV_TEST','world':[c['width'],c['height']],'entry':c['points']['entry'],'portal':c['points']['portal'],'master':'master.webp','mask':'mask.png',
 'occlusion':{k:{'poly':v} for k,v in c['occlusion_review'].items()},'obstacle_bottoms':ob,'stats':c['stats'],
 'destructibles':[{'id':o['id'],'type':o['type'],'anchor':o['anchor'],'ellipse':o['collision_ellipse'],'intact':o['intact'].replace('.png','.webp'),'broken':o['broken'].replace('.png','.webp'),'placeholder':o['type'].endswith('placeholder')} for o in d['objects']]}
json.dump(man,open(DST+'/manifest.json','w'),indent=1)
print('tổng',round((tot+os.path.getsize(DST+'/mask.png'))/1e6,2),'MB');print(json.dumps(ob))
