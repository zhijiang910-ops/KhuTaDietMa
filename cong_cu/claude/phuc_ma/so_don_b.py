"""So đòn B: Gemini và ChatGPT trên cùng cú đấm, cùng map: python3 so_don_b.py <ra>"""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_vfx_b import *
from so_don_a import ImageDraw,ImageFont,subprocess
QG=den(D+'T2_don_b_gpt.png');zg=1/.40;KG=[(416,250),(416,252),(436,255),(430,248),(430,248),(430,248)]
b=np.array(Image.open(D+'T2_don_b_tan.png').convert('RGB'))[:,576:1152].astype('float32')/255;mx=np.clip((b.max(2)-.03)/.97,0,1);al=np.clip(mx*2,0,1);TAN=np.dstack([np.clip(b/np.maximum(al,.02)[...,None],0,1)*al[...,None],al])
def ghep(m,q,gx,gy,z):
  W,H=440,256;n=Image.new('RGBA',(W,H));n.paste(m,(0,0));tx,ty=mui(m);l=Image.new('RGBA',(W+200,H+200));l.paste(thu(q,z),(100+round(tx-gx/z),100+round(ty-gy/z)));l=l.crop((100,100,100+W,100+H))
  a=np.array(l).astype(float);k=np.clip((np.arange(W)-(tx-5))/6,0,1)[None];t=a.copy();t[...,3]*=k;c=Image.fromarray(a.astype('uint8'));c.alpha_composite(n);c.alpha_composite(Image.fromarray(t.astype('uint8')));return c
if __name__=='__main__':
  m=R('C2_dam_gan.png',3.76)[1];bg=Image.open('game/assets/map/htnd/htnd_bg.webp').convert('RGBA').crop((560,520,1000,776));ft=ImageFont.truetype(subprocess.run(['fc-match','-f','%{file}','sans:bold'],capture_output=True,text=True).stdout,24)
  A=[ghep(m,QB[1],278,212,1/.42),ghep(m,QB[2],284,212,1/.42),ghep(m,TAN,400,288,576/(416*.42)),None]
  B=[ghep(m,np.clip(QG[j]*(1.35 if j>2 else 1.1),0,1),*KG[j],zg) for j in range(1,5)]
  o=Image.new('RGB',(2000,760),(25,25,25));d=ImageDraw.Draw(o)
  for r,(t,L) in enumerate((('GEMINI (chỉ có 3 khung dùng được)',A),('CHATGPT',B))):
    for i,c in enumerate(L):
      if c is None:continue
      q=bg.copy();q.alpha_composite(c);o.paste(q.convert('RGB').crop((75,25,370,232)).resize((496,348),3),(i*500,r*380+30))
    d.text((8,r*380+1),t,fill='white',font=ft)
  o.save(S+'sob.png')
