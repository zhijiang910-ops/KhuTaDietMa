"""Ráp thử VFX tả thực mới nền đen (Gemini) lên map thật: python3 thu_vfx_moi.py <ra>"""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_don_a import mui
from thu_dam_gang import *
D='nguon/phuc_ma_v8/vfx_gemini/'
def den(f,s):   # nền đen: alpha = độ sáng, màu chia lại alpha; giữ lửa trong, kim loại đặc hơn
  a=np.array(Image.open(f).convert('RGB')).astype('float32')/255;m=a.max(2);m=np.clip((m-.03)/.97,0,1);A=np.clip(m*1.45,0,1);C=np.clip(a/np.maximum(A,.02)[...,None],0,1)
  q=np.dstack([C*A[...,None],A]);w,h=a.shape[1]//3,a.shape[0]//2
  return [thu(q[r*h:r*h+h,c*w:c*w+w],1/s) for r in(0,1) for c in range(3)]
s=.45;V=den(D+'T1_don_a.png',s);GX=[222,262,266,262,262];GY=[212]*3+[208]*2
TR=[[(150,200)],[(75,118),(190,228)],[(50,100),(180,226)],[(55,120),(180,225)],[(0,416)]]   # phần nằm TRƯỚC tay
def bo_vong_nho():   # đòn A chỉ giữ vòng lớn: vòng nhỏ phía sau rơi đúng vào mặt nhân vật
  for j,c in((1,168),(2,160),(3,150),(4,150)):
    q=np.array(V[j]).astype(float);q[...,3]*=np.clip((np.arange(q.shape[1])/s-c)/26,0,1);V[j]=Image.fromarray(q.astype('uint8'))
def ve(m,j):
  c=Image.new('RGBA',(440,256));n=c.copy();n.paste(m,(0,0));x,y=mui(m);L=c.copy();L.paste(V[j],(round(x-GX[j]*s),round(y-GY[j]*s)))
  a=np.array(L);k=np.zeros(a.shape[:2],bool);X=x-GX[j]*s
  for p,q in TR[j]+[(GX[j]-4,416)]*(j<4 and j>0):k[:,max(0,round(X+p*s)):round(X+q*s)]=1
  b=a.copy();b[k]=0;t=a.copy();t[~k]=0;c.alpha_composite(Image.fromarray(b));c.alpha_composite(n);c.alpha_composite(Image.fromarray(t));return c
if __name__=='__main__':
  st=R('B3_dung.png',3.52);a=R('C1_dam_xa.png',3.76)[1];bo_vong_nho();F=[ve(a,j) for j in range(5)]
  o=Image.new('RGBA',(2200,1290))
  bg=Image.open('game/assets/map/htnd/htnd_bg.webp').convert('RGBA').crop((560,520,1000,776));sg=Image.new('RGBA',(440,256),(150,146,138,255))
  for r,b in enumerate((Image.new('RGBA',(440,256),(70,62,66,255)),bg,sg)):
    for i,f in enumerate(F):
      q=b.copy();q.alpha_composite(f);o.paste(q,(i*440,r*258))
  o.crop((0,0,2200,774)).convert('RGB').save(S+'ref.png')
