# Tấm dựng sẵn găng to cho 4 dáng Lướt (nhún, bật = khung trung gian, sải, phanh); để AI làm sạch nét, không vào game. python3 tam_luot.py <thư mục ra>
import sys,cv2,numpy as np
t=open('tam_dam_chan.py').read();t=t[:t.index("T0=T.copy()")].replace('83_C_DAM_CAN_SUA','71_LUOT_CAN_SUA');exec(t)
t=open('tam_dam_chan.py').read();h=t[t.index("def nguoi"):t.index("f=nguoi(330")];exec(h)
s,k0=1.2,.887;W,H=2496,1872;o=np.zeros((H,W,3),'float32');o[...,1]=255;K=2496/2352;T0=T.copy()
P=lambda *p:[(round(x*K),round(y*K)) for x,y in p]
q=lambda x,y:(x*K,y*K)
X=lambda *p:cv2.fillPoly(T,[np.array(P(*p),'int32')],(0,255,0))
# mẫu bát quái: độ tối so với mặt đồng, chiếu lên tấm đồng chếch
c=M[504:576,631:703].mean(2);nen=cv2.GaussianBlur(cv2.dilate(c,np.ones((9,9))),(0,0),6);R=cv2.resize(np.clip(c/nen,0,1),(288,288),interpolation=cv2.INTER_CUBIC)
yy,xx=np.mgrid[:288,:288];R[np.hypot(xx-143.5,yy-143.5)>140]=1
def khac(v,tam,bk):   # xóa hoa văn sai (toạ độ gốc) rồi khắc bát quái theo mặt tấm đồng
    w=cv2.warpPerspective(R,cv2.getPerspectiveTransform(np.float32([(0,0),(288,0),(288,288),(0,288)]),np.float32(v)),(T.shape[1],T.shape[0]),flags=cv2.INTER_AREA,borderValue=1)[...,None];m=np.zeros(T.shape[:2],'uint8');cv2.ellipse(m,tam,bk,0,0,360,255,-1)
    for a in(T,T0):a[:]=cv2.inpaint(a.clip(0,255).astype('uint8'),m,4,cv2.INPAINT_TELEA).astype('float32')*w
khac([(468,1121),(519,1119),(526,1163),(479,1167)],(496,1141),(27,24));khac([(1665,287),(1716,280),(1726,322),(1678,332)],(1693,306),(28,21))
# dáng bật: sọc đỏ nằm nhầm chân trước, xóa rồi đắp sọc của dáng nhún sang chân sau
m=np.zeros(T.shape[:2],'uint8');cv2.fillPoly(m,[np.array([(1862,517),(1878,513),(1897,531),(1975,566),(1986,576),(1985,604),(1957,609),(1918,632),(1910,614),(1950,590),(1900,552)],'int32')],255);m=cv2.GaussianBlur(m,(0,0),1)[...,None]/255.;T[:]=T*(1-m)+np.median(T0[574:584,1905:1925].reshape(-1,3),0)*m
b,m=lop(T0,P((372,565),(480,505),(505,515),(505,545),(400,628),(372,612)));do=((T0[...,2]-T0[...,1]>55)&(T0[...,2]>90)&(T0[...,1]<95)).astype('uint8');m=m*cv2.GaussianBlur(cv2.dilate(do,np.ones((7,7))).astype('float32'),(0,0),.8)
dan(T,b,m,cv2.getAffineTransform(np.float32([(515,555),(412,612),(430,650)]),np.float32([(1742,512),(1634,572),(1654,610)])))
X((1545,370),(1690,365),(1742,402),(1725,418),(1640,425),(1575,430),(1545,430))
# bỏ dải đai bay sau hông
X((380,385),(480,400),(548,448),(538,480),(500,483),(470,487),(440,510),(380,515))
X((380,1165),(460,1160),(560,1168),(600,1200),(596,1217),(500,1222),(380,1225))
X((1525,1260),(1600,1255),(1698,1262),(1700,1288),(1672,1300),(1650,1325),(1600,1360),(1525,1360))
# dáng sải: chủ game chê mở chân quá rộng, nhìn như sắp té -> xoay hai chân khép lại quanh hông, dán dưới vạt áo
THAN=P((380,860),(1010,860),(1010,1312),(870,1312),(836,1262),(790,1262),(772,1286),(768,1300),(712,1328),(676,1300),(645,1362),(585,1352),(600,1340),(556,1338),(520,1290),(498,1222),(380,1222))
SAU=P((205,1235),(330,1235),(400,1244),(500,1232),(525,1290),(556,1338),(600,1345),(560,1352),(420,1372),(205,1372));TRC=P((640,1335),(676,1302),(712,1328),(768,1300),(772,1286),(800,1290),(865,1330),(870,1385),(1000,1380),(1000,1505),(860,1505),(800,1425),(740,1405),(640,1365))
T2=T.copy();T[P((0,1222))[0][1]:,:P((1120,0))[0][0]]=(0,255,0);DEM=np.array(P((505,1262),(520,1240),(740,1290),(772,1318),(745,1375),(650,1372),(600,1350),(545,1360),(492,1310)),'int32')
for pl,gc,g in((TRC,q(700,1300),-18),(SAU,q(590,1285),21)):b,m=lop(T2,pl);dan(T,b,m,cv2.getRotationMatrix2D(gc,g,1))
cv2.fillPoly(T,[DEM],np.median(T0[574:584,1905:1925].reshape(-1,3),0).tolist());b,m=lop(T2,THAN);dan(T,b,m,np.float32([[1,0,0],[0,1,0]]))
# nơ cũ, bàn tay xám cũ
X((800,470),(822,455),(852,470),(855,522),(800,522));X((1575,1222),(1600,1206),(1622,1218),(1622,1262),(1575,1262));X((478,385),(500,372),(556,385),(556,436),(478,436))
f0=nguoi(260,980,100,30,20)
XT=[(858,520),(858,470),(868,456),(890,449),(920,443),(955,448),(968,465),(975,500),(968,560),(935,566),(880,560),(862,540)]
tu_master(f0,XT,(885,555),q(536,366),165)
tu_master(f0,GAN,(645,545),q(838,425),-36)
tu_master(f0,NOX,(872,578),q(560,386))
f1=nguoi(1560,2230,900,1640,985)
Z=1.18
def tay(f,p,g):phong(f,P(*p),q(*g),Z)
tay(f1,[(1855,1065),(1960,1065),(1960,1150),(1940,1170),(1880,1160),(1855,1110)],(1885,1165))
tu_master(f1,GAN,(645,545),q(1652,1200),5)
f2=nguoi(220,1070,930,60,985)
tay(f2,[(405,1045),(495,1045),(503,1105),(490,1150),(405,1150)],(505,1080))
tay(f2,[(870,1155),(975,1155),(975,1240),(955,1268),(895,1250),(870,1200)],(895,1250))
tu_master(f2,NOX,(872,578),q(516,1118))
f3=nguoi(1470,2260,70,1500,20)
tay(f3,[(1530,240),(1632,240),(1640,270),(1634,320),(1622,372),(1530,372)],(1636,295))
tay(f3,[(2012,335),(2130,335),(2130,425),(2105,452),(2035,435),(2010,380)],(2038,432))
tu_master(f3,NOX,(872,578),q(1650,330))
o[xanh(o)>120]=(0,255,0);n,l,st,_=cv2.connectedComponentsWithStats((xanh(o)<100).astype('uint8'))
for i in range(1,n):
    if st[i,4]<300:o[cv2.dilate((l==i).astype('uint8'),np.ones((7,7)))>0]=(0,255,0)
cv2.imwrite(O+'LUOT_4_nguoi.png',o.clip(0,255).astype('uint8'))
