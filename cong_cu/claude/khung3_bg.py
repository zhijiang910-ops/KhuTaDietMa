# Nền khung chung cho Nhân Vật / Âm Giới / 18 Tầng: lấy hanhnang3.webp, xóa vùng nội dung thành mặt đá,
# làm ô menu 2 (Hành Nang) bình thường (bỏ quầng đỏ), cắt tờ giấy dùng cho cột phải.
import numpy as np
from PIL import Image, ImageFilter
D='game/assets/ui/popup/'
im=Image.open(D+'hanhnang3.webp').convert('RGB');a=np.array(im).astype(float)
rng=np.random.default_rng(11)
def fbm(h,w):
    z=np.zeros((h,w))
    for s,wt in((48,.5),(16,.8),(5,1.0),(2,.7)):
        g=rng.normal(0,1,(h//s+3,w//s+3));g=np.array(Image.fromarray(g.astype('float32')).resize((w,h),Image.BICUBIC));z+=g*wt
    return z/np.std(z)
# giấy (trước khi xóa)
paper=im.crop((1296,272,1612,704));paper.save(D+'giay3.webp',quality=88)
# ô menu 2: dựng lại từ ô 1 (bỏ quầng đỏ), thay icon người bằng túi lấy từ ô đỏ gốc
o=a.copy()
bag=o[286:332,26:84].copy()
bm=(bag[:,:,0]>175)&(bag[:,:,1]>140)&(bag[:,:,2]>95)
blk=o[198:264,0:222].copy()             # ô 1 (cao 66)
for y in range(blk.shape[0]):           # xóa icon người bằng gỗ phẳng bên phải
    blk[y,32:76]=blk[y,118:162]
gap=o[260:264,0:222].copy()
a[264:346,0:222]=np.vstack([np.tile(gap,(2,1,1)),blk,np.tile(gap,(2,1,1))])[:82]
oy=266+6+ (66-46)//2 - 198+198  # đặt túi giữa ô
for y in range(bag.shape[0]):
    for x in range(bag.shape[1]):
        if bm[y,x]: a[272+(66-46)//2+y,26+x]=bag[y,x]
# vùng nội dung
X0,Y0,X1,Y1=214,196,1654,856
h,w=Y1-Y0,X1-X0
n=fbm(h,w);tex=np.array([24,28,30.])[None,None,:]+n[:,:,None]*np.array([6,6.5,7])
sp=rng.random((h,w));tex[sp>0.995]+=20;tex[sp<0.004]-=10
yy,xx=np.mgrid[0:h,0:w];ed=np.minimum(np.minimum(xx,w-1-xx),np.minimum(yy,h-1-yy))
tex*=(0.8+0.2*np.clip(ed/50,0,1))[:,:,None]
m=np.clip(ed/8,0,1);m=np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(2)))/255.
reg=a[Y0:Y1,X0:X1];a[Y0:Y1,X0:X1]=reg*(1-m[:,:,None])+np.clip(tex,0,255)*m[:,:,None]
Image.fromarray(a.clip(0,255).astype('uint8')).save(D+'khung3.webp',quality=90)
print('ok')
