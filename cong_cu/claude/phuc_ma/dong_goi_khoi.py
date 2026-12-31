"""Khói nhẹ từ hố X (4x2 ô 384x512, nền đen): python3 dong_goi_khoi.py -> vfx_x_khoi.webp 4x2 ô 192x256, gốc khói tại (97, 232)"""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/X_KHOI_gpt.png').convert('RGB')).astype('float32');assert a.shape==(1024,1536,3)
print('sang nhat tung o',[int(a[j//4*512:j//4*512+512,j%4*384:j%4*384+384].max()) for j in range(8)])
m=a.max(2);A=np.clip((m-2)/34,0,1);C=a/np.maximum(m,1)[...,None]*190   # màu khói xám ấm, độ đặc theo độ sáng của hình
y=np.arange(1024)%512;A*=np.clip((468-y)/16,0,1)[:,None]*np.clip(y/12,0,1)[:,None]   # gốc hình bị cắt phẳng: cho mờ 16 px
p=np.dstack([C*A[...,None],A*255]);p=np.dstack([np.array(Image.fromarray(p[...,k]).resize((768,512),3)) for k in range(4)]);p[...,:3]/=np.maximum(p[...,3:]/255,.004)
O=R+'game/assets_v2/phuc_ma/vfx_x_khoi.webp';Image.fromarray(np.clip(p,0,255).astype('uint8')).save(O,quality=84,method=6,alpha_quality=90);print(os.path.getsize(O)//1024,'KB')
