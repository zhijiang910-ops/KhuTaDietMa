"""Ráp thử đòn B tả thực (T2_don_b): lửa SAU nhân vật, chớp nổ TRƯỚC nắm đấm: python3 thu_vfx_b.py <ra>"""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_vfx_moi import *
QB=den(D+'T2_don_b.png');GX=[284,278,284,284,280];GY=[212,212,212,212,212];z=1/.42
def veb(m,j):
  W,H=440,256;n=Image.new('RGBA',(W,H));n.paste(m,(0,0));tx,ty=mui(m);l=Image.new('RGBA',(W,H));l.paste(thu(QB[j],z),(round(tx-GX[j]/z),round(ty-GY[j]/z)))
  a=np.array(l).astype(float);x=np.arange(W);k=np.clip((x-(tx-5))/6,0,1)[None,:]
  t=a.copy();t[...,3]*=k;c=Image.fromarray(a.astype('uint8'));c.alpha_composite(n);c.alpha_composite(Image.fromarray(t.astype('uint8')));return c
if __name__=='__main__':
  m=R('C2_dam_gan.png',3.66)[1];bg=Image.open('game/assets/map/htnd/htnd_bg.webp').convert('RGBA').crop((560,520,1000,776));o=Image.new('RGB',(1980,790))
  for i in range(5):
    q=bg.copy();q.alpha_composite(veb(m,i));o.paste(q.convert('RGB').resize((655,381),3),(i%3*662,i//3*395))
  o.save(S+'ref.png')
