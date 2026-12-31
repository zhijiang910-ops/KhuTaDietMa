# Soát màu + găng từng khung so với khung đứng: python3 soat_mau.py. In ΔE từng vùng (tóc, da, đỏ, đồng găng, quần) và diện tích đồng; dựng bảng ảnh vào thư mục đối số 1
import json,re,os,sys,cv2,numpy as np
from PIL import Image,ImageDraw
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';D=json.loads(re.search(r'PM8_DATA=(.*);',open(R+'game/view/hero_pm_data.js').read()).group(1));A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA')
def cat(i):f=D['f'][i];return A.crop((f[0],f[1],f[0]+f[2],f[1]+f[3]))
def do(im):
    a=np.asarray(im);L=cv2.cvtColor((a[...,:3]/255).astype('float32'),cv2.COLOR_RGB2LAB);o=a[...,3]>240;l,x,y=[L[...,k] for k in range(3)];h=np.degrees(np.arctan2(y,x));C=np.hypot(x,y);H=a.shape[0];Y=np.mgrid[0:H,0:a.shape[1]][0]/H
    M={'toc':o&(Y<.36)&(l>18)&(l<50)&(C>6)&(C<26)&(h>35)&(h<80),'da':o&(l>62)&(C>24)&(C<60)&(h>45)&(h<78),'do':o&(x>26)&(h<48)&(l>22)&(l<58),'dong':o&(l>38)&(l<75)&(C>26)&(h>70)&(h<92),'quan':o&(Y>.55)&(l>14)&(l<40)&(C<16)&(C>3)}
    return {k:(L[m].mean(0) if m.sum()>40 else None,int(m.sum())) for k,m in M.items()}
B=do(cat(0));print('%-14s'%'khung',*['%7s'%k for k in B],' đồng(px)')
for a,v in D['an'].items():
    if a=='idle':continue
    for j,i in enumerate(v['f']):
        q=do(cat(i));print('%-14s'%(a+str(j+1)),*['%7s'%('-' if q[k][0] is None else '%.1f'%np.linalg.norm(q[k][0]-B[k][0])) for k in B],'%6d'%q['dong'][1])
if len(sys.argv)>1:
    for n,L in enumerate((['idle:1','run','run_stop:1','cdx'],['punch_left','punch_right','kick','lien','hit'],['nem','bay','dam','slam'],['dapgang','vansuc','death','cdg'])):
        T=[(a.split(':')[0],j,i) for a in L for j,i in enumerate(D['an'][a.split(':')[0]]['f'][:int(a.split(':')[1]) if ':' in a else 99])];W=330;o=Image.new('RGB',(W*6,360*((len(T)+5)//6)),(78,76,74));d=ImageDraw.Draw(o)
        for k,(a,j,i) in enumerate(T):
            f=D['f'][i];im=cat(i);z=1.55;im=im.resize((round(f[2]*z),round(f[3]*z)),Image.LANCZOS);X,Y=k%6*W+W//2,k//6*360+345;o.paste(im,(round(X+f[4]*z),round(Y+f[5]*z)),im);d.line((X-150,Y,X+150,Y),fill=(120,200,200));d.text((X-155,Y-335),a+str(j+1),fill='yellow')
        o.save('%s/s%d.jpg'%(sys.argv[1],n),quality=90)
