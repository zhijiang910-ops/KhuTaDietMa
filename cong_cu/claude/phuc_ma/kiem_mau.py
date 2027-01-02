"""CỬA KIỂM MẪU, chạy TRƯỚC khi nói đạt: python3 kiem_mau.py [<ảnh mới> <tên trong co.json>] <ra.png>
Ra một ảnh: cả bộ đứng ngang hàng cạnh main ở đúng cỡ trận (phóng 4), lưới 10 px. Ảnh mới được thay vào đúng chỗ, viền đo tự động (0,8 tới 2 px).
Máy KHÔNG đo được đầu: phải mở ảnh ra, đọc khối đầu và bề ngang mặt trên lưới rồi trả lời bảng kiểm trong AI_RULES mục KHÓA ART."""
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageDraw,ImageFont
import numpy as np
from do_net import tach,do,R
def main(a):
  moi=dict([(a[1],a[0])]) if len(a)>2 else {};ra=a[-1];C={k:v for k,v in json.load(open(R+'nguon/khoa_art/co.json')).items() if k!='_'};assert all(k in C for k in moi),'tên phải có trong co.json';Z=4;loi=[];gay=[];H=[];F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',19)
  for k,v in C.items():
    if v.get('cho') and not moi.get(k):continue
    p=moi.get(k) or (R+'nguon/phuc_ma_v8/master/MASTER_GANG.png' if k=='main' else R+f'nguon/quai_moi/net_moi/{k}.png');i=tach(p);vi=do(i,v['cao'])[0];ok=.78<=vi<=2.05
    if not ok:loi.append(k)
    al=np.array(i)[...,3]>128;day=al[int(i.height*.45):int(i.height*.85)].sum(1).mean()/i.height*100  # bề ngang thân so với chiều cao
    if day<35:gay.append(f'{k} {day:.0f}%')
    H.append((k,v,i.resize((round(i.width*v['cao']/i.height*Z),v['cao']*Z),3),vi,ok))
  hang=[[],[]];w=[0,0]
  for h in H:
    r=0 if h[1]['cao']<=100 or h[0]=='main' else 1;hang[r].append(h)
  hang[1].insert(0,H[0]);W=max(sum(max(h[2].width,230)+30 for h in x) for x in hang)+20;y=0;cao=[max(h[1]['cao'] for h in x)*Z for x in hang];o=Image.new('RGB',(W,sum(cao)+200),(74,82,78));d=ImageDraw.Draw(o)
  for x,c in zip(hang,cao):
    y+=c+20;xx=20
    for t in range(0,c//Z+1,10):d.line((0,y-t*Z,W,y-t*Z),fill=(96,106,100))
    for k,v,s,vi,ok in x:
      o.paste(s,(xx,y-s.height),s)
      for t in range(0,50,10):d.line((xx,y-s.height+t*Z,xx+s.width,y-s.height+t*Z),fill=(215,225,120))
      d.text((xx,y+6),k+(' (MỚI)' if k in moi else ''),fill='white',font=F);d.text((xx,y+30),f"{v['cao']} px, viền {vi:.1f}"+('' if ok else ' LỖI'),fill='white' if ok else '#ff7060',font=F)
      if v.get('cho') and k not in moi:d.text((xx,y+54),'chờ mẫu mới',fill='#ffc060',font=F)
      xx+=max(s.width,230)+30
    y+=80
  o.save(ra);print('viền lỗi:',loi or 'không','| thân gầy (dưới 35%, main 40%):',gay or 'không','| mở ảnh, trả lời BẢNG KIỂM rồi mới báo');return 1 if loi or gay else 0
if __name__=='__main__':sys.exit(main(sys.argv[1:]))
