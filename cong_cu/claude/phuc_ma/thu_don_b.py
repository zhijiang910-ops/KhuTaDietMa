"""Ráp thử đòn B: đấm lửa. Khung 1-3 của B_dam_lua (lửa SAU găng, găng nằm vào khoảng trống), khung tan 4-5 lấy của V1_trung_don: python3 thu_don_b.py <ra>"""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_don_a import *
s=.46;G='nguon/phuc_ma_v8/vfx_gemini/';B,_=luoi(G+'B_dam_lua.png',(0,0),s);N,_=luoi(G+'V1_trung_don.png',(0,0),s)
a_=np.array(B[1]);a_[:,round(385*s):]=0;B[1]=Image.fromarray(a_)   # đuôi lửa khung 3 lấn sang ô 2
k_=.9;B[2]=B[2].resize((round(B[2].width*k_),round(B[2].height*k_)),1)
K=[(B[0],250,212),(B[1],240,212),(B[2],243*k_,208*k_),(N[3],165,210),(N[4],165,210)]
def ve(m,j):
  c=Image.new('RGBA',(400,256));x,y=mui(m);v,gx,gy=K[j];X,Y=round(x-gx*s),round(y-gy*s);L=Image.new('RGBA',(400,256));L.paste(v,(X,Y),v)
  if j<3:c.alpha_composite(L);c.alpha_composite(m)
  else:c.alpha_composite(m);c.alpha_composite(L)
  return c
if __name__=='__main__':
  st=R('B3_dung.png',3.52);d=R('C2_dam_gan.png',3.66);T=[2,3,6,4,4];k=0
  nen=lambda c:(lambda w:(w.alpha_composite(c),w.resize((1000,640),3).convert('RGB'))[1])(Image.new('RGBA',(400,256),(70,62,66,255)))
  O=[(nen(st[0]),14),(nen(d[0]),8),(nen(d[1]),1)]+[(nen(ve(d[1],j)),T[j]) for j in range(5)]+[(nen(d[0]),5),(nen(st[0]),12)]
  for lan in(1,1,1,5):
    for w,n in O:
      for _ in range(n*lan):w.save(S+'db_%03d.png'%k,compress_level=1);k+=1
  o=Image.new('RGB',(2000,680))
  for i in range(5):o.paste(O[3+i][0].resize((660,422)).crop((60,60,660,400)),(i%3*666,i//3*340))
  o.save(S+'ref.png')
