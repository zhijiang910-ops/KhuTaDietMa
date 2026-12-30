import sys,numpy as np
sys.path.insert(0,'cong_cu/claude/phuc_ma')
src=open('cong_cu/claude/phuc_ma/khung_chatgpt.py').read();src=src[:src.index("c=[thu(")].replace("N=I+'chatgpt_30_12/'","N=I+'bo_gang/'").replace('__file__',"'cong_cu/claude/phuc_ma/x.py'");exec(src)
from dong_mau import tk,tk5,keo5
S=sys.argv[1]+'/';f=lambda c:(c[...,:3]*(c[...,3:]/255.)+128*(1-c[...,3:]/255.)).astype('uint8')
g=np.array(o('run_4x1.png',0));T=f(g)[55:122,150:212];G=tk5(np.array(thu(key('../master/MASTER_GANG.png')[0].astype('float32'),3.754)),77)
L=key('C3_chay_a.png')+key('C4_chay_b.png');O=[]
def dau(q,zs):
  r=[]
  for z in zs:
    I=cv2.copyMakeBorder(f(np.array(thu(q.astype('float32'),z))),20,20,40,40,cv2.BORDER_CONSTANT,value=(128,)*3);v,p=cv2.minMaxLoc(cv2.matchTemplate(I,T,cv2.TM_CCOEFF_NORMED))[1::2];r.append((v,z,p[0]-40,p[1]-20))
  return max(r)
hh=[3.0]*6
eye=[160,164,158,160,164,158]
for i,q in enumerate(L):
  z=hh[i];v,_,x,y=dau(q,[z]);m=dat(thu(q.astype('float32'),z),eye[i]-x-8);n=Image.fromarray(keo5(np.array(m),G,118));O.append(n);print(i+1,round(v,3),'cao',thu(q.astype('float32'),z).height,'x',eye[i]-x-8)
s=Image.new('RGBA',(1920,512),(70,62,66,255))
for i,n in enumerate(O):s.alpha_composite(n,(i*320,0))
for i in range(6):s.alpha_composite(o('run_6x1.png',i),(i*320,256))
s.save(S+'ref.png')
for r in range(72):
  w=Image.new('RGBA',(640,520),(70,62,66,255));w.alpha_composite(O[(r//5)%6].resize((640,512),3),(0,4));w.convert('RGB').save(S+'cg_%03d.png'%r)
