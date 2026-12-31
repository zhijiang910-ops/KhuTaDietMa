"""Bộ 13 icon Phục Ma -> game/assets/ui/quyen/*.webp 256². 9 icon (3x3 ô 418, hình vẽ sẵn trong vòng tròn): nút trong trận cắt tròn, thấy ~86% bề ngang, nên chừa mép cho vòng tròn vừa khít nút. Hổ Khiếu là nội tại, không có nút, nên cắt sát như 4 nội tại kia. Không đổi hình, không đổi màu."""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_9_gpt_v3.png').convert('RGB');assert i.size==(1254,1254)
V4=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_9_gpt_v4.png').convert('RGB')
for k in(0,1,3,5,8):b=(k%3*418,k//3*418,k%3*418+418,k//3*418+418);i.paste(V4.crop(b),b[:2])# 02/01 so 3 bộ ở cỡ nút thật: ABC, Q, C, X, Hổ Khiếu lấy bộ v4; C2 và V giữ v3
i.paste(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_9_gpt_v2.png').convert('RGB').crop((0,0,418,418)),(836,0))# F: nắm đấm lửa lao tới của bộ v2 (chủ game đổi, để hổ riêng cho Lướt)
for k,t in enumerate(['qc_basic','qc_q','qc_f','tc_c','tc_c2','tc_x','tc_ic_bell2','qc_dash','tc_auto']):
  c=i.crop((k%3*418,k//3*418,k%3*418+418,k//3*418+418));L=np.array(c).max(2).astype(int);ys,xs=np.nonzero(L>60);b=[np.quantile(xs,.001),np.quantile(xs,.999),np.quantile(ys,.001),np.quantile(ys,.999)];d=max(b[1]-b[0],b[3]-b[2]);s=d+6 if t=='tc_auto' else d/.9;x,y=(b[0]+b[1]-s)/2,(b[2]+b[3]-s)/2
  o=Image.new('RGB',(round(s),)*2);o.paste(c,(round(-x),round(-y)));o=o.resize((256,256),Image.LANCZOS);F=R+f'game/assets/ui/quyen/{t}.webp';o.save(F,quality=93,method=6);print(t,'hình',[round(q) for q in b],'ô cắt',round(s),os.path.getsize(F)//1024,'KB')
"""4 nội tại bản 2 (2x2 ô 627), hình vẽ sẵn trong khung tròn: cắt vuông ôm sát vòng tròn đó"""
i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_4_noi_tai_gpt_v2.png').convert('RGB');assert i.size==(1254,1254)
i3=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_4_noi_tai_gpt_v3.png').convert('RGB')
for k in(1,2,3):b=(k%2*627,k//2*627,k%2*627+627,k//2*627+627);i.paste(i3.crop(b),b[:2])# Thấu Giáp, Hổ Trảo, Xả Thân (trái tim) lấy bộ v3; Bách Bát giữ v2 cho cùng chữ khắc với icon Q
for k,t in enumerate(['tc_pas3','tc_pas_iron_body','tc_pas4','tc_pas5']):
  c=i.crop((k%2*627,k//2*627,k%2*627+627,k//2*627+627));L=np.array(c).max(2).astype(int);ys,xs=np.nonzero(L>60);b=[np.quantile(xs,.001),np.quantile(xs,.999),np.quantile(ys,.001),np.quantile(ys,.999)];s=max(b[1]-b[0],b[3]-b[2])+8;x,y=(b[0]+b[1]-s)/2,(b[2]+b[3]-s)/2
  o=Image.new('RGB',(round(s),)*2);o.paste(c,(round(-x),round(-y)));o=o.resize((256,256),Image.LANCZOS);F=R+f'game/assets/ui/quyen/{t}.webp';o.save(F,quality=93,method=6);print(t,'ô cắt',round(s),os.path.getsize(F)//1024,'KB')
"""Lướt bản 2: 4 phương án (2x2 ô 627, vẽ sẵn trong vòng tròn), PA = số đang dùng (1 hổ vồ, 2 hạt châu, 3 luồng lửa, 4 ba sóng lửa). Nút Lướt hiện gần trọn ảnh nên cắt sát vòng tròn"""
PA=1
def luot(k):
  i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_LUOT_4_phuong_an_gpt_v2.png').convert('RGB');c=i.crop((k%2*627,k//2*627,k%2*627+627,k//2*627+627));L=np.array(c).max(2);ys,xs=np.nonzero(L>60);q=lambda v:(np.quantile(v,.001),np.quantile(v,.999));a,b=q(xs);u,v=q(ys);s=max(b-a,v-u)*1.03
  o=Image.new('RGB',(round(s),)*2);o.paste(c,(round(s/2-(a+b)/2),round(s/2-(u+v)/2)));return o.resize((256,256),Image.LANCZOS)
luot(PA-1).save(R+'game/assets/ui/quyen/qc_dash.webp',quality=93,method=6);print('qc_dash phương án',PA)
