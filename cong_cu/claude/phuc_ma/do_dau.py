# Đo cỡ đầu từng khung Phục Ma so với khung đứng: khớp mẫu (tóc mái + mặt + tai) nhiều tỉ lệ và góc nghiêng. python3 do_dau.py
import json,re,os,cv2,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
D=json.loads(re.search(r'PM8_DATA=(.*);',open(R+'game/view/hero_pm_data.js').read()).group(1));A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA')
def lay(i,k=3):
    f=D['f'][i];im=A.crop((f[0],f[1],f[0]+f[2],f[1]+f[3]));o=Image.new('RGBA',(f[2]+40,f[3]+40),(70,66,62,255));o.alpha_composite(im,(20,20));g=np.asarray(o.convert('L').resize((o.width*k,o.height*k),Image.LANCZOS)).astype(np.float32)
    return cv2.GaussianBlur(g,(0,0),2)
TEN={};
for a,v in D['an'].items():
    for j,i in enumerate(v['f']):TEN.setdefault(i,f'{a}{j+1}')
if __name__=='__main__':
    b=lay(0);hy=int((20+38)*3);hh=int(52*3);x0=int((20+34)*3);w=int(74*3);T=b[hy:hy+hh,x0:x0+w];cv2.imwrite('/tmp/mau_dau.png',T);r={}
    for i in range(len(D['f'])):
        im=lay(i);best=(-1,)
        for g in(-24,-16,-8,-4,0,4,8,16,24):
            for s in np.arange(.86,1.15,.02 if g else .01):
                M=cv2.getRotationMatrix2D((w/2,hh/2),g,s);t=cv2.warpAffine(T,M,(w,hh),borderMode=cv2.BORDER_REPLICATE);c=int(w*.14),int(hh*.12);t=t[c[1]:-c[1],c[0]:-c[0]]
                q=im[:int(im.shape[0]*.75)]
                if q.shape[0]<t.shape[0]:continue
                _,m,_,v=cv2.minMaxLoc(cv2.matchTemplate(q,t,cv2.TM_CCOEFF_NORMED))
                if m>best[0]:best=(m,s,g,D['f'][i][3]+20-(v[1]+t.shape[0]/2)/3)
        r[i]=best;print(f'{i:2d} {TEN.get(i,"?"):14s} đầu {best[1]*100:5.0f}%  nghiêng {best[2]:3d}  khớp {best[0]:.2f}  cao {D["f"][i][3]}  mặt cách đất {best[3]:.0f}')
