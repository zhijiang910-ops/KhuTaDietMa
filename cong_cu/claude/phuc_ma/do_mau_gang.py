import sys;sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_dam_gang import *
from dong_mau import nhom,lab
mg=thu(key('../master/MASTER_GANG.png')[0].astype('float32'),3.754)
def d(t,m,h):
  a=np.array(m).astype(float);y=np.where(a[...,3].any(1))[0];y0=y.min();L=lab(a);W=nhom(L,None);W2=nhom(L,y0+round(h*.38));ok=(a[...,3]>220)&(L[...,0]>12)
  r=[]
  for k,w in((2,W2),(1,W2),(0,W2),(4,W2)):
    s=(w[...,k]>.7)&ok;r.append('%5.1f %5.1f %5.1f'%tuple(np.median(L[s],0)))
  print('%-10s'%t,' | '.join(r))
print('           do | ao | toc | dong');d('master',mg,mg.height)
for f,z in(('B3_dung.png',3.52),('C1_dam_xa.png',3.76),('C2_dam_gan.png',3.66),('C3_chay_a.png',3.0),('C4_chay_b.png',3.0),('C5_chuong.png',3.72),('C6_phanh_trung_don.png',3.0),('C7_guc.png',2.9)):
  for i,m in enumerate(R(f,z)):d(f[:2]+' '+str(i+1),m,203)
