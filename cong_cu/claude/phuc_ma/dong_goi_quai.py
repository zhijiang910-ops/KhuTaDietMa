"""Đóng gói quái vẽ tay (lưới 4x3, nền xám): python3 dong_goi_quai.py <ảnh nguồn> <tên> <thư mục ảnh kiểm>
Ra game/assets_v2/quai/<tên>.webp + in dòng dữ liệu cho game/view/quai_moi.js. Tách nền xám theo loang từ mép, lật mặt sang PHẢI, bỏ dấu sao Gemini (SAO=0: hình không có dấu sao, khỏi gỡ). Hai tấm 3x2 thì ghép trước bằng ghep_tam.py."""
import os,sys,json,numpy as np
from PIL import Image,ImageFilter,ImageDraw
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';F,N,S=sys.argv[1:4]
J=R+f'nguon/quai_moi/do/{N}.json'  # luật chủ game 31/12: chưa đo hoặc đo không đạt thì không đóng gói (EP=1 chỉ khi chủ game cho)
if not os.environ.get('EP') and not (os.path.exists(J) and json.load(open(J))['dat']):sys.exit(f'DỪNG: {N} chưa đo hoặc KHÔNG ĐẠT. Chạy do_quai.py trước.')
if not os.environ.get('EP'):  # khóa nét theo main (chủ game 02/01/2027): viền mảnh là không cho đóng gói
  import subprocess;cao=next((v[N][0] for m,v in json.load(open(os.path.dirname(os.path.abspath(__file__))+'/bang_cao.json')).items() if m[0]!='_' and N in v),0)
  if not cao or subprocess.run([sys.executable,os.path.dirname(os.path.abspath(__file__))+'/do_net.py',F,str(cao),'4x3']).returncode:sys.exit('DỪNG: nét chưa khớp main, xem do_net.py.')
im=Image.open(F).convert('RGB');a=np.array(im).astype('float32');W,H=im.width//4,im.height//3
g=np.median(a[:8].reshape(-1,3),0);r,b=a[...,0],a[...,2];lum=a.mean(2);sat=a.max(2)-a.min(2)
# dấu sao: xám sáng, không màu, ở ô cuối
sao=np.zeros(lum.shape,bool);y0,x0,y1,x1=[round(t) for t in (im.height*.822,im.width*.866,im.height*.9,im.width*.924)];q=(sat[y0:y1,x0:x1]<16)&(lum[y0:y1,x0:x1]>g.mean()+9);q&=os.environ.get('SAO')!='0';sao[y0:y1,x0:x1]=np.array(Image.fromarray((q*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)))>0
d=np.abs(a-g).max(2);d[sao]=0;m=np.array(Image.fromarray(((d>20)*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)))
p=Image.fromarray(np.pad(m,1)).copy();ImageDraw.floodfill(p,(0,0),128);k=(np.array(p)!=128)[1:-1,1:-1]
if os.environ.get('LO'):  # LO=1: khoét khe nền bị vây kín (giữa vũ khí và thân): mảng phẳng đúng màu nền, đủ lớn
  from scipy import ndimage as nd;f=(d<max(9,float(os.environ['LO'])))&(sat<12)&k;Lb,n=nd.label(f);z=np.isin(Lb,1+np.where(nd.sum(f,Lb,range(1,n+1))>70)[0]);n=nd.label(z)[1]
  k&=~(np.array(Image.fromarray((z*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)))>0)
  print('khe nền đã khoét',n)
trong=np.array(Image.fromarray((k*255).astype('uint8')).filter(ImageFilter.MinFilter(5)))>0
al=np.where(trong,1,np.clip((d-14)/40,0,1)*k);al[sao&~trong]=0
C=np.clip((a-g*(1-al[...,None]))/np.maximum(al[...,None],.05),0,255);GM=float(sys.argv[4]) if len(sys.argv)>4 else 1;C=255*(C/255)**GM;C=np.clip(C+(C-C.mean(2,keepdims=True))*(.18 if GM<1 else 0),0,255);o=np.dstack([C,al*255]).astype('uint8');o=Image.fromarray(o)
Z=float(os.environ.get('Z','2'))  # thu 2 lần cho nét viền mảnh, còn khoảng 105 px cao
rec=[];x=y=h=0;A=Image.new('RGBA',(1024,1024));base=[]
for i in range(12):
  c=o.crop((i%4*W,i//4*H,i%4*W+W,i//4*H+H)).transpose(Image.FLIP_LEFT_RIGHT);v=np.array(c)[...,3]>128;ys=np.where(v.sum(1)>3)[0].max()
  low=np.where(v[ys-6:ys+1].any(0))[0];base.append((i,ys,(low.min()+low.max())/2))
  bb=c.getchannel('A').point(lambda t:255*(t>10)).getbbox();cc=c.crop(bb);pm=np.array(cc).astype('float32');pm[...,:3]*=pm[...,3:]/255;w2,h2=round(cc.width/Z),round(cc.height/Z)
  ch=[Image.fromarray(pm[...,t]).resize((w2,h2),Image.LANCZOS) for t in range(4)];q=np.dstack([np.array(t) for t in ch]);q[...,:3]=q[...,:3]*255/np.maximum(q[...,3:],1);cc=Image.fromarray(np.clip(q,0,255).astype('uint8'))
  if x+w2+2>1024:x=0;y+=h+2;h=0
  A.paste(cc,(x,y));rec.append([x,y,w2,h2,bb[0],bb[1],i]);x+=w2+2;h=max(h,h2)
A=A.crop((0,0,1024,y+h))
# neo: giữa thân theo ô (x = giữa ô), đáy = mặt đất chung của hàng
out=[];BAY=[int(t) for t in os.environ.get('BAY','').split(',') if t] # khung cố ý bay khỏi đất (thú): giữ độ cao; các khung còn lại kéo chân về đúng mặt đất
dat={r:np.median([b[1] for b in base if b[0]//4==r and b[0]<10]) for r in(0,1,2)}
cx={}
for i in range(12):
  c=o.crop((i%4*W,i//4*H,i%4*W+W,i//4*H+H)).transpose(Image.FLIP_LEFT_RIGHT);v=np.array(c)[...,3]>128;t=v[round(H*.2):round(H*.65)];xs=np.where(t.sum(0)>H*.12)[0];cx[i]=(xs.min()+xs.max())/2 if len(xs) and i<11 else W/2
for t in os.environ.get('NEO','').split(','):  # NEO=khung:x,... x khóa đai trong ô nguồn (chưa lật): hông đứng yên khi cán vũ khí, cờ làm lệch phép tính thân
  if t:cx[int(t.split(':')[0])-1]=W-float(t.split(':')[1])
for q in rec:
  i=q[6];D=base[i][1] if BAY and i+1 not in BAY else dat[i//4];out.append([q[0],q[1],q[2],q[3],round((q[4]-cx[i])/Z),round((q[5]-D)/Z)])
os.makedirs(R+'game/assets_v2/quai',exist_ok=True);O=R+f'game/assets_v2/quai/{N}.webp';A.save(O,lossless=True,method=6);print(A.size,os.path.getsize(O)//1024,'KB');print(json.dumps(out,separators=(',',':')))
bg=Image.open(R+'game/assets/map/htnd/htnd_bg.webp').convert('RGBA').crop((330,520,1000,800)).resize((1340,560))
for j,f in enumerate(out):
  s=A.crop((f[0],f[1],f[0]+f[2],f[1]+f[3]));bg.alpha_composite(s,(110+j%6*220+f[4],190+j//6*270+f[5]))
bg.convert('RGB').save(S+f'/quai_{N}.png')
