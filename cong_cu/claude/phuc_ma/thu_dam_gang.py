"""Ráp thử combo hai cú đấm có găng: python3 thu_dam_gang.py <thư mục ra>. Chỉ để xem, chưa phải bản vào game."""
import sys,numpy as np
sys.path.insert(0,'cong_cu/claude/phuc_ma')
src=open('cong_cu/claude/phuc_ma/khung_chatgpt.py').read();src=src[:src.index("c=[thu(")].replace("N=I+'chatgpt_30_12/'","N=I+'bo_gang/'").replace('__file__',"'cong_cu/claude/phuc_ma/x.py'");exec(src)
from dong_mau import tk5,keo5
S=sys.argv[1]+'/';G=tk5(np.array(thu(key('../master/MASTER_GANG.png')[0].astype('float32'),3.754)),77)
def R(f,z):
  r=[]
  for q in key(f):
    m=thu(q.astype('float32'),z);a=np.array(m)[...,3]>128;x=np.where(a[-9:].any(0))[0][0]
    m=Image.fromarray(keo5(np.array(m),G,round(m.height*.38)));o=Image.new('RGBA',(400,256));o.paste(m,(104-x,242-m.height),m);r.append(o)
  return r
if __name__=='__main__':
  st=R('B3_dung.png',3.52);a=R('C1_dam_xa.png',3.76);d=R('C2_dam_gan.png',3.66)
  seq=[(st[0],14),(a[0],7),(a[1],10),(d[0],7),(d[1],13),(d[0],5),(st[0],8),(st[1],12)]   # khung 1/60 s
  k=0
  for lan in (1,1,3):
    for m,n in seq:
      w=Image.new('RGBA',(840,540),(70,62,66,255));w.alpha_composite(m.resize((800,512),3),(20,14));w=w.convert('RGB')
      for _ in range(n*lan):w.save(S+'dg_%03d.png'%k,compress_level=1);k+=1
  s=Image.new('RGBA',(2000,256),(70,62,66,255))
  for i,m in enumerate([st[0]]+a+d):s.alpha_composite(m,(i*400,0))
  s.save(S+'ref.png');print(k)
