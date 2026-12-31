# Tấm dựng sẵn cho 2 dáng gồng tay của F (vs1 nén, vs3 gầm vung tay): găng to, bỏ tóc dựng, bỏ găng hở ngón, bỏ dải đai, miếng đồng vuông. Để AI làm sạch nét; không vào game. python3 tam_gong_f.py <thư mục ra>
import sys,cv2,numpy as np
t=open('tam_dam_chan.py').read();t=t[:t.index("T0=T.copy()")].replace('83_C_DAM_CAN_SUA','84_Q_CAN_SUA');exec(t)
t=open('tam_dam_chan.py').read();h=t[t.index("def nguoi"):t.index("f=nguoi(330")];exec(h)
s,k0=1.35,.862;W,H=1664,1664;o=np.zeros((H,W,3),'float32');o[...,1]=255;T0=T.copy()
X=lambda *p:cv2.fillPoly(T,[np.array(p,'int32')],(0,255,0))
def chep(poly,tu,den):   # đắp một mảng của tấm gốc sang chỗ khác theo 3 điểm (hoặc 1 điểm = dời thẳng)
    A=cv2.getAffineTransform(np.float32(tu),np.float32(den)) if len(tu)==3 else np.float32([[1,0,den[0][0]-tu[0][0]],[0,1,den[0][1]-tu[0][1]]]);b,m=lop(T0,poly);dan(T,b,m,A)
def vuong(x,y):chep([(484+16,562-2),(484+2,562-17),(484-16,562-1),(484-1,562+17)],[(484,562)],[(x,y)])
# --- người gầm: tóc đuôi ngựa của người đứng cạnh, bỏ dải đai, vạt áo trái lấy từ người ném
TOC=[(225,945),(300,935),(400,940),(440,960),(446,1000),(445,1012),(415,1018),(385,1038),(372,1052),(356,1080),(350,1130),(338,1170),(335,1222),(225,1222)]
X((1060,890),(1300,890),(1300,1020),(1288,1044),(1246,1056),(1216,1080),(1190,1118),(1060,1118))
chep(TOC,[(403,1022)],[(1246,1063)])
X((1090,1340),(1196,1340),(1203,1352),(1200,1378),(1165,1402),(1130,1425),(1090,1430))
chep([(347,488),(385,489),(385,528),(368,560),(372,618),(284,580),(280,566),(338,528),(350,520)],[(385,508),(281,572),(368,612)],[(1258,1372),(1147,1424),(1234,1470)])
vuong(1353,1408);vuong(513,1392);vuong(393,1411)
X((1406,1130),(1530,1130),(1530,1262),(1476,1274),(1440,1268),(1408,1246))
f=nguoi(225,640,892,20,330)
phong(f,[(504,1306),(520,1293),(545,1280),(620,1280),(620,1395),(556,1388),(528,1374),(516,1356),(504,1350)],(505,1335),1.27)
tu_master(f,GAN,(645,545),(352,1346),14)
f=nguoi(960,1560,860,760,330)
phong(f,[(970,1345),(985,1325),(1010,1306),(1035,1303),(1070,1318),(1090,1345),(1094,1372),(1085,1400),(1050,1415),(990,1405),(965,1370)],(1085,1318),1.02)   # 1.25 ra 185x175 px, to hơn găng người kia (150x130); 1.02 là vừa
g=[(562,437),(600,432),(622,433),(650,441),(657,458),(656,486),(640,505),(622,511),(612,500),(600,506),(580,496),(566,482),(560,455)]
b,m=lop(T0,g);a=np.deg2rad(-58);z=s*1.27;x0,y0=562,466;R=z*np.array([[np.cos(a),np.sin(a)],[np.sin(a),-np.cos(a)]]);q=np.array(f(1433,1274));dan(o,b,m,np.column_stack([R,q-R@[x0,y0]]))
tu_master(f,NOX,(872,578),(1449,1284));tu_master(f,NOX,(872,578),(1100,1338))
o[xanh(o)>120]=(0,255,0);n,l,st,_=cv2.connectedComponentsWithStats((xanh(o)<100).astype('uint8'))
for i in range(1,n):
    if st[i,4]<300:o[cv2.dilate((l==i).astype('uint8'),np.ones((7,7)))>0]=(0,255,0)   # vụn rời
cv2.imwrite(O+'F_GONG_2_nguoi.png',o.clip(0,255).astype('uint8'))
