"""Đóng gói bàn tay chưởng trời X: python3 dong_goi_x.py <thư mục ảnh kiểm>. Ra game/assets_v2/phuc_ma/vfx_x.webp (lưới 3x2, ô 512).
Nền đen -> trong suốt; phần kim loại tối bên trong bàn tay giữ ĐẶC (mặt nạ lấy từ khung 2, dời theo từng ô), không bị nhìn xuyên."""
import os,sys,numpy as np
from PIL import Image,ImageFilter,ImageDraw
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_gemini/T5_chuong_x3_ho_gpt.png').convert('RGB')).astype('float32')/255
o=lambda j:a[j//3*512:j//3*512+512,j%3*512:j%3*512+512]
def than(c):   # vùng bàn tay kín: loang nền tối từ mép vào, phần không tới được là tay
  m=Image.fromarray(((c.max(2)>.16)*255).astype('uint8')).filter(ImageFilter.MaxFilter(5));m=np.pad(np.array(m),1);p=Image.fromarray(m).copy();ImageDraw.floodfill(p,(0,0),128);k=(np.array(p)!=128)[1:-1,1:-1]
  return Image.fromarray((k*255).astype('uint8')).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(5))
B=o(1).mean(2);ra=Image.new('RGBA',(1536,1024))
# bỏ lửa quanh tay: mặt nạ tay = giao của khung 1 và khung 4 (lửa mỗi khung khác nhau, tay giống nhau)
def doi(im,dx,dy):return np.roll(np.roll(im,dy,0),dx,1)
def lech(x,y):
  best=None
  for dy in range(-10,11,1):
    for dx in range(-14,15,1):
      e=float(np.abs(x[110:450:3,90:420:3]-doi(y,dx,dy)[110:450:3,90:420:3]).mean())
      if best is None or e<best[0]:best=(e,dx,dy)
  return best[1:]
L=[lech(o(j).mean(2),B) for j in range(5)];L.append(L[4]);print('lech',L)
G=np.ones((512,512),bool)
for j in(0,1,3):G&=doi(np.array(than(o(j)))>128,-L[j][0],-L[j][1])
# chỉ thân tay được đặc; khoảng giữa hào quang, dải lụa phải trong suốt (toạ độ theo khung 2)
P_=Image.new('L',(512,512),0);ImageDraw.Draw(P_).polygon([(191,122),(206,108),(262,97),(318,108),(333,122),(331,152),(356,215),(474,312),(474,350),(425,428),(315,425),(312,486),(208,486),(204,440),(110,450),(44,392),(44,345),(172,215),(194,160)],fill=255);G&=np.array(P_)>0
G=Image.fromarray((G*255).astype('uint8')).filter(ImageFilter.MedianFilter(7));G=np.array(G.filter(ImageFilter.GaussianBlur(1.2))).astype('float32')/255
for j in range(6):
  c=o(j);m=np.clip((c.max(2)-.03)/.97,0,1);A=np.clip(m*1.6,0,1);d=doi(G,*L[j])*(1,1,1,1,.55,0)[j]
  C=np.clip(c/np.maximum(A,.02)[...,None],0,1);F=np.maximum(A,d);rgb=np.where((d>A)[...,None],c*A[...,None]*0+np.clip(c*1.0,0,1),C) if j<5 else C
  # chỗ tay đặc: màu gốc; chỗ lửa: màu đã khử nền đen
  k=d[...,None];rgb=np.clip(c*k+C*(1-k),0,1) if j<4 else np.clip(rgb,0,1)
  y=np.arange(512);v=np.clip(np.minimum(y+1,512-y)/14,0,1);Y_,X_=np.mgrid[:512,:512];e_=(np.abs(X_-255.5)/258)**3.2+(np.abs(Y_-255.5)/262)**3.2;F=np.maximum(F*np.clip((1.02-e_)/.34,0,1),F*(d>.9))   # không để tia lửa cụt ở mép ô
  ra.paste(Image.fromarray((np.dstack([rgb,F])*255).astype('uint8')),(j%3*512,j//3*512))
O=R+'game/assets_v2/phuc_ma/vfx_x.webp';ra.save(O,quality=90,method=6,alpha_quality=95);print(os.path.getsize(O)//1024,'KB')
bg=Image.open(R+'game/assets/map/htnd/htnd_bg.webp').convert('RGBA').crop((400,300,1168,812)).resize((1536,1024));bg.alpha_composite(ra);bg.convert('RGB').save(sys.argv[1]+'/x_nen.png')
