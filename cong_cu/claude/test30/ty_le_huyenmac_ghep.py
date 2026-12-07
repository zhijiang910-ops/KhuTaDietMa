# Ghép 3 ô (200/180/150) thành MP4 + ảnh khoảnh khắc VFX phủ nhân vật nhiều nhất. python3 -I ty_le_huyenmac_ghep.py <thư_mục_frame> <ra>
import sys,os,subprocess,json,numpy as np
from PIL import Image,ImageDraw
src,out=sys.argv[1],sys.argv[2];os.makedirs(out,exist_ok=True)
S=[200,180,150];meta=json.load(open(f'{src}/meta.json'))
n=min(meta[str(s)]['frames'] for s in S);cast=meta['200']['castFrame']
def L(s,k):return Image.open(f'{src}/f{s}/f{k:03d}.png').convert('RGB')
w,h=L(200,0).size
# vùng nhân vật: tâm màn, rộng 140 cao 260 quanh chân (y ~ 0.5h+40)
cx=w//2;box=(cx-70,h//2-190,cx+70,h//2+70)
base=np.asarray(L(200,cast-5).crop(box)).astype(int)
best,bk=-1,cast
for k in range(cast,min(n,cast+150)):
    d=np.abs(np.asarray(L(200,k).crop(box)).astype(int)-base).sum()
    if d>best:best,bk=d,k
print('peak frame',bk,'(t sau bấm',round((bk-cast)/30,2),'s)')
H={s:round(s,0) for s in S}
def cell(s,k):
    im=L(s,k);d=ImageDraw.Draw(im);t=f'Cao {s} px | scale {s/200:.2f} | zoom 1.0'
    d.rectangle((0,0,w,16),fill=(0,0,0));d.text((4,3),t,fill=(255,230,150));
    if os.environ.get('NOTE'):d.rectangle((0,h-14,w,h),fill=(0,0,0));d.text((4,h-12),os.environ['NOTE'],fill=(200,200,200))
    return im
def row(k):
    R=Image.new('RGB',(w*3+8,h));[R.paste(cell(s,k),(i*(w+4),0)) for i,s in enumerate(S)];return R
row(bk).save(f'{out}/ba_cot_vfx_phu_nhieu_nhat.png')
row(cast+12).save(f'{out}/ba_cot_vfx_dau_chieu.png');row(cast-6).save(f'{out}/ba_cot_idle.png')
fr=f'{out}/_v';os.makedirs(fr,exist_ok=True)
for k in range(n):row(k).save(f'{fr}/{k:04d}.png')
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',f'{fr}/%04d.png','-c:v','libx264','-pix_fmt','yuv420p','-crf','20',f'{out}/huyenmac_3_co_thien_cuong.mp4'],check=True)
import shutil;shutil.rmtree(fr)
