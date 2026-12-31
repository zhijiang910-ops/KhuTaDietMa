"""Đồ đập được (6 món, nguyên + vỡ) và đồ trang trí (12 món) map Hoang Thôn -> game/assets_v2/map/*.webp + dữ liệu JS. python3 dong_goi_vat.py <ảnh kiểm>
Mỗi món cắt sát, neo đáy giữa. CAO: chiều cao trong game (px thế giới); ảnh ra gấp Z lần."""
import os,sys,json,colorsys,numpy as np
from PIL import Image
from cat_nen import tach,thu,lon
O='game/assets_v2/map/';os.makedirs(O,exist_ok=True);out={};pic=[]
def o(im,bo,i,**k):
    """bo: mốc chia cột từng hàng, tính trên bề ngang 1100 (hình vẽ không nằm đúng ô đều)"""
    c=[round(v*im.width/1100) for v in bo[i//4]];H=im.height/3;y=i//4*H;return tach(im.crop((c[i%4],round(y),c[i%4+1],round(y+H))),**k)
D=[[0,265,553,803,1100]]*3;T=[[0,312,612,850,1100],[0,340,575,790,1100],[0,265,575,850,1100]]
def luu(u,ten,z,ra):
    u=lon(u,.0012);b=Image.fromarray((u[...,3]>70).astype('uint8')*255).getbbox();c=u[b[1]:b[3],b[0]:b[2]];s=thu(c,round(c.shape[1]*z*ra),round(c.shape[0]*z*ra));s.save(O+ten+'.webp',quality=92,method=6,alpha_quality=100)
    out[ten]=[round(c.shape[1]*z),round(c.shape[0]*z)];pic.append((ten,s,ra));return c.shape
im=Image.open('nguon/map_moi/DO_DAP_DUOC_12o.png').convert('RGB')
for i,(n,cao) in enumerate([('ruou',50),('hu',50),('thung',64),('kien',64),('ruong',62),('quantai',98)]):
    a=o(im,D,i*2);b=o(im,D,i*2+1,bong=True,sao=(1897-803*2000/1100,397,60) if i==5 else None)
    h=Image.fromarray((a[...,3]>70).astype('uint8')*255).getbbox();z=cao/(h[3]-h[1]);luu(a,n,z,2);luu(b,n+'_vo',z,2)
    if n=='quantai':# quan tài sơn đen: đổi gỗ đỏ thành đen lam, giữ bùa vàng
        for u,t in((a,'quanden'),(b,'quanden_vo')):
            v=u.copy();c=v[...,:3];do=np.clip((c[...,0]-c[...,1]*1.05-8)/14,0,1)*np.clip((c[...,0]*.66-c[...,1])/14+.5,0,1);l=c.mean(2);d=np.stack([l*.5+3,l*.52+5,l*.56+8],2);v[...,:3]=c*(1-do[...,None])+d*do[...,None];luu(v,t,z,2)
im=Image.open('nguon/map_moi/DO_TRANG_TRI_12o_sach.png').convert('RGB')
for i,(n,cao) in enumerate([('nhatranh',250),('nhangoi',262),('cong',262),('mieu',212),('cay',270),('caygay',205),('bia',118),('mo',112),('gieng',142),('xebo',128),('da',112),('den',176)]):
    a=o(im,T,i,sang=n=='den',khe=1e9 if n in('bia','da','mieu','nhangoi') else 200 if n=='gieng' else 7);a=lon(a,.012 if i in(5,6,7) else .001);h=Image.fromarray((a[...,3]>70).astype('uint8')*255).getbbox();z=cao/(h[3]-h[1]);luu(a,n,z,1.5)
print(json.dumps(out));print(sum(os.path.getsize(O+f) for f in os.listdir(O))//1024,'KB')
bg=Image.new('RGB',(1500,1300),(70,62,54));x=y=h=0
for t,s,ra in pic:
    s=s.resize((round(s.width/ra),round(s.height/ra)),Image.LANCZOS)
    if x+s.width>1490:x=0;y+=h+8;h=0
    bg.paste(s,(x,y),s);x+=s.width+10;h=max(h,s.height)
bg.crop((0,0,1500,y+h)).save(sys.argv[1])
