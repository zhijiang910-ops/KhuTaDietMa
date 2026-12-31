"""Bộ 9 icon Phục Ma (3x3, nền đen) -> game/assets/ui/quyen/*.webp 256². Nút trong trận cắt tròn (thấy ~86% bề ngang) nên mỗi hình được đặt giữa và phóng đều cho lọt vòng tròn. Không đổi hình, không đổi màu."""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_9_gpt_v2.png').convert('RGB');assert i.size==(1254,1254)
T=['qc_basic','qc_q','qc_f','tc_c','tc_c2','tc_x','tc_ic_bell2','qc_dash','tc_auto']
for k,t in enumerate(T):
  c=i.crop((k%3*418,k//3*418,k%3*418+418,k//3*418+418));L=np.array(c).max(2).astype(int);ys,xs=np.nonzero(L>120);w=L[ys,xs]
  P=np.c_[xs,ys].astype(float);m=(P.min(0)+P.max(0))/2
  for _ in range(300):
    d=np.hypot(*(P-m).T);r=np.quantile(d,.985);f=P[d>=r].mean(0);m+=(f-m)*.02
  r=np.quantile(np.hypot(*(P-m).T),.985);s=max(r*2/.86,380);x,y=m-s/2;o=Image.new('RGB',(round(s),)*2);o.paste(c,(round(-x),round(-y)))
  e=[L[0].max(),L[-1].max(),L[:,0].max(),L[:,-1].max()];o=o.resize((256,256),Image.LANCZOS);F=R+f'game/assets/ui/quyen/{t}.webp';o.save(F,quality=93,method=6);print(t,'tâm',m.round(),'ô cắt',round(s),'sáng ở mép ô',e,os.path.getsize(F)//1024,'KB')
"""4 nội tại (2x2 ô 627). Ô nào lửa chạm mép ô thì mép ảnh phải trùng mép ô, không chừa nền đen, nếu không lộ vết cắt thẳng ở màn Kỹ Năng (hiện vuông)"""
i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_4_noi_tai_gpt.png').convert('RGB');assert i.size==(1254,1254)
for k,t in enumerate(['tc_pas3','tc_pas_iron_body','tc_pas4','tc_pas5']):
  c=i.crop((k%2*627,k//2*627,k%2*627+627,k//2*627+627));L=np.array(c).max(2).astype(int);ys,xs=np.nonzero(L>120);m=np.array([(xs.min()+xs.max())/2,(ys.min()+ys.max())/2]);r=np.quantile(np.hypot(xs-m[0],ys-m[1]),.985);s=max(r*2/.9,540)
  e=[L[:2].max()>40,L[-2:].max()>40,L[:,:2].max()>40,L[:,-2:].max()>40];x,y=m-s/2
  if e[2]:x=max(x,0)
  if e[3]:x=min(x,627-s)
  if e[0]:y=max(y,0)
  if e[1]:y=min(y,627-s)
  o=Image.new('RGB',(round(s),)*2);o.paste(c,(round(-x),round(-y)));o=o.resize((256,256),Image.LANCZOS);F=R+f'game/assets/ui/quyen/{t}.webp';o.save(F,quality=93,method=6);print(t,'ô cắt',round(s),'x,y',round(x),round(y),'chạm mép trên dưới trái phải',[bool(q) for q in e],os.path.getsize(F)//1024,'KB')
