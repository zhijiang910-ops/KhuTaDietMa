"""Sơ đồ cho AI vẽ: dán bàn tay xương, mặt quỷ, cuống tua xương (lấy từ khung Thi Vương đã duyệt) lên tấm cũ 2 và 5. python3 -I so_do_dan_tay.py <thư mục ra>"""
import sys,cv2,numpy as np,subprocess,os
R='/home/user/KhuTaDietMa/nguon/';K=R+'quai_moi/khung_moi/thi_vuong/';D=R+'khoa_art/gui_ve_thi_vuong/';O=sys.argv[1]
T={1:cv2.imread(K+'01_Dung_va_di_4_khung.png'),3:cv2.imread(K+'03_Phun_mau_4_khung.png'),4:cv2.imread(K+'04_Goi_gam_quy_chet_4_khung.png')}
xuong=lambda i:((i[...,2]>135)&(i[...,1]>105)&(i[...,0]>80)&(i[...,2].astype(int)-i[...,0]>18)&(i[...,2].astype(int)-i[...,0]<85))
do=lambda i:((i[...,2]>115)&(i[...,1]<75)&(i[...,0]<80))
def tay(im,cx,cy,r,bo=()):
  """tách bàn tay: cụm xương lớn nhất gần tâm + vuốt dính vào; bo = các đa giác loại (cổ tay áo)"""
  c=im[max(0,cy-r):cy+r,max(0,cx-r):cx+r].copy();b=xuong(c).astype('uint8');cam=np.zeros_like(b)
  for p in bo:cv2.fillPoly(cam,[np.array(p)],1)
  b[cam>0]=0;g=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((7,7)));n,L,st,ct=cv2.connectedComponentsWithStats(g);k=1+max(range(n-1),key=lambda q:st[q+1,4]-3*np.hypot(*(ct[q+1]-[r,r])));m=(L==k).astype('uint8')
  d=(do(c)&(cam==0)).astype('uint8');n,L,st,_=cv2.connectedComponentsWithStats(d);gan=cv2.dilate(m,np.ones((9,9)))
  for q in range(1,n):
    if 20<st[q,4]<700 and (gan&(L==q)).sum()>4:m|=(L==q).astype('uint8')
  m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7)));return c,m
# nguồn: tấm, tâm, r, cổ tay (trong ô), vùng loại
N={'A':(1,290,282,60,(20,28),[[(0,0),(46,0),(46,16),(12,32),(0,46)],[(62,0),(120,0),(120,16),(62,16)],[(95,55),(120,55),(120,120),(56,120),(60,90)]]),
'B':(1,505,205,85,(16,58),[[(0,0),(40,0),(40,42),(14,48),(6,90),(0,170)]]),
'C':(3,772,1010,62,(66,18),[[(0,0),(48,0),(48,30),(0,70)],[(84,0),(124,0),(124,40),(100,24)]]),
'E':(4,480,1120,110,(74,72),[[(0,0),(170,0),(155,84),(120,70),(60,70),(36,100),(0,104)]]),
'G':(3,545,310,85,(32,80),[[(0,0),(34,0),(32,62),(22,100),(10,170),(0,170)]])}
H={k:(*tay(T[v[0]],v[1],v[2],v[3],v[5]),v[4]) for k,v in N.items()}
def nen(i):
  a=i.astype(int);g=np.median(a[:6].reshape(-1,3),0);m=(np.abs(a-g).max(2)<14)[...,None];return np.where(m,128,a).astype('uint8')
def xoa(o,cx,cy,r,bo=()):
  c,m=tay(o,cx,cy,r,bo);m=cv2.dilate(m,cv2.getStructuringElement(2,(19,19)));y,x=max(0,cy-r),max(0,cx-r);M=np.zeros(o.shape[:2],'uint8');M[y:y+m.shape[0],x:x+m.shape[1]]=m;p=cv2.inpaint(o,M,5,cv2.INPAINT_TELEA);a=p.astype(int);t=(M>0)&(a.max(2)-a.min(2)<26);p[t&(a.mean(2)>=62)]=128;p[t&(a.mean(2)<62)]=(8,6,8);return p
def don(o):
  '''bỏ mảnh vụn rời khỏi người'''
  m=(np.abs(o.astype(int)-128).max(2)>14).astype('uint8');n,L,st,_=cv2.connectedComponentsWithStats(m)
  for q in range(1,n):
    if st[q,4]<9000:o[cv2.dilate((L==q).astype('uint8'),np.ones((3,3)))>0]=128
  return o
def dan(o,ten,wx,wy,z,goc,lat=0):
  c,m,w=H[ten];c=c.copy();w=list(w)
  if lat:c=c[:,::-1].copy();m=m[:,::-1].copy();w[0]=c.shape[1]-w[0]
  v=cv2.dilate(m,cv2.getStructuringElement(2,(9,9)));c[(v>0)&(m==0)&(c.max(2)>70)]=(5,4,5)
  A=cv2.getRotationMatrix2D(tuple(map(float,w)),-goc,z);A[:,2]+=[wx-w[0],wy-w[1]];W=(o.shape[1],o.shape[0])
  p=cv2.warpAffine(c,A,W,flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(float);k=cv2.GaussianBlur(cv2.warpAffine(v*255,A,W),(3,3),0)[...,None]/255.;return (o*(1-k)+p*k).round().astype('uint8')
def tua(o,ds):
  for p in ds:
    m=np.zeros(o.shape[:2],'uint8');cv2.polylines(m,[np.array(p)],False,255,34);h=o.astype(float);d=(m>0)&(h[...,2]-np.maximum(h[...,1],h[...,0])>35)
    l=np.clip(h[...,2]/165,.45,1.12)[...,None]*np.array([172,198,218]);o=np.where(d[...,None],l.clip(0,255),h).astype('uint8')
  return o
J={2:dict(f='2_CU_tam2_huyet_trao',q=['322,240,80,0','972,232,80,8','318,868,80,0','920,908,78,10'],
 t=[[(262,50),(290,42),(326,60)],[(842,54),(870,42),(902,54)],[(268,688),(300,680),(336,696)],[(884,726),(910,718),(960,742)]],
 x=[(243,388,58),(375,250,68),(792,382,58),(1115,95,90),(158,970,55),(465,842,82),(726,960,55),(1172,860,88)],
 d=[('C',242,338,.95,0),('A',410,232,1.05,22,1),('C',798,338,.95,12),('G',1088,150,1.2,-58),('C',162,930,.9,6),('B',402,842,.95,6),('C',734,922,.85,16),('G',1112,858,1.28,-4)]),
5:dict(f='2_CU_tam5_nhip_tho',q=['336,250,82,0','974,282,80,6','341,870,82,0','976,945,78,10'],
 t=[[(258,40),(290,34),(336,52)],[(930,72),(965,64),(1012,90)],[(268,672),(300,664),(340,682)],[(946,736),(980,728),(1026,750)]],
 x=[(228,388,58),(528,240,82),(858,340,55),(1010,345,70),(220,1010,58),(490,1040,90),(828,998,58),(1110,1150,120)],
 d=[('C',231,338,1,0),('B',462,226,.98,6),('C',862,300,.95,4),('A',1066,318,1.1,14,1),('C',222,962,1,0),('C',470,972,1.45,-14),('C',830,958,.92,2),('E',1082,1118,1.02,0)])}
for t,j in J.items():
  o=nen(cv2.imread(D+j['f']+'.png'))
  for a in j['x']:o=xoa(o,*a)
  cv2.imwrite(O+'/_a.png',o);subprocess.run([sys.executable,'-I',os.path.dirname(os.path.abspath(__file__))+'/mat_quy.py',O+'/_a.png',O+'/_b.png',*j['q']],check=True);o=cv2.imread(O+'/_b.png')
  o=tua(o,j['t'])
  o=don(o)
  for a in j['d']:o=dan(o,*a)
  cv2.imwrite(O+f'/so_do_tam{t}.png',o)
