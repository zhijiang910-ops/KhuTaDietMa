"""Vòng lửa báo chỗ X sắp giáng (1254², nền đen, tâm vòng 625,607, bán kính tim vòng ~480): python3 dong_goi_vong_x.py -> vfx_x_vong.webp 600² (cắt vuông 1200 quanh tâm vòng)"""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/X_VONG_LUA_gpt.png').convert('RGB');assert i.size==(1254,1254)
L=np.array(i).astype('float32').max(2);y,x=np.nonzero(L>60);w=L[y,x]
import math
q=[(np.hypot(x-625,y-607)[(k:=(np.arctan2(y-607,x-625)//(math.pi/8)).astype(int)==j)]*w[k]).sum()/w[k].sum() for j in range(-8,8)];print('ban kinh tim vong theo 16 huong',np.round(q))
a=np.array(i.crop((25,7,1225,1207))).astype('float32');A=np.clip((a.max(2)-9)/110,0,1);p=np.dstack([np.minimum(a,A[...,None]*255),A*255]);p=np.dstack([np.array(Image.fromarray(p[...,k]).resize((600,600),3)) for k in range(4)]);p[...,:3]/=np.maximum(p[...,3:]/255,.004)
O=R+'game/assets_v2/phuc_ma/vfx_x_vong.webp';Image.fromarray(np.clip(p,0,255).astype('uint8')).save(O,quality=86,method=6,alpha_quality=90);print(os.path.getsize(O)//1024,'KB')
