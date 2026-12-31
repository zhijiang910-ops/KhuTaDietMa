# Đo nhanh cỡ đầu của vài động tác: python3 do_dau_moi.py dapgang moc
import sys;from do_dau import *
b=lay(0);hy=int((20+38)*3);hh=int(52*3);x0=int((20+34)*3);w=int(74*3);T=b[hy:hy+hh,x0:x0+w]
for a in sys.argv[1:]:
  for j,i in enumerate(D['an'][a]['f']):
    im=lay(i);q=im[:int(im.shape[0]*.72)];best=(-1,)
    for g in(-8,-4,0,4,8):
      for s in np.arange(.84,1.18,.02):
        M=cv2.getRotationMatrix2D((w/2,hh/2),g,s);t=cv2.warpAffine(T,M,(w,hh),borderMode=cv2.BORDER_REPLICATE);c=int(w*.14),int(hh*.12);t=t[c[1]:-c[1],c[0]:-c[0]];_,m,_,v=cv2.minMaxLoc(cv2.matchTemplate(q,t,cv2.TM_CCOEFF_NORMED))
        if m>best[0]:best=(m,s,g,D['f'][i][3]+20-(v[1]+t.shape[0]/2)/3)
    print(a,j+1,'đầu %.0f%% nghiêng %d khớp %.2f mặt cách đất %.0f cao %d'%(best[1]*100,best[2],best[0],best[3],D['f'][i][3]))
