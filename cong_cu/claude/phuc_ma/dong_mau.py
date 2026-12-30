"""Kéo màu mọi khung Phục Ma về khung đứng gốc, theo từng chất liệu (tối: tóc/áo/quần · đỏ · sáng: da/vải kem/vàng).
Chỉ dịch màu mềm toàn khung, không đổi nét, không cắt ghép. Dùng trong dong_goi.py. Ảnh nguồn giữ nguyên."""
import numpy as np,cv2
def lab(a):return cv2.cvtColor((a[...,:3]/255).astype('float32'),cv2.COLOR_RGB2LAB)
def lop(L):   # trọng số mềm 3 chất liệu
    l,a,b=L[...,0],L[...,1],L[...,2];s=lambda x:1/(1+np.exp(-x))
    sang=s((l-52)/3.5)*s((b-14)/2.5);do=(1-sang)*s((a-15)/2)*s((l-13)/2.5);toi=1-sang-do
    return np.stack([toi,do,sang],-1)
def tk(a):    # trung bình, độ lệch từng lớp; bỏ viền đen (L<9)
    L=lab(a);W=lop(L)*((a[...,3]>200)&(L[...,0]>9))[...,None];o=[]
    for k in range(3):
        w=W[...,k];n=w.sum()+1e-6;m=(L*w[...,None]).sum((0,1))/n;o.append((m,np.sqrt((((L-m)**2)*w[...,None]).sum((0,1))/n),n))
    return o
def keo(a,G):
    a=a.astype(float);r=a.copy()
    for _ in range(2):   # hai lượt vì chuyển lớp mềm
        L=lab(r);W=lop(L);T=tk(r);D=np.zeros_like(L)
        for k in range(3):
            if T[k][2]<60:continue
            m,sd,_n=T[k];g=np.clip(G[k][1]/np.maximum(sd,.5),.85,1.18);D+=W[...,k:k+1]*((L-m)*(g-1)+G[k][0]-m)
        D*=np.clip(L[...,:1]/14,0,1)   # viền đen giữ nguyên
        r[...,:3]=np.clip(cv2.cvtColor((L+D).astype('float32'),cv2.COLOR_LAB2RGB),0,1)*255
    r[a[...,3]==0]=a[a[...,3]==0];return np.round(r).astype('uint8')
