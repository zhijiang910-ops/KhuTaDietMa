# Bốn khung thẻ tu luyện (nguon/sanh_tru_ma/the_tu_luyen) -> game/assets/ui/hud/ui_card_t0..3.webp; gỡ ánh xanh lá sót ở mép. Tranh gốc giữ nguyên.
import numpy as np
from PIL import Image
for k,n in enumerate(('01_Nga','02_Lam','03_Tim','04_Hac')):
    a=np.array(Image.open(f'nguon/sanh_tru_ma/the_tu_luyen/{n}.png').convert('RGBA')).astype(float)
    a[...,1]=np.minimum(a[...,1],np.maximum(a[...,0],a[...,2]));Image.fromarray(a.astype('uint8')).save(f'game/assets/ui/hud/ui_card_t{k}.webp',quality=92,method=6)
