# Tấm Lướt AI trả về (D18) thiếu vài chi tiết: lấy lại từ đúng tấm gửi đi (hai tấm trùng vị trí, lệch < 1,3 px). python3 va_luot.py <ảnh AI> <ra>
import sys,cv2,numpy as np
a=cv2.imread(sys.argv[1]).astype('float32');b=cv2.imread('../../../nguon/phuc_ma_v8/goi_gpt/gui_tung_viec/LUOT_4_nguoi.png').astype('float32');H,W=a.shape[:2];k=W/2000
b=cv2.warpAffine(cv2.resize(b,(W,H),interpolation=cv2.INTER_AREA),np.float32([[1,0,0],[0,1,1]]),(W,H),borderValue=(0,255,0));r=a.copy()
def lay(m,mem=.8):
    m=cv2.GaussianBlur(m.astype('float32'),(0,0),mem)[...,None];r[:]=r*(1-m)+b*m
def o(*p):m=np.zeros((H,W),'float32');cv2.fillPoly(m,[np.array([(x*k,y*k) for x,y in p],'int32')],1);return m
do=((b[...,2]-b[...,1]>55)&(b[...,2]>90)&(b[...,1]<100)&(abs(b[...,1]-b[...,0])<45)).astype('float32')
dac=(b[...,1]-np.maximum(b[...,0],b[...,2])<25).astype('float32');dac=cv2.erode(dac,np.ones((3,3)))
def do_trong(*p):lay(cv2.dilate(do*o(*p),np.ones((7,7)))*dac)
lay(o((1845,1350),(1965,1350),(1965,1480),(1845,1480)))                       # dép dáng 4 bị dấu sao đè
lay(o((236,284),(300,284),(330,300),(352,330),(366,360),(366,400),(236,400)))   # găng sau dáng 1 bị thu nhỏ
g=b;M_=np.float32([[1,0,20*k],[0,1,-15*k]]);d2=cv2.warpAffine(do*o((300,1215),(352,1215),(352,1345),(300,1345)),M_,(W,H));b=cv2.warpAffine(g,M_,(W,H));lay(cv2.dilate(d2,np.ones((7,7))));b=g   # nối sọc lên sát vạt áo
do_trong((225,1215),(352,1215),(352,1345),(225,1345))                          # sọc đỏ chân sau dáng 3
do_trong((262,408),(338,408),(338,452),(262,452));do_trong((1510,372),(1590,372),(1590,424),(1510,424));do_trong((388,1136),(465,1136),(465,1190),(388,1190));do_trong((1540,1208),(1584,1208),(1584,1256),(1540,1256))   # mảnh vải đỏ trên vạt áo
r[:4]=r[-4:]=(0,255,0);r[:,:4]=r[:,-4:]=(0,255,0);cv2.imwrite(sys.argv[2],r.clip(0,255).astype('uint8'))
