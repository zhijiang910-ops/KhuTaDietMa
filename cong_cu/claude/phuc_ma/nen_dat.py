"""Nền đất Hoang Thôn: nối mép cho lặp liền + hạ tông đêm. NEN_DAT_1.png -> game/assets_v2/map/nen_dat.webp (1 px ảnh = 2/3 px thế giới)"""
from PIL import Image
import numpy as np
v=np.asarray(Image.open('nguon/map_moi/NEN_DAT_1.png').convert('RGB')).astype('float32');n=len(v);K=14
for ax in(0,1):  # hai mép đối diện kéo dần về trung bình chung trong K px
    v=np.moveaxis(v,ax,0);m=(v[0]+v[-1])/2;d0,d1=m-v[0],m-v[-1]
    for i in range(K):w=1-i/K;v[i]+=d0*w;v[-1-i]+=d1*w
    v=np.moveaxis(v,0,ax)
tb=v.mean((0,1));L=v.mean(2,keepdims=True);c=L+(v-L)*.62;c=c.mean((0,1))+(c-c.mean((0,1)))*.86   # bớt màu, bớt tương phản cho nền yên
c*=np.array([84,79,76])/c.mean((0,1));Image.fromarray(np.clip(c,0,255).round().astype('uint8')).save('game/assets_v2/map/nen_dat.webp',quality=88,method=6)
