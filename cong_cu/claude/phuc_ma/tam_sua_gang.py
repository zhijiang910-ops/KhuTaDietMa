# Ghép các dáng găng nhỏ đang dùng thành 5 tấm 2496x1664 nền xanh, cùng cỡ người (3,4 px mỗi px nhân vật), để xin AI phóng găng. Chỉ đặt nguyên hình, không vẽ gì thêm
import os,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';B=R+'nguon/phuc_ma_v8/bo_gang/';O=R+'nguon/phuc_ma_v8/goi_gpt/';XA=(0,255,0);C=3.4
def tach(f,n):
    a=np.array(Image.open(B+f+'.png').convert('RGB'));r,g,b=[a[...,k].astype(int) for k in range(3)];m=((g-np.maximum(r,b))<70).astype('uint8');k,l,s,_=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((3,3))),connectivity=8)
    ok=sorted(sorted(range(1,k),key=lambda i:-s[i][4])[:n],key=lambda i:s[i][0]);D=[]
    for i in ok:
        x,y,w,h=s[i][:4];p=3;q=cv2.dilate((l==i).astype('uint8'),np.ones((3,3)))[max(0,y-p):y+h+p,max(0,x-p):x+w+p,None];D.append(np.where(q>0,a[max(0,y-p):y+h+p,max(0,x-p):x+w+p],np.array(XA,'uint8')))
    return D
T={}
for f,z,k,N in(('D4a_lien_hoan',1.73,1.048,'lh1 lh2 lh3 lh4'),('D4b_lien_hoan',1.73,1.048,'lh5 lh6 lh7 lh8'),('D2a_phi_cuoc',1.82,1.06,'bay1 bay2 bay3'),('D2b_dam',1.82,1.05,'dam1 dam2 dam3'),('D3_trung_gian',3.45,1.03,'bay2b dam1b'),('D1_nem_hat',3.03,1.045,'nem1 nem2 nem3'),('D5_dap_gang',4.0,1.085,'vg1 vg3 vg4 vg2'),('D8_van_suc',3.2,1.045,'vs4 vs1 vs5 vs2 vs3 vs6'),('C5_chuong',3.70,1,'x1 x2'),('C4_chay_b',3.05,1,'chay4 chay5 chay6'),('C6_phanh_trung_don',3.18,1,'phanh dau1 dau2')):
    N=N.split();D=tach(f,len(N))
    for n,d in zip(N,D):t=C/(z*k);T[n]=Image.fromarray(d).resize((round(d.shape[1]*t),round(d.shape[0]*t)),Image.LANCZOS)
def tam(ten,L,cot):
    o=Image.new('RGB',(2496,1664),XA);w=2496//cot
    for k,n in enumerate(L):
        im=T[n];x=k%cot*w+(w-im.width)//2;y=k//cot*832+790-im.height;assert im.width<w-4 and im.height<780,(n,im.size);o.paste(im,(x,y))
    o.save(O+ten)
tam('81_F_CAN_SUA.png',['lh1','lh2','lh3','lh4','lh5'],3);tam('82_C_BAY_CAN_SUA.png',['bay1','bay2','bay2b','bay3'],2);tam('83_C_DAM_CAN_SUA.png',['dam1','dam1b','dam2','dam3'],2);tam('84_Q_CAN_SUA.png',['nem1','nem2','nem3','vs1','vs3'],3);tam('85_V_CAN_SUA.png',['vg1','vg2','vg3','vg4'],2)
tam('86_BAO_TAY_CAN_SUA.png',['x1','vs6','dau1','chay4','chay5','chay6'],3)
# ảnh mẫu cỡ găng
f=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s);o=Image.new('RGB',(2000,1500),'white');d=ImageDraw.Draw(o)
G=tach('B3_dung',3)[0];t=850/G.shape[0];G=Image.fromarray(G).resize((round(G.shape[1]*t),850),Image.LANCZOS)
t=T['lh1'];q=.965*850/690;t=t.resize((round(t.width*q),round(t.height*q)),Image.LANCZOS)
d.text((30,16),'ĐÚNG: găng TO',fill=(0,120,40),font=f(40));o.paste(G,(30,80));d.text((720,16),'SAI: găng nhỏ, cẳng tay mảnh',fill=(190,20,20),font=f(40));o.paste(t,(720,930-t.height));print(G.size,t.size)
m=Image.open(O+'4_MAU_GANG_VA_MAU.png').convert('RGB');d.text((1420,16),'BÁT QUÁI ĐÚNG',fill=(0,120,40),font=f(40));o.paste(m.crop((500,165,760,415)).resize((540,519),3),(1430,80));d.text((1430,610),'tròn trơn ở giữa\n8 cụm, mỗi cụm 3 vạch\nngắn song song',fill=0,font=f(34))
z=1248/655;o.paste(Image.open(B+'D3_trung_gian.png').convert('RGB').crop((int(35*z),int(190*z),int(95*z),int(250*z))).resize((230,230),3),(1430,760));d.text((1680,820),'mu tay\nnằm chếch',fill=0,font=f(30))
d.text((30,990),'CẬN CẢNH GĂNG ĐÚNG: tay gần (thấy mu tay, có tấm đồng) và tay xa (thấy lòng tay, không bát quái)',fill=(0,120,40),font=f(32))
x=30
for bx in((393,161,759,419),(788,80,1132,500),(1161,101,1527,478),(15,592,368,1012),(393,634,759,970)):
    c=m.crop(bx);h=390;w=round(c.width*h/c.height)
    if w>450:h=round(h*450/w);w=450
    o.paste(c.resize((w,h),3),(x,1060));x+=w+16
# hàng đai lưng: master không có dải nào sau hông
L=Image.new('RGB',(2000,470),'white');e=ImageDraw.Draw(L);e.text((30,8),'ĐAI ĐÚNG: chỉ ôm eo',fill=(0,120,40),font=f(34));e.text((560,8),'SAI: dải vải bay sau hông (khoanh hồng). Xóa hết, đỏ hay nâu',fill=(190,20,20),font=f(34))
N=Image.open(O+'1_NHAN_VAT.png').convert('RGB').crop((560,540,940,840));L.paste(N.resize((494,390),3),(30,65))
KH=((2,122,240,238),(38,98,228,312),(25,110,300,255))   # khoanh đúng dải vải, không chạm nơ cổ tay
for k,(n,x0,y0) in enumerate((('dam2',0,.52),('bay2b',.08,.45),('nem2',.05,.44))):
    im=T[n];w=round(im.height*.42);c=im.crop((round(im.width*x0),round(im.height*y0),round(im.width*x0)+w,round(im.height*y0)+round(w*.85))).resize((460,390),3);q=ImageDraw.Draw(c);q.ellipse(KH[k],outline=(255,0,200),width=8);L.paste(c,(560+k*478,65))
P=Image.new('RGB',(2000,1950),'white');P.paste(o.crop((0,0,2000,1480)),(0,0));P.paste(L,(0,1480));P.save(O+'80_MAU_CO_GANG.png')
H=Image.open(O+'72_BAT_QUAI_DUNG_SAI.png').convert('RGB');H=H.crop((0,0,1536,1130)) ;P=Image.new('RGB',(1536,1500),'white');P.paste(H,(0,0));P.paste(L.resize((1536,361),3),(0,1135));P.save(O+'73_BAT_QUAI_VA_DAI.png')
