# Tách lửa khỏi hình lò (không vẽ thêm): để lửa trong chính hình đó cháy động trong view/lo_luyen.js
from PIL import Image
import numpy as np
D='game/assets/ui/hud/'
def luu(a,f): Image.fromarray(a.clip(0,255).astype('uint8'),'RGBA').save(D+f,'WEBP',quality=92,alpha_quality=95,method=6)
a=np.array(Image.open(D+'ui_alchemy_cauldron.webp').convert('RGBA')).astype(float)
h,w=a.shape[:2];yy,xx=np.mgrid[:h,:w]
vanh=201-24*np.sqrt(np.clip(1-((xx-256)/113)**2,0,1))
m=np.clip((vanh-yy)/6,0,1)*((xx>157)&(xx<362))
l=a.copy();l[...,3]*=m;t=a.copy();t[...,3]*=1-m
luu(l[30:200,150:370],'lo_dan_lua.webp');luu(t,'lo_dan_than.webp')
b=np.array(Image.open(D+'ui_forge_furnace.webp').convert('RGBA')).astype(float)
R,G,B=b[...,0],b[...,1],b[...,2];mx=b[...,:3].max(-1);mn=b[...,:3].min(-1);hue=(mx-mn)
lam=(B>R+18)&(G>R+10);hong=(R>G+45)&(B>G+12);tr=(mn>150)&(B>=R-4)
k=(lam|hong|tr)&(xx>228)&(xx<455)&(yy>150)&(yy<372)&(hue+tr*80>42)
from PIL import ImageFilter
km=np.array(Image.fromarray((k*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(2.2))).astype(float)/255
c=b.copy();c[...,3]*=km;luu(c[146:376,224:460],'lo_ren_lua.webp')
im=Image.new('RGBA',(900,520),(16,16,20,255))
for f,x in(('lo_dan_than.webp',0),('lo_dan_lua.webp',420),('lo_ren_lua.webp',650)): q=Image.open(D+f).convert('RGBA');im.alpha_composite(q.crop((0,0,min(q.width,900-x),min(520,q.height))),(x,0))
import sys;im.convert('RGB').save(sys.argv[1])
