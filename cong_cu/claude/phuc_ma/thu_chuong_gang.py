"""Ráp thử chưởng (chiêu X): python3 thu_chuong_gang.py <thư mục ra>. Chỉ để xem."""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_dam_gang import *
if __name__=='__main__':
  st=R('B3_dung.png',3.52);x=R('C5_chuong.png',3.72)
  seq=[(st[0],16),(x[0],22),(x[1],34),(st[0],10),(st[1],10)];k=0   # giơ tay giữ lâu, đè xuống tức thì, giữ
  for lan in(1,1,3):
    for m,n in seq:
      for i in range(n):
        dy=-3 if m is x[0] and i>5 else (3 if m is x[1] and i<3 else 0)
        w=Image.new('RGBA',(400,262),(70,62,66,255));w.alpha_composite(m,(0,max(0,dy+3)));w=w.resize((800,524),3).convert('RGB')
        for _ in range(lan):w.save(S+'cx_%03d.png'%k,compress_level=1);k+=1
  s=Image.new('RGBA',(1200,256),(70,62,66,255))
  for i,m in enumerate([st[0]]+x):s.alpha_composite(m,(i*400,0))
  s.save(S+'ref.png');print(k)
