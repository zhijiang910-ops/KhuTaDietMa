"""Bộ 13 icon Phục Ma -> game/assets/ui/quyen/*.webp 256². 9 icon (3x3 ô 418, hình vẽ sẵn trong vòng tròn): nút trong trận cắt tròn, thấy ~86% bề ngang, nên chừa mép cho vòng tròn vừa khít nút. Hổ Khiếu là nội tại, không có nút, nên cắt sát như 4 nội tại kia. Không đổi hình, không đổi màu."""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_9_gpt_v3.png').convert('RGB');assert i.size==(1254,1254)
V4=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_9_gpt_v4.png').convert('RGB')
for k in(0,1,2,3,5,8):b=(k%3*418,k//3*418,k%3*418+418,k//3*418+418);i.paste(V4.crop(b),b[:2])# 02/01 so 3 bộ ở cỡ nút thật: ABC, Q, C, X, Hổ Khiếu lấy bộ v4; C2 và V giữ v3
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
PA=3
def luot(k):
  i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_LUOT_4_phuong_an_gpt_v2.png').convert('RGB');c=i.crop((k%2*627,k//2*627,k%2*627+627,k//2*627+627));L=np.array(c).max(2);ys,xs=np.nonzero(L>60);q=lambda v:(np.quantile(v,.001),np.quantile(v,.999));a,b=q(xs);u,v=q(ys);s=max(b-a,v-u)*1.03
  o=Image.new('RGB',(round(s),)*2);o.paste(c,(round(s/2-(a+b)/2),round(s/2-(u+v)/2)));return o.resize((256,256),Image.LANCZOS)
luot(0).save(R+'game/assets/ui/quyen/qc_dash_ho.webp',quality=93,method=6)# hiện khi V đang bật
luot(PA-1).save(R+'game/assets/ui/quyen/qc_dash.webp',quality=93,method=6);print('qc_dash phương án',PA)
"""F Phục Hổ Liên Quyền: 4 phương án liên hoàn quyền (2x2 ô 627). PF = số đang dùng (0 = không dùng tấm này, lấy hổ gầm kèm nắm đấm ô 3 của ICON_9_gpt_v4: chủ game chê ba quyền giống Phục Ma Tam Thức; 1 ba quyền nối đuôi, 2 bão quyền, 3 hai tay thay nhau, 4 vòng quyền). Nút cắt tròn, nên lấy vòng tròn nhỏ nhất chứa đủ các nắm tay rồi chừa mép như 9 icon kia. OF = (tâm x, tâm y, đường kính) đo trên hình"""
PF=0;OF={1:(328,310,560),2:(316,305,560),3:(312,300,560),4:(314,305,585)}
def quyen(k):
  i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/ICON_F_4_phuong_an_gpt.png').convert('RGB');c=i.crop(((k-1)%2*627,(k-1)//2*627,(k-1)%2*627+627,(k-1)//2*627+627));x,y,d=OF[k];s=round(d/.9);o=Image.new('RGB',(s,s));o.paste(c,(round(s/2-x),round(s/2-y)));return o.resize((256,256),Image.LANCZOS)
if PF:quyen(PF).save(R+'game/assets/ui/quyen/qc_f.webp',quality=93,method=6)
print('qc_f phương án',PF)
"""Nội tại vẽ 4 phương án (2x2 ô 627), số = phương án đang dùng.
N3 Đoạn Nghiệp Quyền: 1 đầu lâu chẻ đôi (chủ game chọn), 2 đứt xích, 3 hồn lửa bị chém, 4 đầu lâu nứt; ghi vào tc_pas_iron_body.
N4 Niệm Châu Hồi Nguyên: 1 hạt châu nứt trào sinh khí, 2 vòng châu ôm giọt máu, 3 bàn tay, 4 tim và ba hạt; ghi vào tc_pas5"""
for F0,PD,T in(('ICON_DOAN_NGHIEP_4_phuong_an_gpt.png',1,'tc_pas_iron_body'),('ICON_HOI_NGUYEN_4_phuong_an_gpt.png',1,'tc_pas5')):
  i=Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/'+F0).convert('RGB');assert i.size==(1254,1254);k=PD-1;c=i.crop((k%2*627,k//2*627,k%2*627+627,k//2*627+627));L=np.array(c).max(2);ys,xs=np.nonzero(L>60);b=[np.quantile(xs,.001),np.quantile(xs,.999),np.quantile(ys,.001),np.quantile(ys,.999)];s=round(max(b[1]-b[0],b[3]-b[2])+8)
  o=Image.new('RGB',(s,s));o.paste(c,(round(s/2-(b[0]+b[1])/2),round(s/2-(b[2]+b[3])/2)));o.resize((256,256),Image.LANCZOS).save(R+'game/assets/ui/quyen/'+T+'.webp',quality=93,method=6);print(T,'phương án',PD)
