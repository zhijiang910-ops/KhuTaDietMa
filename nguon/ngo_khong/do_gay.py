# Đo gậy từng dáng: dài, dày, độ cong (lệch lớn nhất của tim gậy khỏi đường thẳng), lệch góc giữa hai nửa. python3 -B do_gay.py <bảng.png> [số dáng]
import sys,math,os;sys.path.insert(0,os.path.dirname(__file__));from tach import *
D,_=cac_dang(sys.argv[1],int(sys.argv[2]) if len(sys.argv)>2 else 6)
for i,(im,bb) in enumerate(D):
    a=np.asarray(im).astype(float);r,g,b,al=[a[...,k] for k in range(4)]
    m=(al>200)&(r>120)&(g<75)&(b<75)&(r-g>75);y,x=np.nonzero(m);P=np.c_[x,y].astype(float);R=np.random.default_rng(1);best=(0,)
    for _ in range(4000):
        p,q=P[R.integers(len(P),size=2)];d=q-p;l=np.hypot(*d)
        if l<100:continue
        n=np.array([-d[1],d[0]])/l;c=(abs((P-p)@n)<6).sum()
        if c>best[0]:best=(c,p,d/l,n)
    _,p,d,n=best
    if d[0]<0:d,n=-d,-n
    # tim gậy theo viền đen hai bên: quét vuông góc từng 2px, lấy dải đỏ/vàng liền chứa tim
    gay=(al>200)&(r>95)&(r-b>45)&((g<85)|((r>120)&(g>85)&(b<125)))
    T=[];C=[];W=[]
    for t in np.arange(-700,700,2.):
        c=p+d*t;s=np.arange(-16,16.5,.5);X=np.clip((c[0]+n[0]*s).round().astype(int),0,a.shape[1]-1);Y=np.clip((c[1]+n[1]*s).round().astype(int),0,a.shape[0]-1);v=gay[Y,X]
        if not v[28:37].any():continue
        k=28+int(np.argmax(v[28:37]));lo=k
        while lo>0 and v[lo-1]:lo-=1
        hi=k
        while hi<len(v)-1 and v[hi+1]:hi+=1
        w=(hi-lo)/2
        if 7<w<22:T.append(t);C.append(s[(lo+hi)//2]);W.append(w)
    T,C,W=map(np.array,(T,C,W));med=np.median(W);ok=abs(W-med)<2.5;T,C=T[ok],C[ok]
    f=np.polyfit(T,C,1);e=C-np.polyval(f,T);ok=abs(e)<4;T,C=T[ok],C[ok];f=np.polyfit(T,C,1);e=C-np.polyval(f,T)
    lam=np.array([np.median(e[(T>=u)&(T<u+30)]) for u in np.arange(T.min(),T.max()-20,30) if ((T>=u)&(T<u+30)).sum()>3]);M=(T.min()+T.max())/2
    g1,g2=[math.degrees(math.atan(np.polyfit(T[z],C[z],1)[0])) for z in (T<M,T>=M)]
    print(f'{i+1}: cao {bb[3]-bb[1]} gậy {T.max()-T.min():.0f} dày {med:.0f} góc {math.degrees(math.atan2(d[1],d[0]))+math.degrees(math.atan(f[0])):.1f} | cong nhiều nhất {abs(lam).max():.1f}px, gãy góc {abs(g1-g2):.1f} độ')
