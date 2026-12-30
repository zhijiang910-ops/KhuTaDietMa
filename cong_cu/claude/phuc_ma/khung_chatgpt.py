"""Đưa khung ChatGPT vẽ (nền xanh) vào ô sheet v8: python3 -I cong_cu/claude/phuc_ma/khung_chatgpt.py, rồi chạy dong_goi.py.
Chỉ tách nền, thu nhỏ CẢ hình và đặt vị trí. KHÔNG cắt ghép, không sửa nét. Ô 320x256, neo x=160, đáy chân y=241."""
import os,numpy as np,cv2
from PIL import Image
I=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../../nguon/phuc_ma_v8'))+'/';N=I+'chatgpt_30_12/'
def key(f):
    a=np.array(Image.open(N+f).convert('RGB')).astype(float);e=a[...,1]-np.maximum(a[...,0],a[...,2]);A=1-np.clip((e-8)/225,0,1);A[A<.03]=0
    C=a.copy();C[...,1]-=(1-A)*255;C/=np.maximum(A,.03)[...,None];C[...,1]=np.minimum(C[...,1],np.maximum(C[...,0],C[...,2]))
    n,l,s,_=cv2.connectedComponentsWithStats((A>.03).astype('uint8'));o=[]
    for k in sorted((k for k in range(1,n) if s[k][4]>5000),key=lambda k:s[k][0]):
        x,y,w,h=s[k][:4];o.append(np.dstack([np.clip(C,0,255)/255*A[...,None],A])[y:y+h,x:x+w]*(l==k)[y:y+h,x:x+w,None])
    return o
def trong(f):   # ảnh nền trong suốt sẵn: lấy khối lớn nhất
    a=np.array(Image.open(N+f).convert('RGBA')).astype(float)/255;n,l,s,_=cv2.connectedComponentsWithStats((a[...,3]>.08).astype('uint8'));k=1+s[1:,4].argmax();x,y,w,h=s[k][:4]
    a[...,:3]*=a[...,3:];return (a*(l==k)[...,None])[y:y+h,x:x+w]
def thu(q,s):   # thu nhỏ trên màu đã nhân alpha để viền không lem
    r=cv2.resize(q,(round(q.shape[1]/s),round(q.shape[0]/s)),interpolation=cv2.INTER_AREA);a=r[...,3:];r[...,:3]/=np.maximum(a,1e-4)
    return Image.fromarray((np.clip(r,0,1)*255+.5).astype('uint8'),'RGBA')
def dat(m,x):
    o=Image.new('RGBA',(320,256));o.paste(m,(x,242-m.height));return o
def chan(m):    # giữa bàn chân trụ (12 hàng dưới cùng)
    a=np.array(m)[...,3]>128;y=np.where(a.any(1))[0].max();x=np.where(a[y-11:y+1].any(0))[0];return (x.min()+x.max())/2
def o(f,k):return Image.open(I+f).convert('RGBA').crop((k*320,0,k*320+320,256))
def ghi(f,L):
    S=Image.new('RGBA',(320*len(L),256))
    for i,m in enumerate(L):S.paste(m,(i*320,0))
    S.save(I+f);print(f,len(L))
c=[thu(q,2.71) for q in key('chay_ban2.png')]
c[0]=thu(trong('chay_cham_xa.png'),4.9);g=thu(trong('chay_dap_gan.png'),4.92);x=thu(trong('chay_dap_xa.png'),4.92)
# hai khung đạp là một cặp đối xứng, cùng khổ vẽ nên cùng vị trí đầu: lệch x theo mép trái hộp bao (315 và 298 px)
ghi('run_6x1.png',[o('run_4x1.png',0),o('run_4x1.png',1),dat(g,94),dat(c[0],92),dat(c[1],103),dat(x,91)])
d=[thu(q,2.83) for q in key('da_ban2.png')]
ghi('kick_v9_5x1.png',[o('kick_5x1.png',0)]+[dat(m,round(chan(o('kick_5x1.png',k))-chan(m))) for m,k in zip(d,(1,2))]+[o('kick_5x1.png',k) for k in(3,4)])
p=[thu(q,3.0) for q in key('chuong_chan_gon.png')]
def sau(m):    # giữa bàn chân SAU (cụm bên trái của 12 hàng dưới cùng)
    a=np.array(m)[...,3]>128;y=np.where(a.any(1))[0].max();x=np.where(a[y-11:y+1].any(0))[0];c=np.where(np.diff(x)>4)[0];x=x[:c[0]+1] if len(c) else x;return (x.min()+x.max())/2
S0=sau(o('punch_right_5x1.png',0))   # chân sau trùng khung lấy đà: vào chiêu chỉ chân trước bước lên, không dạt cả hai chân
ghi('slam_2x1.png',[dat(m,round(S0-sau(m))) for m in p])
print('chan sau',S0,[sau(o('punch_right_5x1.png',k)) for k in range(5)],[sau(o('slam_2x1.png',k)) for k in(0,1)],'idle',sau(o('idle_4x1.png',0)))
