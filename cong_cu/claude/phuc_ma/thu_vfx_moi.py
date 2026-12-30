"""Ráp thử đòn A tả thực: tách 2 vòng của T1_don_a, vòng nhỏ ôm cẳng tay, vòng lớn ôm nắm đấm: python3 thu_vfx_moi.py <ra>"""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_don_a import mui
from thu_dam_gang import *
D='nguon/phuc_ma_v8/vfx_gemini/'
def den(f):   # nền đen -> 6 ô màu đã nhân alpha
  a=np.array(Image.open(f).convert('RGB')).astype('float32')/255;m=a.max(2);m=np.clip((m-.03)/.97,0,1);A=np.clip(m*1.6,0,1);C=np.clip(a/np.maximum(A,.02)[...,None],0,1)
  q=np.dstack([C*A[...,None],A]);w,h=a.shape[1]//3,a.shape[0]//2;return [q[r*h:r*h+h,c*w:c*w+w] for r in(0,1) for c in range(3)]
Q=den(D+'T1_don_a.png')
# mỗi khung: (vòng nhỏ: x0,x1, tâm x,y, cao gốc), (vòng lớn: x0,x1, tâm x,y, cao gốc)
KH=[(None,(100,320,205,210,150)),((40,172,120,212,178),(172,416,248,210,250)),((20,166,109,212,212),(166,416,253,214,300)),((20,166,105,208,205),(170,416,258,208,300)),((40,172,120,208,205),(172,416,262,208,290))]
NHO,LON=46,84   # chiều cao trên sprite (người cao ~203)
def lop(j,k,cao):
  x0,x1,cx,cy,g=KH[j][k];q=Q[j].copy();x=np.arange(416);q*=(np.clip((x-x0)/8,0,1)*np.clip((x1-x)/8,0,1))[None,:,None];z=g/cao;return thu(q,z),cx/z,cy/z
def ve(m,j,nho=NHO,lon=LON):
  W,H=440,256;n=Image.new('RGBA',(W,H));n.paste(m,(0,0));P_=np.array(n)[...,3]>128;tx,ty=mui(m);sau=Image.new('RGBA',(W,H));tr=sau.copy()
  def dat(L,cx,cy,X,Y,truoc):
    l=Image.new('RGBA',(W,H));l.paste(L,(round(X-cx),round(Y-cy)));a=np.array(l);k=np.zeros((H,W),bool);k[:,:round(X)]=1   # nửa trái vòng: trước tay
    if truoc is not None:k[:,round(truoc):]=1
    b=a.copy();b[k]=0;t=a.copy();t[~k]=0;sau.alpha_composite(Image.fromarray(b));tr.alpha_composite(Image.fromarray(t))
  X2=tx-12;L,cx,cy=lop(j,1,lon*(.62 if j==0 else .92 if j==1 else 1));dat(L,cx,cy,X2,ty,tx-2)
  if KH[j][0]:
    X1=tx-48;Y1=ty+3;L,cx,cy=lop(j,0,nho*(.92 if j==1 else 1));dat(L,cx,cy,X1,Y1,None)
  c=Image.new('RGBA',(W,H));c.alpha_composite(sau);c.alpha_composite(n);c.alpha_composite(tr);return c
if __name__=='__main__':
  st=R('B3_dung.png',3.52);a=R('C1_dam_xa.png',3.76);F=[ve(a[1],j) for j in range(5)]
  bg=Image.open('game/assets/map/htnd/htnd_bg.webp').convert('RGBA').crop((560,520,1000,776))
  def nen(c):q=bg.copy();q.alpha_composite(c if c.width==440 else (lambda w:(w.paste(c,(0,0)),w)[1])(Image.new('RGBA',(440,256))));return q.convert('RGB').resize((1100,640),3)
  o=Image.new('RGB',(1980,790))
  for i in range(5):o.paste(nen(F[i]).resize((655,381)),(i%3*662,i//3*395))
  o.save(S+'ref.png')
  O=[(nen(st[0]),14),(nen(a[0]),7),(nen(a[1]),1)]+[(nen(F[j]),t) for j,t in enumerate((2,3,5,4,4))]+[(nen(a[0]),4),(nen(st[0]),12)];k=0
  for lan in(1,1,1,5):
    for w,n in O:
      for _ in range(n*lan):w.save(S+'vm_%03d.png'%k,compress_level=1);k+=1
