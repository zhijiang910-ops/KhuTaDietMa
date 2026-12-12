# Dựng texture runtime Mao Sơn VFX V7 từ ảnh nguồn (giữ nguyên nguồn ở nguon/master_amgioi/ms_vfx_v7).
# Cắt bbox alpha + lề 4 px, thu LANCZOS về rộng tối đa cho gấp ~3 cỡ hiển thị, ghi webp lossless. Chạy: python3 -I ms_v7_build.py
import os,json
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))
S=os.path.join(R,'nguon/master_amgioi/ms_vfx_v7');O=os.path.join(R,'game/assets/vfx_v7/maoson')
M=[('a01','01_ATTACK_A_KIEM/a01_kiem_khi_head.png',512),('a02','01_ATTACK_A_KIEM/a02_kiem_khi_trail.png',512),('a03','01_ATTACK_A_KIEM/a03_kiem_khi_impact.png',320),
('b01','02_ATTACK_B_BUA/b01_talisman_simple_base.png',160),('b02','02_ATTACK_B_BUA/b02_talisman_flight_aura.png',512),('b03','02_ATTACK_B_BUA/b03_rune_burst_impact.png',360),
('c01','03_ATTACK_C_NGU_KIEM_THIEN_GIANG/c01_hand_seal_command_v4_kept.png',256),('c02','03_ATTACK_C_NGU_KIEM_THIEN_GIANG/c02_sword_gather_aura.png',160),('c03','03_ATTACK_C_NGU_KIEM_THIEN_GIANG/c03_descent_energy_streak.png',112),
('c04','03_ATTACK_C_NGU_KIEM_THIEN_GIANG/c04_descent_impact.png',420),('c05','03_ATTACK_C_NGU_KIEM_THIEN_GIANG/c05_residual_energy.png',320)]
info={}
for k,f,w in M:
    im=Image.open(os.path.join(S,f)).convert('RGBA');bb=im.getchannel('A').point(lambda v:255 if v>4 else 0).getbbox()
    im=im.crop((max(0,bb[0]-4),max(0,bb[1]-4),min(im.width,bb[2]+4),min(im.height,bb[3]+4)))
    if im.width>w:im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(os.path.join(O,k+'.webp'),lossless=True,method=6);info[k]=dict(src=f,runtime=[im.width,im.height],bytes=os.path.getsize(os.path.join(O,k+'.webp')))
json.dump(info,open(os.path.join(O,'_manifest.json'),'w'),indent=1,ensure_ascii=False);print(info)
