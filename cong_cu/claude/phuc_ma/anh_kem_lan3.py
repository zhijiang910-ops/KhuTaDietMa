"""Dựng ảnh kèm prompt vẽ lại lần 3 -> nguon/khoa_art/ve_lai_lan3/. python3 anh_kem_lan3.py"""
import subprocess,io,numpy as np
from PIL import Image
import bang_hinh_khoi as K
from do_net import tach,R
O=R+'nguon/khoa_art/ve_lai_lan3/';N=(128,128,128)
def nen(L,cao=1000,le=60):
    L=[i.resize((int(i.width*cao/i.height),cao),3) for i in L];B=Image.new('RGB',(sum(i.width for i in L)+le*(len(L)+1),cao+2*le),N);x=le
    for i in L:B.paste(i,(x,le),i);x+=i.width+le
    return B
from cham_quai import M as main
Q=lambda n:tach(R+f'nguon/quai_moi/net_moi/{n}.png').convert('RGBA')
nen([main,Q('cuong_thi')]).save(O+'A_MASTER.png')
for n,f in(('ke_dat_xac','B_ke_dat_xac'),('ma_nu','B_ma_nu'),('nguoi_giay','B_nguoi_giay'),('vai_ma','B_vai_ma'),('su_tu_da','B_su_tu_da')):nen([Q(n)]).save(O+f+'.png')
nen([Image.open(R+'nguon/khoa_art/THU_LINH_UNG_VIEN_2.png').convert('RGBA')]).save(O+'B_thu_linh.png')
t=Image.open(io.BytesIO(subprocess.check_output(['git','-C',R,'show','302409fc:nguon/khoa_art/mau/thi_vuong.png']))).convert('RGB');s=t.height/640
B=Image.new('RGB',(1500,760),N);x=40
for b,w in(((28,22,350,192),700),((385,112,634,326),640)):
    c=t.crop([int(v*s) for v in b]);c=c.resize((w,int(c.height*w/c.width)),3);a=np.array(c).astype(int);g=(np.ptp(a,2)<9)&(abs(a.mean(2)-136)<12);a[g]=128;c=Image.fromarray(a.astype('uint8'));B.paste(c,(x,(760-c.height)//2));x+=w+60
B.save(O+'B_thi_vuong_mon.png')
HT=dict(K.TR,ten='HUNG THI',v=[('do',K.np.array([(40,170),(130,30),(330,50),(430,300),(400,640),(130,650),(30,430)]),[])]+
 K.chan((530,690),(630,805),(620,915),112)+K.ngang(618,902,226,96)+K.chan((365,690),(265,805),(225,915),114)+K.truoc(220,902,178,97)+
 K.H([(285,610),(445,630),(610,610),(665,690),(610,755),(445,785),(285,755),(225,690)])+
 K.T([(150,450),(230,335),(380,290),(570,320),(710,380),(760,470),(700,570),(612,630),(445,655),(283,630),(200,560)])+
 K.dau(550,255,362,362,8)+K.tay((215,470),(110,590),(130,700),82)+[('ban',K.cong([(40,760),(75,690),(150,675),(220,715),(235,790),(190,860),(110,870),(50,830)]),[])]+
 K.tay((700,470),(790,580),(800,690),92)+[('ban',K.cong([(715,800),(745,725),(820,705),(895,745),(912,825),(865,895),(785,905),(725,865)]),[]),
 ('do',K.np.array([(690,350),(800,315),(880,400),(880,640),(800,710),(700,640)]),[])])
for n,k in(('C_khung_thu_linh',K.TL),('C_khung_thi_vuong',K.TR),('C_khung_hung_thi',HT)):
    i=K.ve(k,900);nen([i.crop(i.getbbox())]).save(O+n+'.png')
