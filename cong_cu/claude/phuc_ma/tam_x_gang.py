# Tấm X 2 dáng (giơ tay, bổ tay): phóng găng cho bằng các dáng khác, mẫu cỡ ở bên phải; để AI làm sạch nét. Không vào game
import cv2,numpy as np,os
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/nguon/phuc_ma_v8/'
a=cv2.imread(R+'bo_gang/C5_chuong.png').astype('float32');s0=a.copy();K=1.536
def g(poly,neo,z,goc=0):   # cắt theo đa giác, bỏ nền xanh, phóng quanh cổ tay, dán đè
    global a
    p=np.array([(x*K,y*K) for x,y in poly],'int32');m=np.zeros(a.shape[:2],'uint8');cv2.fillPoly(m,[p],255);x=s0[...,1]-np.maximum(s0[...,0],s0[...,2]);m[x>60]=0
    M=cv2.getRotationMatrix2D((neo[0]*K,neo[1]*K),goc,z);h=a.shape[1],a.shape[0]
    b=cv2.warpAffine(s0,M,h,flags=cv2.INTER_CUBIC,borderValue=(0,255,0));w=cv2.GaussianBlur(cv2.warpAffine(m,M,h),(0,0),.7)[...,None]/255;a=a*(1-w)+b*w
g([(168,100),(190,66),(246,68),(252,120),(270,122),(268,146),(246,156),(248,205),(244,224),(212,256),(182,250),(186,215),(184,120)],(225,240),1.22)
g([(326,346),(345,338),(382,346),(382,392),(360,408),(330,404)],(334,385),1.28)
g([(738,462),(775,434),(800,460),(850,462),(895,492),(895,530),(850,542),(800,520),(765,522),(750,520),(752,492)],(752,478),1.17)
# dáng giữa: chép dáng giơ tay, nhấc thân 40 px, kéo ống chân, xoay gót lên: gợi ý nhón chân cho AI vẽ
a=np.where((a[...,1]-np.maximum(a[...,0],a[...,2])>90)[...,None],np.float32([0,255,0]),a);L=a[:,190:660].copy();P=a[:,790:1440].copy();N=L.copy();N[:]=(0,255,0);U=40;c0=790
N[45-U:c0-U]=L[45:c0];v=L[c0:915];N[c0-U:915]=cv2.resize(v,(v.shape[1],915-c0+U),interpolation=cv2.INTER_CUBIC)
def got(x0,x1,neo,g):   # bàn chân xoay quanh mũi chân
    q=np.zeros(L.shape[:2],'uint8');q[828:915,x0:x1]=255;q[L[...,1]-np.maximum(L[...,0],L[...,2])>90]=0;M=cv2.getRotationMatrix2D(neo,g,1);h=(L.shape[1],L.shape[0]);N[818:915,x0:x1]=(0,255,0)
    b=cv2.warpAffine(L,M,h,flags=cv2.INTER_CUBIC,borderValue=(0,255,0));w=cv2.warpAffine(q,M,h)[...,None]/255.;N[:]=N*(1-w)+b*w
got(282,430,(415,890),-30)
o=np.zeros((1200,1800,3),'float32');o[...,1]=255
for q,x in((L,50),(N,570),(P,1105)):o[120:1144,x:x+q.shape[1]]=q
cv2.imwrite(R+'goi_gpt/96_X_CAN_SUA.png',o.clip(0,255).astype('uint8'))
