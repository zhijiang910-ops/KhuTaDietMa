"""Ráp thử: nhân vật art mới + VFX A/B/C art bản cũ đã gỡ tay giáp vẽ sẵn: python3 thu_vfx_cu.py <ra>. Ảnh gốc trong game không bị sửa."""
import sys
sys.path.insert(0,'cong_cu/claude/phuc_ma')
from thu_don_a import mui
from thu_dam_gang import *
from PIL import ImageDraw,ImageFilter
D='game/assets/vfx/'
def doc(n):return Image.open(D+n+'.webp').convert('RGBA')
def mat(size,poly,mem=1.2):
  m=Image.new('L',size,0);ImageDraw.Draw(m).polygon(poly,fill=255);return np.array(m.filter(ImageFilter.GaussianBlur(mem)))/255.
def don_a():
  m=doc('tc_hpk_a_shock');a=np.array(m).astype(float);k=mat(m.size,[(48,96),(60,90),(110,92),(148,104),(205,104),(219,116),(222,140),(217,163),(200,163),(163,154),(150,152),(100,166),(66,166),(52,150)])
  a[...,3]*=1-k;g=a.copy()
  for tam,ban,cao,x0,x1,y0,y1 in((168,17,69,140,167,101,157),(216,14,87,196,210,101,166)):   # nối lại nửa vòng phía trước bị tay cũ che
    cy=132
    for y in range(y0,y1):
      yy=y0-4-((y-y0)%12) if y<cy else y1+4+((y1-y)%12)
      f=lambda t:tam-ban*max(0,1-((t-cy)/cao)**2)**.5
      dx=round(f(y)-f(yy))
      for x in range(x0,x1):
        if 0<=x-dx<a.shape[1]:
          s=a[yy,x-dx]
          if s[3]>g[y,x,3] and s[0]>120:g[y,x]=s
  return Image.fromarray(g.clip(0,255).astype('uint8'))
def don_b():
  m=doc('tc_hpk_b_arc');a=np.array(m);k=mat(m.size,[(150,122),(176,113),(200,120),(236,122),(278,122),(294,134),(296,156),(284,174),(262,172),(246,163),(212,170),(196,178),(180,182),(160,166)],.8)
  bg=(k>.3).astype('uint8')*255;rgb=cv2.inpaint(a[...,:3][...,::-1].copy(),bg,9,cv2.INPAINT_TELEA)[...,::-1];a=a.copy();a[...,:3]=rgb;return Image.fromarray(a)
def pt(m,s):return m.resize((max(1,round(m.width*s)),max(1,round(m.height*s))),1)
def lop(v,ax,ay,s,x,y,al,W=440,H=256):
  q=pt(v,s);L=Image.new('RGBA',(W+200,H+200));L.paste(q,(100+round(x-ax*s),100+round(y-ay*s)));L=np.array(L.crop((100,100,100+W,100+H))).astype(float);L[...,3]*=al;return Image.fromarray(L.astype('uint8'))
def canh(m,v,ax,ay,s,p,truoc,dich):   # p 0..1: bung nhanh rồi mờ, như game cũ
  c=Image.new('RGBA',(440,256));x,y=mui(m) if not dich else dich;k=s*(.80+.24*min(1,p*4)+.04*p);al=1 if p<.6 else max(0,1-(p-.6)/.4)
  L=lop(v,ax,ay,k,x+6*p,y,al);n=Image.new('RGBA',(440,256));n.paste(m,(0,0))
  if truoc is None:c.alpha_composite(L);c.alpha_composite(n);return c
  a=np.array(L);f=np.zeros(a.shape[:2],bool)
  for b0,b1 in truoc:f[:,round(x+(b0-ax)*k):round(x+(b1-ax)*k)]=1
  s_=a.copy();s_[f]=0;t=a.copy();t[~f]=0;c.alpha_composite(Image.fromarray(s_));c.alpha_composite(n);c.alpha_composite(Image.fromarray(t));return c
if __name__=='__main__':
  st=R('B3_dung.png',3.52);a=R('C1_dam_xa.png',3.76);d=R('C2_dam_gan.png',3.66);q=R('B6_da.png',3.50)
  A,B,C=don_a(),don_b(),doc('tc_hpk_c_sweep');A.save(S+'A.png');B.save(S+'B.png')
  nen=lambda c:(lambda w:(w.paste(c,(0,8),c),w.resize((1100,675),3).convert('RGB'))[1])(Image.new('RGBA',(440,270),(70,62,66,255)))
  FA=lambda p:canh(a[1],A,222,132,.74,p,[(140,168),(195,212),(219,300)],None)
  FB=lambda p:canh(d[1],B,297,146,.80,p,None,None)
  p_=np.array(q[1])[...,3]>128;fx=np.where(p_[:200].any(0))[0].max();FC=lambda p:canh(q[1],C,250,185,.78,p,None,(fx-14,150))
  n=lambda c,k:[(nen(c),k)]
  O=n(st[0],14)+n(a[0],7)+[(nen(FA(i/15)),1) for i in range(15)]+n(d[0],8)+[(nen(FB(i/18)),1) for i in range(18)]+n(q[0],8)+[(nen(FC(i/24)),1) for i in range(24)]+n(q[2],6)+n(st[0],10)+n(st[1],12)
  k=0
  for lan in(1,1,1,4):
    for w,t in O:
      for _ in range(t*lan):w.save(S+'vc_%03d.png'%k,compress_level=1);k+=1
  o=Image.new('RGB',(2100,430))
  for i,c in enumerate((FA(.35),FB(.35),FC(.35))):o.paste(nen(c).resize((690,424)),(i*700,3))
  o.save(S+'ref.png');print(k)
