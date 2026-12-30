"""Ráp thử đòn A: vòng khí ôm cánh tay (nửa vòng khuất nằm SAU tay): python3 thu_don_a.py <thư mục ra>"""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_dam_vfx import *
def mui(m):
  p=np.array(m)[...,3]>128;x=np.where(p[90:150].any(0))[0].max();y=np.where(p[:,x-6])[0];return x,(y.min()+y.max())/2
s=.42;V,(gx,gy)=luoi('nguon/phuc_ma_v8/vfx_gemini/A_vong_khi.png',(238,210),s)
def ve(m,j):   # j: khung VFX 0..4
  c=Image.new('RGBA',(400,256));x,y=mui(m);v=V[j];X,Y=round(x-gx),max(0,round(y-gy));k=np.zeros((v.height,v.width),bool)
  for a,b in((136,166),(219,250)):k[:,round(a*s):round(b*s)]=1
  k[round(150*s):round(275*s),round(236*s):]=0
  if j==0:k[:]=0
  if j in(4,):k[:]=0
  A=np.array(v);sau=A.copy();sau[~k]=0;tr=A.copy();tr[k]=0
  c.alpha_composite(Image.fromarray(sau),(X,Y));c.alpha_composite(m);c.alpha_composite(Image.fromarray(tr),(X,Y));return c
if __name__=='__main__':
  st=R('B3_dung.png',3.52);a=R('C1_dam_xa.png',3.76);T=[2,3,5,4,4];k=0;ref=[]
  nen=lambda c:(lambda w:(w.alpha_composite(c),w.resize((1000,640),3).convert('RGB'))[1])(Image.new('RGBA',(400,256),(70,62,66,255)))
  O=[(nen(st[0]),14),(nen(a[0]),7),(nen(a[1]),1)]+[(nen(ve(a[1],j)),T[j]) for j in range(5)]+[(nen(a[0]),4),(nen(st[0]),12)]
  for lan in(1,1,1,5):
    for w,n in O:
      for _ in range(n*lan):w.save(S+'da_%03d.png'%k,compress_level=1);k+=1
  o=Image.new('RGB',(2000,680))
  for i in range(5):o.paste(O[3+i][0].resize((660,422)).crop((60,60,660,400)),(i%3*666,i//3*340))
  o.save(S+'ref.png');print(k)
