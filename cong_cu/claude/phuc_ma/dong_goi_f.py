# Đóng gói VFX chiêu F (F_bat_quai_gpt.png): hàng 1 bão nắm đấm (neo mũi nắm lớn), hàng 2 móc ngược (neo nắm đấm). Nắm đồng giữ đặc, lửa theo độ sáng. Ra vfx_f.webp 3x2 ô 512
import numpy as np,cv2,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F_bat_quai_gpt.png').convert('RGB')).astype(np.float32);m=a.max(2)
# vùng nắm đấm (x,y,bán trục): trong đó lấp đặc theo hình
E=[(392,232,76,46),(914,240,78,50),(1430,242,82,50),(338,608,52,44),(826,614,66,58),(275,82,26,20),(336,136,32,24),(312,316,38,24),(238,373,32,20),(838,85,34,26),(712,156,32,24),(908,158,34,22),(832,328,42,28),(736,382,30,20),(1358,106,36,26),(1198,182,32,22),(1430,162,34,22),(1375,327,36,24),(1256,379,32,22),(143,198,24,18)]
v=np.zeros(m.shape,np.uint8)
for x,y,p,q in E:cv2.ellipse(v,(x,y),(p,q),0,0,360,255,-1)
s=cv2.morphologyEx(((m>26)&(v>0)).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9)));n,l,st,_=cv2.connectedComponentsWithStats(1-s);
for k in range(1,n):
    if st[k][4]<900:s[l==k]=1
s=cv2.GaussianBlur(cv2.erode(s,np.ones((2,2))).astype(np.float32),(0,0),1.1)
# TÁCH LỚP: lửa khoét trống chỗ nắm đấm; hình găng để riêng (gang_dam.webp), game lắp vào theo bảng LAP. Đổi găng chỉ thay gang_dam.webp (164x104, nắm hướng phải, tâm giữa ảnh)
# lòng nắm đấm lấp bằng lửa loang từ quanh vào, nên găng dáng nào lắp cũng không hở
kh=cv2.dilate((s>.4).astype(np.uint8),np.ones((7,7)));a0=a;a=cv2.inpaint(a.astype(np.uint8),kh,5,cv2.INPAINT_TELEA).astype(np.float32);f=cv2.GaussianBlur(a,(0,0),5);w=cv2.GaussianBlur(kh.astype(np.float32),(0,0),2)[...,None];a=a*(1-w)+f*w;m=a.max(2)
A=np.clip((m-9)/170,0,1);rgb=a/np.maximum(A,.02)[...,None];o=np.dstack([rgb.clip(0,255)*A[...,None],A*255])
# đường viền găng (lần tay theo ảnh phóng 6 lần, gốc 1340,170), gồm cả vải quấn cổ tay
PL=[(205,420),(225,340),(285,280),(370,270),(435,258),(490,206),(560,193),(740,197),(805,220),(900,252),(936,300),(932,350),(962,390),(956,450),(915,475),(922,530),(888,582),(850,590),(858,628),(828,652),(700,658),(590,668),(480,648),(420,664),(370,676),(300,656),(240,590),(207,480)]
ve=np.zeros((840,1104),np.uint8);cv2.fillPoly(ve,[np.array(PL)],255,cv2.LINE_AA);ve=cv2.resize(cv2.erode(ve,np.ones((7,7))),(184,140),interpolation=cv2.INTER_AREA)
M=np.zeros(m.shape,np.float32);M[170:310,1340:1524]=ve;gx,gy=1437,242;g=np.dstack([a0,M])[gy-52:gy+52,gx-82:gx+82]
Image.fromarray(g.round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/gang_dam.webp',quality=92,method=6)
GOC=[0,0,0,-14,-24]
out=np.zeros((1024,1536,4),np.float32)
K=[((478,230),[(465,236),(987,238),(1505,240)]),((330,130),[(345,600),(840,596),(1410,600)])]
for j,((ax,ay),L) in enumerate(K):
    for i,(x,y) in enumerate(L):
        t=np.zeros_like(o);t[j*512:j*512+512,i*512:i*512+512]=o[j*512:j*512+512,i*512:i*512+512];t=cv2.warpAffine(t,np.float32([[1,0,ax-x],[0,1,ay-y]]),(512,512))
        out[j*512:j*512+512,i*512:i*512+512]=t;w=np.argwhere(t[...,3]>50);print(f'ô {j*3+i+1}: x {w[:,1].min()}-{w[:,1].max()} y {w[:,0].min()}-{w[:,0].max()}')
al=out[...,3:]/255
Image.fromarray(np.dstack([out[...,:3]/np.maximum(al,1e-2),out[...,3]]).round().clip(0,255).astype('uint8'),'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_f.webp',quality=88,method=6)
LAP=[[] for _ in range(6)]
for e,(x,y,p_,q_) in enumerate(E):
    j,i=y//512,x//512;(ax,ay),L=K[j];X0,Y0=L[i];LAP[j*3+i].append([round(x-X0+ax),round(y-Y0+ay),round(p_/78 if j==0 else (.66 if i==0 else .92),2),GOC[e] if e<5 else -6])
print('LAP =',str(LAP).replace(' ',''))
