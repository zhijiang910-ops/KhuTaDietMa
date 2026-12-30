"""Ráp combo A + B có VFX: python3 thu_combo_ab.py <ra>"""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
import thu_don_a as A,thu_don_b as B
from thu_don_a import *
def nen(c):
  w=Image.new('RGBA',(440,270),(70,62,66,255));w.alpha_composite(c,(0,8));return w.resize((1100,675),3).convert('RGB')
st=R('B3_dung.png',3.52);a=R('C1_dam_xa.png',3.76);d=R('C2_dam_gan.png',3.66)
rong=lambda c:(lambda w:(w.paste(c,(0,0)),w)[1])(Image.new('RGBA',(440,256)))
O=[(st[0],14),(a[0],7),(a[1],1)]+[(A.ve(a[1],j),n) for j,n in enumerate((2,3,5,3))]+[(d[0],8),(d[1],1)]+[(B.ve(d[1],j),n) for j,n in enumerate((2,3,6,4,4))]+[(d[0],5),(st[0],8),(st[1],12)]
O=[(nen(c),n) for c,n in O];k=0;S=sys.argv[1]+'/'
for lan in(1,1,1,4):
  for w,n in O:
    for _ in range(n*lan):w.save(S+'ab_%03d.png'%k,compress_level=1);k+=1
