"""Khuôn bộ vành nút HUD cho ChatGPT: 2x2 ô 627 (1 vành thường A, 2 vành thường B, 3 vành đại chiêu, 4 vành AUTO). Xám = kim loại, xanh lá #00FF00 = rãnh để game đổ màu phái."""
import math
from PIL import Image,ImageDraw
K=2;W=1254*K;i=Image.new('RGB',(W,W),(0,0,0));d=ImageDraw.Draw(i);KL=(150,120,78);VI=(226,196,138);X=(0,255,0);TO=(74,58,38)
def v(r,c):return [c[0]-r,c[1]-r,c[0]+r,c[1]+r]
def vanh(c,R,r,cung,bd,day):
  d.ellipse(v(R,c),fill=VI);d.ellipse(v(R-7*K,c),fill=KL);m=(R+r)/2
  for a in bd:d.arc(v(m+(day/2+5)*K,c),a-cung/2-2,a+cung/2+2,fill=TO,width=int((day+10)*K))
  for a in bd:
    d.arc(v(m+day/2*K,c),a-cung/2,a+cung/2,fill=X,width=day*K)
    for s in(-1,1):t=math.radians(a+s*cung/2);d.ellipse(v(day/2*K,(c[0]+math.cos(t)*m,c[1]+math.sin(t)*m)),fill=X)
  d.ellipse(v(r+6*K,c),fill=VI);d.ellipse(v(r,c),fill=(0,0,0))
C=[((627*(k%2)+313)*K,(627*(k//2)+313)*K) for k in range(4)]
vanh(C[0],280*K,213*K,62,(0,90,180,270),22)
vanh(C[1],280*K,213*K,98,(-90,30,150),22)
c=C[2]
for a in(0,90,180,270):
  t=math.radians(a);e=Image.new('L',i.size,0);g=ImageDraw.Draw(e);x,y=c[0]+math.cos(t)*262*K,c[1]+math.sin(t)*262*K
  p=[(x+math.cos(t)*u*K-math.sin(t)*w*K,y+math.sin(t)*u*K+math.cos(t)*w*K) for u,w in((-34,-44),(30,-30),(30,30),(-34,44))];d.polygon(p,fill=VI)
vanh(c,262*K,196*K,58,(45,135,225,315),24)
for a in(0,90,180,270):
  t=math.radians(a);x,y=c[0]+math.cos(t)*232*K,c[1]+math.sin(t)*232*K;p=[(x+math.cos(t)*u*K-math.sin(t)*w*K,y+math.sin(t)*u*K+math.cos(t)*w*K) for u,w in((-24,0),(0,-20),(24,0),(0,20))];d.polygon(p,fill=X)
vanh(C[3],280*K,232*K,360,(0,),12)
i.resize((1254,1254),Image.LANCZOS).save('nguon/phuc_ma_v8/goi_gpt/105_KHUON_VANH_NUT.png')
