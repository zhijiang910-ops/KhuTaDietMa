import sys,numpy as np
sys.path.insert(0,'cong_cu/claude/phuc_ma')
src=open('cong_cu/claude/phuc_ma/khung_chatgpt.py').read();src=src[:src.index("c=[thu(")].replace("N=I+'chatgpt_30_12/'","N=I+'bo_gang/'").replace('__file__',"'cong_cu/claude/phuc_ma/x.py'");exec(src)
from dong_mau import tk,keo
S=sys.argv[1]+'/';G=tk(np.array(o('idle_4x1.png',0)))
def sau(m):
  a=np.array(m)[...,3]>128;y=np.where(a.any(1))[0].max();x=np.where(a[y-8:y+1].any(0))[0];c=np.where(np.diff(x)>4)[0];return x[0]
def R(f,z):
  r=[]
  for q in key(f):
    m=thu(q.astype('float32'),z);r.append(Image.fromarray(keo(np.array(dat(m,104-sau(m))),G,gang=True)))
  return r
st=R('B3_dung.png',3.52);d=R('B5_dam_gan.png',2.95);a=R('B4_dam_xa.png',2.95);a[1]=R('B4_dam_xa_dang2.png',2.95)[0]
# nhip: lay da lau, dam nhanh, khung lai, thu cham (khung 1/60 s)
seq=[(st[0],12),(a[0],6),(a[1],8),(a[2],5),(d[0],6),(d[1],10),(d[2],7),(st[0],10),(st[1],10)]
k=0
for _ in range(3):
  for m,n in seq:
    w=Image.new('RGBA',(800,520),(70,62,66,255));w.alpha_composite(m.resize((640,512),3),(20,4));w=w.convert('RGB')
    for _i in range(n):w.save(S+'dg_%03d.png'%k);k+=1
s=Image.new('RGBA',(1280,256),(70,62,66,255))
for i,m in enumerate(a+[d[1]]):s.alpha_composite(m,(i*320,0))
s.save(S+'ref.png')
