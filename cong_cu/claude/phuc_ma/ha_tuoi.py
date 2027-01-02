"""Kéo tông ảnh Thi Vương bị tươi về tông mẫu khóa (đỏ, xương, nền #858685). python3 -I ha_tuoi.py <ảnh> <ra>"""
import sys,cv2,numpy as np
a=cv2.imread(sys.argv[1])[...,:3].astype(float);B,G,R=a[...,0],a[...,1],a[...,2]
w=np.clip((R-np.maximum(G,B)-45)/45,0,1)*np.clip((110-G)/40,0,1)          # đỏ, chừa vàng bùa và xương
r=np.interp(R,[0,60,119,158,245,255],[0,42,80,104,183,192]);t=np.clip(R/245,0,1)
red=np.stack([B*.75+t*23,G*.75+t*23,r],2)
L=a.max(2);f=np.interp(L,[0,60,200,255],[1,.97,.91,.92]);o=a*f[...,None]*np.array([.985,1.,.995])
o=o*(1-w[...,None])+red*w[...,None]
n=((np.abs(a-np.median(a[:8].reshape(-1,3),0)).max(2)<16)).astype('uint8')
k,Lb,st,_=cv2.connectedComponentsWithStats(n);nen=np.isin(Lb,[i for i in range(1,k) if st[i,4]>400]);gan=cv2.dilate(nen.astype('uint8'),np.ones((5,5)))>0
xam=gan&(a.max(2)-a.min(2)<30);o[xam]=a[xam]*133/177
o[nen]=(133,134,133);cv2.imwrite(sys.argv[2],o.clip(0,255).round().astype('uint8'))
