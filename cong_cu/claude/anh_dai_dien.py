# Cắt bảng bốn ảnh đại diện (2x2, 1254px) vào khuôn 512 (lòng vòng tròn tâm 256,282 bán kính 150). Tranh gốc giữ nguyên.
# Dùng: python3 cong_cu/claude/anh_dai_dien.py phucma|maoson [thư mục ra]
# Mỗi ảnh: ô trái, ô trên, đáy tranh, tâm x. Cùng một tỉ lệ để mặt to bằng nhau.
import sys
from PIL import Image
K=.53
BANG=dict(
 phucma=('ANH_DAI_DIEN_PHUC_MA',dict(pm_duoi_ngua=(0,0,618,325),pm_dau_cao=(627,0,618,925),pm_toc_bac=(0,627,1240,322),pm_che_mat=(627,627,1240,935))),
 maoson=('ANH_DAI_DIEN_MAO_SON',dict(ms_toc_bac=(0,0,601,325),ms_bit_mat=(627,0,601,950),ms_non_la=(0,614,1234,318),ms_bui_toc=(627,614,1234,950))))
f,B=BANG[sys.argv[1]];ra=sys.argv[2] if len(sys.argv)>2 else 'game/assets_v2/ttl/avatar_v4'
G=Image.open(f'nguon/sanh_tru_ma/{f}.png').convert('RGB');NEN=G.getpixel((8,8))
for n,(l,t,d,x) in B.items():
    im=G.crop((l,t,l+627,d));im=im.resize((round(im.width*K),round(im.height*K)),Image.LANCZOS)
    o=Image.new('RGB',(512,512),NEN);o.paste(im,(round(256-(x-l)*K),438-im.height))
    o.save(f'{ra}/{n}.webp',quality=90,method=6)
