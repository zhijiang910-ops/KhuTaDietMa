# V Kim Cang Nộ Mục: V_hao_quang_gpt.png 1254, 3x3 ô 418, tâm người (212,235). Tách nền đen; nửa trái = lửa (vẽ sau người), nửa phải = dải ngọc (vẽ trước người). Ra vfx_v.webp 2004x1002, ô 334
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/V_hao_quang_gpt.png').convert('RGB')).astype('float32')
for k in range(3): a[418:432,k*418:k*418+418]*=np.linspace(0,1,14)[:,None,None]**.7 # ngọn tóc mặt Kim Cang bị cắt phẳng ở mép ô: mờ dần
m=a.max(2);A=np.clip((m-9)/120,0,1);rgb=(a/np.maximum(A,.02)[...,None]).clip(0,255);ng=np.clip((a[...,1]-a[...,0]*1.02)/14,0,1);ng[:418]=0
def ra(al): return Image.fromarray(np.dstack([rgb*(al>0)[...,None],al*255]).round().astype('uint8'),'RGBA').resize((1002,1002),Image.LANCZOS)
o=Image.new('RGBA',(2004,1002));o.paste(ra(A*(1-ng)),(0,0));o.paste(ra(A*ng),(1002,0));o.save(R+'game/assets_v2/phuc_ma/vfx_v.webp',quality=90,method=6)
