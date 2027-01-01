#!/usr/bin/env python3
# Hiệu ứng vàng Ngộ Không: nền đen -> trong suốt (alpha = kênh sáng nhất), cắt ô, xếp một tấm. In số đo dán vào view/ngo_khong.js (V)
import os,json,numpy as np;from PIL import Image
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');N=G+'/nguon/ngo_khong/'
NEO={'VFX_A':[(215,195)]*3+[(256,243)]*3+[(360,178)]*3,'VFX_B':[(256,265)]*3+[(256,181)]*3+[(256,291)]*3,'VFX_C':[(256,172)]*3+[(271,156),(255,159),(261,156)]+[(75,151),(10,151),(10,151)]}
COT={'VFX_C':[0,485,1040,1536]}  # mây ô 2 tràn nhẹ sang trái
O=[]
for f,neo in NEO.items():
    a=np.asarray(Image.open(N+f+'.png').convert('RGB')).astype(float);H,W=a.shape[:2]
    for i in range(9):
        x0,x1=COT.get(f,[0,W//3,2*W//3,W])[i%3:i%3+2];lech=x0-i%3*W//3;y0,y1=i//3*H//3,(i//3+1)*H//3;c=a[y0:y1,x0:x1];al=c.max(2);al=np.clip((al-9)/246,0,1)
        rgb=np.where(al[...,None]>0,c/np.maximum(c.max(2,keepdims=True),1)*255,0);rgb=rgb*(1-.0)
        m=al>.05;ys,xs=np.nonzero(m);b=(max(0,xs.min()-2),max(0,ys.min()-2),xs.max()+3,ys.max()+3)
        im=Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).astype('uint8'),'RGBA').crop(b);O.append((im,neo[i][0]-lech-b[0],neo[i][1]-b[1]))
W=1400;x=y=r=0;M=[0]*len(O);P=[]
for i in sorted(range(len(O)),key=lambda i:-O[i][0].height):
    w,h=O[i][0].size
    if x+w>W:x=0;y+=r+2;r=0
    P.append((i,x,y));x+=w+2;r=max(r,h)
T=Image.new('RGBA',(W,y+r))
for i,x,y in P:c,a,b=O[i];T.paste(c,(x,y));M[i]=[x,y,*c.size,int(a),int(b)]
T=T.crop(T.getbbox());q=G+'/game/assets_v2/ngo_khong/vfx_vang.webp';T.save(q,quality=82,alpha_quality=90,method=6);print(T.size,os.path.getsize(q));print(json.dumps(M,separators=(',',':')))
