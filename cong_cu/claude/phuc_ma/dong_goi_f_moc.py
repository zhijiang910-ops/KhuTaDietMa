# Lửa cú móc F: 11 khung = tấm 1 khung 1-7, tấm 2 khung 7-9, tấm 1 khung 9 (1254x1254, ô 418). Chỉ tách nền đen. Ra vfx_f_moc.webp 4x3 ô 340x370, TÂM NẮM ĐẤM ở (180,264)
import numpy as np,os,cv2,sys
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
def tach(n,lap):
    a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/F_moc_lua_rieng_%d_gpt.png'%n).convert('RGB')).astype('float32');m=a.max(2);v=np.zeros(m.shape,np.uint8)
    for x,y,p,q in lap:cv2.ellipse(v,(x,y),(p,q),0,0,360,255,-1)
    b=cv2.morphologyEx((m>80).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)));s=cv2.GaussianBlur(cv2.erode(b&(v>0),np.ones((3,3))).astype('float32'),(0,0),1.1)# đầu hổ: lấp khe tối trong mặt, miệng vẫn hở
    A=np.maximum(np.clip((m-9)/125,0,1),s);return np.dstack([(a/np.maximum(A,.02)[...,None]).clip(0,255),A*255])
T1=tach(1,[(222,555,48,30),(640,515,58,45),(1060,500,85,62),(235,925,56,45)]);T2=tach(2,[])
D=[(T1,0,(212,285)),(T1,1,(210,285)),(T1,2,(209,285)),(T1,3,(212,272)),(T1,4,(210,272)),(T1,5,(209,272)),(T1,6,(209,264)),(T2,6,(209,267)),(T2,7,(210,267)),(T2,8,(209,267)),(T1,8,(209,267))]
o=np.zeros((1110,1360,4),'float32')
for i,(t,k,(x,y)) in enumerate(D):
    g=t[k//3*418:k//3*418+418,k%3*418:k%3*418+418];p=np.pad(g,((100,100),(100,100),(0,0)));X,Y=100+x-180,100+y-264;c=p[Y:Y+370,X:X+340];o[i//4*370:i//4*370+370,i%4*340:i%4*340+340]=c;print(i+1,'sót',round(float(g[...,3].sum()-c[...,3].sum())/255))
im=Image.fromarray(o.round().clip(0,255).astype('uint8'),'RGBA');im.save(R+'game/assets_v2/phuc_ma/vfx_f_moc.webp',quality=92,method=6)
if sys.argv[1:]:b=Image.new('RGBA',im.size,(80,76,72,255));b.alpha_composite(im);b.convert('RGB').save(sys.argv[1])
