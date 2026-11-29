# Dựng nền Hành Nang bản 3: xóa 7 khung ô trang bị vẽ sẵn (3 ô cao + 4 ô nhỏ) trong bảng trái,
# thay bằng mặt đá đen xanh liền mạch cùng tông; ô vuông và thẻ "Tổng cộng thêm" do CSS/DOM vẽ.
import numpy as np
from PIL import Image, ImageFilter
src='game/assets/ui/popup/hanhnang2.webp';out='game/assets/ui/popup/hanhnang3.webp'
im=Image.open(src).convert('RGB');a=np.array(im).astype(float);H,W=a.shape[:2]
rng=np.random.default_rng(7)
def fbm(h,w):
    z=np.zeros((h,w))
    for s,wt in((48,.5),(16,.8),(5,1.0),(2,.7)):
        g=rng.normal(0,1,(h//s+3,w//s+3));g=np.array(Image.fromarray(g.astype('float32')).resize((w,h),Image.BICUBIC))
        z+=g*wt
    return z/np.std(z)
X0,Y0,X1,Y1=238,298,706,814
h,w=Y1-Y0,X1-X0
n=fbm(h,w)
base=np.array([24,28,30.])
tex=base[None,None,:]+n[:,:,None]*np.array([6,6.5,7])
# vài đốm sáng/tối nhỏ như sạn đá
sp=rng.random((h,w));tex[sp>0.994]+=22;tex[sp<0.004]-=11
# tối dần ra rìa
yy,xx=np.mgrid[0:h,0:w];ed=np.minimum(np.minimum(xx,w-1-xx),np.minimum(yy,h-1-yy))
tex*= (0.82+0.18*np.clip(ed/40,0,1))[:,:,None]
# mặt nạ mềm ở mép (10px) để không lộ đường nối; chừa tấm bùa vàng góc trái trên
m=np.clip(ed/10,0,1)
m[:(400-Y0),:(272-X0)]=0
m=np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(2)))/255.
reg=a[Y0:Y1,X0:X1];a[Y0:Y1,X0:X1]=reg*(1-m[:,:,None])+np.clip(tex,0,255)*m[:,:,None]
Image.fromarray(a.clip(0,255).astype('uint8')).save(out,quality=90)
print('ok')
# xóa 2 vạch ngăn vẽ sẵn trên tờ giấy (cắt ngang nội dung chi tiết): chép dải giấy phẳng phía trên đè lên
im=Image.open(out).convert('RGB');b=np.array(im)
for y0,y1 in((545,565),(685,704)):
    for y in range(y0,y1):b[y,1300:1612]=b[y-26,1300:1612]
Image.fromarray(b).save(out,quality=90)
