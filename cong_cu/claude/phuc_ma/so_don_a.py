"""So đòn A: Gemini và ChatGPT trên cùng cú đấm, cùng map: python3 so_don_a.py <ra>"""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_vfx_moi import *
from PIL import ImageDraw,ImageFont;import subprocess
QG=den(D+'T1_don_a_gpt.png');z=1/.30
# (gốc x = đầu nắm đấm, gốc y, tâm vòng nhỏ x, tâm vòng lớn x)
KG=[(345,265,190,342),(340,265,165,322),(332,265,138,316),(350,253,158,346),(350,253,155,346),(350,253,155,346)]
def veg(m,j):
  W,H=440,256;n=Image.new('RGBA',(W,H));n.paste(m,(0,0));tx,ty=mui(m);gx,gy,n1,n2=KG[j];X=tx-gx/z;l=Image.new('RGBA',(W,H));q=np.clip(QG[j]*(1.3 if j>2 else 1),0,1);l.paste(thu(q,z),(round(X),round(ty-gy/z)))
  a=np.array(l).astype(float);x=np.arange(W);g=lambda c:np.clip((c-x)/2+.5,0,1);giua=(X+(n1+n2)/2/z)
  k=np.where(x<giua,g(X+n1/z),g(X+n2/z));k=np.maximum(k,np.clip((x-(tx-3))/3,0,1))   # nửa trái mỗi vòng và chớp: trước tay
  k=np.where((x>X+(n1+40)/z)&(x<X+(n2-52)/z),0,k)   # sợi lửa nối hai vòng: sau tay
  t=a.copy();t[...,3]*=k[None];b=a.copy();b[...,3]*=1-k[None];c=Image.fromarray(b.astype('uint8'));c.alpha_composite(n);c.alpha_composite(Image.fromarray(t.astype('uint8')));return c
if __name__=='__main__':
  m=R('C1_dam_xa.png',3.78)[1];bg=Image.open('game/assets/map/htnd/htnd_bg.webp').convert('RGBA').crop((560,520,1000,776));ft=ImageFont.truetype(subprocess.run(['fc-match','-f','%{file}','sans:bold'],capture_output=True,text=True).stdout,24)
  o=Image.new('RGB',(2000,760),(25,25,25));d=ImageDraw.Draw(o)
  for r,(t,L) in enumerate((('GEMINI',[ve(m,j) for j in range(1,5)]),('CHATGPT',[veg(m,j) for j in range(1,5)]))):
    for i,c in enumerate(L):
      q=bg.copy();q.alpha_composite(c);o.paste(q.convert('RGB').crop((95,35,365,225)).resize((496,349),3),(i*500,r*380+30))
    d.text((8,r*380+1),t,fill='white',font=ft)
  o.save(S+'so.png')
