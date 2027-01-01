"""Đóng gói Sư Tử Đá bộ 19 khung (02/01/2027): python3 dong_goi_su_tu.py <ảnh kiểm.png>
0 đứng (khung 3 tấm đánh bản A: cùng nét với bộ mới, CHO_DA_mau.png khác nét nên không dùng) | 1-6 chạy | 7-9 cào | 10-12 nện | 13-15 vồ | 16 trúng đòn | 17 nứt | 18 đống đá. Cắt theo mảng liền nên vuốt lấn sang ô bên không bị đứt. Chỉ tách nền, thu cỡ, lật sang phải."""
import sys,os,json,cv2,numpy as np
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';N=R+'nguon/quai_moi/SU_TU_DA_';Z=1.7
def tach(f):
    a=cv2.imread(N+f+'_gpt.png').astype('float32');H,W=a.shape[:2];g=np.median(np.concatenate([a[:10].reshape(-1,3),a[-10:].reshape(-1,3),a[470:500].reshape(-1,3)]),0)
    b=cv2.GaussianBlur(a,(0,0),1.1);d=np.abs(b-g).max(2);m=(d>13).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3)))
    c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);k=np.zeros((H,W),'uint8');cv2.drawContours(k,[q for q in c if cv2.contourArea(q)>70],-1,1,-1)
    # khe nền bị vây kín (giữa hai chân, trong vòng đuôi): mảng phẳng lì đúng màu nền. Đá có vân nên không dính
    mu=cv2.blur(a.mean(2),(7,7));sd=np.sqrt(np.maximum(cv2.blur(a.mean(2)**2,(7,7))-mu**2,0));ph=((np.abs(cv2.blur(a,(7,7))-g).max(2)<4)&(sd<2.6)&(k>0)).astype('uint8');n,l,s,_=cv2.connectedComponentsWithStats(ph)
    lo=np.isin(l,[i for i in range(1,n) if s[i,4]>60]).astype('uint8');lo=cv2.dilate(lo,np.ones((9,9)))*(d<16);k=k*(1-lo.astype('uint8'))
    tr=cv2.erode(k,np.ones((5,5)))>0;al=np.where(tr,1,np.clip((np.abs(a-g).max(2)-12)/38,0,1)*k);C=np.clip((a-g*(1-al[...,None]))/np.maximum(al[...,None],.06),0,255)
    n,l,s,ct=cv2.connectedComponentsWithStats((al>.05).astype('uint8'));o=[]
    for i in range(6):
        t=np.isin(l,[j for j in range(1,n) if s[j,4]>40 and int(ct[j][0]//512)+3*int(ct[j][1]//512)==i]);p=np.zeros((512,712,4),'float32');X,Y=i%3*512-100,i//3*512
        x0,x1=max(0,X),min(W,X+712);q=np.dstack([C[...,::-1]*al[...,None],al*255])*t[...,None];p[:,x0-X:x1-X]=q[Y:Y+512,x0:x1];o.append(p[:,::-1])
    return o
run,A,B,V=[tach(f) for f in('1_CHAY','2_DANH_banA','2_DANH','3_VO_CHET')]
L=[(A[2],1/1.035)]+[(q,1) for q in run]+[(q,1) for q in B]+[(q,1) for q in V[:5]]+[(V[5],1/1.09)]   # cỡ đầu đo bằng SIFT
BAY={1:407,4:407,14:430}   # khung hổng chân: mức đất trong ô
rec=[];ims=[]
for i,(p,k) in enumerate(L):
    al=p[...,3];y,x=np.where(al>90);D=BAY.get(i) or int(np.where((al>90).sum(1)>6)[0].max());y,x=np.where(al>8);b=(x.min(),y.min(),x.max()+1,y.max()+1);z=Z/k;q=p[b[1]:b[3],b[0]:b[2]];w,h=round(q.shape[1]/z),round(q.shape[0]/z);q=cv2.resize(q,(w,h),interpolation=cv2.INTER_AREA);q[...,:3]=q[...,:3]*255/np.maximum(q[...,3:],1);ims.append(q.clip(0,255).round().astype('uint8'))
    rec.append([0,0,w,h,round((b[0]-(711-100-268))/z),round((b[1]-D)/z)])
X=y=h=0
for r in rec:
    if X+r[2]+2>1400:X=0;y+=h+2;h=0
    r[0],r[1]=X,y;X+=r[2]+2;h=max(h,r[3])
T=np.zeros((y+h,1400,4),'uint8')
for r,q in zip(rec,ims):T[r[1]:r[1]+r[3],r[0]:r[0]+r[2]]=q
from PIL import Image
im=Image.fromarray(T);O=R+'game/assets_v2/quai/su_tu_da.webp';im.save(O,quality=92,alpha_quality=100,method=6);print(im.size,os.path.getsize(O)//1024,'KB');print(json.dumps(rec,separators=(',',':')))
k=Image.new('RGBA',(7*330,3*300),(92,84,70,255))
for i,r in enumerate(rec):k.alpha_composite(Image.fromarray(ims[i]),(i%7*330+165+r[4],i//7*300+262+r[5]))
k.convert('RGB').save(sys.argv[1]);F=R+'game/view/quai_moi.js';t=open(F).read();a=t.index('  D.choda = {');b=t.index('\n  S.co = ',a)
t=t[:a]+"""  D.choda = { src: 'su_tu_da', cao: 62, goc: 169, f: %s,
    dung: [0, 0], di: [1, 2, 3, 4, 5, 6], danh: [13, 14, 15], dau: 16, vo: [17, 18], nhip: 80, buoc: 15,/* đổi khung theo quãng chạy thật: chậm thì bước chậm; 6 khung = 90 px một vòng phi */
    khung: function (e) { if (e._gst !== e.st) { if (e.st === 'wind' && e._gan) e._gk = (e._gk || 0) + 1; e._gst = e.st; } var g = e._gk %% 2 ? 7 : 10, u;/* đòn gần: cào rồi nện, thay phiên */
      if (e.stun > 0) return 16; if (e.st === 'wind') return e._gan ? g : 13; if (e.st === 'dash') return 14; if (e.st !== 'thu') return null;
      if (e._gan) { u = 0.55 - e.stT; return u < 0.2 ? g + 1 : g + 2; } return e.stT > 0.3 ? 15 : 12; } };"""%json.dumps(rec,separators=(',',':'))+t[b:]
open(F,'w').write(t)
