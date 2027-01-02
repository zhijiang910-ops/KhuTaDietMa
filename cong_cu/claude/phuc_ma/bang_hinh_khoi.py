"""Bảng nghiên cứu hình khối: khung trích từ 3 MASTER, rồi khung thủ lĩnh và trùm trên cùng hệ.
Mọi toạ độ: 1000 = chiều cao hình. Chạy: python3 bang_hinh_khoi.py"""
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
from do_net import tach,R
V=13 # viền ngoài (phần nghìn chiều cao, đo ở Kẻ Dắt Xác)
MAU={'dau':(214,178,136),'than':(158,72,56),'hong':(92,70,64),'tay':(122,136,120),'chan':(96,108,124),'ban':(226,186,92),'bc':(200,150,80),'do':(70,58,52)}
def cong(P,n=14):
    P=np.array(P,float);o=[]
    for i in range(len(P)):
        a,b,c,d=P[i-1],P[i],P[(i+1)%len(P)],P[(i+2)%len(P)]
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o)
def chi(a,b,ra,rb):
    "khúc tay/chân: hai đầu tròn, thuôn nhẹ"
    a,b=np.array(a,float),np.array(b,float);t=np.linspace(0,2*np.pi,40)
    q=np.vstack([a+ra*np.c_[np.cos(t),np.sin(t)],b+rb*np.c_[np.cos(t),np.sin(t)]]).astype(np.float32)
    return cv2.convexHull(q)[:,0]
def dat(P,cx,cy,w,h,g=0,lat=0):
    P=np.array(P,float)*(w,h)
    if lat:P[:,0]*=-1
    g=np.deg2rad(g);return P@np.array([[np.cos(g),np.sin(g)],[-np.sin(g),np.cos(g)]])+(cx,cy)
# ---- khối dùng chung (ô 1x1, tâm 0,0, mặt quay phải) ----
DAU=[(-.5,-.02),(-.43,-.3),(-.2,-.48),(.12,-.49),(.37,-.33),(.49,-.06),(.43,.17),(.34,.33),(.2,.47),(.02,.49),(-.19,.42),(-.4,.24)]
def dau(cx,cy,w,h,g=0):
    f=lambda P:dat(P,cx,cy,w,h,g)
    L=[('dau',cong(f(DAU)),[])]
    L.append(('dau',cong(f([(-.36,.1),(-.3,.0),(-.19,.03),(-.15,.16),(-.22,.27),(-.32,.22)])),[]))
    n=L[0][2] # nét trong: trục mặt, hàng mày, mắt, hàm
    n+=[('l',f([(.17,-.48),(.3,-.2),(.33,.05),(.3,.28),(.2,.46)]),5),('l',f([(-.12,.02),(.1,.07),(.33,.06),(.45,.02)]),5)]
    n+=[('f',cong(f([(-.02,.1),(.1,.1),(.18,.17),(.12,.25),(.01,.23)])),(40,30,28)),('f',cong(f([(.34,.13),(.42,.1),(.41,.2),(.35,.23)])),(40,30,28))]
    return L
def nam(cx,cy,w,h,g=0,lat=0):
    "nắm tay: một khối hộp bo, 4 ngón là 4 đốt chồng, ngón cái đè"
    f=lambda P:dat(P,cx,cy,w,h,g,lat)
    B=[('ban',cong(f([(-.5,-.28),(-.3,-.46),(0,-.5),(.02,.5),(-.3,.46),(-.5,.26)])),[])]
    for i,(l) in enumerate((.43,.5,.48,.38)):
        y=-.49+i*.245;B.append(('ban',cong(f([(-.06,y+.02),(.2,y-.01),(l,y+.04),(l+.02,y+.18),(.2,y+.245),(-.06,y+.24)]),8),[]))
    B.append(('ban',cong(f([(-.42,-.42),(-.2,-.5),(.06,-.34),(.1,-.18),(-.06,-.12),(-.36,-.2)]),8),[]));return B
def xoe(cx,cy,w,h,g=0,lat=0,mong=0):
    "bàn tay mở: lòng bàn vuông, ngón giữa dài nhất, út ngắn, cái tách riêng"
    f=lambda P:dat(P,cx,cy,w,h,g,lat);B=[]
    for x,t,l,r in((-.34,-20,.36,.088),(-.14,-7,.5,.1),(.08,4,.56,.105),(.3,15,.48,.1)):
        t=np.deg2rad(t);a=np.array((x*.9,.02));b=a+(np.sin(t)*l,np.cos(t)*l);s=np.sqrt(w*h)
        a,b=f([a,b]);B.append(('ban',chi(a,b,r*s,r*s*.86),[]))
        if mong:
            d=(b-a)/np.hypot(*(b-a));q=np.array((-d[1],d[0]));c=b+d*r*s*.1;B.append(('do',np.array([c+q*r*s*.75,c+d*r*s*2.3,c-q*r*s*.75]),[]))
    s=np.sqrt(w*h);a,b=f([(.3,-.22),(.64,.12)]);B.append(('ban',chi(a,b,.12*s,.1*s),[]))
    if mong:
        d=(b-a)/np.hypot(*(b-a));q=np.array((-d[1],d[0]));c=b+d*s*.02;B.append(('do',np.array([c+q*.08*s,c+d*.24*s,c-q*.08*s]),[]))
    B.append(('ban',cong(f([(-.42,-.36),(0,-.5),(.38,-.38),(.44,-.05),(.34,.14),(0,.18),(-.38,.12),(-.46,-.1)])),[]));return B
def ngang(x,y,w,h,lat=0):
    "bàn chân nhìn nghiêng: gót vuông, mu dốc, mũi tròn dày. x,y = cổ chân, đế ở y+h"
    f=lambda P:dat(P,x,y,w,h,0,lat)
    return [('bc',cong(f([(-.24,.05),(.02,-.12),(.24,.02),(.52,.34),(.74,.5),(.76,.88),(.5,1),(0,1),(-.24,.97),(-.3,.55)])),[('l',f([(.48,.64),(.52,.42)]),5),('l',f([(.6,.7),(.63,.5)]),5)])]
def truoc(x,y,w,h):
    "bàn chân nhìn trước: hình thang, ngón thành hàng dưới"
    f=lambda P:dat(P,x,y,w,h)
    return [('bc',cong(f([(-.26,-.1),(.26,-.1),(.36,.3),(.5,.68),(.46,.97),(0,1),(-.46,.97),(-.5,.68),(-.36,.3)])),[('l',f([(a,.66),(a,.93)]),5) for a in(-.22,0,.2)])]
def tay(v,k,c,r):return [('tay',chi(v,k,r,r*.88),[]),('tay',chi(k,c,r*.95,r*.72),[])]
def chan(h,g,c,r):
    h,g=np.array(h,float),np.array(g,float);return [('chan',chi(g,c,r*.6,r*.5),[]),('chan',chi(h,h+(g-h)*.72,r,r*.86),[])]
T=lambda P:[('than',cong(P),[])]
H=lambda P:[('hong',cong(P),[])]
CO=lambda a,b,r:[('dau',chi(a,b,r,r),[])]
# ---- khung từng con ----
MAIN=dict(ten='MAIN',dau=(345,250,312,308,0),dinh=96,vai=(180,425),eo=(212,384),hang=740,ban=150,bc=180,
 v=chan((365,660),(440,790),(425,905),90)+ngang(425,900,196,72)+chan((250,660),(160,795),(108,915),92)+truoc(105,915,124,82)+
 tay((400,445),(445,545),(490,490),52)+nam(510,440,148,146,0)+CO((300,360),(310,420),48)+
 H([(215,560),(300,572),(382,558),(425,640),(410,715),(310,742),(200,712),(180,640)])+
 T([(182,425),(225,392),(310,398),(390,408),(424,450),(405,505),(384,572),(300,585),(212,572),(200,490)])+
 dau(345,250,312,308)+tay((180,445),(65,500),(130,505),62)+nam(215,500,156,160,0))
KDX=dict(ten='KẺ DẮT XÁC',dau=(575,250,292,348,8),dinh=70,vai=(130,475),eo=(252,428),hang=750,ban=135,bc=185,
 v=chan((400,665),(500,765),(480,890),78)+ngang(478,895,186,92)+chan((265,680),(190,775),(125,905),80)+truoc(112,905,136,88)+
 tay((430,440),(505,550),(600,545),54)+nam(664,535,128,118,0)+CO((430,330),(530,350),60)+
 H([(250,565),(340,580),(430,565),(478,650),(450,735),(340,770),(225,735),(200,650)])+
 T([(138,345),(205,245),(300,218),(400,270),(470,370),(478,450),(430,575),(340,592),(252,580),(200,490)])+
 dau(575,250,292,348,8)+tay((165,365),(135,490),(215,600),60)+xoe(238,640,112,112,-14))
CT=dict(ten='CƯƠNG THI NHỎ',dau=(318,292,410,408,-6),dinh=60,vai=(225,500),eo=(205,455),hang=850,ban=90,bc=110,
 v=chan((350,830),(345,885),(338,920),46)+truoc(330,905,92,90)+chan((265,820),(230,880),(218,910),50)+truoc(208,895,104,102)+
 tay((415,545),(505,625),(555,590),54)+xoe(606,575,88,78,-62)+H([(205,715),(315,745),(430,715),(455,830),(335,868),(200,838)])+
 T([(225,525),(320,495),(450,515),(465,605),(435,735),(315,760),(200,735),(205,625)])+dau(318,292,410,408,-6)+
 tay((285,555),(370,645),(425,598),60)+xoe(478,574,92,84,-62))
TL=dict(ten='THỦ LĨNH ÂM BINH',dau=(425,196,352,350,0),dinh=21,vai=(205,655),eo=(285,545),hang=745,ban=176,bc=215,giao=1,
 v=chan((490,670),(575,800),(570,915),100)+ngang(570,905,222,92)+chan((355,670),(265,800),(235,915),102)+truoc(230,905,164,94)+
 tay((600,440),(690,545),(700,470),66)+nam(738,420,168,172,0)+CO((390,320),(400,400),62)+
 H([(285,590),(415,605),(545,590),(590,675),(545,740),(415,765),(285,740),(240,675)])+
 T([(206,430),(285,362),(415,338),(560,362),(652,430),(620,520),(547,600),(415,618),(283,600),(232,520)])+
 dau(425,196,352,350)+tay((240,435),(140,545),(120,470),72)+nam(92,452,164,172,0))
TR=dict(ten='HUYẾT THI VƯƠNG',dau=(520,205,362,362,6),dinh=22,vai=(130,745),eo=(275,600),hang=750,ban=172,bc=230,
 v=chan((520,675),(620,800),(610,915),112)+ngang(608,902,232,96)+chan((355,680),(255,800),(215,915),114)+truoc(210,902,178,97)+
 tay((215,430),(110,565),(120,690),72)+xoe(122,755,132,138,8)+CO((450,310),(470,400),82)+
 H([(275,590),(435,612),(600,590),(655,680),(600,745),(435,775),(275,745),(215,680)])+
 T([(132,410),(215,285),(370,240),(560,290),(700,350),(748,440),(690,540),(602,606),(435,632),(273,606),(185,530)])+
 dau(520,205,362,362,6)+tay((690,440),(800,545),(800,640),98)+xoe(812,735,232,222,-8,0,1))
def ve(K,cao,mo=1,den=0,nen=None,lan=240,thu=2):
    """trả ảnh RGBA cao `cao` cho 1000 đơn vị; lề trên `lan` đơn vị không dùng để khỏi cắt giáo"""
    s=cao*thu/1000;W,Hh=int(1080*s),int(1060*s);ox,oy=40*s,30*s
    C=np.zeros((Hh,W,3),np.uint8);A=np.zeros((Hh,W),np.uint8)
    q=lambda P:np.round(np.array(P)*s+(ox,oy)).astype(np.int32)
    k=cv2.getStructuringElement(2,(int(V*s)*2+1,)*2);kk=cv2.getStructuringElement(2,(int(V*.55*s)*2+1,)*2)
    L=list(K['v'])
    if K.get('giao'):
        i=next(i for i in range(len(L)-1,-1,-1) if L[i][0]=='tay')+1
        L[i:i]=[('do',np.array([(80,20),(104,20),(104,975),(80,975)]),[]),('ban',np.array([(92,-22),(128,30),(112,110),(72,110),(56,30)]),[])]
    M=[]
    for t,P,n in L:
        m=np.zeros((Hh,W),np.uint8);cv2.fillPoly(m,[q(P)],255,cv2.LINE_AA);M.append(m)
    al=np.maximum.reduce(M);A=cv2.dilate(al,k)
    if den:C[:]=(24,20,20);return Image.fromarray(np.dstack([C,A])).resize((W//thu,Hh//thu),1)
    F=C.astype(np.float32)
    def phu(m,c):
        nonlocal F;a=(m/255.)[...,None];F=F*(1-a)+np.array(c,float)*a
    def doi(m,x,y):return cv2.warpAffine(m,np.float32([[1,0,x*s],[0,1,y*s]]),(W,Hh))
    for (t,P,n),m in zip(L,M):
        c=np.array(MAU[t],float);phu(cv2.dilate(m,kk if t in('ban',) else k),(18,14,14));phu(m,c)
        b=np.sqrt(m.astype(bool).sum())/s;d=min(26,b*.13)
        phu(cv2.subtract(m,doi(m,d,-d*.9)),c*.58);phu(cv2.subtract(m,doi(m,-d*.4,d*.4)),c+(255-c)*.38)
        phu(cv2.subtract(cv2.dilate(m,np.ones((3,3))),m),(18,14,14))
        for z in n:
            e=np.zeros((Hh,W),np.uint8)
            if z[0]=='l':cv2.polylines(e,[q(z[1])],False,255,max(1,int(z[2]*s)),cv2.LINE_AA);phu(cv2.min(e,m),(60,40,34))
            else:cv2.fillPoly(e,[q(z[1])],255,cv2.LINE_AA);phu(e,z[2])
    A=(A*mo).astype(np.uint8)
    return Image.fromarray(np.dstack([F.clip(0,255).astype(np.uint8),A])).resize((W//thu,Hh//thu),1)
def so(K):
    x,y,w,h,_=K['dau'];cao=1000-K['dinh'];c=y+h/2
    return dict(dau=h/cao,rong=w/h,vai=(K['vai'][1]-K['vai'][0])/w,than=(K['hang']-c)/cao,chan=(1000-K['hang'])/cao,ban=K['ban']/w,bc=K['bc']/w)
if __name__=='__main__':
    fo=lambda n,b=1:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),n)
    W=3000;B=Image.new('RGB',(W,2620),(198,196,192));d=ImageDraw.Draw(B)
    def chu(x,y,t,n=22,c=(30,26,26),b=1,a='la'):d.text((x,y),t,font=fo(n,b),fill=c,anchor=a)
    chu(40,24,'BẢNG HÌNH KHỐI NHÂN VẬT (bản 1, chờ duyệt)',38)
    chu(40,76,'Chỉ khối và tỉ lệ. Chưa trang phục, hoa văn, hiệu ứng. Mọi hình cùng chiều cao chuẩn hóa.',22,b=0)
    MS=[('nguon/phuc_ma_v8/master/MASTER_GANG.png',MAIN),('nguon/quai_moi/net_moi/ke_dat_xac.png',KDX),('nguon/quai_moi/net_moi/cuong_thi.png',CT)]
    chu(40,130,'1. TRÍCH TỪ BA MASTER: hình thật và khối đặt đè đúng chỗ',28)
    c=640;x=60
    for p,K in MS:
        i=tach(R+p)
        if 'MASTER_GANG' in p:
            q=np.array(i);o=q.astype(int);m=(o[...,1]>o[...,0]+8)&(o[...,1]>o[...,2]+8);q[m,1]=np.maximum(q[m,0],q[m,2]);i=Image.fromarray(q)
        j=i.resize((int(i.width*c/i.height),c),3);y=215
        g=ve(K,c);chu(x,178,K['ten'],22)
        B.paste(j,(x,y),j);x2=x+j.width-10
        m=j.copy();m.putalpha(m.getchannel('A').point(lambda v:int(v*.95)));B.paste(m,(x2,y),m)
        g2=ve(K,c,.62);B.paste(g2,(x2-24,y-18),g2);x=x2+j.width+50
    print('het hang 1 x=',x)
    def hang(y,den,c):
        for a,K in enumerate((MAIN,KDX,TL,TR)):
            g=ve(K,c,den=den);bb=g.getbbox();x=30+a*(W-60)//4;cx=x+(W-60)//8
            B.paste(g,(cx-(bb[0]+bb[2])//2,y),g)
            yield cx,K
    Y=930;chu(40,Y,'2. BỐN BỘ KHUNG DÙNG CHUNG MỘT HỆ KHỐI',28);Y+=75;c=760
    k=c/1000;y0=Y+30*k
    for a in(0,):d.line((30,y0+1000*k,W-30,y0+1000*k),fill=(120,116,112),width=3)
    for cx,K in hang(Y,0,c):
        chu(cx,Y-28,K['ten'],24,a='ma')
    Y+=int(1060*k)+10
    hs=[('Đầu / chiều cao','dau'),('Vai / rộng đầu','vai'),('Thân (cằm tới háng) / cao','than'),('Chân / cao','chan'),('Bàn tay / rộng đầu','ban'),('Bàn chân / rộng đầu','bc')]
    for a,K in enumerate((MAIN,KDX,TL,TR)):
        z=so(K);x=30+a*(W-60)//4+60;print(K['ten'],{k:round(v,2) for k,v in z.items()})
        for i,(t,kk) in enumerate(hs):
            chu(x,Y+i*30,t,20,b=0);chu(x+440,Y+i*30,'%d%%'%round(z[kk]*100),20,a='ra')
    Y+=210;chu(40,Y,'3. BÓNG ĐEN: nhìn dáng thôi có cùng một họ không',28);c=420;Y+=40
    for _ in hang(Y,1,c):pass
    B=B.crop((0,0,W,Y+int(1060*c/1000)+10));B.save(R+'nguon/khoa_art/BANG_HINH_KHOI.png');print(B.size)
