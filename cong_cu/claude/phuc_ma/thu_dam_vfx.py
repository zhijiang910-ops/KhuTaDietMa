"""Ráp thử combo đấm + VFX trúng đòn (Gemini): python3 thu_dam_vfx.py <thư mục ra>"""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_dam_gang import *
def luoi(f,goc,s):   # lưới 3x2 nền xanh -> 6 ảnh RGBA thu nhỏ, trả kèm điểm gốc
  a=np.array(Image.open(f).convert('RGB')).astype('float32');e=a[...,1]-np.maximum(a[...,0],a[...,2]);A=1-np.clip((e-12)/190,0,1);A[A<.12]=0
  C=a.copy();C[...,1]-=(1-A)*255;C/=np.maximum(A,.05)[...,None];C[...,1]=np.minimum(C[...,1],np.maximum(C[...,0],C[...,2]));R_,B_=C[...,0],C[...,2];x=(C[...,1]>R_*.84)&(B_<R_*.62);C[...,1]=np.where(x,R_*.76,C[...,1])   # mảnh nhỏ bị nền xanh ám vào: trả về vàng đồng
  q=np.dstack([np.clip(C,0,255)/255*A[...,None],A]).astype('float32')
  w,h=a.shape[1]//3,a.shape[0]//2;return [thu(q[r*h:r*h+h,c*w:c*w+w],1/s) for r in(0,1) for c in range(3)],(goc[0]*s,goc[1]*s)
if __name__=='__main__':
  st=R('B3_dung.png',3.52);a=R('C1_dam_xa.png',3.76);d=R('C2_dam_gan.png',3.66)
  VV=[None]+[luoi('nguon/phuc_ma_v8/vfx_gemini/V1_trung_don.png',(150,212),s) for s in(.31,.40)]   # tay xa nổ nhỏ, tay gần nổ to
  def mui(m):
    p=np.array(m)[...,3]>128;x=np.where(p[90:150].any(0))[0].max();y=np.where(p[:,x-6])[0];return x,(y.min()+y.max())/2
  seq=[(st[0],14,0),(a[0],7,0),(a[1],14,1),(d[0],7,0),(d[1],18,2),(d[0],5,0),(st[0],8,0),(st[1],12,0)]
  T=[2,3,4,4,4]   # 5 khung: khung 6 của Gemini chỉ còn vụn và dính dấu của Gemini nên không dùng
  k=0;fx=[]
  for lan in(1,1,4):
    for m,n,tr in seq:
      for i in range(n):
        if tr and i==1:fx.append([mui(m),0,tr])
        c=Image.new('RGBA',(400,256),(70,62,66,255));c.alpha_composite(m)
        for f in fx:
          t=f[1];j=0
          while j<5 and t>=T[j]:t-=T[j];j+=1
          if j<5:
            V,(gx,gy)=VV[f[2]];v=V[j];c.alpha_composite(v,(max(0,round(f[0][0]-8-gx)),max(0,round(f[0][1]-gy))))
          f[1]+=1
        w=c.resize((1000,640),3).convert('RGB')
        for _ in range(lan):w.save(S+'df_%03d.png'%k,compress_level=1);k+=1
      fx=[f for f in fx if f[1]<20]
  print(k)
