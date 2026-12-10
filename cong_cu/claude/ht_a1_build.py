# Dựng asset runtime Ải 1 Hoang Thôn (Ngoại vi) từ gói HT_A1_REVIEW đã chép ở nguon/master_amgioi/ht_a1/.
# Không resize/đổi màu: master + sprite WEBP lossless (kiểm từng pixel), mặt nạ giữ PNG. python3 -I cong_cu/claude/ht_a1_build.py
import json,os
from PIL import Image,ImageChops
SRC='nguon/master_amgioi/ht_a1';DST='game/assets/map/ht_a1';os.makedirs(DST+'/sprites',exist_ok=True)
def lossless(src,dst):
    im=Image.open(src);im=im.convert('RGBA' if 'A' in im.mode else 'RGB')
    im.save(dst,lossless=True,quality=100,method=6);r=Image.open(dst).convert(im.mode)
    assert ImageChops.difference(im,r).getbbox() is None,'lệch pixel '+src
    return os.path.getsize(dst)
tot=lossless(SRC+'/MASTER.png',DST+'/master.webp')
for f in sorted(os.listdir(SRC+'/sprites')):tot+=lossless(SRC+'/sprites/'+f,DST+'/sprites/'+f.replace('.png','.webp'))
Image.open(SRC+'/STATIC_MASK.png').convert('L').save(DST+'/mask.png',optimize=True)
c=json.load(open(SRC+'/COLLISION.json'))
# Che khuất: gói KHÔNG có (README: "occlusion not separated"). Đa giác dưới đây do Claude vẽ tay trên master (mái cổng + tháp canh), sortY = chân công trình. Cần lớp trong suốt thật để thay.
occ={'gate_roof':{'authored':True,'al':0.5,'sortY':400,'poly':[[1128,112],[1190,70],[1240,32],[1330,40],[1440,52],[1540,100],[1572,165],[1560,215],[1500,235],[1440,215],[1400,265],[1330,262],[1290,232],[1250,262],[1175,250],[1130,190]]},
     'watch_tower':{'authored':True,'al':0.45,'sortY':390,'poly':[[465,100],[520,72],[600,84],[652,128],[648,205],[640,300],[600,334],[560,338],[500,336],[470,300],[456,200]]}}
man={'id':'ht_a1','status':'DEV_TEST','world':c['size'],'entry':c['spawn'],'portal':c['portal'],'master':'master.webp','mask':'mask.png','occlusion':occ,
 'stats':{'walkable_pct':c['walkable_pct']},'package_status':c['status'],
 'destructibles':[{'id':o['id'],'type':o['type'],'anchor':o['anchor'],'ellipse':o['collision_ellipse'],'intact':o['intact'].replace('.png','.webp'),'broken':o['broken'].replace('.png','.webp'),'placeholder':o['type'].endswith('placeholder')} for o in c['destructibles']]}
json.dump(man,open(DST+'/manifest.json','w'),indent=1)
print('tổng',round((tot+os.path.getsize(DST+'/mask.png'))/1e6,2),'MB')
