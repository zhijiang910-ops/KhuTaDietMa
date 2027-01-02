"""ĐO quái mới TRƯỚC khi đưa vào game (luật chủ game 31/12: đo ra số, đạt mới đóng gói).
python3 do_quai.py <ảnh 12 khung 4x3> <tên đóng gói> <cao trong game px> <y đỉnh đầu> <y cằm> [thư mục ảnh kiểm]
y đỉnh đầu (kể cả mũ), y cằm: px trong Ô khung 1, đọc trên ảnh thước do lệnh `python3 do_quai.py thuoc <ảnh> <ra.png>` tạo.
Không có đầu tách khỏi thân (Vại Ma): ghi 0 0. Kết quả lưu nguon/quai_moi/do/<tên>.json; thoát mã 1 nếu có mục KHÔNG ĐẠT."""
import sys,os,json,numpy as np
from PIL import Image,ImageDraw
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
def mo(p):
  im=Image.open(p).convert('RGB');a=np.array(im).astype(float);g=np.median(a[:8].reshape(-1,3),0);return im,a,g
if sys.argv[1]=='thuoc':
  im,a,g=mo(sys.argv[2]);w,h=im.width//4,im.height//3;k=1100/h;c=im.crop((0,0,w,h)).resize((int(w*k),1100));d=ImageDraw.Draw(c);b=max(1,h//48)
  for t in range(0,h,b):
    y=int(t*k);d.line((0,y,c.width,y),fill=(255,255,0) if t//b%5==0 else (150,150,95));t//b%5==0 and d.text((2,y),str(t),fill='white')
  c.save(sys.argv[3]);sys.exit()
P,N,CAO,DINH,CAM=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5])
im,a,g=mo(P);w,h=im.width//4,im.height//3;M=np.abs(a-g).max(2)>24;M[int(im.height*.8):,int(im.width*.86):]&=((a.max(2)-a.min(2))[int(im.height*.8):,int(im.width*.86):]>14)|(a.mean(2)[int(im.height*.8):,int(im.width*.86):]<g.mean())  # bỏ dấu sao Gemini
O=[M[i//4*h:i//4*h+h,i%4*w:i%4*w+w] for i in range(12)];bb=[]
for o in O:
  y=np.where(o.sum(1)>3)[0];x=np.where(o.sum(0)>3)[0];bb.append((x.min(),y.min(),x.max(),y.max()))
# khuôn người theo LOÀI (chủ game 31/12: người, thú, linh hồn phải khác nhau): (đầu, vai, eo) % chiều cao, (cao) px trong game
MAIN=41.6  # đầu nhân vật chính trong game (px, kể cả tóc búi). Chủ game 31/12: loài gốc NGƯỜI lấy đầu main làm chuẩn, bằng hoặc nhỏ hơn vài px; loài khác để tự do
KH={'hinh_nhan':((36,50),(30,41),(18,27),(70,85)),'xac_song':((MAIN-7,MAIN+1.4),(30,41),(18,27),(75,96)),'linh_xuong':((MAIN-7,MAIN+1.4),(32,40),(16,24),(100,135)),'linh_hon':((MAIN-7,MAIN+1.4),(22,34),(12,24),(85,115)),'thu':(None,None,None,(50,68)),'do_vat':(None,None,None,(55,125)),'thu_linh':((MAIN+2,MAIN+12),(30,42),(16,26),(130,155)),'trum':((24,30),(45,65),(28,48),(200,320))}
if os.environ.get('LOAI') not in KH:sys.exit('Đặt LOAI= '+' | '.join(KH))
D_,V_,E_,C_=KH[os.environ['LOAI']];CAM=CAM if D_ else 0
chan=bb[0][3];than=chan-(DINH if CAM else bb[0][1]);K=[]
def ghi(t,v,dk,chuan):K.append([t,v,bool(dk),chuan])
GN=os.environ['LOAI'] in('xac_song','linh_xuong','linh_hon','thu_linh')
if CAM and GN:q_=(CAM-DINH)/than*CAO;ghi('đầu trong game so với đầu main 41,6 px',round(q_,1),D_[0]<=q_<=D_[1],f'{D_[0]:.0f} đến {D_[1]:.0f} px')
elif CAM:ghi('đầu / chiều cao',round((CAM-DINH)/than*100,1),D_[0]<=(CAM-DINH)/than*100<=D_[1],f'{D_[0]} đến {D_[1]} %')
ghi('cao trong game',CAO,C_[0]<=CAO<=C_[1],f'{C_[0]} đến {C_[1]} px')
if os.environ['LOAI']=='thu':r=(bb[0][2]-bb[0][0])/(bb[0][3]-bb[0][1]);ghi('dài / cao (thú bốn chân)',round(r,2),r>=1.1,'từ 1,1')
for bien,t,(lo,hi) in(('VAI','bề ngang vai / chiều cao',V_ or(0,0)),('EO','bề ngang eo / chiều cao',E_ or(0,0))):
  if not D_:break  # biến môi trường: bề ngang px khung 1, đọc trên ảnh thước
  if os.environ.get(bien):v=float(os.environ[bien])/than*100;ghi(t,round(v,1),lo<=v<=hi,f'{lo} đến {hi} %')
  elif CAM:ghi(t,'CHƯA ĐO',False,f'{lo} đến {hi} %, đặt {bien}=px')
B=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/bang_cao.json'))  # mỗi quái một chiều cao riêng trong map
for mp,q in B.items():
  if mp[0]!='_' and N in q:
    ghi('đúng chiều cao trong bảng',CAO,CAO==q[N][0],f'{q[N][0]} px ({q[N][1]})');gan=min((abs(CAO-v[0]),k) for k,v in q.items() if k!=N);ghi('cách con gần nhất ('+gan[1]+')',gan[0],gan[0]>=5,'từ 5 px')
if not any(N in q for m,q in B.items() if m[0]!='_'):ghi('có tên trong bang_cao.json','không',False,'phải khai chiều cao trước')
ghi('độ nét: px nguồn / px trên iPhone',round(than/(CAO*1.5),2),than/(CAO*1.5)>=1,'từ 1,00')
le=min(min(x0,w-1-x1,h-1-y1,y0) for x0,y0,x1,y1 in bb)/h*100;ghi('chừa mép ô, chỗ hẹp nhất',round(le,1),le>=.5,'từ 0,5 %')
dc=max(abs(bb[i][3]-(bb[0][3] if i<4 else bb[6][3] if i<8 else bb[8][3])) for i in((1,6,8,9) if os.environ['LOAI']=='thu' else(1,2,6,7,8,9)))/than*100;  # thú bốn chân: khung 3 (duỗi) và 8 (vồ) cố ý rời đất
ghi('chân lệch mặt đất giữa các khung',round(dc,1),dc<=(6 if os.environ['LOAI']=='thu' else 2.5),'tới 2,5 % (thú 6 %, lúc đóng gói sẽ kéo từng khung về đúng mặt đất bằng BAY=)')
dt=abs((bb[8][3]-bb[8][1])-(bb[0][3]-bb[0][1]))/than*100;g9=6 if os.environ['LOAI']=='thu' else 4;ghi('cỡ người khung 9 so với khung 1',round(dt,1),dt<=g9,f'lệch tới {g9} %')
def giong(i,j):
  s=lambda o,b:o[max(0,b[1]):b[3]+1,max(0,b[0]):b[2]+1];p,q=s(O[i],bb[i]),s(O[j],bb[j]);H,W=max(p.shape[0],q.shape[0]),max(p.shape[1],q.shape[1]);A,B=np.zeros((H,W),bool),np.zeros((H,W),bool);A[H-p.shape[0]:,:p.shape[1]]=p;B[H-q.shape[0]:,:q.shape[1]]=q;return (A&B).sum()/(A|B).sum()*100
u=giong(6,7);ghi('khung tụ đòn giống khung ra đòn',round(u),u<=85,'tới 85 %')
px=a[:h,:w][O[0]];L=px.mean(1);sang=L.mean();ghi('độ sáng trung bình',round(sang),55<=sang<=150,'55 đến 150')
ghi('độ đậm viền (điểm tối nhất)',round(np.percentile(L,3)),np.percentile(L,3)<=32,'tới 32')
print(f'{N}: thân {than:.0f} px nguồn, {CAO:.0f} px trong game, đầu {(CAM-DINH)/than*CAO:.0f} px')
for t,v,ok,c in K:print(('ĐẠT      ' if ok else 'KHÔNG ĐẠT'),t,'=',v,'| chuẩn',c)
dat=all(k[2] for k in K);os.makedirs(R+'nguon/quai_moi/do',exist_ok=True);json.dump({'dat':dat,'cao':CAO,'dau_px_game':round((CAM-DINH)/than*CAO,1),'muc':{k[0]:[k[1],k[2]] for k in K}},open(R+f'nguon/quai_moi/do/{N}.json','w'),ensure_ascii=False,indent=1);sys.exit(0 if dat else 1)
