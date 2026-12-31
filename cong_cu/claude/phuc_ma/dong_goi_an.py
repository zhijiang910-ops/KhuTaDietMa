# Hàng Ma Ấn 3 tầng, nổ ấn, Phục Hổ Trảo: AN_VUOT_gpt.png (1254², 3x3, nền đen) → vfx_an.webp 3x3 ô 300, tâm mỗi hình ở giữa ô
import numpy as np,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/AN_VUOT_gpt.png').convert('RGB')).astype('float32');m=a.max(2);A=np.clip((m-9)/75,0,1)
Y,X=np.mgrid[0:1254,0:1254]
T=[(217,211),(626,211),(1036,209),(222,612),(622,606),(1028,606),(217,1016),(612,1018),(1030,1016)]   # tâm từng hình trên tấm; vuốt dùng chung mốc theo ô
for (x,y),r in zip(T[:4],(136.5,136.5,136.5,80)):A=np.maximum(A,np.clip(r+.5-np.hypot(X-x,Y-y),0,1))   # mặt đồng tối vẫn đặc
im=np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255),A*255]);im[...,:3]*=im[...,3:]/255
o=np.zeros((1000,900,4),'uint8')
for i,(x,y) in enumerate(T):
    h=205;p=np.pad(im,((h,h),(h,h),(0,0)))[y:y+2*h,x:x+2*h].copy()
    if i==5:p[:,:20]=0
    q=np.dstack([np.array(Image.fromarray(p[...,k]).resize((300,300),Image.LANCZOS)) for k in range(4)]).clip(0,255);q[...,:3]=(q[...,:3]*255/np.maximum(q[...,3:],1)).clip(0,255);o[i//3*300:i//3*300+300,i%3*300:i%3*300+300]=q.round()
    e=max(q[0,:,3].max(),q[-1,:,3].max(),q[:,0,3].max(),q[:,-1,3].max());print(i+1,'mép',round(float(e)))
# hàng 4: dấu nhỏ trên đầu quái, ô 100: chỉ lấy mặt trong + viền trong (bán kính 104) cho vết cào to, đếm được; sáng hơn một chút
for i,(x,y) in enumerate(T[:3]):
    r=104;c=(a[y-r:y+r,x-r:x+r]/255)**.72*255;c=np.dstack([c.clip(0,255),np.full((2*r,2*r),255.)]);yy,xx=np.mgrid[0:2*r,0:2*r];d=np.hypot(xx-r+.5,yy-r+.5);c[...,:3]*=np.clip((r-7-d)/3+1,.12,1)[...,None];c[...,3]*=np.clip(r-d,0,1)
    o[900:1000,i*100:i*100+100]=np.array(Image.fromarray(c.round().astype('uint8'),'RGBA').resize((100,100),Image.LANCZOS))
Image.fromarray(o,'RGBA').save(R+'game/assets_v2/phuc_ma/vfx_an.webp',quality=92,method=6);g=Image.new('RGB',(1350,900),(80,78,74));I=Image.fromarray(o,'RGBA');g.paste(I,(0,0),I)
for j,z in enumerate((30,34,60)):
    for k in range(3):q=I.crop((k*300,0,k*300+300,300)).resize((round(z*1.5),)*2,3);g.paste(q,(920+k*100,40+j*110),q)
g.save('/tmp/claude-0/s/942045504968/scratchpad/an.png')
