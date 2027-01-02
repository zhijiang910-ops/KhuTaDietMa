"""CỬA KHÓA NÉT: đo viền đen ngoài của hình mới so với MAIN, ở đúng cỡ trong trận (phóng 4 lần).
python3 do_net.py <ảnh> <cao trong trận px> [cột x hàng, mặc định 1x1, chỉ đo ô đầu]   thoát mã 1 nếu KHÔNG ĐẠT
Số đo: bề dày viền (px trong trận) = trung vị, dọc quanh người, của quãng tối liền tính từ mép vào (độ sáng < 50), và % chu vi có viền.
Chỉ bắt được viền. Cách tô (ba mức màu, vân vụn) vẫn phải NHÌN trên ảnh so cả bộ."""
import sys,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
import os
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
def tach(p,luoi=(1,1)):
  im=Image.open(p).convert('RGBA');im=im.crop((0,0,im.width//luoi[0],im.height//luoi[1]));a=np.array(im).astype(float)
  if a[...,3].min()>250:
    g=np.median(a[:6,:,:3].reshape(-1,3),0);m=(np.abs(a[...,:3]-g).max(2)>24).astype('uint8')*255;q=Image.fromarray(np.pad(m,1)).copy();ImageDraw.floodfill(q,(0,0),128);k=(np.array(q)!=128)[1:-1,1:-1]
    L,n=nd.label(k);k=L==1+int(np.argmax(nd.sum(k,L,range(1,n+1))));a[...,3]=k*255
  im=Image.fromarray(a.astype('uint8'));return im.crop(im.getbbox())
def do(im,cao,K=4):
  h=round(cao*K);im=im.resize((max(1,round(im.width*h/im.height)),h),Image.LANCZOS);a=np.array(im).astype(float);m=a[...,3]>128;toi=(a[...,:3].mean(2)<50)&m
  m=np.pad(m,2);toi=np.pad(toi,2);D,(iy,ix)=nd.distance_transform_edt(m,return_indices=True)
  # mỗi điểm mép: đi vào theo pháp tuyến, bỏ 1,5 px răng cưa đầu, đếm quãng tối liền
  gy,gx=np.gradient(nd.gaussian_filter(m.astype(float),2.5));y,x=np.where((D>0)&(D<=1));n=np.hypot(gy[y,x],gx[y,x])+1e-6;dy,dx=gy[y,x]/n,gx[y,x]/n
  song=np.ones(len(y),bool);dai=np.zeros(len(y));bd=np.zeros(len(y),bool)
  for r in np.arange(1,14*K/2,.5):
    yy=np.clip(np.round(y+dy*r).astype(int),0,m.shape[0]-1);xx=np.clip(np.round(x+dx*r).astype(int),0,m.shape[1]-1);t=toi[yy,xx]
    if r<=3:bd|=t;dai[t]=r
    else:song&=bd&t;dai[song]=r
  return float(np.median(dai[bd]))/K if bd.any() else 0.,float(bd.mean()*100)
if __name__=='__main__':
  luoi=tuple(map(int,sys.argv[3].split('x'))) if len(sys.argv)>3 else (1,1)
  m0,c0=do(tach(R+'nguon/phuc_ma_v8/master/MASTER_GANG.png'),105);v,c=do(tach(sys.argv[1],luoi),float(sys.argv[2]))
  ok=v>=m0*.7 and c>=c0*.85 and v<=2.05;print(f'main: viền {m0:.2f} px, phủ {c0:.0f}% | hình này: viền {v:.2f} px ({v/m0*100:.0f}%), phủ {c:.0f}%');print('ĐẠT viền' if ok else 'KHÔNG ĐẠT viền (cần từ 70% bề dày và 85% độ phủ của main, và KHÔNG QUÁ 2 px; dày quá thì gọt bằng got_vien.py)');sys.exit(0 if ok else 1)
