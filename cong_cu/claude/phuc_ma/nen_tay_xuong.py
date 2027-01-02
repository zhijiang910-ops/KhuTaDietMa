"""Dựng ảnh kèm cho prompt sửa tay xương Thi Vương: xóa mắt khi còn bùa, vá mép bùa (tấm 2-5), ảnh mẫu tay.
Chạy: python3 -I nen_tay_xuong.py <ảnh kiểm>"""
import sys,glob
import numpy as np,cv2
from PIL import Image
G='/home/user/KhuTaDietMa/nguon/';D=G+'quai_moi/khung_moi/thi_vuong/';M=G+'khoa_art/mau/'
fs=sorted(glob.glob(D+'0*.png'));CUT=[]
BO={(3,981),(3,426),(4,934)} # bùa bay cong: không nắn mép
for t in (2,3,4,5):
  a=np.array(Image.open(fs[t-1]).convert('RGB'));o=a.copy();r,g,b=[a[...,k].astype(int) for k in range(3)]
  m=((r>225)&(g<45)&(b<50)).astype('uint8');n,L,st,_=cv2.connectedComponentsWithStats(m)
  giay0=(r>190)&(g>120)&(b<150)&(r-b>70)
  for k in range(1,n):
    x,y,w,h,ar=[int(v) for v in st[k]]
    if not 15<ar<400: continue
    p=9;Y0,Y1,X0,X1=max(0,y-p),y+h+p,max(0,x-p),x+w+p
    s=(slice(Y0,Y1),slice(X0,X1));R=((r[s]>150)&(g[s]<62)&(r[s]-g[s]>105)).astype('uint8')
    # chữ trên bùa cũng đỏ: chỉ xóa mảng có dính lõi mắt
    cn,cl=cv2.connectedComponents(R);loi=set(np.unique(cl[(L[s]==k)]))-{0}
    for q in loi: o[s][cv2.dilate((cl==q).astype('uint8'),np.ones((5,5),'uint8'))>0]=(4,3,4)
    if (t,x) not in BO:
      # mép bùa: đo ở trên và dưới chỗ mắt rồi nối thẳng
      cx=x+w//2;gn=giay0[Y0-22:Y1+22,max(0,cx-70):cx+70];xs=np.where(gn.any(0))[0]
      if len(xs):
        gx=max(0,cx-70);rows=[(yy,np.where(giay0[yy,gx:cx+70])[0]+gx) for yy in list(range(Y0-16,Y0-1))+list(range(Y1+1,Y1+16))]
        rows=[(yy,v) for yy,v in rows if len(v)>8]
        if len(rows)>8:
          yy=np.array([q[0] for q in rows]);l=np.polyfit(yy,[q[1].min() for q in rows],1);rr=np.polyfit(yy,[q[1].max() for q in rows],1)
          trai=abs(cx-np.polyval(l,y))<abs(cx-np.polyval(rr,y))
          for j in range(Y0-1,Y1+1):
            e=np.polyval(l if trai else rr,j);d=1 if trai else -1
            for i in range(0,13): # trong giấy
              q=int(round(e+d*i));c=o[j,q].astype(int)
              if not (c[0]>190 and c[1]>120) and not (c[0]>85 and c[1]<135 and c[0]-c[1]>45 and i>3): o[j,q]=(240,180,86)
            for i in range(1,12): # ngoài giấy
              q=int(round(e-d*i));c=o[j,q].astype(int)
              if i<5 or (c[0]>150 and c[0]-c[2]>70): o[j,q]=(4,3,4)
    CUT.append((t,x,y))
  # đốm nhỏ còn sót quanh bùa
  r2,g2=o[...,0].astype(int),o[...,1].astype(int);z=np.zeros(r2.shape,bool)
  for v in [c for c in CUT if isinstance(c,tuple)]: z[max(0,v[2]-35):v[2]+45,max(0,v[1]-75):v[1]+90]=1
  q=((r2>205)&(g2<48)&z).astype('uint8');n2,l2,s2,_=cv2.connectedComponentsWithStats(q);e=np.isin(l2,[k for k in range(1,n2) if s2[k][4]>3]).astype('uint8')
  print(t,[[int(u) for u in s2[k]] for k in range(1,n2) if s2[k][4]>3]);o[(cv2.dilate(e,np.ones((7,7),'uint8'))>0)&(r2-g2>60)&(g2<80)]=(4,3,4)
  Image.fromarray(o).save(M+f'thi_vuong_tam{t}_nen.png')
  for v in [c for c in CUT if isinstance(c,tuple)]:
    i=CUT.index(v);CUT[i]=Image.fromarray(o[max(0,v[2]-60):v[2]+90,max(0,v[1]-60):v[1]+110].copy()).resize((340,300),1)
B=Image.new('RGB',(6*345,5*305))
for i,c in enumerate(CUT): B.paste(c,(i%6*345,i//6*305))
B.save(sys.argv[1])
im=Image.open(fs[0]).convert('RGB');s=im.width/737;T=Image.new('RGB',(1640,820),(128,128,128))
for bx,px in (((230,75,370,215),10),((75,175,165,265),830)): T.paste(im.crop([int(v*s) for v in bx]).resize((800,800),1),(px,10))
T.save(M+'thi_vuong_tay_xuong.png')
