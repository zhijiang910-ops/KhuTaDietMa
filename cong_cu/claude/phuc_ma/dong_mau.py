"""Kéo màu mọi khung Phục Ma về khung đứng gốc. Nhóm: tóc · áo+quần+dép · đỏ · sáng (da, vải kem, vàng).
Mỗi nhóm: khớp phân bố độ sáng, rồi khớp sắc a,b theo TỪNG mức sáng (trung bình chung che mất lệch ở vùng sáng của tóc).
Chỉ đổi màu, không đổi nét. Dùng trong dong_goi.py; ảnh nguồn giữ nguyên."""
import numpy as np,cv2
Q=np.linspace(0,1,41)
def lab(a):return cv2.cvtColor((a[...,:3]/255).astype('float32'),cv2.COLOR_RGB2LAB)
def lop(L,yt):   # yt: hàng ranh giới tóc/áo; None = không tách
    l,a,b=L[...,0],L[...,1],L[...,2];s=lambda x:1/(1+np.exp(-np.clip(x,-40,40)))
    nb=np.where(np.arange(L.shape[0])[:,None]<yt,21.,14.) if yt else 14.   # vùng đầu: vệt sáng của tóc (b<21) là tóc, không phải da
    sang=s((l-52)/3.5)*s((b-nb)/2.);trang=s((l-68)/2)*s((14-b)/2)   # lòng trắng mắt, răng: không đụng
    sang=np.maximum(sang,trang);do=(1-sang)*s((a-15)/2)*s((l-13)/2.5);toi=1-sang-do
    h=s((yt-np.arange(L.shape[0])[:,None])/2.5)*np.ones(l.shape) if yt else np.zeros(l.shape)
    return np.stack([toi*h,toi*(1-h),do,sang],-1)
def wq(v,w,q):
    i=np.argsort(v);c=np.cumsum(w[i]);return np.interp(q*c[-1],c,v[i])
def do_nhom(L,w):   # phân vị độ sáng, và a,b trung bình quanh từng phân vị
    m=w>.3;l,W=L[...,0][m],w[m]
    if W.sum()<60:return None
    q=wq(l,W,Q);bw=max(2.,(q[-3]-q[2])/8);K=np.exp(-((l[None]-q[:,None])/bw)**2/2)*W;K/=K.sum(1,keepdims=True)+1e-9
    return q,K@L[...,1][m],K@L[...,2][m]
def tk(a,yt=117):
    L=lab(a);ok=(a[...,3]>200)&(L[...,0]>7);R=[do_nhom(L,lop(L,yt)[...,k]*ok) for k in range(4)]
    R.append(do_nhom(L,lop(L,None)[...,1]*ok));return R      # 4: tóc+áo gộp, cho khung ngã
def keo(a,G,yt=117,gang=False):   # gang: khung có găng, không kéo nhóm sáng vì mảng đồng của găng làm lệch da và mắt
    a=a.astype(float);r=a.copy()
    for _ in range(2):
        L=lab(r);W=lop(L,yt);ok=(a[...,3]>200)&(L[...,0]>7);D=np.zeros_like(L)
        for k in range(3 if gang else 4):
            g=G[4] if (not yt and k==1) else G[k];t=do_nhom(L,W[...,k]*ok)
            if t is None or g is None:continue
            l=L[...,0];z=slice(4,27) if k==1 else slice(2,38);X=(t[0]+np.arange(41)*1e-4)[z];f=lambda y:np.interp(l,X,y[z])   # áo quần: bỏ mức sáng nhất vì lẫn viền vàng
            D+=W[...,k:k+1]*np.stack([f(np.clip(g[0]-t[0],-12,12)),f(g[1]-t[1]),f(g[2]-t[2])],-1)
        D*=np.clip(L[...,:1]/10,0,1);r[...,:3]=np.clip(cv2.cvtColor((L+D).astype('float32'),cv2.COLOR_LAB2RGB),0,1)*255
    r[a[...,3]==0]=a[a[...,3]==0];return np.round(r).astype('uint8')
def ranh(n,i):return None if n=='death' and i>1 else 117   # khung ngã: tóc không còn nằm trên áo
# --- KHUNG CÓ GĂNG: 5 nhóm (thêm đồng), chuẩn = master/MASTER_GANG.png. G=tk5(master,yt); keo5(khung,G,yt), yt = 38% chiều cao người ---
def nhom(L,yt):
  W=lop(L,yt);l,a,b=L[...,0],L[...,1],L[...,2];h=np.degrees(np.arctan2(b,a));s=lambda x:1/(1+np.exp(-np.clip(x,-40,40)))
  dong=s((h-70)/1.5)*s((b-24)/1.5)*s((l-30)/2)*s((72-l)/2)   # dong cua gang
  W=W*(1-dong[...,None]);return np.concatenate([W,dong[...,None]],-1)
def tk5(a,yt):
  L=lab(a);W=nhom(L,yt);ok=(a[...,3]>200)&(L[...,0]>7);return [do_nhom(L,W[...,k]*ok) for k in range(5)]
def keo5(a,G,yt):
  a=a.astype(float);r=a.copy()
  for _ in range(3):
    L=lab(r);W=nhom(L,yt);ok=(a[...,3]>200)&(L[...,0]>7);DD=np.zeros_like(L)
    for k in range(5):
      t=do_nhom(L,W[...,k]*ok)
      if t is None:continue
      X=t[0]+np.arange(41)*1e-4;f=lambda y:np.interp(L[...,0],X[2:39],y[2:39]);g=G[k]
      DD+=W[...,k:k+1]*np.stack([f(np.clip(g[0]-t[0],-10,10)) if k!=3 else 0*L[...,0],f(g[1]-t[1]),f(g[2]-t[2])],-1)
    DD*=np.clip(L[...,:1]/10,0,1);r[...,:3]=np.clip(cv2.cvtColor((L+DD).astype('float32'),cv2.COLOR_LAB2RGB),0,1)*255
  r[a[...,3]==0]=a[a[...,3]==0];return np.round(r).astype('uint8')
