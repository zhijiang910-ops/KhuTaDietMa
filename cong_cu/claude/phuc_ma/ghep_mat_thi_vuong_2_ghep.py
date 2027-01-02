import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFilter
S='/tmp/';R='/home/user/KhuTaDietMa/nguon/'
m=Image.open(R+'quai_moi/net_moi/thi_vuong.png').convert('RGBA');W,H=m.size;U=Image.fromarray(np.load(S+'U.npy'))
P=lambda l:[(355+x/1.126,y/1.135) for x,y in l]
def mask(l,b=1):
  k=Image.new('L',(W*2,H*2),0);ImageDraw.Draw(k).polygon([(2*x,2*y) for x,y in P(l)],fill=255);return k.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(b))
o=m.copy()
# 1. cổ và ngực dưới lá bùa lấy từ hình mới
k=mask([(238,300),(350,300),(365,420),(362,470),(300,470),(236,470)]);u=U.convert('RGBA');o.paste(u,(0,0),k)
# 2. nền đen của mặt, gọn trong bóng đầu
o.paste((12,10,13,255),(0,0),mask([(205,255),(352,252),(350,330),(338,400),(330,428),(285,432),(262,400),(215,330)]))
# 3. thân mũ chỗ lá bùa
c=m.getpixel(tuple(int(v) for v in P([(225,225)])[0]));print(c)
o.paste(c,(0,0),mask([(228,200),(340,204),(372,202),(345,250),(300,256),(228,250)],.8))
o.paste((12,10,13,255),(0,0),mask([(226,246),(300,250),(350,244),(360,230),(368,234),(354,270),(226,270)],.8))
# 4. mặt khung gầm
a=Image.open(R+'quai_moi/khung_moi/thi_vuong/04_Goi_quan_tai_gam_quy_chet_4_khung.png').convert('RGB')
k=Z=1.95;x0,y0,x1,y1=900,110,1010,230;t=a.crop((x0,y0,x1,y1)).resize((round(110*Z*2),round(120*Z*2)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,130,2))
q=Image.new('L',t.size,0);pol=[(922,154),(929,140),(927,131),(934,126),(950,127),(963,131),(970,131),(979,137),(993,150),(995,170),(994,182),(994,208),(986,216),(968,214),(944,201),(935,178),(936,158),(945,150)]
ImageDraw.Draw(q).polygon([((x-x0)*Z*2,(y-y0)*Z*2) for x,y in pol],fill=255)
n=np.array(t).astype(int);g=np.abs(n-np.array([128,128,128])).max(2);ng=(g<30)&(n.max(2)-n.min(2)<14);qq=np.array(q);qq[cv2.dilate(ng.astype('uint8'),np.ones((3,3)))>0]=0
q=Image.fromarray(qq).filter(ImageFilter.GaussianBlur(1));F=t.convert('RGBA');F.putalpha(q);F=F.resize((round(110*Z),round(120*Z)),Image.LANCZOS)
NX,NY=640,258;o.alpha_composite(F,(round(NX-(968-x0)*Z),round(NY-(143-y0)*Z)))
o.save(S+'tv_mat.png')
G=Image.new('RGBA',(W,H),(128,128,128,255));G.alpha_composite(o);G=G.convert('RGB')
B=Image.new('RGB',(1500,760),(70,80,74));B.paste(G.crop((355,0,888,564)).resize((718,760)),(0,0))
z=o.resize((round(W*200/H*1.0),200),Image.LANCZOS);z=z.resize((z.width*3,600),Image.NEAREST);B.paste(z,(760,100),z);B.save(S+'gm4.png')
o.save(R+'quai_moi/net_moi/thi_vuong_lo_mat.png')
K=Image.new('RGBA',(W+80,W+80),(128,128,128,255));K.alpha_composite(o,(40,(W+80-H)//2));K.convert('RGB').resize((1100,1100),Image.LANCZOS).save(R+'khoa_art/mau/thi_vuong_lo_mat.png')
