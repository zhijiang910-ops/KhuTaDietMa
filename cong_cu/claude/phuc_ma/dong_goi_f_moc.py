# Cú móc chiêu F: 9 khung vẽ sẵn (F_cu_moc_9_khung_gpt.png, 1254x1254, ô 418), giữ NGUYÊN khung, chỉ tách nền đen. Gốc lửa (nắm tay) ở (42,249) trong mọi ô. Ra vfx_f_moc.webp
import numpy as np,cv2,os,sys
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F_cu_moc_9_khung_gpt.png').convert('RGB')).astype(np.float32);m=a.max(2);assert m.shape==(1254,1254)
v=np.zeros(m.shape,np.uint8)
for x,y,p,q in [(1140,592,95,78),(1160,655,85,60),(738,592,32,32),(318,585,30,30)]:cv2.ellipse(v,(x,y),(p,q),0,0,360,255,-1)# đầu hổ, vuốt: lấp kín khe tối bên trong
b=cv2.morphologyEx((m>85).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)));n,l,st,_=cv2.connectedComponentsWithStats(1-b,connectivity=4)
for k in range(1,n):
    if st[k][4]<230:b[l==k]=1
s=cv2.GaussianBlur(cv2.erode(b&(v>0),np.ones((3,3))).astype(np.float32),(0,0),1.1);A=np.maximum(np.clip((m-10)/150,0,1),s)
rgb=(a/np.maximum(A,.02)[...,None]).clip(0,255);L=rgb.mean(2,keepdims=True)/255;rgb*=.93-.1*np.clip((L-.55)/.35,0,1)
for i in range(9):
    c=A[i//3*418:i//3*418+418,i%3*418:i%3*418+418];w=np.argwhere(c>.2);mep=max(c[0].max(),c[-1].max(),c[:,0].max(),c[:,-1].max());print(f'ô {i+1}: x {w[:,1].min()}-{w[:,1].max()} y {w[:,0].min()}-{w[:,0].max()} chạm mép {mep:.2f}')
im=Image.fromarray(np.dstack([rgb,A*255]).round().clip(0,255).astype('uint8'),'RGBA');im.save(R+'game/assets_v2/phuc_ma/vfx_f_moc.webp',quality=92,method=6)
if sys.argv[1:]:bg=Image.new('RGBA',im.size,(80,76,72,255));bg.alpha_composite(im);bg.convert('RGB').save(sys.argv[1],quality=90)
