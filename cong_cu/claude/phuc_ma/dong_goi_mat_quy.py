# mặt quỷ đầu thanh: tím Thủ Lĩnh/Hung Linh, đỏ Trùm, đen nứt vàng Đại Hung (hàng trên mat_quy_6.png, ChatGPT). Ô 384x405, game vẽ 256x270
from PIL import Image,ImageFilter
import numpy as np
from scipy import ndimage as N
I=Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/mat_quy_6.png').convert('RGB');a=np.array(I);m=a.max(-1)
nen,_=N.label(m<16);ids=np.unique(np.r_[nen[0],nen[-1],nen[:,0],nen[:,-1]]);bg=np.isin(nen,ids[ids>0])
fg=N.binary_opening(~bg,iterations=1);lb,n=N.label(fg);sz=N.sum(fg,lb,range(1,n+1))
O=[]
for r in range(1):
  for c in range(3):
    x0,x1,y0,y1=[(20,500),(500,1010),(1010,1536)][c]+((0,505) if r==0 else (505,1024))
    s=np.pad(m[y0:y1,x0:x1]>26,30);l,k=N.label(s);z=N.sum(s,l,range(1,k+1));s=np.isin(l,1+np.where(z>150)[0])
    yy,xx=np.mgrid[-11:12,-11:12];dia=xx*xx+yy*yy<=121
    d2=xx*xx+yy*yy<=25;s=N.binary_fill_holes(N.binary_closing(s,dia));s=N.binary_dilation(s,d2);l,k=N.label(s);s=l==1+int(np.argmax(N.sum(s,l,range(1,k+1))))
    al=np.array(Image.fromarray((s*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)));y,x=np.where(al>40);b=(x.min(),y.min(),x.max()+1,y.max()+1)
    q=Image.fromarray(np.dstack([np.maximum(np.pad(a[y0:y1,x0:x1],((30,30),(30,30),(0,0))),[14,9,10]).astype('uint8'),al])).crop(b);O.append(q)
for q,ten,h in zip(O,('tim','do','dh'),(236,246,262)):
    h=round(h*1.5);q=q.resize((round(q.width*h/q.height),h),Image.LANCZOS);o=Image.new('RGBA',(384,405));o.paste(q,((384-q.width)//2,(405-h)//2));o.save(f'game/assets_v2/hud/tb_mat_{ten}.webp',quality=92,method=6)
