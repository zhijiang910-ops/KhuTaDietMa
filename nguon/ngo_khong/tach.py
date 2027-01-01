# Tách nền xanh và cắt từng dáng (cụm liền nhau lớn nhất trong mỗi ô). Dùng chung cho mọi bảng dáng Ngộ Không.
import numpy as np;from PIL import Image;from scipy import ndimage as N
def tach(im):
    a=np.asarray(im.convert('RGB')).astype(float);r,g,b=a[...,0],a[...,1],a[...,2];mx=np.maximum(r,b)
    al=1-np.clip((g-mx-20)/150,0,1);return np.dstack([r,np.minimum(g,mx+6),b,al*255]).clip(0,255).astype('uint8')
def cac_dang(f,n):
    """n cụm lớn nhất, xếp theo hàng rồi cột; trả về [(ảnh RGBA cả khung chỉ còn cụm đó, hộp)]"""
    t=tach(Image.open(f));lb,_=N.label(t[...,3]>90);sz=N.sum(np.ones_like(lb),lb,range(1,lb.max()+1));ob=N.find_objects(lb);top=np.argsort(sz)[::-1][:n];H=t.shape[0];ra=[]
    for i in top:
        s=ob[i];m=N.binary_dilation(lb==i+1,iterations=2);u=t.copy();u[...,3]=np.where(m,u[...,3],0);ra.append((Image.fromarray(u,'RGBA'),(s[1].start,s[0].start,s[1].stop,s[0].stop)))
    ra.sort(key=lambda v:(int((v[1][1]+v[1][3])/2>H/2),v[1][0]));return ra,sorted(sz)[::-1][:n+3]
