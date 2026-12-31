"""Đo viền hai găng của từng khung trong atlas (cho viền đỏ của nội tại Xả Thân). Ra PM8_DATA.g = mỗi khung 0-2 đa giác [x1,y1,...] theo px khung. Chạy sau dong_goi_gang.py"""
import json,numpy as np,cv2,os,sys
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';F=R+'game/view/hero_pm_data.js';t=open(F).read();i=t.index('PM8_DATA=')+9;D=json.loads(t[i:].rstrip().rstrip(';'));A=np.array(Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA'));G=[];O=[]
# tâm + bán kính găng chấm tay theo thứ tự khung trong atlas; ĐỔI THỨ TỰ KHUNG THÌ PHẢI CHẤM LẠI
TAM=[[[30,100,22],[101,94,17]],[[21,114,18],[119,95,17]],[[24,113,19],[104,106,15]],[[100,99,20],[41,114,13]],[[92,99,21]],[[83,102,20]],[[47,113,20],[124,95,15]],[[47,99,22],[105,91,18]],[[66,99,22],[167,84,24]],[[172,85,20]],[[47,98,20],[95,89,16]],[[54,100,22],[105,87,16]],[[46,98,20],[95,89,16]],[[33,17,17],[89,126,12]],[[122,141,21]],[[23,111,20],[132,101,15]],[[46,113,20],[145,90,15]],[[45,102,20],[100,97,16]],[[25,127,17],[125,83,14]],[[46,111,16],[122,41,15]],[[96,76,17]],[[11,72,17],[127,102,15]],[[124,85,20],[92,113,11]],[[42,108,15],[99,88,15]],[[22,88,22],[153,81,20]],[[29,113,22],[105,106,17]],[[44,104,21],[102,103,16]],[[126,86,21]],[[45,99,22],[138,66,17]],[[38,88,20],[116,121,20]],[[40,97,21],[137,85,18]],[[15,77,15],[154,76,15]],[[40,95,18],[81,95,18]],[[12,102,14],[114,100,13]],[[36,84,16],[103,84,20]],[[41,125,14],[90,115,12]],[[171,84,21]],[[17,132,17],[141,88,16]],[[180,80,20]],[[45,103,20],[153,83,20]],[[34,104,22],[145,85,21]],[[50,113,20],[163,84,21]],[[54,104,22],[156,87,22]],[[45,104,22],[147,87,21]],[[49,110,22],[170,84,21]],[[147,83,19]],[[141,83,19]],[[152,85,19]],[[152,86,19]],[[141,86,20]],[[161,85,20]],[[19,98,19],[127,92,16]],[[51,83,16],[139,70,17]],[[17,109,16],[131,109,17]],[[15,74,16],[130,147,21]],[[185,92,16],[81,87,12]],[[77,61,17],[215,99,16]],[[66,103,16],[131,79,17]],[[36,100,21],[100,92,17]],[[36,100,21],[101,92,17]],[[30,100,22],[101,94,17]],[[30,100,22],[101,94,17]],[[30,100,22],[101,94,17]],[[30,100,22],[101,94,17]],[[30,100,22],[101,94,17]],[[30,100,22],[101,94,17]],[[30,100,22],[101,94,17]]]
assert len(TAM)==len(D['f'])
for n,f in enumerate(D['f']):
    x,y,w,h=f[:4];q=A[y:y+h,x:x+w];s=cv2.cvtColor(q[...,:3].copy(),cv2.COLOR_RGB2HSV);H,S_,V=[s[...,k].astype(int) for k in range(3)];m=((H>=14)&(H<=25)&(S_>95)&(V>60)&(V<222)&(q[...,3]>200)).astype('uint8')
    P=[];c=[]
    for u,v,r in TAM[n]:
        z=np.zeros((h,w),'uint8');cv2.circle(z,(u,v),r,1,-1);z=z*(((H>=12)&(H<=26)&(S_>85)&(V>66)&(V<225)&(q[...,3]>200)).astype('uint8'));z=cv2.morphologyEx(z,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)));z=cv2.morphologyEx(z,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))
        k,_=cv2.findContours(z,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);k=max(k,key=cv2.contourArea,default=None)
        if k is not None:c.append(k)
    for k in c:
        z=np.zeros((h+8,w+8),'uint8');cv2.drawContours(z,[k+4],-1,1,-1);z=cv2.dilate(z,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)));k,_=cv2.findContours(z,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);k=cv2.approxPolyDP(k[0],1.1,True)[:,0]-4;P.append([int(v) for v in k.ravel()])
    G.append(P);im=np.full((h+20,w+20,3),90,'uint8');a=q[...,3:]/255;im[10:10+h,10:10+w]=q[...,:3]*a+90*(1-a)
    for p in P:cv2.polylines(im,[np.array(p).reshape(-1,2)+10],True,(255,0,80),1)
    im=cv2.copyMakeBorder(im,0,max(0,232-im.shape[0]),0,max(0,232-im.shape[1]),cv2.BORDER_CONSTANT,value=(60,60,60))[:232,:232].copy();cv2.putText(im,str(n)+':'+'/'.join(str(int(cv2.contourArea(np.array(p).reshape(-1,1,2)))) for p in P),(2,228),0,.4,(255,255,0),1);O.append(im)
D['g']=G;open(F,'w').write(t[:i]+json.dumps(D,separators=(',',':'))+';\n');print(len(G),'khung, lệch số găng:',[k for k,g in enumerate(G) if len(g)!=len(TAM[k])])
c=10;O+=[np.zeros((232,232,3),'uint8')]*(-len(O)%c);Image.fromarray(np.vstack([np.hstack(O[r:r+c]) for r in range(0,len(O),c)])).save(sys.argv[1])
