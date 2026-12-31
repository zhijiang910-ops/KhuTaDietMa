# Tấm dựng sẵn găng to cho 4 dáng đập găng của V (dang tay, chụm, đập, gồng); để AI làm sạch nét, không vào game. python3 tam_dap_gang.py <thư mục ra>
import sys,cv2,numpy as np
t=open('tam_dam_chan.py').read();t=t[:t.index("T0=T.copy()")].replace('83_C_DAM_CAN_SUA','85_V_CAN_SUA');exec(t)
t=open('tam_dam_chan.py').read();h=t[t.index("def nguoi"):t.index("f=nguoi(330")].replace('832','840');exec(h)
s,k0=1.25,.862;W=H=1664;o=np.zeros((H,W,3),'float32');o[...,1]=255;K=2496/2352;T0=T.copy()
P=lambda *p:[(round(x*K),round(y*K)) for x,y in p]
X=lambda *p:cv2.fillPoly(T,[np.array(P(*p),'int32')],(0,255,0))
def doi(poly,dx,dy):b,m=lop(T0,P(*poly));dan(T,b,m,np.float32([[1,0,dx*K],[0,1,dy*K]]))
# dáng 2, 3: bỏ dải đai bay, đắp lại đai + vạt áo trái từ dáng 1
VAT=[(515,496),(570,500),(572,540),(560,592),(545,592),(460,568),(462,545),(492,535),(505,535),(524,528)]
X((1596,512),(1704,518),(1700,545),(1640,562),(1596,560));doi(VAT,1171,-1)
X((425,1298),(520,1300),(528,1322),(470,1342),(425,1342));doi(VAT,0,781)
# nơ cũ của dáng 2, 3 (găng master đã có nơ)
X((1596,474),(1628,462),(1650,466),(1650,514),(1596,514));X((1908,474),(1926,462),(1952,466),(1952,512),(1908,512));X((468,1270),(484,1256),(512,1270),(512,1296),(497,1310),(468,1310));X((704,1282),(716,1262),(748,1270),(748,1310),(704,1310))
def tay(f,poly,goc,tam,z):phong(f,P(*poly),(goc[0]*K,goc[1]*K),z)
F=lambda f:(lambda x,y:f(x*K,y*K))
def guong(f,poly,neo,toi,goc):   # găng master lật ngang
    b,m=lop(M,poly);a=np.deg2rad(goc);z=k0*s;R=z*np.array([[-np.cos(a),-np.sin(a)],[-np.sin(a),np.cos(a)]]);q=np.array(f(*toi));dan(o,b,m,np.column_stack([R,q-R@np.array(neo)]))
Z=1.2
f=nguoi(300,1000,150,20,30)
tay(f,[(312,360),(395,360),(412,400),(408,440),(382,468),(350,472),(312,465)],(398,440),0,Z)
tay(f,[(864,360),(785,360),(770,400),(772,440),(798,466),(864,466)],(780,440),0,Z)
f=nguoi(1640,2120,150,1000,30)
tu_master(f,GAN,(645,545),tuple(v*K for v in(1686,444)),16);guong(F(f),GAN,(645,545),(1896,440),-14)
f=nguoi(400,860,970,150,828)
tu_master(f,GAN,(645,545),tuple(v*K for v in(529,1243)),0);guong(F(f),GAN,(645,545),(720,1243),0)
f=nguoi(1640,2120,970,1000,828)
tay(f,[(1556,1212),(1636,1212),(1648,1245),(1652,1268),(1636,1318),(1590,1318),(1556,1290)],(1640,1285),0,Z)
tay(f,[(1970,1212),(1900,1212),(1886,1250),(1886,1285),(1896,1308),(1970,1308)],(1888,1290),0,Z)
o[xanh(o)>120]=(0,255,0);cv2.imwrite(O+'V_DAP_4_nguoi.png',o.clip(0,255).astype('uint8'))
