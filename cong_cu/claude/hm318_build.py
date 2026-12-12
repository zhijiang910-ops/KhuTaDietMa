# Huyền Mặc V3.18 + Đào Mộc Kiếm V1: đóng atlas 25 khung (idle4, run6, ATK1 5, ATK2 5, ATK3 5) + anim.json. python3 -I hm318_build.py <thư mục gói> game/assets_v2/huyen_mac_v318
import sys,os,json,glob,shutil
from PIL import Image
src,out=sys.argv[1],sys.argv[2];os.makedirs(out,exist_ok=True)
sock=json.load(open(glob.glob(src+'/*sockets.json')[0]));AN=sock['animations']
order=[('maoson_idle','idle'),('maoson_run','run'),('attack1_kiem_chi','attack1_kiem_chi'),('attack2_phu_tien','attack2_phu_tien'),('attack3_ngu_kiem','attack3_ngu_kiem')]
frames=[];meta={}
for d,k in order:
    fs=sorted(glob.glob(f'{src}/frames/{d}/*_f*.png'),key=lambda p:int(p.rsplit('_f',1)[1].split('.')[0]))
    meta[k]=[]
    for i,f in enumerate(fs):
        s=AN[k][i];frames.append(Image.open(f).convert('RGBA'))
        meta[k].append({'i':len(frames)-1,'d':s['frame_duration_ms'],'wp':s['weapon_position'],'wr':s['weapon_rotation_deg'],'wo':s['weapon_draw_order'],'ws':s['weapon_space'],'hit':bool(s['hit_event']),'rel':s['talisman_release_socket'],'imp':s['ground_impact'],'cast':s['cast_socket']})
C=5;R=(len(frames)+C-1)//C;A=Image.new('RGBA',(256*C,256*R),(0,0,0,0))
for n,im in enumerate(frames):A.paste(im,((n%C)*256,(n//C)*256))
A.save(out+'/atlas.webp','WEBP',lossless=True,quality=100,method=6)
shutil.copy(glob.glob(src+'/weapon/dao_moc_kiem_v1_master_112x31.png')[0],out+'/dao_moc_kiem_v1_master_112x31.png')
json.dump({'cols':C,'cell':256,'root':[129,235],'src_h':195,'run_h':120,'pivot':[56,15],'tip':[107,15],'anims':meta,'bezier':sock.get('weapon_interpolation')},open(out+'/anim.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(frames),A.size,os.path.getsize(out+'/atlas.webp')//1024,'KB')
