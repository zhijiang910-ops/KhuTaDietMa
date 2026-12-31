"""Tách nền xám cho ảnh Gemini: loang từ mép + khoét khe phẳng bị vây kín. Dùng chung cho dong_goi_boss.py, dong_goi_vat.py"""
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as N
def tach(im,bong=False,sao=None,khe=60,sang=False):
    """bong: coi bóng xám nhạt dưới đất là nền; sao: (cx,cy,r) dấu Gemini ở vùng nền trống; sang: coi quầng sáng mềm là nền (đèn)"""
    a=np.asarray(im.convert('RGB')).astype('float32');g=np.median(np.concatenate([a[:6].reshape(-1,3),a[:,:6].reshape(-1,3),a[:,-6:].reshape(-1,3)]),0)
    d=np.abs(a-g).max(2);l=a.mean(2)-g.mean();s=a.max(2)-a.min(2)
    if sao:
        Y,X=np.mgrid[:a.shape[0],:a.shape[1]];z=(np.hypot(X-sao[0],Y-sao[1])<sao[2])&(s<16)&(l>-6);d[z]=0
    nen=d<16
    if bong:nen|=(s<13)&(l<0)&(l>-46)
    if sang:nen|=(l>-10)&(s<150)&(N.gaussian_gradient_magnitude(a.mean(2),1)<14)
    nen=N.binary_opening(nen,iterations=1)|(d<9)
    L,n=N.label(nen);mep=np.unique(np.concatenate([L[0],L[-1],L[:,0],L[:,-1]]));ng=np.isin(L,mep[mep>0])
    ph=(d<10)&(s<12)&~ng;L2,n2=N.label(ph)
    if n2:
        c=N.sum(ph,L2,range(1,n2+1));ng|=N.binary_dilation(np.isin(L2,1+np.where(c>khe)[0]),iterations=1)&(d<30)
    k=~ng;L3,n3=N.label(k)
    trong=N.binary_erosion(k,iterations=2);al=np.where(trong,1,np.clip((d-10)/34,0,1)*k)
    C=np.clip((a-g*(1-al[...,None]))/np.maximum(al[...,None],.06),0,255);return np.dstack([C,al*255])
def thu(o,w,h):
    p=o.copy();p[...,:3]*=p[...,3:]/255;z=[np.asarray(Image.fromarray(p[...,i].astype('float32')).resize((w,h),Image.LANCZOS)) for i in range(4)];q=np.dstack(z);q[...,:3]=q[...,:3]*255/np.maximum(q[...,3:],1);return Image.fromarray(np.clip(q,0,255).round().astype('uint8'))
def lon(o,ti=.004):
    """giữ các mảng đủ lớn so với mảng lớn nhất"""
    m=o[...,3]>90;L,n=N.label(m);c=N.sum(m,L,range(1,n+1));giu=N.binary_dilation(np.isin(L,1+np.where(c>=c.max()*ti)[0]),iterations=3);o[...,3]*=giu;return o
