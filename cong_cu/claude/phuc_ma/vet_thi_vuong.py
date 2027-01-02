"""Thêm vết cũ cho mẫu Thi Vương v3: mũ mẻ, sọ nứt, mặt quỷ nứt, vạt xương mẻ. Đọc THI_VUONG_v3_goc.png, ghi net_moi/ và khoa_art/mau/."""
import cv2,numpy as np,sys
R='/home/user/KhuTaDietMa/nguon/';a=cv2.imread(R+'quai_moi/net_moi/THI_VUONG_v3_goc.png');Z=4;h,w=a.shape[:2];m=np.zeros((h*Z,w*Z),'uint8')
def nut(p,d0,d1):
  for i in range(len(p)-1):
    for t in np.linspace(0,1,60):
      k=(i+t)/(len(p)-1);x=p[i][0]+(p[i+1][0]-p[i][0])*t;y=p[i][1]+(p[i+1][1]-p[i][1])*t;cv2.circle(m,(round(x*Z),round(y*Z)),max(1,round((d0+(d1-d0)*k)*Z/2)),255,-1,16)
def me(p): cv2.fillPoly(m,[(np.array(p)*Z).astype(int)],255,16)
me([(520,122),(545,128),(540,139),(534,135),(528,146),(521,134)])         # mẻ vành mũ
nut([(530,140),(537,152),(532,164)],3,1.5)
nut([(598,48),(606,58),(600,66),(609,76)],4.5,2);nut([(606,58),(615,62)],2.5,1.5)  # nứt sọ
nut([(652,392),(634,402),(640,414),(622,424),(626,438)],6,2.5);nut([(640,414),(650,420)],3,1.5) # nứt mặt quỷ
me([(706,1022),(724,1020),(722,998),(714,1004),(711,1012)])              # mẻ vạt xương
nut([(528,965),(540,972),(535,984)],4,2)
k=cv2.resize(m,(w,h),interpolation=cv2.INTER_AREA)[...,None]/255.
o=(a*(1-k)+np.array([6,5,6])*k).round().astype('uint8')
for p in ('quai_moi/net_moi/thi_vuong.png','khoa_art/mau/thi_vuong.png'):cv2.imwrite(R+p,o)
v=lambda x,y,r:cv2.resize(o[y-r:y+r,x-r:x+r],(500,500),interpolation=cv2.INTER_LANCZOS4)
cv2.imwrite(sys.argv[1],np.hstack([v(590,120,110),v(580,440,100),v(625,970,130),cv2.resize(o,(500,500),interpolation=cv2.INTER_AREA)]))
