"""Luồng lửa sau cổ tay bàn chưởng X (4 ô 384x1024, nền đen): python3 dong_goi_lua_co_tay.py -> vfx_x_lua.webp 4 ô 288x675 (cắt y 40..940), gốc lửa tại (142.5, 664) trong ô"""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/X_LUA_CO_TAY_gpt.png').convert('RGB')).astype('float32')
assert a.shape==(1024,1536,3);A=np.clip((a.max(2)-9)/110,0,1);q=np.dstack([np.minimum(a,A[...,None]*255),A*255])[40:940];t=Image.new('RGBA',(1152,675))
for i in range(4):
  p=np.dstack([np.array(Image.fromarray(q[:,i*384:i*384+384,k]).resize((288,675),3)) for k in range(4)]);p[...,:3]/=np.maximum(p[...,3:]/255,.004);t.paste(Image.fromarray(np.clip(p,0,255).astype('uint8')),(i*288,0))
O=R+'game/assets_v2/phuc_ma/vfx_x_lua.webp';t.save(O,quality=86,method=6,alpha_quality=90);print(t.size,os.path.getsize(O)//1024,'KB')
