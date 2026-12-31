# Đuôi lửa xoắn cú cuối F: F2_DUOI_XOAN_gpt.png (1254x1254, 2x2, nền đen) -> vfx_f_duoi.webp, 4 ô 360x260 một hàng, mũi trái (chỗ bám nắm đấm) ở (6,130)
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F2_DUOI_XOAN_gpt.png').convert('RGB')).astype('float32');A=np.clip((a.max(2)-7)/110,0,1)
im=Image.fromarray(np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255),A*255]).round().astype('uint8'),'RGBA');o=Image.new('RGBA',(1440,260))
for k,(x,y) in enumerate(((178,310),(26,307),(26,305),(44,307))):
    X=k%2*627+x-10;Y=k//2*627+y-210;c=Image.new('RGBA',(581,420));b=im.crop((k%2*627,k//2*627,k%2*627+627,k//2*627+627));c.paste(b,(10-x,210-y))
    o.paste(c.convert('RGBa').resize((360,260),Image.LANCZOS).convert('RGBA'),(k*360,0))
o.save(R+'game/assets_v2/phuc_ma/vfx_f_duoi.webp',quality=92,method=6)
# Hổ: lọn bờm sau gáy (x 40..150 của ô, khung 4-7) mờ dần, nhường chỗ cho đuôi xoắn. Luôn lấy từ bản gốc trong git để chạy lại không mờ chồng
import subprocess,io
g=Image.open(io.BytesIO(subprocess.check_output(['git','-C',R,'show','868d3bf:game/assets_v2/phuc_ma/vfx_f_ho.webp']))).convert('RGBA');h=np.array(g).astype('float32')
m=np.clip((np.arange(400)-55)/95,0,1);m=m*m*(3-2*m)
for k in range(4,8):h[250:500,(k-4)*400:(k-4)*400+400,3]*=m
Image.fromarray(h.round().astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_f_ho.webp',quality=92,method=6)
