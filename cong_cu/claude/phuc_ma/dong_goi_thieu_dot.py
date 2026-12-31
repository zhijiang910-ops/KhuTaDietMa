"""Icon Thiêu Đốt (3 ô 724², nền đen): python3 dong_goi_thieu_dot.py -> status_burn.png 3 ô 72x96, đáy lửa cùng một chỗ"""
import os,numpy as np
from PIL import Image
from scipy import ndimage as N
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_THIEU_DOT_gpt.png').convert('RGB')).astype('float32');assert a.shape==(724,2172,3)
m=a.max(2);l,n=N.label(m<26);ngoai=np.isin(l,np.unique(np.r_[l[0],l[-1]]));A=1-N.binary_dilation(ngoai,iterations=2).astype('float32');t=Image.new('RGBA',(216,96))
for i in range(3):
  s=slice(i*724+102,i*724+622);al=A[8:701,s];ys,xs=np.nonzero(al);print('o',i,'cao',ys.min(),ys.max(),'ngang',xs.min(),xs.max(),'day x',xs[ys>ys.max()-6].mean().round())
  p=np.dstack([a[8:701,s]*al[...,None],al*255]);p=np.dstack([np.array(Image.fromarray(p[...,k]).resize((72,96),4)) for k in range(4)]);p[...,:3]/=np.maximum(p[...,3:]/255,.004);t.paste(Image.fromarray(np.clip(p,0,255).astype('uint8')),(i*72,0))
O=R+'game/assets/vfx/status/status_burn.png';t.save(O,optimize=True);print(os.path.getsize(O),'byte')
