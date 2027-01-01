"""Soi tấm khung Sư Tử Đá: cỡ đầu (khớp mẫu đầu nhiều tỉ lệ, góc), đường chân, mép ô, màu đá/vải/rêu/mắt. python3 do_su_tu.py <ảnh lưới đầu mẫu ra.png> <tấm 1536x1024> ..."""
import sys,cv2,numpy as np
R=cv2.imread('nguon/quai_moi/CHO_DA_mau.png');mau=R[165:550,150:485]   # đầu: bờm, tai, cằm
def nen(a):
    L=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype(int);b=np.median(np.concatenate([L[:12].reshape(-1,3),L[-12:].reshape(-1,3),L[:,:8].reshape(-1,3)]),0);d=np.abs(L-b).max(2);m=(d>14).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5)));c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);o=np.zeros(m.shape,'uint8')
    for k in c:
        if cv2.contourArea(k)>90:cv2.drawContours(o,[k],-1,1,-1)
    return o,L
def tim(a,T,ds,dg):
    g=cv2.GaussianBlur(cv2.cvtColor(a,cv2.COLOR_BGR2GRAY),(0,0),1.5).astype('float32');best=(-1,)
    for s in ds:
        for q in dg:
            h,w=T.shape[:2];M=cv2.getRotationMatrix2D((w/2,h/2),q,s);M[:,2]+=(w*s/2-w/2,h*s/2-h/2);t=cv2.warpAffine(T,M,(round(w*s),round(h*s)),flags=cv2.INTER_AREA,borderValue=(130,130,130));t=cv2.GaussianBlur(cv2.cvtColor(t,cv2.COLOR_BGR2GRAY),(0,0),1.5).astype('float32')
            r=cv2.matchTemplate(g,t,cv2.TM_CCOEFF_NORMED);_,v,_,p=cv2.minMaxLoc(r)
            if v>best[0]:best=(v,s,q,p,t.shape)
    return best
O=[];T0=None
for f in sys.argv[2:]:
    im=cv2.imread(f);print('\n==',f.split('/')[-1][:8])
    for i in range(6):
        a=im[i//3*512:i//3*512+512,i%3*512:i%3*512+512].copy();m,L=nen(a);y,x=np.where(m);o=cv2.boundingRect(np.column_stack([x,y]))
        b=tim(a,mau,np.arange(.38,.56,.02),(-12,0,12));b=tim(a,mau,np.arange(b[1]-.02,b[1]+.021,.005),np.arange(b[2]-8,b[2]+9,4))
        sat=cv2.cvtColor(a,cv2.COLOR_BGR2HSV).astype(int);da=(m>0)&(sat[...,1]<45)&(L[...,0]>90);do=(m>0)&((sat[...,0]<8)|(sat[...,0]>172))&(sat[...,1]>90);ng=(m>0)&(sat[...,0]>80)&(sat[...,0]<108)&(sat[...,1]>70)&(sat[...,2]>110)
        lab=lambda k:'/'.join('%d'%v for v in (L[k].mean(0)-[0,128,128])) if k.sum()>50 else '-'
        print(f"{i+1}: đầu {385*b[1]:5.0f} px nghiêng {b[2]:+4.0f} khớp {b[0]:.2f} | chân y {o[1]+o[3]:3d} | mép T{o[0]} P{512-o[0]-o[2]} tr{o[1]} | rộng {o[2]} | đá {lab(da)} vải {lab(do)} xanh sáng {int(ng.sum())} | diện tích {int(m.sum())}")
        x0,y0=b[3];h,w=b[4];x0=max(0,x0-12);y0=max(0,y0-12);c=a[y0:y0+230,x0:x0+230];c=cv2.copyMakeBorder(c,0,230-c.shape[0],0,230-c.shape[1],cv2.BORDER_CONSTANT,value=(60,60,60));O.append(cv2.resize(c,(330,330),interpolation=cv2.INTER_CUBIC))
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(O[k:k+6]) for k in range(0,len(O),6)]))
