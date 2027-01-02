'''THỬ: ép nét quái cũ theo main (viền đen + mảng sáng tối), dựng cảnh so 3 hướng. Hàm dùng lại: lai(ảnh RGBA, viền px). Chưa nối vào đóng gói.'''
import sys;sys.path.insert(0,'/home/user/KhuTaDietMa/cong_cu/claude/phuc_ma')
from do_net import tach,do,R
from PIL import Image,ImageDraw
import numpy as np,cv2,glob
from scipy import ndimage as nd
Q=R+'nguon/quai_moi/';S=3;G=R+'game/assets_v2/map/'
def lai(c,w):
  a=np.array(c).astype(float);al=a[...,3:]/255;rgb=(a[...,:3]*al+20*(1-al)).astype('uint8')
  e=nd.grey_erosion(a[...,3],size=(3,3));e=nd.gaussian_filter(e,.6);b=rgb
  for _ in range(2):b=cv2.bilateralFilter(b,7,26,5)          # dẹp vết vụn, giữ nét
  f=b.astype(float)/255;L=f.mean(2,keepdims=True);m=(a[...,3]>200);p=np.percentile(L[m],(3,97));t=np.clip((L-p[0])/(p[1]-p[0]),0,1);t2=t*t*(3-2*t);N=(.02+.86*(.35*t+.65*t2))  # tối đặc hơn, sáng gắt hơn
  f=f*(N/np.maximum(L,.03));g=f.mean(2,keepdims=True);f=np.clip(g+(f-g)*1.2,0,1)*255
  P=10;f=np.pad(f,((P,P),(P,P),(0,0)));A=np.pad(e,P)/255;D=nd.distance_transform_edt(A<.5);o=np.clip(w-D+.5,0,1);k=A[...,None]
  out=np.dstack([f*k+8*(1-k),np.maximum(A,o)*255]).astype('uint8');return Image.fromarray(out)
def con(f,h,kieu,w=1.2):
  c=tach(f);c=c.resize((round(c.width*h*S/c.height),h*S),3);c=lai(c,w*S) if kieu else c;return c if 'MASTER' in f else c.transpose(0)
def nen():
  n=Image.open(G+'nen_dat.webp').convert('RGBA');n=n.resize((n.width*S//2,n.height*S//2),3);g=Image.new('RGBA',(1500,800))
  for x in range(0,1500,n.width):
    for y in range(0,800,n.height):g.paste(n,(x,y))
  for f,h,x,y in(('m_co2',45,560,760),('m_xuong',28,60,780),('mo',90,20,330),('quantai',80,1180,300),('bia',110,520,330),('m_co1',50,980,330),('m_tien',26,420,520)):
    c=Image.open(G+f+'.webp').convert('RGBA');c=c.crop(c.getbbox());c=c.resize((round(c.width*h*S/c.height),h*S),3);g.alpha_composite(c,(x,max(0,y-c.height)))
  return g
def canh(boss,kieu,quai):
  g=nen()
  for f,h,x,y in quai:
    c=con(Q+f,h,kieu);g.alpha_composite(c,(x,max(0,y-c.height)))
  c=con(boss,200,kieu,1.7);g.alpha_composite(c,(620,max(0,780-c.height)));m=con(R+'nguon/phuc_ma_v8/master/MASTER_GANG.png',105,0);g.alpha_composite(m,(400,770-m.height));return g
q=[('CUONG_THI_mau.png',92,110,700),('MA_NU_mau.png',112,1130,600),('XAC_DEO_CHUONG_mau.png',100,160,460)]
im=Image.open(Q+'HUYET_THI_VUONG_CHOT.png').convert('RGB');ar=np.array(im);H,W=ar.shape[:2]
c0=tach(Q+'HUYET_THI_VUONG_CHOT.png');a0=np.array(c0);h0,w0=a0.shape[:2];yy,xx=np.mgrid[:h0,:w0];z=(xx>w0*.915)&(xx<w0*.985)&(yy>h0*.82)&(yy<h0*.935)&(a0[...,:3].max(2).astype(int)-a0[...,:3].min(2)<30)&(a0[...,:3].mean(2)>105);z=nd.binary_dilation(z,iterations=4);a0[z,3]=0;Image.fromarray(a0).save('/tmp/cu_sach.png')
cu='/tmp/cu_sach.png';N=Q+'HUNG_THI_net_moi_ban3_ngau.png'
A=[('1. HINH CU',canh(cu,0,q)),('2. HINH CU + VIEN DEN + EP MANG (code)',canh(cu,1,q)),('3. TRUM VE LAI (hinh vua gui), quai cu',canh(N,0,q))]
K=Image.new('RGB',(1500,2430));d=ImageDraw.Draw(K)
for i,(t,a) in enumerate(A):K.paste(a.convert('RGB'),(0,i*812));d.text((10,i*812+8),t,fill='yellow')
K.save(sys.argv[1])
