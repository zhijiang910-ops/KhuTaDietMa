"""Gọt mỏng viền đen ngoài: python3 got_vien.py <png nền trong> <cao trận> <viền đích px> <ra.png>. Chỉ gọt chỗ mép là viền đen, không đụng nét trong; đầu nhọn mảnh giữ lại."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from do_net import do
def got(im,cao,dich):
  im=im.convert('RGBA');a=np.array(im).astype(float);al=a[...,3]/255;v0=do(im,cao)[0];k=im.height/cao;D=nd.distance_transform_edt(al>.5)
  mau=nd.binary_opening((a[...,:3].max(2)>=80)&(D>v0*k*.45),iterations=2)  # mảng màu thật, bỏ điểm mép lẫn nền
  tr=nd.distance_transform_edt(~mau)  # cách mảng màu bao xa
  lo,hi=0,(v0)*k;tot=im
  for _ in range(7):
    m=(lo+hi)/2;cat=np.clip(D-m+.5,0,1);cat=np.where(tr<=dich*k*.75,1,cat)  # còn sát màu thì giữ viền
    b=a.copy();c2=np.minimum(al,cat);L,n=nd.label(c2>.3);z=nd.sum(c2>.3,L,range(1,n+1));c2=np.where((L>0)&(L!=int(np.argmax(z))+1),0,c2);b[...,3]=255*c2;q=Image.fromarray(b.astype('uint8'));v=do(q,cao)[0]
    if v>dich:lo=m
    else:hi=m
    tot=q
  return tot,v0,do(tot,cao)
if __name__=='__main__':
  q,v0,v=got(Image.open(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3]));q.crop(q.getbbox()).save(sys.argv[4]);print('viền %.2f -> %.2f, phủ %.0f%%'%(v0,*v))
