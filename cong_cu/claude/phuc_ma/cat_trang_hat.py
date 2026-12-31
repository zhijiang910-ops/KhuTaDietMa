# Tách nền đen vòng tràng hạt (chiêu Q). Hạt đặc theo hình tròn đo tay trên ảnh gốc, lửa và dây theo độ sáng. Dùng: python3 cat_trang_hat.py <sheet> <ra.webp> [cỡ ô]
import sys,cv2,numpy as np
HAT=[[(182,175,35),(268,163,31),(352,175,32),(115,201,35),(413,200,34),(91,247,39),(425,247,40),(136,298,46),(243,320,46),(361,306,47)],
[(651,187,36),(733,165,33),(824,165,33),(905,188,36),(603,230,36),(938,230,38),(622,282,39),(695,318,45),(803,319,43),(899,291,43)],
[(1184,183,35),(1264,164,32),(1352,168,32),(1430,194,34),(1125,214,37),(1449,242,37),(1122,277,40),(1193,314,45),(1301,319,45),(1402,289,43)],
[(210,673,35),(304,669,32),(385,687,33),(133,703,34),(428,716,36),(96,752,34),(409,780,42),(128,808,43),(212,835,44),(324,826,46)],
[(809,630,34),(658,684,37),(905,675,38),(596,757,40),(942,748,46),(637,821,47),(743,847,51),(897,894,42)],
[(1152,681,36),(1398,638,30),(1456,748,35),(1097,793,27),(1206,829,40),(1388,889,43)]]
im=cv2.imread(sys.argv[1]);C=int(sys.argv[3]) if len(sys.argv)>3 else 384
out=np.zeros((C*2,C*3,4),np.float32);soi=im.copy()
for i,hs in enumerate(HAT):
    p=im.astype(np.float32);m=p.max(2);k=np.zeros(m.shape,np.uint8)
    for x,y,r in hs: cv2.circle(k,(x,y),r,255,-1,cv2.LINE_AA);cv2.circle(soi,(x,y),r,(0,255,0),1)
    k=cv2.GaussianBlur(k.astype(np.float32)/255,(0,0),.9);a=np.clip((m-6)/150,0,1)
    col=np.clip(p/np.maximum(a,.02)[...,None],0,255);A=np.maximum(a,k);col=col*(1-k[...,None])+p*k[...,None]
    xs=[h[0] for h in HAT[min(i,3)]];ys=[h[1] for h in HAT[min(i,3)]]
    cx,cy=(min(xs)+max(xs))/2,(min(ys)+max(ys))/2
    if i>3: cx,cy=cx0+(i%3)*512,cy;            # khung vỡ: giữ tâm của khung xoáy cuối
    cx0=cx-(i%3)*512
    print(f'khung {i+1}: {len(hs)} hạt, vòng {max(xs)-min(xs)}x{max(ys)-min(ys)}, tâm trong ô ({cx-i%3*512:.0f},{cy-i//3*512:.0f}), hạt to nhất {max(h[2] for h in hs)*2} px')
    o=np.dstack([col*A[...,None],A*255]);x0,y0=i%3*512,i//3*512
    t=np.zeros_like(o);t[y0:y0+512,x0:x0+512]=o[y0:y0+512,x0:x0+512]
    M=np.float32([[1,0,256-cx],[0,1,256-cy]]);t=cv2.resize(cv2.warpAffine(t,M,(512,512)),(C,C),interpolation=cv2.INTER_AREA)
    out[i//3*C:i//3*C+C,i%3*C:i%3*C+C]=t
# hàng 3: 3 khung nổ (Q_no_gpt.png), tâm nổ về giữa ô
NO=[((340,330),[(236,224,47),(396,155,45),(497,230,48),(146,329,50),(521,344,55),(179,446,54),(312,484,60)]),
((1003,340),[(855,210,48),(1102,131,46),(759,338,42),(1227,326,54),(890,503,58),(1184,521,39)]),
((1690,330),[(1520,195,39),(1846,120,34),(1928,289,46),(1422,381,33),(1526,478,34),(1818,518,58)])]
im2=cv2.imread(sys.argv[1].replace('Q_trang_hat_gpt','Q_no_gpt'));Z=im2.shape[1]/3;hang=np.zeros((C,C*3,4),np.float32);soi2=im2.copy()
for i,((cx,cy),hs) in enumerate(NO):
    p=im2.astype(np.float32);m=p.max(2);k=np.zeros(m.shape,np.uint8)
    for x,y,r in hs: cv2.circle(k,(x,y),r,255,-1,cv2.LINE_AA);cv2.circle(soi2,(x,y),r,(0,255,0),1)
    k=cv2.GaussianBlur(k.astype(np.float32)/255,(0,0),.9);a=np.clip((m-6)/150,0,1);col=np.clip(p/np.maximum(a,.02)[...,None],0,255);A=np.maximum(a,k);col=col*(1-k[...,None])+p*k[...,None]
    o=np.dstack([col*A[...,None],A*255]);t=np.zeros_like(o);x0,x1=round(i*Z),round(i*Z+Z);t[:,x0:x1]=o[:,x0:x1]
    f=C/Z;big=cv2.warpAffine(cv2.GaussianBlur(t,(0,0),.6),np.float32([[f,0,C/2-cx*f],[0,f,C/2-cy*f]]),(C,C),flags=cv2.INTER_AREA);hang[:,i*C:i*C+C]=big
    print(f'nổ {i+1}: {len(hs)} hạt, hạt to nhất {max(h[2] for h in hs)*2*f:.0f} px (khung xoáy {92*C/512:.0f} px)')
out=np.vstack([out,hang])
if len(sys.argv)>4: cv2.imwrite(sys.argv[4]+'.no.jpg',soi2)
al=out[...,3:]/255;rgb=np.where(al>0,out[...,:3]/np.maximum(al,1e-3),0)
from PIL import Image
Image.fromarray(np.dstack([rgb[...,::-1],out[...,3]]).round().clip(0,255).astype('uint8'),'RGBA').save(sys.argv[2],quality=88,method=6)
if len(sys.argv)>4: cv2.imwrite(sys.argv[4],soi)
