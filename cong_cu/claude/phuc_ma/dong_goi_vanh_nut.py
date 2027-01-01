"""Vành nút đồng cổ (ChatGPT 01/01) -> lớp đồng (rãnh tối) + mặt nạ rãnh để game đổ màu phái. Chạy từ gốc repo."""
from PIL import Image,ImageFilter,ImageChops
import numpy as np
G='nguon/phuc_ma_v8/goc/vanh_nut/';R='game/assets_v2/combat_hud/';N=192
for ten,ra in(('vanh_thuong_A','vanh_thuong'),('vanh_dai_chieu','vanh_dai'),('vanh_nho','vanh_nho')):
    a=Image.open(G+ten+'.png').convert('RGBA');k=Image.open(G+ten+'_key.png').convert('L')
    x=np.array(a).astype(float);no=np.array(k.filter(ImageFilter.MaxFilter(5)))>0
    xanh=(x[...,1]>x[...,0]+6)&(x[...,1]>x[...,2]+6)          # viền xanh lem
    x[no|xanh,:3]=(26,18,11)
    al=x[...,3]; 
    # cắt vuông quanh tâm theo vòng ngoài, thu một lần bằng premultiply
    r=int(max(abs(np.argwhere(al>20)-313).max(0)))+2;b=(313-r,313-r,313+r+1,313+r+1)
    p=x.copy();p[...,:3]*=al[...,None]/255
    ch=[Image.fromarray(p[...,i].astype('float32')).crop(b).resize((N,N),Image.LANCZOS) for i in range(4)]
    q=np.stack([np.array(c) for c in ch],-1);A=np.clip(q[...,3:],0,255);q[...,:3]=np.where(A>1,q[...,:3]*255/np.maximum(A,1),0);q[...,3:]=A
    Image.fromarray(np.clip(q,0,255).round().astype('uint8')).save(R+ra+'.webp',quality=92,method=6)
    m=k.crop(b).resize((N,N),Image.LANCZOS);w=Image.new('RGBA',(N,N),(255,255,255,0));w.putalpha(m);w.save(R+ra+'_ranh.webp',quality=90,method=6)
    d=(np.array(a)[313,:,3]>20).nonzero()[0];g=np.diff(d).argmax();print(ra,'r',r,'long/ngoai',round((d[g+1]-d[g])/(2*r+1),3),'xanh lem',int(xanh.sum()))
