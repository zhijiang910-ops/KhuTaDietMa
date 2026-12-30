"""Đóng gói sheet Phục Ma cho game: python3 cong_cu/claude/phuc_ma/dong_goi.py
Đọc nguon/phuc_ma_v8 -> game/assets_v2/phuc_ma/atlas.webp + game/view/hero_pm_data.js. Ảnh rộng <= 2048, khung cắt sát, khung trùng dùng chung."""
import json,os,sys,hashlib,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from dong_mau import tk,keo,ranh
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/';I=R+'nguon/phuc_ma_v8/'
M=json.load(open(I+'v8.json'));AX,GY=M['anchor_x'],M['ground_y'];W=M['frame_width'];rec=[];seen={};an={}
G=tk(np.array(Image.open(I+'idle_4x1.png').convert('RGBA').crop((0,0,W,256))))   # màu gốc: khung đứng đầu tiên
for n,a in M['animations'].items():
    S=Image.open(I+a['file']).convert('RGBA');L=[]
    for i in range(a['frames']):
        f=Image.fromarray(keo(np.array(S.crop((i*W,0,i*W+W,256))),G,ranh(n,i)));b=f.getchannel('A').point(lambda v:255*(v>4)).getbbox();q=f.crop(b);k=hashlib.md5(q.tobytes()+str(b).encode()).hexdigest()
        if k not in seen:
            r={'im':q,'ox':b[0]-AX,'oy':b[1]-GY}
            if (n,i) in {('punch_left',2),('punch_left',3),('punch_left',4),('punch_right',2)}:   # chỉ khung đã duỗi tay
                al=np.array(f)[90:145,:,3]>128;x=int(np.where(al.any(0))[0].max());y=90+int(np.where(al[:,x-4])[0].mean());r['fist']=[x-8-AX,y-GY]
            seen[k]=len(rec);rec.append(r)
        L.append(seen[k])
    an[n]={'f':L,'ms':a['ms']}
x=y=h=0
for r in sorted(rec,key=lambda r:-r['im'].height):
    w,hh=r['im'].size
    if x+w+2>2048:x=0;y+=h+2;h=0
    r['p']=(x,y);x+=w+2;h=max(h,hh)
A=Image.new('RGBA',(2048,y+h))
for r in rec:A.paste(r['im'],r['p'])
A.save(R+'game/assets_v2/phuc_ma/atlas.webp',lossless=True,quality=90,method=6)
D={'f':[[*r['p'],*r['im'].size,r['ox'],r['oy'],*r.get('fist',[])] for r in rec],'an':an}
open(R+'game/view/hero_pm_data.js','w').write('/* Tạo bởi cong_cu/claude/phuc_ma/dong_goi.py, đừng sửa tay. f: [x,y,rộng,cao,lệch neo x,lệch neo y,(nắm tay x,y)] */\nwindow.PM8_DATA='+json.dumps(D,separators=(',',':'))+';\n')
print(len(rec),'khung',A.size,os.path.getsize(R+'game/assets_v2/phuc_ma/atlas.webp')//1024,'KB')
