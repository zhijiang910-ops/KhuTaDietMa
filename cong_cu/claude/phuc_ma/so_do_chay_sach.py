# Ảnh nền cho prompt chạy đấm bản 2: hình chạy THẬT, nguyên vẹn, từ bo_gang (không ghép). Ra 64_CHAY_SACH.png, 65_DAM_XA.png, 66_DAM_GAN.png
import os,numpy as np
from PIL import Image
import cv2
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/nguon/phuc_ma_v8/';G=R+'goi_gpt/'
def tach(f,n):
    a=np.array(Image.open(R+'bo_gang/'+f+'.png').convert('RGB')).astype(int);print(f,a.shape,a[3,3]);bg=a[3,3];m=np.abs(a-bg).sum(2)>120
    k,l,st,ce=cv2.connectedComponentsWithStats(cv2.dilate(m.astype('uint8'),np.ones((7,7))));L=sorted(np.argsort(st[1:,4])[-n:]+1,key=lambda i:ce[i][0]);o=[]
    for i in L:
        q=m&(l==i);y,x=np.where(q);b=slice(y.min()-3,y.max()+4),slice(x.min()-3,x.max()+4);w=(l==i)[b];c=a[b].copy();c[~w]=bg;o.append(Image.fromarray(c.astype('uint8')))
    return o,tuple(int(v) for v in bg)
def dat(D,W,H,co,cao,ten,bg):
    o=Image.new('RGB',(W,H),bg);cw=W//co;rh=H//((len(D)+co-1)//co);k=cao/max(i.height for i in D)
    for i,d in enumerate(D):
        d=d.resize((round(d.width*k),round(d.height*k)),Image.LANCZOS);o.paste(d,(i%co*cw+(cw-d.width)//2-30*(len(D)>1),i//co*rh+rh-45-d.height))
    o.save(G+ten)
a,bg=tach('C3_chay_a',3);b,_=tach('C4_chay_b',3);dat(a+b,1536,1024,3,400,'64_CHAY_SACH.png',bg)
for f,t in(('C1_dam_xa','65_DAM_XA.png'),('C2_dam_gan','66_DAM_GAN.png')):
    d,bg=tach(f,2);dat([d[1]],1024,1024,1,820,t,bg)
