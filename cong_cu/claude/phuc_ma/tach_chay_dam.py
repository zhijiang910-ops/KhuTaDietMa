# Tách tấm chạy đấm 3x2 (2496x1664) thành hai hàng cho dong_goi_gang.py, xóa dấu sao góc phải dưới: python3 tach_chay_dam.py D9a_chay_dam_xa [D9b_chay_dam_gan]
import sys,os,json,numpy as np
from PIL import Image,ImageDraw
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';N=R+'nguon/phuc_ma_v8/bo_gang/'
s=open(R+'game/view/hero_pm_data.js').read();D=json.loads(s[s.index('{'):s.rindex('}')+1]);A=np.array(Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA'))[...,3]
def chan(m):h=m.shape[0];b=m[round(h*.86):];x=np.where(b.any(0))[0];return x[0]   # mép trái phần chân sát đất
for f in sys.argv[1:]:
  im=Image.open(N+f+'.png').convert('RGB');W,H=im.size;ImageDraw.Draw(im).rectangle((W*.925,H*.89,W*.985,H*.975),fill=(0,255,0));a=np.array(im).astype(int);g=a[...,1]-np.maximum(a[...,0],a[...,2])<110
  for r in(0,1):
    im.crop((0,r*H//2,W,(r+1)*H//2)).save(N+f+'_%d.png'%(r+1))
    for i in range(3):
      q=g[r*H//2:(r+1)*H//2,i*W//3:(i+1)*W//3 if i<2 else W];y,x=np.where(q);q=q[y.min():y.max()+1,x.min():x.max()+1];d=D['f'][D['an']['run']['f'][r*3+i]];k=A[d[1]:d[1]+d[3],d[0]:d[0]+d[2]]>128
      z=q.shape[0]/d[3];print(f,r*3+i+1,'z %.3f'%z,'trai',round(chan(k)+d[4]-chan(q)/z),'run',d)
