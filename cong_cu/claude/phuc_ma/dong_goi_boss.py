"""Huyết Thi Vương: ghép tấm A, B, C và khung chết vẽ lại -> game/assets_v2/quai/huyet_thi_vuong.webp + dòng f cho quai_moi.js (mặt quay PHẢI). python3 dong_goi_boss.py <ảnh kiểm>"""
import sys,json,numpy as np
from PIL import Image
from scipy import ndimage as N
from cat_nen import tach,thu,lon
P='nguon/quai_moi/HUYET_THI_VUONG_';CAO=300 # px cao thân đứng trong atlas (game 200 px, nét 1,5)
def o4(f,sao):
    im=Image.open(P+f+'.png').convert('RGB');n=im.width;t=tach(im,sao=sao);m=t[...,3]>90;L,k=N.label(N.binary_dilation(m,iterations=2));c=N.sum(m,L,range(1,k+1));big=1+np.argsort(-c)[:4];r=[None]*4;D=[]
    for b in big:
        cy,cx=N.center_of_mass(L==b);D.append((int(cy>im.height/2)*2+int(cx>n/2),b))
    assert sorted(x[0] for x in D)==[0,1,2,3],D
    Z=np.stack([N.distance_transform_edt(L!=b) for _,b in D]);W=Z.argmin(0)
    for i,(q,b) in enumerate(D):
        u=t.copy();u[...,3]*=(W==i)&(Z[i]<n*.06);r[q]=lon(u,.0006)
    return r
A=o4('A_sach',None);B=o4('B',(1883,1883,70));C=o4('C',(1883,1883,70))
im=Image.open(P+'chet.png').convert('RGB');X=lon(tach(im,sao=(904,904,40)),.0006)
bb=lambda u:Image.fromarray((u[...,3]>60).astype('uint8')*255).getbbox()
h0=bb(A[0]);H=h0[3]-h0[1];za=CAO/H
# tỉ lệ B, C theo A: so bề ngang giáp vai khó tự động, dùng tỉ lệ đo sẵn 1,9 rồi kiểm bằng khung phun (dáng gần giống khung đứng)
hb=bb(C[1]);print('đứng',H,'phun',hb[3]-hb[1],'tỉ lệ',(hb[3]-hb[1])/H);zb=za/1.93;zc=za/1.8
import os
DE=[]
for t in 'DE':  # khung chuyển tiếp 12-15, 16-19 (bản *_sach đã gỡ sao); tỉ lệ so tấm A theo khoảng cách hai giày
    if os.path.exists(P+t+'_sach.png'):DE+=[(u,za/.925) for u in o4(t+'_sach',None)]
HUC=[(u,za/.925/1.37/.7954) for u in o4('F',(1032,744,34))]  # 20-23 chạy húc (tấm sửa chân 02/01); cỡ đầu đo SIFT: 1,37 cho đầu bằng khung đứng, x 0,7954 vì ảnh nhỏ hơn bản cũ
F=[(u,za) for u in A]+[(u,zb) for u in B]+[(u,zb) for u in C[:3]]+[(X,zc)]+DE+HUC+[(o4('G_sach',None)[0],za/.925/1.025)]  # 24 co tay gai lấy đà húc (tấm G, chỉ dùng khung 1)
rec=[];x=y=h=0;T=Image.new('RGBA',(2048,2400))
for i,(u,z) in enumerate(F):
    u=u[:,::-1];b=bb(u);c=u[b[1]:b[3],b[0]:b[2]];w,hh=round(c.shape[1]*z),round(c.shape[0]*z);s=thu(c,w,hh)
    m=u[...,3]>120
    if 20<=i<24:# neo theo quả tim để nửa người trên đứng yên, chỉ chân chạy
        g=u[b[1]:b[3],b[0]:b[2]];W_=b[2]-b[0];H_=b[3]-b[1];tim=(g[...,0]>215)&(g[...,1]<95)&(g[...,2]<95)&(g[...,3]>200);tim[:,:int(W_*.5)]=0;tim[:,int(W_*.68):]=0;tim[:int(H_*.3)]=0;tim[int(H_*.62):]=0;ax=b[0]+np.median(np.where(tim)[1])-40;print('tim',i,int(tim.sum()),(ax+40-b[0])/W_)
    elif i!=11:# neo x: giữa hai chân = tâm vùng thân dưới; y: đáy gót giày (bỏ bàn tay chống đất ở khung 5, 10)
        hang=m[b[1]+int((b[3]-b[1])*.45):b[1]+int((b[3]-b[1])*.7)];xs=np.where(hang.sum(0)>hang.shape[0]*.6)[0];ax=(xs.min()+xs.max())/2;ax=np.median(np.where(hang.any(0))[0]) if len(xs)<9 else ax
    else:ax=(b[0]+b[2])/2
    if x+w+2>2048:x=0;y+=h+2;h=0
    T.paste(s,(x,y));rec.append([x,y,w,hh,round((b[0]-ax)*z),-hh]);x+=w+2;h=max(h,hh)
# khóa chân: dò lệch ngang của phần giáp hông + chân so với khung 0 rồi kéo mọi khung về đúng một chỗ đứng
T0=np.asarray(T).astype('float32')
def duoi(r,dx):
    q=np.zeros((110,560,4),'float32');c=T0[r[1]+r[3]-118:r[1]+r[3]-8,r[0]:r[0]+r[2]];o=280+r[4]+dx;a,b=max(0,o),min(560,o+r[2]);q[:,a:b]=c[:,a-o:b-o];return q
goc=duoi(rec[0],0)[:,170:390]
for i,r in enumerate(rec):
    if i in(0,11) or 20<=i<24:continue
    e=[(np.abs((q:=duoi(r,d)[:,170:390])[...,:3]*q[...,3:]/255-goc[...,:3]*goc[...,3:]/255).mean()+np.abs(q[...,3]-goc[...,3]).mean()*.5,d) for d in range(-70,71)];r[4]+=min(e)[1];print(i,min(e))
for r in rec[:11]+rec[12:20]+rec[24:]:r[4]+=8
T=T.crop((0,0,2048,y+h));T=T.point([round(255*(i/255)**.87) for i in range(256)]*3+list(range(256)))  # 02/01 nâng sáng nhẹ, chủ game muốn vẫn tối cho rùng rợn
T.save('game/assets_v2/quai/huyet_thi_vuong.webp',quality=94,method=6,alpha_quality=100)
print(T.size,json.dumps(rec,separators=(',',':')))
bg=Image.new('RGB',(4*460,7*400),(70,62,54))
for i,r in enumerate(rec):
    s=T.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]));ox,oy=i%4*460+230,i//4*400+385;bg.paste(s,(ox+r[4],oy+r[5]),s);bg.paste((255,0,0),(ox-2,oy-2,ox+2,oy+2))
bg.save(sys.argv[1])
