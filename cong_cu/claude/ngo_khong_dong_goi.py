#!/usr/bin/env python3
# Đóng gói Ngộ Không (nguon/ngo_khong) thành một tấm + số đo khung. Chạy: python3 cong_cu/claude/ngo_khong_dong_goi.py
# Mỗi khung: [x,y,rộng,cao,neo hông x,neo đất y] (px tấm). 2 px tấm = 1 px thế giới.
import sys,json,os;G=os.path.join(os.path.dirname(__file__),'../..');N=G+'/nguon/ngo_khong/';sys.path.insert(0,N)
from tach import cac_dang;from PIL import Image
K=.706 # bảng dáng -> tấm (người cao ~118 px thế giới)
B=[('MASTER_NGO_KHONG.png',1,[(610,1204)],.337),('DANH_6.png',6,[(283,468),(742,468),(1255,468),(180,988),(800,988),(1185,992)],1),('CHAY_6.png',6,[(235,468),(752,468),(1255,468),(230,982),(755,978),(1290,980)],1)]
if os.path.exists(N+'PHEP_6.png'):B.append(('PHEP_6.png',6,json.load(open(N+'PHEP_6.neo.json')),1))
O=[]
for f,n,neo,t in B:
    ds,_=cac_dang(N+f,n)
    for (im,h),(ax,ay) in zip(ds,neo):
        k=K*t;h=(h[0]-3,h[1]-3,h[2]+3,h[3]+3);c=im.crop(h).convert('RGBa');s=(round(c.width*k),round(c.height*k));c=c.resize(s,Image.LANCZOS).convert('RGBA');O.append((c,round((ax-h[0])*k,1),round((ay-h[1])*k,1)))
W=1500;x=y=r=0;P=[]
for i in sorted(range(len(O)),key=lambda i:-O[i][0].height):
    w,h=O[i][0].size
    if x+w>W:x=0;y+=r+2;r=0
    P.append((i,x,y));x+=w+2;r=max(r,h)
T=Image.new('RGBA',(W,y+r));M=[0]*len(O)
for i,x,y in P:c,a,b=O[i];T.paste(c,(x,y));M[i]=[x,y,c.width,c.height,a,b]
T=T.crop(T.getbbox());T.save(G+'/game/assets_v2/ngo_khong/atlas.webp',quality=90,method=6)
print(T.size,os.path.getsize(G+'/game/assets_v2/ngo_khong/atlas.webp'));print(json.dumps(M,separators=(',',':')))
# Gậy Như Ý dài ra (X, R): cắt đầu gậy + một đoạn thân từ MASTER, xoay dựng đứng. Đầu bịt 0..CAP, thân CAP.. hết (kéo dài khi vẽ)
import math;from tach import tach
im=Image.fromarray(tach(Image.open(N+'MASTER_NGO_KHONG.png')),'RGBA');b=(1108,431);ang=math.degrees(math.atan2(988-431,1108-207))+2.4
g=im.rotate(90-ang,Image.BICUBIC,center=b).crop((b[0]-36,b[1]-60,b[0]+36,b[1]+140));bb=g.getchannel('A').point(lambda v:255*(v>40)).getbbox();g=g.crop(bb);g.save(G+'/game/assets_v2/ngo_khong/gay.webp',quality=92,method=6);print('gay',g.size)
# Chân dung nút Thần Giáng: cắt nửa trên MASTER, nền trong
im=Image.fromarray(tach(Image.open(N+'MASTER_NGO_KHONG.png')),'RGBA').crop((300,130,920,750)).convert('RGBa').resize((320,320),Image.LANCZOS).convert('RGBA');im.save(G+'/game/assets/ui/ava_wukong.webp',quality=90,method=6)
# Khỉ con: một hàng 6 khung, 2 px tấm = 1 px thế giới, đứng hai chân cao ~58
ds,_=cac_dang(N+'KHI_CON_6.png',6);KN=[(255,430),(790,420),(1300,424),(250,950),(735,950),(1268,950)];k=.274;x=0;R=[];M=[]
for (im,h),(ax,ay) in zip(ds,KN):
    h=(h[0]-3,h[1]-3,h[2]+3,h[3]+3);c=im.crop(h).convert('RGBa');c=c.resize((round(c.width*k),round(c.height*k)),Image.LANCZOS).convert('RGBA');M.append([x,0,c.width,c.height,round((ax-h[0])*k,1),round((ay-h[1])*k,1)]);R.append((c,x));x+=c.width+2
T=Image.new('RGBA',(x,max(c.height for c,_ in R)))
for c,x in R:T.paste(c,(x,0))
T.save(G+'/game/assets_v2/ngo_khong/khi_con.webp',quality=90,method=6);print('KHI',T.size,json.dumps(M,separators=(',',':')))
