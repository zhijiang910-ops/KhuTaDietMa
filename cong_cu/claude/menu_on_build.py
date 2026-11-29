# Nền sáng của mục menu đang chọn (lấy từ ô Hành Nang đã vẽ sẵn trong hanhnang3.webp, bỏ túi, ghép icon ngà của từng mục)
import numpy as np
from PIL import Image
D='game/assets/ui/popup/'
hn=Image.open(D+'hanhnang3.webp').convert('RGB');kg=Image.open(D+'khung3.webp').convert('RGB')
W,H=1672,941
# ô Hành Nang đang chọn: x 8..215, y 275..335, nở (8,6)
ex,ey=8,6
x0,y0,x1,y1=8-ex,275-ey,215+ex,335+ey
hl=np.array(hn.crop((x0,y0,x1,y1))).astype(float)
# xóa túi: chép cột đỏ phẳng bên phải đè lên vùng icon (x 20..90 tương đối với ô)
ix0,ix1=ex+16,ex+92
hl[:,ix0:ix1]=hl[:,ix1+4:ix1+4+(ix1-ix0)]
hl=Image.fromarray(hl.clip(0,255).astype('uint8'))
items={'nhanvat':(1.08,21.25,10.89,6.16),'inv':(0.48,29.22,12.38,6.38),'luyendan':(1.08,36.66,10.89,6.38),'luyenvk':(1.08,44.63,10.89,5.84),'tangbao':(1.08,52.07,10.89,5.84),'amgioi':(1.08,59.51,10.89,6.38),'caidat':(1.08,67.48,10.89,6.38)}
for k,(l,t,w,h) in items.items():
    rx,ry,rw,rh=round(l*W/100),round(t*H/100),round(w*W/100),round(h*H/100)
    out=hl.resize((rw+2*ex,rh+2*ey),Image.LANCZOS).convert('RGBA')
    # icon ngà: lấy từ ô tương ứng trong hanhnang3 (ô Hành Nang: túi nằm trên nền đỏ nên lấy ở bản gốc ô đó)
    src=hn
    reg=np.array(src.crop((rx+10,ry+4,rx+92,ry+rh-4))).astype(int)
    m=(reg.mean(axis=2)>150)&((reg[:,:,0]-reg[:,:,2])<95)&(reg[:,:,1]>120)
    ic=np.zeros(reg.shape[:2]+(4,),dtype='uint8');ic[:,:,:3]=reg;ic[:,:,3]=np.where(m,255,0)
    icim=Image.fromarray(ic,'RGBA')
    out.alpha_composite(icim,(ex+10,ey+4))
    out.save(D+f'menu_on_{k}.webp',quality=92)
    print(k,out.size)
