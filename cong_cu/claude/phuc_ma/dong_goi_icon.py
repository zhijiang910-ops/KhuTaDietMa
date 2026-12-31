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
"""4 nội tại bản 2 (2x2 ô 627), hình vẽ sẵn trong khung tròn: cắt vuông ôm sát vòng tròn đó"""
i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_4_noi_tai_gpt_v2.png').convert('RGB');assert i.size==(1254,1254)
for k,t in enumerate(['tc_pas3','tc_pas_iron_body','tc_pas4','tc_pas5']):
  c=i.crop((k%2*627,k//2*627,k%2*627+627,k//2*627+627));L=np.array(c).max(2).astype(int);ys,xs=np.nonzero(L>60);b=[np.quantile(xs,.001),np.quantile(xs,.999),np.quantile(ys,.001),np.quantile(ys,.999)];s=max(b[1]-b[0],b[3]-b[2])+8;x,y=(b[0]+b[1]-s)/2,(b[2]+b[3]-s)/2
  o=Image.new('RGB',(round(s),)*2);o.paste(c,(round(-x),round(-y)));o=o.resize((256,256),Image.LANCZOS);F=R+f'game/assets/ui/quyen/{t}.webp';o.save(F,quality=93,method=6);print(t,'ô cắt',round(s),os.path.getsize(F)//1024,'KB')
