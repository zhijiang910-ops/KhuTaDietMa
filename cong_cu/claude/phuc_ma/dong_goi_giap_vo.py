"""Icon Giáp Vỡ (2 ô 887², nền đen): python3 dong_goi_giap_vo.py -> status_armor_break.png 2 ô 96x96 (khe sáng, khe tối), hai ô trùng chỗ. Chỉ tách nền và thu nhỏ."""
import os,numpy as np
from PIL import Image
from scipy import ndimage as N
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_GIAP_VO_gpt.png').convert('RGB')).astype('float32');assert a.shape==(887,1774,3)
S=96;t=Image.new('RGBA',(S*2,S));bb=[]
for i in range(2):
  o=a[:,i*887:(i+1)*887];l,_=N.label(N.binary_closing(o.max(2)>30,iterations=3));l=l==np.bincount(l.ravel())[1:].argmax()+1;A=N.binary_erosion(N.binary_fill_holes(l),iterations=2);ys,xs=np.nonzero(A);bb.append((xs.min(),xs.max(),ys.min(),ys.max()));print('o',i,bb[-1])
  if i==0:cx,cy=(bb[0][0]+bb[0][1])//2,(bb[0][2]+bb[0][3])//2;h=max(bb[0][1]-bb[0][0],bb[0][3]-bb[0][2])//2+4
  al=A.astype('float32')*255;s=np.s_[cy-h:cy+h,cx-h:cx+h];p=np.dstack([o*(al/255)[...,None],al])[s];p=np.dstack([np.array(Image.fromarray(p[...,k]).resize((S,S),Image.BOX)) for k in range(4)]);p[...,:3]/=np.maximum(p[...,3:]/255,.004);t.paste(Image.fromarray(np.clip(p,0,255).astype('uint8')),(i*S,0))
O=R+'game/assets/vfx/status/status_armor_break.png';t.save(O,optimize=True);print(os.path.getsize(O),'byte')
