"""So đòn C (hổ): Gemini và ChatGPT trên cùng cú đá, cùng map: python3 so_don_c.py <ra>"""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from so_don_b import *
QG3=den(D+'T3_don_c2_gpt.png');KG3=[(192,258),(180,260),(140,259),(140,256),(140,256),(140,256)];zc=1/.355   # gốc = mũi bàn chân, nằm trong bờm
def tong(q,k):   # kéo tông hổ về đòn A, B: bớt đỏ thẫm, nhạt phần bờm mờ, lõi nóng trắng vàng
  A=q[...,3];C=q[...,:3]/np.maximum(A,.02)[...,None];r,g,b=C[...,0],C[...,1],C[...,2];n=np.clip((g-.42)/.45,0,1)
  C=np.clip(np.dstack([r*1.07,g*1.10+.055*r+.08*n,b+.085*r+.30*n*n]),0,1);t=np.clip((A-.10)/.62,0,1);A=np.clip(A*(.52+.48*t*t*(3-2*t))*k,0,1);return np.dstack([C*A[...,None],A])
if __name__=='__main__':
  import so_don_b as SB
  m=R('C8_da.png',3.36)[1];p=np.array(m)[...,3]>128;tx=int(np.where(p[100:170].any(0))[0].max())-10;SB.mui=lambda _:(tx,141);bg=Image.open('game/assets/map/htnd/htnd_bg.webp').convert('RGBA').crop((560,520,1000,776));ft=ImageFont.truetype(subprocess.run(['fc-match','-f','%{file}','sans:bold'],capture_output=True,text=True).stdout,24)
  E=den(D+'T3_don_c_gemini.png');A=[SB.ghep(m,E[j],150,215,1/.47) for j in range(1,5)];B=[SB.ghep(m,np.clip(QG3[j]*(1.35 if j>2 else 1.1),0,1),*KG3[j],zc) for j in range(1,5)]
  o=Image.new('RGB',(2000,760),(25,25,25));d=ImageDraw.Draw(o)
  for r,(t,L) in enumerate((('GEMINI',A),('CHATGPT',B))):
    for i,c in enumerate(L):q=bg.copy();q.alpha_composite(c);o.paste(q.convert('RGB').crop((75,15,415,253)).resize((496,347),3),(i*500,r*380+30))
    d.text((8,r*380+1),t,fill='white',font=ft)
  o.save(S+'soc.png')
