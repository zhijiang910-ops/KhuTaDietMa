# Cắt bốn ảnh đại diện Phục Ma Tự từ nguon/sanh_tru_ma/ANH_DAI_DIEN_PHUC_MA.png vào khuôn 512
# (lòng vòng tròn tâm 256,282 bán kính 150). Tranh gốc giữ nguyên.
# Bốn ảnh cùng một tỉ lệ để mặt to bằng nhau. ANH_DAI_DIEN_6.png để dành cho phái sau.
from PIL import Image
G=Image.open('nguon/sanh_tru_ma/ANH_DAI_DIEN_PHUC_MA.png').convert('RGB');NEN=G.getpixel((8,8))
K=.53
# tên: ô trái, ô trên, đáy tranh, tâm x
B=dict(pm_duoi_ngua=(0,0,618,325),pm_dau_cao=(627,0,618,925),pm_toc_bac=(0,627,1240,322),pm_che_mat=(627,627,1240,935))
for n,(l,t,d,x) in B.items():
    im=G.crop((l,t,l+627,d));im=im.resize((round(im.width*K),round(im.height*K)),Image.LANCZOS)
    o=Image.new('RGB',(512,512),NEN);o.paste(im,(round(256-(x-l)*K),438-im.height))
    o.save(f'game/assets_v2/ttl/avatar_v4/{n}.webp',quality=90,method=6)
